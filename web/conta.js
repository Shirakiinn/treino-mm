/* Conta do aluno: login com Google ou e-mail e senha (Firebase Authentication)
   e progresso guardado no Firestore, no documento users/{uid} (só o dono lê e grava).
   Tudo por REST, sem SDK: funciona no app Android (WebView), no PC e offline (sync.js guarda e sobe depois).
   O SDK do Firebase (vendor/fb-google.js) só é carregado para a janela do Google, no navegador.
   Configuração pública do projeto: conta-config.js (window.TMM_FIREBASE). */
(function(){
'use strict';
var CFG=window.TMM_FIREBASE||{};
var KA='tmm-acc',KO='tmm-acc-owner';
var PAGES='https://shirakiinn.github.io/treino-mm/';
function emu(){return CFG.emulator||''}
function on(){return !!(CFG.apiKey&&CFG.projectId)}
function idt(p){return (emu()?emu().replace(/\/$/,'')+'/':'https://')+'identitytoolkit.googleapis.com/v1/accounts:'+p+'?key='+encodeURIComponent(CFG.apiKey)}
function stu(){return (emu()?emu().replace(/\/$/,'')+'/':'https://')+'securetoken.googleapis.com/v1/token?key='+encodeURIComponent(CFG.apiKey)}
function fsu(uid){return (CFG.firestore?CFG.firestore.replace(/\/$/,''):'https://firestore.googleapis.com')+'/v1/projects/'+CFG.projectId+'/databases/(default)/documents/users/'+uid}
function acc(){try{return JSON.parse(localStorage.getItem(KA)||'null')}catch(e){return null}}
function setAcc(a){if(a)localStorage.setItem(KA,JSON.stringify(a));else localStorage.removeItem(KA)}

var ERR={EMAIL_EXISTS:'Já existe uma conta com esse e-mail. Use "Entrar".',EMAIL_NOT_FOUND:'E-mail ou senha incorretos.',INVALID_PASSWORD:'E-mail ou senha incorretos.',
 INVALID_LOGIN_CREDENTIALS:'E-mail ou senha incorretos.',INVALID_EMAIL:'Esse e-mail não parece válido.',WEAK_PASSWORD:'A senha precisa ter pelo menos 6 caracteres.',
 MISSING_PASSWORD:'Digite a senha.',TOO_MANY_ATTEMPTS_TRY_LATER:'Muitas tentativas. Espere alguns minutos e tente de novo.',USER_DISABLED:'Esta conta foi desativada.',
 OPERATION_NOT_ALLOWED:'Esse jeito de entrar ainda não foi ligado no Firebase.',TOKEN_EXPIRED:'Sua sessão expirou. Entre de novo.',INVALID_REFRESH_TOKEN:'Sua sessão expirou. Entre de novo.',
 USER_NOT_FOUND:'Esta conta não existe mais.',rede:'Sem conexão. Confira a internet e tente de novo.'};
function msg(e){var c=(e&&e.message||'').split(' ')[0].split(':')[0];return ERR[c]||('Não deu certo ('+(e&&e.message||'erro')+').')}
function post(url,body,form){
 return fetch(url,{method:'POST',headers:{'Content-Type':form?'application/x-www-form-urlencoded':'application/json'},body:form?body:JSON.stringify(body)})
  .catch(function(){throw new Error('rede')})
  .then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok)throw new Error((j.error&&j.error.message)||('HTTP '+r.status));return j})});
}
/* guarda a sessão; se o aparelho tinha o progresso de outra pessoa, limpa antes */
function begin(j,prov){
 var a={uid:j.localId||j.user_id,email:j.email||'',name:j.displayName||'',prov:prov,rt:j.refreshToken||j.refresh_token,it:j.idToken||j.id_token,exp:Date.now()+((+(j.expiresIn||j.expires_in)||3600)-60)*1000};
 var owner=localStorage.getItem(KO),S=window.Sync;
 if(owner&&owner!==a.uid){localStorage.removeItem('tmm-prof');localStorage.removeItem('tmm-ppl')}
 if(S){if(owner&&owner!==a.uid)S.wipe();if(S.viaGist())S.disconnect();S.fresh()}
 setAcc(a);localStorage.setItem(KO,a.uid);
 return a;
}
function token(){
 var a=acc();if(!a)return Promise.reject(new Error('auth'));
 if(a.it&&Date.now()<a.exp)return Promise.resolve(a.it);
 return post(stu(),'grant_type=refresh_token&refresh_token='+encodeURIComponent(a.rt),true).then(function(j){
  a.it=j.id_token;a.rt=j.refresh_token||a.rt;a.exp=Date.now()+((+j.expires_in||3600)-60)*1000;setAcc(a);return a.it;
 },function(e){if(/TOKEN_EXPIRED|INVALID_REFRESH_TOKEN|USER_NOT_FOUND|USER_DISABLED/.test(e.message)){emit('expirou');throw new Error('auth')}throw e});
}
var ls=[];function emit(ev){ls.forEach(function(f){try{f(ev)}catch(e){}})}

