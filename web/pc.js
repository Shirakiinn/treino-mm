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
lg.innerHTML='<img src="icon.png" alt=""><span>Treino SAP</span>';nav.insertBefore(lg,nav.firstChild);
var ICS={apostila:'<path d="M224,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h64a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"/>',
 mapa:'<path d="M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z"/>',
 erros:'<path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24Zm-8,160H72a31.82,31.82,0,0,0-16,4.29V56A16,16,0,0,1,72,40H200Z"/>',
 consulta:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>'};
var sec=document.createElement('div');sec.className='pc-sec';
sec.innerHTML='<small>MATERIAL</small>'+[['apostila','Apostila'],['mapa','Ciclo de compras'],['erros','Caderno de erros'],['consulta','Consulta rápida']].map(function(x){
 return '<a class="pc-s" href="#/'+x[0]+'" data-s="'+x[0]+'"><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">'+ICS[x[0]]+'</svg>'+x[1]+'</a>'}).join('');
nav.appendChild(sec);
var ft=document.createElement('div');ft.className='pc-ft';nav.appendChild(ft);
var pt=document.createElement('h2');pt.className='pc-ttl';pt.textContent='Trilha';var tt0=document.getElementById('ttl');tt0.parentNode.insertBefore(pt,tt0);
var me=document.createElement('a');me.className='pc-me';me.href='#/mais';nav.appendChild(me);
function meCard(){
 var G=window.Gami;if(!G)return;var st=G.stats(),lv=st.level,nm=window.MilaX&&MilaX.lvName?MilaX.lvName(lv.n):'';
 me.innerHTML='<img src="icon.png" alt=""><span><b>Nível '+lv.n+(nm?' · '+esc(nm):'')+'</b><i><em style="width:'+Math.max(2,Math.min(100,lv.pct))+'%"></em></i><small>'+st.total.toLocaleString('pt-BR')+' XP · '+(lv.to-st.total).toLocaleString('pt-BR')+' para o próximo</small></span>';
 var mm=!window.Modulos||Modulos.ativo()==='mm';
 [].forEach.call(sec.querySelectorAll('.pc-s'),function(a){a.classList.toggle('on',location.hash.indexOf('#/'+a.dataset.s)===0);a.hidden=!mm&&a.dataset.s!=='consulta'&&!(a.dataset.s==='apostila'&&window.CONTEUDO&&CONTEUDO.books&&CONTEUDO.books[Modulos.ativo()])});
}
function hint(){
 var h=location.hash;
 ft.innerHTML=/^#\/revisar\/(sessao|m|en)/.test(h)?'<kbd>Espaço</kbd> resposta · <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> nota':
  view.querySelector('.qz-ops')?'<kbd>A</kbd>–<kbd>D</kbd> escolhe · <kbd>Enter</kbd> confirma':
  /^#\/aula\//.test(h)?'<kbd>←</kbd> <kbd>→</kbd> aulas · <kbd>P</kbd> praticar':
  '<kbd>1</kbd>–<kbd>5</kbd> abas · <kbd>/</kbd> busca';
}

/* ---------- Trilha: catálogo de aulas ---------- */
document.addEventListener('click',function(e){var v=e.target.closest('.pc-va');if(!v)return;e.preventDefault();e.stopPropagation();
 var nd=document.querySelector('.nd[data-n="'+v.dataset.va+'"]');if(!nd)return;nd.click();var b=document.getElementById('ndva');if(b)b.click()},true);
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
    ((C.videos||[]).indexOf(l.n)>=0?'<button class="pc-va" data-va="'+esc(n)+'" aria-label="Videoaula" title="Videoaula">▶</button>':'')+
    '<span class="pc-go">'+(s==='cur'?'Continuar':s==='done'?'Rever':'Abrir')+'</span></a>'});
  var ch=$('.nd.chest',u);
  if(ch)h+='<a class="pc-l rev" href="'+ch.getAttribute('href')+'"><span class="pc-n">🧠</span><span class="pc-t"><b>Revisão do módulo</b><small>Cartões de memória das aulas deste módulo</small></span><span class="pc-go">Revisar</span></a>';
  u.insertAdjacentHTML('beforeend',h+'</div>');
  var ub=$('.ub',u),mn=(u.querySelector('.ub small')||{}).textContent||'';mn=(mn.match(/\d+/)||[''])[0];u.dataset.m=mn;
  var all=ns.every(function(n){return st[n]==='done'}),f=fold();
  if(f[mn]===1||(f[mn]==null&&all))u.classList.add('pc-fold');
  if(ub&&!$('.pc-chev',ub)){var c=document.createElement('button');c.className='pc-chev';c.setAttribute('aria-label','Abrir ou fechar o módulo');c.innerHTML='<svg viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';ub.appendChild(c);
   ub.addEventListener('click',function(e){if(e.target.closest('a'))return;var fo=u.classList.toggle('pc-fold'),ff=fold();ff[mn]=fo?1:0;try{localStorage.setItem('tmm-pc-fold',JSON.stringify(ff))}catch(x){}})}
 });
}
function fold(){try{return JSON.parse(localStorage.getItem('tmm-pc-fold'))||{}}catch(e){return {}}}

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
 stick();
}
function stick(){var r=$(':scope>.pc-rail',view);if(!r)return;r.classList.toggle('stick',r.offsetHeight*(+getComputedStyle(de).getPropertyValue('--pcz')||1)<window.innerHeight-100)}
addEventListener('resize',stick);setInterval(stick,1500);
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
  var cur=els[0];els.forEach(function(e){if(e.getBoundingClientRect().top<160)cur=e});
  [].forEach.call(t.querySelectorAll('a'),function(a){a.classList.toggle('on',!!cur&&a.dataset.id===cur.id)});
 },{rootMargin:'-80px 0px -60% 0px',threshold:[0,1]});
 els.forEach(function(e){spyObs.observe(e)});
}

