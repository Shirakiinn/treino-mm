/* Ferramentas de estudo: Consulta rápida (#/consulta), Caderno de erros (#/erros) e Raio-X da C_TS452 (#/raiox). */
(function(){
'use strict';
var ctx=null;
function esc(x){return ctx.esc(x)}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function txBtn(t){var C=window.CONTEUDO;return C&&C.tx.indexOf(t)>=0?'<button class="tx" data-tx="'+esc(t)+'">'+esc(t)+'</button>':'<code>'+esc(t)+'</code>'}
function aulas(a){return (a||[]).map(function(n){return '<a class="apo" href="#/aula/'+n+'">Aula '+n+'</a>'}).join(' ')}

/* ---------- Consulta rápida ---------- */
var D=null,IDX=[],filt='tudo',fmod='tudo',lastQ='';
/* módulo do item: g = Geral; o ativo vem primeiro, depois o Geral */
function modAt(){var a=window.Modulos?Modulos.ativo():'mm';return a==='fund'?'g':a}
function modNome(m){if(m==='g')return 'Geral';var r=window.Modulos&&Modulos.get?Modulos.get(m):null;return r?r.nome:m.toUpperCase()}
function modRank(m){var a=modAt();return m===a?0:m==='g'?1:2}
function mtag(r){return '<i class="cq-md m-'+esc(r.m)+'">'+esc(modNome(r.m))+'</i>'}
function index(){
 if(D)return;D=window.CONSULTA||{tx:[],tab:[],msg:[]};
 D.tx.forEach(function(x){IDX.push({t:'tx',x:x,m:x.m||'mm',s:norm(x.k+' '+x.n+' '+x.d),k:norm(x.k),w:x.d?1:0})});
 D.tab.forEach(function(x){IDX.push({t:'tab',x:x,m:x.m||'mm',s:norm(x.k+' '+x.n+' '+x.d+' '+x.f),k:norm(x.k),w:x.d?1:0})});
 D.msg.forEach(function(x){IDX.push({t:'msg',x:x,m:x.m||'mm',s:norm(x.k+' '+x.k.replace(' ','')+' '+x.n+' '+(x.en||'')+' '+x.c+' '+x.v),k:norm(x.k),w:2})});
}
function item(r){
 var x=r.x;
 if(r.t==='tx')return '<div class="cq-i tx"><div class="cq-h"><span class="cq-tag">Transação'+mtag(r)+'</span><b>'+esc(x.k)+'</b><span>'+esc(x.n)+'</span></div>'+(x.d?'<p>'+esc(x.d)+'</p>':'')+
  '<div class="cq-l">'+(x.sim?'<button class="tx" data-tx="'+esc(x.k)+'">Abrir no simulador</button>':'<small class="muted">Fora do simulador</small>')+' '+aulas(x.a)+'</div></div>';
 if(r.t==='tab')return '<div class="cq-i tab"><div class="cq-h"><span class="cq-tag">Tabela'+mtag(r)+'</span><b>'+esc(x.k)+'</b><span>'+esc(x.n)+'</span></div>'+(x.d?'<p>'+esc(x.d)+'</p>':'')+
  (x.f?'<p class="cq-f">'+esc(x.f)+'</p>':'')+(x.f?'<div class="cq-l"><button class="tx" data-tx="SE16N">Ver na SE16N</button></div>':'')+'</div>';
 return '<div class="cq-i msg"><div class="cq-h"><span class="cq-tag">Mensagem'+mtag(r)+'</span><b>'+esc(x.k)+'</b></div><p class="cq-m">“'+esc(x.n)+'”</p>'+(x.en?'<p class="cq-en"><small>EM INGLÊS</small>“'+esc(x.en)+'”</p>':'')+
  (x.c?'<p><b>Causa:</b> '+esc(x.c)+'</p>':'')+(x.v?'<p><b>Onde olhar:</b> '+esc(x.v)+'</p>':'')+
  '<div class="cq-l">'+String(x.tx||'').split(/,\s*/).filter(Boolean).map(txBtn).join(' ')+'</div></div>';
}
function results(q){
 index();q=norm(q).trim();
 var L=IDX.filter(function(r){return (filt==='tudo'||r.t===filt)&&(fmod==='tudo'||r.m===fmod)});
 if(q){var ws=q.split(/\s+/);L=L.filter(function(r){return ws.every(function(w){return r.s.indexOf(w)>=0})});
  L.sort(function(a,b){var ea=a.k===q?0:a.k.indexOf(q)===0?1:2,eb=b.k===q?0:b.k.indexOf(q)===0?1:2;return ea-eb||modRank(a.m)-modRank(b.m)||b.w-a.w})}
 else L=L.sort(function(a,b){return modRank(a.m)-modRank(b.m)||b.w-a.w});
 var n=L.length;
 if(!n)return '<div class="card cq-0"><b>Nada encontrado.</b><p class="muted">Tente o código (ME21N, EKBE, M7 021) ou uma palavra (estoque, fatura, período).</p></div>';
 if(fmod!=='tudo')return '<p class="muted cq-n">'+n+' resultado'+(n>1?'s':'')+'</p>'+L.slice(0,80).map(item).join('');
 /* Todos: um bloco por módulo (o ativo primeiro, depois o Geral); o bloco com o código exato vai para o topo */
 var G={},ord=[];L.forEach(function(r){if(!G[r.m]){G[r.m]=[];ord.push(r.m)}G[r.m].push(r)});
 if(q){var ex=L[0]&&L[0].k===q?L[0].m:null;if(ex)ord.sort(function(x,y){return (y===ex)-(x===ex)})}
 var cap=q?12:3;
 return '<p class="muted cq-n">'+(q?n+' resultado'+(n>1?'s':''):'Os mais usados de cada módulo')+'</p>'+ord.map(function(m){var g=G[m];
  return '<h3 class="cq-g"><i class="cq-md m-'+esc(m)+'">'+esc(modNome(m))+'</i><span>'+g.length+'</span></h3>'+g.slice(0,cap).map(item).join('')+
   (g.length>cap?'<button class="cq-mais" data-m="'+esc(m)+'">Ver todos de '+esc(modNome(m))+' ('+g.length+')</button>':'')}).join('');
}
function consulta(){
 ctx.header('Consulta rápida','Transações, tabelas e erros',true);ctx.nav('');
 var F=[['tudo','Tudo'],['tx','Transações'],['tab','Tabelas'],['msg','Erros']];
 index();var ms={};IDX.forEach(function(r){ms[r.m]=1});var M=['tudo'].concat(Object.keys(ms).sort(function(a,b){return modRank(a)-modRank(b)||(a<b?-1:1)}));if(fmod!=='tudo'&&!ms[fmod])fmod='tudo';
 ctx.view.innerHTML='<div class="cq-top"><input id="cq" type="search" placeholder="Ex.: MIGO, EKBE, M7 021, período" value="'+esc(lastQ)+'" autocomplete="off" autocapitalize="characters" spellcheck="false">'+
  '<div class="seg" id="cqf">'+F.map(function(f){return '<button data-v="'+f[0]+'"'+(filt===f[0]?' class="on"':'')+'>'+f[1]+'</button>'}).join('')+'</div>'+
  '<div class="cq-ms" id="cqm">'+M.map(function(m){return '<button data-v="'+m+'"'+(fmod===m?' class="on"':'')+'>'+(m==='tudo'?'Todos':esc(modNome(m)))+'</button>'}).join('')+'</div></div><div id="cqr">'+results(lastQ)+'</div>';
 var i=document.getElementById('cq'),r=document.getElementById('cqr'),t=null;
 i.oninput=function(){clearTimeout(t);t=setTimeout(function(){lastQ=i.value;r.innerHTML=results(lastQ)},120)};
 document.getElementById('cqf').onclick=function(e){var b=e.target.closest('button');if(!b)return;filt=b.dataset.v;this.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});r.innerHTML=results(i.value)};
 r.onclick=function(e){var b=e.target.closest('.cq-mais');if(!b)return;fmod=b.dataset.m;document.querySelectorAll('#cqm button').forEach(function(x){x.classList.toggle('on',x.dataset.v===fmod)});r.innerHTML=results(i.value);window.scrollTo(0,0)};
 document.getElementById('cqm').onclick=function(e){var b=e.target.closest('button');if(!b)return;fmod=b.dataset.v;this.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});r.innerHTML=results(i.value)};
 if(!lastQ)setTimeout(function(){i.focus()},250);
}

