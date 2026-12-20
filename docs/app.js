/* Treino SAP: curso + apostila + simulador num app só. Funciona no app Android e no navegador. */
(function(){
'use strict';
function MN(n){return window.Modulos&&Modulos.num?Modulos.num(n):n}
var C = window.CONTEUDO, A = window.AndroidApp || null;
['tmm-ia-key','tmm-ia-perfil','tmm-ia-chat','tmm-ia-chat-ctx','tmm-ia-pratica','tmm-ia-lasttx'].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});
var $ = function(s){return document.querySelector(s)};
var view=$('#view'), ttl=$('#ttl'), sub=$('#sub'), bk=$('#bk');
var LS={get done(){return (window.Modulos?Modulos.key('done'):'tmm-done')},get last(){return (window.Modulos?Modulos.key('last'):'tmm-last')},set:'tmm-set'};
/* a Trilha mostra só o curso do módulo ativo (web/modulos.js); byN conhece todas as aulas para links */
var CUR=(window.Modulos&&Modulos.curso())||C.course;
var byN={},ALL=[]; C.course.modules.forEach(function(m){m.lessons.forEach(function(l){l.mod=m;byN[l.n]=l;ALL.push(l)})});
var lessons=[]; CUR.modules.forEach(function(m){m.lessons.forEach(function(l){lessons.push(l)})});
/* trocou de módulo: refaz a lista sem recarregar a página (recarregar deixava a tela em branco no app Android) */
window.addEventListener('tmm-mod',function(){CUR=(window.Modulos&&Modulos.curso())||C.course;lessons=[];CUR.modules.forEach(function(m){m.lessons.forEach(function(l){lessons.push(l)})});if(G&&G.push)G.push()});
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function save(k,v){localStorage.setItem(k,JSON.stringify(v))}
var done=load(LS.done,{}), sets=load(LS.set,{rot:true,theme:'q'});
var activeLesson=load(LS.last,null);
/* modo livre: o simulador sem a missão da aula (chamado e Passos). Abrir uma aula traz a missão de volta. */
var LIVRE='tmm-sim-livre';
function simL(){return localStorage.getItem(LIVRE)?null:(activeLesson&&byN[activeLesson])}
function missao(on){if(on)localStorage.removeItem(LIVRE);else localStorage.setItem(LIVRE,'1')}
function sairMissao(){missao(false);$('#sheet').hidden=true;simPost({cmd:'appbar',steps:null});simPost({cmd:'aulatk',n:null});toast('Simulador livre: sem aula nem chamado. Para voltar à missão, abra uma aula.')}
/* versão mostrada: conteúdo 16 = 1, 17 = 1.01, 18 = 1.02... */
function verLabel(v){v=+v;if(!(v>=16))return String(v);var x=(1+(v-16)/100).toFixed(2);return x.replace(/\.00$/,'')}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

/* ---------- toast ---------- */
var tt=null;
function toast(msg,btn,fn,ms){
 var t=$('#toast');t.innerHTML='<span>'+msg+'</span>'+(btn?'<button>'+btn+'</button>':'');t.hidden=false;
 if(btn)t.querySelector('button').onclick=function(){t.hidden=true;fn&&fn()};
 clearTimeout(tt);if(ms!==0)tt=setTimeout(function(){t.hidden=true},ms||3500);
}

/* ---------- simulador ---------- */
var frame=null, simReady=false;
function ensureSim(){
 if(frame)return;
 frame=document.createElement('iframe');frame.src='sim.html';frame.title='Simulador';
 $('#simv').insertBefore(frame,$('#simv').firstChild);
}
window.addEventListener('message',function(e){
 if(e.data&&e.data.app==='tts'){var d=e.data;if(A&&A.speak){if(d.stop)A.stopSpeak();else A.speak(d.text,d.rate||1,d.id)}return}
 if(e.data&&e.data.app){var k=e.data.app;if(k==='mode'){simOrient();return}if(k==='guia'){if(e.data.fim){var G=window.Gami;if(G)G.addXP(e.data.ajuda?10:20,'guia');toast(e.data.ajuda?'Guia concluído: +10 XP':'Guia sem ajuda: +20 XP')}return}if(k==='livre'){sairMissao();return}if(k==='X')$('#simback').onclick();else if(k==='P')$('#simsteps').onclick();else if(k==='R')$('#simrot').onclick();return}
 if(e.data&&e.data.sim==='ready'){simReady=true;simPost({cmd:'theme',t:sets.theme});simPost({cmd:'caps',tts:!!(A&&A.speak)});var q=queue;queue=[];q.forEach(simPost);var l=simL();simPost({cmd:'appbar',steps:l?'Passos · Aula '+l.n:null})}
});
var queue=[];
function simPost(m){if(simReady&&frame)frame.contentWindow.postMessage(m,'*');else queue.push(m)}
/* videoaula: o simulador se opera sozinho, com narração (voz do Android via ponte) */
window.__ttsDone=function(id,fail){if(frame)frame.contentWindow.postMessage({vatts:id,fail:!!fail},'*')};
var VIDEOS=C.videos||[];
function playAula(n){
 ensureSim();simPost({cmd:'aula',n:n});if(location.hash!=='#/sim')location.hash='#/sim';
 if(A&&!A.speak)toast('Para ouvir a narração, instale a versão nova do app (Mais > Atualizar).','Baixar',function(){A.open('https://github.com/Shirakiinn/treino-mm/raw/main/dist/treino-mm.apk')},8000);
}
/* Me guie: você opera o simulador e ele aponta o próximo campo (web/guia.js) */
var GUIAS=C.guias||[];
function temGuia(n){return GUIAS.some(function(x){return String(x)===String(n)})}
function playGuia(n){activeLesson=n;missao(true);ensureSim();simPost({cmd:'guia',n:n});if(location.hash!=='#/sim')location.hash='#/sim'}
/* os três modos de praticar a aula: Assistir (videoaula), Me guie e Sozinho */
function modos(l){
 var v=VIDEOS.indexOf(+l.n)>=0,g=temGuia(l.n);if(!v&&!g)return '';
 return '<div class="modos"><small>PRATIQUE EM '+(v&&g?'3':'2')+' MODOS</small><div>'+(v?'<button class="btn vabtn" id="va">▶ Assistir</button>':'')+(g?'<button class="btn gubtn" id="gu">🧭 Me guie</button>':'')+'<button class="btn sec" id="solo">🖥️ Sozinho</button></div></div>';
}
function openTx(tx){ensureSim();simPost({cmd:'go',tx:tx});if(location.hash!=='#/sim')location.hash='#/sim';}
document.addEventListener('click',function(e){
 var b=e.target.closest('button.tx');
 if(b){e.preventDefault();$('#sheet').hidden=true;openTx(b.dataset.tx);}
});
function orient(m){if(A&&A.orientation)A.orientation(m)}
function isPhone(){return Math.min(screen.width,screen.height)<700&&('ontouchstart' in window||navigator.maxTouchPoints>0)}
function simMode(){return localStorage.getItem('tmm-sim-mode')||(isPhone()?'mob':'classic')}
function simOrient(){orient(simMode()==='classic'&&sets.rot?'landscape':'auto')}
function showSim(on){
 $('#simv').hidden=!on;document.body.classList.toggle('insim',on);
 if(on){ensureSim();simOrient();
  var l=simL();
  simPost({cmd:'appbar',steps:l?'Passos · Aula '+l.n:null});
  setTimeout(function(){simPost({cmd:'layout'})},250);
 }else{orient('auto');$('#sheet').hidden=true}
}
$('#simback').onclick=function(){if(history.length>1)history.back();else location.hash='#/curso'};
$('#simrot').onclick=function(){sets.rot=!sets.rot;save(LS.set,sets);orient(sets.rot?'landscape':'auto');toast(sets.rot?'Tela na horizontal':'Rotação livre (segue o celular)')};
$('#simsteps').onclick=function(){
 var l=byN[activeLesson];if(!l)return;
 $('#sheett').textContent='Aula '+l.n+'. '+l.title;
 $('#sheetb').innerHTML=(temGuia(l.n)?'<p><button class="btn w gubtn" id="sheetgu">🧭 Me guie nesta aula</button></p>':'')+l.steps+'<p><a class="btn sec w" href="#/aula/'+l.n+'">Abrir a aula inteira</a></p><p><button class="btn sec w" id="sheetfree">🚪 Sair da missão (simulador livre)</button></p>';
 $('#sheetfree').onclick=sairMissao;
 if($('#sheetgu'))$('#sheetgu').onclick=function(){$('#sheet').hidden=true;playGuia(l.n)};
 $('#sheet').hidden=false;
};
$('#sheetx').onclick=function(){$('#sheet').hidden=true};

/* ---------- telas ---------- */
function header(t,s,back){ttl.textContent=t;sub.textContent=s||'';bk.hidden=!back;$('#stats').innerHTML='';document.body.classList.toggle('home',t==='Treino SAP');}
bk.onclick=function(){history.back()};
function nav(v){document.documentElement.dataset.tab=v||'';document.querySelectorAll('#nav a').forEach(function(a){a.classList.toggle('on',a.dataset.v===v)})}
function nDone(){return lessons.filter(function(l){return done[l.n]}).length}
function next(){for(var i=0;i<lessons.length;i++)if(!done[lessons[i].n])return lessons[i];return null}

