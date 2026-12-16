/* Lado social (estilo Duolingo) para a turma: perfil público, amigos, liga semanal, medalhas e recados (🙌 / cutucar).
   Firestore (regras em firebase/firestore.rules):
   - profiles/{uid}: perfil público (qualquer pessoa logada lê; só o dono grava)
   - profiles/{uid}/kudos/{id}: recados recebidos (qualquer um cria como ele mesmo; só o dono lê e apaga)
   - handles/{nome}: reserva do @usuário (único)
   - fotos/{uid}: foto grande (640px) para abrir em tela cheia; a pequena (ft, 192px) fica no próprio perfil
   Local: tmm-soc (medalhas sociais e envios do dia, sincroniza), tmm-prof (meu perfil), tmm-ppl (cache da turma). */
(function(){
'use strict';
var C=window.Conta;if(!C)return;
var KS='tmm-soc',KP='tmm-prof',KL='tmm-ppl';
function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function put(k,v){localStorage.setItem(k,JSON.stringify(v))}
function day(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function monday(d){d=d?new Date(d):new Date();var w=(d.getDay()+6)%7;d.setDate(d.getDate()-w);return day(d)}
function prevMonday(k){var p=k.split('-');return monday(new Date(+p[0],+p[1]-1,+p[2]-7))}
function weekEnd(){var d=new Date(),w=(d.getDay()+6)%7;var e=new Date(d.getFullYear(),d.getMonth(),d.getDate()+(6-w),23,59,59);return e}
function left(){var ms=weekEnd()-new Date(),h=Math.floor(ms/3600000);return h>=48?Math.floor(h/24)+' dias':h>=1?h+' h':'menos de 1 h'}

/* ---------- Firestore <-> objeto ---------- */
function enc(v){
 if(v==null)return {nullValue:null};
 if(typeof v==='boolean')return {booleanValue:v};
 if(typeof v==='number')return Number.isInteger(v)?{integerValue:String(v)}:{doubleValue:v};
 if(typeof v==='string')return {stringValue:v};
 if(Array.isArray(v))return {arrayValue:{values:v.map(enc)}};
 var f={};for(var k in v)f[k]=enc(v[k]);return {mapValue:{fields:f}};
}
function dec(x){
 if(!x)return null;
 if('stringValue' in x)return x.stringValue;if('integerValue' in x)return +x.integerValue;if('doubleValue' in x)return x.doubleValue;
 if('booleanValue' in x)return x.booleanValue;if('nullValue' in x)return null;if('timestampValue' in x)return x.timestampValue;
 if('arrayValue' in x)return (x.arrayValue.values||[]).map(dec);
 if('mapValue' in x)return fields(x.mapValue.fields||{});return null;
}
function fields(f){var o={};for(var k in f)o[k]=dec(f[k]);return o}
function encF(o){var f={};for(var k in o)f[k]=enc(o[k]);return f}

/* ---------- ligas e medalhas ---------- */
var LIGAS=[['Bronze','#c77d4a','🥉'],['Prata','#8d9aa6','🥈'],['Ouro','#e0a800','🥇'],['Rubi','#e0245e','💎'],['Diamante','#1f9cf0','👑']];
var MED=[
 {id:'perfil',ic:'🪪',t:'Cara nova',d:'Criar o perfil público'},
 {id:'amigo1',ic:'🤝',t:'Primeiro amigo',d:'Seguir alguém'},
 {id:'amigo5',ic:'👥',t:'Turma reunida',d:'Seguir 5 pessoas'},
 {id:'popular',ic:'⭐',t:'Popular',d:'Ter 5 seguidores'},
 {id:'hi5',ic:'🙌',t:'Incentivador',d:'Mandar 5 parabéns'},
 {id:'liga',ic:'📈',t:'Subiu de liga',d:'Ficar entre os 3 primeiros da semana'},
 {id:'top1',ic:'🏅',t:'Campeão da semana',d:'Terminar a semana em 1º lugar na liga'},
 {id:'diamante',ic:'👑',t:'Diamante',d:'Chegar à liga Diamante'}
];
/* opções do perfil (Arthur aprova/ajusta a lista) */
var TIMES=['SAP','EBS','TMS','Outro'];
var PROJS=['Reforma tributária','Automação','GPD','On-Call','Nenhum no momento','Outro'];
var MODS=['MM · Compras e estoque','SD · Vendas','FI/CO · Financeiro e Controladoria','PP · Produção','HCM · RH e folha','ABAP · Programação','Basis · Administração','GRC/DRC · Mensageria NF-e','Ainda não sei'];
function sel(id,label,opts,cur){return '<label class="muted so-lb" for="'+id+'">'+label+'</label><select class="acc-in so-sel" id="'+id+'"><option value="">Escolha…</option>'+opts.map(function(o){return '<option'+(o===cur?' selected':'')+'>'+esc(o)+'</option>'}).join('')+(cur&&opts.indexOf(cur)<0?'<option selected>'+esc(cur)+'</option>':'')+'</select>'}
function tags(p){return [p.team,p.proj,p.mod?p.mod.split(' · ')[0].replace(/^GRC$/,'GRC/DRC'):''].filter(Boolean).map(esc).join(' · ')}
var COR=['#1f9cf0','#14a38b','#8e5cf7','#ff8a00','#e0245e','#16a06b','#ee7410','#5b6b7b','#c25bd6','#1d1d1b'];
var ICO=['📦','🚚','🏭','🧾','💼','🧠','📊','🛠️','🦊','🐼','🐯','🦉','🐧','🐙','🐱','🐶','🦁','🚀','⚡','🎧','☕','🌵','🌻','🎮','⚽','🎸','🍕','🌙'];
/* moldura: liberada pelo nível (1, 3, 6, 10, 14) */
var SVG_PEN='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';
var SVG_LOCK='<svg viewBox="0 0 24 24" fill="#fff"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z"/></svg>';
var SVG_CAM='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
var MOL=[['Nenhuma',1,''],['Bronze',3,'#c77d4a'],['Prata',6,'#9aa7b3'],['Ouro',10,'#e0a800'],['Diamante',14,'linear-gradient(135deg,#5ee7ff,#1f9cf0,#8e5cf7)']];

var soc=get(KS,{});soc.ach=soc.ach||{};soc.hi5=soc.hi5||{};soc.nudge=soc.nudge||{};soc.sent=soc.sent||0;
function saveSoc(){put(KS,soc)}
function medal(id){if(soc.ach[id])return;soc.ach[id]=Date.now();saveSoc();var m=MED.filter(function(x){return x.id===id})[0];if(m&&window.__toast)__toast(m.ic+' Medalha nova: '+m.t+'!');dirtyPub()}

/* ---------- meu progresso (vem do Gami) ---------- */
function gami(){return get('tmm-gami',{xp:{},ach:{}})}
function myStats(){
 var g=gami(),wk=monday(),w=0,t=0,last='';
 for(var k in g.xp){t+=g.xp[k];if(k>=wk)w+=g.xp[k];if(g.xp[k]>0&&k>last)last=k}
 var s=window.Gami?Gami.stats():{streak:0,level:{n:1},lessons:0,ach:{}};
 return {xp:t,wxp:w,wk:wk,streak:s.streak,best:s.best||0,level:s.level.n,aulas:s.lessons,lastDay:last,ach:Object.keys(s.ach||{})};
}

/* ---------- turma (todos os perfis) ---------- */
var people=null,loading=null;
function uid(){var a=C.user();return a&&a.uid}
function load(force){
 var c=get(KL,null);
 if(!force&&c&&Date.now()-c.at<180000){people=c.list;return Promise.resolve(people)}
 if(loading)return loading;
 var out=[];
 function page(tok){
  return C.fs('GET','profiles?pageSize=300'+(tok?'&pageToken='+encodeURIComponent(tok):'')).then(function(r){
   ((r&&r.documents)||[]).forEach(function(d){var p=fields(d.fields||{});p.uid=d.name.split('/').pop();out.push(p)});
   if(r&&r.nextPageToken&&out.length<2000)return page(r.nextPageToken);
  });
 }
 loading=page().then(function(){people=out;put(KL,{at:Date.now(),list:out});loading=null;var me=out.filter(function(p){return p.uid===uid()})[0];if(me)put(KP,me);return out},function(e){loading=null;if(c){people=c.list;return people}throw e});
 return loading;
}
function me(){var m=get(KP,null);return m&&m.uid===uid()?m:null}
function byId(id){return (people||[]).filter(function(p){return p.uid===id})[0]}
function wxpOf(p){return p.wk===monday()?(p.wxp||0):0}
function lastOf(p,lw){return p.wk===lw?{xp:p.wxp||0,lg:p.league||0}:p.pwk===lw?{xp:p.pwxp||0,lg:p.pleague||0}:{xp:0,lg:p.wk&&p.wk<lw?(p.league||0):(p.pleague!=null?p.pleague:(p.league||0))}}

/* ---------- publicar meu perfil ---------- */
var pubT=null,pubBusy=false;
function dirtyPub(){clearTimeout(pubT);pubT=setTimeout(publish,4000)}
function publish(){
 var m=me();if(!m||pubBusy||!navigator.onLine)return Promise.resolve(null);
 pubBusy=true;
 var s=myStats(),upd={xp:s.xp,streak:s.streak,best:s.best,level:s.level,aulas:s.aulas,lastDay:s.lastDay,ach:s.ach,soc:Object.keys(soc.ach),mods:window.Modulos?Modulos.resumo():{},up:Date.now()};
 var roll=null;
 if(m.wk&&m.wk!==s.wk)roll=rollover(m,s);
 upd.wk=s.wk;upd.wxp=s.wxp;
 if(roll){upd.pwk=m.wk;upd.pwxp=m.wxp||0;upd.pleague=m.league||0;upd.league=roll.league}
 var mask=Object.keys(upd).map(function(k){return 'updateMask.fieldPaths='+k}).join('&');
 return C.fs('PATCH','profiles/'+m.uid+'?'+mask,{fields:encF(upd)}).then(function(){
  for(var k in upd)m[k]=upd[k];put(KP,m);pubBusy=false;
  if(roll){if(roll.up)medal('liga');if(roll.rank===1&&roll.xp>0)medal('top1');if(roll.league===4)medal('diamante');soc.note=roll;saveSoc();showNote()}
  return m;
 },function(){pubBusy=false;return null});
}
/* virada da semana: os 3 primeiros da liga (com XP) sobem; quem ficou a semana sem XP desce */
function rollover(m,s){
 var lw=m.wk,lg=m.league||0;
 var grp=(people||[]).filter(function(p){return !p.hidden&&lastOf(p,lw).lg===lg}).map(function(p){return {uid:p.uid,xp:p.uid===m.uid?(m.wxp||0):lastOf(p,lw).xp}});
 if(!grp.some(function(p){return p.uid===m.uid}))grp.push({uid:m.uid,xp:m.wxp||0});
 grp.sort(function(a,b){return b.xp-a.xp});
 var rank=grp.findIndex(function(p){return p.uid===m.uid})+1,xp=m.wxp||0,nl=lg,up=false;
 if(rank<=3&&xp>0&&lg<LIGAS.length-1){nl=lg+1;up=true}
 else if(xp===0&&lg>0)nl=lg-1;
 if(m.hidden)nl=lg;
 return {league:nl,from:lg,rank:rank,of:grp.length,xp:xp,up:up,week:lw};
}
function showNote(){
 var n=soc.note;if(!n||n.shown||!window.__toast)return;
 n.shown=1;saveSoc();
 var L=LIGAS[n.league];
 __toast(n.league>n.from?L[2]+' Você subiu para a liga '+L[0]+'! ('+n.rank+'º lugar na semana passada)':n.league<n.from?'Semana passada sem XP: você voltou para a liga '+L[0]+'. Bora recuperar!':'Semana passada: '+n.rank+'º lugar na liga '+L[0]+'.',null,null,7000);
}

/* ---------- recados ---------- */
function inbox(){
 var m=me();if(!m)return;
 C.fs('GET','profiles/'+m.uid+'/kudos?pageSize=50').then(function(r){
  var ds=(r&&r.documents)||[];if(!ds.length)return;
  var hi=[],nu=[];
  ds.forEach(function(d){var k=fields(d.fields||{});(k.t==='nudge'?nu:hi).push(k.fromName||'Alguém');C.fs('DELETE',d.name.split('/documents/')[1]).catch(function(){})});
  var names=function(a){a=a.filter(function(x,i){return a.indexOf(x)===i});return a.length>2?a.slice(0,2).join(', ')+' e mais '+(a.length-2):a.join(' e ')};
  var t=window.__toast;if(!t)return;
  if(hi.length)t('🙌 '+names(hi)+' '+(hi.length>1?'mandaram':'mandou')+' parabéns pelo seu estudo!',null,null,7000);
  if(nu.length)setTimeout(function(){t('👉 '+names(nu)+' '+(nu.length>1?'cutucaram':'cutucou')+' você: bora estudar hoje?','Estudar',function(){location.hash='#/curso'},9000)},hi.length?7500:0);
 }).catch(function(){});
}
function send(to,t){
 var m=me();if(!m)return Promise.reject(new Error('perfil'));
 var store=t==='nudge'?soc.nudge:soc.hi5;
 if(store[to]===day())return Promise.reject(new Error('hoje'));
 return C.fs('POST','profiles/'+to+'/kudos',{fields:encF({from:m.uid,fromName:m.name||'',t:t,at:Date.now()})}).then(function(){
  store[to]=day();if(t==='hi5'){soc.sent++;if(soc.sent>=5)medal('hi5')}saveSoc();
 });
}

/* ---------- seguir ---------- */
function follow(id,on){
 var m=me();if(!m)return Promise.reject(new Error('perfil'));
 var f=(m.following||[]).filter(function(x){return x!==id});if(on)f.push(id);
 return C.fs('PATCH','profiles/'+m.uid+'?updateMask.fieldPaths=following',{fields:encF({following:f})}).then(function(){
  m.following=f;put(KP,m);var pm=byId(m.uid);if(pm)pm.following=f;
  if(f.length>=1)medal('amigo1');if(f.length>=5)medal('amigo5');
 });
}
function followers(id){return (people||[]).filter(function(p){return (p.following||[]).indexOf(id)>=0})}

/* ---------- avatar ---------- */
function av(p,size){
 p=p||{};var a=p.av||{},c=COR[a.c||0]||COR[0],i=a.i!=null?ICO[a.i]:null,f=MOL[a.f||0]||MOL[0];
 var ft=p.ft&&window.Foto&&Foto.valida(p.ft);
 var inner=ft?'<img src="'+p.ft+'" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block">':i?'<span style="font-size:'+Math.round(size*.52)+'px;line-height:1">'+i+'</span>':'<b style="font-size:'+Math.round(size*.42)+'px;color:#fff">'+esc(((p.name||'?').trim()[0]||'?').toUpperCase())+'</b>';
 var ring=f[2]?'padding:'+Math.max(2,Math.round(size*.06))+'px;background:'+f[2]+';':'';
 return '<span class="so-av" style="width:'+size+'px;height:'+size+'px;'+ring+'"><span style="background:'+(ft?'var(--line)':c)+'">'+inner+'</span></span>';
}
function liga(n,small){var L=LIGAS[n||0];return '<span class="so-lg'+(small?' sm':'')+'" style="--lc:'+L[1]+'">'+L[2]+' '+L[0]+'</span>'}

/* ---------- telas ---------- */
var css=document.createElement('style');css.textContent=
 '.so-av{display:inline-block;border-radius:50%;flex:none;box-sizing:border-box}.so-av>span{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}'+
 '.so-lg{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:99px;font-weight:800;font-size:13px;color:var(--lc);background:color-mix(in srgb,var(--lc) 14%,transparent);border:2px solid color-mix(in srgb,var(--lc) 40%,transparent)}.so-lg.sm{font-size:11px;padding:1px 7px;border-width:1px}'+
 '.so-tabs{display:flex;gap:8px;margin:0 0 12px}.so-tabs a{flex:1;text-align:center;padding:10px;border-radius:12px;border:2px solid var(--line);font-weight:800;text-decoration:none;color:var(--ink)}.so-tabs a.on{border-color:var(--pri,#1f9cf0);color:var(--pri,#1f9cf0);background:color-mix(in srgb,var(--pri,#1f9cf0) 8%,transparent)}'+
 '.so-hd{display:flex;align-items:center;gap:12px}.so-hd h2{margin:0;font-size:20px}.so-hd small{color:var(--mut,#888)}'+
 '.so-rk{list-style:none;margin:0;padding:0}.so-rk li{display:flex;align-items:center;gap:10px;padding:9px 6px;border-bottom:1px solid var(--line)}.so-rk li:last-child{border:0}.so-rk li.me{background:color-mix(in srgb,var(--pri,#1f9cf0) 10%,transparent);border-radius:12px}'+
 '.so-rk .n{width:26px;text-align:center;font-weight:900;color:var(--mut,#888)}.so-rk .n.g{color:#e0a800}.so-rk .n.s{color:#8d9aa6}.so-rk .n.b{color:#c77d4a}'+
 '.so-rk .who{flex:1;min-width:0;text-decoration:none;color:inherit}.so-rk .who b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.so-rk .who small{color:var(--mut,#888)}.so-rk .x{font-weight:800;white-space:nowrap}'+
 '.so-zone{font-size:12px;font-weight:800;text-align:center;padding:6px;margin:4px 0;border-radius:8px}.so-zone.up{color:#16a06b;background:color-mix(in srgb,#16a06b 12%,transparent)}.so-zone.dn{color:#e5484d;background:color-mix(in srgb,#e5484d 10%,transparent)}'+
 '.so-btn{border:2px solid var(--line);border-bottom-width:3px;background:var(--card);color:var(--ink);border-radius:10px;padding:6px 10px;font:800 13px inherit;font-family:inherit;cursor:pointer;white-space:nowrap}.so-btn.pri{background:var(--pri,#1f9cf0);border-color:transparent;color:#fff}.so-btn:disabled{opacity:.5}'+
 '.so-pick{display:flex;flex-wrap:wrap;gap:8px}.so-pick button{width:44px;height:44px;border-radius:50%;border:3px solid transparent;font-size:22px;cursor:pointer;background:var(--card);box-shadow:0 0 0 1px var(--line)}.so-pick button.on{border-color:var(--pri,#1f9cf0)}.so-pick button:disabled{opacity:.35}'+
 '.so-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.so-stats div{border:2px solid var(--line);border-radius:12px;padding:10px;display:flex;gap:8px;align-items:center}.so-stats b{display:block;font-size:18px}.so-stats small{color:var(--mut,#888)}'+
 '.so-med{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.so-med div{text-align:center;font-size:11px;line-height:1.2}.so-med div i{display:block;font-style:normal;font-size:28px;margin-bottom:2px}.so-med div.off{opacity:.3;filter:grayscale(1)}'+
 '.so-pick button.lk{opacity:1;cursor:default}.so-pick .so-lk{display:inline-flex;align-items:center;gap:1px;padding:2px 4px 2px 3px;border-radius:99px;background:rgba(20,24,30,.72);color:#fff;font:900 10.5px/1 var(--fun)}.so-lk svg{width:9px;height:9px}.so-pick button.lk{padding:0;overflow:hidden}.so-pick button{background-origin:border-box!important;background-repeat:no-repeat!important}'+
 '.so-ave{position:relative;border:0;background:none;padding:0;cursor:pointer;border-radius:50%;display:inline-block;line-height:0}.so-ave .so-av{display:block}.so-hov{position:absolute;inset:0;border-radius:50%;background:rgba(0,0,0,.45);display:grid;place-items:center;opacity:0;transition:opacity .15s}.so-ave:hover .so-hov,.so-ave:focus-visible .so-hov{opacity:1}.so-hov svg{width:34px;height:34px}.so-pen{position:absolute;right:-2px;bottom:-2px;width:34px;height:34px;border-radius:50%;background:var(--pri,#14a38b);display:grid;place-items:center;border:3px solid var(--card);box-shadow:0 2px 0 rgba(0,0,0,.18)}.so-pen svg{width:16px;height:16px}.so-ftv{border:0;background:none;padding:0;cursor:zoom-in;border-radius:50%}'+
 '.so-big{text-align:center}.so-big h2{margin:8px 0 0}.so-big .h{color:var(--mut,#888)}.so-big p{margin:6px 0}'+
 '.so-lb{display:block;font-size:13px;margin:0 0 4px}.so-sel{appearance:none;-webkit-appearance:none;background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 20px) 55%,calc(100% - 14px) 55%;background-size:6px 6px;background-repeat:no-repeat;padding-right:36px}'+
 '.so-at{position:relative}.so-at span{position:absolute;left:14px;top:calc(50% - 5px);transform:translateY(-50%);font-size:16px;line-height:1;font-weight:800;color:var(--mut,#888);pointer-events:none}.so-at input{padding-left:30px}'+
 '.so-sw{display:flex;align-items:center;gap:12px;margin:4px 0 14px;padding:12px;border:2px solid var(--line);border-radius:12px;cursor:pointer}.so-sw>span{flex:1}.so-sw b{display:block}.so-sw small{color:var(--mut,#888);font-size:12px}.so-sw input{position:absolute;opacity:0;pointer-events:none}'+
 '.so-sw i{flex:none;width:46px;height:28px;border-radius:99px;background:var(--line);position:relative;transition:.2s}.so-sw i:after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:.2s}.so-sw input:checked+i{background:var(--pri,#1f9cf0)}.so-sw input:checked+i:after{left:21px}'+
 '.so-tag{display:inline-block;padding:3px 10px;border-radius:99px;background:color-mix(in srgb,var(--pri,#1f9cf0) 10%,transparent);color:var(--pri,#1f9cf0);font-weight:700;font-size:13px}'+
 '.so-pc{display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit}.so-pc b{font-family:var(--fun);font-weight:900;font-size:18px}.so-pc small{font-family:var(--fun);font-weight:700}'+'.so-acts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:10px;margin-top:12px}.so-t{display:flex;align-items:center;gap:10px;min-width:0;padding:9px 12px;border-radius:14px;border:2px solid var(--line);border-bottom-width:4px;background:var(--card);color:var(--ink);text-decoration:none;font-family:var(--fun)}.so-t:active{transform:translateY(2px);border-bottom-width:2px}.so-t.lg{background:color-mix(in srgb,var(--lc) 14%,var(--card));border-color:color-mix(in srgb,var(--lc) 45%,var(--line))}.so-t i{font-style:normal;font-size:24px;line-height:1;flex:none}.so-t span{display:flex;flex-direction:column;min-width:0}.so-t b{font-weight:900;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.so-t.lg b{color:color-mix(in srgb,var(--lc) 75%,var(--ink))}.so-t small{font-weight:700;font-size:12px;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.so-wk{display:flex;justify-content:space-between;gap:8px;margin-top:10px;font:800 12.5px var(--fun);color:var(--soft)}.so-wk b{color:var(--acc)}';
document.head.appendChild(css);

function needLogin(ctx){
 ctx.view.innerHTML='<div class="card" style="text-align:center"><p><b>Entre na sua conta</b> para ver a liga e seguir a turma.</p><a class="btn3d w" href="#/conta">Entrar</a></div>';
}
function tabs(cur){return '<div class="so-tabs"><a href="#/social"'+(cur==='liga'?' class="on"':'')+'>🏆 Liga</a><a href="#/social/amigos"'+(cur==='amigos'?' class="on"':'')+'>👥 Amigos</a><a href="#/u/'+uid()+'"'+(cur==='eu'?' class="on"':'')+'>🪪 Perfil</a></div>'}
function loadingView(ctx){ctx.view.innerHTML='<p class="muted" style="text-align:center;margin-top:40px">Carregando a turma…</p>'}
function failView(ctx,e){ctx.view.innerHTML='<div class="card"><b>Não consegui carregar a turma.</b><p class="muted">'+(e&&e.message==='negado'?'O servidor recusou o acesso. As regras do Firestore precisam ser atualizadas.':'Confira a internet e tente de novo.')+'</p><button class="btn3d w" onclick="location.reload()">Tentar de novo</button></div>'}

function row(p,i,mine,extra){
 var cls=i===0?'g':i===1?'s':i===2?'b':'';
 return '<li'+(mine?' class="me"':'')+'><span class="n '+cls+'">'+(i+1)+'</span>'+av(p,40)+'<a class="who" href="#/u/'+p.uid+'"><b>'+esc(p.name||'Sem nome')+(mine?' (você)':'')+'</b><small>'+(p.handle?'@'+esc(p.handle):'')+(p.streak?' · 🔥 '+p.streak:'')+'</small></a>'+(extra||'')+'</li>';
}
function ligaPage(ctx,sub){
 var m=me();
 var mode=sub==='amigos-xp'?'amigos':'liga';
 var lg=(m&&m.league)||0,list;
 if(mode==='liga')list=people.filter(function(p){return !p.hidden&&(p.league||0)===lg||p.uid===m.uid});
 else list=people.filter(function(p){return p.uid===m.uid||(m.following||[]).indexOf(p.uid)>=0});
 list=list.slice().sort(function(a,b){return wxpOf(b)-wxpOf(a)||(b.xp||0)-(a.xp||0)});
 var h=tabs('liga')+'<div class="card"><div class="so-hd"><span style="font-size:42px">'+LIGAS[lg][2]+'</span><div style="flex:1"><h2>Liga '+LIGAS[lg][0]+'</h2><small>Termina em '+left()+' · domingo, 23h59</small></div></div>'+
  '<div class="seg" id="somode" style="margin-top:12px"><button data-v="liga"'+(mode==='liga'?' class="on"':'')+'>Minha liga</button><button data-v="amigos-xp"'+(mode==='amigos'?' class="on"':'')+'>Só amigos</button></div></div>';
 h+='<div class="card"><ul class="so-rk">';
 var zeroIdx=list.findIndex(function(p){return wxpOf(p)===0});
 list.forEach(function(p,i){
  if(mode==='liga'&&i===3&&list.length>3&&lg<LIGAS.length-1)h+='<li class="so-zone up" style="display:block;border:0">▲ Zona de promoção: os 3 primeiros sobem para '+LIGAS[lg+1][0]+'</li>';
  if(mode==='liga'&&i===zeroIdx&&lg>0)h+='<li class="so-zone dn" style="display:block;border:0">▼ Sem XP na semana: volta para '+LIGAS[lg-1][0]+'</li>';
  h+=row(p,i,p.uid===m.uid,'<span class="x">'+wxpOf(p)+' XP</span>');
 });
 if(mode==='amigos'&&list.length<2)h+='<li style="display:block;border:0"><p class="muted">Você ainda não segue ninguém. <a href="#/social/amigos">Encontrar pessoas ›</a></p></li>';
 h+='</ul></div><p class="muted" style="font-size:13px;text-align:center">Top 3 sobem · semana sem XP desce</p>';
 ctx.view.innerHTML=h;
 var sm=$('#somode');if(sm)sm.onclick=function(e){var b=e.target.closest('button');if(b)location.hash=b.dataset.v==='liga'?'#/social':'#/social/amigos-xp'};
}
function friendsPage(ctx){
 var m=me(),f=m.following||[],q=ctx.q||'';
 var mine=people.filter(function(p){return f.indexOf(p.uid)>=0}).sort(function(a,b){return wxpOf(b)-wxpOf(a)});
 var fol=followers(m.uid).length;
 var h=tabs('amigos')+'<div class="card"><div class="kv"><span>Seguindo</span><b>'+f.length+'</b></div><div class="kv"><span>Seguidores</span><b>'+fol+'</b></div></div>';
 h+='<h3 class="mod">Seguindo</h3><div class="card"><ul class="so-rk">';
 if(!mine.length)h+='<li style="display:block;border:0"><p class="muted" style="margin:0">Siga colegas para ver como estão e mandar incentivo.</p></li>';
 mine.forEach(function(p){
  var today=p.lastDay===day(),hi=soc.hi5[p.uid]===day(),nu=soc.nudge[p.uid]===day();
  var act=today?'<button class="so-btn" data-hi="'+p.uid+'"'+(hi?' disabled':'')+'>'+(hi?'🙌 Enviado':'🙌 Parabéns')+'</button>':'<button class="so-btn" data-nu="'+p.uid+'"'+(nu?' disabled':'')+'>'+(nu?'👉 Cutucado':'👉 Cutucar')+'</button>';
  h+='<li>'+av(p,40)+'<a class="who" href="#/u/'+p.uid+'"><b>'+esc(p.name||'Sem nome')+'</b><small>'+(today?'✅ estudou hoje':'⏳ ainda não estudou hoje')+' · '+wxpOf(p)+' XP na semana</small></a>'+act+'</li>';
 });
 h+='</ul></div><h3 class="mod">Encontrar pessoas</h3><div class="card"><input class="acc-in" id="soq" placeholder="Buscar por nome ou @usuário" value="'+esc(q)+'" autocomplete="off"><ul class="so-rk" id="sores"></ul></div>';
 ctx.view.innerHTML=h;
 function res(){
  var t=($('#soq').value||'').trim().toLowerCase().replace(/^@/,'');
  var r=people.filter(function(p){return p.uid!==m.uid&&!p.hidden&&f.indexOf(p.uid)<0&&(!t||(p.name||'').toLowerCase().indexOf(t)>=0||(p.handle||'').indexOf(t)>=0)}).slice(0,30);
  $('#sores').innerHTML=r.length?r.map(function(p){return '<li>'+av(p,40)+'<a class="who" href="#/u/'+p.uid+'"><b>'+esc(p.name||'Sem nome')+'</b><small>'+(p.handle?'@'+esc(p.handle):'')+(tags(p)?' · '+tags(p):'')+'</small></a><button class="so-btn pri" data-fo="'+p.uid+'">Seguir</button></li>'}).join(''):'<li style="display:block;border:0"><p class="muted" style="margin:0">'+(t?'Ninguém com esse nome.':'Você já segue todo mundo!')+'</p></li>';
 }
 res();$('#soq').oninput=function(){ctx.q=this.value;res()};
 ctx.view.onclick=function(e){
  var b=e.target.closest('button');if(!b)return;
  if(b.dataset.fo){b.disabled=true;follow(b.dataset.fo,true).then(function(){ctx.toast('Seguindo!');friendsPage(ctx)},function(){b.disabled=false;ctx.toast('Não consegui seguir agora.')})}
  if(b.dataset.hi||b.dataset.nu){var to=b.dataset.hi||b.dataset.nu;b.disabled=true;send(to,b.dataset.hi?'hi5':'nudge').then(function(){b.textContent=b.dataset.hi?'🙌 Enviado':'👉 Cutucado';ctx.toast(b.dataset.hi?'Parabéns enviado!':'Cutucada enviada!')},function(){b.disabled=false;ctx.toast('Não consegui enviar agora.')})}
 };
}
function profilePage(ctx,id){
 var m=me(),p=id===m.uid?Object.assign({},byId(id)||{},m):byId(id);
 if(!p){ctx.view.innerHTML=tabs('')+'<div class="card"><p>Perfil não encontrado.</p></div>';return}
 var self=p.uid===m.uid,fo=(m.following||[]).indexOf(p.uid)>=0;
 if(self){var s=myStats();p=Object.assign({},p,{xp:s.xp,streak:s.streak,level:s.level,aulas:s.aulas,ach:s.ach,soc:Object.keys(soc.ach),wxp:s.wxp,wk:s.wk})}
 var nm=window.MilaX&&MilaX.lvName?MilaX.lvName(p.level||1):'Nível '+(p.level||1);
 var since=p.since?new Date(p.since).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}):'';
 var h=tabs(self?'eu':'')+'<div class="card so-big">'+(p.ft&&Foto.valida(p.ft)?'<button class="so-ftv" id="softv" aria-label="Ver foto">'+av(p,96)+'</button>':av(p,96))+'<h2>'+esc(p.name||'Sem nome')+'</h2><div class="h">'+(p.handle?'@'+esc(p.handle):'')+'</div>'+(tags(p)?'<p style="margin:6px 0 0"><span class="so-tag">'+tags(p)+'</span></p>':'')+
  (p.bio?'<p>'+esc(p.bio)+'</p>':'')+'<p>'+liga(p.league)+' <small class="muted">'+(since?' · desde '+since:'')+'</small></p>'+
  '<p class="muted" style="font-size:13px">'+(p.following||[]).length+' seguindo · '+followers(p.uid).length+' seguidores</p>'+
  (self?'<a class="btn3d ghost w" href="#/social/editar">Editar perfil</a>':'<button class="btn3d w'+(fo?' ghost':'')+'" id="sofo">'+(fo?'Seguindo ✓':'Seguir')+'</button>')+'</div>';
 h+='<h3 class="mod">Estatísticas</h3><div class="so-stats"><div><span style="font-size:24px">🔥</span><span><b>'+(p.streak||0)+'</b><small>dias de ofensiva</small></span></div><div><span style="font-size:24px">⚡</span><span><b>'+(p.xp||0)+'</b><small>XP total</small></span></div>'+
  '<div><span style="font-size:24px">🎓</span><span><b>'+(p.aulas||0)+'</b><small>aulas concluídas</small></span></div><div><span style="font-size:24px">🪜</span><span><b>'+(p.level||1)+'</b><small>'+esc(nm)+'</small></span></div></div>';
 var mq=self&&window.Modulos?Modulos.resumo():(p.mods||{});
 if(Object.keys(mq).length&&window.Modulos)h+='<h3 class="mod">Módulos</h3><div class="card">'+Object.keys(mq).map(function(id){var m=Modulos.get(id);if(!m)return '';return '<div class="mq-row" style="--mc:'+m.cor+'"><span class="mq-ic">'+m.ic+'</span><span class="mq-t"><b>'+esc(m.nome)+'</b><div class="mq-bar"><i style="width:'+mq[id]+'%;background:'+m.cor+'"></i></div><small>Maestria '+mq[id]+'% · '+esc(Modulos.faixa(mq[id]))+'</small></span></div>'}).join('')+'</div>';
 var all=(window.Gami?Gami.ach:[]).concat(MED),got=(p.ach||[]).concat(p.soc||[]);
 h+='<h3 class="mod">Medalhas · '+all.filter(function(a){return got.indexOf(a.id)>=0}).length+' de '+all.length+'</h3><div class="card"><div class="so-med">'+all.map(function(a){return '<div class="'+(got.indexOf(a.id)>=0?'':'off')+'" title="'+esc(a.d)+'"><i>'+a.ic+'</i>'+(a.mod?a.mod.toUpperCase()+' · ':'')+esc(a.t)+'</div>'}).join('')+'</div></div>';
 ctx.view.innerHTML=h;
 if($('#softv'))$('#softv').onclick=function(){Foto.ver(p.ft,C.fs('GET','fotos/'+p.uid).then(function(d){return d&&d.fields&&dec(d.fields.big)}))};
 var b=$('#sofo');if(b)b.onclick=function(){b.disabled=true;follow(p.uid,!fo).then(function(){profilePage(ctx,id)},function(){b.disabled=false;ctx.toast('Não consegui agora.')})};
}
function handleOk(h){return /^[a-z0-9_.]{3,20}$/.test(h)}
function suggest(name){var b=(name||'aluno').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'.').replace(/^\.|\.$/g,'').slice(0,14)||'aluno';return b+(Math.floor(Math.random()*90)+10)}
function editPage(ctx,isNew){
 var m=me()||{},a=C.user()||{},lvl=myStats().level;
 var st={name:m.name||a.name||'',handle:m.handle||suggest(m.name||a.name),team:m.team||'',proj:m.proj||'',mod:(m.mod==='GRC · Acessos e riscos'?'GRC/DRC · Mensageria NF-e':m.mod)||'',bio:m.bio||'',av:Object.assign({c:0,i:null,f:0},m.av||{}),hidden:!!m.hidden,ft:m.ft||'',big:undefined};
 function draw(){
  var h=(isNew?'<div class="card so-big"><b style="font-size:18px">Crie seu perfil</b></div>':'')+
   '<div class="card so-big" id="soprev"><button class="so-ave" id="soft" aria-label="Alterar foto"><span id="soavp">'+av({name:st.name,av:st.av,ft:st.ft},96)+'</span><span class="so-hov">'+SVG_CAM+'</span><i class="so-pen">'+SVG_PEN+'</i></button></div>'+
   '<div class="card"><b>Cor</b><div class="so-pick" id="soc" style="margin-top:8px">'+COR.map(function(c,i){return '<button data-v="'+i+'" style="background:'+c+'"'+(st.av.c===i?' class="on"':'')+' aria-label="cor '+(i+1)+'"></button>'}).join('')+'</div>'+
   '<b style="display:block;margin-top:14px">Ícone</b><div class="so-pick" id="soi" style="margin-top:8px"><button data-v="-1"'+(st.av.i==null?' class="on"':'')+' style="font:800 18px inherit">Aa</button>'+ICO.map(function(c,i){return '<button data-v="'+i+'"'+(st.av.i===i?' class="on"':'')+'>'+c+'</button>'}).join('')+'</div>'+
   '<b style="display:block;margin-top:14px">Moldura</b><div class="so-pick" id="sof" style="margin-top:8px">'+MOL.map(function(f,i){var ok=lvl>=f[1];return '<button data-v="'+i+'"'+(st.av.f===i?' class="on"':'')+(ok?'':' disabled class="lk"')+' title="'+f[0]+(ok?'':' · nível '+f[1])+'" style="background:'+(f[2]||'var(--card)')+'">'+(ok?'':'<span class="so-lk">'+SVG_LOCK+f[1]+'</span>')+'</button>'}).join('')+'</div></div>'+
   '<div class="card"><label class="muted so-lb" for="son">Nome</label><input class="acc-in" id="son" maxlength="40" value="'+esc(st.name)+'">'+
   '<label class="muted so-lb" for="soh">Nome de usuário</label><div class="so-at"><span>@</span><input class="acc-in" id="soh" maxlength="20" value="'+esc(st.handle)+'" autocapitalize="off" spellcheck="false"></div>'+
   sel('sot','Time',TIMES,st.team)+sel('sop','Projeto',PROJS,st.proj)+sel('som','Módulo principal',MODS,st.mod)+
   '<label class="muted so-lb" for="sob">Bio (opcional)</label><input class="acc-in" id="sob" maxlength="120" placeholder="Uma frase sobre você" value="'+esc(st.bio)+'">'+
   '<label class="so-sw"><span><b>Perfil privado</b><small>Fora da liga e da busca</small></span><input type="checkbox" id="sohid"'+(st.hidden?' checked':'')+'><i></i></label>'+
   '<div class="acc-err" id="soerr"></div><button class="btn3d w" id="sosave">'+(isNew?'Criar perfil':'Salvar')+'</button></div>';
  ctx.view.innerHTML=h;
  function rd(){st.name=$('#son').value;st.handle=$('#soh').value.trim().toLowerCase().replace(/^@/,'');st.team=$('#sot').value;st.proj=$('#sop').value;st.mod=$('#som').value;st.bio=$('#sob').value;st.hidden=$('#sohid').checked}
  [['soc','c'],['soi','i'],['sof','f']].forEach(function(x){$('#'+x[0]).onclick=function(e){var b=e.target.closest('button');if(!b||b.disabled)return;rd();var v=+b.dataset.v;st.av[x[1]]=x[1]==='i'&&v<0?null:v;draw()}});
  $('#son').oninput=function(){st.name=this.value;$('#soavp').innerHTML=av({name:st.name,av:st.av,ft:st.ft},96)};
  $('#soft').onclick=function(){rd();var pick=function(){Foto.editar(function(ft,big){st.ft=ft;st.big=big||'';draw()})};
   if(!st.ft)return pick();
   Foto.menu([['📷','Escolher outra foto',pick],['🗑️','Remover foto',function(){st.ft='';st.big='';draw()}]]);
  };
  $('#sosave').onclick=function(){
   rd();var err=$('#soerr');err.textContent='';
   if(!st.name.trim())return err.textContent='Digite seu nome.';
   if(!handleOk(st.handle))return err.textContent='Nome de usuário: 3 a 20 letras minúsculas, números, ponto ou _.';
   var b=this;b.disabled=true;b.textContent='Salvando…';
   save(st).then(function(){ctx.toast(isNew?'Perfil criado! Agora siga a turma.':'Perfil salvo.');location.hash=isNew?'#/social/amigos':'#/u/'+uid()},function(e){b.disabled=false;b.textContent=isNew?'Criar perfil':'Salvar';err.textContent=e.message==='existe'?'Esse nome de usuário já é de outra pessoa.':e.message==='negado'?'O servidor recusou (as regras do Firestore precisam ser atualizadas).':'Não consegui salvar. Confira a internet.'});
  };
 }
 draw();
}
function save(st){
 var m=me(),id=uid(),old=m&&m.handle;
 var claim=old===st.handle?Promise.resolve():C.fs('POST','handles?documentId='+encodeURIComponent(st.handle),{fields:encF({uid:id})});
 return claim.then(function(){
  if(old&&old!==st.handle)C.fs('DELETE','handles/'+encodeURIComponent(old)).catch(function(){});
  var s=myStats();
  if(window.Modulos&&st.mod){var mid={MM:'mm',SD:'sd','FI/CO':'fico',PP:'pp',HCM:'hcm',ABAP:'abap',Basis:'basis',GRC:'grc'}[st.mod.split(' · ')[0]];if(mid){var mm=Modulos.meus();if(mm.indexOf(mid)<0){mm.push(mid);Modulos.setMeus(mm)}}}
 var p={name:st.name.trim(),handle:st.handle,team:st.team,proj:st.proj,mod:st.mod,bio:st.bio.trim(),av:st.av,ft:st.ft||'',hidden:st.hidden,
   xp:s.xp,wk:s.wk,wxp:s.wxp,streak:s.streak,best:s.best,level:s.level,aulas:s.aulas,lastDay:s.lastDay,ach:s.ach,soc:Object.keys(soc.ach),
   league:m?m.league||0:0,following:m?m.following||[]:[],since:m&&m.since||Date.now(),up:Date.now()};
  if(m&&m.pwk){p.pwk=m.pwk;p.pwxp=m.pwxp||0;p.pleague=m.pleague||0}
  return C.fs('PATCH','profiles/'+id,{fields:encF(p)}).then(function(){
   p.uid=id;put(KP,p);var i=(people||[]).findIndex(function(x){return x.uid===id});if(people){if(i>=0)people[i]=p;else people.push(p)}
   localStorage.removeItem(KL);medal('perfil');
   if(st.big!==undefined){if(st.big)C.fs('PATCH','fotos/'+id,{fields:encF({big:st.big,up:Date.now()})}).catch(function(){});else C.fs('DELETE','fotos/'+id).catch(function(){})}
  });
 });
}
function route(h,ctx){
 ctx.header(h[0]==='u'?'Perfil':'Liga e amigos','',true);ctx.nav('mais');
 if(!C.signedIn())return needLogin(ctx);
 var go=function(){
  if(!me()&&h[1]!=='editar')return editPage(ctx,true);
  if(h[0]==='u')return profilePage(ctx,h[1]||uid());
  if(h[1]==='editar')return editPage(ctx,!me());
  if(h[1]==='amigos')return friendsPage(ctx);
  ligaPage(ctx,h[1]);
 };
 var hs=location.hash;
 var c0=get(KL,null);if(!people&&c0)people=c0.list;
 if(people){go();load(true).then(function(){if(location.hash===hs&&!(document.activeElement&&document.activeElement.tagName==='INPUT'))go()},function(){})}
 else{loadingView(ctx);load(true).then(go,function(e){failView(ctx,e)})}
}
/* cartão no topo do Perfil */
function perfilCard(){
 if(!C.signedIn())return null;
 var m=me();
 if(!m)return '<a class="card so-pc" href="#/social/editar">'+av({name:(C.user()||{}).name},48)+'<span style="flex:1"><b>Crie seu perfil público</b><br><small class="muted">Entre na liga semanal e siga a turma</small></span><span class="ch">›</span></a>';
 var s=myStats(),rank='';
 if(people){var lg=m.league||0,l=people.filter(function(p){return !p.hidden&&(p.league||0)===lg||p.uid===m.uid}).sort(function(a,b){return wxpOf(b)-wxpOf(a)});var i=l.findIndex(function(p){return p.uid===m.uid});if(i>=0)rank=(i+1)+'º lugar'}
 var L=LIGAS[m.league||0],nf=(m.following||[]).length;
 return '<div class="card so-me"><a class="so-pc" href="#/u/'+m.uid+'">'+av(m,56)+'<span style="flex:1;min-width:0"><b>'+esc(m.name)+'</b><br><small class="muted">@'+esc(m.handle)+'</small></span><span class="ch">›</span></a>'+
  '<div class="so-acts"><a class="so-t lg" style="--lc:'+L[1]+'" href="#/social"><i>'+L[2]+'</i><span><b>Liga '+L[0]+'</b><small>'+(rank||'Ver ranking')+'</small></span></a>'+
  '<a class="so-t" href="#/social/amigos"><i>👥</i><span><b>'+nf+'</b><small>'+(nf===1?'amigo':'amigos')+'</small></span></a></div>'+
  '<div class="so-wk"><span>⚡ <b>'+s.wxp+' XP</b> nesta semana</span><span>termina em '+left()+'</span></div></div>';
}
function start(){
 if(!C.signedIn())return;
 load().then(function(){
  var m=me();if(!m)return;
  if(followers(m.uid).length>=5)medal('popular');
  publish().then(function(){showNote()});inbox();
 },function(){});
 if(window.Gami)Gami.on(function(){dirtyPub()});
 setInterval(function(){if(document.visibilityState==='visible'&&C.signedIn()&&me())inbox()},300000);
}
window.Social={route:route,perfilCard:perfilCard,av:av,publish:publish,load:load,MED:MED};
setTimeout(start,1500);
})();
