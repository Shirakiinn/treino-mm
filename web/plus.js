/* Missões do dia, Mapa das tabelas e Prova prática cronometrada.
   Missões: 3 por dia (sorteadas pela data), contadas pelos eventos 'tmm-xp'. Guarda em 'tmm-mis'.
   Prova prática: tarefas de QUESTOES.tarefas com cronômetro. Guarda em tmm-pp (ou tmm-<módulo>-pp, via Modulos.key).
   Rotas: #/missoes, #/tabelas[/TABELA], #/pratica[/nova/<modo>|/prova|/res/<i>] */
(function(){
'use strict';
var ctx=null;
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function day(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function save(k,v){localStorage.setItem(k,JSON.stringify(v))}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}

/* ================= Missões do dia ================= */
var POOL=[
 [{id:'cart',ic:'🧠',t:'Revise {n} cartões',m:'cartao',n:15,go:'#/revisar'},
  {id:'ses',ic:'🃏',t:'Termine {n} sessões de revisão',m:'sessao',n:2,go:'#/revisar'},
  {id:'cart2',ic:'🧠',t:'Revise {n} cartões',m:'cartao',n:25,go:'#/revisar'}],
 [{id:'aula',ic:'📘',t:'Conclua {n} aula',m:'aula',n:1,go:'#/curso'},
  {id:'quiz',ic:'✅',t:'Acerte {n} perguntas de quiz das aulas',m:'quiz',n:3,go:'#/curso'},
  {id:'cap',ic:'📖',t:'Leia {n} capítulo da apostila',m:'capitulo',n:1,go:'#/apostila'},
  {id:'chm',ic:'🎫',t:'Resolva {n} chamado no simulador',m:'chamado',n:1,go:'#/curso'}],
 [{id:'tre',ic:'🎯',t:'Acerte {n} questões no treino por tema',m:'treino',n:5,go:'#/provas'},
  {id:'xp',ic:'⚡',t:'Ganhe {n} XP hoje',m:'*',n:60,go:'#/curso'},
  {id:'xp2',ic:'⚡',t:'Ganhe {n} XP hoje',m:'*',n:100,go:'#/curso'},
  {id:'ppt',ic:'⏱️',t:'Marque {n} critérios numa prova prática',m:'pratica',n:3,go:'#/pratica'}]
];
var BONUS=15,BONUS_ALL=30;
/* missões que dependem de prova (treino, prova prática) ou da apostila só são sorteadas no módulo que tem isso */
function todays(){var d=day(),h=hash(d),M=window.Modulos,ex=[];
 if(M&&!M.temProva())ex=ex.concat(['tre','ppt']);if(M&&M.ativo()!=='mm'&&!(window.CONTEUDO&&CONTEUDO.books&&CONTEUDO.books[M.ativo()]))ex.push('cap');
 return POOL.map(function(g,i){var gg=g.filter(function(m){return ex.indexOf(m.id)<0});return gg[(h>>>(i*5))%gg.length]})}
function mst(){var s=load('tmm-mis',null),d=day();if(!s||s.day!==d)s={day:d,c:{},done:{},all:false};s.c=s.c||{};s.done=s.done||{};return s}
function txt(m){return m.t.replace('{n}',m.n)}
function list(){var s=mst();return todays().map(function(m){var c=Math.min(m.n,s.c[m.id]||0);var go=m.go;if(go==='#/curso'&&/^(aula|quiz|chm)$/.test(m.id)&&window.__nextLesson){var nx=window.__nextLesson();if(nx)go='#/aula/'+nx.n}return {id:m.id,ic:m.ic,t:txt(m),c:c,n:m.n,ok:!!s.done[m.id],go:go}})}
var busy=false;
window.addEventListener('tmm-xp',function(e){var d=e.detail||{};bump(d.motivo,d.xp)});
function bump(motivo,xp,fake){
 var d={motivo:motivo,xp:xp};if(busy||!d.xp||d.motivo==='missao')return;
 var s=mst(),ms=todays(),fin=[];
 ms.forEach(function(m){if(s.done[m.id])return;var inc=0;
  if(m.m==='*')inc=fake?0:d.xp;else if(m.m===d.motivo)inc=d.motivo==='quiz'?Math.round(d.xp/10):1;
  if(!inc)return;s.c[m.id]=(s.c[m.id]||0)+inc;if(s.c[m.id]>=m.n){s.done[m.id]=Date.now();fin.push(m)}});
 save('tmm-mis',s);
 if(!fin.length)return;
 var all=!s.all&&ms.every(function(m){return s.done[m.id]});if(all){s.all=true;save('tmm-mis',s)}
 setTimeout(function(){busy=true;try{
  fin.forEach(function(m){if(window.Gami)Gami.addXP(BONUS,'missao')});
  if(all&&window.Gami)Gami.addXP(BONUS_ALL,'missao');
 }finally{busy=false}
  toastMis(fin,all);
  var c=document.getElementById('miscard');if(c)c.outerHTML=card();
 },350);
}
function toastMis(fin,all){
 var x=document.createElement('div');x.className='misdone';
 x.innerHTML='<b>'+(all?'🏆 Todas as missões de hoje!':'🎉 Missão cumprida!')+'</b><span>'+esc(all?'+'+(BONUS*fin.length+BONUS_ALL)+' XP de bônus':txt(fin[0])+' · +'+BONUS+' XP')+'</span>';
 document.body.appendChild(x);setTimeout(function(){x.classList.add('out')},2600);setTimeout(function(){x.remove()},3100);
}
function card(){
 var L=list(),nd=L.filter(function(m){return m.ok}).length;
 return '<div class="card mis" id="miscard"><div class="mis-h"><b>Missões do dia</b><span class="mis-c'+(nd===3?' all':'')+'">'+nd+'/3</span></div>'+
  L.map(function(m){var p=Math.round(100*m.c/m.n);return '<a class="mis-r'+(m.ok?' ok':'')+'" href="'+m.go+'"><span class="mis-i">'+m.ic+'</span><span class="mis-t"><span>'+esc(m.t)+'</span><span class="mis-b"><i style="width:'+p+'%"></i></span></span><span class="mis-n">'+(m.ok?'✓':m.c+'/'+m.n)+'</span></a>'}).join('')+
  '<p class="mis-f">'+(nd===3?'Volte amanhã para missões novas.':'+'+BONUS+' XP por missão e +'+BONUS_ALL+' XP se fizer as 3.')+'</p></div>';
}

/* ================= Cartão do dia (widget) ================= */
function cardDay(){
 if(!window.Flash||!Flash.cards)return null;var all=Object.keys(Flash.cards).map(function(k){return Flash.cards[k]}).filter(function(c){return c.tipo!=='ingles'});
 if(!all.length)return null;var c=all[hash('c'+day())%all.length];
 return {id:c.id,f:String(c.frente).slice(0,90),b:String(c.verso).slice(0,180)};
}
var TIPO={tx:'Transação',tabela:'Tabela',erro:'Erro comum',conceito:'Conceito',ingles:'Inglês'};
// fila de cartões do widget: o do dia primeiro, depois outros 7 (iguais o dia todo)
function cardsW(){
 if(!window.Flash||!Flash.cards)return [];var all=Object.keys(Flash.cards).map(function(k){return Flash.cards[k]}).filter(function(c){return c.tipo!=='ingles'});
 if(!all.length)return [];var o=[],h=hash('c'+day());
 for(var i=0;i<8&&i<all.length;i++){var c=all[(h+i*37)%all.length];if(o.some(function(x){return x.id===c.id}))continue;o.push({id:c.id,f:String(c.frente).slice(0,90),b:String(c.verso).slice(0,180),t:TIPO[c.tipo]||''})}
 return o;
}
function widget(){var L=list(),cd=cardDay();if(cd){var x=Flash.cards[cd.id];cd.t=x?TIPO[x.tipo]||'':''}return {mis:L.map(function(m){return {t:m.t,c:m.c,n:m.n,ok:m.ok}}),card:cd,cards:cardsW()}}

/* ================= Mapa das tabelas ================= */
var LANES0=[
 ['Dados mestres','🧱',['MARA','MAKT','MARC','MARD','MBEW','LFA1','EINE','EORD']],
 ['Compras','🛒',['EBAN','EKKO','EKPO','EKBE']],
 ['Estoque','📦',['MATDOC','MKPF','RESB','MCHB','MCH1']],
 ['Fatura e pagamento','🧾',['RBKP','RSEG','BSIK','BSAK']],
 ['Contabilidade','💰',['BKPF','ACDOCA','T030']],
 ['Nota fiscal (Brasil)','🇧🇷',['J_1BNFDOC','J_1BNFLIN','J_1BNFSTX']],
 ['Configuração e auditoria','⚙️',['T001W','T001L','T156','MARV','CDHDR','CDPOS']]
];
var LINKS0=[
 ['MARA','MAKT','MATNR'],['MARA','MARC','MATNR'],['MARC','MARD','MATNR + WERKS'],['MARC','MBEW','MATNR + BWKEY (= centro)'],['MARC','T001W','WERKS'],
 ['MARD','T001L','WERKS + LGORT'],['LFA1','EINE','LIFNR'],['MARA','EINE','MATNR'],['MARC','EORD','MATNR + WERKS'],['EORD','LFA1','LIFNR'],
 ['EBAN','EKPO','EBELN (pedido gerado)'],['EBAN','MARA','MATNR'],['EKKO','EKPO','EBELN'],['EKKO','LFA1','LIFNR'],['EKPO','MARA','MATNR'],
 ['EKPO','EKBE','EBELN + EBELP'],['EKBE','MATDOC','BELNR = MBLNR (VGABE 1, entrada)'],['EKBE','RBKP','BELNR (VGABE 2, fatura)'],
 ['MATDOC','MKPF','MBLNR (ECC)'],['MATDOC','T156','BWART'],['MATDOC','MARD','MATNR + WERKS + LGORT (estoque)'],['MATDOC','MCHB','MATNR + CHARG'],
 ['MCHB','MCH1','MATNR + CHARG'],['RESB','MATDOC','RSNUM'],['RBKP','RSEG','BELNR + GJAHR'],['RSEG','EKPO','EBELN + EBELP'],
 ['RBKP','BSIK','LIFNR + BELNR (em aberto)'],['BSIK','BSAK','compensação (AUGBL)'],['RBKP','BKPF','AWKEY = BELNR + GJAHR'],
 ['MATDOC','BKPF','AWKEY = MBLNR + ano'],['BKPF','ACDOCA','BUKRS + BELNR + GJAHR'],['MBEW','T030','BKLAS (classe de avaliação)'],
 ['T030','ACDOCA','KTOSL → conta (RACCT)'],['RBKP','J_1BNFDOC','REFKEY da nota = fatura'],['J_1BNFDOC','J_1BNFLIN','DOCNUM'],
 ['J_1BNFLIN','J_1BNFSTX','DOCNUM + ITMNUM'],['J_1BNFLIN','MARA','MATNR'],['EKKO','CDHDR','OBJECTID = EBELN (classe EINKBELEG)'],
 ['CDHDR','CDPOS','OBJECTCLAS + OBJECTID + CHANGENR'],['MARV','MATDOC','período aberto para lançar (MMRV)']
];
var PATHS0=[
 {id:'fat',t:'Fatura não bate com o pedido',ts:['EKKO','EKPO','EKBE','RBKP','RSEG'],d:'Veja o pedido (EKKO/EKPO), o histórico no EKBE (VGABE 1 = entrada, 2 = fatura) e compare quantidade e valor com a fatura em RBKP/RSEG. Se a fatura passou da tolerância, RBKP fica com bloqueio.'},
 {id:'est',t:'Estoque divergente',ts:['MARD','MATDOC','T156','MBEW','ACDOCA'],d:'MARD mostra o saldo; MATDOC tem cada movimento (BWART em T156). O valor do estoque está no MBEW e o lançamento contábil no ACDOCA.'},
 {id:'nf',t:'Imposto errado na nota',ts:['RBKP','J_1BNFDOC','J_1BNFLIN','J_1BNFSTX'],d:'A partir da fatura (RBKP), ache a nota fiscal (J_1BNFDOC), os itens (CFOP e NCM em J_1BNFLIN) e os impostos por item em J_1BNFSTX (ICMS, IPI, PIS, COFINS, IBS, CBS).'},
 {id:'cta',t:'Conta contábil errada na entrada',ts:['MATDOC','MBEW','T030','ACDOCA'],d:'O movimento (MATDOC) usa a classe de avaliação do material (MBEW-BKLAS); a OBYC (T030) diz qual conta recebe cada chave (BSX, WRX...). Confira a linha em ACDOCA.'},
 {id:'mod',t:'Quem mudou o pedido?',ts:['EKKO','CDHDR','CDPOS'],d:'CDHDR guarda quem e quando (classe EINKBELEG, OBJECTID = número do pedido); CDPOS guarda o campo, o valor antigo e o novo.'},
 {id:'pag',t:'Fornecedor diz que não recebeu',ts:['RBKP','BSIK','BSAK','BKPF'],d:'Fatura lançada (RBKP) vira partida em aberto (BSIK). Paga, ela vai para BSAK com o documento de compensação (AUGBL). O documento contábil está em BKPF.'},
 {id:'def',t:'Déficit de estoque (M7 021)',ts:['MARD','MCHB','MATDOC','T156'],d:'O saldo livre está no MARD (LABST); com lote, no MCHB. Veja na MATDOC quem consumiu e com qual movimento (T156). Muitas vezes o estoque existe, mas em bloqueado, qualidade ou outro depósito.'},
 {id:'grir',t:'Conta GR/IR não fecha',ts:['EKBE','RBKP','ACDOCA','BSIK'],d:'Compare entradas e faturas do item no EKBE: quantidade recebida e faturada têm que bater. A diferença fica na conta WRX do ACDOCA até a fatura, um ajuste (MR11) ou um estorno.'},
 {id:'mrp',t:'Material sem fonte / não existe no centro',ts:['MARA','MARC','EORD','EINE','LFA1'],d:'Material sem MARC não existe no centro. A lista de fontes (EORD) e o registro info (EINE) dizem de quem comprar e por quanto.'}
];
/* SD: mesmas telas, outras tabelas */
var LANES_SD=[
 ['Dados mestres','🧱',['KNA1','KNB1','KNVV','MARA','MVKE']],
 ['Preço','🏷️',['A304','A305','KONP','PRCD_ELEMENTS']],
 ['Vendas','🛒',['VBAK','VBAP','VBEP','VBKD']],
 ['Remessa','🚚',['LIKP','LIPS','MATDOC']],
 ['Fatura e contabilidade','🧾',['VBRK','VBRP','C001','BKPF','ACDOCA']],
 ['Fluxo e crédito','🔗',['VBFA','UKMBP_CMS_SGM']],
 ['Nota fiscal (Brasil)','🇧🇷',['J_1BNFDOC','J_1BNFLIN','J_1BNFSTX']],
 ['Configuração','⚙️',['TVAK','TVAP','TVFK']]
];
var LINKS_SD=[
 ['KNA1','KNB1','KUNNR'],['KNA1','KNVV','KUNNR'],['KNVV','VBAK','KUNNR + área de vendas'],['MARA','MVKE','MATNR'],['MVKE','VBAP','MATNR + VKORG + VTWEG (MTPOS → PSTYV)'],
 ['A305','KONP','KNUMH'],['A304','KONP','KNUMH'],['KONP','PRCD_ELEMENTS','KNUMH (registro usado)'],['VBAK','PRCD_ELEMENTS','KNUMV'],
 ['VBAK','VBAP','VBELN'],['VBAP','VBEP','VBELN + POSNR'],['VBAK','VBKD','VBELN'],['VBAK','TVAK','AUART'],['VBAP','TVAP','PSTYV'],
 ['VBAP','LIPS','VGBEL + VGPOS'],['LIKP','LIPS','VBELN'],['LIKP','MATDOC','XBLNR/LE_VBELN (saída 601)'],
 ['LIPS','VBRP','VGBEL + VGPOS'],['VBRK','VBRP','VBELN'],['VBRK','TVFK','FKART'],['VBRP','VBAP','AUBEL + AUPOS'],
 ['VBRK','BKPF','AWKEY = VBELN (AWTYP VBRK)'],['BKPF','ACDOCA','BUKRS + BELNR + GJAHR'],['C001','ACDOCA','KTGRD + KTGRM + KVSL → conta'],['KNVV','C001','KTGRD'],['MVKE','C001','KTGRM'],
 ['VBFA','VBAK','VBELV (anterior)'],['VBFA','LIKP','VBELN (seguinte)'],['VBFA','VBRK','VBELN (seguinte)'],['KNA1','UKMBP_CMS_SGM','PARTNER = KUNNR'],
 ['VBRK','J_1BNFDOC','REFKEY da nota = fatura'],['J_1BNFDOC','J_1BNFLIN','DOCNUM'],['J_1BNFLIN','J_1BNFSTX','DOCNUM + ITMNUM']
];
var PATHS_SD=[
 {id:'ord',t:'Ordem não vai para remessa',ts:['VBAK','VBAP','VBEP','UKMBP_CMS_SGM'],d:'Na VBAK veja status de crédito (CMGST), bloqueio de remessa (LIFSK) e incompletude; na VBAP, motivo de recusa (ABGRU); na VBEP, se há quantidade confirmada. Crédito: limite no UKMBP_CMS_SGM.'},
 {id:'fat',t:'Remessa não foi faturada',ts:['LIKP','VBFA','VBAK','VBRK'],d:'LIKP mostra se a saída foi lançada (WBSTK). A VBFA diz se já existe fatura. Na VBAK da ordem, veja o bloqueio de faturamento (FAKSK).'},
 {id:'cta',t:'Fatura sem documento contábil',ts:['VBRK','KNVV','MVKE','C001'],d:'VBRK-RFBSK diferente de C indica problema na transferência. A conta vem da C001 (VKOA) pelo grupo do cliente (KNVV-KTGRD), do material (MVKE-KTGRM) e da chave de conta.'},
 {id:'prc',t:'Preço errado na ordem',ts:['VBAK','PRCD_ELEMENTS','KONP','A305'],d:'PRCD_ELEMENTS (KONV no ECC) guarda as condições do documento com o registro usado (KNUMH). Volte ao KONP e à tabela de condição para ver validade e chave.'},
 {id:'nf',t:'Imposto ou CFOP errado na NF',ts:['VBRK','J_1BNFDOC','J_1BNFLIN','J_1BNFSTX'],d:'Da fatura (VBRK) ache a NF (J_1BNFDOC), os itens com CFOP e NCM (J_1BNFLIN) e os impostos por item (J_1BNFSTX), inclusive IBS e CBS.'},
 {id:'flx',t:'De que ordem veio esta fatura?',ts:['VBRK','VBRP','LIPS','VBAP'],d:'VBRP-AUBEL guarda a ordem e VGBEL a remessa de cada item faturado; ou siga a VBFA de trás para frente.'}
];
var EXTRA_SD={KONP:'Itens do registro de condição: montante, unidade, escala.',MARA:'Dados gerais do material.'};
var LANES=LANES0,LINKS=LINKS0,PATHS=PATHS0,MMOD=null;
var EXTRA={MAKT:'Texto breve do material por idioma (SPRAS).',RKPF:'Cabeçalho da reserva.',T001W:'Centros (WERKS) e a área de avaliação (BWKEY).',T001L:'Depósitos de cada centro.',IKPF:'Cabeçalho do documento de inventário.',ISEG:'Itens do inventário.',MCH1:'Lote no nível material: vencimento, fornecedor.',MCHB:'Estoque por lote e depósito.'};
var TAB=null;
function tabs(){if(TAB)return TAB;TAB={};((window.CONSULTA&&CONSULTA.tab)||[]).forEach(function(t){TAB[t.k]=t});return TAB}
function nb(k){var r=[];LINKS.forEach(function(l){if(l[0]===k)r.push([l[1],l[2]]);else if(l[1]===k)r.push([l[0],l[2]])});return r}
var msel=null,mpath=null;
function mapa(h){
 var md=window.Modulos&&Modulos.ativo()==='sd'?'sd':'mm';if(md!==MMOD){MMOD=md;msel=null;mpath=null;LANES=md==='sd'?LANES_SD:LANES0;LINKS=md==='sd'?LINKS_SD:LINKS0;PATHS=md==='sd'?PATHS_SD:PATHS0;if(md==='sd')Object.keys(EXTRA_SD).forEach(function(k){if(!EXTRA[k])EXTRA[k]=EXTRA_SD[k]})}
 ctx.header('Mapa das tabelas','',true);ctx.nav('mais');
 if(h[1]&&tabs()[h[1]])msel=h[1];
 var T=tabs();
 var o=''+
  '<div class="tm-paths">'+PATHS.map(function(p){return '<button data-p="'+p.id+'"'+(mpath===p.id?' class="on"':'')+'>'+esc(p.t)+'</button>'}).join('')+'</div>'+
  '<div class="tm" id="tm"><svg class="tm-svg" id="tmsvg"></svg>'+
  LANES.map(function(L,i){return '<div class="tm-lane l'+i+'"><div class="tm-lh">'+L[1]+' '+esc(L[0])+'</div><div class="tm-ns">'+L[2].map(function(k){var t=T[k];return '<button class="tm-n" data-k="'+k+'"><b>'+k+'</b><small>'+esc(t?t.n:'')+'</small></button>'}).join('')+'</div></div>'}).join('')+
  '</div>';
 ctx.view.innerHTML=o;
 ctx.view.querySelectorAll('.tm-n').forEach(function(b){b.onclick=function(){msel=msel===b.dataset.k&&!mpath?null:b.dataset.k;mpath=null;paint(true)}});
 ctx.view.querySelectorAll('.tm-paths button').forEach(function(b){b.onclick=function(){mpath=mpath===b.dataset.p?null:b.dataset.p;msel=null;paint(true)}});
 paint(false);
 window.addEventListener('resize',lines);
}
function paint(scroll){
 var T=tabs(),v=ctx.view,ns=msel?nb(msel).map(function(x){return x[0]}):[],P=mpath?PATHS.filter(function(p){return p.id===mpath})[0]:null;
 v.querySelectorAll('.tm-paths button').forEach(function(b){b.classList.toggle('on',b.dataset.p===mpath)});
 v.querySelectorAll('.tm-n').forEach(function(b){var k=b.dataset.k,pi=P?P.ts.indexOf(k):-1;
  b.classList.toggle('sel',k===msel);b.classList.toggle('nb',ns.indexOf(k)>=0);b.classList.toggle('pt',pi>=0);
  b.classList.toggle('dim',(!!msel&&k!==msel&&ns.indexOf(k)<0)||(!!P&&pi<0));
  var q=b.querySelector('.tm-o');if(q)q.remove();if(pi>=0){q=document.createElement('i');q.className='tm-o';q.textContent=pi+1;b.appendChild(q)}});
 var d=document.getElementById('tmsheet'),h='';if(!d){d=document.createElement('div');d.id='tmsheet';document.body.appendChild(d)}
 if(msel){var t=T[msel]||{k:msel,n:'',f:'',d:''},fs=String(t.f||'').split(/,\s*/).filter(Boolean);
  h='<div class="card tm-det"><button class="tm-x" aria-label="Fechar">×</button><div class="tm-dh"><b>'+esc(msel)+'</b><span>'+esc(t.n)+'</span></div>'+
   '<p>'+esc(t.d||EXTRA[msel]||'')+'</p>'+(fs.length?'<div class="tm-fs">'+fs.map(function(f,i){return '<code'+(i===0?' class="k"':'')+'>'+esc(f)+'</code>'}).join('')+'</div>':'')+
   '<b class="tm-lt">Liga com</b><div class="tm-ls">'+nb(msel).map(function(x){return '<button data-go="'+x[0]+'"><b>'+x[0]+'</b><span>'+esc(x[1])+'</span></button>'}).join('')+'</div>'+
   '<p><button class="tx" data-tx="SE16N">SE16N</button> <span class="muted">abra a SE16N e digite '+esc(msel)+'</span></p></div>';
 }else if(P){
  h='<div class="card tm-det"><button class="tm-x" aria-label="Fechar">×</button><div class="tm-dh"><b>🎫 '+esc(P.t)+'</b></div><p>'+esc(P.d)+'</p><ol class="tm-ol">'+P.ts.map(function(k,i){var nx=P.ts[i+1],lk=nx?LINKS.filter(function(l){return (l[0]===k&&l[1]===nx)||(l[1]===k&&l[0]===nx)})[0]:null;return '<li><button data-go="'+k+'"><b>'+k+'</b> '+esc((T[k]||{}).n||'')+'</button>'+(lk?'<small>↓ '+esc(lk[2])+'</small>':'')+'</li>'}).join('')+'</ol>'+
   '<p><button class="tx" data-tx="SE16N">SE16N</button> <span class="muted">siga a ordem na SE16N</span></p></div>';
 }
 d.innerHTML=h;var tmEl=v.querySelector('#tm');if(tmEl)tmEl.classList.toggle('open',!!(msel||P));
 var x=d.querySelector('.tm-x');if(x)x.onclick=function(){msel=null;mpath=null;paint(false)};
 d.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){msel=b.dataset.go;mpath=null;paint(true)}});
 lines();
 if(scroll&&(msel||P)){var tg=v.querySelector('.tm-n[data-k="'+(msel||P.ts[0])+'"]');if(tg){var y=tg.getBoundingClientRect().top+window.scrollY-110;window.scrollTo({top:Math.max(0,y),behavior:'smooth'})}}
}
function lines(){
 var m=document.getElementById('tm'),svg=document.getElementById('tmsvg');if(!m||!svg)return;
 var r0=m.getBoundingClientRect(),P=mpath?PATHS.filter(function(p){return p.id===mpath})[0]:null,ps=[];
 svg.setAttribute('width',m.scrollWidth);svg.setAttribute('height',m.scrollHeight);
 function c(k){var e=m.querySelector('.tm-n[data-k="'+k+'"]');if(!e)return null;var r=e.getBoundingClientRect();return {x:r.left-r0.left+r.width/2,y:r.top-r0.top+r.height/2,h:r.height}}
 if(msel)nb(msel).forEach(function(x){ps.push([msel,x[0],0])});
 if(P)for(var i=0;i<P.ts.length-1;i++)ps.push([P.ts[i],P.ts[i+1],i+1]);
 svg.innerHTML=ps.map(function(p){var a=c(p[0]),b=c(p[1]);if(!a||!b)return '';
  var dy=Math.abs(b.y-a.y),cv=dy<10?-40:0,mx=(a.x+b.x)/2,my=(a.y+b.y)/2+cv;
  return '<path d="M'+a.x+','+a.y+' Q'+mx+','+(dy<10?a.y-45:my)+' '+b.x+','+b.y+'" class="'+(p[2]?'pp':'pl')+'"/>'}).join('');
}

