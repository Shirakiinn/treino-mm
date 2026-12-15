/* Roteiros do modo "Me guie". Passos (ver web/guia.js):
   tx (abrir transação) | sel+val (preencher) | key enter/save/exec | click | until (condição) | info (só ler).
   Use `crase` para destacar códigos no texto. */
(function(){
'use strict';
if(!window.GUIA)return;
var A=GUIA.aulas;
var q=function(s){return document.querySelector(s)};
function d7(){var d=new Date();d.setDate(d.getDate()+7);var p=function(n){return(n<10?'0':'')+n};return p(d.getDate())+'.'+p(d.getMonth()+1)+'.'+d.getFullYear()}
/* "gravou um documento novo" (compara com o número que existia quando o passo começou) */
function novo(k){return function(E,r){return String(E('S.last'+k))!==String(r.base[k])}}
function marcado(sel){return function(){var e=q(sel);return !!e&&e.checked}}
function clicar(sel){return function(){var e=q(sel);if(e)e.click()}}
function pop(re){return function(){var o=q('#ovl');return !!o&&!o.hidden&&re.test(o.innerText)}}
function put(sel,v){var e=q(sel);if(!e)return;e.focus();e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}
function aba(v){return '[data-act=tab][data-v='+v+']'}
function abaOn(v){return function(){var t=q(aba(v));return !!t&&/\b(on|sel|act)\b/.test(t.className+' '+(t.parentElement?t.parentElement.className:''))||!!t&&t.getAttribute('aria-selected')==='true'}}
var OK_MIGO={sel:'#f-items-0-ok',say:'Marque o **Item OK** do item. Sem esse visto a MIGO não lança nada (erro clássico em chamado).',until:marcado('#f-items-0-ok'),show:clicar('#f-items-0-ok'),hint:'É a caixinha "Item OK" na linha do item (ou embaixo, no detalhe).'};

A[1]={title:'Navegar no SAP GUI',end:'Agora faça a prática da aula sozinho: abra pelo menu, use F1 em outros campos e anote programa e tela.',steps:[
 {info:1,say:'Neste guia você vai abrir um pedido, descobrir a tabela e o campo de um dado com **F1** e ver o programa da tela em **Sistema > Status**. É o kit básico de quem abre chamado.'},
 {tx:'ME23N',say:'No campo de comando, lá em cima, digite `ME23N` e tecle Enter. É a transação de exibir pedido.'},
 {sel:'#f-h-lifnr',say:'O pedido 4500000456 já abre na tela. Toque no campo **Fornecedor** (está destacado).',until:function(){return document.activeElement===q('#f-h-lifnr')},show:function(){q('#f-h-lifnr').focus()}},
 {key:'f1',say:'Agora aperte **F1** (na barra de baixo ou no teclado). O SAP mostra a ajuda do campo, com tabela e campo técnicos.',until:pop(/Assistente de desempenho|Ajuda/),show:function(E){E('GA.f1()')},hint:'Com o cursor no campo Fornecedor, use o botão F1 da barra de baixo.'},
 {info:1,free:1,say:'Na ajuda aparecem o texto do campo e os dados técnicos: este é o `EKKO-LIFNR` (tabela EKKO, cabeçalho do pedido; campo LIFNR, fornecedor). Feche a janela quando terminar de ler.'},
 {until:pop(/Sistema: status/),free:1,say:'Agora abra o menu **Sistema > Status**. Ele mostra a transação, o programa e o número da tela.',show:function(E){E('closePop()');E('GA.status()')},hint:'Menu Sistema (na barra de menus, ou Menu ▾ no celular) > Status.'},
 {info:1,free:1,say:'Programa `SAPLMEGUI`, tela `0014`. Em chamado, transação + programa + tela + mensagem é o que o engenheiro precisa para reproduzir o erro. Feche a janela.'}
]};

A[3]={title:'O ciclo P2P',end:'Agora faça o ciclo inteiro sozinho: requisição, pedido, MIGO, MIRO e ME23N, com outra quantidade.',steps:[
 {info:1,say:'Vamos fazer uma compra inteira: **requisição > pedido > entrada > fatura**, e conferir tudo no histórico do pedido. Você faz, eu aponto.'},
 {tx:'ME51N',say:'Abra a `ME51N` (criar requisição de compra): digite no campo de comando e tecle Enter.'},
 {sel:'#f-items-0-mat',val:'PAR-M8',say:'Na síntese de itens, no campo **Material**, digite `PAR-M8`.'},
 {sel:'#f-items-0-qty',val:'500',say:'**Quantidade**: `500`.'},
 {sel:'#f-items-0-dt',val:/\d\d\.\d\d\.20\d\d/,say:'**Data de remessa**: quando o material precisa chegar. Use uma data daqui a uma semana, por exemplo `'+d7()+'`.',show:function(){put('#f-items-0-dt',d7())},hint:'Formato DD.MM.AAAA, por exemplo '+d7()+'.'},
 {sel:'#f-items-0-pl',val:'1100',say:'**Centro**: `1100` (a fábrica). Já vem preenchido; confira.'},
 {sel:'#f-items-0-sl',val:'0001',say:'**Depósito**: `0001`.'},
 {key:'enter',say:'Tecle **Enter**. O sistema confere e completa descrição, unidade e grupo de mercadorias a partir do mestre de material.',until:function(){var e=q('#f-items-0-t');return !!e&&!!e.value},fix:'Confira material, quantidade, data e depósito.'},
 {key:'save',say:'**Grave** (disquete ou "Gravar" na barra de baixo). A barra de status mostra o número da requisição.',until:novo('PR')},
 {info:1,say:'Requisição criada. Ela ainda é um documento interno: ninguém comprou nada. Agora o comprador transforma em pedido.'},
 {tx:'ME21N',say:'Abra a `ME21N` (criar pedido).'},
 {click:'#at [data-act=docov]',say:'Ligue a **Visão geral de documentos** (botão destacado). Ela lista as requisições em aberto.',until:function(){return !!q('[data-act=adopt]')}},
 {click:function(E){return q('[data-act=adopt][data-no="'+E('S.lastPR')+'"]')||q('[data-act=adopt]')},say:function(E){return 'Toque em **Adotar** na requisição `'+E('S.lastPR')+'` (a que você criou). No SAP real você arrasta a requisição até o carrinho.'},until:function(E){var e=q('#f-items-0-pr');return !!e&&e.value===String(E('S.lastPR'))}},
 {sel:'#f-h-lifnr',val:'200150',say:'No cabeçalho, **Fornecedor**: `200150`.'},
 {key:'enter',say:'Tecle **Enter**. O preço vem sozinho do registro info (fornecedor + material).',until:function(){var e=q('#f-items-0-price');return !!e&&!!e.value}},
 {info:1,say:'Repare no **Preço líquido**: ninguém digitou, veio do registro info. E o campo **Requisição** do item guarda o vínculo com a requisição de origem.'},
 {key:'save',say:'**Grave** o pedido. O número começa com 45.',until:novo('PO')},
 {tx:'MIGO',say:'O material chegou. Abra a `MIGO`.'},
 {sel:'#f-act',val:'A01',say:'Confira a ação **A01 Entrada de mercadorias** com referência **R01 Pedido**.'},
 {sel:'#f-no',val:function(E){return String(E('S.lastPO'))},say:function(E){return 'No número do documento, digite o seu pedido: `'+E('S.lastPO')+'`.'}},
 {key:'enter',say:'Tecle **Enter**: os itens em aberto do pedido entram na tela.',until:function(){return !!q('#f-items-0-ok')}},
 OK_MIGO,
 {key:'save',say:'**Lance** (Gravar/Lançar). Nasce o documento de material e, junto, o documento contábil: estoque a débito, GR/IR a crédito.',until:novo('MD')},
 {tx:'MIRO',say:'Chegou a nota fiscal. Abra a `MIRO`.'},
 {sel:'#f-po',val:function(E){return String(E('S.lastPO'))},say:function(E){return 'Em **Pedido**, digite `'+E('S.lastPO')+'`.'}},
 {key:'enter',say:'Tecle **Enter**: o sistema propõe os itens com entrada e sem fatura.',until:function(){return !!q('#f-items-0-amt')}},
 {sel:'#f-xblnr',val:/\S+/,say:'**Referência**: número e série da nota do fornecedor, por exemplo `000045678-1`.',show:function(){put('#f-xblnr','000045678-1')}},
 {sel:'#f-amt',val:function(E){var t=E('miroTot()');return E('nf')(t.it+t.ipi)},say:function(E){var t=E('miroTot()');return '**Montante**: o total da nota com impostos, como está no papel: `'+E('nf')(t.it+t.ipi)+'` (mercadoria + IPI).'}},
 {key:'enter',say:'Tecle **Enter**. O saldo deve ficar zero, com luz verde.',until:function(E){return Math.abs(E('miroTot()').bal)<0.005}},
 {click:aba('nf'),say:'Abra a aba **Nota fiscal**.',until:function(){return !!q('#f-nfenum')}},
 {sel:'#f-nfenum',val:/^\d{9}$/,say:'Número da NF-e com 9 dígitos, por exemplo `000045678`. Sem ele a MIRO não grava.',show:function(){put('#f-nfenum','000045678')}},
 {key:'save',say:'**Grave** a fatura. Na contabilidade, ela debita a GR/IR e credita o fornecedor.',until:novo('IV')},
 {tx:'ME23N',say:'Para conferir, abra a `ME23N`.'},
 {info:1,say:function(E){return 'Se não for o seu pedido, use **Outro pedido** e digite `'+E('S.lastPO')+'`. No item, abra a aba **Histórico do pedido**: EM é a entrada, RE é a fatura (tabela EKBE). É a primeira coisa que o suporte olha num chamado de compras.'}}
]};

A[7]={title:'Requisição de compra',end:'Agora, sozinho: faça a requisição de material de escritório com classificação K e mude a quantidade na ME52N.',steps:[
 {tx:'ME51N',say:'Abra a `ME51N`.'},
 {sel:'#f-items-0-mat',val:'PAR-M8',say:'**Material** `PAR-M8`: uma requisição para estoque, sem classificação contábil.'},
 {sel:'#f-items-0-qty',val:'200',say:'**Quantidade**: `200`.'},
 {sel:'#f-items-0-dt',val:/\d\d\.\d\d\.20\d\d/,say:'**Data de remessa** daqui a uma semana: `'+d7()+'`.',show:function(){put('#f-items-0-dt',d7())}},
 {sel:'#f-items-0-sl',val:'0001',say:'**Depósito** `0001`.'},
 {key:'enter',say:'**Enter** para o sistema completar os dados do mestre.',until:function(){var e=q('#f-items-0-t');return !!e&&!!e.value}},
 {key:'save',say:'**Grave**. Anote o número que aparece na barra de status.',until:novo('PR')},
 {info:1,say:'Sem classificação contábil, o material entra em estoque e é avaliado. Com classificação **K** (centro de custo), ele é consumido direto: é o caso do material de escritório da prática.'}
]};

A[14]={title:'Entradas de mercadoria',end:'Agora, sozinho: faça a entrada 103 e depois a 105, e a devolução 122 de 50 UN.',steps:[
 {tx:'MIGO',say:'Abra a `MIGO`.'},
 {sel:'#f-act',val:'A01',say:'Ação **A01 Entrada de mercadorias**, referência **R01 Pedido**.'},
 {sel:'#f-no',val:'4500000456',say:'Pedido `4500000456`.'},
 {key:'enter',say:'**Enter** para trazer o item do pedido.',until:function(){return !!q('#f-items-0-ok')}},
 {sel:'#f-items-0-qty',val:'300',say:'Entrada **parcial**: o fornecedor mandou só parte. Troque a quantidade para `300`.'},
 OK_MIGO,
 {key:'save',say:'**Lance**. O pedido fica com o resto em aberto.',until:novo('MD')},
 {info:1,say:function(E){return 'Documento de material `'+E('S.lastMD')+'` lançado. Agora imagine que a quantidade estava errada: vamos estornar.'}},
 {sel:'#f-act',val:'A03',say:'Troque a ação para **A03 Estorno**.'},
 {sel:'#f-no',val:function(E){return String(E('S.lastMD'))},say:function(E){return 'Número do **documento de material**: `'+E('S.lastMD')+'` (o que você acabou de lançar).'}},
 {key:'enter',say:'**Enter**: o item vem com o movimento **102**, o estorno do 101.',until:function(){return !!q('#f-items-0-ok')}},
 {sel:'#f-items-0-ok',say:'Confira o **Item OK** marcado.',until:marcado('#f-items-0-ok'),show:clicar('#f-items-0-ok')},
 {key:'save',say:'**Lance** o estorno. O estoque e a GR/IR voltam ao que eram.',until:novo('MD')},
 {info:1,say:'Estorno feito com um documento novo (102). No SAP nada é apagado: tudo fica no histórico do pedido e na `MB51`.'}
]};

A[15]={title:'Saída para centro de custo',end:'Agora, sozinho: crie uma reserva na MB21 e dê a saída com referência a ela.',steps:[
 {tx:'MIGO',say:'Abra a `MIGO`.'},
 {sel:'#f-act',val:'A07',say:'Ação **A07 Saída de mercadorias**.'},
 {sel:'#f-bwart',val:'201',say:'Movimento **201**: consumo para centro de custo.'},
 {sel:'#f-items-0-mat',val:'PAR-M8',say:'**Material** `PAR-M8`.'},
 {sel:'#f-items-0-qty',val:'20',say:'**Quantidade** `20`.'},
 {sel:'#f-items-0-kostl',val:'4100',say:'**Centro de custo** `4100` (Manutenção). Sem ele, o 201 não lança.'},
 {key:'enter',say:'**Enter** para validar.',until:function(){var e=q('#f-items-0-t');return !!e&&!!e.value}},
 OK_MIGO,
 {key:'save',say:'**Lance**. O estoque cai e o custo vai para o centro 4100.',until:novo('MD')},
 {info:1,say:'Na contabilidade: débito na conta de consumo (GBB/VBR) com o centro de custo, crédito no estoque (BSX).'}
]};

A[16]={title:'Transferência entre depósitos',end:'Agora, sozinho: faça a 301 entre centros e a 303 + 305 em duas etapas, olhando o trânsito no MMBE.',steps:[
 {tx:'MIGO',say:'Abra a `MIGO`.'},
 {sel:'#f-act',val:'A08',say:'Ação **A08 Transferência**.'},
 {sel:'#f-bwart',val:'311',say:'Movimento **311**: de um depósito para outro no mesmo centro.'},
 {sel:'#f-items-0-mat',val:'PAR-M8',say:'**Material** `PAR-M8`.'},
 {sel:'#f-items-0-qty',val:'100',say:'**Quantidade** `100`.'},
 {sel:'#f-items-0-sl',val:'0001',say:'Depósito de **origem** `0001`.'},
 {sel:'#f-items-0-sl2',val:'0002',say:'Depósito de **destino** `0002` (Almoxarifado).'},
 {key:'enter',say:'**Enter** para validar.',until:function(){var e=q('#f-items-0-t');return !!e&&!!e.value}},
 OK_MIGO,
 {key:'save',say:'**Lance**.',until:novo('MD')},
 {tx:'MMBE',say:'Confira o estoque: abra a `MMBE`.'},
 {key:'exec',say:'Material `PAR-M8` já vem preenchido. **Execute** (F8) e veja os 100 no depósito 0002.',until:function(E){return E('cur')==='MMBE'&&!q('#f-mat')}}
]};

A[17]={title:'Inventário físico',end:'Agora, sozinho: faça outro inventário contando a mais e veja o movimento 701.',steps:[
 {tx:'MI01',say:'Abra a `MI01` (criar documento de inventário).'},
 {sel:'#f-sl',val:'0001',say:'Centro `1100` e depósito `0001` (confira).'},
 {key:'enter',say:'**Enter** para ir aos itens.',until:function(){return !!q('#f-items-0-mat')}},
 {sel:'#f-items-0-mat',val:'PAR-M8',say:'**Material** `PAR-M8`.'},
 {key:'save',say:'**Grave**. O documento de inventário bloqueia o material para movimentos até a contagem.',until:function(E){return /inventário \d+ criado/i.test(q('#msg').innerText)}},
 {tx:'MI04',say:'Abra a `MI04` (registrar contagem).'},
 {key:'enter',say:'O número do documento já vem. **Enter**.',until:function(){return !!q('#f-items-0-cnt')}},
 {sel:'#f-items-0-cnt',val:function(E){try{var pi=E('S.pi'),k=Object.keys(pi).pop();return String(pi[k].items[0].book-3)}catch(e){return ''}},say:function(E){var b=0;try{var pi=E('S.pi'),k=Object.keys(pi).pop();b=pi[k].items[0].book}catch(e){}return 'O sistema tem `'+E('nf')(b,0)+'`. Conte **3 a menos**: digite `'+(b-3)+'`.'}},
 {key:'save',say:'**Grave** a contagem.',until:function(){return /Contagem registrada/i.test(q('#msg').innerText)}},
 {tx:'MI07',say:'Abra a `MI07` (lançar diferenças).'},
 {key:'enter',say:'**Enter**: aparece a diferença de -3 com o movimento **702**.',until:function(){return !!q('#f-items-0-ok')}},
 {key:'save',say:'**Grave** para lançar a diferença.',until:novo('MD')},
 {info:1,say:'A perda de 3 UN saiu do estoque contra a conta de diferença de inventário. Confira o movimento 702 na `MB51`.'}
]};

A[19]={title:'Fatura bloqueada por preço',end:'Agora, sozinho: pré-edite uma fatura na MIR7 e estorne outra na MR8M.',steps:[
 {info:1,say:'Para ter o que faturar, primeiro damos entrada no pedido 4500000456. Depois a nota vem **8% mais cara** que o pedido (a tolerância é 5%).'},
 {tx:'MIGO',say:'Abra a `MIGO`.'},
 {sel:'#f-no',val:'4500000456',say:'Ação A01, pedido `4500000456`.'},
 {key:'enter',say:'**Enter**.',until:function(){return !!q('#f-items-0-ok')}},
 OK_MIGO,
 {key:'save',say:'**Lance** a entrada.',until:novo('MD')},
 {tx:'MIRO',say:'Abra a `MIRO`.'},
 {sel:'#f-po',val:'4500000456',say:'**Pedido** `4500000456`.'},
 {key:'enter',say:'**Enter** para trazer o item.',until:function(){return !!q('#f-items-0-amt')}},
 {sel:'#f-items-0-amt',val:function(E,r){return r.v8},pre:function(E,r){var e=q('#f-items-0-amt');r.v8=e?E('nf')(Math.round(parseFloat(e.value.replace(/\./g,'').replace(',','.'))*108)/100):''},
  say:function(E){var e=q('#f-items-0-amt');var v=e?parseFloat(e.value.replace(/\./g,'').replace(',','.')):0;return 'O pedido vale `'+E('nf')(v)+'`, mas o fornecedor cobrou 8% a mais. No **Montante do item**, digite `'+E('nf')(Math.round(v*108)/100)+'`.'}},
 {key:'enter',say:'**Enter** para recalcular.',until:function(E){return E('miroTot()').it>0}},
 {sel:'#f-xblnr',val:/\S+/,say:'**Referência** da nota, por exemplo `000046001-1`.',show:function(){put('#f-xblnr','000046001-1')}},
 {sel:'#f-amt',val:function(E){var t=E('miroTot()');return E('nf')(t.it+t.ipi)},say:function(E){var t=E('miroTot()');return '**Montante** total da nota: `'+E('nf')(t.it+t.ipi)+'`.'}},
 {key:'enter',say:'**Enter**. Saldo zero: a nota bate com ela mesma, mas não com o pedido.',until:function(E){return Math.abs(E('miroTot()').bal)<0.005}},
 {click:aba('nf'),say:'Aba **Nota fiscal**.',until:function(){return !!q('#f-nfenum')}},
 {sel:'#f-nfenum',val:/^\d{9}$/,say:'NF-e com 9 dígitos: `000046001`.',show:function(){put('#f-nfenum','000046001')}},
 {key:'save',say:'**Grave**. Leia a barra de status.',until:novo('IV')},
 {info:1,say:'"Bloqueado para pagamento": a diferença de preço passou da tolerância e a fatura ganhou o bloqueio **R**. O financeiro não paga até alguém liberar.'},
 {tx:'MRBR',say:'Abra a `MRBR` (liberar faturas bloqueadas).'},
 {key:'exec',say:'**Execute** (F8).',until:function(){return !!q('#f-items-0-ok')}},
 {sel:'#f-items-0-ok',say:'Marque a sua fatura (motivo: diferença de preço).',until:marcado('#f-items-0-ok'),show:clicar('#f-items-0-ok')},
 {click:'[data-act=rel]',say:'Toque em **Marcar as selecionadas** para liberar.',until:function(){return /marcado/i.test(q('#msg').innerText)}},
 {key:'save',say:'**Grave** para liberar de vez.',until:function(){return /liberado/i.test(q('#msg').innerText)}},
 {info:1,say:'Fatura liberada: agora o F110 pode pagar. Em chamado, "a fatura não foi paga" muitas vezes é isto: bloqueio R esquecido na MRBR.'}
]};
})();
