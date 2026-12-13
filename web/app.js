/* Treino MM: curso + apostila + simulador num app só. Funciona no app Android e no navegador. */
(function(){
'use strict';
var C = window.CONTEUDO, A = window.AndroidApp || null;
var $ = function(s){return document.querySelector(s)};
var view=$('#view'), ttl=$('#ttl'), sub=$('#sub'), bk=$('#bk');
var LS={done:'tmm-done',last:'tmm-last',set:'tmm-set'};
var lessons=[]; C.course.modules.forEach(function(m){m.lessons.forEach(function(l){l.mod=m;lessons.push(l)})});
var byN={}; lessons.forEach(function(l){byN[l.n]=l});
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function save(k,v){localStorage.setItem(k,JSON.stringify(v))}
var done=load(LS.done,{}), sets=load(LS.set,{rot:true,theme:'q'});
var activeLesson=load(LS.last,null);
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
 if(e.data&&e.data.app){var k=e.data.app;if(k==='mode'){simOrient();return}if(k==='X')$('#simback').onclick();else if(k==='P')$('#simsteps').onclick();else if(k==='R')$('#simrot').onclick();return}
 if(e.data&&e.data.sim==='ready'){simReady=true;simPost({cmd:'theme',t:sets.theme});simPost({cmd:'caps',tts:!!(A&&A.speak)});var q=queue;queue=[];q.forEach(simPost);var l=activeLesson&&byN[activeLesson];simPost({cmd:'appbar',steps:l?'Passos · Aula '+l.n:null})}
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
  var l=activeLesson&&byN[activeLesson];
  simPost({cmd:'appbar',steps:l?'Passos · Aula '+l.n:null});
  setTimeout(function(){simPost({cmd:'layout'})},250);
 }else{orient('auto');$('#sheet').hidden=true}
}
$('#simback').onclick=function(){if(history.length>1)history.back();else location.hash='#/curso'};
$('#simrot').onclick=function(){sets.rot=!sets.rot;save(LS.set,sets);orient(sets.rot?'landscape':'auto');toast(sets.rot?'Tela na horizontal':'Rotação livre (segue o celular)')};
$('#simsteps').onclick=function(){
 var l=byN[activeLesson];if(!l)return;
 $('#sheett').textContent='Aula '+l.n+'. '+l.title;
 $('#sheetb').innerHTML=l.steps+'<p><a class="btn sec w" href="#/aula/'+l.n+'">Abrir a aula inteira</a></p>';
 $('#sheet').hidden=false;
};
$('#sheetx').onclick=function(){$('#sheet').hidden=true};

/* ---------- telas ---------- */
function header(t,s,back){ttl.textContent=t;sub.textContent=s||'';bk.hidden=!back;}
bk.onclick=function(){history.back()};
function nav(v){document.querySelectorAll('#nav a').forEach(function(a){a.classList.toggle('on',a.dataset.v===v)})}
function nDone(){return lessons.filter(function(l){return done[l.n]}).length}
function next(){for(var i=0;i<lessons.length;i++)if(!done[lessons[i].n])return lessons[i];return null}