/* ================= Prova prática cronometrada ================= */
var MODOS={curta:{n:3,min:30,t:'Rápida',d:'3 tarefas em 30 min'},padrao:{n:5,min:60,t:'Padrão',d:'5 tarefas em 60 min'},longa:{n:8,min:120,t:'Maratona',d:'8 tarefas em 2 h'}};
var ptimer=null;
function pst(){var s=load((window.Modulos?Modulos.key('pp'):'tmm-pp'),{});s.hist=s.hist||[];return s}
function Qd(){var Q=(window.Modulos&&Modulos.questoes())||window.QUESTOES;return Q&&Q.tarefas&&Q.tarefas.length?Q:null}
function temaN(t){var Q=Qd();var x=Q&&Q.temas.filter(function(y){return y.id===t})[0];return x?x.nome:''}
function fmt(ms){ms=Math.max(0,ms);var h=Math.floor(ms/3600000),m=Math.floor(ms/60000)%60,s=Math.floor(ms/1000)%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s).padStart(2,'0')}
function pick(n){var Q=Qd(),by={},out=[];Q.tarefas.forEach(function(t){(by[t.t]=by[t.t]||[]).push(t)});
 var ks=Object.keys(by).sort(function(){return Math.random()-.5});
 while(out.length<n&&ks.length){ks=ks.filter(function(k){return by[k].length});ks.forEach(function(k){if(out.length<n&&by[k].length){var a=by[k],i=Math.floor(Math.random()*a.length);out.push(a.splice(i,1)[0].id)}})}
 return out}