/* ---------- Caderno de erros ---------- */
function lessonsBy(){var o={},C=window.CONTEUDO;if(C)C.course.modules.forEach(function(m){m.lessons.forEach(function(l){o[l.n]=l})});return o}
function errosData(){
 var Q=(window.Modulos&&Modulos.questoes())||window.QUESTOES,qs=load((window.Modulos?Modulos.key('quiz'):'tmm-quiz'),{}),st=(qs&&qs.stats)||{},sim=[],aul=[],cards=[];
 var md=window.Modulos?Modulos.ativo():'mm',meu=function(n){return !window.Modulos||Modulos.deAula(n)===md};
 if(Q&&(!window.Modulos||Modulos.temProva()))Q.questoes.forEach(function(q){var r=st[q.id];if(r&&!r[2])sim.push(q)});
 var aq=load((window.Modulos?Modulos.key('aquiz'):'tmm-aquiz'),{}),L=lessonsBy();
 Object.keys(aq).forEach(function(n){var w=aq[n].wrong,l=L[n];if(l&&l.quiz&&w&&meu(n))w.forEach(function(i){if(l.quiz[i])aul.push({l:l,q:l.quiz[i]})})});
 if(window.Flash&&Flash.weak)cards=Flash.weak();
 return {sim:sim,aul:aul,cards:cards};
}
function erros(sub){
 var d=errosData(),tab=sub||(d.sim.length?'simulados':d.aul.length?'aulas':'cartoes');
 ctx.header('Caderno de erros','O que você errou e ainda não acertou',true);ctx.nav('');
 var T=[['simulados','🎯 Simulados',d.sim.length],['aulas','🎓 Quiz das aulas',d.aul.length],['cartoes','🧠 Cartões',d.cards.length]];if(window.Modulos&&!Modulos.temProva()){T.shift();if(tab==='simulados')tab='aulas'}
 var h='<div class="ce-tabs">'+T.map(function(t){return '<a href="#/erros/'+t[0]+'" class="'+(t[0]===tab?'on':'')+'">'+t[1]+'<b>'+t[2]+'</b></a>'}).join('')+'</div>';
 var tot=d.sim.length+d.aul.length+d.cards.length;
 if(!tot)h+='<div class="card ce-0">'+(window.Mascote?Mascote.svg('festa',90):'')+'<b>Caderno limpo!</b><p class="muted">Quando você errar '+(window.Modulos&&!Modulos.temProva()?'':'uma questão de simulado, ')+'uma pergunta do quiz de uma aula ou um cartão, ela aparece aqui até você acertar.</p></div>';
 else if(tab==='simulados'){
  if(!d.sim.length)h+='<p class="muted ce-e">Nenhuma questão de simulado pendente.</p>';
  else{var tm={};((window.Modulos&&Modulos.questoes())||window.QUESTOES).temas.forEach(function(t){tm[t.id]=t.nome});
   h+='<a class="btn3d w" href="#/provas/erros">Refazer essas '+d.sim.length+' questões</a>';
   d.sim.forEach(function(q){h+='<details class="card ce-q"><summary><small>'+esc(tm[q.t]||'')+'</small>'+esc(q.q)+'</summary><div class="ce-a"><b>Resposta:</b> '+q.c.map(function(i){return esc(q.o[i])}).join(' · ')+'<p>'+esc(q.e||'')+'</p>'+(q.a?'<a class="apo" href="#/aula/'+q.a+'">Rever a Aula '+q.a+'</a>':'')+'</div></details>'})}
 }else if(tab==='aulas'){
  if(!d.aul.length)h+='<p class="muted ce-e">Nenhum erro pendente nos quizzes das aulas. (Os erros contam a partir desta versão.)</p>';
  else d.aul.forEach(function(x){var q=x.q;h+='<details class="card ce-q"><summary><small>Aula '+esc(x.l.n)+' · '+esc(x.l.title)+'</small>'+q.q+'</summary><div class="ce-a"><b>Resposta:</b> '+q.opts[q.a]+'<p>'+q.exp+'</p><a class="apo" href="#/aula/'+x.l.n+'">Refazer o quiz da aula</a></div></details>'});
 }else{
  if(!d.cards.length)h+='<p class="muted ce-e">Nenhum cartão fraco. Cartão que você marca "Errei" fica aqui até subir de nível.</p>';
  else{h+='<a class="btn3d w" href="#/revisar/fracos">Revisar os cartões fracos</a><div class="list">';
   d.cards.forEach(function(c){h+='<div class="li"><span class="n">'+(c.tipo==='ingles'?'🇺🇸':'🧠')+'</span><span class="t"><b>'+esc(c.frente)+'</b><small>'+esc(c.verso)+'</small></span></div>'});h+='</div>'}
 }
 ctx.view.innerHTML=h;
}