/* ---------- leitura (aulas e apostila): blocos destacados, sumário, progresso e tamanho do texto ---------- */
var CALL=[[/^Objetivo/,'obj','🎯'],[/^Leia/,'leia','📖'],[/^Entenda/,'ent','💡'],[/^Pratique/,'prat','🖥️'],[/^Confira/,'conf','✅'],[/^Fonte/,'fonte','🔗'],[/^Exemplo/,'ex','🧪'],[/^Respostas/,'resp','✍️'],[/^(Dica|Atenção|Cuidado|Importante)/,'dica','⚠️']];
function enhance(pr){
 if(!pr)return;
 pr.querySelectorAll(':scope > p').forEach(function(p){
  var st=p.firstElementChild;if(!st||st.tagName!=='STRONG'||p.firstChild!==st)return;
  var lab=st.textContent.trim(),k=CALL.filter(function(c){return c[0].test(lab)})[0];if(!k)return;
  var box=document.createElement('div');box.className='call c-'+k[1];
  p.parentNode.insertBefore(box,p);
  var hd=document.createElement('div');hd.className='call-h';hd.innerHTML='<span>'+k[2]+'</span>'+esc(lab.replace(/[:.]\s*$/,''));
  box.appendChild(hd);st.remove();if(p.textContent.trim()||p.querySelector('*'))box.appendChild(p);else p.remove();
  if(p.firstChild&&p.firstChild.nodeType===3)p.firstChild.textContent=p.firstChild.textContent.replace(/^\s+/,'').replace(/^./,function(c){return c.toUpperCase()});
  var nx=box.nextElementSibling;
  while(nx&&/^(OL|UL|TABLE|BLOCKQUOTE|PRE)$|^DIV$/.test(nx.tagName)&&!(nx.classList&&nx.classList.contains('call'))&&!/^H/.test(nx.tagName)){var m=nx;nx=nx.nextElementSibling;box.appendChild(m)}
 });
 var hs=pr.querySelectorAll('h2,h3,h4');hs.forEach(function(h,i){h.id='s'+i});
 return hs;
}
function fontSz(){return +(localStorage.getItem('tmm-fs')||16)}
function readTools(){return '<div class="rd-tools"><button id="fsm" aria-label="Diminuir texto">A−</button><button id="fsp" aria-label="Aumentar texto">A+</button></div>'}
function bindRead(){
 var ap=function(d){var v=Math.max(13,Math.min(22,fontSz()+d));localStorage.setItem('tmm-fs',v);document.documentElement.style.setProperty('--fs',v+'px')};
 var m=$('#fsm'),p=$('#fsp');if(m)m.onclick=function(){ap(-1)};if(p)p.onclick=function(){ap(1)};
 var bar=$('#rdbar');if(!bar){bar=document.createElement('div');bar.id='rdbar';document.body.appendChild(bar)}
 bar.hidden=false;onScroll();
}
function onScroll(){var b=$('#rdbar');if(!b||b.hidden)return;var h=document.documentElement.scrollHeight-innerHeight;b.style.width=(h>0?Math.min(100,scrollY*100/h):0)+'%'}
window.addEventListener('scroll',onScroll,{passive:true});
document.documentElement.style.setProperty('--fs',fontSz()+'px');
function mins(html){return Math.max(1,Math.round(String(html).replace(/<[^>]+>/g,' ').split(/\s+/).length/200))}
function toc(hs){if(!hs||hs.length<3)return '';var h='<details class="toc"><summary>📑 Neste capítulo <small>'+hs.length+' tópicos</small></summary><div>';
 [].forEach.call(hs,function(x){h+='<a href="#" data-s="'+x.id+'" class="'+x.tagName.toLowerCase()+'">'+esc(x.textContent)+'</a>'});return h+'</div></details>'}
document.addEventListener('click',function(e){var a=e.target.closest('.toc a[data-s]');if(!a)return;e.preventDefault();var t=document.getElementById(a.dataset.s);if(t)window.scrollTo({top:t.getBoundingClientRect().top+scrollY-70,behavior:'smooth'})});

