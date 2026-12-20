/* Revisão espaçada (flashcards): transações, tabelas, mensagens de erro e conceitos.
   Dados: window.FLASH (content/mm/flashcards.json). Progresso: localStorage 'tmm-srs' (sincronizado, junta por cartão).
   Agendamento FSRS (estabilidade e dificuldade por cartão; volta com 90% de chance de lembrar). "Errei" repete na sessão. */
(function(){
'use strict';
var F=window.FLASH, KEY='tmm-srs';
if(!F){window.Flash={dueCount:function(){return 0}};return}
/* só os cartões do módulo ativo (web/modulos.js); refaz ao trocar de módulo */
var CARDS=[], byId={};
function pick(){var md=window.Modulos?Modulos.ativo():'mm';CARDS=F.cartoes.filter(function(c){return !window.Modulos||Modulos.deCartao(c)===md});for(var k in byId)delete byId[k];CARDS.forEach(function(c){byId[c.id]=c})}
pick();window.addEventListener('tmm-mod',pick);
var IV=[0,1,3,7,16,35,90], NEW_DAY=10, SESSION=15;
var TIPO={ingles:['Inglês de ticket','#ff9600'],tx:['Transação','#1f9cf0'],tabela:['Tabela','#8e5cf7'],erro:['Erro / ticket','#ff6b5a'],conceito:['Conceito','#14a38b']};
function day(){return window.Gami?Gami.day():new Date().toISOString().slice(0,10)}
function addDays(k,n){var p=k.split('-');var d=new Date(+p[0],+p[1]-1,+p[2]+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function st(){var s;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}s=s||{};s.c=s.c||{};s.nw=s.nw||{};return s}
function put(s){localStorage.setItem(KEY,JSON.stringify(s))}
function done(){try{return JSON.parse(localStorage.getItem((window.Modulos?Modulos.key('done'):'tmm-done')))||{}}catch(e){return {}}}
function isEn(c){return c.modulo==='en'}
function due(s,en){var t=day();return CARDS.filter(function(c){var r=s.c[c.id];return r&&r.due<=t&&isEn(c)===!!en}).sort(function(a,b){return s.c[a.id].due<s.c[b.id].due?-1:1})}
/* cartões novos: primeiro os das aulas já concluídas, depois na ordem do curso */
function fresh(s,mod){var d=done();var l=CARDS.filter(function(c){return !s.c[c.id]&&(mod==null?!isEn(c):c.modulo===mod)});
 return l.filter(function(c){return d[c.aula]}).concat(l.filter(function(c){return !d[c.aula]}))}
function newLeft(s){var t=day();return Math.max(0,NEW_DAY-(s.nw[t]||0))}
function dueCount(){var s=st();return due(s).length}
function weak(s){return CARDS.filter(function(c){var r=s.c[c.id];return r&&r.w>0&&r.b<=1})}
function enCounts(){var s=st(),o={tot:0,novos:0,due:due(s,true).length,dom:0};CARDS.forEach(function(c){if(!isEn(c))return;o.tot++;var r=s.c[c.id];if(!r)o.novos++;else if(r.b>=4)o.dom++});return o}
function counts(){var s=st(),o={novos:0,aprendendo:0,dominados:0};CARDS.forEach(function(c){if(isEn(c))return;var r=s.c[c.id];if(!r)o.novos++;else if(r.b>=4)o.dominados++;else o.aprendendo++});o.due=due(s).length;o.newToday=Math.min(newLeft(s),fresh(s).length);return o}

var ses=null, ctx=null;
/* cartões "irmãos" (mesma transação ou tabela) não aparecem no mesmo dia: o segundo fica para amanhã */
function bury(l){var seen={};return l.filter(function(c){var k=c.tx||'';if(!k)return true;if(seen[k])return false;seen[k]=1;return true})}
function start(mod){
 var s=st(),q;
 if(mod==='en'){q=due(s,true).slice(0,SESSION);q=q.concat(fresh(s,'en').slice(0,Math.max(0,Math.min(10,SESSION-q.length))))}
 else if(mod==='fracos'){q=weak(s).sort(function(){return Math.random()-.5}).slice(0,SESSION)}
 else if(mod!=null){q=CARDS.filter(function(c){return c.modulo===mod});q=q.sort(function(){return Math.random()-.5}).slice(0,SESSION)}
 else{q=bury(due(s)).slice(0,SESSION);var n=Math.min(newLeft(s),SESSION-q.length);q=q.concat(fresh(s).slice(0,Math.max(0,n)))}
 ses={q:q.map(function(c){return c.id}),i:0,ok:0,tot:q.length,show:false,mod:mod,xp:0,seen:{}};
}
/* ---------- FSRS (Free Spaced Repetition Scheduler, pesos padrão do FSRS-5) ----------
   Cada cartão guarda estabilidade (s, em dias) e dificuldade (d, 1..10). A revisão volta quando a chance
   de lembrar cai para 90%. Cartões das caixas antigas são convertidos na primeira revisão. */
var W=[0.40255,1.18385,3.173,15.69105,7.1949,0.5345,1.4604,0.0046,1.54575,0.1192,1.01925,1.9395,0.11,0.29605,2.2698,0.2315,2.9898,0.51655,0.6621];
var DECAY=-0.5,FACTOR=19/81,RET=0.9,MAXI=365;
function clampD(d){return Math.min(10,Math.max(1,d))}
function d0(G){return clampD(W[4]-Math.exp(W[5]*(G-1))+1)}
function retr(t,S){return Math.pow(1+FACTOR*t/S,DECAY)}
function ivl(S){return Math.min(MAXI,Math.max(1,Math.round(S/FACTOR*(Math.pow(RET,1/DECAY)-1))))}
function boxOf(S){return S<1?0:S<3?1:S<7?2:S<16?3:S<35?4:S<90?5:6}
function daysBetween(a,b){var x=a.split('-'),y=b.split('-');return Math.round((new Date(+y[0],+y[1]-1,+y[2])-new Date(+x[0],+x[1]-1,+x[2]))/86400000)}
function lastDay(r){if(r.ld)return r.ld;if(r.at){var d=new Date(r.at);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}return day()}
function fsrs(r,G,t){
 if(r.s==null){ // cartão novo ou vindo das caixas antigas
  if(!r.n){r.s=W[G-1];r.d=d0(G);return}
  r.s=Math.max(0.5,IV[r.b]||0.5);r.d=clampD(5+Math.min(4,(r.w||0))*0.8-r.b*0.3)}
 var el=Math.max(0,daysBetween(lastDay(r),t)),S=r.s,D=r.d;
 if(el<1){r.s=Math.max(0.1,S*Math.exp(W[17]*(G-3+W[18])))}
 else{var R=retr(el,S);
  if(G===1)r.s=Math.min(S,W[11]*Math.pow(D,-W[12])*(Math.pow(S+1,W[13])-1)*Math.exp(W[14]*(1-R)));
  else r.s=S*(1+Math.exp(W[8])*(11-D)*Math.pow(S,-W[9])*(Math.exp(W[10]*(1-R))-1)*(G===2?W[15]:1))}
 var dd=-W[6]*(G-3);D=D+dd*(10-D)/9;r.d=clampD(W[7]*d0(4)+(1-W[7])*D);
 r.s=Math.round(r.s*1000)/1000;r.d=Math.round(r.d*1000)/1000;
}
/* espalha a revisão: dentro de ±10% do intervalo, escolhe o dia com menos cartões marcados */
function balance(s,t,I){if(I<3)return addDays(t,I);var lo=Math.max(2,Math.round(I*0.9)),hi=Math.round(I*1.1),cnt={};
 Object.keys(s.c).forEach(function(k){var d=s.c[k].due;if(d)cnt[d]=(cnt[d]||0)+1});
 var best=I,bc=1e9;for(var x=lo;x<=hi;x++){var k=addDays(t,x),c=(cnt[k]||0)+Math.abs(x-I)*0.01;if(c<bc){bc=c;best=x}}return addDays(t,best)}
function answer(g){
 var s=st(),id=ses.q[ses.i],r=s.c[id],t=day();
 var isNew=!r;if(!r)r={b:0,n:0,w:0};
 if(isNew&&ses.mod==null)s.nw[t]=(s.nw[t]||0)+1;
 var G=g===0?1:g===1?2:3,el0=r.n?Math.max(0,daysBetween(lastDay(r),t)):-1;fsrs(r,G,t);r.ld=t;
 /* histórico de revisões para ajustar os pesos do FSRS ao seu jeito de esquecer (otimizador, mais tarde) */
 try{var LG=JSON.parse(localStorage.getItem('tmm-srslog')||'[]');LG.push([id,t,G,el0]);if(LG.length>4000)LG=LG.slice(-4000);localStorage.setItem('tmm-srslog',JSON.stringify(LG))}catch(e){}
 if(g===0){r.w++;r.due=t;ses.q.push(id);r.b=0}
 else{r.due=balance(s,t,ivl(r.s));r.b=boxOf(r.s)}
 r.n++;r.at=Date.now();s.c[id]=r;
 Object.keys(s.nw).forEach(function(k){if(k<addDays(t,-7))delete s.nw[k]});
 put(s);
 if(g>0&&!ses.seen[id]){ses.ok++}
 ses.seen[id]=1;
 if(window.Gami){Gami.addXP(2,'cartao');ses.xp+=2}
 ses.i++;ses.show=false;
}
function esc(x){return ctx.esc(x)}
function home(){
 ctx.header('Revisar','Revisão espaçada');ctx.nav('revisar');
 var o=counts(),M=window.Mascote;
 var h='<div class="fl-hero"><div class="fl-mila">'+(M?M.svg(o.due?'foco':'feliz',96):'')+'</div><div><h2>'+(o.due?o.due+' cartões para hoje':o.newToday?'Tudo revisado. Bora aprender cartões novos?':'Tudo em dia por hoje!')+'</h2>'+
  '<p>'+(o.due?'Eles voltam no dia certo para você não esquecer. Cada cartão vale 2 XP.':'Cada cartão volta quando a chance de você lembrar cai para 90% (algoritmo FSRS): os fáceis somem por semanas, os difíceis voltam logo.')+'</p></div></div>';
 var can=o.due+o.newToday>0;
 h+='<button class="btn3d w" id="flgo"'+(can?'':' disabled')+'>'+(can?'Começar revisão ('+Math.min(SESSION,o.due+o.newToday)+')':'Volte amanhã')+'</button>';
 h+='<div class="fl-stats"><div><b>'+o.novos+'</b><span>novos</span></div><div><b>'+o.aprendendo+'</b><span>aprendendo</span></div><div><b>'+o.dominados+'</b><span>dominados</span></div></div>';
 var en=enCounts(),wk=weak(st()).length;
 var mmA=!window.Modulos||/^(mm|sd)$/.test(Modulos.ativo());h+='<div class="fl-ex">'+(mmA?'<a class="fl-en cp" href="#/campos"><span>🧩</span><b>Qual é este campo?</b><small>Telas do SAP com um campo escondido</small></a>':'')+'<a class="fl-en" href="#/revisar/en"><span>🇺🇸</span><b>Inglês de ticket</b><small>'+(en.due?en.due+' para hoje · ':'')+en.novos+' novos · '+en.dom+' dominados</small></a><a class="fl-en wk" href="#/erros/cartoes"><span>📕</span><b>Caderno de erros</b><small>'+(wk?wk+' cartões fracos':'Tudo o que você errou')+'</small></a></div>';
 h+='<h3 class="mod">Treinar um módulo</h3><div class="fl-mods">';
 var mods={};CARDS.forEach(function(c){if(!isEn(c))mods[c.modulo]=(mods[c.modulo]||0)+1});
 var C=window.CONTEUDO,names={};if(C)C.course.modules.forEach(function(m){names[m.n]=m.title});
 Object.keys(mods).sort(function(a,b){return a-b}).forEach(function(m){h+='<a class="fl-mod u'+(m%6)+'" href="#/revisar/m/'+m+'"><b>Módulo '+(window.Modulos&&Modulos.num?Modulos.num(m):m)+'</b><small>'+esc(names[m]||'')+'</small><i>'+mods[m]+' cartões</i></a>'});
 h+='</div><h3 class="mod">Tipos de cartão</h3><div class="fl-leg">';
 var tem={};CARDS.forEach(function(c){tem[c.tipo]=1});
 Object.keys(TIPO).filter(function(k){return tem[k]}).forEach(function(k){h+='<span style="--c:'+TIPO[k][1]+'">'+TIPO[k][0]+'</span>'});
 ctx.view.innerHTML=h+'</div>';
 var b=document.getElementById('flgo');if(b&&can)b.onclick=function(){start(null);location.hash='#/revisar/sessao'};
}
function card(){
 if(!ses||!ses.q.length)return home();
 if(ses.i>=ses.q.length)return fim();
 var c=byId[ses.q[ses.i]],tp=TIPO[c.tipo]||TIPO.conceito,pct=Math.round(ses.i*100/ses.q.length);
 ctx.header('Revisar',(ses.i+1)+' de '+ses.q.length,true);ctx.nav('revisar');
 var r=st().c[c.id];
 var h='<div class="fl-top"><button class="fl-x" id="flx" aria-label="Sair">✕</button><div class="fl-bar"><i style="width:'+pct+'%"></i></div></div>'+
  '<div class="fl-card'+(ses.show?' flip':'')+'" id="flc"><span class="fl-tag" style="--c:'+tp[1]+'">'+tp[0]+(r?'':' · novo')+'</span>'+
  '<div class="fl-f">'+esc(c.frente)+'</div>'+(c.tipo==='tx'||c.tipo==='tabela'||c.tipo==='ingles'?'<p class="fl-hint">'+(c.tipo==='tx'?'Para que serve esta transação?':c.tipo==='ingles'?'O que significa num ticket?':'O que esta tabela guarda?')+'</p>':'')+
  (ses.show?'<div class="fl-v">'+esc(c.verso)+'</div><div class="fl-links">'+(c.tx?'<button class="tx" data-tx="'+c.tx+'">'+c.tx+'</button> ':'')+(c.aula?'<a href="#/aula/'+c.aula+'" class="apo">Aula '+c.aula+'</a>':'')+'</div>':'')+'</div>';
 if(!ses.show)h+='<div class="fl-act"><button class="btn3d w" id="fls">Mostrar resposta</button></div>';
 else h+='<div class="fl-act g3"><button class="btn3d red" data-g="0">Errei</button><button class="btn3d amber" data-g="1">Difícil</button><button class="btn3d" data-g="2">Lembrei</button></div>';
 ctx.view.innerHTML=h;
 document.getElementById('flx').onclick=function(){ctx.toast('Sair da revisão? O que já respondeu fica salvo.','Sair',function(){ses=null;location.hash='#/revisar'},6000)};
 var s=document.getElementById('fls');if(s)s.onclick=function(){ses.show=true;card()};
 document.getElementById('flc').onclick=function(e){if(!ses.show&&!e.target.closest('a,button')){ses.show=true;card()}};
 ctx.view.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){if(!ses||ses.busy)return;var g=+b.dataset.g;ses.busy=1;
  var noanim=document.documentElement.classList.contains('noanim');
  var cd=document.getElementById('flc');cd.classList.add(g===0?'shake':'good');
  var fb=document.createElement('div');fb.className='fb-bar '+(g===2?'ok':g===1?'mid':'no');
  fb.textContent=g===2?['Mandou bem! ✨','Isso aí! 🔥','Certinho! 💪','Perfeito! 🎯'][Math.floor(Math.random()*4)]:g===1?'Foi por pouco, ele volta antes 👀':'Sem problema, ele volta já já 🔁';
  document.body.appendChild(fb);
  setTimeout(function(){fb.remove();ses.busy=0;answer(g);card()},noanim?150:700)}});
}
function fim(){
 var bonus=ses.tot>=5?10:0;if(bonus&&window.Gami){Gami.addXP(bonus,'sessao')}
 var n=Object.keys(ses.seen).length,xp=ses.xp+bonus,acc=n?Math.round(ses.ok*100/n):0;ses=null;ctx.view.innerHTML='';
 if(ctx.celebrate)ctx.celebrate({mood:'festa',title:'Revisão concluída!',xp:xp,lines:[n+' cartões · '+acc+'% de primeira'],next:'#/revisar'});
 else location.hash='#/revisar';
}
function route(h,c){
 ctx=c;
 if(h[1]==='sessao')return card();
 if(h[1]==='en'||h[1]==='fracos'){start(h[1]);if(!ses.q.length){ses=null;ctx.toast(h[1]==='en'?'Inglês em dia por hoje!':'Nenhum cartão fraco agora.');location.replace('#/revisar');return}location.replace('#/revisar/sessao');return}
 if(h[1]==='m'&&h[2]!=null){start(+h[2]);location.replace('#/revisar/sessao');return}
 home();
}
window.SyncMerge=window.SyncMerge||{};
window.SyncMerge[KEY]=function(a,b){var x={},y={};try{x=JSON.parse(a)||{}}catch(e){}try{y=JSON.parse(b)||{}}catch(e){}
 x.c=x.c||{};x.nw=x.nw||{};for(var k in (y.c||{}))if(!x.c[k]||(y.c[k].at||0)>(x.c[k].at||0))x.c[k]=y.c[k];
 for(k in (y.nw||{}))x.nw[k]=Math.max(x.nw[k]||0,y.nw[k]);return JSON.stringify(x)};
window.Flash={route:route,weak:function(){return weak(st())},enCounts:enCounts,cards:byId,dueCount:function(){var s=st();return due(s).length+due(s,true).length},counts:counts,total:CARDS.length,stop:function(){}};
})();
