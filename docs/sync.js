/* Sincronização entre aparelhos. Dois jeitos de guardar na nuvem:
   - Conta (login Google ou e-mail, web/conta.js): documento users/{uid} no Firestore. É o padrão.
   - Gist secreto do GitHub do próprio usuário (jeito antigo, com token).
   Guarda: progresso do curso (tmm-done, tmm-last), XP/ofensiva (tmm-gami), revisão (tmm-srs), quizzes e os dados do simulador (simgui-*).
   Offline: as mudanças ficam no aparelho e sobem quando a internet voltar. */
(function(){
'use strict';
var API='https://api.github.com', FILE='treino-mm-sync.json', DESC='Treino MM: sincronização (não apagar)';
var K={tok:'tmm-sync-token',gist:'tmm-sync-gist',base:'tmm-sync-base',dirty:'tmm-sync-dirty',last:'tmm-sync-last'};
function synced(k){return k==='tmm-done'||k==='tmm-last'||k==='tmm-quiz'||k==='tmm-gami'||k==='tmm-srs'||k==='tmm-aquiz'||k==='tmm-atk'||k==='tmm-lido'||k==='tmm-mis'||k==='tmm-srslog'||k==='tmm-exame'||k==='tmm-qdia'||k==='tmm-lend'||k==='tmm-pp'||k==='tmm-loja'||k==='tmm-soc'||k==='tmm-mods'||/^simgui-/.test(k)||(window.Modulos&&Modulos.isModKey(k))}
function get(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function put(k,v){localStorage.setItem(k,JSON.stringify(v))}
function keys(){var o=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(synced(k))o.push(k)}return o}
var busy=false, listeners=[];
function emit(ev,x){listeners.forEach(function(f){try{f(ev,x)}catch(e){}})}

function gh(method,path,body){
 return fetch(API+path,{method:method,cache:'no-store',headers:{'Authorization':'token '+localStorage.getItem(K.tok),'Accept':'application/vnd.github+json','Content-Type':'application/json'},body:body?JSON.stringify(body):undefined})
  .then(function(r){if(r.status===401)throw new Error('token');if(!r.ok)throw new Error('HTTP '+r.status);return r.json()});
}
function findGist(){
 var id=localStorage.getItem(K.gist);
 if(id)return Promise.resolve(id);
 return gh('GET','/gists?per_page=100').then(function(list){
  var g=list.filter(function(x){return x.files&&x.files[FILE]})[0];
  if(g){localStorage.setItem(K.gist,g.id);return g.id}
  return gh('POST','/gists',{description:DESC,public:false,files:(function(){var f={};f[FILE]={content:'{"keys":{}}'};return f})()})
   .then(function(n){localStorage.setItem(K.gist,n.id);return n.id});
 });
}
function readRemote(id){
 return gh('GET','/gists/'+id).then(function(g){
  var f=g.files&&g.files[FILE];if(!f)return {keys:{}};
  if(f.truncated)return fetch(f.raw_url,{cache:'no-store'}).then(function(r){return r.json()});
  try{return JSON.parse(f.content||'{}')}catch(e){return {keys:{}}}
 });
}
/* Marca quando cada chave mudou neste aparelho (para resolver conflito pelo mais recente). */
function scan(){
 var base=get(K.base,{}),dirty=get(K.dirty,{}),ch=false,now=Date.now();
 keys().forEach(function(k){var v=localStorage.getItem(k);if(v!==base[k]&&!dirty[k]){dirty[k]=now;ch=true}});
 if(ch)put(K.dirty,dirty);
 return Object.keys(dirty).length>0;
}
function mergeDone(a,b){var x={},y={};try{x=JSON.parse(a)||{}}catch(e){}try{y=JSON.parse(b)||{}}catch(e){}for(var k in y)if(!(k in x)||y[k]>x[k])x[k]=y[k];return JSON.stringify(x)}

/* onde fica a cópia na nuvem: conta (se entrou) ou gist */
function backend(){
 if(window.Conta&&Conta.signedIn())return {read:Conta.readData,write:Conta.writeData};
 if(localStorage.getItem(K.tok)){var gid;return {
  read:function(){return findGist().then(function(id){gid=id;return readRemote(id)})},
  write:function(o){var files={};files[FILE]={content:JSON.stringify(o)};return gh('PATCH','/gists/'+gid,{files:files})}
 }}
 return null;
}
function sync(reason){
 var be=backend();
 if(busy||!be)return Promise.resolve(null);
 if(!navigator.onLine)return Promise.resolve(null);
 busy=true;emit('start');scan();
 return be.read().then(function(remote){
  remote=remote&&remote.keys?remote:{keys:{}};
  var base=get(K.base,{}),dirty=get(K.dirty,{}),now=Date.now();
  var all={};keys().forEach(function(k){all[k]=1});Object.keys(remote.keys).forEach(function(k){if(synced(k))all[k]=1});
  var applied=[],pushed=0,out={};
  Object.keys(all).forEach(function(k){
   var L=localStorage.getItem(k),B=base[k],R=remote.keys[k];
   var lc=L!=null&&L!==B, rc=R&&R.v!==B;
   var val=L,t=(R&&R.t)||0;
   if(lc&&rc&&R.v!==L){
    var bk=(window.Modulos&&Modulos.isModKey(k))?k.replace(/^tmm-[a-z]+-/,'tmm-'):k;
    if(bk==='tmm-done'){val=mergeDone(L,R.v);t=now}
    else if(window.SyncMerge&&window.SyncMerge[bk]){val=window.SyncMerge[bk](L,R.v);t=now}
    else if(B===undefined){val=R.v;t=R.t}
    else if((dirty[k]||now)>=R.t){val=L;t=dirty[k]||now}
    else{val=R.v;t=R.t}
   }else if(lc){val=L;t=dirty[k]||now}
   else if(rc){val=R.v;t=R.t}
   else if(L==null&&R){val=R.v;t=R.t}
   if(val!=null&&val!==L){localStorage.setItem(k,val);applied.push(k)}
   if(val!=null){out[k]={v:val,t:t};if(!R||R.v!==val)pushed++}
   base[k]=val;
  });
  var done=function(){put(K.base,base);put(K.dirty,{});var info={at:Date.now(),applied:applied,pushed:pushed};put(K.last,info);busy=false;emit('done',info);return info};
  if(!pushed)return done();
  return be.write({updated:new Date().toISOString(),keys:out}).then(done);
 }).catch(function(e){busy=false;emit('error',e.message);return null});
}

var timer=null;
function start(){
 if(timer)return;
 setTimeout(function(){sync('abrir')},800);
 timer=setInterval(function(){if(document.visibilityState==='visible'&&scan())sync('mudou')},20000);
 setInterval(function(){if(document.visibilityState==='visible')sync('periodico')},180000);
 window.addEventListener('online',function(){sync('online')});
 document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'&&scan())sync('saiu');if(document.visibilityState==='visible')sync('voltou')});
}
/* apaga do aparelho tudo que sincroniza (ao sair da conta ou ao entrar com outra pessoa) */
function wipe(){keys().forEach(function(k){localStorage.removeItem(k)});[K.base,K.dirty,K.last].forEach(function(k){localStorage.removeItem(k)})}
window.Sync={
 on:function(f){listeners.push(f)},
 connected:function(){return !!localStorage.getItem(K.tok)||!!(window.Conta&&Conta.signedIn())},
 viaGist:function(){return !!localStorage.getItem(K.tok)},
 wipe:wipe,
 /* nova nuvem neste aparelho: o que já existe aqui conta como mudança local (mescla na primeira vez) */
 fresh:function(){put(K.base,{});localStorage.removeItem(K.dirty);localStorage.removeItem(K.last)},
 dirty:function(){return scan()},
 last:function(){return get(K.last,null)},
 now:function(){scan();return sync('manual')},
 connect:function(token){
  if(window.Conta&&Conta.signedIn())return Promise.reject(new Error('conta'));
  localStorage.setItem(K.tok,token.trim());localStorage.removeItem(K.gist);
  return gh('GET','/user').then(function(u){
   /* primeira vez neste aparelho: tudo que já existe aqui conta como mudança local */
   if(!localStorage.getItem(K.base))put(K.base,{});
   start();return sync('conectar').then(function(r){if(!r)throw new Error('sync');return u.login});
  }).catch(function(e){localStorage.removeItem(K.tok);throw e});
 },
 disconnect:function(){[K.tok,K.gist,K.base,K.dirty,K.last].forEach(function(k){localStorage.removeItem(k)})},
 start:start
};
if(backend())start();
})();