function tk(id){return Qd().tarefas.filter(function(t){return t.id===id})[0]}
function score(cur){var ok=0,tot=0;cur.ids.forEach(function(id){var t=tk(id);if(!t)return;tot+=t.criterios.length;ok+=(cur.m[id]||[]).length});return {ok:ok,tot:tot,pct:tot?Math.round(100*ok/tot):0}}
function finish(){var s=pst(),c=s.cur;if(!c)return;var sc=score(c);
 s.hist.unshift({d:Date.now(),modo:c.modo,ids:c.ids,ok:sc.ok,tot:sc.tot,pct:sc.pct,ms:Math.min(c.dur,Date.now()-c.start),m:c.m});s.hist=s.hist.slice(0,20);delete s.cur;save((window.Modulos?Modulos.key('pp'):'tmm-pp'),s);
 if(window.Gami&&sc.ok)Gami.addXP(10+sc.ok*2,'pratica_fim');tick();return 0}
function tick(){
 var s=pst(),c=s.cur,el=document.getElementById('pptimer');
 if(!c){if(el)el.remove();if(ptimer){clearInterval(ptimer);ptimer=null}return}
 var left=c.start+c.dur-Date.now();
 if(!el){el=document.createElement('a');el.id='pptimer';el.href='#/pratica/prova';document.body.appendChild(el)}
 if(el){el.textContent='⏱ '+fmt(left);el.classList.toggle('low',left<5*60000)}
 var v=document.getElementById('ppclock');if(v){v.textContent=fmt(left);v.parentNode.classList.toggle('low',left<5*60000)}
 if(left<=0&&!c.over){c.over=true;save((window.Modulos?Modulos.key('pp'):'tmm-pp'),s);if(ctx&&ctx.toast)ctx.toast('⏱ Acabou o tempo da prova prática.','Ver resultado',function(){location.hash='#/pratica/prova'},8000)}
 if(!ptimer)ptimer=setInterval(tick,1000);
}
function praticaHome(){
 var Q=Qd();ctx.header('Prova prática','Com cronômetro',true);ctx.nav('provas');
 if(!Q){ctx.view.innerHTML='<p class="muted">Sem tarefas no conteúdo.</p>';return}
 var s=pst(),h='<div class="card hero pp-hero"><h2>⏱️ Prova prática</h2><p>Como a '+(((window.Modulos&&Modulos.questoes())||window.QUESTOES||{}).cert||'C_TS452')+' nova: tarefas sorteadas de temas diferentes, um cronômetro e o simulador. O tempo aparece na barra do simulador enquanto você faz. No fim, marque os critérios que conferiu na tela.</p>'+
  (s.cur?'<a class="btn" href="#/pratica/prova">Continuar ('+fmt(s.cur.start+s.cur.dur-Date.now())+')</a>':'')+'</div>';
 if(!s.cur)h+='<div class="pp-modos">'+Object.keys(MODOS).map(function(k){var m=MODOS[k];return '<a class="pp-m" href="#/pratica/nova/'+k+'"><b>'+m.t+'</b><span>'+m.d+'</span></a>'}).join('')+'</div>';
 if(s.hist.length){h+='<h3 class="mod">Histórico</h3><div class="list">'+s.hist.map(function(r,i){var d=new Date(r.d);return '<a class="li" href="#/pratica/res/'+i+'"><span class="n">'+r.pct+'%</span><span class="t"><b>'+(MODOS[r.modo]?MODOS[r.modo].t:'Prova')+' · '+r.ok+'/'+r.tot+' critérios</b><small>'+d.toLocaleDateString('pt-BR')+' · '+fmt(r.ms)+'</small></span><span class="ch">›</span></a>'}).join('')+'</div>'}
 h+='<p class="muted">Todas as '+Q.tarefas.length+' tarefas, sem tempo: <a href="#/provas/tarefas">Tarefas práticas</a>.</p>';
 ctx.view.innerHTML=h;
}
function nova(modo){var m=MODOS[modo]||MODOS.padrao,s=pst();if(!s.cur){s.cur={modo:modo in MODOS?modo:'padrao',start:Date.now(),dur:m.min*60000,ids:pick(m.n),m:{}};save((window.Modulos?Modulos.key('pp'):'tmm-pp'),s)}location.replace('#/pratica/prova')}
function prova(){
 var s=pst(),c=s.cur;if(!c){location.replace('#/pratica');return}
 ctx.header('Prova prática',MODOS[c.modo].t,true);ctx.nav('provas');
 var left=c.start+c.dur-Date.now(),h='<div class="pp-clock'+(left<5*60000?' low':'')+'"><span>Tempo</span><b id="ppclock">'+fmt(left)+'</b></div>';
 c.ids.forEach(function(id,i){var t=tk(id);if(!t)return;var d=c.m[id]||[];
  h+='<div class="card pp-t'+(d.length===t.criterios.length?' ok':'')+'"><small class="muted">Tarefa '+(i+1)+' de '+c.ids.length+' · '+esc(temaN(t.t))+'</small><h3>'+esc(t.titulo)+'</h3><p>'+esc(t.contexto)+'</p>'+
   '<p>'+t.tx.map(function(x){return '<button class="tx" data-tx="'+esc(x)+'">'+esc(x)+'</button>'}).join(' ')+'</p>'+
   '<details><summary>Critérios de conferência ('+d.length+'/'+t.criterios.length+')</summary><div class="qz-cr" data-t="'+esc(id)+'">'+t.criterios.map(function(cr,j){return '<label><input type="checkbox" data-i="'+j+'"'+(d.indexOf(j)>=0?' checked':'')+'> '+esc(cr)+'</label>'}).join('')+'</div></details></div>'});
 h+='<button class="btn3d w" id="ppfim">Entregar a prova</button>';
 ctx.view.innerHTML=h;
 ctx.view.querySelectorAll('.qz-cr').forEach(function(box){box.onchange=function(e){var s2=pst();if(!s2.cur)return;var id=box.dataset.t,j=+e.target.dataset.i,d=s2.cur.m[id]||[],k=d.indexOf(j);
  if(e.target.checked&&k<0){d.push(j);bump('pratica',1,true)}
  if(!e.target.checked&&k>=0)d.splice(k,1);s2.cur.m[id]=d;save((window.Modulos?Modulos.key('pp'):'tmm-pp'),s2);
  var t=tk(id);box.closest('.pp-t').classList.toggle('ok',d.length===t.criterios.length);box.parentNode.querySelector('summary').textContent='Critérios de conferência ('+d.length+'/'+t.criterios.length+')'}});
 document.getElementById('ppfim').onclick=function(){var sc=score(pst().cur);ctx.toast('Entregar com '+sc.ok+' de '+sc.tot+' critérios marcados?','Entregar',function(){finish();location.replace('#/pratica/res/0')},6000)};
 tick();
}
function resultado(i){
 var s=pst(),r=s.hist[+i||0];if(!r){location.replace('#/pratica');return}
 ctx.header('Resultado','Prova prática',true);ctx.nav('provas');
 var cut=70,ok=r.pct>=cut,h='<div class="card pp-res '+(ok?'ok':'no')+'"><b>'+r.pct+'%</b><span>'+(ok?'Passaria! A prova pede '+cut+'% ou mais.':'Ainda não: a prova pede uns '+cut+'%. Refaça as tarefas que faltaram.')+'</span><small>'+r.ok+' de '+r.tot+' critérios · '+fmt(r.ms)+'</small></div>';
 r.ids.forEach(function(id){var t=tk(id);if(!t)return;var d=(r.m||{})[id]||[];
  h+='<details class="card qz-t'+(d.length===t.criterios.length?' ok':'')+'"><summary><b>'+(d.length===t.criterios.length?'✓ ':'')+esc(t.titulo)+'</b> <small class="muted">'+d.length+'/'+t.criterios.length+'</small></summary><ul class="qz-l">'+t.criterios.map(function(cr,j){return '<li class="'+(d.indexOf(j)>=0?'c':'x')+'">'+esc(cr)+'</li>'}).join('')+'</ul>'+(t.aula?'<p class="muted">Estude: <a href="#/aula/'+t.aula+'">Aula '+t.aula+'</a></p>':'')+'</details>'});
 h+='<a class="btn3d w" href="#/pratica">Nova prova prática</a>';
 ctx.view.innerHTML=h;
}

