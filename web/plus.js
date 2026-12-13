/* Missões do dia, Mapa das tabelas e Prova prática cronometrada.
   Missões: 3 por dia (sorteadas pela data), contadas pelos eventos 'tmm-xp'. Guarda em 'tmm-mis'.
   Prova prática: tarefas de QUESTOES.tarefas com cronômetro. Guarda em 'tmm-pp'.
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
function todays(){var d=day(),h=hash(d);return POOL.map(function(g,i){return g[(h>>>(i*5))%g.length]})}
function mst(){var s=load('tmm-mis',null),d=day();if(!s||s.day!==d)s={day:d,c:{},done:{},all:false};s.c=s.c||{};s.done=s.done||{};return s}
function txt(m){return m.t.replace('{n}',m.n)}
function list(){var s=mst();return todays().map(function(m){var c=Math.min(m.n,s.c[m.id]||0);return {id:m.id,ic:m.ic,t:txt(m),c:c,n:m.n,ok:!!s.done[m.id],go:m.go}})}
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
function widget(){var L=list();return {mis:L.map(function(m){return {t:m.t,c:m.c,n:m.n,ok:m.ok}}),card:cardDay()}}

/* ================= Mapa das tabelas ================= */
var LANES=[
 ['Dados mestres','🧱',['MARA','MAKT','MARC','MARD','MBEW','LFA1','EINE','EORD']],
 ['Compras','🛒',['EBAN','EKKO','EKPO','EKBE']],
 ['Estoque','📦',['MATDOC','MKPF','RESB','MCHB','MCH1']],
 ['Fatura e pagamento','🧾',['RBKP','RSEG','BSIK','BSAK']],
 ['Contabilidade','💰',['BKPF','ACDOCA','T030']],
 ['Nota fiscal (Brasil)','🇧🇷',['J_1BNFDOC','J_1BNFLIN','J_1BNFSTX']],
 ['Configuração e auditoria','⚙️',['T001W','T001L','T156','MARV','CDHDR','CDPOS']]
];
var LINKS=[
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
var PATHS=[
 {id:'fat',t:'Fatura não bate com o pedido',ts:['EKKO','EKPO','EKBE','RBKP','RSEG'],d:'Veja o pedido (EKKO/EKPO), o histórico no EKBE (VGABE 1 = entrada, 2 = fatura) e compare quantidade e valor com a fatura em RBKP/RSEG. Se a fatura passou da tolerância, RBKP fica com bloqueio.'},
 {id:'est',t:'Estoque divergente',ts:['MARD','MATDOC','T156','MBEW','ACDOCA'],d:'MARD mostra o saldo; MATDOC tem cada movimento (BWART em T156). O valor do estoque está no MBEW e o lançamento contábil no ACDOCA.'},
 {id:'nf',t:'Imposto errado na nota',ts:['RBKP','J_1BNFDOC','J_1BNFLIN','J_1BNFSTX'],d:'A partir da fatura (RBKP), ache a nota fiscal (J_1BNFDOC), os itens (CFOP e NCM em J_1BNFLIN) e os impostos por item em J_1BNFSTX (ICMS, IPI, PIS, COFINS, IBS, CBS).'},
 {id:'cta',t:'Conta contábil errada na entrada',ts:['MATDOC','MBEW','T030','ACDOCA'],d:'O movimento (MATDOC) usa a classe de avaliação do material (MBEW-BKLAS); a OBYC (T030) diz qual conta recebe cada chave (BSX, WRX...). Confira a linha em ACDOCA.'},
 {id:'mod',t:'Quem mudou o pedido?',ts:['EKKO','CDHDR','CDPOS'],d:'CDHDR guarda quem e quando (classe EINKBELEG, OBJECTID = número do pedido); CDPOS guarda o campo, o valor antigo e o novo.'},
 {id:'pag',t:'Fornecedor diz que não recebeu',ts:['RBKP','BSIK','BSAK','BKPF'],d:'Fatura lançada (RBKP) vira partida em aberto (BSIK). Paga, ela vai para BSAK com o documento de compensação (AUGBL). O documento contábil está em BKPF.'},
 {id:'mrp',t:'Material sem fonte / não existe no centro',ts:['MARA','MARC','EORD','EINE','LFA1'],d:'Material sem MARC não existe no centro. A lista de fontes (EORD) e o registro info (EINE) dizem de quem comprar e por quanto.'}
];
var EXTRA={MAKT:'Texto breve do material por idioma (SPRAS).',RKPF:'Cabeçalho da reserva.',T001W:'Centros (WERKS) e a área de avaliação (BWKEY).',T001L:'Depósitos de cada centro.',IKPF:'Cabeçalho do documento de inventário.',ISEG:'Itens do inventário.',MCH1:'Lote no nível material: vencimento, fornecedor.',MCHB:'Estoque por lote e depósito.'};
var TAB=null;
function tabs(){if(TAB)return TAB;TAB={};((window.CONSULTA&&CONSULTA.tab)||[]).forEach(function(t){TAB[t.k]=t});return TAB}
function nb(k){var r=[];LINKS.forEach(function(l){if(l[0]===k)r.push([l[1],l[2]]);else if(l[1]===k)r.push([l[0],l[2]])});return r}
var msel=null,mpath=null;
function mapa(h){
 ctx.header('Mapa das tabelas','',true);ctx.nav('mais');
 if(h[1]&&tabs()[h[1]])msel=h[1];
 var T=tabs();
 var o='<div class="card tm-intro"><p class="muted" style="margin:0">Toque numa tabela para ver os campos e com quem ela se liga. Ou escolha um <b>caminho de ticket</b>: a ordem em que um engenheiro de suporte olha as tabelas. No S/4HANA, MATDOC substitui MKPF/MSEG e ACDOCA junta as linhas contábeis.</p></div>'+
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
function pst(){var s=load('tmm-pp',{});s.hist=s.hist||[];return s}
function Qd(){return window.QUESTOES&&QUESTOES.tarefas?QUESTOES:null}
function temaN(t){var Q=Qd();var x=Q&&Q.temas.filter(function(y){return y.id===t})[0];return x?x.nome:''}
function fmt(ms){ms=Math.max(0,ms);var h=Math.floor(ms/3600000),m=Math.floor(ms/60000)%60,s=Math.floor(ms/1000)%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s).padStart(2,'0')}
function pick(n){var Q=Qd(),by={},out=[];Q.tarefas.forEach(function(t){(by[t.t]=by[t.t]||[]).push(t)});
 var ks=Object.keys(by).sort(function(){return Math.random()-.5});
 while(out.length<n&&ks.length){ks=ks.filter(function(k){return by[k].length});ks.forEach(function(k){if(out.length<n&&by[k].length){var a=by[k],i=Math.floor(Math.random()*a.length);out.push(a.splice(i,1)[0].id)}})}
 return out}
function tk(id){return Qd().tarefas.filter(function(t){return t.id===id})[0]}
function score(cur){var ok=0,tot=0;cur.ids.forEach(function(id){var t=tk(id);if(!t)return;tot+=t.criterios.length;ok+=(cur.m[id]||[]).length});return {ok:ok,tot:tot,pct:tot?Math.round(100*ok/tot):0}}
function finish(){var s=pst(),c=s.cur;if(!c)return;var sc=score(c);
 s.hist.unshift({d:Date.now(),modo:c.modo,ids:c.ids,ok:sc.ok,tot:sc.tot,pct:sc.pct,ms:Math.min(c.dur,Date.now()-c.start),m:c.m});s.hist=s.hist.slice(0,20);delete s.cur;save('tmm-pp',s);
 if(window.Gami&&sc.ok)Gami.addXP(10+sc.ok*2,'pratica_fim');tick();return 0}
function tick(){
 var s=pst(),c=s.cur,el=document.getElementById('pptimer');
 if(!c){if(el)el.remove();if(ptimer){clearInterval(ptimer);ptimer=null}return}
 var left=c.start+c.dur-Date.now();
 if(!el){el=document.createElement('a');el.id='pptimer';el.href='#/pratica/prova';document.body.appendChild(el)}
 if(el){el.textContent='⏱ '+fmt(left);el.classList.toggle('low',left<5*60000)}
 var v=document.getElementById('ppclock');if(v){v.textContent=fmt(left);v.parentNode.classList.toggle('low',left<5*60000)}
 if(left<=0&&!c.over){c.over=true;save('tmm-pp',s);if(ctx&&ctx.toast)ctx.toast('⏱ Acabou o tempo da prova prática.','Ver resultado',function(){location.hash='#/pratica/prova'},8000)}
 if(!ptimer)ptimer=setInterval(tick,1000);
}
function praticaHome(){
 var Q=Qd();ctx.header('Prova prática','Com cronômetro',true);ctx.nav('provas');
 if(!Q){ctx.view.innerHTML='<p class="muted">Sem tarefas no conteúdo.</p>';return}
 var s=pst(),h='<div class="card hero pp-hero"><h2>⏱️ Prova prática</h2><p>Como a C_TS452 nova: tarefas sorteadas de temas diferentes, um cronômetro e o simulador. O tempo aparece na barra do simulador enquanto você faz. No fim, marque os critérios que conferiu na tela.</p>'+
  (s.cur?'<a class="btn" href="#/pratica/prova">Continuar ('+fmt(s.cur.start+s.cur.dur-Date.now())+')</a>':'')+'</div>';
 if(!s.cur)h+='<div class="pp-modos">'+Object.keys(MODOS).map(function(k){var m=MODOS[k];return '<a class="pp-m" href="#/pratica/nova/'+k+'"><b>'+m.t+'</b><span>'+m.d+'</span></a>'}).join('')+'</div>';
 if(s.hist.length){h+='<h3 class="mod">Histórico</h3><div class="list">'+s.hist.map(function(r,i){var d=new Date(r.d);return '<a class="li" href="#/pratica/res/'+i+'"><span class="n">'+r.pct+'%</span><span class="t"><b>'+(MODOS[r.modo]?MODOS[r.modo].t:'Prova')+' · '+r.ok+'/'+r.tot+' critérios</b><small>'+d.toLocaleDateString('pt-BR')+' · '+fmt(r.ms)+'</small></span><span class="ch">›</span></a>'}).join('')+'</div>'}
 h+='<p class="muted">Todas as '+Q.tarefas.length+' tarefas, sem tempo: <a href="#/provas/tarefas">Tarefas práticas</a>.</p>';
 ctx.view.innerHTML=h;
}
function nova(modo){var m=MODOS[modo]||MODOS.padrao,s=pst();if(!s.cur){s.cur={modo:modo in MODOS?modo:'padrao',start:Date.now(),dur:m.min*60000,ids:pick(m.n),m:{}};save('tmm-pp',s)}location.replace('#/pratica/prova')}
function prova(){
 var s=pst(),c=s.cur;if(!c){location.replace('#/pratica');return}
 ctx.header('Prova prática',MODOS[c.modo].t,true);ctx.nav('provas');
 var left=c.start+c.dur-Date.now(),h='<div class="pp-clock'+(left<5*60000?' low':'')+'"><span>Tempo</span><b id="ppclock">'+fmt(left)+'</b></div>';
 c.ids.forEach(function(id,i){var t=tk(id);if(!t)return;var d=c.m[id]||[];
  h+='<div class="card pp-t'+(d.length===t.criterios.length?' ok':'')+'"><small class="muted">Tarefa '+(i+1)+' de '+c.ids.length+' · '+esc(temaN(t.t))+'</small><h3>'+esc(t.titulo)+'</h3><p>'+esc(t.contexto)+'</p>'+
   '<p>'+t.tx.map(function(x){return '<button class="tx" data-tx="'+esc(x)+'">'+esc(x)+'</button>'}).join(' ')+'</p>'+
   '<details><summary>Critérios de conferência ('+d.length+'/'+t.criterios.length+')</summary><div class="qz-cr" data-t="'+esc(id)+'">'+t.criterios.map(function(cr,j){return '<label><input type="checkbox" data-i="'+j+'"'+(d.indexOf(j)>=0?' checked':'')+'> '+esc(cr)+'</label>'}).join('')+'</div></details></div>'});
 h+='<button class="btn3d w" id="ppfim">Entregar a prova</button><p class="muted" style="text-align:center">Sem consultar a aula, como na prova. A tela de cada transação abre no simulador.</p>';
 ctx.view.innerHTML=h;
 ctx.view.querySelectorAll('.qz-cr').forEach(function(box){box.onchange=function(e){var s2=pst();if(!s2.cur)return;var id=box.dataset.t,j=+e.target.dataset.i,d=s2.cur.m[id]||[],k=d.indexOf(j);
  if(e.target.checked&&k<0){d.push(j);bump('pratica',1,true)}
  if(!e.target.checked&&k>=0)d.splice(k,1);s2.cur.m[id]=d;save('tmm-pp',s2);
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

function route(h,c){ctx=c;
 if(h[0]==='tabelas')return mapa(h);
 if(h[0]==='missoes'){ctx.header('Missões do dia','',true);ctx.nav('curso');ctx.view.innerHTML=card();return}
 if(h[1]==='nova')return nova(h[2]);if(h[1]==='prova')return prova();if(h[1]==='res')return resultado(h[2]);
 praticaHome();
}
window.addEventListener('hashchange',function(){if(!/^#\/?tabelas/.test(location.hash)){var t=document.getElementById('tmsheet');if(t)t.remove()}});
window.Plus={route:route,missoesCard:card,missoes:list,widget:widget,setCtx:function(c){ctx=c},tick:tick};
setTimeout(tick,1500);
if(/^#\/?(tabelas|missoes|pratica)/.test(location.hash))setTimeout(function(){window.dispatchEvent(new HashChangeEvent('hashchange'))},0);
})();
