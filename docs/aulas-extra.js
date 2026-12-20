/* Chamado de abertura, resolução, quiz de fim de aula e mapa clicável do ciclo de compras. */
(function(){
'use strict';
var C=window.CONTEUDO;if(!C)return;
var $=function(s,r){return (r||document).querySelector(s)};
var LK={get tk(){return (window.Modulos?Modulos.key('atk'):'tmm-atk')},get qz(){return (window.Modulos?Modulos.key('aquiz'):'tmm-aquiz')},get last(){return (window.Modulos?Modulos.key('last'):'tmm-last')}};
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function save(k,v){localStorage.setItem(k,JSON.stringify(v))}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var lessons=[];C.course.modules.forEach(function(m){m.lessons.forEach(function(l){l.mod=m;lessons.push(l)})});
var byN={};lessons.forEach(function(l){byN[l.n]=l});
function toast(msg){var t=$('#toast');if(!t)return;t.innerHTML='<span>'+msg+'</span>';t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){t.hidden=true},3500)}
function xp(n,why){try{if(window.Gami&&n>0)Gami.addXP(n,why)}catch(e){}}
var PRIO={1:'Muito alta',2:'Alta',3:'Média',4:'Baixa'};

/* ---------- chamado no simulador ---------- */
function frame(){return $('#simv iframe')}
function sendTicket(){
 var f=frame();if(!f||!f.contentWindow)return;
 var n=localStorage.getItem('tmm-sim-livre')?null:load(LK.last,null),l=n!=null&&byN[n];
 var t=l&&l.ticket,done=load(LK.tk,{});
 f.contentWindow.postMessage(t?{cmd:'aulatk',n:l.n,id:t.id,prio:t.prio,who:t.who,txt:t.txt,ok:!!done[l.n]}:{cmd:'aulatk',n:null},'*');
}
function sim(tx,o){
 var f=frame();
 if(location.hash!=='#/sim')location.hash='#/sim';
 var go=function(){var g=frame();if(g)g.contentWindow.postMessage({cmd:'go2',tx:tx,o:o||{}},'*')};
 if(f&&f.dataset.ready)setTimeout(go,50);else pend.push(go);
}
var pend=[];
window.addEventListener('message',function(e){
 var d=e.data||{};
 if(d.sim==='ready'){var f=frame();if(f)f.dataset.ready='1';setTimeout(function(){sendTicket();var p=pend;pend=[];p.forEach(function(fn){fn()})},120)}
 if(d.app==='tk'&&d.n!=null){resolve(d.n,true)}
});
window.addEventListener('hashchange',function(){if(location.hash==='#/sim')setTimeout(sendTicket,150)});
function resolve(n,auto){
 var done=load(LK.tk,{});if(done[n])return;done[n]=Date.now();save(LK.tk,done);
 xp(20,'chamado');
 var l=byN[n];toast('Chamado '+(l&&l.ticket?l.ticket.id:'')+' resolvido'+(auto?' no simulador':'')+'.');
 try{window.dispatchEvent(new CustomEvent('tmm-ticket',{detail:{aula:n}}))}catch(e){}
 var v=$('#aex-tk');if(v&&v.dataset.n==String(n))drawTicket(l,v);
}

