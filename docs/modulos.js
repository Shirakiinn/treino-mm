/* Módulos (cursos) do app: MM hoje; SD, FI/CO, PP, HCM, ABAP, Basis e GRC depois.
   Núcleo (conta, Mila, social, ofensiva, XP total, liga, loja) é um só; cada módulo tem trilha,
   cartões, simulados, chamados e simulador próprios, e uma maestria de 0 a 100%.
   Chaves de progresso: as que já existem (tmm-done, tmm-srs, tmm-quiz, simgui-*...) são do MM e
   NÃO mudam de nome (aparelhos com versão antiga continuam sincronizando sem conflito).
   Módulos novos usam 'tmm-<id>-<base>', ex.: tmm-sd-done. Escolha do usuário em 'tmm-mods' (sincroniza).
   Por módulo (sempre via Modulos.key): done, last, atk (chamados), aquiz, quiz (simulados), pp (prova prática),
   exame, lend. Do núcleo (uma chave só): srs/srslog (cartão tem id único), gami, mis, qdia, lido, loja, soc, mods.
   A sincronização junta tmm-<id>-<base> com a mesma regra de tmm-<base>.
   API: Modulos.list · ativo() · setAtivo(id) · meus() · setMeus(ids) · key(base,id) · isModKey(k)
        · xpDia(id) · xpTotal(id) · maestria(id) · resumo() */
