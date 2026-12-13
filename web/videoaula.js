/* Videoaulas: o próprio simulador "se opera" sozinho, com narração, legenda,
   cursor animado e destaque. Roda dentro do sim.html (camada do app).
   Narração: voz do Android (ponte do app), voz do navegador ou só legenda.
   Cada aula é um roteiro em VA_AULAS[n]. */
(function(){
'use strict';
var E=window.__ev; if(!E) return;
var $=function(s){return document.querySelector(s)};
var inApp=window.parent!==window;

/* ---------- estilos ---------- */
var css=document.createElement('style');css.id='va-css';css.textContent=[
'#va{position:fixed;inset:0;z-index:2147483000;pointer-events:none;font-family:"72","Segoe UI",Arial,sans-serif}',
'#va .blk{position:absolute;inset:0;pointer-events:auto;background:transparent;cursor:pointer}',
'#va .spot{position:absolute;border-radius:6px;box-shadow:0 0 0 3px #ffb300,0 0 0 9999px rgba(10,20,35,.42);transition:all .45s cubic-bezier(.3,.7,.2,1);opacity:0}',
'#va .spot.on{opacity:1}',
'#va .cur{position:absolute;width:26px;height:26px;transition:left .65s cubic-bezier(.4,.1,.2,1),top .65s cubic-bezier(.4,.1,.2,1);left:50%;top:40%;filter:drop-shadow(1px 2px 2px rgba(0,0,0,.45))}',
'#va .cur svg{width:26px;height:26px}',
'#va .rip{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid #ffb300;animation:varip .55s ease-out forwards}',
'@keyframes varip{from{transform:scale(.3);opacity:1}to{transform:scale(1.6);opacity:0}}',
'#va .cap{position:absolute;left:50%;transform:translateX(-50%);bottom:18px;width:max-content;max-width:min(880px,92vw);box-sizing:border-box;background:rgba(16,24,36,.9);color:#fff;font-size:17px;line-height:1.4;padding:10px 16px;border-radius:10px;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.35)}',
'html.in-app #va .cap{bottom:56px}',
'#va .cap:empty{display:none}',
'#va .cap.top,html.in-app #va .cap.top{bottom:auto;top:56px}',
'#va .cap small{display:block;color:#ffcc66;font-size:12px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:2px}',
'#va .bar{position:absolute;top:8px;right:8px;display:flex;gap:4px;pointer-events:auto;background:rgba(16,24,36,.88);padding:4px;border-radius:22px;align-items:center}',
'#va .bar button{border:0;background:transparent;color:#fff;font-size:15px;min-width:34px;height:32px;border-radius:16px;cursor:pointer;padding:0 8px}',
'#va .bar button:active,#va .bar button:hover{background:rgba(255,255,255,.16)}',
'#va .bar .pg{color:#cfd8e3;font-size:12px;padding:0 6px;white-space:nowrap}',
'#va .prog{position:absolute;left:0;top:0;height:3px;background:#ffb300;transition:width .4s}',
'#va .card{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%) scale(.96);opacity:0;transition:all .45s;background:#fff;color:#1d2d3e;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.35);padding:22px 26px;width:min(860px,94vw);max-height:80vh;overflow:auto;pointer-events:auto}',
'#va .card.on{opacity:1;transform:translate(-50%,-50%) scale(1)}',
'#va .card h2{margin:0 0 4px;font-size:24px}#va .card .k{color:#0a6ed1;font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase}',
'#va .card p{margin:6px 0;font-size:15px;color:#3a4b5c}',
'#va .flow{display:flex;flex-wrap:wrap;gap:8px;align-items:stretch;margin-top:14px}',
'#va .flow .n{flex:1 1 110px;border:2px solid #d5dde6;border-radius:10px;padding:8px;text-align:center;transition:all .4s;opacity:.35;position:relative}',
'#va .flow .n b{display:block;font-size:14px}#va .flow .n i{font-style:normal;font-size:12px;color:#556b82}',
'#va .flow .n.on{opacity:1;border-color:#0a6ed1;background:#eaf3fc}#va .flow .n.now{transform:scale(1.07);box-shadow:0 4px 14px rgba(10,110,209,.3);border-color:#ffb300;background:#fff7e0}',
'#va .flow .n.fi{border-style:dashed}',
'#va .ts{display:flex;gap:16px;flex-wrap:wrap;margin-top:12px}',
'#va .t{flex:1 1 180px;transition:opacity .4s;opacity:.25}#va .t.on{opacity:1}',
'#va .t b{display:block;text-align:center;border-bottom:2px solid #1d2d3e;padding-bottom:3px;font-size:14px}',
'#va .t .c{display:flex;min-height:46px}#va .t .c>div{flex:1;padding:4px 6px;font-size:14px}#va .t .c>div:first-child{border-right:2px solid #1d2d3e;text-align:right}',
'#va .t .d{color:#107e3e;font-weight:700}#va .t .cr{color:#bb0000;font-weight:700}',
'#va .t small{display:block;font-size:11px;color:#6a7d90}',
'#va .zero{animation:vazero 1s 2 alternate}@keyframes vazero{to{background:#fff2b3}}',
'#va .end button{margin:14px 8px 0 0;border:0;border-radius:8px;padding:10px 16px;font-size:15px;cursor:pointer;background:#0a6ed1;color:#fff}#va .end button.sec{background:#e8eef4;color:#1d2d3e}',
'#va .ask{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:auto;background:rgba(10,20,35,.55)}',
'#va .ask div{background:#fff;border-radius:14px;padding:20px 24px;max-width:420px;font-size:15px;color:#1d2d3e}#va .ask button{margin:12px 8px 0 0;border:0;border-radius:8px;padding:9px 14px;font-size:15px;background:#0a6ed1;color:#fff}#va .ask button.sec{background:#e8eef4;color:#1d2d3e}',
'@media (max-width:640px){#va .cap{font-size:15px;bottom:10px}html.in-app #va .cap{bottom:52px}#va .card{padding:16px}#va .card h2{font-size:19px}#va .flow .n{flex-basis:90px}}'
].join('\n');document.head.appendChild(css);

/* ---------- voz ---------- */
var LET={A:'á',B:'bê',C:'cê',D:'dê',E:'é',F:'éfe',G:'gê',H:'agá',I:'i',J:'jota',K:'cá',L:'éle',M:'ême',N:'êne',O:'ó',P:'pê',Q:'quê',R:'érre',S:'ésse',T:'tê',U:'u',V:'vê',W:'dáblio',X:'xis',Y:'ípsilon',Z:'zê'};
function spell(s){return s.split('').map(function(c){return LET[c]||c}).join(' ')}
// Transforma códigos de transação em fala: ME21N -> "ême é 21 êne".
function fala(t){
 return String(t).replace(/<[^>]+>/g,'')
  .replace(/\b([A-Z]{2,4})(\d{1,3})([A-Z]?)\b/g,function(m,a,n,b){return spell(a)+' '+n+(b?' '+spell(b):'')})
  .replace(/\bGR\/IR\b/g,'gê érre, i érre').replace(/\bNF-e\b/g,'nota fiscal eletrônica');
}
var tts={mode:'none',id:0,pend:{},rate:1,mute:false,voice:null};
function pickVoice(){if(!window.speechSynthesis)return;var v=speechSynthesis.getVoices().filter(function(v){return/^pt(-|_)BR/i.test(v.lang)});
 tts.voice=v.find(function(x){return/Google|Francisca|Antonio|Natural|Online/i.test(x.name)})||v[0]||null;
 if(tts.mode!=='app')tts.mode=tts.voice?'web':'none'}
if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
window.addEventListener('message',function(e){var d=e.data||{};
 if(d.cmd==='caps'&&d.tts){tts.mode='app'}
 if(d.vatts){var f=tts.pend[d.vatts];if(f){delete tts.pend[d.vatts];f(d.fail)}}
 if(d.cmd==='aula')VA.play(d.n);
});
function words(t){return String(t).split(/\s+/).length}
function speak(text){
 text=fala(text);
 var min=Math.max(1200,words(text)*330/tts.rate)/(window.VA&&VA.k||1); // tempo de leitura da legenda
 return new Promise(function(res){
  var id='v'+(++tts.id),done=false,t0=Date.now();
  var fin=function(v){if(!done){done=true;clearTimeout(to);if(tts.cur===fin)tts.cur=null;res(v||'ok')}};
  tts.cur=fin;
  if(tts.mute||tts.mode==='none'){var to=setTimeout(fin,min);return}
  to=setTimeout(fin,min*2.6+4000); // segurança se a voz não avisar o fim
  if(tts.mode==='app'){tts.pend[id]=function(fail){if(fail)to=setTimeout(fin,Math.max(0,min-(Date.now()-t0)));else fin()};parent.postMessage({app:'tts',text:text,rate:tts.rate,id:id},'*');return}
  var u=new SpeechSynthesisUtterance(text);u.lang='pt-BR';if(tts.voice)u.voice=tts.voice;u.rate=tts.rate*1.04;u.onend=function(){fin()};u.onerror=function(){fin()};
  speechSynthesis.cancel();speechSynthesis.speak(u);
 });
}
// interrompe a fala atual; quem esperava recebe 'cut'
function hush(){tts.pend={};var c=tts.cur;if(tts.mode==='app')parent.postMessage({app:'tts',stop:1},'*');else if(window.speechSynthesis)speechSynthesis.cancel();if(c)c('cut')}

/* ---------- camada visual ---------- */
var L=null,run=null;
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function build(){
 if(L)L.remove();
 L=document.createElement('div');L.id='va';
 L.innerHTML='<div class="blk"></div><div class="prog"></div><div class="spot"></div><div class="card"></div><div class="cur"><svg viewBox="0 0 24 24"><path d="M3 2l16 10-7 1.5L9 21z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg></div><div class="cap"></div>'+
  '<div class="bar"><span class="pg"></span><button data-b="pp" title="Pausar">❚❚</button><button data-b="nx" title="Pular passo">⏭</button><button data-b="sp" title="Velocidade">1x</button><button data-b="mu" title="Voz">🔊</button><button data-b="x" title="Fechar">✕</button></div>';
 document.body.appendChild(L);
 L.querySelector('.blk').onclick=function(){toggle()};
 L.querySelector('.bar').onclick=function(e){var b=e.target.closest('button');if(!b)return;var k=b.dataset.b;
  if(k==='pp')toggle();
  if(k==='nx'&&run)skipNow();
  if(k==='sp'){var r=[1,1.25,1.5,0.85],i=(r.indexOf(tts.rate)+1)%r.length;tts.rate=r[i];b.textContent=(tts.rate+'x').replace('.',',')}
  if(k==='mu'){tts.mute=!tts.mute;b.textContent=tts.mute?'🔇':'🔊';hush()}
  if(k==='x')VA.stop();
 };
}
function skipNow(){if(!run)return;run.skip=true;hush();if(run.onskip)run.onskip()}
function toggle(){if(!run)return;run.paused=!run.paused;var b=L.querySelector('[data-b=pp]');b.textContent=run.paused?'▶':'❚❚';
 if(run.paused){hush();cap(run.capt,'Pausado · toque para continuar')}else cap(run.capt,run.chap)}
async function gate(){while(run&&run.paused)await sleep(150);if(!run)throw 'stop'}
function wait(ms){return (async function(){var t=0;ms=ms/tts.rate;while(t<ms){await gate();if(run.skip)return;await sleep(50);t+=50}})()}
function cap(t,small){run&&(run.capt=t);var c=L.querySelector('.cap');c.innerHTML=t?(small?'<small>'+small+'</small>':'')+t:''}
function el(s){return typeof s==='function'?s():document.querySelector(s)}
function rectOf(e){var r=e.getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height}}
var spT=null,spP=4;
setInterval(function(){if(L&&spT&&!spT.isConnected){spT=null;L.querySelector('.spot').classList.remove('on');return}if(L&&spT){var s=L.querySelector('.spot'),r=rectOf(spT);s.style.left=(r.x-spP)+'px';s.style.top=(r.y-spP)+'px';s.style.width=(r.w+spP*2)+'px';s.style.height=(r.h+spP*2)+'px'}},120);
function spot(e,pad){spT=e||null;spP=pad==null?4:pad;var s=L.querySelector('.spot');if(!e){s.classList.remove('on');L.querySelector('.cap').classList.remove('top');return}pad=pad==null?4:pad;var r=rectOf(e);
 var c=L.querySelector('.cap');c.classList.toggle('top',r.y+r.h>window.innerHeight*0.62&&r.y>window.innerHeight*0.3);s.style.left=(r.x-pad)+'px';s.style.top=(r.y-pad)+'px';s.style.width=(r.w+pad*2)+'px';s.style.height=(r.h+pad*2)+'px';s.classList.add('on')}
async function cursorTo(e){var c=L.querySelector('.cur'),r=rectOf(e);c.style.left=(r.x+Math.min(r.w/2,46))+'px';c.style.top=(r.y+r.h/2)+'px';await sleep(700)}
function ripple(e){var r=rectOf(e),d=document.createElement('div');d.className='rip';d.style.left=(r.x+Math.min(r.w/2,46))+'px';d.style.top=(r.y+r.h/2)+'px';L.appendChild(d);setTimeout(function(){d.remove()},600)}
function card(html){var c=L.querySelector('.card'),k=L.querySelector('.cur');if(!html){c.classList.remove('on');k.style.opacity=1;return}c.innerHTML=html;c.classList.add('on');k.style.opacity=0}
function into(e){try{e.scrollIntoView({block:'center',inline:'nearest'})}catch(x){}}

/* ---------- executor ---------- */
async function doAction(s){
 if(s.go){E('closePop()');E('clean()');E('go('+JSON.stringify(s.go)+','+JSON.stringify(s.o||{})+')');await sleep(600)}
 if(s.fn){s.fn(E);await sleep(400)}
 if(s.sel){
  var e=el(s.sel);if(!e){await sleep(300);e=el(s.sel)}
  if(!e)return;
  into(e);await sleep(120);spot(s.spot===false?null:e,s.pad);await cursorTo(e);
  if(s.type!=null){var id=e.id;e.focus();ripple(e);await sleep(150);if(!e.isConnected&&id)e=document.getElementById(id);
   e.value='';var v=String(typeof s.type==='function'?s.type(E):s.type);
   for(var i=0;i<v.length;i++){await gate();e.value+=v[i];e.dispatchEvent(new Event('input',{bubbles:true}));await sleep(run.skip?0:85/tts.rate)}
   e.dispatchEvent(new Event('change',{bubbles:true}));await sleep(250)}
  else if(s.check){ripple(e);if(!e.checked)e.click();await sleep(400)}
  else if(!s.hl){ripple(e);await sleep(200);e.click();await sleep(500)}
 }
 if(s.key){var m={Enter:'enter',save:'save',F8:'exec',back:'back'}[s.key];var b=document.querySelector('#win [data-act='+m+']');
  if(b){spot(b,3);await cursorTo(b);ripple(b);await sleep(250)}E('GA.'+m+'()');await sleep(600)}
}
async function step(s){
 await gate();run.skip=false;run.onskip=null;
 if(s.chap){run.chap=s.chap}
 if(s.card!==undefined){card(s.card?(typeof s.card==='function'?s.card():s.card):'');if(s.card)spot(null)}
 if(s.spotOff)spot(null);
 var text=s.cap||s.say||'';if(text)cap(s.cap||s.say,run.chap);
 var say=s.say||s.cap;
 var talk=text?(async function(){for(;;){var r=await speak(say);if(r!=='cut'||!run||run.skip)return;await gate();}})().catch(function(){}):Promise.resolve();
 var act=doAction(s);
 await act;
 await Promise.race([talk,new Promise(function(r){run.onskip=r;if(run.skip)r()})]);if(!run)throw 'stop';
 if(s.after)s.after(E);
 if(!run.skip&&s.hold)await wait(s.hold);
 await gate();
}
var VA=window.VA={
 aulas:{},
 play:async function(n){
  var A=VA.aulas[n];if(!A)return;if(run)VA.stop();
  build();run={n:n,paused:false,skip:false,chap:''};L.querySelector('.cur').style.left='50%';
  var all=[];A.steps.forEach(function(x){all.push(x)});
  if(A.prep)try{A.prep(E)}catch(e){}
  try{
   for(var i=0;i<all.length;i++){
    if(!run)break;
    L.querySelector('.prog').style.width=Math.round(i*100/all.length)+'%';
    L.querySelector('.pg').textContent='Aula '+n+' · '+(i+1)+'/'+all.length;
    await step(all[i]);
   }
   if(run){L.querySelector('.prog').style.width='100%';spot(null);cap('');
    card('<div class="end"><span class="k">Aula '+n+' concluída</span><h2>Agora é sua vez</h2><p>'+(A.yourTurn||'Repita o processo sozinho no simulador, seguindo os passos da aula.')+'</p>'+
     '<button data-e="steps">Ver os passos e praticar</button><button class="sec" data-e="again">Assistir de novo</button><button class="sec" data-e="x">Fechar</button></div>');
    L.querySelector('.end').onclick=function(e){var b=e.target.closest('button');if(!b)return;var k=b.dataset.e;VA.stop();if(k==='again')VA.play(n);if(k==='steps'&&inApp)parent.postMessage({app:'P'},'*')};
    L.querySelector('.blk').onclick=null;
   }
  }catch(e){if(e!=='stop')console.error(e)}
 },
 stop:function(){run=null;hush();if(L){L.remove();L=null}try{E('closePop()')}catch(e){}},
 running:function(){return !!run}
};
VA.ui={card:card,spot:spot,cap:cap};VA.E=E;
// Voltar do Android fecha a aula
window.addEventListener('keydown',function(e){if(run&&e.key==='Escape'){VA.stop();e.stopPropagation()}},true);
})();
/* botão voltar do Android: fecha a videoaula antes de sair do simulador */
(function(){var prev=window.appBack;window.appBack=function(){if(window.VA&&VA.running()){VA.stop();return true}return prev?prev():false}})();