/* ---------- tela da aula ---------- */
function drawTicket(l,box){
 var t=l.ticket,ok=!!load(LK.tk,{})[l.n];
 box.className='aex-tk'+(ok?' ok':'');box.dataset.n=l.n;
 box.innerHTML='<div class="aex-tkh"><span class="aex-ic">🎫</span><b>'+esc(t.id)+'</b><span class="aex-pill p'+t.prio+'">'+(PRIO[t.prio]||t.prio)+'</span><span class="aex-st">'+(ok?'✓ Resolvido':'Aberto')+'</span></div>'+
  '<div class="aex-who">Aberto por: '+esc(t.who)+'</div><p class="aex-txt">"'+esc(t.txt)+'"</p>'+
  '<p class="aex-hint">'+(ok?'Você resolveu este chamado. Confira a resolução no fim da aula.':'Estude a aula e resolva o caso no simulador: o chamado vai junto e fecha sozinho quando o sistema mostrar o caso resolvido.')+'</p>'+
  (ok?'':'<button class="btn w" id="aex-go">🖥️ Resolver no simulador</button>');
 var g=$('#aex-go',box);if(g)g.onclick=function(){var p=$('#prat');if(p)p.click();else location.hash='#/sim'};
}
function shuffle(n,len,salt){var a=[];for(var i=0;i<len;i++)a.push(i);var s=0,k=String(n)+salt;for(var j=0;j<k.length;j++)s=(s*31+k.charCodeAt(j))>>>0;for(var i2=len-1;i2>0;i2--){s=(s*1103515245+12345)>>>0;var r=s%(i2+1),x=a[i2];a[i2]=a[r];a[r]=x}return a}
function drawQuiz(l,box){
 var Q=l.quiz,st={i:0,ok:0,ans:null,wrong:[],round:(load(LK.qz,{})[l.n]||{}).tries||0};
 function q(){
  if(st.i>=Q.length)return end();
  var x=Q[st.i],ord=shuffle(l.n,x.opts.length,st.i+'.'+st.round);
  box.innerHTML='<div class="aex-qh"><b>Quiz da aula</b><span>Pergunta '+(st.i+1)+' de '+Q.length+'</span></div><div class="aex-bar"><i style="width:'+(st.i*100/Q.length)+'%"></i></div>'+
   '<p class="aex-q">'+x.q+'</p><div class="aex-opts">'+ord.map(function(k){return '<button data-k="'+k+'">'+x.opts[k]+'</button>'}).join('')+'</div><div class="aex-fb" hidden></div>';
  box.querySelector('.aex-opts').onclick=function(e){
   var b=e.target.closest('button');if(!b||st.ans!=null)return;st.ans=+b.dataset.k;var right=st.ans===x.a;if(right)st.ok++;else st.wrong.push(st.i);
   [].forEach.call(box.querySelectorAll('.aex-opts button'),function(o){var k=+o.dataset.k;o.disabled=true;if(k===x.a)o.className='r';else if(k===st.ans)o.className='w'});
   var fb=$('.aex-fb',box);fb.hidden=false;fb.className='aex-fb '+(right?'r':'w');
   fb.innerHTML='<b>'+(right?'Isso aí!':'Não foi dessa vez.')+'</b> '+x.exp+'<button class="btn w" id="aex-nx">'+(st.i+1<Q.length?'Próxima':'Ver resultado')+'</button>';
   $('#aex-nx',box).onclick=function(){st.i++;st.ans=null;q()};
  };
 }
 function end(){
  var all=load(LK.qz,{}),prev=all[l.n]||{},best=Math.max(prev.best||0,st.ok);
  all[l.n]={acertos:st.ok,total:Q.length,best:best,tries:(prev.tries||0)+1,at:Date.now(),wrong:st.wrong};save(LK.qz,all);
  xp(10*st.ok,'quiz');
  try{window.dispatchEvent(new CustomEvent('tmm-quiz',{detail:{aula:l.n,acertos:st.ok,total:Q.length}}))}catch(e){}
  var msg=st.ok===Q.length?'Gabaritou! 🎉':st.ok>=2?'Mandou bem.':'Vale revisar a aula e tentar de novo.';
  box.innerHTML='<div class="aex-qh"><b>Quiz da aula</b><span>Concluído</span></div><div class="aex-res"><div class="aex-big">'+st.ok+'/'+Q.length+'</div><p>'+msg+'</p><p class="aex-muted">Melhor resultado: '+best+'/'+Q.length+'</p></div><button class="btn sec w" id="aex-re">Refazer o quiz</button>';
  $('#aex-re',box).onclick=function(){st={i:0,ok:0,ans:null,wrong:[],round:(all[l.n]||{}).tries||0};q()};
 }
 var prev=load(LK.qz,{})[l.n];
 if(prev){box.innerHTML='<div class="aex-qh"><b>Quiz da aula</b><span>Feito</span></div><p>Último resultado: <b>'+prev.acertos+'/'+prev.total+'</b> (melhor '+(prev.best||prev.acertos)+'/'+prev.total+').</p><button class="btn sec w" id="aex-st">Refazer o quiz</button>';$('#aex-st',box).onclick=q}
 else{box.innerHTML='<div class="aex-qh"><b>Quiz da aula</b><span>'+Q.length+' perguntas</span></div><p class="aex-muted">Três perguntas rápidas, com explicação em cada resposta.</p><button class="btn w" id="aex-st">Começar o quiz</button>';$('#aex-st',box).onclick=q}
}
function render(l,view){
 if(!l)return;
 var prose=$('.prose',view);if(!prose)return;
 if(l.ticket){var tb=document.createElement('div');tb.id='aex-tk';prose.parentNode.insertBefore(tb,prose);drawTicket(l,tb)}
 var after=prose.nextSibling,wrap=document.createElement('div');wrap.className='aex-end';
 if(l.resolucao){
  var ok=!!load(LK.tk,{})[l.n];
  var auto=!!(l.ticket);
  wrap.innerHTML+='<details class="aex-rs"><summary>🔎 Resolução do chamado'+(l.ticket?' '+esc(l.ticket.id):'')+'</summary><div class="prose">'+l.resolucao+'</div>'+
   (ok?'':'<button class="btn sec w" id="aex-mk">Marcar chamado como resolvido</button>')+'</details>';
 }
 if(l.quiz&&l.quiz.length)wrap.innerHTML+='<div class="aex-qz card" id="aex-qz"></div>';
 prose.parentNode.insertBefore(wrap,after);
 var mk=$('#aex-mk',wrap);if(mk)mk.onclick=function(){resolve(l.n,false);mk.remove()};
 if(l.quiz&&l.quiz.length)drawQuiz(l,$('#aex-qz',wrap));
}