/* ================= Data da prova (contagem e plano) ================= */
function lessonsAll(){var C=window.CONTEUDO;var a=[];if(C)C.course.modules.forEach(function(m){m.lessons.forEach(function(l){a.push(l)})});return a}
function doneMap(){return load((window.Modulos?Modulos.key('done'):'tmm-done'),{})}
function exame(){return load((window.Modulos?Modulos.key('exame'):'tmm-exame'),null)}
function daysTo(k){var a=new Date(k+'T12:00:00'),b=new Date(day()+'T12:00:00');return Math.round((a-b)/86400000)}
function plano(){
 var e=exame();if(!e||!e.data)return null;var d=daysTo(e.data),L=lessonsAll(),dn=doneMap(),rest=L.filter(function(l){return !dn[l.n]}).length;
 var estudo=Math.max(1,d-7),porDia=rest?Math.ceil(rest/Math.max(1,estudo*(e.dias||6)/7)):0;
 return {d:d,rest:rest,tot:L.length,porDia:porDia,fase:d<0?'passou':d<=7?'reta':rest?'aulas':'revisao',data:e.data};
}
function provaCard(){
 if(window.Modulos&&!Modulos.temProva())return '';
 var p=plano();
 if(!p)return '<a class="card exm exm0" href="#/exame"><span class="exm-i">📅</span><span><b>Quando é a sua prova?</b><small>Marque a data da '+(((window.Modulos&&Modulos.questoes())||window.QUESTOES||{}).cert||'C_TS452')+' e o app monta o plano do dia.</small></span></a>';
 if(p.fase==='passou')return '<a class="card exm" href="#/exame"><span class="exm-i">🎓</span><span><b>A data da prova passou</b><small>Como foi? Toque para marcar uma nova data.</small></span></a>';
 var t=p.fase==='reta'?'Reta final: 1 simulado completo por dia e revise o Caderno de erros.':p.fase==='aulas'?'Hoje: '+p.porDia+' aula'+(p.porDia>1?'s':'')+', os cartões do dia e 10 questões. Simulado completo aos sábados.':'Aulas concluídas! Agora: simulados, prova prática e cartões.';
 return '<a class="card exm" href="#/exame"><span class="exm-n"><b>'+p.d+'</b><small>'+(p.d===1?'dia':'dias')+'</small></span><span><b>até a '+(((window.Modulos&&Modulos.questoes())||window.QUESTOES||{}).cert||'C_TS452')+'</b><small>'+esc(t)+'</small><span class="exm-b"><i style="width:'+Math.round(100*(p.tot-p.rest)/Math.max(1,p.tot))+'%"></i></span><small>'+(p.tot-p.rest)+' de '+p.tot+' aulas</small></span></a>';
}
function examePage(){
 ctx.header('Data da prova',(((window.Modulos&&Modulos.questoes())||window.QUESTOES||{}).cert||'C_TS452'),true);ctx.nav('provas');var e=exame()||{},p=plano();
 var h='<div class="card"><b>Quando você vai fazer a prova?</b>'+
  '<input type="date" id="exd" class="inp-d" value="'+esc(e.data||'')+'" min="'+day()+'"><p style="margin:12px 0 4px"><b>Dias de estudo por semana</b></p>'+
  '<div class="seg" id="exdias">'+[3,4,5,6,7].map(function(n){return '<button data-v="'+n+'"'+((e.dias||6)===n?' class="on"':'')+'>'+n+'</button>'}).join('')+'</div>'+
  '<button class="btn3d w" id="exsv" style="margin-top:14px">Salvar</button>'+(e.data?'<button class="btn sec w" id="exrm" style="margin-top:8px">Tirar a data</button>':'')+'</div>';
 if(p&&p.d>=0)h+='<div class="card"><b>Seu plano</b><ul class="qz-l"><li>'+p.rest+' aulas faltando, umas '+p.porDia+' por dia de estudo</li><li>Cartões de revisão todo dia (mantém a ofensiva)</li><li>Simulado completo 1x por semana; na última semana, 1 por dia</li><li>Prova prática cronometrada pelo menos 2x antes da prova</li></ul><a href="#/raiox">Ver o Raio-X do preparo ›</a></div>';
 ctx.view.innerHTML=h;var dias=e.dias||6;
 ctx.view.querySelectorAll('#exdias button').forEach(function(b){b.onclick=function(){dias=+b.dataset.v;ctx.view.querySelectorAll('#exdias button').forEach(function(x){x.classList.toggle('on',x===b)})}});
 document.getElementById('exsv').onclick=function(){var v=document.getElementById('exd').value;if(!v){ctx.toast('Escolha a data primeiro.');return}save((window.Modulos?Modulos.key('exame'):'tmm-exame'),{data:v,dias:dias});location.hash='#/curso'};
 var rm=document.getElementById('exrm');if(rm)rm.onclick=function(){localStorage.removeItem((window.Modulos?Modulos.key('exame'):'tmm-exame'));examePage()};
}

