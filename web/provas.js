/* Simulados da certificação do módulo ativo (MM: C_TS452; SD: C_TS462): prova cronometrada, treino por tema, tarefas práticas e revisão de erros.
   Dados: Modulos.questoes() (MM = window.QUESTOES; outros = QUESTOES.mods[id]). Progresso: Modulos.key('quiz') (sincronizado). */
(function(){
'use strict';
var Q=window.QUESTOES; if(!Q)return;
var ctx=null, timer=null, byId={}, tema={};
function KEYF(){return (window.Modulos?Modulos.key('quiz'):'tmm-quiz')}
/* banco do módulo ativo; troca de módulo recarrega índices e zera o treino em andamento */
function useQ(){var X=(window.Modulos&&Modulos.questoes())||window.QUESTOES;if(X===Q&&Object.keys(byId).length)return;Q=X;byId={};tema={};Q.questoes.forEach(function(q){byId[q.id]=q});Q.temas.forEach(function(t){tema[t.id]=t});tr=null}
function CERT(){return Q.cert||'C_TS452'}
function st(){var s;try{s=JSON.parse(localStorage.getItem(KEYF()))}catch(e){}s=s||{};s.stats=s.stats||{};s.hist=s.hist||[];s.tasks=s.tasks||{};return s}
function put(s){localStorage.setItem(KEYF(),JSON.stringify(s))}
function esc(x){return ctx.esc(x)}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function range(n){var a=[];for(var i=0;i<n;i++)a.push(i);return a}
function multi(q){return q.c.length>1}
function same(a,b){a=(a||[]).slice().sort();b=(b||[]).slice().sort();return a.length===b.length&&a.every(function(x,i){return x===b[i]})}
function fmt(ms){ms=Math.max(0,ms);var m=Math.floor(ms/60000),s=Math.floor(ms/1000)%60;return m+':'+String(s).padStart(2,'0')}
function stop(){if(timer){clearInterval(timer);timer=null}}
function aulaLink(a){return a?'<a href="#/aula/'+a+'" class="apo">Aula '+a+'</a>':''}
function record(s,q,ok){var r=s.stats[q.id]||[0,0,0];r[0]+=ok?1:0;r[1]+=1;r[2]=ok?1:0;s.stats[q.id]=r}
/* nível certo (estilo Elo): habilidade por tema (th) e dificuldade por questão (d). P(acerto)=1/(1+e^-(th-d)) */
function elo(s){s.elo=s.elo||{th:{},d:{}};return s.elo}
function pOk(s,q){var E=elo(s);return 1/(1+Math.exp(-((E.th[q.t]||0)-(E.d[q.id]||0))))}
function eloUpd(s,q,score){var E=elo(s),p=pOk(s,q),g=score-p;E.th[q.t]=Math.round(((E.th[q.t]||0)+0.4*g)*1000)/1000;E.d[q.id]=Math.round(((E.d[q.id]||0)-0.25*g)*1000)/1000}
/* escolhe questões perto de 70% de chance de acerto, com um pouco de sorte no meio */
function pick70(s,qs,n){return qs.map(function(q){return [Math.abs(pOk(s,q)-0.7)+Math.random()*0.18,q.id]}).sort(function(a,b){return a[0]-b[0]}).slice(0,n).map(function(x){return x[1]})}
function pctT(s,t){var ok=0,n=0;Q.questoes.forEach(function(q){if(q.t===t&&s.stats[q.id]){n++;if(s.stats[q.id][2])ok++}});return {ok:ok,n:n,tot:Q.questoes.filter(function(q){return q.t===t}).length}}
function wrongIds(s){return Q.questoes.filter(function(q){var r=s.stats[q.id];return r&&!r[2]}).map(function(q){return q.id})}

/* ---------- início ---------- */
function home(){
 stop();ctx.header('Simulados',CERT());ctx.nav('provas');
 var s=st(),P=Q.prova,ex=s.exam,w=wrongIds(s);
 var h='<div class="card hero"><h2>Simulado da '+CERT()+'</h2><p>'+P.questoes+' questões em '+P.minutos+' minutos, distribuídas pelos pesos oficiais. Nota de corte '+P.corte+'%.</p>'+
  (ex?'<a class="btn" href="#/provas/prova">Continuar o simulado ('+fmt(ex.start+ex.dur-Date.now())+' restantes)</a>':'<a class="btn" href="#/provas/nova">Começar simulado</a>')+'</div>'+
  '<div class="card"><b>Como a prova é hoje</b><p class="muted" style="margin:6px 0 0">'+(Q.provaTxt||'A SAP está levando a C_TS452 para o formato prático: você recebe tarefas para fazer num sistema (3 horas, consulta permitida).')+' As questões abaixo treinam os conceitos; as <a href="#/provas/tarefas">tarefas práticas</a> treinam o que a prova cobra no sistema. Faça as duas coisas.</p></div>';
 h+='<div class="qk"><a href="#/provas/rapido"><span>⚡</span><b>Rápido 10</b><small>10 questões soltas</small></a><a href="#/provas/fraco"><span>🎯</span><b>Ponto fraco</b><small>o tema que mais pesa contra</small></a><a href="#/qdia"><span>❓</span><b>Do dia</b><small>1 por dia</small></a></div>'+
  '<a class="li exm-l card" href="#/exame">📅 '+(function(){var e=null;try{e=JSON.parse(localStorage.getItem((window.Modulos?Modulos.key('exame'):'tmm-exame')))}catch(x){}return e&&e.data?'Prova em '+e.data.split('-').reverse().join('/')+' · mudar data':'Marcar a data da prova'})()+'</a>';
 h+='<div class="list menu"><a class="li" href="#/raiox"><span class="n">📊</span><span class="t"><b>Raio-X da prova</b><small>Seu preparo por área, com os pesos oficiais</small></span><span class="ch">›</span></a></div>';
 h+='<h3 class="mod">Treino por tema</h3><div class="list">';
 Q.temas.forEach(function(t){var p=pctT(s,t.id);
  h+='<a class="li" href="#/provas/tema/'+t.id+'"><span class="n">'+(p.n?Math.round(p.ok*100/p.tot):'·')+'</span><span class="t"><b>'+esc(t.nome)+'</b><small>Peso '+esc(t.peso)+' · '+p.ok+' de '+p.tot+' certas · '+esc(t.en)+'</small></span><span class="ch">›</span></a>'});
 h+='</div><h3 class="mod">Mais</h3><div class="list">'+
  '<a class="li" href="#/pratica"><span class="n">⏱</span><span class="t"><b>Prova prática cronometrada</b><small>Tarefas sorteadas, tempo correndo, como a prova nova</small></span><span class="ch">›</span></a>'+
  '<a class="li" href="#/provas/tarefas"><span class="n">✎</span><span class="t"><b>Tarefas práticas no simulador</b><small>'+Q.tarefas.length+' tarefas no estilo da prova nova</small></span><span class="ch">›</span></a>'+
  '<a class="li" href="#/provas/erros"><span class="n">!</span><span class="t"><b>Revisar erros</b><small>'+(w.length?w.length+' questões que você errou da última vez':'Nenhum erro pendente')+'</small></span><span class="ch">›</span></a>'+
  '<a class="li" href="#/erros/simulados"><span class="n">📕</span><span class="t"><b>Caderno de erros</b><small>Simulados, quizzes das aulas e cartões</small></span><span class="ch">›</span></a>'+
  '<a class="li" href="#/provas/historico"><span class="n">⏱</span><span class="t"><b>Histórico de simulados</b><small>'+(s.hist.length?s.hist.length+' feitos · último '+s.hist[0].pct+'%':'Nenhum ainda')+'</small></span><span class="ch">›</span></a></div>'+
  '<p class="muted" style="margin:14px 4px">Questões originais, escritas a partir do conteúdo oficial do SAP Learning e do curso. Não são questões da prova real.</p>';
 ctx.view.innerHTML=h;
}

/* ---------- simulado cronometrado ---------- */
function novo(){
 var s=st(),ids=[];
 Q.temas.forEach(function(t){
  var pool=Q.questoes.filter(function(q){return q.t===t.id});
  /* prefere questões nunca vistas ou erradas */
  pool=shuf(pool).sort(function(a,b){var ra=s.stats[a.id],rb=s.stats[b.id];return (ra?(ra[2]?2:1):0)-(rb?(rb[2]?2:1):0)});
  pool.slice(0,t.prova).forEach(function(q){ids.push(q.id)});
 });
 ids=shuf(ids);var ord={};ids.forEach(function(id){ord[id]=shuf(range(byId[id].o.length))});
 s.exam={ids:ids,ord:ord,ans:{},mark:{},i:0,start:Date.now(),dur:Q.prova.minutos*60000};put(s);
 location.replace('#/provas/prova');
}
function prova(){
 var s=st(),ex=s.exam;if(!ex)return home();
 if(Date.now()>ex.start+ex.dur)return fim(true);
 var q=byId[ex.ids[ex.i]],sel=ex.ans[q.id]||[],t=tema[q.t];
 ctx.header('Questão '+(ex.i+1)+' de '+ex.ids.length,'',true);ctx.nav('provas');
 var h='<div class="qz-top"><span id="clk" class="qz-clk"></span><span class="muted">'+Object.keys(ex.ans).length+' respondidas</span><button class="btn sec" id="grid">Ver todas</button></div>'+
  '<div class="card"><small class="muted">'+esc(t.nome)+'</small><p class="qz-q">'+esc(q.q)+'</p><div class="qz-ops">';
 ex.ord[q.id].forEach(function(oi){h+='<button class="qz-op'+(sel.indexOf(oi)>=0?' on':'')+'" data-o="'+oi+'"><i>'+(multi(q)?'☐':'○')+'</i><span>'+esc(q.o[oi])+'</span></button>'});
 h+='</div></div><div class="pn"><button class="btn sec" id="pv"'+(ex.i?'':' disabled')+'>‹ Anterior</button><button class="btn sec'+(ex.mark[q.id]?' ok':'')+'" id="mk">'+(ex.mark[q.id]?'★ Marcada':'☆ Marcar')+'</button>'+
  (ex.i<ex.ids.length-1?'<button class="btn" id="nx">Próxima ›</button>':'<button class="btn" id="fin">Entregar</button>')+'</div>'+
  '<div id="gridv" hidden></div>';
 ctx.view.innerHTML=h;
 var tick=function(){var r=ex.start+ex.dur-Date.now();var c=document.getElementById('clk');if(!c){stop();return}c.textContent='⏱ '+fmt(r);c.classList.toggle('low',r<600000);if(r<=0){stop();fim(true)}};
 stop();tick();timer=setInterval(tick,1000);
 ctx.view.querySelector('.qz-ops').onclick=function(e){var b=e.target.closest('.qz-op');if(!b)return;var o=+b.dataset.o,a=(ex.ans[q.id]||[]).slice();
  if(multi(q)){var k=a.indexOf(o);if(k>=0)a.splice(k,1);else a.push(o)}else a=[o];
  if(a.length)ex.ans[q.id]=a;else delete ex.ans[q.id];put(s);prova()};
 var go=function(i){ex.i=i;put(s);prova();window.scrollTo(0,0)};
 document.getElementById('pv').onclick=function(){if(ex.i)go(ex.i-1)};
 var nx=document.getElementById('nx');if(nx)nx.onclick=function(){go(ex.i+1)};
 var fi=document.getElementById('fin');if(fi)fi.onclick=entregar;
 document.getElementById('mk').onclick=function(){if(ex.mark[q.id])delete ex.mark[q.id];else ex.mark[q.id]=1;put(s);prova()};
 document.getElementById('grid').onclick=function(){
  var g=document.getElementById('gridv');if(!g.hidden){g.hidden=true;return}
  var x='<div class="card"><b>Todas as questões</b><p class="muted" style="margin:4px 0 8px">Azul: respondida · ★ marcada para revisar</p><div class="qz-grid">';
  ex.ids.forEach(function(id,i){x+='<button data-i="'+i+'" class="'+(ex.ans[id]?'a':'')+(i===ex.i?' cur':'')+'">'+(i+1)+(ex.mark[id]?'★':'')+'</button>'});
  x+='</div><button class="btn w" id="fin2" style="margin-top:10px">Entregar o simulado</button><button class="btn sec w" id="desist" style="margin-top:8px">Abandonar sem nota</button></div>';
  g.innerHTML=x;g.hidden=false;g.scrollIntoView({behavior:'smooth'});
  g.querySelector('.qz-grid').onclick=function(e){var b=e.target.closest('button');if(b)go(+b.dataset.i)};
  document.getElementById('fin2').onclick=entregar;
  document.getElementById('desist').onclick=function(){ctx.toast('Abandonar este simulado? As respostas não contam.','Abandonar',function(){var s2=st();delete s2.exam;put(s2);location.hash='#/provas'},6000)};
 };
 function entregar(){var n=ex.ids.length-Object.keys(ex.ans).length;
  ctx.toast(n?n+' questões sem resposta. Entregar mesmo assim?':'Entregar o simulado?','Entregar',function(){fim(false)},8000)}
}
function fim(tempo){
 stop();var s=st(),ex=s.exam;if(!ex)return home();
 var ok=0,byT={},det=[];
 ex.ids.forEach(function(id){var q=byId[id],a=ex.ans[id],c=same(a,q.c);if(c)ok++;
  var b=byT[q.t]=byT[q.t]||[0,0];b[1]++;if(c)b[0]++;record(s,q,c);eloUpd(s,q,c?1:0);det.push({id:id,a:a||[],ok:c})});
 var pct=Math.round(ok*100/ex.ids.length);
 s.hist.unshift({at:Date.now(),ok:ok,n:ex.ids.length,pct:pct,min:Math.round((Math.min(Date.now(),ex.start+ex.dur)-ex.start)/60000),byT:byT,det:det,tempo:!!tempo});
 s.hist=s.hist.slice(0,30);delete s.exam;put(s);if(window.Gami)Gami.addXP(20+ok*2,'simulado',{pct:pct});
 location.replace('#/provas/res/0');
}
function resultado(k){
 stop();var s=st(),r=s.hist[+k];if(!r)return home();
 ctx.header('Resultado',new Date(r.at).toLocaleDateString('pt-BR'),true);ctx.nav('provas');
 var pass=r.pct>=Q.prova.corte;
 var h='<div class="card hero"><h2>'+r.pct+'% · '+(pass?'aprovado':'abaixo do corte')+'</h2><p>'+r.ok+' de '+r.n+' certas em '+r.min+' min'+(r.tempo?' (tempo esgotado)':'')+'. Corte: '+Q.prova.corte+'%.</p></div><div class="card"><b>Por tema</b>';
 Q.temas.forEach(function(t){var b=r.byT[t.id];if(!b)return;var p=Math.round(b[0]*100/b[1]);
  h+='<div class="qz-bar"><span>'+esc(t.nome)+'</span><b>'+b[0]+'/'+b[1]+'</b><div class="prog"><i style="width:'+p+'%;background:'+(p>=Q.prova.corte?'var(--ok)':'#e9730c')+'"></i></div></div>'});
 h+='</div><h3 class="mod">Correção</h3>';
 (r.det||[]).forEach(function(d,i){var q=byId[d.id];if(!q)return;h+=corr(q,d.a,i+1)});
 h+='<div class="actions"><a class="btn" href="#/provas/nova">Novo simulado</a><a class="btn sec" href="#/provas">Voltar</a></div>';
 ctx.view.innerHTML=h;
}
function corr(q,a,n){
 var ok=same(a,q.c),h='<details class="card qz-c'+(ok?' ok':' no')+'"'+(ok?'':' open')+'><summary><b>'+(n?n+'. ':'')+(ok?'✓':'✗')+'</b> '+esc(q.q)+'</summary><ul class="qz-l">';
 q.o.forEach(function(o,i){var c=q.c.indexOf(i)>=0,m=a.indexOf(i)>=0;h+='<li class="'+(c?'c':'')+(m&&!c?' x':'')+'">'+(c?'✓ ':m?'✗ ':'')+esc(o)+(m?' <small>(sua resposta)</small>':'')+'</li>'});
 return h+'</ul><p>'+esc(q.e)+' '+aulaLink(q.a)+'</p></details>';
}
function historico(){
 stop();var s=st();ctx.header('Histórico','',true);ctx.nav('provas');
 if(!s.hist.length){ctx.view.innerHTML='<p class="muted">Nenhum simulado entregue ainda.</p><a class="btn" href="#/provas/nova">Começar simulado</a>';return}
 var h='<div class="list">';s.hist.forEach(function(r,i){h+='<a class="li'+(r.pct>=Q.prova.corte?' done':'')+'" href="#/provas/res/'+i+'"><span class="n">'+r.pct+'</span><span class="t"><b>'+new Date(r.at).toLocaleString('pt-BR').slice(0,16)+'</b><small>'+r.ok+' de '+r.n+' certas · '+r.min+' min</small></span><span class="ch">›</span></a>'});
 ctx.view.innerHTML=h+'</div>';
}

/* ---------- treino com resposta na hora ---------- */
var tr=null;
function treino(tid,lista,titulo,keep){
 stop();var s=st();
 if(!tr||tr.key!==tid){
  var pool=lista.map(function(id){return byId[id]}).filter(Boolean);
  if(!keep)pool=shuf(pool).sort(function(a,b){var ra=s.stats[a.id],rb=s.stats[b.id];return (ra?(ra[2]?2:1):0)-(rb?(rb[2]?2:1):0)});
  tr={key:tid,ids:pool.map(function(q){return q.id}),i:0,ok:0,n:0,sel:[],shown:false,ord:{}};
 }
 if(!tr.ids.length){ctx.header(titulo,'',true);ctx.view.innerHTML='<div class="card"><b>Nada para revisar.</b><p class="muted">Você acertou tudo o que já respondeu.</p></div><a class="btn sec" href="#/provas">Voltar</a>';return}
 if(tr.i>=tr.ids.length){
  ctx.header(titulo,'',true);ctx.nav('provas');
  ctx.view.innerHTML='<div class="card hero"><h2>'+tr.ok+' de '+tr.n+' certas</h2><p>Rodada concluída.</p><button class="btn" id="again">Outra rodada</button></div><a class="btn sec w" href="#/provas">Voltar aos simulados</a>';
  document.getElementById('again').onclick=function(){tr=null;if(tid==='rapido'||tid==='fraco')return route(['provas',tid],ctx);treino(tid,lista,titulo,keep)};return;
 }
 var q=byId[tr.ids[tr.i]];if(!tr.ord[q.id])tr.ord[q.id]=shuf(range(q.o.length));
 ctx.header(titulo,(tr.i+1)+' de '+tr.ids.length,true);ctx.nav('provas');
 var h='<div class="card"><small class="muted">'+esc(tema[q.t].nome)+(multi(q)?' · várias respostas':'')+'</small><p class="qz-q">'+esc(q.q)+'</p><div class="qz-ops">';
 tr.ord[q.id].forEach(function(oi){var cls='';if(tr.shown){if(q.c.indexOf(oi)>=0)cls=' good';else if(tr.sel.indexOf(oi)>=0)cls=' bad'}else if(tr.sel.indexOf(oi)>=0)cls=' on';
  h+='<button class="qz-op'+cls+'" data-o="'+oi+'"'+(tr.shown?' disabled':'')+'><i>'+(multi(q)?'☐':'○')+'</i><span>'+esc(q.o[oi])+'</span></button>'});
 h+='</div>';
 if(tr.shown){var ok=same(tr.sel,q.c);h+='<div class="qz-fb '+(ok?'ok':'no')+'"><b>'+(ok?'Certo.':'Não é essa.')+'</b> '+esc(q.e)+' '+aulaLink(q.a)+'</div>';
  if(ok&&tr.conf==null)h+='<div class="qz-cf"><span>Você tinha certeza?</span><button data-c="1">💪 Tinha certeza</button><button data-c="0">🎲 Chutei</button></div>';
  else if(ok&&tr.conf===0)h+='<p class="qz-cfn">🎲 Anotado: ela vai para o Caderno de erros e volta antes. Chute certo não conta no Raio-X.</p>'}
 h+='</div><div class="actions">'+(tr.shown?'<button class="btn" id="nx">Próxima ›</button>':'<button class="btn" id="conf"'+(tr.sel.length?'':' disabled')+'>Responder</button>')+'</div><p class="muted" style="text-align:center">'+tr.ok+' certas de '+tr.n+' nesta rodada</p>';
 ctx.view.innerHTML=h;
 var re=function(){treino(tid,lista,titulo,keep)};
 if(!tr.shown)ctx.view.querySelector('.qz-ops').onclick=function(e){var b=e.target.closest('.qz-op');if(!b)return;var o=+b.dataset.o;
  if(multi(q)){var k=tr.sel.indexOf(o);if(k>=0)tr.sel.splice(k,1);else tr.sel.push(o)}else tr.sel=[o];re()};
 var c=document.getElementById('conf');if(c)c.onclick=function(){var ok=same(tr.sel,q.c);tr.shown=true;tr.conf=null;tr.n++;if(ok)tr.ok++;var s2=st();record(s2,q,ok);eloUpd(s2,q,ok?1:0);put(s2);if(ok&&window.Gami)Gami.addXP(5,'treino');re()};
 ctx.view.querySelectorAll('.qz-cf button').forEach(function(b){b.onclick=function(){tr.conf=+b.dataset.c;if(!tr.conf){var s3=st();var r=s3.stats[q.id];if(r){r[2]=0;r[3]=(r[3]||0)+1}elo(s3).d[q.id]=(elo(s3).d[q.id]||0)+0.25*0.5;put(s3);tr.ok--}re()}});
 var n=document.getElementById('nx');if(n)n.onclick=function(){tr.i++;tr.sel=[];tr.shown=false;tr.conf=null;re();window.scrollTo(0,0)};
}

function fraco(){var s=st(),best=null,bv=2;Q.temas.forEach(function(t){var p=pctT(s,t.id),v=p.n?p.ok/p.n:0.5;v-=Math.min(.2,(t.prova||0)/100);if(v<bv){bv=v;best=t}});return best||Q.temas[0]}
/* ---------- tarefas práticas ---------- */
function tarefas(){
 stop();var s=st();ctx.header('Tarefas práticas','No simulador',true);ctx.nav('provas');
 var h='<div class="card"><p class="muted" style="margin:0">Assim é a prova nova: um cenário, um sistema e critérios de conferência. Faça no simulador sem olhar a aula; marque cada critério quando conferir na tela. Se travar, abra a aula indicada.</p></div>';
 Q.tarefas.forEach(function(t){var d=s.tasks[t.id]||[],all=d.length===t.criterios.length;
  h+='<details class="card qz-t'+(all?' ok':'')+'"><summary><b>'+(all?'✓ ':'')+esc(t.id)+'. '+esc(t.titulo)+'</b><small class="muted"> · '+esc(tema[t.t]?tema[t.t].nome:'')+'</small></summary>'+
   '<p>'+esc(t.contexto)+'</p><p>'+t.tx.map(function(x){return '<button class="tx" data-tx="'+esc(x)+'">'+esc(x)+'</button>'}).join(' ')+'</p><b>Critérios</b><div class="qz-cr" data-t="'+t.id+'">';
  t.criterios.forEach(function(c,i){h+='<label><input type="checkbox" data-i="'+i+'"'+(d.indexOf(i)>=0?' checked':'')+'> '+esc(c)+'</label>'});
  h+='</div><p class="muted">Apoio: '+aulaLink(t.aula)+'</p></details>'});
 ctx.view.innerHTML=h;
 ctx.view.querySelectorAll('.qz-cr').forEach(function(box){box.onchange=function(e){var s2=st(),id=box.dataset.t,i=+e.target.dataset.i,d=s2.tasks[id]||[];
  var k=d.indexOf(i);if(e.target.checked&&k<0)d.push(i);if(!e.target.checked&&k>=0)d.splice(k,1);s2.tasks[id]=d;put(s2);
  var t=Q.tarefas.filter(function(x){return x.id===id})[0];box.closest('details').classList.toggle('ok',d.length===t.criterios.length)}});
}

function semProva(){var M=Modulos.get(Modulos.ativo());ctx.header('Simulados','');ctx.nav('provas');
 ctx.view.innerHTML='<div class="card" style="text-align:center"><div style="font-size:42px">'+M.ic+'</div><h2 style="margin:6px 0">'+esc(M.nome)+' não tem prova</h2><p class="muted">Simulados e Raio-X são da certificação de cada módulo. Os Fundamentos são a base para todos e não têm prova própria.</p><button class="btn3d w" id="spmm">Ir para os simulados do MM</button></div>';
 document.getElementById('spmm').onclick=function(){Modulos.setAtivo('mm');location.hash='#/provas'}}
function route(h,c){
 ctx=c;var p=h[1];
 if(window.Modulos&&!Modulos.temProva()){stop();return semProva()}
 useQ();
 if(p!=='prova')stop();
 if(p==='nova')return st().exam?location.replace('#/provas/prova'):novo();
 if(p==='prova')return prova();
 if(p==='res')return resultado(h[2]);
 if(p==='historico')return historico();
 if(p==='tarefas')return tarefas();
 if(p==='tema'&&tema[h[2]]){return treino('t:'+h[2],Q.questoes.filter(function(q){return q.t===h[2]}).map(function(q){return q.id}),tema[h[2]].nome)}
 if(p==='rapido'){if(!tr||tr.key!=='rapido')tr=null;return treino('rapido',pick70(st(),Q.questoes,10),'Rápido 10',true)}
 if(p==='fraco'){var ft=fraco();if(!tr||tr.key!=='fraco')tr=null;return treino('fraco',pick70(st(),Q.questoes.filter(function(q){return q.t===ft.id}),10),'Ponto fraco: '+ft.nome,true)}
 if(p==='erros'){if(!tr||tr.key!=='erros')tr=null;return treino('erros',wrongIds(st()),'Revisar erros')}
 tr=null;home();
}
window.Provas={route:route,stop:stop};
})();
