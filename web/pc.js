/* ===== Versão para computador =====
   Em tela larga (navegador do PC) liga html.pc e adapta as telas para mouse e teclado:
   barra lateral, Trilha como catálogo de aulas, aula em duas colunas com sumário,
   simulador com os passos da aula ao lado, painéis em grade e atalhos de teclado.
   No celular (app Android ou tela estreita) nada disso roda. */
(function(){
var de=document.documentElement,A=window.AndroidApp||null,C=window.CONTEUDO||{course:{modules:[]}},
 nav=document.getElementById('nav'),view=document.getElementById('view'),$=function(s,r){return (r||document).querySelector(s)};
function on(){return de.classList.contains('pc')}
function wide(){return !A&&window.innerWidth>=980}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var byN={};C.course.modules.forEach(function(m){m.lessons.forEach(function(l){byN[l.n]=l})});

/* ---------- barra lateral ---------- */
var lg=document.createElement('a');lg.className='pc-logo';lg.href='#/curso';
lg.innerHTML='<img src="icon.png" alt=""><span>Treino MM</span>';nav.insertBefore(lg,nav.firstChild);
var ft=document.createElement('div');ft.className='pc-ft';nav.appendChild(ft);
function hint(){
 var h=location.hash;
 ft.innerHTML=/^#\/revisar\/(sessao|m|en)/.test(h)?'<b>Teclado</b><br><kbd>Espaço</kbd> mostra a resposta<br><kbd>1</kbd> errei · <kbd>2</kbd> difícil · <kbd>3</kbd> lembrei':
  /^#\/provas\/./.test(h)?'<b>Teclado</b><br><kbd>A</kbd>–<kbd>D</kbd> ou <kbd>1</kbd>–<kbd>4</kbd> escolhe<br><kbd>Enter</kbd> responde / próxima<br><kbd>←</kbd> <kbd>→</kbd> navega no simulado':
  /^#\/aula\//.test(h)?'<b>Teclado</b><br><kbd>←</kbd> <kbd>→</kbd> aula anterior / próxima<br><kbd>P</kbd> praticar no simulador<br><kbd>/</kbd> consulta rápida':
  '<b>Teclado</b><br><kbd>1</kbd>–<kbd>5</kbd> troca de aba<br><kbd>/</kbd> consulta rápida';
}

/* ---------- Trilha: catálogo de aulas ---------- */
var topOnce=0;
function catalog(){
 if(!document.body.classList.contains('home'))return;
 if(!topOnce){topOnce=1;setTimeout(function(){window.scrollTo(0,0)},120)}
 view.querySelectorAll('section.unit').forEach(function(u){
  if($('.pc-ls',u))return;
  var st={};u.querySelectorAll('.nd[data-n]').forEach(function(b){st[b.dataset.n]=b.classList.contains('done')?'done':b.classList.contains('cur')?'cur':'todo'});
  var ns=Object.keys(st);if(!ns.length)return;
  var h='<div class="pc-ls">';
  ns.forEach(function(n){var l=byN[n];if(!l)return;var s=st[n];
   h+='<a class="pc-l '+s+'" href="#/aula/'+n+'"><span class="pc-n">'+(s==='done'?'✓':esc(n))+'</span><span class="pc-t"><b>'+esc(l.title)+'</b>'+
    (l.goal?'<small>'+esc(l.goal)+'</small>':'')+((l.tx||[]).length?'<span class="pc-tx">'+l.tx.slice(0,5).map(function(t){return '<i>'+esc(t)+'</i>'}).join('')+'</span>':'')+'</span>'+
    '<span class="pc-go">'+(s==='cur'?'Continuar':s==='done'?'Rever':'Abrir')+'</span></a>'});
  var ch=$('.nd.chest',u);
  if(ch)h+='<a class="pc-l rev" href="'+ch.getAttribute('href')+'"><span class="pc-n">🧠</span><span class="pc-t"><b>Revisão do módulo</b><small>Cartões de memória das aulas deste módulo</small></span><span class="pc-go">Revisar</span></a>';
  u.insertAdjacentHTML('beforeend',h+'</div>');
 });
}

/* ---------- coluna da direita ---------- */
function rail(){
 var r=$(':scope>.pc-rail',view);
 if(document.body.classList.contains('home')){
  var hi=$(':scope>.hi',view),td=$(':scope>.today',view);
  if(hi||td){if(!r){r=document.createElement('aside');r.className='pc-rail';view.insertBefore(r,view.firstChild)}
   if(hi){var o=$('.hi',r);if(o)o.remove();r.insertBefore(hi,r.firstChild)}
   if(td){var o2=$('.today',r);if(o2)o2.remove();r.appendChild(td)}}
 }
 if(/^#\/aula\//.test(location.hash)&&$(':scope>.prose',view)&&!r)aulaRail();
 view.classList.toggle('pc-2c',!!$(':scope>.pc-rail',view));
}
function aulaRail(){
 var r=document.createElement('aside');r.className='pc-rail pc-ar';
 var act=$(':scope>.actions',view),tk=$('#aex-tk'),pn=$(':scope>.pn',view),pr=$(':scope>.prose',view);
 if(act)r.appendChild(act);
 if(tk)r.appendChild(tk);
 // sumário com as seções da aula: títulos e blocos (Objetivo, Entenda, Leia, Pratique, Confira...)
 var hs=pr?[].slice.call(pr.querySelectorAll('h2,h3,.call>.call-h')):[],toc='';
 var rs=$('.aex-rs',view),qz=$('#aex-qz',view);
 if(rs){rs.id='sec-rs';hs.push(rs)}if(qz)hs.push(qz);
 hs.forEach(function(x,i){if(!x.id)x.id='sec-'+i;
  var tx=x===rs?'Resolução do chamado':x===qz?'Quiz da aula':x.textContent.replace(/^[^\wÀ-ú]+/,'').replace(/\s*\(.*$/,'');
  toc+='<a class="'+(x.tagName==='H3'?'h3':'h2')+'" href="#" data-id="'+x.id+'">'+esc(tx)+'</a>'});
 if(toc){var t=document.createElement('nav');t.className='pc-toc';t.innerHTML='<small>NESTA AULA</small>'+toc;r.appendChild(t);
  t.onclick=function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();var el=document.getElementById(a.dataset.id);if(el)window.scrollTo({top:el.getBoundingClientRect().top+scrollY-80,behavior:'smooth'})};
  spy(t,hs)}
 if(pn)r.appendChild(pn);
 view.insertBefore(r,view.firstChild);
}
var spyObs=null;
function spy(t,els){
 if(spyObs)spyObs.disconnect();if(!els.length||!window.IntersectionObserver)return;
 spyObs=new IntersectionObserver(function(){
  var cur=null;els.forEach(function(e){if(e.getBoundingClientRect().top<160)cur=e});
  [].forEach.call(t.querySelectorAll('a'),function(a){a.classList.toggle('on',!!cur&&a.dataset.id===cur.id)});
 },{rootMargin:'-80px 0px -60% 0px',threshold:[0,1]});
 els.forEach(function(e){spyObs.observe(e)});
}

/* ---------- painéis em grade (Perfil e Simulados) ---------- */
function dash(){view.classList.toggle('pc-dash',on()&&/^#\/(mais|provas)\/?$/.test(location.hash))}

/* ---------- aplicar ---------- */
function undo(){
 var r=$(':scope>.pc-rail',view);if(!r)return;
 // volta tudo para a ordem do celular
 if(r.classList.contains('pc-ar')){var pr=$(':scope>.prose',view),tk=$('#aex-tk',r);if(tk&&pr)view.insertBefore(tk,pr);[].forEach.call(r.querySelectorAll('.pn,.actions'),function(x){view.appendChild(x)})}
 else{var hi=$('.hi',r),td=$('.today',r);if(hi)view.insertBefore(hi,r);if(td){var c=$(':scope>.cont',view);if(c)c.after(td);else view.insertBefore(td,r)}}
 r.remove();view.classList.remove('pc-2c');
}
function run(){hint();var tt=document.getElementById('ttl');document.title=tt&&tt.textContent&&tt.textContent!=='Treino MM'&&!document.body.classList.contains('home')?tt.textContent+' · Treino MM':'Treino MM';if(!on()){undo();view.classList.remove('pc-dash');return}catalog();rail();dash()}
function apply(){de.classList.toggle('pc',wide());run()}
new MutationObserver(function(){run()}).observe(view,{childList:true});
addEventListener('hashchange',function(){setTimeout(run,0)});
addEventListener('resize',apply);apply();

/* ---------- simulador: passos da aula ao lado ---------- */
var simv=document.getElementById('simv'),sheet=document.getElementById('sheet'),fromPrat=0;
new MutationObserver(function(){simv.classList.toggle('pc-dock',on()&&!sheet.hidden)}).observe(sheet,{attributes:true,attributeFilter:['hidden']});
document.addEventListener('click',function(e){if(on()&&e.target.closest('#prat,#aex-go'))fromPrat=Date.now()},true);
addEventListener('hashchange',function(){
 if(on()&&location.hash==='#/sim'&&Date.now()-fromPrat<3000){fromPrat=0;setTimeout(function(){var b=document.getElementById('simsteps');if(b&&b.onclick)b.onclick()},400)}
});

/* ---------- teclado ---------- */
var tabs=['curso','revisar','sim','provas','mais'];
function click(el){if(el&&!el.disabled){el.click();return true}return false}
document.addEventListener('keydown',function(e){
 if(!on()||e.ctrlKey||e.metaKey||e.altKey||document.body.classList.contains('insim'))return;
 var t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;
 var k=e.key,n=+k,cel=$('.cel #celok');
 if(cel){if(k==='Enter'||k===' '){e.preventDefault();cel.click()}return}
 // cartões de memória
 if($('#flc')){
  if((k===' '||k==='Enter')&&click($('#fls'))){e.preventDefault();return}
  if(n>=1&&n<=3&&click($('[data-g="'+(n-1)+'"]'))){e.preventDefault();return}
  return;
 }
 // questões (simulados, treino por tema)
 var ops=view.querySelectorAll('.qz-ops .qz-op');
 if(ops.length){
  var li='abcdef'.indexOf(String(k).toLowerCase());if(!(n>=1)&&li>=0&&k.length===1)n=li+1;
  if(n>=1&&n<=ops.length){e.preventDefault();click(ops[n-1]);return}
  if(k==='Enter'){e.preventDefault();click($('#conf'))||click($('#nx'))||click($('#fin'));return}
  if(k==='ArrowRight'){click($('#nx'));return}
  if(k==='ArrowLeft'){click($('#pv'));return}
  return;
 }
 // quiz no fim da aula
 var aq=view.querySelectorAll('.aex-opts button:not([disabled])');
 if(aq.length&&n>=1&&n<=aq.length){e.preventDefault();aq[n-1].click();return}
 if(/^#\/aula\//.test(location.hash)){
  var pn=view.querySelectorAll('.pn a');
  if(k==='ArrowLeft'||k==='ArrowRight'){var want=k==='ArrowLeft'?'‹':'›';[].some.call(pn,function(a){if(a.textContent.indexOf(want)>=0){a.click();return true}});return}
  if(k==='p'||k==='P'){click($('#prat'));return}
 }
 if(n>=1&&n<=5){location.hash='#/'+tabs[n-1];e.preventDefault();return}
 if(k==='/'){location.hash='#/consulta';e.preventDefault()}
});
})();