/* ================= Mapa de calor ================= */
function heat(){
 var G=load('tmm-gami',{}),xp=G.xp||{},frz=G.frz||[],W=20,cells='',today=new Date(),start=new Date(today);
 start.setDate(start.getDate()-(W*7-1)-((today.getDay()+0)%7===6?0:0));
 // alinha para começar num domingo
 start.setDate(start.getDate()-start.getDay());
 var n=0,days=0,max=0,cur=new Date(start),months='',lastM=-1,col=0,lc=-9;
 var MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
 while(cur<=today){var k=day(cur),v=xp[k]||0,f=frz.indexOf(k)>=0,lv=v<=0?0:v<20?1:v<50?2:v<100?3:4;
  if(cur.getDay()===0){if(cur.getMonth()!==lastM){if(col-lc>=3||lc<0){months+='<span style="grid-column:'+(col+1)+'">'+MES[cur.getMonth()]+'</span>';lc=col}lastM=cur.getMonth()}col++}
  cells+='<i class="h'+lv+(f&&!v?' hf':'')+(k===day()?' ht':'')+'" title="'+k+': '+v+' XP"></i>';if(v>0)days++;if(v>max)max=v;n+=v;cur.setDate(cur.getDate()+1)}
 return '<div class="card heat"><div class="heat-h"><b>Seu ano de estudo</b><small>'+days+' dias estudados · recorde '+max+' XP num dia</small></div>'+
  '<div class="heat-m" style="grid-template-columns:repeat('+col+',1fr)">'+months+'</div><div class="heat-g" style="grid-template-columns:repeat('+col+',1fr)">'+cells+'</div>'+
  '<div class="heat-l"><small>menos</small><i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i><small>mais</small><i class="h0 hf"></i><small>protegido</small></div></div>';
}