(function(){
'use strict';
var LIST=[
 {id:'fund', nome:'Fundamentos', titulo:'Base de SAP para qualquer módulo', ic:'🧭', cor:'#0a6ed1', on:true, chaves:'mm', partes:[0], fora:['P6'], titulos:{0:'A base de SAP'}, base:true, sigla:'SAP'},
 {id:'mm',   nome:'MM',    titulo:'Materials Management',     ic:'📦', cor:'#14a38b', on:true, partes:[1,2,3,4,5,6,7,8], antes:['P6'], prova:true},
 {id:'sd',   nome:'SD',    titulo:'Sales and Distribution',   ic:'🛒', cor:'#1f9cf0', on:true, partes:[101,102,103,104,105,106,107,108,109], prova:true},
 {id:'fico', nome:'FI/CO', titulo:'Finanças e Controladoria', ic:'💰', cor:'#e0a800'},
 {id:'pp',   nome:'PP',    titulo:'Production Planning',      ic:'🏭', cor:'#ff8a00'},
 {id:'hcm',  nome:'HCM',   titulo:'Human Capital Management', ic:'👥', cor:'#e0245e'},
 {id:'abap', nome:'ABAP',  titulo:'Programação ABAP',         ic:'💻', cor:'#8e5cf7'},
 {id:'basis',nome:'Basis', titulo:'Administração do sistema', ic:'🛠️', cor:'#5b6b7a'},
 {id:'grc',  nome:'GRC',   titulo:'Governança, risco e compliance', ic:'🛡️', cor:'#2b8a3e'}
];
var BY={};LIST.forEach(function(m){BY[m.id]=m});
var KEY='tmm-mods';
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
/* escolha: sem nada gravado = MM ativo e único "meu módulo" (quem já usa o app não precisa migrar nada) */
function st(){var s=get(KEY,null)||{};if(!s.ativo||!BY[s.ativo]||!BY[s.ativo].on)s.ativo='mm';s.meus=(s.meus||['mm']).filter(function(id){return BY[id]});if(!s.meus.length)s.meus=['mm'];return s}
function put(s){s.t=Date.now();localStorage.setItem(KEY,JSON.stringify(s))}
function ativo(){return st().ativo}
/* Fundamentos usa as mesmas chaves do MM (as aulas P1..P6 sempre foram do curso de MM) */
function key(base,id){id=id||ativo();var m=BY[id];if(m&&m.chaves)id=m.chaves;return id==='mm'?'tmm-'+base:'tmm-'+id+'-'+base}
var RX=new RegExp('^tmm-('+LIST.filter(function(m){return m.id!=='mm'&&!m.chaves}).map(function(m){return m.id}).join('|')+')-');
function isModKey(k){return RX.test(k)}

/* XP por módulo: tmm-gami guarda o XP do dia (total) e, em xpm, só o dos módulos que não são MM.
   XP de MM = total do dia menos os outros. Assim todo o XP antigo já conta como MM. */
function gami(){return get('tmm-gami',{})||{}}
function xpDia(id){var g=gami(),xp=g.xp||{},xm=g.xpm||{},o={};
 if(id!=='mm'){var m=xm[id]||{};for(var d in m)if(m[d]>0)o[d]=m[d];return o}
 for(var k in xp){var n=xp[k]||0;for(var x in xm)n-=((xm[x]||{})[k]||0);if(n>0)o[k]=n}
 return o}
function xpTotal(id){var o=xpDia(id),t=0;for(var k in o)t+=o[k];return t}

/* Maestria: o quanto a pessoa sabe do módulo (não depende de XP).
   50% aulas concluídas · 25% cartões dominados (caixa 4+) · 25% melhor simulado (até 100%).
   Módulo sem cartões ou sem simulado (ex.: Fundamentos) divide entre o que tem. */
var FAIXAS=[[0,'Iniciante'],[20,'Básico'],[40,'Intermediário'],[65,'Avançado'],[85,'Pronto para a certificação']];
function faixa(p){var f=FAIXAS[0][1];FAIXAS.forEach(function(x){if(p>=x[0])f=x[1]});return f}
function dados(id){
 /* hoje só o MM tem conteúdo carregado; os outros entram quando tiverem curso */
 var cu=curso(id);if(!cu)return null;
 var F=window.FLASH,ls=[];
 cu.modules.forEach(function(m){m.lessons.forEach(function(l){ls.push(String(l.n))})});
 var cards=F&&F.cartoes?F.cartoes.filter(function(c){return c.modulo!=='en'&&deCartao(c)===id}):[];
 return {aulas:ls,cards:cards,prova:!!BY[id].prova};
}
/* partes do curso (módulos do curso.md) que pertencem a cada módulo do app */
/* fora: aulas da parte que ficam em outro módulo; antes: aulas de outra parte que abrem este módulo
   (a P6, sobre a prova C_TS452, é do MM, não dos Fundamentos) */
function curso(id){var C=window.CONTEUDO,m=BY[id||ativo()];if(!C||!C.course||!m||!m.partes)return null;
 var fora=m.fora||[],mods=[];
 C.course.modules.forEach(function(x){if(m.partes.indexOf(+x.n)<0)return;
  var ls=x.lessons.filter(function(l){return fora.indexOf(String(l.n))<0});
  var tt=m.titulos&&m.titulos[x.n];mods.push(ls.length===x.lessons.length&&!tt?x:Object.assign({},x,{lessons:ls},tt?{title:tt}:{}))});
 if(m.antes&&m.antes.length){var ls=[],p0=null;C.course.modules.forEach(function(x){x.lessons.forEach(function(l){if(m.antes.indexOf(String(l.n))>=0){ls.push(l);p0=p0||x}})});
  if(ls.length)mods.unshift(Object.assign({},p0,{title:'Antes de começar: a prova',lessons:ls,extra:true}))}
 return {modules:mods}}
/* de qual módulo é uma aula (pelo número da parte do curso) */
function deAula(n){var C=window.CONTEUDO,r='mm';n=String(n);if(C&&C.course)C.course.modules.forEach(function(x){x.lessons.forEach(function(l){if(String(l.n)===n)LIST.forEach(function(m){if(m.partes&&m.partes.indexOf(+x.n)>=0&&(m.fora||[]).indexOf(n)<0)r=m.id;if((m.antes||[]).indexOf(n)>=0)r=m.id})})});return r}
/* de qual módulo é um cartão: pela aula; inglês de ticket é do MM; sem aula, pela parte do curso */
function deCartao(c){if(c.modulo==='en')return c.m&&c.m!=='g'?c.m:ativo();if(c.aula!=null)return deAula(c.aula);var r='mm';LIST.forEach(function(m){if(m.partes&&m.partes.indexOf(+c.modulo)>=0)r=m.id});return r}
/* número do módulo do curso como o aluno vê: SD usa 101..109 por dentro e mostra 1..9 */
function num(n){n=+n;return n>=100?n%100:n}
/* questões do módulo ativo: as do MM são a C_TS452; os outros têm banco próprio em QUESTOES.mods */
function questoes(id){id=id||ativo();var Q=window.QUESTOES;if(!Q)return null;if(id==='mm')return Q;return (Q.mods&&Q.mods[id])||null}
function sigla(){var m=BY[ativo()];return m.sigla||m.nome}
function maestria(id){
 id=id||ativo();var D=dados(id);
 if(!D)return {id:id,pct:0,faixa:faixa(0),aulas:0,totAulas:0,dom:0,totCards:0,simu:0,vazio:true};
 var done=get(key('done',id),{})||{},srs=(get('tmm-srs',{})||{}).c||{},quiz=get(key('quiz',id),{})||{};
 var na=D.aulas.filter(function(n){return done[n]}).length;
 var dom=D.cards.filter(function(c){var r=srs[c.id];return r&&r.b>=4}).length;
 var best=0;if(D.prova)(quiz.hist||[]).forEach(function(h){if(h.pct>best)best=h.pct});
 var pa=D.aulas.length?na/D.aulas.length:0,pc=D.cards.length?dom/D.cards.length:0,ps=Math.min(best,100)/100;
 /* pesos: aulas 50, cartões 25, simulado 25; o que o módulo não tem sai da conta */
 var w=[[50,pa],[D.cards.length?25:0,pc],[D.prova?25:0,ps]],tw=0,tv=0;w.forEach(function(x){tw+=x[0];tv+=x[0]*x[1]});
 var pct=Math.round(100*tv/tw);
 return {id:id,pct:pct,faixa:faixa(pct),aulas:na,totAulas:D.aulas.length,dom:dom,totCards:D.cards.length,simu:best};
}
/* para o perfil público: {mm:62} só dos módulos da pessoa */
function resumo(){var o={};st().meus.forEach(function(id){if(BY[id].on)o[id]=maestria(id).pct});return o}


/* ---------- telas (fase 2): seletor no topo da Trilha, #/modulos e cartão no Perfil ---------- */
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bar(p,cor){return '<div class="mq-bar"><i style="width:'+p+'%;background:'+cor+'"></i></div>'}
/* botão no topo da Trilha: módulo ativo + maestria */
function recomenda(){var m=BY[ativo()];if(m.base)return '';var f=maestria('fund');if(f.aulas>=f.totAulas||!f.totAulas)return '';
 return '<a class="mq-rec" href="#/modulos" data-fund="1"><span class="mq-ic" style="--mc:#0a6ed1">🧭</span><span class="mq-t"><b>Recomendado antes: Fundamentos</b><small>'+f.aulas+' de '+f.totAulas+' aulas sobre o SAP em geral</small></span><span class="mq-ch" style="--mc:#0a6ed1">Abrir ›</span></a>'}
function pick(){var m=BY[ativo()],q=maestria(m.id);
 return '<a class="mq-pick" href="#/modulos" style="--mc:'+m.cor+'"><span class="mq-ic">'+m.ic+'</span><span class="mq-t"><b>'+esc(m.nome)+'</b><small>Maestria '+q.pct+'% · '+esc(q.faixa)+'</small>'+bar(q.pct,m.cor)+'</span><span class="mq-ch">Trocar ›</span></a>'+recomenda()}
function linha(m,q,act){
 return '<div class="mq-row'+(act?' on':'')+'" style="--mc:'+m.cor+'"><span class="mq-ic">'+m.ic+'</span><span class="mq-t"><b>'+esc(m.nome)+' <small>'+esc(m.titulo)+'</small></b>'+
  (m.on?bar(q.pct,m.cor)+'<small>'+q.pct+'% · '+esc(q.faixa)+' · '+q.aulas+' de '+q.totAulas+' aulas · '+q.dom+' cartões dominados'+(q.simu?' · simulado '+q.simu+'%':'')+'</small>':'<small>Em breve</small>')+'</span></div>'}
/* cartão "Meus módulos" no Perfil */
function perfilCard(){var s=st();
 return '<div class="card"><b>Meus módulos</b>'+
  s.meus.map(function(id){var m=BY[id];return linha(m,maestria(id),id===s.ativo&&s.meus.length>1)}).join('')+'<a class="btn3d ghost w" href="#/modulos">Ver todos os módulos</a></div>'}
function tela(ctx,inicio){
 var s=st(),v=ctx.view;
 ctx.header(inicio?'Bem-vindo!':'Módulos','',!inicio);ctx.nav('curso');
 var h=(inicio?'<div class="card mq-hello"><div>'+(window.Mascote&&Mascote.svg?Mascote.svg('oi',84):'')+'</div><div><b>O que você quer estudar?</b><p class="muted" style="margin:4px 0 0">Marque os módulos que te interessam. Hoje estão abertos os Fundamentos (base de SAP), o MM e o SD; os outros chegam aos poucos e aparecem aqui.</p></div></div>':
  '');
 h+='<div class="card mq-list">'+LIST.map(function(m){var q=maestria(m.id),mine=s.meus.indexOf(m.id)>=0,act=m.id===s.ativo;
  return '<div class="mq-it'+(act?' act':'')+'" style="--mc:'+m.cor+'">'+linha(m,q,act)+
   (m.on?(act?'<span class="mq-tag">Estudando</span>':'<button class="btn3d sm" data-go="'+m.id+'">Estudar</button>'):
    '<button class="btn3d sm'+(mine?'':' ghost')+'" data-int="'+m.id+'">'+(mine?'✓ Quero':'☆ Quero')+'</button>')+'</div>'}).join('')+'</div>';
 if(inicio)h+='<button class="btn3d w" id="mqok">Começar pelos Fundamentos</button><p class="muted" style="text-align:center">6 aulas curtas sobre o SAP em geral. Depois você segue para o MM.</p>';
 v.innerHTML=h;
 if(!get(KEY,null))put(st()); /* já viu a escolha: não mostra de novo */
 var ok=v.querySelector('#mqok');if(ok)ok.onclick=function(){if(!Modulos.setAtivo('fund'))location.hash='#/curso'};
 v.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){Modulos.setAtivo(b.dataset.go);location.hash='#/curso'}});
 v.querySelectorAll('[data-int]').forEach(function(b){b.onclick=function(){var x=st(),id=b.dataset.int,i=x.meus.indexOf(id);if(i>=0)x.meus.splice(i,1);else x.meus.push(id);Modulos.setMeus(x.meus);tela(ctx,inicio)}});
}
/* primeiro acesso: quem nunca escolheu, não tem aula nem XP, vê a escolha uma vez */
function primeiro(){if(get(KEY,null))return false;var g=gami(),t=0;for(var k in (g.xp||{}))t+=g.xp[k];var d=get('tmm-done',{})||{};return !t&&!Object.keys(d).length}

