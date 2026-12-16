/* Me guie: você opera o simulador e ele aponta o próximo campo, confere cada passo
   e avisa na hora quando algo sai diferente. Fica entre a videoaula (Assistir) e o
   chamado da aula (Sozinho). Roteiros em GUIA.aulas[n] (web/guia-aulas.js).
   Passo: {say, tx} abrir transação | {say, sel, val} preencher campo | {say, key:'enter'|'save'|'exec'}
   | {say, click:sel} clicar | {say, until:fn, sel?} condição livre | {say, info:1} só ler.
   Opcionais: hint (dica extra), ok (confere o efeito depois de key/click), show (como o "Mostrar" faz). */
(function(){
'use strict';
var E=window.__ev; if(!E) return;
var inApp=window.parent!==window;
var $=function(s){return document.querySelector(s)};

var css=document.createElement('style');css.id='gu-css';css.textContent=[
'#gu{position:fixed;inset:0;z-index:2147482000;pointer-events:none;font-family:system-ui,"Segoe UI",Arial,sans-serif}',
'#gu .ring{position:absolute;border-radius:6px;box-shadow:0 0 0 3px #1db954,0 0 0 7px rgba(29,185,84,.28);transition:all .3s cubic-bezier(.3,.7,.2,1);opacity:0;animation:gupulse 1.6s infinite}',
'#gu .ring.on{opacity:1}#gu .ring.bad{animation:none;box-shadow:0 0 0 3px #e5484d,0 0 0 7px rgba(229,72,77,.3)}',
'@keyframes gupulse{50%{box-shadow:0 0 0 3px #1db954,0 0 0 11px rgba(29,185,84,.12)}}',
'#gu .pn{position:absolute;left:50%;transform:translateX(-50%);bottom:12px;width:min(560px,calc(100vw - 16px));box-sizing:border-box;pointer-events:auto;background:#10202f;color:#fff;border-radius:14px;padding:10px 12px 10px;box-shadow:0 6px 24px rgba(0,0,0,.35);font-size:15px;line-height:1.4}',
'html.in-app #gu .pn{bottom:54px}',
'#gu .pn.top,html.in-app #gu .pn.top{bottom:auto;top:8px}',
'#gu .hd{display:flex;align-items:center;gap:8px;font-size:12px;color:#9fb3c8;letter-spacing:.04em;text-transform:uppercase}',
'#gu .hd b{color:#5fe08f;font-weight:700}#gu .hd span{flex:1}',
'#gu .hd button{border:0;background:transparent;color:#cfd8e3;font-size:16px;cursor:pointer;padding:0 4px}',
'#gu .pr{height:3px;background:#2a3b4c;border-radius:2px;margin:6px 0 8px;overflow:hidden}#gu .pr i{display:block;height:100%;background:#5fe08f;transition:width .3s}',
'#gu .tx{margin:0}#gu .tx code,#gu .ht code{white-space:nowrap;background:#22384d;color:#ffd479;border-radius:4px;padding:0 4px;font-size:14px}',
'#gu .ht{margin:6px 0 0;font-size:13.5px;color:#ffd479}#gu .ht:empty{display:none}#gu .ht.bad{color:#ff9a9d}#gu .ht.ok{color:#5fe08f}',
'#gu .bt,#gu .bt:hover{display:flex;gap:6px;margin-top:9px;flex-wrap:wrap;align-items:center;height:auto;border:0;background:none;padding:0;border-radius:0;white-space:normal;cursor:auto}',
'#gu .bt button{border:0;border-radius:18px;padding:7px 13px;font-size:13.5px;cursor:pointer;background:#22384d;color:#fff}',
'#gu .bt button.go{background:#1db954;color:#06210f;font-weight:700}',
'#gu .bt button:disabled{opacity:.4}',
'#gu .end{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:auto;background:rgba(10,20,35,.5)}',
'#gu .end>div{background:#fff;color:#1d2d3e;border-radius:16px;padding:20px 22px;width:min(420px,92vw);font-size:15px;text-align:center}',
'#gu .end h3{margin:4px 0 6px;font-size:20px}#gu .end p{margin:4px 0;color:#3a4b5c}',
'#gu .end button{margin:12px 4px 0;border:0;border-radius:10px;padding:10px 14px;font-size:15px;cursor:pointer;background:#1db954;color:#06210f;font-weight:700}#gu .end button.sec{background:#e8eef4;color:#1d2d3e;font-weight:400}',
'@media (max-width:640px){#gu .pn{font-size:14px;padding:9px 10px}}'
].join('\n');document.head.appendChild(css);

var G=window.GUIA={aulas:{}};
var run=null,L=null,poll=null;

/* sinais das teclas de função: Enter, Gravar, Executar (botões, teclado e barra do app) */
var last={k:null,t:0};
function sig(k){last={k:k,t:Date.now()};if(run)setTimeout(tick,30)}
try{var GA=E('GA');['enter','save','exec','back'].forEach(function(k){var f=GA[k];if(typeof f==='function')GA[k]=function(){sig(k);return f.apply(this,arguments)}})}catch(e){}
document.addEventListener('click',function(e){if(run&&run.s&&run.s.click){var ct=el(run.s.click);if(ct&&(ct===e.target||ct.contains(e.target)))run.fired=true}var a=e.target.closest&&e.target.closest('[data-act]');if(a&&['enter','save','exec','back','post'].indexOf(a.dataset.act)>=0)sig(a.dataset.act==='post'?'save':a.dataset.act);if(run)setTimeout(tick,60)},true);
window.addEventListener('keydown',function(e){if(!run)return;var t=e.target;if(e.key==='Enter'&&t&&t.id!=='cmd'&&t.tagName!=='BUTTON')sig('enter');if(e.key==='F8')sig('exec');if((e.ctrlKey||e.metaKey)&&/^s$/i.test(e.key))sig('save')},true);
document.addEventListener('input',function(){if(run)setTimeout(tick,30)},true);
document.addEventListener('change',function(e){if(run)blurCheck(e.target)},true);

function norm(v){return String(v==null?'':v).trim().toUpperCase().replace(/\s+/g,' ')}
function numish(v){var s=String(v).trim();if(!/^[\d.,]+$/.test(s))return null;if(/,\d{1,3}$/.test(s)&&!/\.\d{1,2}$/.test(s))s=s.replace(/\./g,'').replace(',','.');else s=s.replace(/,/g,'');var n=parseFloat(s);return isNaN(n)?null:n}
function want(s){var v=typeof s.val==='function'?s.val(E,run||{}):s.val;return v}
function same(a,b){if(b instanceof RegExp)return b.test(String(a));var na=numish(a),nb=numish(b);if(na!=null&&nb!=null&&/^0/.test(String(b))===/^0/.test(String(a)))return na===nb;return norm(a)===norm(b)}
function el(s){if(!s)return null;var x=typeof s==='function'?s(E):document.querySelector(s);return x&&x.isConnected?x:null}
function sv(k){try{return E('S.'+k)}catch(e){return null}}
function cur(){try{return E('cur')}catch(e){return ''}}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function fmt(t){return esc(t).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')}
function smsg(){var m=$('#msg');return m?{t:m.className,x:m.innerText.trim()}:{t:'',x:''}}

function build(){
 if(L)L.remove();L=document.createElement('div');L.id='gu';
 L.innerHTML='<div class="ring"></div><div class="pn"><div class="hd"><b>Me guie</b><span class="pg"></span><button data-b="x" title="Sair do guia">✕</button></div><div class="pr"><i></i></div><p class="tx"></p><p class="ht"></p>'+
  '<div class="bt"><button class="go" data-b="ok" hidden>Continuar</button><button data-b="show" title="Faz este passo por você">Mostrar</button><button data-b="hint">Dica</button><button data-b="skip">Pular</button></div></div>';
 document.body.appendChild(L);
 L.querySelector('.pn').onclick=function(e){var b=e.target.closest('button');if(!b||!run)return;var k=b.dataset.b;
  if(k==='x')G.stop();
  if(k==='ok')advance();
  if(k==='skip')advance(true);
  if(k==='hint')hint(dicaDe(run.s),'');
  if(k==='show')show();
 };
}
function hint(t,cls){var h=L&&L.querySelector('.ht');if(!h)return;h.className='ht'+(cls?' '+cls:'');h.innerHTML=t?fmt(t):''}
function dicaDe(s){
 if(s.hint)return s.hint;
 if(s.tx)return 'Toque no campo de comando (no topo), digite `'+s.tx+'` e tecle Enter.';
 if(s.sel&&s.val!=null){var v=want(s);return 'Neste campo vai `'+(v instanceof RegExp?'o valor pedido':v)+'`.'}
 if(s.key)return {enter:'Tecle Enter (botão ✓ verde ou Enter na barra de baixo).',save:'Grave: ícone de disquete ou "Gravar" na barra de baixo.',exec:'Execute: F8 (relógio) na barra de ferramentas.',back:'Volte com F3.'}[s.key];
 if(s.click)return 'Toque no item destacado em verde.';
 return 'Siga o texto acima.';
}
var ringT=null;
function ring(e){ringT=e||null;var r=L.querySelector('.ring');if(!e){r.classList.remove('on');L.querySelector('.pn').classList.remove('top');return}
 var b=e.getBoundingClientRect(),p=3;r.style.left=(b.left-p)+'px';r.style.top=(b.top-p)+'px';r.style.width=(b.width+p*2)+'px';r.style.height=(b.height+p*2)+'px';r.classList.add('on');
 L.querySelector('.pn').classList.toggle('top',b.top+b.height>window.innerHeight*0.58)}
function target(s){
 if(s.tx)return cur()===s.tx?null:el('#cmd');
 if(s.sel)return el(s.sel);
 if(s.click)return el(s.click);
 if(s.key)return el('#win [data-act='+s.key+']')||el('[data-act='+s.key+']');
 return null;
}
function into(e){try{var b=e.getBoundingClientRect();if(b.top<40||b.bottom>window.innerHeight-140)e.scrollIntoView({block:'center',inline:'nearest'})}catch(x){}}

/* o passo atual está feito? */
function done(s){
 if(s.info)return false;
 if(s.tx)return cur()===s.tx;
 if(s.until){try{return !!s.until(E,run)}catch(e){return false}}
 if(s.sel&&s.val!=null){var e=el(s.sel);return !!e&&same(e.value,want(s))}
 if(s.key||s.click){if(!run.fired)return false;if(!s.ok)return true;try{return !!s.ok(E)}catch(e){return false}}
 return false;
}
function blurCheck(t){
 var s=run&&run.s;if(!s||!t||!t.id)return;
 if(s.sel&&s.val!=null){var e=el(s.sel);
  if(e&&t===e&&t.value&&!same(t.value,want(s))){hint('Quase: aqui vai `'+want(s)+'`, e você digitou `'+t.value+'`.','bad');L.querySelector('.ring').classList.add('bad')}
  else if(e&&t!==e&&t.closest('#win')&&t.value&&t.id!=='cmd'){hint('Esse não é o campo do passo. O certo está destacado em verde.','bad')}}
}
function tick(){
 if(!run)return;var s=run.s;if(!s)return;
 if(s.ctx&&!s.tx&&cur()!==s.ctx&&!run.away){run.away=true;hint('Você saiu da `'+s.ctx+'`. Volte para ela pelo campo de comando, ou toque em Mostrar.','bad')}
 else if(s.ctx&&cur()===s.ctx&&run.away){run.away=false;hint('')}
 if((s.key||s.click)&&!run.fired){
  var ks=s.key==='enter'?['enter','exec']:[s.key];if(s.key&&ks.indexOf(last.k)>=0&&last.t>=run.t0)run.fired=true;
 }
 if(s.key&&run.fired&&(s.ok||s.until)&&!done(s)){var m=smsg();if(m.t==='E'||m.t==='W'){if(run.errShown!==m.x){run.errShown=m.x;hint('O sistema respondeu: "'+m.x+'". '+(s.fix||'Confira os campos e tente de novo.'),'bad')}run.fired=false}}
 var t=target(s);ring(t);
 if(done(s)){run.s=null;L.querySelector('.ring').classList.remove('bad');hint(s.good||'Isso!','ok');setTimeout(function(){advance()},s.key||s.click?650:420)}
}
function show(){
 var s=run.s;if(!s)return;
 try{
  if(s.show){s.show(E);}
  else if(s.tx){E('closePop()');E('clean()');E('go('+JSON.stringify(s.tx)+')')}
  else if(s.sel&&s.val!=null){var e=el(s.sel);if(e){e.focus();e.value=want(s);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}}
  else if(s.key){var b=el('#win [data-act='+s.key+']');if(b)b.click();else E('GA.'+s.key+'()');run.fired=true}
  else if(s.click){var c=el(s.click);if(c){c.click();run.fired=true}}
 }catch(e){console.error(e)}
 run.shown=(run.shown||0)+1;setTimeout(tick,120);
}
function advance(skip){
 if(!run)return;if(skip)run.skips++;
 run.i++;var A=G.aulas[run.n];
 if(run.i>=run.steps.length)return finish();
 var s=run.steps[run.i];run.s=s;run.fired=false;run.t0=Date.now();run.errShown=null;run.away=false;
 L.querySelector('.pg').textContent=(A.title?A.title+' · ':'Aula '+run.n+' · ')+'passo '+(run.i+1)+' de '+run.steps.length;
 L.querySelector('.pr i').style.width=Math.round(run.i*100/run.steps.length)+'%';
 L.querySelector('.tx').innerHTML=fmt(typeof s.say==='function'?s.say(E):s.say);
 hint('');L.querySelector('[data-b=ok]').hidden=!s.info;
 ['show','hint','skip'].forEach(function(k){L.querySelector('[data-b='+k+']').hidden=!!s.info});
 if(s.pre)try{s.pre(E,run)}catch(e){}
 run.base={PR:sv('lastPR'),PO:sv('lastPO'),MD:sv('lastMD'),IV:sv('lastIV')};
 var t=target(s);if(t)into(t);setTimeout(tick,80);
}
function finish(){
 var A=G.aulas[run.n],n=run.n,sk=run.skips+(run.shown||0),tot=run.steps.filter(function(s){return !s.info}).length;
 ring(null);L.querySelector('.pn').hidden=true;
 var d=document.createElement('div');d.className='end';
 d.innerHTML='<div><div style="font-size:40px">🧭</div><h3>Processo feito com guia!</h3><p>'+(sk?'Você fez '+(tot-Math.min(sk,tot))+' de '+tot+' passos sem ajuda.':'Todos os '+tot+' passos sem ajuda. Mandou bem!')+'</p><p>'+(A.end||'Agora tente fazer sozinho, sem o guia: é assim que você fixa.')+'</p>'+
  '<button data-e="solo">Fazer sozinho</button><button class="sec" data-e="again">Repetir com guia</button><button class="sec" data-e="x">Fechar</button></div>';
 L.appendChild(d);
 if(inApp)parent.postMessage({app:'guia',n:n,fim:1,ajuda:sk,total:tot},'*');
 d.onclick=function(e){var b=e.target.closest('button');if(!b)return;var k=b.dataset.e;G.stop();
  if(k==='again')G.start(n);
  if(k==='solo'){try{E('closePop();clean();go("SMEN")')}catch(x){}if(inApp)parent.postMessage({app:'P'},'*')}};
}
G.start=function(n){
 var A=G.aulas[n];if(!A)return;G.stop();if(window.VA&&VA.running())VA.stop();
 build();
 /* cada passo herda a transação do último passo "tx" (para avisar quando sai dela) */
 var ctx=null,steps=A.steps.map(function(s){var c={};for(var k in s)c[k]=s[k];if(s.tx)ctx=s.tx;else if(!s.free)c.ctx=ctx;return c});
 run={n:n,steps:steps,i:-1,skips:0,shown:0};
 if(A.prep)try{A.prep(E)}catch(e){}
 advance();
 poll=setInterval(function(){if(run){tick();if(ringT&&ringT.isConnected)ring(ringT)}},400);
};
G.stop=function(){run=null;clearInterval(poll);if(L){L.remove();L=null}};
G.running=function(){return !!run};
window.addEventListener('message',function(e){var d=e.data||{};if(d.cmd==='guia')G.start(d.n);if(d.cmd==='aula'&&run)G.stop()});
window.addEventListener('keydown',function(e){if(run&&e.key==='Escape'&&$('#ovl')&&$('#ovl').hidden){G.stop()}},true);
})();
(function(){var prev=window.appBack;window.appBack=function(){if(window.GUIA&&GUIA.running()){GUIA.stop();return true}return prev?prev():false}})();