/* ================= Questão do dia ================= */
function qdia(){var Q=window.Modulos?Modulos.questoes():window.QUESTOES;if(!Q)return null;var a=Q.questoes.filter(function(q){return q.c.length===1});return a[hash('q'+day())%a.length]}
function qdiaState(){var s=load('tmm-qdia',{});return s.day===day()?s:{day:day()}}
function qdiaCard(){var q=qdia();if(!q)return '';var s=qdiaState();
 return '<a class="card qd" href="#/qdia"><span class="qd-i">❓</span><span><b>Questão do dia</b><small>'+(s.ans!=null?(s.ok?'✓ Você acertou hoje':'✗ Errou hoje. Veja a explicação'):''+(window.Modulos&&!Modulos.temProva()?'Uma pergunta básica de SAP por dia':'Uma questão no estilo da prova')+'')+'</small></span><span class="ch">›</span></a>'}
function qdiaPage(){
 var q=qdia(),s=qdiaState();ctx.header('Questão do dia','',true);ctx.nav('provas');if(!q){ctx.view.innerHTML='';return}
 var h='<div class="card"><small class="muted">'+esc(temaN(q.t))+'</small><p style="font-weight:700;font-size:17px">'+esc(q.q)+'</p><div class="qd-o">'+q.o.map(function(o,i){return i}).sort(function(a,b){return hash(q.id+a+day())-hash(q.id+b+day())}).map(function(i){var o=q.o[i],c='';if(s.ans!=null){if(q.c.indexOf(i)>=0)c=' ok';else if(i===s.ans)c=' no'}return '<button data-i="'+i+'" class="'+c+'"'+(s.ans!=null?' disabled':'')+'>'+esc(o)+'</button>'}).join('')+'</div>'+
  (s.ans!=null?'<div class="qz-fb '+(s.ok?'ok':'no')+'"><b>'+(s.ok?'Certo!':'Não foi dessa vez.')+'</b> '+esc(q.e||'')+'</div>':'')+'</div>'+
  (s.ans!=null&&(!window.Modulos||Modulos.temProva())?'<a class="btn3d w" href="#/provas/rapido">Mais 10 questões rápidas</a><p class="muted" style="text-align:center">Amanhã tem outra.</p>':'');
 ctx.view.innerHTML=h;
 ctx.view.querySelectorAll('.qd-o button').forEach(function(b){b.onclick=function(){var i=+b.dataset.i,ok=q.c.indexOf(i)>=0;save('tmm-qdia',{day:day(),ans:i,ok:ok});
  var st=load((window.Modulos?Modulos.key('quiz'):'tmm-quiz'),{});st.stats=st.stats||{};var r=st.stats[q.id]||[0,0,0];r[0]+=ok?1:0;r[1]++;r[2]=ok?1:0;st.stats[q.id]=r;save((window.Modulos?Modulos.key('quiz'):'tmm-quiz'),st);
  if(ok&&window.Gami)Gami.addXP(5,'treino');qdiaPage()}});
}