/* sincronização: vale a escolha mais recente */
window.SyncMerge=window.SyncMerge||{};
window.SyncMerge[KEY]=function(a,b){var x={},y={};try{x=JSON.parse(a)||{}}catch(e){}try{y=JSON.parse(b)||{}}catch(e){}return JSON.stringify((y.t||0)>(x.t||0)?y:x)};

window.Modulos={
 list:LIST,get:function(id){return BY[id]||null},
 ativo:ativo,
 setAtivo:function(id){if(!BY[id]||!BY[id].on)return false;var s=st();var mudou=s.ativo!==id;s.ativo=id;if(s.meus.indexOf(id)<0)s.meus.push(id);put(s);try{window.dispatchEvent(new CustomEvent('tmm-mod',{detail:{id:id}}))}catch(e){}if(mudou||location.hash!=='#/curso')location.hash='#/curso';else try{window.dispatchEvent(new HashChangeEvent('hashchange'))}catch(e){}return true},
 meus:function(){return st().meus.slice()},
 setMeus:function(ids){var s=st();s.meus=ids.filter(function(id){return BY[id]});if(!s.meus.length)s.meus=['mm'];if(s.meus.indexOf(s.ativo)<0)s.ativo=s.meus.filter(function(id){return BY[id].on})[0]||'mm';put(s)},
 key:key,isModKey:isModKey,
 num:num,curso:curso,deAula:deAula,deCartao:deCartao,questoes:questoes,sigla:sigla,temProva:function(id){return !!BY[id||ativo()].prova},xpDia:xpDia,xpTotal:xpTotal,maestria:maestria,faixa:faixa,resumo:resumo,
 pick:pick,perfilCard:perfilCard,primeiro:primeiro,
 route:function(h,ctx){tela(ctx,h[1]==='inicio')}
};
})();