/* ---------- Raio-X da prova do módulo ativo ---------- */
function peso(p){var m=String(p).match(/(\d+)\D+(\d+)/);if(m)return (+m[1]+ +m[2])/2;m=String(p).match(/(\d+)/);return m?(+m[1])/2:5}
function raiox(){
 var Q=(window.Modulos&&Modulos.questoes())||window.QUESTOES;ctx.header('Raio-X da prova',(Q&&Q.cert)||'C_TS452',true);ctx.nav('provas');
 if(!Q){ctx.view.innerHTML='<p class="muted">Sem questões.</p>';return}
 var s=load((window.Modulos?Modulos.key('quiz'):'tmm-quiz'),{}),st=(s&&s.stats)||{},hist=(s&&s.hist)||[],tasks=(s&&s.tasks)||{};
 var rows=Q.temas.map(function(t){var qs=Q.questoes.filter(function(q){return q.t===t.id}),seen=0,ok=0;qs.forEach(function(q){var r=st[q.id];if(r){seen++;if(r[2])ok++}});
  return {t:t,w:peso(t.peso),tot:qs.length,seen:seen,ok:ok,acc:seen?ok/seen:0,dom:qs.length?ok/qs.length:0}});
 var W=rows.reduce(function(a,r){return a+r.w},0),est=Math.round(rows.reduce(function(a,r){return a+r.w*r.dom},0)*100/W);
 var seenAll=rows.reduce(function(a,r){return a+r.seen},0),totAll=rows.reduce(function(a,r){return a+r.tot},0);
 var worst=rows.slice().sort(function(a,b){return b.w*(1-b.dom)-a.w*(1-a.dom)})[0];
 var corte=Q.prova.corte,cls=est>=corte?'ok':est>=corte-20?'mid':'no';
 var h='<div class="rx-hero '+cls+'"><div class="rx-ring" style="--p:'+est+'"><b>'+est+'%</b><small>preparo</small></div><div><b>'+(est>=corte?'Você passaria hoje!':'Faltam '+(corte-est)+' pontos para o corte')+'</b><span>Corte da prova: '+corte+'%. Conta só o que você já acertou, com os pesos oficiais de cada área.</span><span>'+seenAll+' de '+totAll+' questões já respondidas.</span></div></div>';
 if(worst&&worst.dom<1)h+='<div class="card rx-rec"><b>🎯 Próximo passo</b><p>Treine <b>'+esc(worst.t.nome)+'</b>: pesa '+esc(worst.t.peso)+' da prova e você domina '+Math.round(worst.dom*100)+'%.</p><a class="btn3d w" href="#/provas/tema/'+worst.t.id+'">Treinar esse tema</a></div>';
 h+='<h3 class="mod">Por área (maior peso primeiro)</h3><div class="card rx-l">';
 rows.sort(function(a,b){return b.w-a.w}).forEach(function(r){var p=Math.round(r.dom*100),c=p>=corte?'ok':p>=50?'mid':'no';
  h+='<a class="rx-r" href="#/provas/tema/'+r.t.id+'"><div class="rx-t"><b>'+esc(r.t.nome)+'</b><span>'+p+'%</span></div><div class="rx-b"><i class="'+c+'" style="width:'+p+'%"></i></div><small>Peso '+esc(r.t.peso)+' · '+r.ok+' de '+r.tot+' certas'+(r.seen<r.tot?' · '+(r.tot-r.seen)+' nunca vistas':'')+'</small></a>'});
 h+='</div>';
 if(hist.length){var H=hist.slice(0,8).reverse();h+='<h3 class="mod">Últimos simulados</h3><div class="card rx-h">'+H.map(function(x){return '<div><i class="'+(x.pct>=corte?'ok':'no')+'" style="height:'+Math.max(4,x.pct)+'%"></i><span>'+x.pct+'%</span></div>'}).join('')+'<em style="bottom:calc(22px + (100% - 32px) * '+(corte/100)+')"></em></div>'}
 var td=Object.keys(tasks).filter(function(k){return tasks[k]}).length,tt=(Q.tarefas||[]).length;
 h+='<div class="card"><b>Parte prática</b><p class="muted">A prova nova é feita num sistema. Você fez '+td+' de '+tt+' tarefas práticas no simulador.</p><a class="btn3d ghost w" href="#/provas/tarefas">Ver tarefas práticas</a></div>';
 ctx.view.innerHTML=h;
}

function route(h,c){ctx=c;if(h[0]==='consulta')return consulta();if(h[0]==='erros')return erros(h[1]);if(window.Modulos&&!Modulos.temProva()&&window.Provas&&Provas.route)return Provas.route(['provas'],c);if(h[0]==='raiox')return raiox()}
window.Extras={route:route,errosCount:function(){var d=errosData();return d.sim.length+d.aul.length+d.cards.length}};
if(/^#\/(consulta|erros|raiox)/.test(location.hash))window.dispatchEvent(new HashChangeEvent('hashchange'));
})();