/* ================= Modo lendário (por módulo) ================= */
function crowns(){return load((window.Modulos?Modulos.key('lend'):'tmm-lend'),{})}
function lendPool(mn){var C=window.CONTEUDO,m=C&&C.course.modules.filter(function(x){return String(x.n)===String(mn)})[0];if(!m)return null;var out=[];
 m.lessons.forEach(function(l){(l.quiz||[]).forEach(function(q){var o=q.opts.slice().sort(function(){return Math.random()-.5});out.push({q:q.q,o:o,a:o.indexOf(q.opts[q.a]),e:q.exp})})});
 if(window.Flash&&Flash.cards){var cs=Object.keys(Flash.cards).map(function(k){return Flash.cards[k]}).filter(function(c){return String(c.modulo)===String(mn)&&c.tipo!=='ingles'});
  cs.forEach(function(c){var ds=cs.filter(function(x){return x!==c}).sort(function(){return Math.random()-.5}).slice(0,3);if(ds.length<2)return;var o=[c.verso].concat(ds.map(function(x){return x.verso})).sort(function(){return Math.random()-.5});
   out.push({q:'O que é '+c.frente+'?',o:o,a:o.indexOf(c.verso),e:c.frente+': '+c.verso})})}
 out.sort(function(){return Math.random()-.5});return {m:m,qs:out.slice(0,15)}}
var LD=null;
function lendario(mn){
 if(!LD||LD.mn!==mn){var P=lendPool(mn);if(!P){location.replace('#/curso');return}LD={mn:mn,m:P.m,qs:P.qs,i:0,vidas:3,ans:null}}
 ctx.header('Modo lendário','Módulo '+(window.Modulos&&Modulos.num?Modulos.num(mn):mn),true);ctx.nav('curso');var L=LD,cw=crowns();
 if(L.i===0&&L.ans==null&&!L.go){ctx.view.innerHTML='<div class="card lend-hero"><div class="lend-c">👑</div><h2>'+esc(L.m.title)+'</h2><p>'+L.qs.length+' perguntas do módulo inteiro, com <b>3 vidas</b>. Errou 3, perdeu. Passou, o módulo ganha a coroa dourada na trilha e +40 XP.</p>'+(cw[mn]?'<p><b>Você já tem esta coroa.</b> Dá para jogar de novo.</p>':'')+'<button class="btn3d w" id="lgo">Começar</button></div>';
  document.getElementById('lgo').onclick=function(){L.go=1;lendario(mn)};return}
 if(L.vidas<=0||L.i>=L.qs.length){var win=L.vidas>0;
  if(win&&!L.paid){L.paid=1;var c=crowns();var first=!c[mn];c[mn]=Date.now();save((window.Modulos?Modulos.key('lend'):'tmm-lend'),c);if(window.Gami)Gami.addXP(first?40:10,'lendario')}
  ctx.view.innerHTML='<div class="card lend-hero '+(win?'win':'lose')+'"><div class="lend-c">'+(win?'👑':'💔')+'</div><h2>'+(win?'Lendário!':'Acabaram as vidas')+'</h2><p>'+(win?'Módulo '+(window.Modulos&&Modulos.num?Modulos.num(mn):mn)+' com coroa dourada. Errou '+(3-L.vidas)+' vez(es).':'Você chegou na pergunta '+(L.i+1)+' de '+L.qs.length+'. Revise o módulo e tente de novo.')+'</p><button class="btn3d w" id="lag">Jogar de novo</button><a class="btn sec w" href="#/curso" style="margin-top:8px">Voltar à trilha</a></div>';
  document.getElementById('lag').onclick=function(){LD=null;lendario(mn);LD.go=1;lendario(mn)};return}
 var q=L.qs[L.i],h='<div class="lend-top"><span>'+(L.i+1)+'/'+L.qs.length+'</span><span class="lend-v">'+'❤️'.repeat(L.vidas)+'<span class="lend-x">'+'🤍'.repeat(3-L.vidas)+'</span></span></div><div class="mis-b" style="margin-bottom:12px"><i style="width:'+Math.round(100*L.i/L.qs.length)+'%"></i></div>'+
  '<div class="card"><p style="font-weight:800;font-size:17px">'+esc(q.q)+'</p><div class="qd-o">'+q.o.map(function(o,i){var c='';if(L.ans!=null){if(i===q.a)c=' ok';else if(i===L.ans)c=' no'}return '<button data-i="'+i+'" class="'+c+'"'+(L.ans!=null?' disabled':'')+'>'+esc(o)+'</button>'}).join('')+'</div>'+
  (L.ans!=null?'<div class="qz-fb '+(L.ans===q.a?'ok':'no')+'">'+esc(q.e||'')+'</div><button class="btn3d w" id="lnx" style="margin-top:12px">Continuar</button>':'')+'</div>';
 ctx.view.innerHTML=h;
 ctx.view.querySelectorAll('.qd-o button').forEach(function(b){b.onclick=function(){L.ans=+b.dataset.i;if(L.ans!==q.a)L.vidas--;lendario(mn)}});
 var nx=document.getElementById('lnx');if(nx)nx.onclick=function(){L.i++;L.ans=null;lendario(mn)};
}