/* ---------- gamificação: barra de status, comemoração ---------- */
var G=window.Gami, M=window.Mascote;
function mila(m,s){return M?M.svg(m,s):''}
window.__nextLesson=function(){return next()};
function statbar(){
 if(!G)return '';var s=G.stats(),due=window.Flash?Flash.dueCount():0;
 var c=function(href,cls,ic,n,l,t){return '<a href="'+href+'" class="sb-i '+cls+'" title="'+t+'"><span class="sb-ic">'+ic+'</span><span class="sb-v"><b>'+n+'</b><small>'+l+'</small></span></a>'};
 return '<div class="sb sb2">'+c('#/mais','s-fire'+(s.studiedToday?' hot':''),'<span class="fire">🔥</span>',s.streak,'ofensiva','Ofensiva: dias seguidos estudando')+
  c('#/revisar','s-rev','🧠',due,'revisar','Cartões para revisar hoje')+
  c('#/niveis','s-xp','⚡',s.total,'XP','XP total (toque para ver o nível)')+
  (window.MilaX?c('#/loja','s-coin','🪙',MilaX.coins(),'moedas','Moedas da Mila: gaste na loja'):'')+'</div>';
}
function goalRing(s){var p=Math.min(1,s.today/s.goal),r=22,c=2*Math.PI*r;
 return '<svg class="ring" viewBox="0 0 56 56" width="56" height="56"><circle cx="28" cy="28" r="'+r+'" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="28" cy="28" r="'+r+'" fill="none" stroke="'+(p>=1?'#f5b800':'#14a38b')+'" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+(c*p)+' '+c+'" transform="rotate(-90 28 28)"/><text x="28" y="33" text-anchor="middle" font-size="14" font-weight="900" fill="currentColor">'+(p>=1?'✓':Math.round(p*100)+'%')+'</text></svg>'}
function falaMila(s,nx){
 var due=window.Flash?Flash.dueCount():0,h=new Date().getHours();
 if(!s.studiedToday&&s.streak>0)return ['foco','Sua ofensiva de '+s.streak+' '+(s.streak>1?'dias':'dia')+' está esperando! Uma aula ou alguns cartões já garantem o dia.'];
 if(!s.studiedToday)return ['oi',(h<12?'Bom dia':h<18?'Boa tarde':'Boa noite')+'! Eu sou a Mila, engenheira de MM. Bora começar uma ofensiva hoje?'];
 if(s.doneToday&&due)return ['feliz','Meta de hoje batida! Ainda tem '+due+' cartões na revisão, se quiser ir além.'];
 if(s.doneToday)return ['festa','Meta de hoje batida! 🔥 Amanhã tem mais.'];
 if(due)return ['pensando','Faltam '+(s.goal-s.today)+' XP para a meta. Que tal revisar '+due+' cartões?'];
 return ['feliz','Faltam '+(s.goal-s.today)+' XP para a meta de hoje.'+(nx?' Próxima: Aula '+nx.n+'.':'')];
}
var OFF=[0,44,66,44,0,-44,-66,-44];
/* cartão "Continuar de onde parou": a ação principal da tela inicial fica no topo */
function contCard(nx,nd){
 var tot=lessons.length,pc=Math.round(nd*100/tot);
 if(!nx&&window.Modulos&&Modulos.get(Modulos.ativo()).base)return '<div class="cont u2"><div class="cont-t"><small>FUNDAMENTOS CONCLUÍDOS</small><b>Base de SAP pronta!</b><span>Agora escolha o módulo para seguir. O MM já está aberto.</span></div><a class="btn3d inv" href="#/modulos">Escolher módulo</a><span class="cont-ic">🧭</span></div>';
 if(!nx)return '<div class="cont u2"><div class="cont-t"><small>CURSO CONCLUÍDO</small><b>Você terminou as '+tot+' aulas!</b><span>Agora é revisar e treinar simulados.</span></div><a class="btn3d inv" href="#/provas">🎯 Ir para os simulados</a><span class="cont-ic">🏆</span></div>';
 var m=nx.mod,vid=VIDEOS.indexOf(nx.n)>=0;
 return '<div class="cont u'+(m.n%6)+'"><div class="cont-t"><small>'+(nd?'CONTINUAR':'COMEÇAR')+' · MÓDULO '+MN(m.n)+'</small><b>Aula '+nx.n+'. '+esc(nx.title)+'</b>'+(nx.tx&&nx.tx.length?'<span class="cont-tx">'+nx.tx.slice(0,4).map(function(t){return '<i>'+esc(t)+'</i>'}).join('')+'</span>':'')+
  '<div class="cont-p"><div class="prog"><i style="width:'+pc+'%"></i></div><em>'+nd+'/'+tot+'</em></div></div>'+
  '<div class="cont-a"><a class="btn3d inv" href="#/aula/'+nx.n+'">'+(nd?'Continuar':'Começar')+' · +50 XP</a>'+(vid?'<button class="btn3d ghost" data-va="'+nx.n+'" aria-label="Videoaula">▶</button>':'')+'</div><span class="cont-ic">'+(vid?'🎓':'📖')+'</span></div>';
}
function home(){
 if(window.Modulos&&Modulos.primeiro()){location.replace('#/modulos/inicio');return}
 header('Treino SAP','');nav('curso');
 var nd=nDone(),nx=next(),s=G?G.stats():null;
 var h='';$('#stats').innerHTML=statbar();
 if(s){var f=falaMila(s,nx);
  var tp=window.MilaX?MilaX.homeTip(f):null;
  h+='<div class="hi"><div class="hi-m">'+mila(tp?tp.mood:f[0],76)+'</div><div class="hi-b">'+(tp?MilaX.tipHTML(tp,'solo'):'<p>'+esc(f[1])+'</p>')+'</div></div>'+(window.Modulos?Modulos.pick():'')+contCard(nx,nd);
  var cards=['<div class="goal3"><div>'+goalRing(s)+'</div><div class="goal3-t"><b>Meta diária</b><span>'+s.today+' / '+s.goal+' XP</span></div><a class="btn3d sm'+(window.Flash&&Flash.dueCount()?'':' ghost')+'" href="#/revisar">🧠 Revisar</a></div>'];
  if(window.Plus)[Plus.missoesCard(),Plus.qdiaCard(),Plus.provaCard()].forEach(function(c){if(c)cards.push(c)});
  h+='<section class="today"><h3 class="mod">Hoje</h3><div class="hs" id="hs">'+cards.map(function(c){return '<div class="hs-i">'+c+'</div>'}).join('')+'</div><div class="hs-dots" id="hsd">'+cards.map(function(c,i){return '<i'+(i?'':' class="on"')+'></i>'}).join('')+'</div></section><h3 class="mod">Trilha</h3>';
 }
 CUR.modules.forEach(function(m){
  var u='u'+(m.n%6),md=m.lessons.filter(function(l){return done[l.n]}).length,all=md===m.lessons.length;
  h+='<section class="unit '+u+'"><div class="ub"><div><small>MÓDULO '+MN(m.n)+(all?' · CONCLUÍDO':'')+'</small><b>'+esc(m.title)+'</b><i>'+md+' de '+m.lessons.length+' aulas</i></div>'+(all?'<a class="ub-g ub-cr'+(window.Plus&&Plus.crowns()[m.n]?' won':'')+'" href="#/lendario/'+m.n+'" aria-label="Modo lendário">👑</a>':'')+'<a class="ub-g" href="#/modulo/'+m.n+'" aria-label="Guia do módulo">📖</a></div><div class="path">';
  m.lessons.forEach(function(l,i){
   var st=done[l.n]?'done':(nx&&nx.n===l.n?'cur':'todo'),off=OFF[(i+(m.n%2?4:0))%OFF.length];
   var vid=VIDEOS.indexOf(l.n)>=0;
   h+='<div class="nd-w'+(st==='cur'?' c':'')+'" style="--x:'+off+'px">'+(st==='cur'?'<div class="nd-tip">COMEÇAR</div>':'')+
    '<button class="nd '+st+'" data-n="'+l.n+'" aria-label="Aula '+l.n+': '+esc(l.title)+'"><span>'+(st==='done'?'✓':vid?'▶':String(l.n).replace(/^P/,'P'))+'</span></button>'+
    '<div class="nd-l">'+esc(l.title)+'</div></div>';
   if(i===1&&m.lessons.length>2)h+='<div class="path-mila" style="--side:'+(m.n%2?'-1':'1')+'">'+mila(['oi','pensando','feliz','foco'][m.n%4],70)+'</div>';
  });
  h+='<div class="nd-w" style="--x:0px"><a class="nd chest'+(all?' open':'')+'" href="#/revisar/m/'+m.n+'" aria-label="Revisão do módulo '+MN(m.n)+'"><span>🧠</span></a><div class="nd-l">Revisão do módulo</div></div>';
  h+='</div></section>';
 });
 /* mapa, como funciona e extras são do curso de MM; a apostila é a do módulo ativo */
 if(window.Modulos&&Modulos.ativo()!=='mm'&&temApostila()){var mi=(C.course.mods||{})[Modulos.ativo()];h+='<h3 class="mod">Material</h3><div class="list">'+(Modulos.ativo()==='sd'?'<a class="li" href="#/mapa"><span class="n">🗺️</span><span class="t"><b>Mapa do ciclo de vendas</b><small>Etapas ligadas a aulas, transações e tabelas</small></span><span class="ch">›</span></a>':'')+'<a class="li" href="#/apostila"><span class="n">📖</span><span class="t"><b>Apostila</b><small>'+(Modulos.ativo()==='fund'?'Fundamentos SAP':'SAP '+esc(Modulos.get(Modulos.ativo()).nome))+'</small></span><span class="ch">›</span></a>'+(mi?'<a class="li" href="#/intro"><span class="n">i</span><span class="t"><b>Como o curso funciona</b><small>Ementa e mapa do curso</small></span><span class="ch">›</span></a>':'')+'</div>'}
 if(!window.Modulos||Modulos.ativo()==='mm'){
 h+='<h3 class="mod">Mais do curso</h3><div class="list">';
 h+='<a class="li" href="#/mapa"><span class="n">🗺️</span><span class="t"><b>Mapa do ciclo de compras</b><small>Etapas ligadas a aulas, transações e tabelas</small></span><span class="ch">›</span></a>';
 h+='<a class="li" href="#/apostila"><span class="n">📖</span><span class="t"><b>Apostila</b><small>Livro-texto do curso</small></span><span class="ch">›</span></a>'+
  '<a class="li" href="#/intro"><span class="n">i</span><span class="t"><b>Como o curso funciona</b><small>As quatro partes de cada aula e o mapa</small></span><span class="ch">›</span></a>';
 C.course.extras.filter(function(x,i,all){var k=all.map(function(e){return e.title}).findIndex(function(t){return /^Depois do curso/.test(t)});return k<0||i<=k}).forEach(function(x){h+='<a class="li" href="#/extra/'+x.id+'"><span class="n">+</span><span class="t"><b>'+esc(x.title)+'</b></span><span class="ch">›</span></a>'});
 h+='</div>';
 }
 view.innerHTML=h;
 view.querySelectorAll('.nd[data-n]').forEach(function(b){b.onclick=function(e){e.stopPropagation();pop(b)}});
 var va=view.querySelector('[data-va]');if(va)va.onclick=function(){playAula(va.dataset.va)};
 var hs=$('#hs'),hd=$('#hsd');
 /* arrastar o carrossel não vale como toque num cartão */
 if(hs){var sx=0,sy=0,mv=false;hs.addEventListener('touchstart',function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY;mv=false},{passive:true});hs.addEventListener('touchmove',function(e){var t=e.touches[0];if(Math.abs(t.clientX-sx)>8||Math.abs(t.clientY-sy)>8)mv=true},{passive:true});hs.addEventListener('click',function(e){if(mv){e.preventDefault();e.stopPropagation();mv=false}},true)}
 if(hs&&hd)hs.addEventListener('scroll',function(){var w=hs.firstChild?hs.firstChild.offsetWidth+10:1,i=Math.round(hs.scrollLeft/w);[].forEach.call(hd.children,function(d,k){d.classList.toggle('on',k===i)})},{passive:true});
 var cur=view.querySelector('.nd.cur');if(cur&&!home.scrolled){home.scrolled=1;setTimeout(function(){cur.scrollIntoView({block:'center'})},50)}
}
function pop(b){
 var old=document.querySelector('.ndp');if(old){var same=old.dataset.n===b.dataset.n;old.remove();if(same)return}
 var l=byN[b.dataset.n];if(!l)return;var w=b.parentNode;var vid=VIDEOS.indexOf(l.n)>=0;
 var p=document.createElement('div');p.className='ndp';p.dataset.n=l.n;
 p.innerHTML='<b>Aula '+l.n+'. '+esc(l.title)+'</b><small>'+esc(l.tx.slice(0,4).join(' · ')||l.goal||'')+'</small>'+
  '<a class="btn3d w inv" href="#/aula/'+l.n+'">'+(done[l.n]?'Rever aula':'Começar +50 XP')+'</a>'+(vid?'<button class="btn3d w ghost" id="ndva">▶ Videoaula</button>':'');
 w.appendChild(p);document.querySelectorAll('.nd-w.open').forEach(function(x){x.classList.remove('open')});w.classList.add('open');
 var v=p.querySelector('#ndva');if(v)v.onclick=function(){playAula(l.n)};
}
document.addEventListener('click',function(e){if(!e.target.closest('.ndp,.nd')){var o=document.querySelector('.ndp');if(o)o.remove()}});
function modGuide(n){var m=C.course.modules.filter(function(x){return String(x.n)===String(n)})[0];if(!m)return home();
 header('Módulo '+MN(m.n),m.title,true);nav('curso');
 var h='<div class="unit u'+(m.n%6)+'"><div class="ub"><div><small>GUIA DO MÓDULO '+MN(m.n)+'</small><b>'+esc(m.title)+'</b></div></div></div><div class="prose">'+(m.intro||'')+'</div><div class="list">';
 m.lessons.forEach(function(l){h+='<a class="li'+(done[l.n]?' done':'')+'" href="#/aula/'+l.n+'"><span class="n">'+(done[l.n]?'✓':l.n)+'</span><span class="t"><b>'+esc(l.title)+'</b><small>'+esc(l.goal||'')+'</small></span><span class="ch">›</span></a>'});
 view.innerHTML=h+'</div><p><a class="btn3d w" href="#/revisar/m/'+m.n+'">🧠 Revisar cartões do módulo</a></p>';
}
/* Tela de comemoração (fim de aula, fim de revisão, ofensiva) */
function celebrate(o){
 var s=G?G.stats():null,d=document.createElement('div');d.className='cel';
 var conf='';for(var i=0;i<28;i++)conf+='<i style="--l:'+Math.round(Math.random()*100)+'%;--d:'+(Math.random()*0.8).toFixed(2)+'s;--c:'+['#f5b800','#14a38b','#1f9cf0','#ff6b9a','#8e5cf7'][i%5]+'"></i>';
 var h='<div class="cel-conf">'+conf+'</div><div class="cel-in"><div class="cel-m">'+mila(o.mood||'festa',150)+'</div><h2>'+esc(o.title)+'</h2>';
 (o.lines||[]).forEach(function(x){h+='<p>'+esc(x)+'</p>'});
 h+='<div class="cel-chips">'+(o.xp?'<div class="chip xp"><small>XP</small><b>+'+o.xp+'</b></div>':'')+(s?'<div class="chip fire"><small>OFENSIVA</small><b>🔥 '+s.streak+'</b></div><div class="chip goal"><small>META</small><b>'+Math.min(s.today,s.goal)+'/'+s.goal+'</b></div>':'')+'</div>';
 (o.news||[]).forEach(function(a){h+='<div class="cel-ach"><span>'+a.ic+'</span><div><b>'+esc(a.t)+'</b><small>'+esc(a.d)+'</small></div></div>'});
 h+='<button class="btn3d w" id="celok">Continuar</button></div>';
 d.innerHTML=h;document.body.appendChild(d);
 if(A&&A.vibrate)try{A.vibrate(60)}catch(e){}
 d.querySelector('#celok').onclick=function(){d.remove();if(pendingCel){var pc=pendingCel;pendingCel=null;streakScreen(G.stats(),[])}if(o.next){if(location.hash===o.next)route();else location.hash=o.next}else route()};
}
function streakScreen(s,news){
 var d=document.createElement('div');d.className='cel streak';
 var wk=s.week.map(function(x){var n=new Date(x.d+'T12:00').toLocaleDateString('pt-BR',{weekday:'short'}).slice(0,3);return '<div class="wd'+(x.xp?' on':x.frz?' frz':'')+'"><span>'+(x.xp?'🔥':x.frz?'🧊':'')+'</span><small>'+n+'</small></div>'}).join('');
 d.innerHTML='<div class="cel-in"><div class="big-fire">🔥<b>'+s.streak+'</b></div><h2>'+(s.streak>1?s.streak+' dias de ofensiva!':'Ofensiva começou!')+'</h2><p>'+(s.streak>1?'Você estudou '+s.streak+' dias seguidos. Volte amanhã para não perder.':'Estude todo dia para a chama crescer. A cada 7 dias você ganha uma proteção 🧊.')+'</p><div class="week">'+wk+'</div>'+
  (news||[]).map(function(a){return '<div class="cel-ach"><span>'+a.ic+'</span><div><b>'+esc(a.t)+'</b><small>'+esc(a.d)+'</small></div></div>'}).join('')+'<button class="btn3d w amber" id="celok">Continuar</button></div>';
 document.body.appendChild(d);d.querySelector('#celok').onclick=function(){d.remove();if(!/^#\/(aula|provas|revisar\/sessao)/.test(location.hash))route()};
}
var pendingCel=null;
if(G)G.on(function(ev){
 if(ev.motivo==='aula'||ev.motivo==='sessao'){if(ev.streakUp)pendingCel=ev;return} /* essas telas comemoram sozinhas */
 if(ev.streakUp&&(ev.motivo==='cartao'||document.querySelector('.cel'))){pendingCel=ev;return}
 if(ev.streakUp){setTimeout(function(){streakScreen(ev.stats,ev.news)},600);return}
 if(document.querySelector('.cel'))return;
 var x=document.createElement('div');x.className='xpfly';x.textContent='+'+ev.xp+' XP';document.body.appendChild(x);setTimeout(function(){x.remove()},1300);
 if(ev.goalHit)setTimeout(function(){toast('🎯 Meta diária batida! '+ev.stats.today+' XP hoje.')},400);
 (ev.news||[]).forEach(function(a,i){setTimeout(function(){toast(a.ic+' Conquista: '+a.t)},1500+i*1800)});
});
function lessonDone(n){
 var l=byN[n],i=ALL.indexOf(l),nx=ALL[i+1],m=l.mod;
 var modAll=m.lessons.every(function(x){return done[x.n]}),all=nDone()===lessons.length;
 var dm=window.Modulos?Modulos.deAula(l.n):'mm';if(window.Modulos&&dm!==Modulos.ativo())all=false;var ev=G?G.addXP(50,'aula',{modulo:modAll&&(dm==='mm'||dm==='sd'),curso:all&&(dm==='mm'||dm==='sd'),mod:dm}):null;
 var lines=['Aula '+l.n+'. '+l.title];if(modAll)lines.push('Módulo '+MN(m.n)+' concluído! 🎉');
 if(ev&&ev.streakUp)lines.push(ev.stats.streak>1?'Ofensiva subiu para '+ev.stats.streak+' dias!':'Você começou uma ofensiva!');
 if(ev&&ev.goalHit)lines.push('Meta diária batida!');
 celebrate({mood:'festa',title:all?'Curso concluído!':'Aula concluída!',xp:50,lines:lines,news:ev?ev.news:[],next:nx?'#/curso':'#/curso'});
}

function lesson(n){
 var l=byN[n];if(!l)return home();
 activeLesson=n;save(LS.last,n);missao(true);
 header('Aula '+l.n,'Módulo '+MN(l.mod.n)+'. '+l.mod.title,true);nav('curso');
 var i=ALL.indexOf(l),pv=ALL[i-1],nx=ALL[i+1];
 var h='<div class="rd-hero u'+(l.mod.n%6)+'"><small>AULA '+l.n+' · MÓDULO '+MN(l.mod.n)+' · '+mins(l.html)+' MIN</small><h2>'+esc(l.title)+'</h2>'+readTools()+'</div>'+modos(l)+'<div class="prose">'+l.html+'</div>'+
  '<div class="pn">'+(pv?'<a class="btn3d ghost" href="#/aula/'+pv.n+'">‹ Aula '+pv.n+'</a>':'<span style="flex:1"></span>')+(nx?'<a class="btn3d ghost" href="#/aula/'+nx.n+'">Aula '+nx.n+' ›</a>':'')+'</div>'+
  '<div class="actions"><button class="btn" id="prat">🖥️ Praticar'+(l.tx[0]?' ('+l.tx[0]+')':'')+'</button><button class="btn '+(done[n]?'ok':'sec')+'" id="feito">'+(done[n]?'✓ Concluída':'Marcar concluída')+'</button></div>';
 view.innerHTML=h;
 enhance($('.prose'));bindRead();
 if(window.AulaExtra)AulaExtra.render(l,view);
 if($('#va'))$('#va').onclick=function(){playAula(+n)};
 if($('#gu'))$('#gu').onclick=function(){playGuia(l.n)};
 if($('#solo'))$('#solo').onclick=function(){$('#prat').onclick()};
 $('#prat').onclick=function(){if(l.tx[0])openTx(l.tx[0]);else location.hash='#/sim';};
 $('#feito').onclick=function(){
  if(done[n]){delete done[n];save(LS.done,done);lesson(n);return}
  done[n]=Date.now();save(LS.done,done);lesson(n);lessonDone(n);
 };
}
function intro(){header('Como funciona','',true);nav('curso');var mi=window.Modulos&&(C.course.mods||{})[Modulos.ativo()],x=mi||C.course;view.innerHTML='<div class="prose">'+x.intro+'<h2>Mapa do curso</h2>'+x.map+'</div>'}
function extra(id){var x=C.course.extras.filter(function(e){return e.id===id})[0];if(!x)return home();header(x.title,'',true);nav('curso');view.innerHTML='<div class="prose">'+x.html+'</div>'}
/* apostila do módulo ativo (Fundamentos tem a sua; ids com prefixo f) */
function bookOf(id){var bs=C.books||{},has=function(b){return b&&b.chapters&&b.chapters.some(function(c){return String(c.id)===String(id)})};if(id!=null){var ks=Object.keys(bs);for(var i=0;i<ks.length;i++)if(has(bs[ks[i]]))return bs[ks[i]];if(has(C.book))return C.book}var a=window.Modulos?Modulos.ativo():'mm';return bs[a]||C.book}
function temApostila(){var a=window.Modulos?Modulos.ativo():'mm';return a==='mm'||!!(C.books&&C.books[a])}
function book(){
 var B=bookOf(),fund=B!==C.book,M=fund&&window.Modulos?Modulos.get(Modulos.ativo()):null,mn=M?(M.id==='fund'?'Fundamentos SAP':'SAP '+M.nome):'';
 header('Apostila',fund?mn:'Livro-texto do curso',true);nav('curso');
 var lido=load('tmm-lido',{}),cs=B.chapters,nl=cs.filter(function(c){return lido[c.id]}).length;
 var h='<div class="bk-hero"><div>'+mila('foco',80)+'</div><div><small>'+(fund?'APOSTILA DE '+mn.toUpperCase():'APOSTILA DE SAP MM')+'</small><b>'+(fund?(M&&M.id==='fund'?'A base para qualquer módulo':M?M.titulo:''):'O livro-texto do curso')+'</b><span>'+nl+' de '+cs.length+' capítulos lidos</span><div class="lvbar"><i style="width:'+Math.round(nl*100/cs.length)+'%"></i></div></div></div><div class="bk-grid">';
 cs.forEach(function(c,i){h+='<a class="bk u'+(i%6)+(lido[c.id]?' lido':'')+'" href="#/apostila/'+c.id+'"><span class="bk-n">'+(lido[c.id]?'✓':(c.n||'·'))+'</span><b>'+esc(c.title)+'</b><small>'+mins(c.html)+' min de leitura</small></a>'});
 view.innerHTML=h+'</div>';
}
function chapter(id){
 var B=bookOf(id),cs=B.chapters,i=-1;cs.forEach(function(c,k){if(String(c.id)===String(id))i=k});
 if(i<0)return book();var c=cs[i],pv=cs[i-1],nx=cs[i+1],lido=load('tmm-lido',{});
 header(c.n?'Capítulo '+c.n:'Apostila',c.title,true);nav('curso');
 view.innerHTML='<div class="rd-hero u'+(i%6)+'"><small>'+(c.n?'CAPÍTULO '+c.n:'APOSTILA')+' · '+mins(c.html)+' MIN</small><h2>'+esc(c.title)+'</h2>'+readTools()+'</div><div id="toc"></div><div class="prose rd">'+c.html+'</div>'+
  '<button class="btn3d w'+(lido[c.id]?' ghost':'')+'" id="lido">'+(lido[c.id]?'✓ Capítulo lido':'Marcar como lido · +20 XP')+'</button>'+
  '<div class="pn">'+(pv?'<a class="btn3d ghost" href="#/apostila/'+pv.id+'">‹ Anterior</a>':'<span style="flex:1"></span>')+(nx?'<a class="btn3d ghost" href="#/apostila/'+nx.id+'">Próximo ›</a>':'')+'</div>';
 var hs=enhance($('.prose.rd'));$('#toc').outerHTML=toc(hs);bindRead();
 $('#lido').onclick=function(){var L=load('tmm-lido',{});if(L[c.id]){delete L[c.id];save('tmm-lido',L);return chapter(id)}L[c.id]=Date.now();save('tmm-lido',L);if(G)G.addXP(20,'capitulo',{mod:B===C.book?'mm':'fund'});if(nx)location.hash='#/apostila/'+nx.id;else book()};
}
/* aviso ao abrir: proteção usada ou ofensiva perdida (para não ficar "mágico" sem explicação) */
function fmtDia(k){return new Date(k+'T12:00').toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'})}
function streakNote(){
 if(!G||!G.note||document.querySelector('.cel'))return;var n=G.note();if(!n)return;
 var s=G.stats(),d=document.createElement('div');d.className='cel streak note-'+n.t;
 var wk=s.week.map(function(x){var w=new Date(x.d+'T12:00').toLocaleDateString('pt-BR',{weekday:'short'}).slice(0,3);return '<div class="wd'+(x.xp?' on':x.frz?' frz':'')+'"><span>'+(x.xp?'🔥':x.frz?'🧊':'')+'</span><small>'+w+'</small></div>'}).join('');
 var h;
 if(n.t==='frz'){var dias=n.days.map(fmtDia).join(', ');
  h='<div class="big-fire ice">🧊</div><h2>Proteção usada</h2><p>Você não estudou '+(n.days.length>1?'nestes dias: ':'')+esc(dias)+'. '+(n.days.length>1?n.days.length+' proteções seguraram':'Uma proteção segurou')+' sua ofensiva de '+n.n+(n.n===1?' dia':' dias')+'.</p>'+
   '<p>O dia protegido não soma na ofensiva, só evita que ela zere. '+(n.left?'Você ainda tem '+n.left+(n.left===1?' proteção.':' proteções.'):'Agora você está <b>sem proteção</b>: se faltar amanhã, a ofensiva zera.')+'</p>';
 } else {
  h='<div class="big-fire lost">💔</div><h2>Ofensiva perdida</h2><p>Sua ofensiva de '+n.n+(n.n===1?' dia':' dias')+' acabou: foram '+n.miss+(n.miss===1?' dia':' dias')+' sem estudo e você tinha '+n.frz+(n.frz===1?' proteção':' proteções')+'.</p><p>Seu recorde continua '+s.best+'. Estude hoje para começar de novo.</p>';
 }
 d.innerHTML='<div class="cel-in">'+h+'<div class="week">'+wk+'</div><button class="btn3d w amber" id="celok">'+(n.t==='frz'?'Entendi, bora estudar':'Começar de novo')+'</button></div>';
 document.body.appendChild(d);d.querySelector('#celok').onclick=function(){d.remove();route()};
}
function histCard(){
 if(!G||!G.history)return '';var L=G.history().slice(0,10);if(!L.length)return '';
 var T={frz:['🧊','Proteção usada','dia sem estudo coberto'],lost:['💔','Ofensiva perdida','de {n} dias'],gan:['🎁','Ganhou proteção','{n} dias seguidos'],ini:['🔥','Ofensiva começou','']};
 return '<div class="card"><b>Histórico da ofensiva</b><div class="shist">'+L.map(function(e){var t=T[e.t]||['•',e.t,''];
  return '<div><span>'+t[0]+'</span><div><b>'+t[1]+'</b><small>'+esc(fmtDia(e.d))+(t[2]?' · '+t[2].replace('{n}',e.n||'?'):'')+'</small></div></div>'}).join('')+'</div></div>';
}
/* ---------- perfil: nível, ofensiva, conquistas, meta e lembrete ---------- */
function perfil(){
 if(!G)return '';var s=G.stats(),lv=s.level;
 var lvn=window.MilaX?MilaX.lvName(lv.n):'Nível '+lv.n;
 var h='<a class="pf pf-a" href="#/niveis"><div class="pf-m">'+mila(s.doneToday?'festa':'feliz',92)+'</div><div class="pf-t"><small>NÍVEL '+lv.n+' · VER NÍVEIS ›</small><b>'+esc(lvn)+'</b><div class="lvbar"><i style="width:'+lv.pct+'%"></i></div><span>'+s.total+' / '+lv.to+' XP</span></div></a>';
 h+='<div class="pf-g"><div><span>🔥</span><b>'+s.streak+'</b><small>ofensiva</small></div><div><span>🏅</span><b>'+s.best+'</b><small>recorde</small></div><div><span>⚡</span><b>'+s.total+'</b><small>XP total</small></div><div><span>🎓</span><b>'+nDone()+'</b><small>aulas</small></div></div>'+(window.MilaX?'<a class="coinbar" href="#/loja"><span>🪙</span><b>'+MilaX.coins()+'</b><small>moedas</small><em>🛍️ Loja da Mila ›</em></a>':'');
 if(window.Modulos)h+=Modulos.perfilCard();
 var mx=Math.max(s.goal,Math.max.apply(null,s.week.map(function(x){return x.xp})));
 h+='<div class="card"><b>Últimos 7 dias</b><div class="wchart">'+s.week.map(function(x){var n=new Date(x.d+'T12:00').toLocaleDateString('pt-BR',{weekday:'short'}).slice(0,3);return '<div><i style="height:'+Math.round(x.xp*100/mx)+'%" class="'+(x.xp>=s.goal?'hit':'')+'"></i><small>'+(x.frz?'🧊':n)+'</small></div>'}).join('')+'<em style="bottom:calc(18px + (100% - 18px) * '+(s.goal/mx).toFixed(3)+')"></em></div>'+
  '<p class="muted">🧊 '+s.freezes+' '+(s.freezes===1?'proteção':'proteções')+' de ofensiva (máx. 2). Se você passar um dia sem estudar, ela é usada sozinha: a ofensiva não zera, mas o dia não soma. Você ganha uma a cada 7 dias seguidos (ou compra na loja).</p></div>'+histCard();
 h+='<div class="card"><b>Conquistas</b><div class="ach">'+G.ach.filter(function(a){return !a.mod||!window.Modulos||a.mod===Modulos.ativo()}).map(function(a){var on=s.ach[a.id];return '<div class="'+(on?'on':'')+'" title="'+esc(a.d)+'"><span>'+a.ic+'</span><b>'+(a.mod?a.mod.toUpperCase()+' · ':'')+esc(a.t)+'</b><small>'+esc(a.d)+'</small></div>'}).join('')+'</div></div>';
 return h;
}
function reminderCard(){
 if(!A)return '<div class="card"><b>Lembrete diário e widget</b><p class="muted">No app Android, a Mila te lembra de estudar no horário que você escolher, e dá para pôr o widget da ofensiva na tela inicial.</p></div>';
 if(!A.setReminder)return '<div class="card"><b>Lembrete diário e widget</b><p class="muted">Instale a versão nova do app para ter notificações e o widget da ofensiva.</p><button class="btn w" onclick="AndroidApp.open(\'https://github.com/Shirakiinn/treino-mm/raw/main/dist/treino-mm.apk\')">Baixar app novo</button></div>';
 var r={};try{r=JSON.parse(A.reminderInfo())}catch(e){}
 var hh=r.on?String(r.h).padStart(2,'0')+':'+String(r.m).padStart(2,'0'):'20:00';
 return '<div class="card"><b>Lembrete diário</b><p class="muted" style="margin:6px 0">A Mila avisa se você ainda não estudou no dia (e às 21h30 se a ofensiva estiver em risco).</p>'+
  '<div class="rem"><label class="sw"><input type="checkbox" id="remon"'+(r.on?' checked':'')+'><span></span></label><span>'+(r.on?'Ligado':'Desligado')+'</span><input type="time" id="remh" value="'+hh+'"'+(r.on?'':' disabled')+'></div>'+
  (r.on&&r.perm===false?'<p class="muted" style="color:#d32f2f">As notificações do app estão bloqueadas no Android. <a href="#" id="remperm">Permitir</a></p>':'')+
  '<button class="btn sec w" id="remtest" style="margin-top:8px">Testar notificação agora</button>'+
  '<p class="muted"><b>Widget:</b> segure o dedo num espaço vazio da tela inicial › Widgets › Treino (procure pela Mila). Ele mostra a ofensiva, a meta de hoje e os cartões para revisar.</p></div>';
}
function bindPerfil(){
 var g=$('#goal');if(g)g.onclick=function(e){var b=e.target.closest('button');if(!b)return;G.setGoal(+b.dataset.g);route()};
 var on=$('#remon'),hh=$('#remh');
 var apply=function(){var p=(hh.value||'20:00').split(':');A.setReminder(on.checked,+p[0],+p[1]);route()};
 if(on)on.onchange=function(){if(on.checked&&A.askNotif)A.askNotif();apply()};
 if(hh)hh.onchange=apply;
 var t=$('#remtest');if(t)t.onclick=function(){A.testNotif();toast('Notificação enviada. Se não apareceu, confira a permissão do app.')};
 var pp=$('#remperm');if(pp)pp.onclick=function(e){e.preventDefault();A.askNotif()};
}

function more(){
 header('Perfil','');nav('mais');
 $('#stats').innerHTML='<a href="#/config" class="gear" aria-label="Configurações">⚙️</a>';
 var ec=window.Extras?Extras.errosCount():0;
 view.innerHTML=(window.ContaUI?ContaUI.perfilRow():'')+perfil()+(window.Plus?Plus.heat():'')+'<h3 class="mod">Ferramentas de estudo</h3><div class="tiles">'+[
  ['#/loja','🛍️','Loja da Mila','Roupinhas e upgrades','t3'],
  ['#/niveis','🪜','Níveis','Do estágio à lenda','t4'],
  ['#/campos','🧩','Qual é este campo?','Campos nas telas do SAP','t1'],
  ['#/tabelas','🗺️','Mapa das tabelas',(window.Modulos&&Modulos.ativo()==='sd')?'VBAK, LIKP, VBRK…':'EKKO, EKBE, MATDOC…','t2'],
  ['#/pratica','⏱️','Prova prática','Tarefas com cronômetro','t3'],
  ['#/consulta','🔍','Consulta rápida','Transações e erros','t4'],
  ['#/erros','📕','Caderno de erros',ec?ec+' para revisar':'O que você errou','t5'],
  ['#/raiox','📊','Raio-X da prova','Preparo por área','t6'],
  ['#/revisar/en','💬','Inglês de ticket','Termos dos chamados','t1'],
  (window.Modulos&&Modulos.ativo()==='sd')?['#/mapa','🛒','Ciclo de vendas','Da cotação ao recebimento','t2']:['#/mapa','📦','Ciclo de compras','Do pedido ao pagamento','t2']
 ].filter(function(t){return !window.Modulos||Modulos.ativo()==='mm'||/^#\/(loja|niveis|consulta|erros|revisar\/en)$/.test(t[0])||(Modulos.temProva()&&/^#\/(pratica|raiox)$/.test(t[0]))||(Modulos.ativo()==='sd'&&/^#\/(campos|tabelas|mapa)$/.test(t[0]))}).map(function(t){return '<a class="tile '+t[4]+'" href="'+t[0]+'"><span class="tile-i">'+t[1]+'</span><b>'+t[2]+'</b><small>'+t[3]+'</small></a>'}).join('')+'</div><h3 class="mod">Ajustes</h3><div class="list menu"><a class="li" href="#/config"><span class="n c-g">⚙️</span><span class="t"><b>Configurações</b><small>Aparência, lembrete, simulador, sincronização e atualizações</small></span><span class="ch">›</span></a></div>';
}
/* ---------- configurações (organizadas por seção) ---------- */
var CFG=[
 ['aparencia','🎨','Aparência','Tema, cores, animações e vibração'],
 ['estudo','🎯','Meta e lembrete','Meta diária de XP, notificação e widget'],
 ['simulador','🖥️','Simulador','Layout, tema da janela e rotação'],
 ['sync','👤','Conta e sincronização','Login e progresso salvo na nuvem'],
 ['app','⬇️','Atualizações','Versão instalada e procurar atualização'],
 ['dados','🗂️','Progresso','Zerar ou restaurar dados'],
 ['sobre','ℹ️','Sobre','Créditos e referências oficiais']
];
function seg(id,opts,cur){return '<div class="seg" id="'+id+'">'+opts.map(function(o){return '<button data-v="'+o[0]+'"'+(String(cur)===String(o[0])?' class="on"':'')+'>'+o[1]+'</button>'}).join('')+'</div>'}
function onSeg(id,fn){var e=$('#'+id);if(e)e.onclick=function(ev){var b=ev.target.closest('button');if(b)fn(b.dataset.v)}}
function config(sub){
 var it=CFG.filter(function(c){return c[0]===sub})[0];
 if(!it){
  header('Configurações','',true);nav('mais');
  var h='<div class="list menu">';CFG.forEach(function(c){h+='<a class="li" href="#/config/'+c[0]+'"><span class="n c-'+c[0]+'">'+c[1]+'</span><span class="t"><b>'+c[2]+'</b><small>'+c[3]+'</small></span><span class="ch">›</span></a>'});
  view.innerHTML=h+'</div>';return;
 }
 header(it[2],'',true);nav('mais');
 var info=A?JSON.parse(A.info()):null,h='';
 if(sub==='aparencia'){
  h='<div class="card"><b>Tema</b>'+seg('ctema',[['auto','📱 Auto'],['light','☀️ Claro'],['dark','🌙 Escuro'],['amoled','⚫ AMOLED']],localStorage.getItem('tmm-theme')||'auto')+'</div>'+
   '<div class="card"><b>Cor do app</b><div class="cores" id="ccor">'+[['mila','Colorido',['#14a38b','#1f9cf0','#8e5cf7','#ff8a00']],['oceano','Oceano',['#1f78de','#16b3c9','#5ea9ff']],['uva','Uva',['#7a4bd9','#c25bd6','#ab8dff']],['laranja','Pôr do sol',['#ee7410','#f2b705','#e84a7f']],['menta','Menta',['#16a06b','#7fcf3a','#13a6a6']],['rimini','Rimini',['#1d1d1b','#ffe000','#ffffff']]].map(function(c){var cur=localStorage.getItem('tmm-cor')||'mila';var g=c[2].length>3?'conic-gradient('+c[2].map(function(x,i){return x+' '+(i*25)+'% '+((i+1)*25)+'%'}).join(',')+')':'linear-gradient(135deg,'+c[2][0]+' 0 50%,'+c[2][1]+' 50% 80%,'+c[2][2]+' 80%)';return '<button data-v="'+c[0]+'"'+(cur===c[0]?' class="on"':'')+'><i style="background:'+g+'"></i>'+c[1]+'</button>'}).join('')+'</div></div>'+
   '<div class="card"><b>Animações</b>'+seg('canim',[['on','✨ Ligadas'],['off','Reduzidas']],localStorage.getItem('tmm-anim')||'on')+'</div>'+
   '<div class="card"><b>Vibração ao tocar</b>'+seg('chap',[['on','📳 Ligada'],['off','Desligada']],localStorage.getItem('tmm-hap')||'on')+'</div>';
 }else if(sub==='estudo'){
  var s=G?G.stats():{goal:50};
  h='<div class="card"><b>Meta diária</b><div class="seg" id="goal" style="margin-top:8px">'+[[20,'Leve'],[50,'Regular'],[100,'Puxada'],[150,'Intensa']].map(function(g){return '<button data-g="'+g[0]+'"'+(s.goal===g[0]?' class="on"':'')+'>'+g[1]+'<br><small>'+g[0]+' XP</small></button>'}).join('')+'</div>'+
   '</div>'+reminderCard();
 }else if(sub==='simulador'){
  var th=[['q','Quartz'],['b','Belize'],['c','Clássico azul']];
  h='<div class="card"><b>Layout</b>'+seg('smode',[['mob','📱 Modo celular'],['classic','🖥 SAP clássico']],simMode())+
   '</div>'+
   '<div class="card"><b>Sistema</b>'+seg('srel',[['s4','S/4HANA'],['ecc','ECC 6.0']],localStorage.getItem('simgui-rel')||'s4')+
   '</div>'+
   '<div class="card"><b>Tema da janela</b>'+seg('thm',th,sets.theme)+'</div>'+
   '<div class="card"><b>No modo clássico, ao abrir</b>'+seg('rot',[['1','Girar para horizontal'],['0','Seguir o celular']],sets.rot?'1':'0')+
   '</div>';
 }else if(sub==='sync'&&window.ContaUI){location.replace('#/conta');return}
 else if(sub==='sync'){h=syncCard()||'<p class="muted">Sincronização indisponível.</p>'}
 else if(sub==='app'){
  h='<div class="card"><div class="kv"><span>Conteúdo</span><b>versão '+verLabel(C.version)+(C.notes?' · '+esc(C.notes):'')+'</b></div><div class="kv"><span>Publicado em</span><b>'+C.built.split('-').reverse().join('/')+'</b></div>'+
   (info?'<div class="kv"><span>App instalado</span><b>'+esc(info.name||('casca '+info.shell))+'</b></div>':'')+
   ''+
   (A?'<button class="btn3d w" id="upd">Procurar atualização agora</button>':'<p class="muted">Abra pelo app Android para atualizar sozinho.</p>')+'</div>'+
   (A?'<div class="card"><b>Algo parece desatualizado?</b><p class="muted">Volta para o conteúdo que veio dentro do app instalado e procura de novo.</p><button class="btn3d ghost w" id="rst">Recarregar conteúdo do app</button></div>':'');
 }else if(sub==='dados'){
  h='<div class="card"><b>Progresso do curso</b><p class="muted">'+nDone()+' de '+lessons.length+' aulas concluídas. XP, ofensiva e revisão não são apagados.</p><button class="btn3d red w" id="zera">Zerar aulas concluídas</button></div>';
 }else if(sub==='sobre'){
  h='<div class="card about"><div>'+mila('oi',110)+'</div><p><b>Treino SAP</b> · material de estudo pessoal. A Mila é a mascote, inspirada numa engenheira de MM de verdade (Lu Vieira).</p><p class="muted">Referências: <a href="https://learning.sap.com" target="_blank">SAP Learning</a> e <a href="https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE" target="_blank">SAP Help Portal</a>.</p></div>';
 }
 view.innerHTML=h;
 bindSync();bindPerfil();
 onSeg('ctema',function(v){localStorage.setItem('tmm-theme',v);applyTheme();route()});
 onSeg('ccor',function(v){localStorage.setItem('tmm-cor',v);applyTheme();route()});
 onSeg('chap',function(v){localStorage.setItem('tmm-hap',v);route()});
 onSeg('canim',function(v){localStorage.setItem('tmm-anim',v);applyTheme();route()});
 onSeg('thm',function(v){sets.theme=v;save(LS.set,sets);simPost({cmd:'theme',t:v});route()});
 onSeg('smode',function(v){localStorage.setItem('tmm-sim-mode',v);simPost({cmd:'mode',mode:v});route()});
 onSeg('srel',function(v){localStorage.setItem('simgui-rel',v);simPost({cmd:'rel',v:v});route()});
 onSeg('rot',function(v){sets.rot=v==='1';save(LS.set,sets);route()});
 var u=$('#upd');if(u)u.onclick=function(){toast('Procurando…');buscaAtualizacao(true)};
 var z=$('#zera');if(z)z.onclick=function(){toast('Apagar as aulas concluídas?','Apagar',function(){done={};save(LS.done,done);route()},6000)};
 var r=$('#rst');if(r)r.onclick=function(){toast('Recarregar o conteúdo do app e procurar de novo?','Recarregar',function(){A.resetContent()},6000)};
}
/* tema e animações */
function applyTheme(){
 var t=localStorage.getItem('tmm-theme')||'auto',dark=t==='dark'||t==='amoled'||(t==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches),am=t==='amoled',cor=localStorage.getItem('tmm-cor')||'mila';
 document.documentElement.classList.toggle('dark',dark);document.documentElement.classList.toggle('amoled',am);
 if(cor==='mila')delete document.documentElement.dataset.cor;else document.documentElement.dataset.cor=cor;
 var an=localStorage.getItem('tmm-anim');document.documentElement.classList.toggle('noanim',an==='off'||(!an&&matchMedia('(prefers-reduced-motion: reduce)').matches));
 var top=am?'#000000':dark?'#121a21':'#ffffff',bot=am?'#000000':dark?'#1b252e':'#ffffff';
 var mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=top;
 if(A&&A.setBars)try{A.setBars(top,!dark)}catch(e){}
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);
applyTheme();
/* entrada animada: cada bloco da tela aparece em sequência */
function anim(){
 if(document.documentElement.classList.contains('noanim'))return;
 var vt=document.documentElement.dataset.vt;if(vt==='fwd'||vt==='back'){view.classList.remove('enter');return}
 view.classList.remove('enter');void view.offsetWidth;view.classList.add('enter');
 var k=0;view.querySelectorAll(':scope > *, .path > .nd-w, .list.menu > .li, .ach > div, .pf-g > div, .fl-mods > a').forEach(function(e){if(k<40)e.style.setProperty('--i',k++)});
}

/* ---------- sincronização ---------- */
var S=window.Sync;
function hhmm(t){var d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+(new Date().toDateString()===d.toDateString()?'':' de '+d.toLocaleDateString('pt-BR'))}
function syncCard(){
 if(!S)return '';
 if(S.connected()){var l=S.last();
  return '<div class="card"><b>Sincronização entre aparelhos</b><p class="muted">Ligada. Progresso das aulas e dados do simulador vão para um gist secreto no seu GitHub e voltam nos outros aparelhos.</p>'+
   '<div class="kv"><span>Última sincronização</span><b id="slast">'+(l?hhmm(l.at):'ainda não')+'</b></div>'+
   '<button class="btn w" id="snow" style="margin-top:8px">Sincronizar agora</button><button class="btn sec w" id="soff" style="margin-top:8px">Desligar neste aparelho</button></div>';
 }
 return '<div class="card"><b>Sincronizar celular e computador</b><p class="muted">Seu progresso e o que você fez no simulador ficam num gist secreto do seu GitHub. Faça isto uma vez em cada aparelho, começando pelo que tem mais progresso:</p>'+
  '<ol class="muted" style="padding-left:20px;margin:6px 0 10px"><li>Toque em "Criar token" e entre no GitHub. Em Expiration escolha "No expiration", deixe só a caixa <b>gist</b> marcada e toque em "Generate token".</li><li>Copie o token (começa com ghp_) e cole abaixo. No outro aparelho pode usar o mesmo token.</li></ol>'+
  '<a class="btn sec w" href="https://github.com/settings/tokens/new?scopes=gist&description=Treino%20MM%20sync" target="_blank">Criar token no GitHub</a>'+
  '<input id="stok" placeholder="Cole o token aqui" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:100%;margin:10px 0 8px;padding:12px;border:1px solid var(--line);border-radius:10px;font:15px ui-monospace,monospace;background:var(--card);color:var(--ink)">'+
  '<button class="btn w" id="scon">Conectar</button></div>';
}
function bindSync(){
 var c=$('#scon');if(c)c.onclick=function(){var t=$('#stok').value.trim();if(!t)return toast('Cole o token primeiro.');c.disabled=true;c.textContent='Conectando…';
  S.connect(t).then(function(u){toast('Conectado como '+u+'. Sincronizado.');route()}).catch(function(e){c.disabled=false;c.textContent='Conectar';toast(e.message==='token'?'Token recusado pelo GitHub. Confira se copiou inteiro e se marcou "gist".':'Não consegui falar com o GitHub agora. Confira a internet e tente de novo.',null,null,6000)})};
 var n=$('#snow');if(n)n.onclick=function(){n.textContent='Sincronizando…';S.now().then(function(r){n.textContent='Sincronizar agora';if(r)toast('Sincronizado.');})};
 var o=$('#soff');if(o)o.onclick=function(){toast('Desligar a sincronização neste aparelho? Os dados daqui ficam.','Desligar',function(){S.disconnect();route()},6000)};
}
if(S)S.on(function(ev,x){
 if(ev==='error'&&x==='auth'&&window.Conta&&Conta.signedIn())toast('Não consegui salvar na sua conta. Entre de novo.','Abrir',function(){location.hash='#/conta'},0);
 if(ev==='error'&&x==='token')toast('O token do GitHub não vale mais. Conecte de novo em Mais.','Abrir',function(){location.hash='#/mais'},0);
 if(ev!=='done')return;
 var el=$('#slast');if(el)el.textContent=hhmm(x.at);
 if(!x.applied.length)return;
 done=load(LS.done,{});activeLesson=load(LS.last,null);
 if(G&&x.applied.indexOf('tmm-gami')>=0)G.reload();
 var simCh=x.applied.some(function(k){return /^simgui-/.test(k)});
 if(x.applied.some(function(a){return /^tmm-(?:[a-z]+-)?quiz$/.test(a)})&&/^#\/provas\/prova/.test(location.hash))return;
 if(simCh&&frame){
  var reloadSim=function(){simReady=false;frame.contentWindow.location.reload()};
  if(!$('#simv').hidden)toast('Chegaram dados do simulador do outro aparelho.','Atualizar',reloadSim,0);else reloadSim();
 }
 if($('#simv').hidden&&!/^#\/(mais|config)/.test(location.hash))route();
});

/* ---------- rotas ---------- */
function route(){
 var h=location.hash.replace(/^#\/?/,'').split('/');
 var insim=h[0]==='sim';showSim(insim);if(insim)return;
 var nd=$('#navdue');if(nd&&window.Flash){var dc=Flash.dueCount();nd.hidden=!dc;nd.textContent=dc>99?'99+':dc}
 /* voltar para a Trilha estando nela (ex.: missão "Ganhe XP" no carrossel do Hoje) não joga a página para o topo */
 var rk=h[0]||'curso';if(!(rk==='curso'&&route.last==='curso'))window.scrollTo(0,0);route.last=rk;
 if(h[0]!=='provas'&&window.Provas)Provas.stop();
 var o=document.querySelector('.ndp');if(o)o.remove();
 var rb=$('#rdbar');if(rb)rb.hidden=true;
 var sr=$('#srch');if(sr)sr.hidden=h[0]==='consulta';
 if(h[0]==='aula')lesson(h[1]);
 else if(h[0]==='provas'&&window.Provas)Provas.route(h,{view:view,header:header,nav:nav,esc:esc,toast:toast});
 else if(h[0]==='apostila')h[1]?chapter(h[1]):book();
 else if(h[0]==='mais')more();
 else if(h[0]==='config')config(h[1]);
 else if(h[0]==='revisar'&&window.Flash&&Flash.route)Flash.route(h,{view:view,header:header,nav:nav,esc:esc,toast:toast,celebrate:celebrate});
 else if(/^(tabelas|missoes|pratica|exame|qdia|lendario|campos)$/.test(h[0])&&window.Plus)Plus.route(h,{view:view,header:header,nav:nav,esc:esc,toast:toast});
 else if(/^(consulta|erros|raiox)$/.test(h[0])&&window.Extras)Extras.route(h,{view:view,header:header,nav:nav,esc:esc,toast:toast});
 else if(/^(niveis|loja)$/.test(h[0])&&window.MilaX)MilaX.route(h,{view:view,header:header,nav:nav,esc:esc,toast:toast});
 else if(/^(social|u)$/.test(h[0])&&window.Social)Social.route(h,{view:view,header:header,nav:nav,esc:esc,toast:toast});
 else if(/^(conta|entrar-app)$/.test(h[0])&&window.ContaUI)ContaUI.route(h,{view:view,header:header,nav:nav,esc:esc,toast:toast,legacy:{html:syncCard,bind:bindSync}});
 else if(h[0]==='modulos'&&window.Modulos)Modulos.route(h,{view:view,header:header,nav:nav,esc:esc,toast:toast});
 else if(h[0]==='modulo')modGuide(h[1]);
 else if(h[0]==='intro')intro();
 else if(h[0]==='extra')extra(h[1]);
 else if(h[0]==='mapa'&&window.AulaExtra)AulaExtra.mapa(view,{header:header,nav:nav});
 else home();
 anim();
 if(window.MilaX)MilaX.after(h[0]||'curso',h[1]);
 if(window.UX)UX.after(h[0]);
}
/* transição entre telas: aba = troca suave, entrar = desliza da direita, voltar = da esquerda */
var hist=[location.hash||'#/curso'],TABS=/^#\/?(curso|revisar|provas|mais)?$/;
function vtDir(hs){
 if(hist.length>1&&hist[hist.length-2]===hs){hist.pop();return 'back'}
 var tab=TABS.test(hs);if(tab)hist=[hs];else hist.push(hs);if(hist.length>40)hist.shift();
 return tab?'tab':'fwd';
}
window.addEventListener('hashchange',function(){
 var hs=location.hash||'#/curso',dir=vtDir(hs),de=document.documentElement;
 var sim=/^#\/sim/.test(hs)||!$('#simv').hidden;
 if(!document.startViewTransition||sim||de.classList.contains('noanim')||document.querySelector('.cel')){route();return}
 de.dataset.vt=dir;
 try{var t=document.startViewTransition(function(){route()});if(t.ready)t.ready.catch(function(){});t.finished.then(function(){delete de.dataset.vt},function(){delete de.dataset.vt})}catch(e){delete de.dataset.vt;route()}
});
/* "+N XP" subindo na tela a cada ganho (como no Duolingo) */
window.addEventListener('tmm-xp',function(e){
 var d=e.detail||{},n=d.xp||0;if(n<1||document.documentElement.classList.contains('noanim')||document.querySelector('.cel'))return;
 var o=document.querySelector('.xpf');if(o)o.remove();
 var x=document.createElement('div');x.className='xpf';x.textContent='⚡ +'+n+' XP';document.body.appendChild(x);
 setTimeout(function(){x.remove()},1500);
});
/* deixa o simulador pronto em segundo plano, para abrir na hora */
setTimeout(function(){(window.requestIdleCallback||function(f){setTimeout(f,0)})(function(){if(!frame)ensureSim()},{timeout:4000})},2500);
window.__onResume=function(){if(G)G.reload();if(window.__buscaAtt)__buscaAtt(false);if(document.querySelector('.cel'))return;setTimeout(streakNote,400);if(/^(#\/?(curso)?)?$/.test(location.hash)||location.hash==='#/revisar')route()};
window.__toast=toast;

if(window.ContaUI&&ContaUI.welcome())location.replace('#/conta/bemvindo');
if(A&&A.takeLogin)try{var plg=A.takeLogin();if(plg)setTimeout(function(){window.onAppLogin(plg)},300)}catch(e){}
route();
setTimeout(streakNote,900);

/* ---------- ganchos do app Android ---------- */
window.appBack=function(){
 if(!$('#toast').hidden){$('#toast').hidden=true;return true}
 if(!$('#sheet').hidden){$('#sheet').hidden=true;return true}
 if(!$('#simv').hidden&&frame&&frame.contentWindow.appBack&&frame.contentWindow.appBack())return true;
 return false;
};
/* Procura de atualização. O raw.githubusercontent guarda o version.json por até 5 min (ignora ?t=),
   então o app às vezes dizia "em dia" logo depois de uma publicação. Aqui pegamos o commit atual da main
   pela API do GitHub e apontamos o app para os arquivos daquele commit, que nunca estão velhos.
   Se a API falhar, volta para o endereço padrão. Automática ao abrir e ao voltar para o app (no máx. a cada 2 min). */
var updLast=0;
function buscaAtualizacao(manual){
 if(!A||!A.checkUpdate)return;
 if(!manual&&Date.now()-updLast<120000)return;updLast=Date.now();
 var cur=(window.CONTEUDO&&CONTEUDO.version)||0;
 fetch('https://api.github.com/repos/Shirakiinn/treino-mm/commits/main',{cache:'no-store',headers:{Accept:'application/vnd.github.sha'}})
  .then(function(r){if(!r.ok)throw 0;return r.text()})
  .then(function(sha){sha=String(sha).trim();if(!/^[0-9a-f]{40}$/.test(sha))throw 0;
   var base='https://raw.githubusercontent.com/Shirakiinn/treino-mm/'+sha+'/dist/';
   try{A.setUpdateBase&&A.setUpdateBase(base)}catch(e){}
   return fetch(base+'version.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(v){
    if(manual||(v.version||0)>cur)A.checkUpdate()})})
  .catch(function(){try{A.setUpdateBase&&A.setUpdateBase('')}catch(e){}if(manual)A.checkUpdate()});
}
window.__buscaAtt=buscaAtualizacao;setTimeout(function(){buscaAtualizacao(false)},4000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)buscaAtualizacao(false)});
window.onAppUpdate=function(v,notes){toast('Versão '+verLabel(v)+(notes?' · '+esc(notes):'')+' baixada.','Recarregar',function(){A&&A.reload()},0)};
window.onShellUpdate=function(url){toast('Há uma versão nova do app para instalar.','Baixar',function(){A&&A.open(url)},0)};
window.onUpdateStatus=function(s,x){
 if(s==='em-dia')toast('Você já tem a versão mais nova ('+verLabel(x)+').');
 else if(s==='baixando')toast('Baixando a versão '+verLabel(x)+'…');
 else if(s==='erro')toast('Sem conexão com o servidor de atualização agora. O app continua funcionando offline.');
};
})();