function home(){
 header('Treino MM','v'+C.version);nav('curso');
 var nd=nDone(),pct=Math.round(nd*100/lessons.length),nx=next();
 var h='<div class="card hero"><h2>Curso de SAP MM + suporte</h2><p>'+lessons.length+' aulas em '+C.course.modules.length+' módulos, com prática no simulador.</p>'+
  '<div class="prog"><i style="width:'+pct+'%"></i></div><p>'+nd+' de '+lessons.length+' aulas concluídas</p>'+
  (nx?'<a class="btn" href="#/aula/'+nx.n+'">'+(nd?'Continuar':'Começar')+': Aula '+nx.n+'</a>':'<b>Curso concluído. Parabéns!</b>')+'</div>';
 C.course.modules.forEach(function(m){
  h+='<h3 class="mod">Módulo '+m.n+'. '+esc(m.title)+'</h3><div class="list">';
  m.lessons.forEach(function(l){
   h+='<a class="li'+(done[l.n]?' done':'')+'" href="#/aula/'+l.n+'"><span class="n">'+(done[l.n]?'✓':l.n)+'</span><span class="t"><b>'+esc(l.title)+(VIDEOS.indexOf(l.n)>=0?' <span class="vtag">▶ vídeo</span>':'')+'</b><small>'+esc(l.tx.slice(0,5).join(' · ')||l.goal)+'</small></span><span class="ch">›</span></a>';
  });
  h+='</div>';
 });
 h+='<h3 class="mod">Sobre o curso</h3><div class="list"><a class="li" href="#/mapa"><span class="n">🗺️</span><span class="t"><b>Mapa do ciclo de compras</b><small>Etapas ligadas a aulas, transações e tabelas</small></span><span class="ch">›</span></a><a class="li" href="#/intro"><span class="n">i</span><span class="t"><b>Como o curso funciona</b><small>As quatro partes de cada aula e o mapa</small></span><span class="ch">›</span></a>';
 C.course.extras.forEach(function(x){h+='<a class="li" href="#/extra/'+x.id+'"><span class="n">+</span><span class="t"><b>'+esc(x.title)+'</b></span><span class="ch">›</span></a>'});
 h+='</div>';
 view.innerHTML=h;
}
function lesson(n){
 var l=byN[n];if(!l)return home();
 activeLesson=n;save(LS.last,n);
 header('Aula '+l.n,'Módulo '+l.mod.n+'. '+l.mod.title,true);nav('curso');
 var i=lessons.indexOf(l),pv=lessons[i-1],nx=lessons[i+1];
 var h='<h2 style="margin:4px 0 6px;font-size:22px">'+esc(l.title)+'</h2>'+(VIDEOS.indexOf(+n)>=0?'<button class="btn w vabtn" id="va">▶ Assistir a videoaula</button>':'')+'<div class="prose">'+l.html+'</div>'+
  '<div class="pn">'+(pv?'<a class="btn sec" href="#/aula/'+pv.n+'">‹ Aula '+pv.n+'</a>':'<span style="flex:1"></span>')+(nx?'<a class="btn sec" href="#/aula/'+nx.n+'">Aula '+nx.n+' ›</a>':'')+'</div>'+
  '<div class="actions"><button class="btn" id="prat">🖥️ Praticar'+(l.tx[0]?' ('+l.tx[0]+')':'')+'</button><button class="btn '+(done[n]?'ok':'sec')+'" id="feito">'+(done[n]?'✓ Concluída':'Marcar concluída')+'</button></div>';
 view.innerHTML=h;
 if(window.AulaExtra)AulaExtra.render(l,view);
 if($('#va'))$('#va').onclick=function(){playAula(+n)};
 $('#prat').onclick=function(){if(l.tx[0])openTx(l.tx[0]);else location.hash='#/sim';};
 $('#feito').onclick=function(){
  if(done[n])delete done[n];else done[n]=Date.now();save(LS.done,done);
  if(done[n]&&nx){toast('Aula '+n+' concluída','Ir para a aula '+nx.n,function(){location.hash='#/aula/'+nx.n})}
  lesson(n);
 };
}
function intro(){header('Como funciona','',true);nav('curso');view.innerHTML='<div class="prose">'+C.course.intro+'<h2>Mapa do curso</h2>'+C.course.map+'</div>'}
function extra(id){var x=C.course.extras.filter(function(e){return e.id===id})[0];if(!x)return home();header(x.title,'',true);nav('curso');view.innerHTML='<div class="prose">'+x.html+'</div>'}
function book(){
 header('Apostila','Livro-texto do curso');nav('apostila');
 var h='<div class="list">';
 C.book.chapters.forEach(function(c){h+='<a class="li" href="#/apostila/'+c.id+'"><span class="n">'+(c.n||'·')+'</span><span class="t"><b>'+esc(c.title)+'</b></span><span class="ch">›</span></a>'});
 view.innerHTML=h+'</div>';
}
function chapter(id){
 var cs=C.book.chapters,i=-1;cs.forEach(function(c,k){if(String(c.id)===String(id))i=k});
 if(i<0)return book();var c=cs[i],pv=cs[i-1],nx=cs[i+1];
 header(c.n?'Capítulo '+c.n:'Apostila',c.title,true);nav('apostila');
 view.innerHTML='<h2 style="margin:4px 0 6px;font-size:22px">'+esc(c.title)+'</h2><div class="prose">'+c.html+'</div><div class="pn">'+(pv?'<a class="btn sec" href="#/apostila/'+pv.id+'">‹ Anterior</a>':'<span style="flex:1"></span>')+(nx?'<a class="btn sec" href="#/apostila/'+nx.id+'">Próximo ›</a>':'')+'</div>';
}
function more(){
 header('Mais','');nav('mais');
 var info=A?JSON.parse(A.info()):null;
 var th=[['q','Quartz'],['b','Belize'],['c','Clássico azul']];
 view.innerHTML='<div class="card"><b>Atualizações</b><div style="margin-top:8px">'+
  '<div class="kv"><span>Conteúdo</span><b>versão '+C.version+' ('+C.built.split('-').reverse().join('/')+')</b></div>'+
  (info?'<div class="kv"><span>App</span><b>versão '+info.shell+'</b></div>':'')+
  '</div><p class="muted">O app procura conteúdo novo sempre que abre, baixa sozinho e guarda para usar sem internet.</p>'+
  (A?'<button class="btn w" id="upd">Procurar atualização agora</button>':'<p class="muted">Abra pelo app Android para atualizar sozinho.</p>')+'</div>'+
  '<div class="card"><b>Simulador</b><p class="muted" style="margin:6px 0">Layout</p><div class="seg" id="smode"><button data-m="mob"'+(simMode()==='mob'?' class="on"':'')+'>📱 Modo celular</button><button data-m="classic"'+(simMode()==='classic'?' class="on"':'')+'>🖥 SAP clássico</button></div>'+
  '<p class="muted" style="margin:6px 0 12px">Mesmas transações, campos e mensagens. O modo celular empilha os campos e mostra tabelas como cartões; o clássico mostra a janela igual ao SAP GUI.</p><p class="muted" style="margin:6px 0">Tema da janela</p><div class="seg" id="thm">'+th.map(function(t){return '<button data-t="'+t[0]+'"'+(sets.theme===t[0]?' class="on"':'')+'>'+t[1]+'</button>'}).join('')+'</div>'+
  '<p class="muted" style="margin:12px 0 6px">No modo clássico, ao abrir o simulador</p><div class="seg" id="rot"><button data-r="1"'+(sets.rot?' class="on"':'')+'>Girar para horizontal</button><button data-r="0"'+(!sets.rot?' class="on"':'')+'>Seguir o celular</button></div>'+
  '<p class="muted">No simulador, a barra de baixo tem Enter, F1, F3, F4, F8, F12, Gravar, Roteiro, troca de modo e tamanho do texto (A− / A+).</p></div>'+
  syncCard()+
  '<div class="card"><b>Progresso</b><p class="muted">'+nDone()+' de '+lessons.length+' aulas concluídas.</p><button class="btn sec w" id="zera">Zerar progresso do curso</button></div>'+
  '<div class="card"><b>Sobre</b><p class="muted">Material de estudo pessoal. O simulador é uma simulação não oficial, sem vínculo com a SAP SE; empresa, materiais, fornecedores e valores são fictícios. Referências oficiais: <a href="https://learning.sap.com" target="_blank">SAP Learning</a> e <a href="https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE" target="_blank">SAP Help Portal</a>.</p>'+
  (A?'<button class="btn sec w" id="rst">Voltar ao conteúdo que veio no app</button>':'')+'</div>';
 bindSync();
 var u=$('#upd');if(u)u.onclick=function(){toast('Procurando…');A.checkUpdate()};
 $('#thm').onclick=function(e){var b=e.target.closest('button');if(!b)return;sets.theme=b.dataset.t;save(LS.set,sets);simPost({cmd:'theme',t:sets.theme});more()};
 $('#smode').onclick=function(e){var b=e.target.closest('button');if(!b)return;localStorage.setItem('tmm-sim-mode',b.dataset.m);simPost({cmd:'mode',mode:b.dataset.m});more()};
 $('#rot').onclick=function(e){var b=e.target.closest('button');if(!b)return;sets.rot=b.dataset.r==='1';save(LS.set,sets);more()};
 $('#zera').onclick=function(){toast('Apagar o progresso de todas as aulas?','Apagar',function(){done={};save(LS.done,done);more()},6000)};
 var r=$('#rst');if(r)r.onclick=function(){toast('Usar o conteúdo original do app?','Usar',function(){A.resetContent()},6000)};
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
  S.connect(t).then(function(u){toast('Conectado como '+u+'. Sincronizado.');more()}).catch(function(e){c.disabled=false;c.textContent='Conectar';toast(e.message==='token'?'Token recusado pelo GitHub. Confira se copiou inteiro e se marcou "gist".':'Não consegui falar com o GitHub agora. Confira a internet e tente de novo.',null,null,6000)})};
 var n=$('#snow');if(n)n.onclick=function(){n.textContent='Sincronizando…';S.now().then(function(r){n.textContent='Sincronizar agora';if(r)toast('Sincronizado.');})};
 var o=$('#soff');if(o)o.onclick=function(){toast('Desligar a sincronização neste aparelho? Os dados daqui ficam.','Desligar',function(){S.disconnect();more()},6000)};
}
if(S)S.on(function(ev,x){
 if(ev==='error'&&x==='token')toast('O token do GitHub não vale mais. Conecte de novo em Mais.','Abrir',function(){location.hash='#/mais'},0);
 if(ev!=='done')return;
 var el=$('#slast');if(el)el.textContent=hhmm(x.at);
 if(!x.applied.length)return;
 done=load(LS.done,{});activeLesson=load(LS.last,null);
 var simCh=x.applied.some(function(k){return /^simgui-/.test(k)});
 if(x.applied.indexOf('tmm-quiz')>=0&&/^#\/provas\/prova/.test(location.hash))return;
 if(simCh&&frame){
  var reloadSim=function(){simReady=false;frame.contentWindow.location.reload()};
  if(!$('#simv').hidden)toast('Chegaram dados do simulador do outro aparelho.','Atualizar',reloadSim,0);else reloadSim();
 }
 if($('#simv').hidden&&!/^#\/mais/.test(location.hash))route();
});

/* ---------- rotas ---------- */
function route(){
 var h=location.hash.replace(/^#\/?/,'').split('/');
 var insim=h[0]==='sim';showSim(insim);if(insim)return;
 window.scrollTo(0,0);
 if(h[0]!=='provas'&&window.Provas)Provas.stop();
 if(h[0]==='aula')lesson(h[1]);
 else if(h[0]==='provas'&&window.Provas)Provas.route(h,{view:view,header:header,nav:nav,esc:esc,toast:toast});
 else if(h[0]==='apostila')h[1]?chapter(h[1]):book();
 else if(h[0]==='mais')more();
 else if(h[0]==='intro')intro();
 else if(h[0]==='extra')extra(h[1]);
 else if(h[0]==='mapa'&&window.AulaExtra)AulaExtra.mapa(view,{header:header,nav:nav});
 else home();
}
window.addEventListener('hashchange',route);
route();

/* ---------- ganchos do app Android ---------- */
window.appBack=function(){
 if(!$('#toast').hidden){$('#toast').hidden=true;return true}
 if(!$('#sheet').hidden){$('#sheet').hidden=true;return true}
 if(!$('#simv').hidden&&frame&&frame.contentWindow.appBack&&frame.contentWindow.appBack())return true;
 return false;
};
window.onAppUpdate=function(v,notes){toast('Conteúdo novo baixado (versão '+v+')'+(notes?': '+esc(notes):'')+'.','Recarregar',function(){A&&A.reload()},0)};
window.onShellUpdate=function(url){toast('Há uma versão nova do app para instalar.','Baixar',function(){A&&A.open(url)},0)};
window.onUpdateStatus=function(s,x){
 if(s==='em-dia')toast('Você já tem a versão mais nova ('+x+').');
 else if(s==='baixando')toast('Baixando a versão '+x+'…');
 else if(s==='erro')toast('Sem conexão com o servidor de atualização agora. O app continua funcionando offline.');
};
})();
