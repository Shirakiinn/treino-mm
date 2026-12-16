/* UI 2.0: barra de abas com indicador que desliza, cabeçalho de vidro, barra que some ao rolar,
   vibração leve, ondinha no toque, números que contam, trilha que aparece ao rolar e botão
   "voltar para a aula atual". Tudo fora do simulador (lá dentro continua o visual do SAP). */
(function(){
'use strict';
var A=window.AndroidApp||null,de=document.documentElement,$=function(s){return document.querySelector(s)};
function noanim(){return de.classList.contains('noanim')}

/* ---------- vibração ---------- */
function hap(ms){
 if(localStorage.getItem('tmm-hap')==='off')return;
 try{if(A&&A.vibrate)A.vibrate(ms||10);else if(navigator.vibrate)navigator.vibrate(ms||10)}catch(e){}
}
document.addEventListener('click',function(e){
 var t=e.target.closest('#nav a,.btn3d,.nd,.qz-op,.fl-act button,.tile,.seg button');
 if(t)hap(t.matches('#nav a,.seg button')?8:12);
},true);

/* ---------- barra de abas: indicador que desliza ---------- */
var navEl=$('#nav'),ind=document.createElement('i');ind.id='navind';ind.setAttribute('aria-hidden','true');navEl.insertBefore(ind,navEl.firstChild);
function placeInd(instant){
 var a=navEl.querySelector('a.on .ni');
 if(!a){ind.style.opacity=0;return}
 var r=a.getBoundingClientRect(),n=navEl.getBoundingClientRect();
 if(instant||noanim())ind.style.transition='none';
 ind.style.opacity=1;ind.style.width=r.width+'px';ind.style.height=r.height+'px';
 ind.style.transform='translate('+(r.left-n.left)+'px,'+(r.top-n.top)+'px)';
 ind.style.setProperty('--tc',getComputedStyle(a.parentNode).getPropertyValue('--tc')||'');
 if(instant||noanim()){void ind.offsetWidth;ind.style.transition=''}
}
new MutationObserver(function(){placeInd()}).observe(navEl,{subtree:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',function(){placeInd(true)});

/* ---------- rolagem: cabeçalho de vidro e barra de abas que some ---------- */
var lastY=0,acc=0,ticking=false;
function onScroll(){
 ticking=false;var y=scrollY,dy=y-lastY;lastY=y;
 document.body.classList.toggle('scrolled',y>6);
 acc=(dy>0)===(acc>0)?acc+dy:dy;
 if(y<80||acc<-24)document.body.classList.remove('navhide');
 else if(acc>48&&!document.querySelector('.ndp'))document.body.classList.add('navhide');
 jumpCheck();
}
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});

/* ---------- ondinha no toque ---------- */
document.addEventListener('pointerdown',function(e){
 if(noanim())return;
 var t=e.target.closest('.li,.tile,.fl-mod,.qk a,.bk,.cq-i,.hs-i a');if(!t)return;
 var r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement('span');
 s.className='rip';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
 t.appendChild(s);setTimeout(function(){s.remove()},650);
},{passive:true});

/* ---------- números que contam ---------- */
var seen={};
function countUp(el,to,from){
 if(noanim()||to===from){el.textContent=to;return}
 var t0=performance.now(),dur=Math.min(900,350+Math.abs(to-from)*8);el.dataset.cu='1';
 (function step(t){if(!el.isConnected)return;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=Math.round(from+(to-from)*e);if(p<1)requestAnimationFrame(step);else delete el.dataset.cu})(t0);
}
function counters(first){
 document.querySelectorAll('#stats .sb-i').forEach(function(a,i){
  var b=a.querySelector('b');if(!b||b.dataset.cu)return;var v=parseInt(b.textContent,10);if(isNaN(v))return;
  var k='sb'+i;if(seen[k]!=null&&seen[k]!==v){countUp(b,v,seen[k]);if(v>seen[k]){a.classList.remove('bump');void a.offsetWidth;a.classList.add('bump')}}
  seen[k]=v;
 });
 if(first)document.querySelectorAll('#view .pf-g b,#view .fl-stats b').forEach(function(b){var v=parseInt(b.textContent,10);if(v>0&&String(v)===b.textContent.trim())countUp(b,v,0)});
}

/* ---------- trilha: nós aparecem ao rolar ---------- */
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'}):null;
function reveal(){
 var els=document.querySelectorAll('#view .path > .nd-w,#view .ub,#view .tile');
 if(!io||noanim()){els.forEach(function(e){e.classList.add('in')});return}
 var vh=innerHeight;
 els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<vh)e.classList.add('in');else{e.classList.add('rv');io.observe(e)}});
}