/* ---------- celular: "Nesta aula" e atalho do Material no Perfil ---------- */
function mobAula(){
 if(on()||!/^#\/aula\//.test(location.hash))return;var hero=$(':scope>.rd-hero',view),pr=$(':scope>.prose',view);if(!hero||!pr||$('.m-toc',view))return;
 var hs=[].slice.call(pr.querySelectorAll('h2,h3,.call>.call-h')),rs=$('.aex-rs',view),qz=$('#aex-qz',view);if(rs){rs.id='sec-rs';hs.push(rs)}if(qz)hs.push(qz);
 if(hs.length<2)return;var lk='';
 hs.forEach(function(x,i){if(!x.id)x.id='sec-'+i;lk+='<a href="#" data-id="'+x.id+'">'+esc(x===rs?'Resolução':x===qz?'Quiz':x.textContent.replace(/^[^\wÀ-ú]+/,'').replace(/\s*\(.*$/,''))+'</a>'});
 var d=document.createElement('details');d.className='m-toc';d.innerHTML='<summary>NESTA AULA</summary><nav>'+lk+'</nav>';
 var after=$('#aex-tk',view)||hero;after.after(d);
 d.onclick=function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();var el=document.getElementById(a.dataset.id);if(el){if(el.tagName==='DETAILS')el.open=true;window.scrollTo({top:el.getBoundingClientRect().top+scrollY-70,behavior:'smooth'})}d.open=false};
}
function mobPerfil(){
 if(on()||!/^#\/mais\/?$/.test(location.hash)||$('.m-mat',view))return;var g=$(':scope>.pf-g',view)||$(':scope>.pf',view);if(!g)return;
 var m=document.createElement('div');m.className='m-mat';
 m.innerHTML=[['apostila','Apostila'],['mapa','Ciclo de compras'],['erros','Caderno de erros'],['consulta','Consulta rápida']].filter(function(x){return !window.Modulos||Modulos.ativo()==='mm'||x[0]==='consulta'||(x[0]==='apostila'&&window.CONTEUDO&&CONTEUDO.books&&CONTEUDO.books[Modulos.ativo()])}).map(function(x){return '<a href="#/'+x[0]+'"><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">'+ICS[x[0]]+'</svg>'+x[1]+'</a>'}).join('');
 g.after(m);
}

/* ---------- painéis em grade (Perfil e Simulados) ---------- */
/* Revisar: "Tipos de cartão" sobe para perto do topo e ganha explicação */
var TIPOS={'Inglês de ticket':'Termos em inglês que aparecem nos chamados','Transação':'Para que serve cada código de transação','Tabela':'O que cada tabela do SAP guarda','Erro / ticket':'Mensagens de erro e o que fazer','Conceito':'As ideias por trás das telas'};
function revisar(){
 if(location.hash!=='#/revisar')return;var lg=$(':scope>.fl-leg',view);if(!lg||lg.dataset.pc)return;lg.dataset.pc=1;
 var h3=lg.previousElementSibling,st=$(':scope>.fl-stats',view);
 [].forEach.call(lg.children,function(sp){var t=sp.textContent;sp.innerHTML='<b>'+esc(t)+'</b><small>'+esc(TIPOS[t]||'')+'</small>'});
 if(st&&h3){st.after(h3);h3.after(lg)}
}
function dash(){view.classList.toggle('pc-dash',on()&&/^#\/(mais|provas)\/?$/.test(location.hash))}

/* ---------- aplicar ---------- */
function undo(){
 var r=$(':scope>.pc-rail',view);if(!r)return;
 // volta tudo para a ordem do celular
 if(r.classList.contains('pc-ar')){var pr=$(':scope>.prose',view),tk=$('#aex-tk',r);if(tk&&pr)view.insertBefore(tk,pr);[].forEach.call(r.querySelectorAll('.pn,.actions'),function(x){view.appendChild(x)})}
 else{var hi=$('.hi',r),td=$('.today',r);if(hi)view.insertBefore(hi,r);if(td){var c=$(':scope>.cont',view);if(c)c.after(td);else view.insertBefore(td,r)}}
 r.remove();view.classList.remove('pc-2c');
}
function run(){hint();meCard();catalog();revisar();mobAula();mobPerfil();var tt=document.getElementById('ttl');document.title=tt&&tt.textContent&&tt.textContent!=='Treino SAP'&&!document.body.classList.contains('home')?tt.textContent+' · Treino SAP':'Treino SAP';if(!on()){undo();view.classList.remove('pc-dash');return}rail();dash()}
/* escala fluida: em telas maiores que ~1480px tudo cresce junto (letras, espaços, cartões), até 1,4x */
function scale(){var z=on()&&!document.body.classList.contains('insim')?Math.max(1,Math.min(1.4,window.innerWidth/1480)):1;
 z=Math.round(z*100)/100;de.style.zoom=z===1?'':String(z);de.style.setProperty('--pcz',z)}
new MutationObserver(scale).observe(document.body,{attributes:true,attributeFilter:['class']});
function apply(){de.classList.toggle('pc',wide());scale();run()}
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