/* ================= Qual é este campo? ================= */
var CQ=null;
function camposLoad(cb){if(window.CAMPOS)return cb();var s=document.createElement('script');s.src='campos/campos.js';s.onload=cb;document.head.appendChild(s)}
function campos(){
 camposLoad(function(){
  var md=window.Modulos?Modulos.ativo():'mm',D={};Object.keys(window.CAMPOS).forEach(function(k){if((window.CAMPOS[k].m||'mm')===md)D[k]=window.CAMPOS[k]});ctx.header('Qual é este campo?','Telas do simulador',true);ctx.nav('revisar');
  if(!CQ||CQ.md!==md||CQ.i>=CQ.qs.length&&CQ.reset){var all=[];Object.keys(D).forEach(function(k){D[k].f.forEach(function(f){all.push({tx:k,f:f})})});
   all.sort(function(){return Math.random()-.5});CQ={qs:all.slice(0,8),i:0,ok:0,ans:null,md:md}}
  if(CQ.i>=CQ.qs.length){ctx.view.innerHTML='<div class="card lend-hero win"><div class="lend-c">🧩</div><h2>'+CQ.ok+' de '+CQ.qs.length+'</h2><p>Reconhecer os campos de cara é o que deixa você rápido no suporte: o usuário manda o print e você já sabe o que olhar.</p><button class="btn3d w" id="cqa">Outra rodada</button></div>';
   document.getElementById('cqa').onclick=function(){CQ=null;campos()};return}
  var it=CQ.qs[CQ.i],S=D[it.tx],f=it.f,labels=[];Object.keys(D).forEach(function(k){D[k].f.forEach(function(x){if(labels.indexOf(x[0])<0)labels.push(x[0])})});
  if(!it.o){var same=S.f.map(function(x){return x[0]}).filter(function(x){return x!==f[0]}).sort(function(){return Math.random()-.5}).slice(0,2);
   var oth=labels.filter(function(x){return x!==f[0]&&same.indexOf(x)<0}).sort(function(){return Math.random()-.5}).slice(0,3-same.length);
   it.o=[f[0]].concat(same,oth).sort(function(){return Math.random()-.5})}
  var h='<div class="lend-top"><span>'+(CQ.i+1)+'/'+CQ.qs.length+'</span><span>'+esc(it.tx)+' · '+esc(S.t)+'</span></div>'+
   '<div class="cq-shot" id="cqs"><img src="campos/'+it.tx+'.jpg" alt=""><div class="cq-hide'+(CQ.ans!=null?' open':'')+'">'+(CQ.ans!=null?esc(f[0]):'?')+'</div></div>'+
   '<div class="card"><p style="font-weight:800;margin-top:0">Que campo é esse escondido?</p><div class="qd-o">'+it.o.map(function(o,i){var c='';if(CQ.ans!=null){if(o===f[0])c=' ok';else if(i===CQ.ans)c=' no'}return '<button data-i="'+i+'" class="'+c+'"'+(CQ.ans!=null?' disabled':'')+'>'+esc(o)+'</button>'}).join('')+'</div>'+
   (CQ.ans!=null?'<div class="qz-fb '+(it.o[CQ.ans]===f[0]?'ok':'no')+'"><b>'+esc(f[0])+'</b>'+(f[5]?' · campo técnico '+esc(f[5]):'')+'</div><button class="btn3d w" id="cqn" style="margin-top:12px">Continuar</button>':'')+'</div>';
  ctx.view.innerHTML=h;
  var box=document.getElementById('cqs'),img=box.querySelector('img'),hd=box.querySelector('.cq-hide');
  function place(){var bw=box.clientWidth,cw=Math.min(S.w,document.documentElement.classList.contains('pc')?720:340),sc=bw/cw,cx=f[1]+f[3]/2,x0=Math.max(0,Math.min(S.w-cw,cx-cw/2)),ch=Math.round(bw*0.62/sc),y0=Math.max(0,f[2]+f[4]/2-ch/2);
   box.style.height=Math.round(ch*sc)+'px';img.style.width=Math.round(S.w*sc)+'px';img.style.transform='translate('+(-x0*sc)+'px,'+(-y0*sc)+'px)';
   hd.style.left=((f[1]-x0-3)*sc)+'px';hd.style.top=((f[2]-y0-2)*sc)+'px';hd.style.width=((f[3]+6)*sc)+'px';hd.style.height=((f[4]+4)*sc)+'px'}
  if(img.complete)place();else img.onload=place;
  ctx.view.querySelectorAll('.qd-o button').forEach(function(b){b.onclick=function(){CQ.ans=+b.dataset.i;if(it.o[CQ.ans]===f[0]){CQ.ok++;if(window.Gami)Gami.addXP(3,'campo')}campos()}});
  var n=document.getElementById('cqn');if(n)n.onclick=function(){CQ.i++;CQ.ans=null;campos()};
 });
}

function route(h,c){ctx=c;
 if(h[0]==='exame')return examePage();
 if(h[0]==='qdia')return qdiaPage();
 if(h[0]==='lendario')return lendario(h[1]);
 if(h[0]==='campos')return campos();
 if(h[0]==='tabelas')return mapa(h);
 if(h[0]==='missoes'){ctx.header('Missões do dia','',true);ctx.nav('curso');ctx.view.innerHTML=card();return}
 if(h[1]==='nova')return nova(h[2]);if(h[1]==='prova')return prova();if(h[1]==='res')return resultado(h[2]);
 praticaHome();
}
window.addEventListener('hashchange',function(){if(!/^#\/?tabelas/.test(location.hash)){var t=document.getElementById('tmsheet');if(t)t.remove()}});
window.Plus={route:route,missoesCard:card,provaCard:provaCard,qdiaCard:qdiaCard,heat:heat,crowns:crowns,missoes:list,widget:widget,plano:plano,setCtx:function(c){ctx=c},tick:tick};
setTimeout(tick,1500);
if(/^#\/?(tabelas|missoes|pratica|exame|qdia|lendario|campos)/.test(location.hash))setTimeout(function(){window.dispatchEvent(new HashChangeEvent('hashchange'))},0);
})();
/* junção na sincronização (celular + computador) */
(function(){var M=window.SyncMerge=window.SyncMerge||{};
 function pj(a,d){try{return JSON.parse(a)||d}catch(e){return d}}
 M['tmm-srslog']=function(a,b){var x=pj(a,[]),y=pj(b,[]),seen={},o=[];x.concat(y).forEach(function(r){var k=r.join('|');if(!seen[k]){seen[k]=1;o.push(r)}});o.sort(function(p,q){return p[1]<q[1]?-1:p[1]>q[1]?1:0});return JSON.stringify(o.slice(-4000))};
 M['tmm-lend']=function(a,b){var x=pj(a,{}),y=pj(b,{});for(var k in y)if(!x[k]||y[k]<x[k])x[k]=y[k];return JSON.stringify(x)};
 M['tmm-pp']=function(a,b){var x=pj(a,{}),y=pj(b,{}),h=(x.hist||[]).concat(y.hist||[]),seen={};x.hist=h.filter(function(r){if(seen[r.d])return false;seen[r.d]=1;return true}).sort(function(p,q){return q.d-p.d}).slice(0,20);if(!x.cur&&y.cur)x.cur=y.cur;return JSON.stringify(x)};
})();