/* ---------- botão "aula atual" quando ela sai da tela ---------- */
var jump=document.createElement('button');jump.id='jump';jump.hidden=true;jump.setAttribute('aria-label','Ir para a aula atual');
jump.innerHTML='<svg viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm0-144a56,56,0,1,0,56,56A56.06,56.06,0,0,0,128,72Zm0,96a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"/></svg>';
document.body.appendChild(jump);
jump.onclick=function(){var c=document.querySelector('#view .nd.cur');if(c)c.scrollIntoView({block:'center',behavior:noanim()?'auto':'smooth'})};
function jumpCheck(){
 var c=document.querySelector('#view .nd.cur');
 if(!c||!$('#simv').hidden){jump.hidden=true;return}
 var r=c.getBoundingClientRect(),off=r.bottom<60||r.top>innerHeight-80;
 jump.hidden=!off||scrollY<120;jump.classList.toggle('up',r.bottom<60);
}

/* ---------- altura do cabeçalho (para as faixas de módulo grudarem logo abaixo) ---------- */
function barH(){var b=$('#bar');if(b)de.style.setProperty('--barh',b.offsetHeight+'px')}
addEventListener('resize',barH);

/* ---------- depois de cada tela ---------- */
function after(v){
 document.body.classList.remove('navhide');lastY=scrollY;acc=0;
 barH();placeInd(!after.ran);after.ran=1;
 counters(true);reveal();jumpCheck();
}
/* o cabeçalho e os números mudam também fora de route() (XP ganho numa sessão) */
new MutationObserver(function(){counters(false)}).observe($('#stats')||document.body,{childList:true,subtree:true});
window.addEventListener('tmm-xp',function(){setTimeout(function(){counters(false)},60);hap(18)});


/* ---------- campos de escolha (select): em vez da lista do Android, uma folha no estilo do app ---------- */
function pickLabel(sel){var l=sel.id&&document.querySelector('label[for="'+sel.id+'"]');return l?l.textContent:''}
function openPick(sel){
 var old=document.querySelector('.pk');if(old)old.remove();
 var o=document.createElement('div');o.className='pk';
 var opts=[].slice.call(sel.options).filter(function(op){return op.value!==''||!/^Escolha/.test(op.textContent)});
 o.innerHTML='<div class="pk-bg"></div><div class="pk-s" role="listbox"><div class="pk-h"><i></i><b>'+(pickLabel(sel)||'Escolha')+'</b></div><div class="pk-l">'+
  opts.map(function(op){var on=op.selected&&op.value!=='';return '<button class="pk-o'+(on?' on':'')+'" data-v="'+op.value.replace(/"/g,'&quot;')+'" role="option"><span>'+op.textContent.replace(/</g,'&lt;')+'</span><em>'+(on?'✓':'')+'</em></button>'}).join('')+'</div></div>';
 document.body.appendChild(o);hap(10);
 requestAnimationFrame(function(){o.classList.add('in')});
 function close(){o.classList.remove('in');setTimeout(function(){o.remove()},220)}
 o.querySelector('.pk-bg').onclick=close;
 o.querySelectorAll('.pk-o').forEach(function(b){b.onclick=function(){sel.value=b.dataset.v;sel.dispatchEvent(new Event('change',{bubbles:true}));sel.dispatchEvent(new Event('input',{bubbles:true}));hap(14);close()}});
}
document.addEventListener('mousedown',function(e){var s=e.target.closest&&e.target.closest('select');if(!s||s.disabled||s.multiple)return;e.preventDefault();s.blur();openPick(s)},true);
document.addEventListener('keydown',function(e){var s=document.activeElement;if(s&&s.tagName==='SELECT'&&(e.key===' '||e.key==='Enter')){e.preventDefault();openPick(s)}},true);
window.UX={after:after,hap:hap};
after();
})();