/* ---------- mapa do ciclo de compras ---------- */
var TABS0=['MARA','MAKT','MARC','MARD','MBEW','LFA1','EINE','EORD','EBAN','EKKO','EKPO','EKBE','MATDOC','MSEG','MKPF','RKPF','RESB','RBKP','RSEG','BKPF','ACDOCA','BSEG','J_1BNFDOC','J_1BNFLIN','J_1BNFSTX','T030','MARV','CDHDR','CDPOS','IKPF','ISEG','MCHA','MCHB','BSIK','BSAK'];
var MAP0=[
 {k:'md',ic:'🗂️',t:'Dados mestres',d:'Material, fornecedor e info record alimentam todo o ciclo.',a:['4','5','6'],tx:['MM03','MM01','BP','XK03','ME13'],tb:['MARA','MARC','MBEW','LFA1','EINE'],side:1},
 {k:'nec',ic:'📝',t:'1. Necessidade',d:'Alguém (ou o MRP) diz que precisa comprar: nasce a requisição.',a:['7','13'],tx:['ME51N','ME53N','ME5A','MD04','MD01N'],tb:['EBAN','RESB']},
 {k:'fonte',ic:'🔍',t:'2. Fonte de suprimento',d:'De quem e a que preço: info record, lista de fontes, contrato, cotas.',a:['6','9','10'],tx:['ME57','ME59N','ME33K','MEQ1','ME01'],tb:['EORD','EINE','EKKO']},
 {k:'ped',ic:'🧾',t:'3. Pedido de compra',d:'O compromisso com o fornecedor: preço, prazo, código de imposto.',a:['8','12'],tx:['ME21N','ME22N','ME23N','ME2M','ME9F'],tb:['EKKO','EKPO','CDHDR','CDPOS']},
 {k:'lib',ic:'✅',t:'4. Liberação',d:'Acima do limite, o pedido espera aprovação no sistema.',a:['11'],tx:['ME29N','ME28','ME54N'],tb:['EKKO','EBAN']},
 {k:'em',ic:'📦',t:'5. Entrada de mercadoria',d:'A MIGO recebe: documento de material e lançamento D Estoque / C GR/IR.',a:['14','16'],tx:['MIGO','MB51','MMBE'],tb:['MATDOC','MSEG','EKBE','MARD']},
 {k:'est',ic:'🏭',t:'6. Estoque e inventário',d:'Saídas, reservas, transferências, inventário e fechamento do período.',a:['15','17','18'],tx:['MB21','MI01','MI07','MB52','MB5B','MMRV'],tb:['MARD','MBEW','RESB','IKPF','ISEG','MARV']},
 {k:'fat',ic:'💰',t:'7. Fatura e nota fiscal',d:'A MIRO confere pedido x entrada x fatura e grava a NF; IBS/CBS aparecem aqui.',a:['19','20','22','23','23B','23C'],tx:['MIRO','MIR4','MRBR','MR8M','J1B3N','J1BNFE'],tb:['RBKP','RSEG','J_1BNFDOC','J_1BNFLIN','J_1BNFSTX']},
 {k:'cont',ic:'📒',t:'8. Contabilidade',d:'Cada movimento acha sua conta pela OBYC; a GR/IR fecha entrada x fatura.',a:['21','29'],tx:['FB03','FBL3N','OBYC','MR11','CKM3','MR21'],tb:['BKPF','ACDOCA','BSEG','T030']},
 {k:'pag',ic:'🏦',t:'9. Pagamento (FI)',d:'A fatura vira partida em aberto do fornecedor e o F110 paga.',a:['29'],tx:['F110','FBL1N','FBRA'],tb:['BSIK','BSAK']},
 {k:'sup',ic:'🛠️',t:'Suporte: onde investigar',d:'Ferramentas que valem para qualquer etapa quando algo dá errado.',a:['24','25','26','27','28','30'],tx:['SE16N','SE11','SU53','ST22','SLG1','SM13','SE91','SE09','STMS'],tb:[],side:1}
];
/* ciclo de vendas (SD) */
var TABS_SD=['KNA1','KNB1','KNVV','MVKE','A304','A305','A004','A307','VBAK','VBAP','VBEP','VBKD','VBFA','PRCD_ELEMENTS','KONV','LIKP','LIPS','MATDOC','VBRK','VBRP','BKPF','ACDOCA','C001','UKMBP_CMS_SGM','KNKK','J_1BNFDOC','J_1BNFLIN','J_1BNFSTX','TVAK','TVAP','TVFK'];
var MAP_SD=[
 {k:'md',ic:'🗂️',t:'Dados mestres',d:'Cliente (BP), material com visões de vendas e registros de condição.',a:['S4','S5','S6'],tx:['BP','VK13','VK11','MM03'],tb:['KNA1','KNVV','MVKE','A305'],side:1},
 {k:'pre',ic:'📝',t:'1. Pré-venda',d:'Cotação com validade; a ordem nasce com referência a ela.',a:['S7'],tx:['VA21','VA23'],tb:['VBAK','VBAP']},
 {k:'ord',ic:'🧾',t:'2. Ordem do cliente',d:'Preço, disponibilidade, incompletude, bloqueios e crédito.',a:['S3','S8','S9','S10','S11'],tx:['VA01','VA02','VA03','VA05','V.02'],tb:['VBAK','VBAP','VBEP','VBKD','TVAK','TVAP']},
 {k:'prc',ic:'🏷️',t:'3. Preço',d:'Técnica de condições: procedimento, sequência de acesso, registros.',a:['S12','S13','S14'],tx:['VK11','VK12','VK13'],tb:['PRCD_ELEMENTS','A304','A305','A004','A307']},
 {k:'cred',ic:'🛡️',t:'4. Crédito',d:'Exposição x limite; acima do limite a ordem fica bloqueada.',a:['S18'],tx:['VKM1','UKM_BP'],tb:['UKMBP_CMS_SGM']},
 {k:'rem',ic:'🚚',t:'5. Remessa e saída',d:'Picking e saída 601: baixa estoque e lança o custo.',a:['S15','S16','S17'],tx:['VL01N','VL02N','VL03N','VL09','MB51'],tb:['LIKP','LIPS','MATDOC']},
 {k:'fat',ic:'💰',t:'6. Faturamento',d:'Fatura com base na remessa; estorno, crédito, débito e devolução.',a:['S19','S20','S22','S23'],tx:['VF01','VF03','VF04','VF11'],tb:['VBRK','VBRP','VBFA','TVFK']},
 {k:'cont',ic:'📒',t:'7. Contabilidade',d:'A VKOA acha a conta de receita; erro aparece na VFX3.',a:['S21'],tx:['VKOA','VFX3','FB03','FBL5N'],tb:['C001','BKPF','ACDOCA']},
 {k:'nf',ic:'🇧🇷',t:'8. Nota fiscal de saída',d:'A fatura gera a NF-e: CFOP, impostos e IBS/CBS.',a:['S26','S27'],tx:['J1BNFE','J1B3N','J1BTAX'],tb:['J_1BNFDOC','J_1BNFLIN','J_1BNFSTX']},
 {k:'sup',ic:'🛠️',t:'Suporte: onde investigar',d:'Fluxo de documentos, tabelas e o roteiro de chamado.',a:['S28','S29','S30'],tx:['VA05','SE16N','VFX3','VKM1','V.02'],tb:['VBFA'],side:1}
];
function mapa(view,h){
 var isSD=window.Modulos&&Modulos.ativo()==='sd',MAP=isSD?MAP_SD:MAP0,TABS=isSD?TABS_SD:TABS0;
 h.header(isSD?'Mapa do ciclo de vendas':'Mapa do ciclo de compras','Toque numa etapa',true);h.nav('curso');
 var done=load((window.Modulos?Modulos.key('done'):'tmm-done'),{}),tk=load(LK.tk,{});
 function chip(n){var l=byN[n];if(!l)return '';return '<a class="aex-chip'+(done[l.n]?' ok':'')+'" href="#/aula/'+l.n+'">'+(done[l.n]?'✓ ':'')+'Aula '+l.n+'<small>'+esc(l.title)+'</small></a>'}
 function node(x,i){
  var prog=x.a.filter(function(n){return byN[n]&&done[byN[n].n]}).length;
  return '<div class="aex-node'+(x.side?' side':'')+'" data-k="'+x.k+'"><button class="aex-nh"><span class="aex-ic">'+x.ic+'</span><span class="aex-nt"><b>'+x.t+'</b><small>'+x.d+'</small></span><span class="aex-np">'+prog+'/'+x.a.length+'</span></button>'+
   '<div class="aex-nb" hidden><h4>Aulas</h4><div class="aex-chips">'+x.a.map(chip).join('')+'</div>'+
   '<h4>Transações</h4><div class="aex-tx">'+x.tx.map(function(t){return '<button class="tx" data-tx="'+t+'">'+t+'</button>'}).join('')+'</div>'+
   (x.tb.length?'<h4>Tabelas</h4><div class="aex-tx">'+x.tb.map(function(t){return TABS.indexOf(t)>=0?'<button class="aex-tb" data-tb="'+t+'">'+t+'</button>':'<span class="aex-tb off">'+t+'</span>'}).join('')+'</div><p class="aex-muted">Tabela abre na SE16N do simulador.</p>':'')+
   '</div></div>';
 }
 var main=MAP.filter(function(x){return !x.side}),side=MAP.filter(function(x){return x.side});
 view.innerHTML='<p class="aex-muted" style="margin:2px 0 12px">'+(isSD?'Da cotação ao recebimento':'Do pedido ao pagamento')+': toque numa etapa para ver as aulas, abrir as transações no simulador ou consultar as tabelas.</p>'+
  node(side[0])+'<div class="aex-flow">'+main.map(function(x,i){return node(x,i)+(i<main.length-1?'<div class="aex-arrow">↓</div>':'')}).join('')+'</div>'+node(side[1]);
 view.onclick=function(e){
  var hb=e.target.closest('.aex-nh');if(hb){var b=hb.nextElementSibling;b.hidden=!b.hidden;hb.parentNode.classList.toggle('open',!b.hidden);return}
  var t=e.target.closest('.aex-tb[data-tb]');if(t){sim('SE16N',{tab:t.dataset.tb});return}
 };
}
function clearMapClick(){var v=$('#view');if(v&&!/^#\/mapa/.test(location.hash))v.onclick=null}
window.addEventListener('hashchange',clearMapClick);
window.AulaExtra={render:render,mapa:mapa,resolve:resolve};
/* o app.js já desenhou a primeira tela antes deste arquivo carregar */
if(/^#\/(aula|mapa)/.test(location.hash))window.dispatchEvent(new HashChangeEvent('hashchange'));
})();
