/* Roteiros das videoaulas. Cada passo: say (fala), cap (legenda, se diferente da fala),
   chap (nome do bloco), go (transação), sel (elemento), type (digitar), check, key (Enter/save/F8),
   hl (só destacar), card (quadro animado), hold (pausa extra em ms). */
(function(){
'use strict';
if(!window.VA)return;
var ui=VA.ui;
function d7(){var d=new Date();d.setDate(d.getDate()+7);var p=function(n){return(n<10?'0':'')+n};return p(d.getDate())+'.'+p(d.getMonth()+1)+'.'+d.getFullYear()}

/* quadro do ciclo P2P: on = etapas já vistas, at = etapa atual */
var P2P=[['Necessidade','ME51N requisição'],['Fonte','info record, contrato'],['Pedido','ME21N'],['Entrada','MIGO 101'],['Fatura','MIRO'],['Pagamento','FI (F110)']];
function p2p(at,title,sub){
 return '<span class="k">Ciclo de compras (P2P)</span><h2>'+title+'</h2>'+(sub?'<p>'+sub+'</p>':'')+'<div class="flow">'+P2P.map(function(x,i){
  return '<div class="n'+(i<=at?' on':'')+(i===at?' now':'')+(i===5?' fi':'')+'"><b>'+(i+1)+'. '+x[0]+'</b><i>'+x[1]+'</i></div>'}).join('')+'</div>';
}
/* razonetes: quais contas cada documento mexe */
function razo(stage,v){
 var t=function(on,nome,conta,deb,cred,cls){return '<div class="t'+(on?' on':'')+'"><b>'+nome+'<small>'+conta+'</small></b><div class="c"><div class="d">'+(deb||'')+'</div><div class="cr">'+(cred||'')+'</div></div></div>'};
 var a=stage>=1,b=stage>=2;
 return '<span class="k">O que cada documento lança na contabilidade</span><h2>'+(stage<2?'A MIGO lança o estoque contra a GR/IR':'A MIRO zera a GR/IR e cria a dívida com o fornecedor')+'</h2>'+
  '<p>Débito à esquerda (verde), crédito à direita (vermelho). Valores do exemplo, sem impostos.</p><div class="ts">'+
  t(a,'Estoque','BSX · 113100',a?v:'','')+
  t(a,'GR/IR','WRX · 211400',b?v:'',a?v:'')+
  t(b,'Fornecedor','200150 · 211000','',b?v:'')+'</div>'+
  (b?'<p class="zero" style="margin-top:12px;padding:6px 8px;border-radius:6px"><b>GR/IR: '+v+' a débito e '+v+' a crédito = saldo zero.</b> Se a fatura não chega, a GR/IR fica aberta: é ela que mostra "recebi e ainda não paguei".</p>':'');
}
var val=function(E){try{var d=E('S.po[S.lastPO]'),x=d.items[0];return E('nf')(x.qty*x.price/(x.per||1))}catch(e){return '225,00'}};

VA.aulas[3]={
 title:'O ciclo P2P inteiro',
 yourTurn:'Faça o mesmo ciclo sozinho: ME51N com 500 PC de PAR-M8, ME21N adotando a requisição, MIGO 101, MIRO e confira o histórico na ME23N. Os passos estão no botão abaixo.',
 steps:[
  {chap:'Abertura',card:p2p(-1,'Aula 3: o ciclo de compras do começo ao fim','Do pedido de material até a fatura do fornecedor, no simulador.'),
   say:'Olá! Nesta aula você vai ver o ciclo de compras inteiro, o famoso P2P, do inglês procure to pay. Vamos fazer uma compra de verdade no simulador, do começo ao fim.',cap:'Nesta aula: uma compra inteira no simulador, do começo ao fim (P2P, procure to pay).'},
  {card:p2p(0,'Seis etapas'),say:'São seis etapas. Primeiro alguém precisa do material: nasce uma requisição de compra.',cap:'1. Necessidade: alguém precisa do material e cria uma requisição.'},
  {card:p2p(1,'Seis etapas'),say:'Depois, compras escolhe a fonte de suprimento: um fornecedor com preço combinado no registro info, ou um contrato.',cap:'2. Fonte de suprimento: registro info, contrato, cotação.'},
  {card:p2p(2,'Seis etapas'),say:'Com a fonte definida, o comprador cria o pedido de compra e manda para o fornecedor.',cap:'3. Pedido de compra: o documento enviado ao fornecedor.'},
  {card:p2p(3,'Seis etapas'),say:'Quando o material chega, o almoxarifado lança a entrada de mercadorias, na MIGO.',cap:'4. Entrada de mercadorias (MIGO): o estoque sobe.'},
  {card:p2p(4,'Seis etapas'),say:'A nota fiscal do fornecedor é registrada na MIRO, conferindo com o pedido e com a entrada.',cap:'5. Fatura (MIRO): confere nota x pedido x entrada.'},
  {card:p2p(5,'Seis etapas'),say:'E o pagamento já é responsabilidade do financeiro, no módulo FI. O MM vai até a fatura.',cap:'6. Pagamento: já é FI. O MM termina na fatura.',hold:400},

  {chap:'1. Requisição · ME51N',card:'',go:'ME51N',say:'Vamos começar pela requisição. No campo de comando, digitamos ME51N.',cap:'ME51N: Criar requisição de compra.'},
  {sel:'#f-items-0-mat',type:'PAR-M8',say:'Na síntese de itens, o material: PAR-M8, um parafuso.',cap:'Material: PAR-M8 (parafuso M8).'},
  {sel:'#f-items-0-qty',type:'500',say:'Quantidade: quinhentas peças.',cap:'Quantidade: 500.'},
  {sel:'#f-items-0-dt',type:d7,say:'A data de remessa, ou seja, quando precisamos do material. Uma semana a partir de hoje.',cap:'Data de remessa: quando o material precisa chegar.'},
  {sel:'#f-items-0-pl',type:'1100',say:'Centro mil e cem, que é a fábrica.',cap:'Centro 1100.'},
  {sel:'#f-items-0-sl',type:'0001',say:'E depósito zero zero zero um.',cap:'Depósito 0001.'},
  {key:'Enter',say:'Enter. O sistema confere tudo e completa a descrição, a unidade e o grupo de mercadorias a partir do mestre de material.',cap:'Enter: o sistema completa texto, unidade e grupo de mercadorias do mestre de material.'},
  {key:'save',say:'Gravamos. Repare na barra de status, lá embaixo: ela mostra o número da requisição criada.',cap:'Gravar: a barra de status mostra o número da requisição.'},
  {sel:'#msg',hl:1,say:'A requisição está criada, mas ela ainda não é uma compra. É só um pedido interno.',cap:'Requisição criada. Ainda é um documento interno, não uma compra.',hold:500},

  {chap:'2. Pedido · ME21N',go:'ME21N',say:'Agora o comprador entra na ME21N para criar o pedido.',cap:'ME21N: Criar pedido.'},
  {sel:'#at [data-act=docov]',say:'Ele liga a visão geral de documentos, que mostra as requisições em aberto.',cap:'Visão geral de documentos: lista as requisições em aberto.'},
  {sel:function(){var n=VA.E('S.lastPR');return document.querySelector('[data-act=adopt][data-no="'+n+'"]')||document.querySelector('[data-act=adopt]')},
   say:'Clicamos em Adotar na nossa requisição. No SAP de verdade você arrasta a requisição para o carrinho. O item vem copiado para o pedido.',cap:'Adotar: o item da requisição é copiado para o pedido (no SAP real, arraste até o carrinho).'},
  {sel:'#f-h-lifnr',type:'200150',say:'No cabeçalho, o fornecedor: dois zero zero um cinco zero.',cap:'Fornecedor 200150.'},
  {key:'Enter',say:'Enter. O sistema busca o preço no registro info desse fornecedor com esse material.',cap:'Enter: o preço vem do registro info (fornecedor + material).'},
  {sel:'#f-items-0-price',hl:1,say:'Olha o preço líquido aqui. Ninguém digitou: veio do registro info. É assim que a fonte de suprimento entra no pedido.',cap:'Preço líquido: veio do registro info. Ninguém digitou.',hold:600},
  {sel:'#f-items-0-pr',hl:1,say:'E aqui fica o número da requisição de origem. É o vínculo entre os dois documentos.',cap:'Requisição de origem: o vínculo entre os documentos.'},
  {key:'save',say:'Gravamos o pedido. O número começa com quarenta e cinco, como no SAP padrão.',cap:'Gravar: pedido criado (número começa com 45).'},
  {sel:'#msg',hl:1,say:'Pronto, esse é o documento que vai para o fornecedor. Guarde esse número: a MIGO e a MIRO vão usar ele como referência.',cap:'Este número é a referência da MIGO e da MIRO.',hold:500},

  {chap:'3. Entrada · MIGO',go:'MIGO',say:'O caminhão chegou. O almoxarifado abre a MIGO.',cap:'MIGO: entrada de mercadorias.'},
  {sel:'#f-act',hl:1,say:'Ação A zero um, entrada de mercadorias, com referência a um pedido.',cap:'A01 Entrada de mercadorias · R01 Pedido.'},
  {sel:'#f-no',type:function(E){return E('S.lastPO')},say:'Informamos o número do pedido.',cap:'Número do pedido.'},
  {key:'Enter',say:'Enter, e os dados do pedido entram na tela: fornecedor no cabeçalho, itens em aberto embaixo.',cap:'Enter: o pedido entra na tela, com os itens em aberto.'},
  {sel:'#f-bwart',hl:1,say:'O tipo de movimento é o cento e um: entrada para pedido, em estoque de utilização livre.',cap:'Movimento 101 = entrada para pedido, estoque de utilização livre.'},
  {sel:'#f-items-0-ok',check:1,say:'Marcamos o item OK. Sem esse visto, a MIGO não lança nada. Esse é um erro clássico de usuário em ticket.',cap:'Item OK: sem ele a MIGO não lança (erro clássico em ticket).'},
  {key:'save',say:'Lançamos. Nascem dois documentos: o documento de material, e junto um documento contábil.',cap:'Lançar: nasce o documento de material (e um contábil junto).'},
  {sel:'#msg',hl:1,say:'O estoque subiu e o pedido ganhou uma linha de entrada no histórico.',cap:'Estoque subiu; o pedido ganhou uma linha de entrada no histórico.'},
  {card:function(){return razo(1,val(VA.E))},say:'E na contabilidade? A entrada debita a conta de estoque e credita a conta GR/IR, a conta transitória de mercadoria recebida e ainda não faturada.',cap:'Contabilidade da entrada: débito Estoque, crédito GR/IR (recebido e não faturado).',hold:600},

  {chap:'4. Fatura · MIRO',card:'',go:'MIRO',say:'Chegou a nota fiscal. Vamos para a MIRO.',cap:'MIRO: registrar fatura recebida.'},
  {sel:'#f-po',type:function(E){return E('S.lastPO')},say:'Informamos o pedido de referência.',cap:'Pedido de referência.'},
  {fn:function(E){var e=document.getElementById('f-po');if(e)e.focus()},key:'Enter',say:'Enter: o sistema propõe os itens que já tiveram entrada e ainda não foram faturados.',cap:'Enter: o sistema propõe os itens com entrada e sem fatura.'},
  {sel:'#f-xblnr',type:'000045678-1',say:'Na referência, o número e a série da nota do fornecedor.',cap:'Referência: número-série da nota.'},
  {sel:'#f-amt',type:function(E){try{var t=E('miroTot()');return E('nf')(t.it+t.ipi)}catch(e){return ''}},say:'Montante: o valor total da nota, com impostos, exatamente como está no papel.',cap:'Montante: valor total da nota, com impostos.'},
  {key:'Enter',say:'Enter. O sistema calcula os impostos e compara com o esperado.',cap:'Enter: o sistema calcula impostos e compara.'},
  {sel:function(){var l=document.querySelector('.lamp');return l&&l.parentElement},hl:1,say:'Saldo zero e luz verde: a nota bate com o pedido e com a entrada. Se o preço estivesse diferente além da tolerância, a fatura ficaria bloqueada para pagamento.',cap:'Saldo zero, luz verde. Diferença acima da tolerância = fatura bloqueada (R).'},
  {sel:'[data-act=tab][data-v=nf]',say:'Na aba Nota fiscal, informamos o número da nota fiscal eletrônica, com nove dígitos. Sem ele a MIRO não grava.',cap:'Aba Nota fiscal: número da NF-e (9 dígitos). Sem ele a MIRO não grava.'},
  {sel:'#f-nfenum',type:'000045678',say:'Zero zero zero, zero quatro cinco, seis sete oito.',cap:'NF-e 000045678.'},
  {sel:'#at [data-act=simu]',say:'Antes de lançar, Simular mostra a contabilização que vai sair.',cap:'Simular: mostra a contabilização antes de lançar.',hold:1200},
  {fn:function(E){E('closePop()')},key:'save',say:'Tudo certo. Gravamos a fatura.',cap:'Gravar: fatura lançada.'},
  {sel:'#msg',hl:1,say:'Documento de faturamento criado.',cap:'Documento de faturamento criado.'},
  {card:function(){return razo(2,val(VA.E))},say:'Na contabilidade, a fatura debita a GR/IR e credita o fornecedor. A GR/IR zera: o que foi recebido agora está faturado. E o fornecedor fica com uma partida em aberto, que o financeiro vai pagar.',cap:'Fatura: débito GR/IR, crédito Fornecedor. A GR/IR zera; o FI paga o fornecedor.',hold:1200},

  {chap:'5. Conferir · ME23N',card:'',go:'ME23N',o:{itab:'hst'},say:'Por último, a conferência. Na ME23N, aba histórico do pedido.',cap:'ME23N, aba Histórico do pedido.'},
  {sel:'.tp .gw',hl:1,say:'Aqui estão a entrada, com a sigla EM, e a fatura, RE. Essa é a tabela EKBE. Num ticket de compras, é a primeira coisa que um engenheiro de suporte olha.',cap:'EM (entrada) e RE (fatura): tabela EKBE. Primeira coisa a olhar num ticket de compras.',hold:800},
  {card:p2p(4,'Resumo','Requisição, pedido, entrada e fatura, ligados pelo número do pedido. O pagamento segue no FI.'),say:'Recapitulando: requisição, pedido, entrada e fatura, todos ligados pelo número do pedido. Agora é a sua vez de fazer sozinho.',cap:'Requisição > pedido > entrada > fatura, ligados pelo pedido.',hold:600}
 ]
};
})();