/* dados no Firestore: {keys:{chave:{v,t}}} comprimido (gzip) num campo bytes; nome e e-mail ficam visíveis para um painel futuro */
function b64(u8){var s='';for(var i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)}
function unb64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function gz(str){if(!window.CompressionStream)return Promise.resolve(null);return new Response(new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer().then(function(b){return new Uint8Array(b)})}
function gunz(u8){return new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).text()}
function fsReq(method,body){
 var a=acc();
 return token().then(function(t){
  return fetch(fsu(a.uid),{method:method,cache:'no-store',headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined}).catch(function(){throw new Error('rede')});
 }).then(function(r){
  if(r.status===404&&method==='GET')return null;
  if(r.status===401||r.status===403)throw new Error('auth');
  if(!r.ok)throw new Error('HTTP '+r.status);
  return r.json();
 });
}
/* acesso genérico ao Firestore (perfis públicos, nomes de usuário, recados): path relativo a /documents */
function docs(){return (CFG.firestore?CFG.firestore.replace(/\/$/,''):'https://firestore.googleapis.com')+'/v1/projects/'+CFG.projectId+'/databases/(default)/documents'}
function fs(method,path,body){
 return token().then(function(t){
  return fetch(docs()+'/'+path,{method:method,cache:'no-store',headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined}).catch(function(){throw new Error('rede')});
 }).then(function(r){
  if(r.status===404)return null;
  if(r.status===409)throw new Error('existe');
  if(r.status===401||r.status===403)throw new Error('negado');
  if(!r.ok)throw new Error('HTTP '+r.status);
  return r.status===204?{}:r.json().catch(function(){return {}});
 });
}
function readData(){
 return fsReq('GET').then(function(d){
  var f=d&&d.fields;if(!f)return {keys:{}};
  if(f.gz&&f.gz.bytesValue)return gunz(unb64(f.gz.bytesValue)).then(JSON.parse);
  if(f.data&&f.data.stringValue)return JSON.parse(f.data.stringValue);
  return {keys:{}};
 });
}
function writeData(o){
 var a=acc(),s=JSON.stringify(o);
 return gz(s).then(function(z){
  var f={updated:{timestampValue:new Date().toISOString()},email:{stringValue:a.email||''},name:{stringValue:a.name||''},
   aulas:{integerValue:String(Object.keys((function(){try{return JSON.parse((o.keys['tmm-done']||{}).v||'{}')}catch(e){return {}}})()).length)}};
  if(z)f.gz={bytesValue:b64(z)};else f.data={stringValue:s};
  return fsReq('PATCH',{fields:f});
 });
}

/* ---------- Google ---------- */
function loadScript(src){return new Promise(function(ok,no){var s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=function(){no(new Error('rede'))};document.head.appendChild(s)})}
/* abre a janela do Google (navegador) e devolve o refresh token da sessão Firebase */
function googlePopup(){
 return (window.FBGoogle?Promise.resolve():loadScript('vendor/fb-google.js')).then(function(){return FBGoogle.signIn(CFG)});
}
function isApp(){return !!window.AndroidApp}
function appShell(){try{return JSON.parse(AndroidApp.info()).shell||0}catch(e){return 0}}
function google(){
 if(isApp()){
  /* WebView não pode abrir o login do Google: vai para o navegador e volta pelo link treinomm://login */
  AndroidApp.open(PAGES+'#/entrar-app');
  return Promise.resolve('fora');
 }
 return googlePopup().then(function(r){return fromRefresh(r.refreshToken,'google',r)});
}
/* entra a partir de um refresh token (vindo do Google no navegador ou do link de volta para o app) */
function fromRefresh(rt,prov,extra){
 return post(stu(),'grant_type=refresh_token&refresh_token='+encodeURIComponent(rt),true).then(function(j){
  return post(idt('lookup'),{idToken:j.id_token}).then(function(l){
   var u=(l.users||[])[0]||{};
   return begin({localId:j.user_id,email:u.email||(extra&&extra.email),displayName:u.displayName||(extra&&extra.name),refreshToken:j.refresh_token,idToken:j.id_token,expiresIn:j.expires_in},prov||'google');
  });
 });
}

/* ---------- e-mail e senha ---------- */
function signUp(name,email,pass){
 return post(idt('signUp'),{email:email.trim(),password:pass,returnSecureToken:true}).then(function(j){
  if(!name)return j;
  return post(idt('update'),{idToken:j.idToken,displayName:name.trim(),returnSecureToken:true}).then(function(u){j.displayName=u.displayName;if(u.idToken){j.idToken=u.idToken;j.refreshToken=u.refreshToken}return j},function(){return j});
 }).then(function(j){return begin(j,'email')});
}
function signIn(email,pass){return post(idt('signInWithPassword'),{email:email.trim(),password:pass,returnSecureToken:true}).then(function(j){return begin(j,'email')})}
function reset(email){return post(idt('sendOobCode'),{requestType:'PASSWORD_RESET',email:email.trim()})}

function signOut(wipe){
 setAcc(null);localStorage.removeItem(KO);localStorage.removeItem('tmm-prof');localStorage.removeItem('tmm-ppl');
 if(wipe&&window.Sync)Sync.wipe();
}
window.Conta={
 configured:on,signedIn:function(){return on()&&!!acc()},user:acc,
 on:function(f){ls.push(f)},
 google:google,googlePopup:googlePopup,fromRefresh:fromRefresh,signUp:signUp,signIn:signIn,reset:reset,signOut:signOut,
 readData:readData,writeData:writeData,fs:fs,msg:msg,isApp:isApp,appShell:appShell,PAGES:PAGES
};
})();
