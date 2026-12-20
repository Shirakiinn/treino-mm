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
A['23C']={title:'Entrega fiscal IBS/CBS',end:'Agora escreva a resposta ao cliente: o que foi aplicado, como testou, o que mudou e o que não mudou.',steps:[
 {info:1,say:'Vamos aplicar o pacote fiscal BR-2026.12: **reproduzir o erro antes**, conferir e importar a request, e **testar depois** com uma nota nova. Leia o release note na aula se ainda não leu.'},
 {info:1,say:function(E){return E('tlrOK()')?'Atenção: a request DEVK900140 já foi importada neste simulador, então o "antes" não vai reproduzir. Para refazer do zero, use Sistema > Restaurar dados no simulador.':'A request ainda não foi importada: o erro vai aparecer no "antes".'}},
 {tx:'MIRO',say:'**Antes.** Abra a `MIRO`.'},
 {sel:'#f-po',val:'4500000457',say:'Pedido `4500000457`: chapa CHP-AC2 do fornecedor 200160, de MG, com 1.000 KG recebidos e não faturados.'},
 {key:'enter',say:'**Enter** para trazer o item.',until:function(){return !!q('#f-items-0-amt')},fix:'Se disser que não há entrada pendente, a fatura já foi feita: siga para a SE09.'},
 {sel:'#f-xblnr',val:/\S+/,say:'**Referência** da nota, por exemplo `000004500-1`.',show:function(){put('#f-xblnr','000004500-1')}},
 {sel:'#f-amt',val:function(E){var t=E('miroTot()');return E('nf')(t.it+t.ipi)},say:function(E){var t=E('miroTot()');return '**Montante**: `'+E('nf')(t.it+t.ipi)+'`.'}},
 {key:'enter',say:'**Enter**: saldo zero.',until:function(E){return Math.abs(E('miroTot()').bal)<0.005}},
 {click:aba('nf'),say:'Aba **Nota fiscal**.',until:function(){return !!q('#f-nfenum')}},
 {sel:'#f-nfenum',val:/^\d{9}$/,say:'NF-e `000004500`.',show:function(){put('#f-nfenum','000004500')}},
 {key:'save',say:'**Grave** a fatura.',until:novo('IV')},
 {tx:'J1B3N',say:'Abra a `J1B3N` para ver a NF que acabou de nascer.'},
 {key:'enter',say:'O número já vem preenchido. **Enter**.',until:function(E){return E('cur')==='J1B3N'&&!q('#f-no')}},
 {click:aba('imp'),say:'Aba **Impostos**.',until:function(){var t=q(aba('imp'));return !!t&&/\bon\b/.test(t.className)}},
 {info:1,say:'CBS e IBS **zerados** e cClassTrib vazio: o erro se reproduz. Esse é o seu "antes".'},
 {tx:'SLG1',say:'Confira o log: abra a `SLG1`.'},
 {key:'exec',say:'Objeto J1BNFE já vem. **Execute** (F8).',until:function(E){return E('cur')==='SLG1'&&E('T.scr')===1}},
 {info:1,say:'Primeira linha: "Nenhuma regra de IBS/CBS encontrada para NCM 7208.39.90, CFOP 2101". É exatamente o problema que o release note diz corrigir.'},
 {tx:'SE09',say:'Agora a request. Abra a `SE09`.'},
 {click:function(){var tr=[].slice.call(document.querySelectorAll('#ct tr')).filter(function(t){return /DEVK900140/.test(t.innerText)})[0];return tr&&tr.querySelector('[data-act=trs]')},say:'Selecione a linha da `DEVK900140` (o quadradinho no começo da linha).',until:function(){var tr=[].slice.call(document.querySelectorAll('#ct tr.rsl'));return tr.some(function(t){return /DEVK900140/.test(t.innerText)})}},
 {click:'#at [data-act=trobj]',say:'Toque em **Objetos** e confira tabela, programa e documentação.',until:pop(/R3TR|Objetos/)},
 {info:1,say:'Confira também na lista que a `DEVK900101` (o pré-requisito) já está importada. Feche a janela.'},
 {tx:'STMS',say:'Abra a `STMS` (fila de importação de produção).'},
 {click:function(){var tr=[].slice.call(document.querySelectorAll('#ct tr')).filter(function(t){return /DEVK900140/.test(t.innerText)})[0];return tr&&tr.querySelector('[data-act=trs]')},say:'Selecione a `DEVK900140`.',until:function(){return [].slice.call(document.querySelectorAll('#ct tr.rsl')).some(function(t){return /DEVK900140/.test(t.innerText)})}},
 {click:'#at [data-act=imp]',say:'**Importar request** e confirme com **Sim**.',until:function(E){return !!E('tlrOK()')},show:function(E){var b=q('#at [data-act=imp]');if(b)b.click();setTimeout(function(){var y=[].slice.call(document.querySelectorAll('#ovl button')).filter(function(x){return /Sim/.test(x.innerText)})[0];if(y)y.click()},300)}},
 {tx:'J1BTAX',say:'Confira a regra: abra a `J1BTAX`.'},
 {click:aba('ref'),say:'Aba **Reforma: IBS/CBS**: a linha nova de NCM 7208.39.90 com CFOP 2101 aparece destacada.',until:function(){var t=q(aba('ref'));return !!t&&/\bon\b/.test(t.className)}},
 {tx:'MIGO',say:'**Depois.** Faça uma nota nova do mesmo material. Abra a `MIGO`.'},
 {sel:'#f-no',val:'4500000457',say:'Entrada (A01) do pedido `4500000457`: os outros 1.000 KG.'},
 {key:'enter',say:'**Enter**.',until:function(){return !!q('#f-items-0-ok')}},
 OK_MIGO,
 {key:'save',say:'**Lance**.',until:novo('MD')},
 {tx:'MIRO',say:'Agora a `MIRO`.'},
 {sel:'#f-po',val:'4500000457',say:'Pedido `4500000457`.'},
 {key:'enter',say:'**Enter**.',until:function(){return !!q('#f-items-0-amt')}},
 {sel:'#f-xblnr',val:/\S+/,say:'Referência `000004501-1`.',show:function(){put('#f-xblnr','000004501-1')}},
 {sel:'#f-amt',val:function(E){var t=E('miroTot()');return E('nf')(t.it+t.ipi)},say:function(E){var t=E('miroTot()');return '**Montante**: `'+E('nf')(t.it+t.ipi)+'`.'}},
 {key:'enter',say:'**Enter**.',until:function(E){return Math.abs(E('miroTot()').bal)<0.005}},
 {click:aba('nf'),say:'Aba **Nota fiscal**.',until:function(){return !!q('#f-nfenum')}},
 {sel:'#f-nfenum',val:/^\d{9}$/,say:'NF-e `000004501`.',show:function(){put('#f-nfenum','000004501')}},
 {key:'save',say:'**Grave**.',until:novo('IV')},
 {tx:'J1B3N',say:'Abra a `J1B3N`.'},
 {key:'enter',say:'**Enter**.',until:function(E){return E('cur')==='J1B3N'&&!q('#f-no')}},
 {click:aba('imp'),say:'Aba **Impostos**: CBS 0,90% e IBS 0,10% calculados, CST 000 e cClassTrib 000001. Correção comprovada.',until:function(){var t=q(aba('imp'));return !!t&&/\bon\b/.test(t.className)}},
 {info:1,say:'A NF do "antes" continua zerada: a correção não é retroativa. Na resposta ao cliente, diga o que foi aplicado, o teste com antes e depois, e que as notas antigas ficam para o fiscal decidir.'}
]};/* ---------- mais aulas (2026-12-15) ---------- */
var scr1=function(E){return E('T.scr')===1};
function tab(v,say){return {click:aba(v),say:say,until:function(){var t=q(aba(v));return !!t&&/\bon\b/.test(t.className)}}}
var POPOK={click:'#ovl [data-pb="0"]',say:'Confirme com o botão ✓ da janela.',until:function(){var o=q('#ovl');return !o||o.hidden}};

A['P1']={title:'Menu do SAP',end:'Agora, sozinho: abra a FB03 de novo pelo campo de comando (/nFB03) e use o F1 no campo Nº documento.',prep:function(E){E('closePop();clean();go("SMEN")')},steps:[
 {info:1,say:'Esta é a tela inicial, o **Menu de acesso fácil** (transação `SMEN`). De dentro de qualquer transação, `/nSMEN` volta para cá.'},
 {info:1,say:'A árvore à esquerda é o menu padrão, dividido por área: **Logística**, **Contabilidade** e outras. Cada folha é uma transação.'},
 {click:function(){return q('[data-act=run][data-tc="FB03"]')},say:'Abra **Contabilidade > Contabilidade financeira** e toque em **FB03 - Exibir documento**.',until:function(E){return E('cur')==='FB03'},show:function(E){E('go("FB03")')}},
 {info:1,say:'Mesma transação que você abriria digitando `/nFB03` no campo de comando. No dia a dia quase todo mundo digita o código; a árvore ajuda a descobrir onde as coisas ficam. Com o cursor num campo, **F1** mostra a tabela e o campo técnicos, e **Sistema > Status** mostra a transação e a tela.'}
]};
A['P2']={title:'Ler um documento contábil',end:'Agora, sozinho: abra outro documento na FB03 (F4) e diga o que foi debitado e o que foi creditado.',steps:[
 {tx:'FB03',say:'Abra a `FB03` (exibir documento contábil).'},
 {sel:'#f-no',val:'5100600700',say:'Documento `5100600700`, uma fatura de fornecedor (tipo RE).'},
 {key:'enter',say:'**Enter**.',until:function(E){return E('T.scr')===1}},
 {info:1,say:'No cabeçalho: empresa, tipo de documento e **transação de origem** (de onde o lançamento veio).'},
 {info:1,say:'Nas linhas: o **fornecedor** fica a crédito (a empresa passou a dever) e a outra conta a débito. A soma de débitos e créditos fecha em zero: são as **partidas dobradas**.'}
]};
A['P3']={title:'Preço e controle de preço',end:'Agora, sozinho: calcule o novo preço médio se entrassem 1.000 UN a R$ 0,60.',steps:[
 {tx:'MM03',say:'Abra a `MM03`.'},
 {key:'enter',say:'Material `PAR-M8` já vem. **Enter**.',until:pop(/Seleção de visões/)},
 {sel:'#ovl input[data-v=ct]',say:'Deixe marcada a visão **Contabilidade 1**.',until:function(){var e=q('#ovl input[data-v=ct]');return !!e&&e.checked},show:function(){var e=q('#ovl input[data-v=ct]');if(e&&!e.checked)e.click()}},
 {click:'#ovl [data-pb="0"]',say:'Confirme (✓).',until:pop(/Níveis organizacionais/)},
 {click:'#ovl [data-pb="0"]',say:'Centro e depósito já vêm. Confirme de novo.',until:scr1},
 tab('ct','Abra a aba **Contabilidade 1**.'),
 {info:1,say:'Anote o **controle de preço** (S = padrão, V = médio móvel) e o preço. Com S, entradas com outro preço não mudam o preço do material: a diferença vai para conta de diferença de preço.'}
]};
A['P5']={title:'Fiscal na NF',end:'Agora, sozinho: diga para cada imposto da nota quem cobra (estado, União ou município).',steps:[
 {tx:'J1B3N',say:'Abra a `J1B3N` (exibir nota fiscal).'},
 {sel:'#f-no',val:'4521',say:'Documento `4521`.'},
 {key:'enter',say:'**Enter**.',until:scr1},
 {info:1,say:'Na aba de itens: **NCM** (classificação fiscal do produto) e **CFOP** (1 = dentro do estado, 2 = de outro estado).'},
 tab('imp','Aba **Impostos**: ICMS, IPI, PIS e COFINS de cada item.')
]};
A[2]={title:'Estrutura organizacional',end:'Agora, sozinho: desenhe a árvore da Alfa (empresa, centros, depósitos, org. de compras).',steps:[
 {tx:'MMBE',say:'Abra a `MMBE` (síntese de estoques).'},
 {key:'exec',say:'Material `PAR-M8`. **Execute** (F8).',until:function(){return !q('#f-mat')}},
 {info:1,say:'A árvore mostra **empresa 1000 > centros 1100 e 1200 > depósitos**. Estoque é sempre de um material num centro e depósito.'},
 {tx:'ME23N',say:'Abra a `ME23N` (pedido 4500000456).'},
 tab('org','No cabeçalho, aba **Dados organizacionais**: org. de compras 1000, grupo de compradores 001 e empresa 1000.')
]};
A[4]={title:'Mestre de material',end:'Agora, sozinho: crie um material na MM01 e mude o grupo de compradores na MM02.',steps:[
 {tx:'MM03',say:'Abra a `MM03`.'},
 {key:'enter',say:'Material `PAR-M8`. **Enter**.',until:pop(/Seleção de visões/)},
 {sel:'#ovl input[data-v=mrp]',say:'Marque também **MRP 1**.',until:function(){var e=q('#ovl input[data-v=mrp]');return !!e&&e.checked},show:function(){var e=q('#ovl input[data-v=mrp]');if(e&&!e.checked)e.click()}},
 {click:'#ovl [data-pb="0"]',say:'Confirme (✓).',until:pop(/Níveis organizacionais/)},
 {click:'#ovl [data-pb="0"]',say:'Confirme os níveis (centro 1100, depósito 0001).',until:scr1},
 tab('co','Aba **Compras**: grupo de compradores e unidade de pedido.'),
 tab('mrp','Aba **MRP 1**: tipo de MRP (VB = ponto de reabastecimento) e ponto de reabastecimento.'),
 tab('ct','Aba **Contabilidade 1**: classe de avaliação, controle de preço e preço. É de onde o OBYC tira a conta de estoque.')
]};
A[5]={title:'Fornecedor',end:'Agora, sozinho: troque o simulador para ECC 6.0 (Configurações > Simulador) e crie um fornecedor na XK01.',steps:[
 {tx:'XK03',say:'Abra a `XK03` (exibir fornecedor).'},
 {key:'enter',say:'Fornecedor `200150`, empresa e org. de compras 1000. **Enter**.',until:scr1},
 tab('ctl','Aba **Dados de controle**: o CNPJ (campo STCD1).'),
 tab('pg','Aba **Pagamentos**: conta de reconciliação (211000) e condição de pagamento.'),
 tab('cp','Aba **Dados de compras**: moeda e condição do lado de compras (tabela LFM1).'),
 {info:1,say:'No S/4HANA esse mesmo cadastro vive na **BP** (papéis FLVN00 e FLVN01). No ECC, na XK01/XK02/XK03.'}
]};
A[6]={title:'Registro info',end:'Agora, sozinho: mude o preço na ME12 com validade futura e crie a lista de fontes na ME01.',steps:[
 {tx:'ME13',say:'Abra a `ME13` (exibir registro info).'},
 {key:'enter',say:'Fornecedor `200150`, material `PAR-M8`. **Enter**.',until:scr1},
 {info:1,say:'Anote o **preço** e o **código de imposto**: é daqui que o pedido puxa o preço quando ninguém digita.'},
 {tx:'ME11',say:'Agora crie um registro info: abra a `ME11`.'},
 {sel:'#f-mat',val:'CHP-AC2',say:'Fornecedor `200150` (já vem) e material `CHP-AC2`.'},
 {key:'enter',say:'**Enter**.',until:scr1,fix:'Se já existir registro para esse par, use outro material, como LUV-NIT.'},
 {sel:'#f-price',val:/\d/,say:'**Preço** líquido: por exemplo `9,10`.',show:function(){put('#f-price','9,10')}},
 {key:'save',say:'**Grave**.',until:function(){return /Registro info \d+ criado/.test(q('#msg').innerText)}}
]};
A[8]={title:'Pedido a fundo',end:'Agora, sozinho: faça um pedido com dois itens (um de estoque e um K) e use Verificar antes de gravar.',steps:[
 {tx:'ME22N',say:'Abra a `ME22N` (modificar pedido). O 4500000456 já vem.'},
 {sel:'#f-items-0-dt',val:/\d\d\.\d\d\.20\d\d/,say:'Mude a **data de remessa** do item para `'+d7()+'`.',show:function(){put('#f-items-0-dt',d7())}},
 {key:'save',say:'**Grave**.',until:function(){return /modificado/i.test(q('#msg').innerText)}},
 {info:1,say:'Para ver quem mudou o quê: no cabeçalho, menu **Ambiente > Modificações**. É a primeira coisa que se olha em "o pedido mudou sozinho".'},
 {tx:'ME2L',say:'Ache o pedido pelo fornecedor: abra a `ME2L`.'},
 {key:'exec',say:'Fornecedor `200150`. **Execute** (F8).',until:scr1}
]};
A[9]={title:'Contrato',end:'Agora, sozinho: crie um pedido com referência ao contrato e veja a quantidade liberada na ME33K.',steps:[
 {tx:'ME31K',say:'Abra a `ME31K` (criar contrato).'},
 {sel:'#f-typ',val:'MK',say:'Fornecedor `200150` e tipo **MK** (contrato de quantidade).'},
 {key:'enter',say:'**Enter**.',until:scr1},
 {sel:'#f-to',val:/\d\d\.\d\d\.20\d\d/,say:'**Fim da validade**: daqui a um ano, por exemplo `31.12.2027`.',show:function(){put('#f-to','31.12.2027')}},
 {sel:'#f-items-0-mat',val:'PAR-M8',say:'Item: material `PAR-M8`.'},
 {sel:'#f-items-0-qty',val:'10000',say:'**Quantidade prevista**: `10000`.'},
 {sel:'#f-items-0-price',val:/\d/,say:'**Preço**: `0,43`.',show:function(){put('#f-items-0-price','0,43')}},
 {key:'enter',say:'**Enter**.',until:function(){var e=q('#f-items-0-t');return !!e&&!!e.value}},
 {key:'save',say:'**Grave**.',until:function(){return /Contrato \d+ criado/.test(q('#msg').innerText)}},
 {info:1,say:'Contrato criado. Pedidos com referência a ele (campo Contrato no item da ME21N) vão abatendo a quantidade liberada.'}
]};
A[10]={title:'Compras automáticas',end:'Agora, sozinho: crie uma cota 70/30 na MEQ1 e veja qual fornecedor a requisição pega.',steps:[
 {tx:'ME57',say:'Abra a `ME57` (atribuir e processar requisições).'},
 {key:'exec',say:'Centro `1100`. **Execute** (F8).',until:scr1},
 {info:1,say:'A lista mostra as requisições em aberto e se já têm **fonte** (fornecedor fixo, registro info, contrato).'},
 {tx:'ME59N',say:'Agora a conversão automática: abra a `ME59N`.'},
 {key:'exec',say:'**Execute** (F8): requisições com fonte única viram pedidos sozinhas.',until:scr1}
]};
A[11]={title:'Estratégia de liberação',end:'Agora, sozinho: faça uma requisição acima de R$ 10.000 e libere na ME54N.',steps:[
 {tx:'ME21N',say:'Abra a `ME21N`.'},
 {sel:'#f-h-lifnr',val:'200150',say:'Fornecedor `200150`.'},
 {sel:'#f-items-0-mat',val:'PAR-M8',say:'Material `PAR-M8`.'},
 {sel:'#f-items-0-qty',val:'120000',say:'Quantidade `120000` (dá uns R$ 54.000, acima do limite de R$ 50.000).'},
 {sel:'#f-items-0-dt',val:/\d\d\.\d\d\.20\d\d/,say:'Data de remessa `'+d7()+'`.',show:function(){put('#f-items-0-dt',d7())}},
 {key:'enter',say:'**Enter**.',until:function(){var e=q('#f-items-0-price');return !!e&&!!e.value}},
 {key:'save',say:'**Grave**. Leia a mensagem: o pedido nasce bloqueado.',until:novo('PO')},
 {tx:'ME29N',say:'Abra a `ME29N` (liberar pedido). O seu pedido já vem.'},
 tab('rel','Aba **Estratégia de liberação**: código C1 e status.'),
 {click:'#at [data-act=relit]',say:'Toque em **Liberar**.',until:function(E){return /liberad/i.test(q('#msg').innerText)||E('T.relok')}},
 {key:'save',say:'**Grave**.',until:function(E){return E('S.po[S.lastPO].rel')==='L'}},
 {info:1,say:'Liberado: agora o pedido pode ser impresso e recebido. "Pedido não sai para o fornecedor" muitas vezes é liberação pendente.'}
]};
A[13]={title:'MRP',end:'Agora, sozinho: baixe o estoque abaixo do ponto de reabastecimento, rode o MRP e leia o log na MD05.',steps:[
 {tx:'MD04',say:'Abra a `MD04` (lista de necessidades/estoque).'},
 {key:'enter',say:'Material `PAR-M8`, centro `1100`. **Enter**.',until:scr1},
 {info:1,say:'Cada linha é um elemento: estoque, requisições, pedidos, reservas. A coluna de quantidade disponível mostra o saldo no tempo.'},
 {tx:'MD03',say:'Agora rode o MRP de um material: abra a `MD03`.'},
 {key:'exec',say:'**Execute** (F8).',until:scr1},
 {tx:'MD05',say:'E leia o resultado na `MD05` (lista MRP).'},
 {key:'enter',say:'**Enter**.',until:scr1}
]};
A[18]={title:'Relatórios de estoque',end:'Agora, sozinho: rode a MB5B numa data passada e confira o período na MMRV.',steps:[
 {tx:'MB52',say:'Abra a `MB52` (estoques em depósito).'},
 {sel:'#f-pl',val:'1100',say:'Centro `1100`.'},
 {key:'exec',say:'**Execute** (F8).',until:scr1},
 {info:1,say:'Estoque **com valor** por depósito. Se a MMBE e a MB52 discordarem, lembre: a MMBE mostra também estoque em trânsito e especial.'},
 {tx:'MB51',say:'Agora os movimentos: abra a `MB51`.'},
 {sel:'#f-mat',val:'PAR-M8',say:'Material `PAR-M8`.'},
 {key:'exec',say:'**Execute** (F8).',until:scr1},
 {info:1,say:'Cada linha é um documento de material (MKPF/MSEG; no S/4HANA, MATDOC). Toque num documento para abri-lo.'}
]};
A[20]={title:'ERS e GR/IR',end:'Agora, sozinho: lance um débito posterior na MIRO e uma nota de crédito.',steps:[
 {tx:'MRRL',say:'Abra a `MRRL` (autofaturação ERS).'},
 {sel:'#f-lifnr',val:'200160',say:'Fornecedor `200160` (tem ERS ativo).'},
 {key:'exec',say:'**Execute** (F8) em modo de teste.',until:scr1},
 {info:1,say:'Com ERS o fornecedor não manda fatura: o sistema fatura sozinho a partir das entradas, com o preço do pedido. Tire o "teste" para lançar de verdade.'},
 {tx:'MR11',say:'Agora a limpeza da GR/IR: abra a `MR11`.'},
 {key:'exec',say:'**Execute** (F8).',until:scr1},
 {info:1,say:'A MR11 lista pedidos com saldo na GR/IR que não vão mais se resolver (ex.: entregou menos e não vai faturar) e lança a diferença.'}
]};
A[21]={title:'Avaliação e contas',end:'Agora, sozinho: ache na OBYC as contas de BSX e WRX da classe 3000.',steps:[
 {tx:'MR21',say:'Abra a `MR21` (modificação de preço).'},
 {sel:'#f-items-0-mat',val:'PAR-M8',say:'Material `PAR-M8`.'},
 {key:'enter',say:'**Enter**: aparece o preço atual.',until:function(){var e=q('#f-items-0-cur');return !!e&&!!e.value}},
 {sel:'#f-items-0-np',val:/\d/,say:'**Novo preço**: `0,40`.',show:function(){put('#f-items-0-np','0,40')}},
 {key:'save',say:'**Grave**.',until:function(){return /modificação de preço \d+ lançado/i.test(q('#msg').innerText)}},
 {info:1,say:'O estoque foi reavaliado: a diferença vai para a conta de reavaliação (UMB). Confira o histórico de valor do material na `CKM3`.'},
 {tx:'CKM3',say:'Abra a `CKM3`.'},
 {key:'enter',say:'**Enter**.',until:scr1}
]};
A[22]={title:'Impostos no MM',end:'Agora, sozinho: confira a aba Imposto de uma MIRO e o monitor J1BNFE.',steps:[
 {tx:'ME23N',say:'Abra a `ME23N` (pedido 4500000456).'},
 tab('fat','No item, aba **Fatura**: código do imposto `I1`.'),
 tab('cnd','Aba **Condições**: as condições fiscais calculadas a partir desse código.'),
 {tx:'J1BTAX',say:'Agora veja como os impostos são configurados: `J1BTAX`.'},
 tab('ipi','Aba **IPI**: alíquota por NCM. A aba ICMS mostra por UF de origem e destino.'),
 {tx:'FTXP',say:'E o código de imposto em si: `FTXP`.'},
 {info:1,say:'Cada código (I1, I2, I0) diz quais impostos e alíquotas entram e se há crédito. Código errado no pedido = imposto errado na nota.'}
]};
A[23]={title:'IBS/CBS no P2P',end:'Agora, sozinho: refaça o P2P da aula 3 e acompanhe CBS e IBS em cada tela.',steps:[
 {tx:'ME23N',say:'Abra a `ME23N` (pedido 4500000456).'},
 tab('cnd','No item, aba **Condições**: CBS 0,9% e IBS 0,1% aparecem, mas o **valor líquido não muda** (ano-teste 2026).'),
 {tx:'J1B3N',say:'Abra a `J1B3N`.'},
 {sel:'#f-no',val:'4521',say:'NF `4521`.'},
 {key:'enter',say:'**Enter**.',until:scr1},
 tab('imp','Aba **Impostos**: CST, cClassTrib, base e valores de CBS e IBS.')
]};
A['23B']={title:'Chamado da NF 4520',end:'Agora, sozinho: escreva o diagnóstico do chamado em 4 linhas (sintoma, onde viu, causa, quem corrige).',steps:[
 {tx:'J1B3N',say:'O sintoma: abra a `J1B3N`.'},
 {sel:'#f-no',val:'4520',say:'NF `4520`.'},
 {key:'enter',say:'**Enter**.',until:scr1},
 tab('imp','Aba **Impostos**: CBS e IBS zerados e cClassTrib vazio.'),
 {tx:'SLG1',say:'O log: abra a `SLG1`.'},
 {key:'exec',say:'Objeto J1BNFE. **Execute** (F8).',until:scr1},
 {info:1,say:'"Nenhuma regra de IBS/CBS encontrada para NCM 7208.39.90, CFOP 2101". Logo abaixo, a referência a um dump.'},
 {tx:'ST22',say:'O dump do dia: abra a `ST22`.'},
 {info:1,say:'Leia tipo de erro, programa e "O que aconteceu". Depois confira na `J1BTAX`, aba Reforma, que a regra realmente não existe.'},
 {tx:'J1BTAX',say:'Abra a `J1BTAX`.'},
 tab('ref','Aba **Reforma: IBS/CBS**: não há linha para 7208.39.90 com 2101. Causa achada: é customizing fiscal, não erro de MM.')
]};
A[25]={title:'Tabelas do MM',end:'Agora, sozinho: siga material (MARA > MARC > MARD > MBEW) e fatura (RBKP > RSEG) na SE16N.',steps:[
 {tx:'SE16N',say:'Abra a `SE16N`.'},
 {sel:'#f-tab',val:'EKKO',say:'Tabela `EKKO` (cabeçalho do pedido).'},
 {key:'exec',say:'**Execute** (F8).',until:scr1},
 {info:1,say:'Uma linha por pedido. Agora desça para os itens: volte (F3) e troque a tabela para `EKPO`.'},
 {key:'back',say:'**Volte** (F3).',until:function(E){return E('T.scr')===0}},
 {sel:'#f-tab',val:'EKBE',say:'Agora a tabela `EKBE` (histórico do pedido: entradas e faturas).'},
 {key:'exec',say:'**Execute** (F8).',until:scr1},
 {tx:'SE11',say:'Por último, a estrutura: abra a `SE11`.'},
 {sel:'#f-tab',val:'EKPO',say:'Tabela `EKPO`.'},
 {key:'enter',say:'**Enter**: campos, chaves e elementos de dados.',until:scr1}
]};
A[26]={title:'Logs e autorizações',end:'Agora, sozinho: leia um job na SM37, o log do sistema na SM21 e uma atualização na SM13.',steps:[
 {tx:'SE16N',say:'Vamos provocar um erro de autorização: abra a `SE16N`.'},
 {sel:'#f-tab',val:'PA0008',say:'Tabela `PA0008` (salários, de RH).'},
 {key:'exec',say:'**Execute** (F8).',until:function(){return /autoriza/i.test(q('#msg').innerText)}},
 {tx:'SU53',say:'Logo em seguida, abra a `SU53`.'},
 {info:1,say:'Objeto e campo que faltaram. É o print que o suporte pede em todo "sem autorização".'},
 {tx:'ST22',say:'Agora os dumps: `ST22`.'},
 {info:1,say:'Tipo de erro, programa, linha e "O que aconteceu". Anote sempre data, hora e usuário do dump.'}
]};
A[12]={title:'Consignação',end:'Agora, sozinho: faça a subcontratação do pedido 4500000452 (ME2O com 541, depois entrada 101 com 543 automático).',steps:[
 {tx:'MIGO',say:'Abra a `MIGO`. Vamos receber o pedido de **consignação** (item K).'},
 {sel:'#f-act',val:'A01',say:'Ação **A01 Entrada de mercadorias**, referência **R01 Pedido**.'},
 {sel:'#f-no',val:'4500000451',say:'Pedido `4500000451` (fornecedor 200170, luva nitrílica, item K).'},
 {key:'enter',say:'**Enter** para trazer o item.',until:function(){return !!q('#f-items-0-ok')}},
 OK_MIGO,
 {key:'save',say:'**Lance**. O estoque entra como consignação: é do fornecedor, sem valor no seu balanço.',until:novo('MD')},
 {info:1,say:'Sem lançamento contábil: até aqui você não deve nada. A dívida nasce no **consumo**.'},
 {sel:'#f-act',val:'A07',say:'Agora o consumo: ação **A07 Saída de mercadorias**.'},
 {sel:'#f-bwart',val:'201',say:'Movimento `201` (consumo para centro de custo).'},
 {sel:'#f-sobkz',val:'K',say:'Estoque especial **K Consignação**.'},
 {sel:'#f-items-0-mat',val:'LUV-NIT',say:'Material `LUV-NIT`.'},
 {sel:'#f-items-0-qty',val:'500',say:'Quantidade `500`.'},
 {sel:'#f-items-0-sl',val:'0002',say:'Depósito `0002` (onde a entrada caiu).'},
 {sel:'#f-items-0-kostl',val:'4100',say:'Centro de custo `4100`.'},
 {sel:'#f-items-0-lifnr',val:'200170',say:'Fornecedor dono do estoque: `200170`.'},
 {key:'save',say:'**Lance** o consumo.',until:novo('MD')},
 {info:1,say:'Agora sim: o consumo vira dívida com o fornecedor (crédito na conta de consignação), a ser liquidada.'},
 {tx:'MRKO',say:'Liquide na `MRKO`.'},
 {sel:'#f-lifnr',val:'200170',say:'Fornecedor `200170`.'},
 {key:'exec',say:'**Execute** (F8): aparecem as retiradas a liquidar.',until:scr1},
 {click:'[data-act="settle"]',say:'Clique em **Liquidar**.',until:function(E){var k=E("S.konsl||[]");return k.length>0&&k.every(function(x){return !!x.iv})}},
 {info:1,say:'A MRKO gerou o documento de faturamento (fatura do fornecedor) para os consumos. É a resposta do chamado: o estoque K é do fornecedor até o consumo.'}
]};
A[27]={title:'Mensagens',end:'Agora, sozinho: use /h antes de gravar na ME21N e avance com F5 a F8.',steps:[
 {tx:'SE91',say:'Abra a `SE91` (mensagens).'},
 {sel:'#f-cls',val:'M7',say:'Classe `M7` (gestão de estoques).'},
 {key:'enter',say:'**Enter**: a lista mostra as mensagens da classe.'},
 {click:'[data-act="msel"][data-no="0"]',say:'Marque a primeira mensagem (quadrinho à esquerda da linha).',until:function(E){return E('T.wu')===0}},
 {click:'[data-act="wu"]',say:'Clique em **Onde utilizado**.',until:function(){var o=q('#ovl');return !!o&&!o.hidden}},
 POPOK,
 {info:1,say:'Com classe e número (ex.: M7 021 "déficit de estoque") você acha o texto longo e os programas que emitem a mensagem ("onde utilizado").'}
]};
A[28]={title:'Customizing e transportes',end:'Agora, sozinho: faça as tarefas de customizing da aba Simulados (T13 a T20 e T36 a T43).',steps:[
 {tx:'SPRO',say:'Abra a `SPRO` (guia de implementação).'},
 {info:1,say:'É a árvore de todo o customizing. Em Gestão de materiais > Compras > Pedido ficam os tipos de documento (NB).'},
 {tx:'SE09',say:'Agora os transportes: `SE09`.'},
 {info:1,say:'Cada request leva objetos de DEV para QAS e PRD. "Liberada" = pronta para importar.'},
 {tx:'STMS',say:'A fila de importação de produção: `STMS`.'},
 {tx:'SCC4',say:'Por que não se muda customizing direto em produção: `SCC4`.'},
 {info:1,say:'O cliente 100 (produção) está como **sem modificações permitidas**. Toda mudança vem por transporte.'}
]};
A['8B']={title:'Configurar o pedido',end:'Agora, sozinho: deixe o Depósito obrigatório na chave NBF, crie um desconto RA01 na MEK1 e faça um pedido que mostre PB00 e RA01 nas condições.',steps:[
 {info:1,say:'Dois customizings que geram muito chamado: **seleção de campos** (campo obrigatório, cinza ou sumido) e **esquema de cálculo** (de onde vem o preço líquido).'},
 {tx:'OMF4',say:'Abra a `OMF4` (seleção de campos do pedido).'},
 {info:1,say:'Cada linha é chave + grupo de campos, com quatro status: obrigatório, opcional, exibir, ocultar. `NBF` é a chave do tipo NB, `UBF` a do UB, e `ME21N`/`ME22N` são chaves da transação.'},
 {info:1,say:'Veja na `UBF` que Preço e Unidade de preço estão em **Ocultar**: por isso o pedido de transferência não mostra preço. Quando duas chaves discordam, vale a **mais restritiva**: ocultar > exibir > obrigatório > opcional.'},
 {tx:'M/08',say:'Agora o preço: abra a `M/08` (esquema de cálculo).'},
 {info:1,say:'O **RM0000** tem PB00 (preço bruto), RA01 (desconto %), RB00 (desconto absoluto) e FRB1 (frete). O **ZM0001** tem o frete FRA1. A ordem dos passos define o cálculo do líquido.'},
 {tx:'OMFJ',say:'Abra a `OMFJ` (determinação do esquema).'},
 {info:1,say:'O grupo de esquema do fornecedor escolhe o esquema: `01` leva ao RM0000 e `02` ao ZM0001. Fornecedor "sem frete no pedido" costuma estar no grupo errado (dados de compras do BP).'},
 {tx:'MEK1',say:'Por fim, `MEK1`: registros de condição (descontos e fretes do fornecedor).'},
 {info:1,say:'Um RA01 de 3% para 200150 / PAR-M8 entra sozinho no próximo pedido: o preço líquido cai e a aba **Condições** do item mostra os dois passos.'}
]};
A['8C']={title:'Saída do pedido',end:'Agora, sozinho: crie o registro NEU do 200170 na MN04, processe o pedido 4500000894 na ME9F, destrave a fila na SCOT e envie pela SOST; depois troque a data de remessa dos pedidos do 200170 na MEMASSPO.',steps:[
 {info:1,say:'O pedido só chega ao fornecedor se passar por três portas: **registro de condição** (MN04), **mensagem processada** (ME9F) e **e-mail enviado** (SOST).'},
 {tx:'NACE',say:'Abra a `NACE` (customizing das mensagens).'},
 {info:1,say:'Na aplicação **EF** (pedido) o tipo `NEU` usa o esquema `RMBEF1`. O requisito 101 faz pedido bloqueado pela liberação não gerar mensagem.'},
 {tx:'MN05',say:'Abra a `MN05` (registros de condição, exibir).'},
 {sel:'#f-kschl',val:'NEU',say:'Tipo de mensagem `NEU` e Enter.'},
 {info:1,say:'O 200150 sai por e-mail (meio 5), o 200160 por impressão (1). O **200170 não tem registro**: os pedidos dele nunca geram mensagem.'},
 {tx:'ME9F',say:'Abra a `ME9F` (processar mensagens).'},
 {key:'exec',say:'**Execute** (F8).',until:scr1},
 {info:1,say:'O 4500000894 aparece **sem mensagem**, e o 4500000893 aparece **processado**. Processado quer dizer gerado, não entregue.'},
 {tx:'SOST',say:'Abra a `SOST` (fila de envio).'},
 {info:1,say:'O e-mail do 4500000893 está **amarelo**: parado na fila. A causa fica na `SCOT`, onde o nó SMTP está inativo.'}
]};
A['22B']={title:'NF-e de entrada',end:'Agora, sozinho: resolva a NF-e 7790 (vermelha) e a 4533 (amarela), lançando a entrada da 4533 pelo monitor.',steps:[
 {tx:'EDOC_COCKPIT',say:'Abra o `EDOC_COCKPIT` (monitor das NF-e de entrada).'},
 {info:1,say:'Verde = conferida com o pedido; vermelho = divergência; amarelo = sem pedido. Clique na NF-e **7781** para abrir.'},
 {info:1,say:'A aba **Conferência** compara cada campo do XML com o pedido. Na aba **XML** ache `xPed`, `qCom`, `vUnCom` e o grupo `IBSCBS`.'},
 {info:1,say:'Use **Manifestar** e registre **210210 Ciência da operação**. Depois **Lançar entrada**: a MIGO abre com o pedido e o número da NF na nota de remessa.'},
 {info:1,say:'Na MIGO marque o item OK e lance. Volte ao monitor: a nota fica com **Entrada lançada** e **Lançar fatura** leva os dados do XML para a MIRO.'}
]};
A['11B']={title:'Configurar a liberação',end:'Agora, sozinho: crie um pedido acima de R$ 200.000 e libere C1 e C2 na ME29N; depois faça as tarefas T41 a T43.',steps:[
 {info:1,say:'A ordem do customizing é: **características > classe > grupo > códigos > estratégias > valores (CL24N)**. Vamos olhar cada peça.'},
 {tx:'CT04',say:'Abra a `CT04` (características).'},
 {info:1,say:'Cada característica aponta para um campo da estrutura de comunicação: `CEKKO-GNETW` é o valor total do pedido, `CEBAN-GSWRT` o da requisição. Também há tipo de documento, grupo de compradores e centro.'},
 {tx:'CL02',say:'Abra a `CL02` (classes do tipo 032).'},
 {info:1,say:'`FRG_EKKO` (pedido) e `FRG_EBAN` (requisição) juntam as características que valem. Característica fora da classe é ignorada.'},
 {tx:'CL24N',say:'Abra a `CL24N` (classificação das estratégias).'},
 {info:1,say:'Aqui moram as faixas: **P1** de 50.000 a 200.000 (C1) e **P2** acima de 200.000 (C1 e C2), ambas para NB; **S1** e **S2** para requisições. Pedido fora de todas as faixas **não bloqueia**.'},
 {tx:'SPRO',say:'Abra a `SPRO` e, na pasta **Customizing: estratégia de liberação**, veja as estratégias (códigos e pré-requisitos) e a **simulação**.'},
 {info:1,say:'Na estratégia P2, C1 é pré-requisito de C2: o gerente geral só libera depois do diretor. A simulação lista os documentos e qual estratégia cada um recebe.'}
]};
A['13B']={title:'Configurar o MRP',end:'Agora, sozinho: no MM02 do PAR-M8 ponha grupo MRP 0020 e lote FX 5000, rode a MD03, veja a ordem planejada na MD04 e converta na MD14. Depois volte ao grupo 0010 e lote EX.',steps:[
 {tx:'OMDQ',say:'Abra a `OMDQ` (tipos de MRP).'},
 {info:1,say:'O procedimento de cada tipo: **B** MRP com necessidades (PD), **R** ponto de reabastecimento (VB, V1), **N** sem planejamento (ND).'},
 {tx:'OMI4',say:'Abra a `OMI4` (tamanhos de lote).'},
 {info:1,say:'**EX** pede exatamente a falta, **FX** sempre a quantidade fixa, **HB** completa até o estoque máximo, **WB**/**MB** juntam por semana ou mês.'},
 {tx:'OPPR',say:'Abra a `OPPR` (grupos MRP).'},
 {info:1,say:'Grupo `0010`: indicador de criação **1**, gera requisição. Grupo `0020`: indicador **2**, gera ordem planejada. O grupo fica na visão MRP 1 do material.'},
 {tx:'MD03',say:'Rode o MRP de um material: `MD03`.'},
 {sel:'#f-mat',val:'PAR-M8',say:'Material `PAR-M8`.'},
 {key:'exec',say:'**Execute** (F8).',until:scr1},
 {info:1,say:'Com o grupo 0010, a proposta é **requisição**. Com o grupo 0020 seria **ordem planejada**, que precisa da `MD14` para virar requisição.'}
]};
A['21B']={title:'Avaliação separada',end:'Agora, sozinho: compre 100 KG de ACO-1020 IMPORTADO do 200160, receba, fature e veja na MMBE que só o IMPORTADO mudou.',steps:[
 {tx:'OMS2',say:'Abra a `OMS2` (tipos de material).'},
 {info:1,say:'O ROH tem a referência de categoria de conta `0001`. Só classes de avaliação dessa referência são aceitas no MM01.'},
 {tx:'OMSK',say:'Abra a `OMSK` (classes de avaliação).'},
 {info:1,say:'A `3000` é da referência 0001 (serve para ROH). A `3050` é da 0003: por isso o MM01 recusa 3050 num ROH.'},
 {tx:'OMWC',say:'Abra a `OMWC` (avaliação separada).'},
 {info:1,say:'**Tipos** globais (NACIONAL, IMPORTADO, PROPRIA...), **categorias** com seus tipos (H = origem) e as **definições locais**: quais categorias valem em cada centro.'},
 {tx:'MMBE',say:'Veja o efeito: `MMBE`.'},
 {sel:'#f-mat',val:'ACO-1020',say:'Material `ACO-1020`.'},
 {key:'exec',say:'**Execute** (F8).',until:function(){return !q('#f-mat')}},
 {info:1,say:'O mesmo material tem dois estoques parciais, **NACIONAL** e **IMPORTADO**, cada um com quantidade e preço. Toda entrada e saída precisa dizer de qual tipo é.'}
]};
A[29]={title:'Integração MM-FI',end:'Agora, sozinho: rode o F110 para o fornecedor 200150 e veja a fatura ficar compensada na FBL1N.',steps:[
 {tx:'FBL1N',say:'Abra a `FBL1N` (partidas do fornecedor).'},
 {sel:'#f-lifnr',val:'200150',say:'Fornecedor `200150`.'},
 {key:'exec',say:'**Execute** (F8).',until:scr1},
 {info:1,say:'Faturas em aberto e compensadas. Status, vencimento e bloqueio são o que o contas a pagar pergunta.'},
 {tx:'FBL3N',say:'Agora a conta GR/IR: `FBL3N`.'},
 {key:'exec',say:'Conta `211400`. **Execute** (F8).',until:scr1},
 {info:1,say:'Partidas abertas da GR/IR: entrada sem fatura ou fatura sem entrada. Cada uma leva a um pedido.'}
]};
/* ---------- SD ---------- */
A['S1']={title:"O mapa do SD",end:"Agora, sozinho: abra o fluxo da ordem 10000108 e diga em que passo ela está.",steps:[
 {tx:"VA05",say:"Abra a `VA05` (lista de ordens)."},
 {info:1,say:"Execute sem filtro (F8). Cada linha é um item de ordem da área de vendas 1000/10/00."},
 {info:1,say:"Clique na ordem **10000110**: ela abre na `VA03`."},
 {info:1,say:"Use **Fluxo de documentos** na barra. Veja ordem, remessa, movimento 601, fatura, documento contábil e nota fiscal: a cadeia O2C inteira."}
]};
A['S2']={title:"Estrutura de vendas",end:"Agora, sozinho: na SE16N, ache a área de vendas do cliente 300130 na KNVV.",steps:[
 {tx:"VA01",say:"Abra a `VA01`."},
 {info:1,say:"Tipo de ordem, organização de vendas, canal e setor: esses três últimos formam a **área de vendas**."},
 {info:1,say:"Troque o canal para **20**, tecle Enter, informe o cliente **300100** e um item. Leia o erro: o cliente não está criado nessa área."},
 {tx:"SE16N",say:"Abra a `SE16N`."},
 {info:1,say:"Tabela `KNVV`, executar. Cada linha é um cliente numa área de vendas."}
]};
A['S3']={title:"O ciclo O2C de ponta a ponta",end:"Agora, sozinho: faça a mesma venda para a Construtora Gama (300110) com 2 estantes.",steps:[
 {tx:"VA01",say:"Abra a `VA01`. Tipo **OR**, área 1000/10/00, Enter."},
 {info:1,say:"Emissor **300100**, pedido do cliente **PC-777**, material **EST-5P**, quantidade **10**. Enter: confira preço e CFOP na aba Condições. Grave com Ctrl+S."},
 {tx:"VL01N",say:"Abra a `VL01N`. Local de expedição **1100** e a sua ordem. Enter."},
 {info:1,say:"Confira o depósito **0003**, informe o picking igual à quantidade e use **Registrar saída de mercadorias**."},
 {tx:"VF01",say:"Abra a `VF01`. A remessa já vem sugerida: grave."},
 {info:1,say:"Na `VF03`, use **Contabilidade** e **Nota fiscal** para ver o que a fatura gerou."}
]};
A['S4']={title:"Cliente como BP",end:"Agora, sozinho: ache as condições de pagamento do cliente 300120.",steps:[
 {tx:"BP",say:"Abra a `BP` e abra o parceiro **300120**."},
 {info:1,say:"Veja os papéis **FLCU00** (empresa) e **FLCU01** (vendas). Na aba de vendas, o grupo de classificação contábil é **03** (coligadas)."},
 {info:1,say:"No S/4HANA a `XD03` não existe mais: o sistema manda para a BP. As tabelas KNA1, KNB1 e KNVV continuam por baixo."}
]};
A['S5']={title:"Material para vendas",end:"Agora, sozinho: crie uma ordem com BAL-200 e confira a categoria de item TAS.",steps:[
 {tx:"SE16N",say:"Abra a `SE16N`."},
 {info:1,say:"Tabela `MVKE`, executar. Compare o **grupo de categoria de item**: NORM nas estantes e carrinhos, **BANS** na balança."},
 {info:1,say:"BANS na ordem OR vira item TAS (venda direta, sem remessa). O grupo de class. contábil 02 manda a receita para outra conta."}
]};
A['S6']={title:"Registros de condição",end:"Agora, sozinho: crie um desconto K007 de -1,5% para o cliente 300110.",steps:[
 {tx:"VK13",say:"Abra a `VK13`. Tipo **PR00**, material **EST-5P**, Enter."},
 {info:1,say:"Há dois registros: o geral (A304, 389,00) e o do cliente 300100 (A305, 375,00). A sequência de acesso lê primeiro a A305."},
 {tx:"VK11",say:"Abra a `VK11` e informe o tipo **K007**. Preencha cliente, montante e validade e grave."}
]};
A['S7']={title:"Cotação e ordem com referência",end:"Agora, sozinho: faça uma cotação de 3 estantes para o 300100 e a ordem com referência.",steps:[
 {tx:"VA21",say:"Abra a `VA21`. Enter na tela inicial."},
 {info:1,say:"Cliente **300130**, material **BAL-200**, quantidade **2**. Grave e anote o número da cotação."},
 {tx:"VA01",say:"Abra a `VA01` e use **Criar com referência**. Informe a cotação."},
 {info:1,say:"Itens e preço vieram copiados (controle de cópia VTAA). Preencha o pedido do cliente e grave. O fluxo mostra a cotação antes da ordem."}
]};
A['S8']={title:"A ordem por dentro",end:"Agora, sozinho: complete a ordem 10000118 e confira que ela foi para a expedição.",steps:[
 {tx:"VA03",say:"Abra a `VA03` com a ordem **10000110**."},
 {info:1,say:"Cabeçalho: abas Vendas, Expedição, Faturamento e Status. Item: Condições, Divisões (data e quantidade confirmadas) e Fiscal."},
 {tx:"VA02",say:"Abra a `VA02` com a ordem **10000118**."},
 {info:1,say:"Na aba Vendas, preencha o **pedido do cliente** e grave."}
]};
A['S9']={title:"Tipos de ordem e categorias de item",end:"Agora, sozinho: na SE16N, confira a relevância de faturamento do TAS na TVAP.",steps:[
 {tx:"VOV8",say:"Abra a `VOV8`."},
 {info:1,say:"Abra **OR**, **RE** e **G2**: compare referência obrigatória, bloqueio padrão, tipo de remessa e tipo de fatura."},
 {info:1,say:"A RE exige referência: devolução nasce de uma fatura. A G2 nasce com bloqueio 08 para aprovação."}
]};
A['S10']={title:"Bloqueios e incompletude",end:"Agora, sozinho: crie a remessa da 10000118 depois de completar a ordem.",steps:[
 {tx:"V.02",say:"Abra a `V.02` e execute."},
 {info:1,say:"A ordem **10000118** está sem pedido do cliente, e isso bloqueia remessa e fatura."},
 {tx:"VA02",say:"Abra a `VA02` com a **10000118** e use o botão do **log de incompletude**."},
 {info:1,say:"Preencha o pedido do cliente na aba Vendas e grave. A ordem sai da V.02."}
]};
A['S11']={title:"Disponibilidade",end:"Agora, sozinho: confira na VA05 a quantidade da ordem que você criou.",steps:[
 {tx:"MMBE",say:"Abra a `MMBE` para **CAR-150**, centro **1100**: há só 8 livres."},
 {tx:"VA01",say:"Abra a `VA01` e crie uma ordem para 300100 com **20 CAR-150**."},
 {info:1,say:"Leia o aviso: só 8 foram confirmados. A aba **Divisões** do item mostra o que ficou sem confirmação."}
]};
A['S12']={title:"Técnica de condições",end:"Agora, sozinho: compare com as condições de um pedido de compra na ME23N.",steps:[
 {tx:"VA03",say:"Abra a `VA03` com a ordem **10000110**."},
 {info:1,say:"Na aba **Condições** do item: PR00, descontos, valor líquido, impostos e total. Cada condição tem chave de conta (ERL, ERS)."},
 {info:1,say:"Use **Análise**: veja cada tabela consultada para cada condição e qual registro foi achado."},
 {tx:"VK13",say:"Abra a `VK13` (PR00, EST-5P) e compare com o que a ordem mostrou."}
]};
A['S13']={title:"Preço na ordem",end:"Agora, sozinho: confira o fluxo da 10000112 até a fatura.",steps:[
 {tx:"VA03",say:"Abra a `VA03` com a **10000112**. O item de CAR-150 está sem PR00."},
 {info:1,say:"Use **Análise**: o registro do CAR-150 existe, mas venceu em 30.11.2026."},
 {tx:"VK11",say:"Abra a `VK11`, tipo **PR00**, escolha **Material (A304)**: CAR-150, 540,00, de **01.12.2026**. Grave."},
 {tx:"VA02",say:"Abra a `VA02` com a **10000112**, use **Novo cálculo** e grave."},
 {tx:"VF01",say:"Abra a `VF01` com a remessa **80000502** e grave."}
]};
A['S14']={title:"Descontos, frete e impostos",end:"Agora, sozinho: ponha um frete KF00 e veja o total mudar.",steps:[
 {tx:"VA01",say:"Abra a `VA01` e crie uma ordem para **300130** com **10 EST-5P**. Enter."},
 {info:1,say:"Na aba **Condições**: PR00, K004 (-2% do material em dezembro), K007 (-3% do cliente), líquido, IPI, ICMS, PIS, COFINS, CBS e IBS."},
 {info:1,say:"Os dois descontos incidem sobre o preço bruto: somam 5%. A VPRS (custo) é estatística: não entra no total."}
]};
A['S15']={title:"Remessa e picking",end:"Agora, sozinho: crie a remessa de outra ordem e grave sem lançar a saída.",steps:[
 {tx:"VA01",say:"Crie na `VA01` uma ordem para 300100 com **5 EST-5P** e grave."},
 {tx:"VL01N",say:"Abra a `VL01N` com a ordem. Enter."},
 {info:1,say:"Tente **Registrar saída** sem picking e leia o erro. Depois informe o picking igual à quantidade."}
]};
A['S16']={title:"Saída de mercadorias",end:"Agora, sozinho: confira o estoque do EST-5P na MMBE.",steps:[
 {tx:"VL02N",say:"Abra a `VL02N` com a remessa da aula anterior e use **Registrar saída de mercadorias**."},
 {tx:"MB51",say:"Abra a `MB51` para **EST-5P** e veja o movimento **601**."},
 {info:1,say:"A saída lança custo das vendas contra estoque. A receita só vem na fatura."}
]};
A['S17']={title:"Estorno da saída",end:"Agora, sozinho: tente estornar a 80000500 e leia por que não dá.",steps:[
 {tx:"VL09",say:"Abra a `VL09`."},
 {info:1,say:"Informe a sua remessa da aula anterior e use **Estornar**: movimento 602, o estoque volta."}
]};
A['S18']={title:"Gestão de crédito",end:"Agora, sozinho: crie a remessa da 10000116 na VL01N.",steps:[
 {tx:"VKM1",say:"Abra a `VKM1`."},
 {info:1,say:"A **10000116** da Construtora Gama passou do limite. Selecione e use **Dados de crédito** para ver exposição e limite."},
 {info:1,say:"Com o \"ok\" da área de crédito: volte à `VKM1`, selecione e use **Liberar**."}
]};
A['S19']={title:"Fatura e tipos de fatura",end:"Agora, sozinho: fature a remessa que você criou na aula S15.",steps:[
 {tx:"VOFA",say:"Abra a `VOFA` e compare **F2**, **RE**, **G2** e **S1**."},
 {tx:"VF03",say:"Abra a `VF03` com a **90000700**."},
 {info:1,say:"Veja itens e condições. Use **Contabilidade** e **Nota fiscal**."}
]};
A['S20']={title:"Índice de faturamento",end:"Agora, sozinho: fature pela VF04 com faturamento coletivo.",steps:[
 {tx:"VF04",say:"Abra a `VF04` e execute. A 80000506 não aparece."},
 {info:1,say:"Volte, marque **Exibir documentos com bloqueio** e execute de novo: ela aparece com bloqueio **Z3**."},
 {tx:"VA02",say:"Abra a `VA02` com a **10000115**, aba **Faturamento**, tire o bloqueio e grave."}
]};
A['S21']={title:"VKOA e VFX3",end:"Agora, sozinho: libere a fatura na VFX3 e confira na FBL5N.",steps:[
 {tx:"VFX3",say:"Abra a `VFX3` e execute. Leia o erro da **90000702**."},
 {tx:"VKOA",say:"Abra a `VKOA`, tabela 001. Não há linha para o grupo **03**."},
 {info:1,say:"Use **Modificar** e **Novas entradas**: 03 / 01 / **ERL** → 311000, e 03 / 01 / **ERS** → 311800."}
]};
A['S22']={title:"Estorno, crédito e débito",end:"Agora, sozinho: fature a G2 depois de tirar o bloqueio 08.",steps:[
 {tx:"VA01",say:"Abra a `VA01`, escolha o tipo **G2** e use **Criar com referência** à fatura **90000700**."},
 {info:1,say:"Deixe 1 unidade e grave. A solicitação nasce com bloqueio de faturamento **08** para aprovação."}
]};
A['S23']={title:"Devolução",end:"Agora, sozinho: faça a remessa de devolução, a entrada e a nota de crédito.",steps:[
 {tx:"VA03",say:"Abra a `VA03` com a **60000010**: sem referência à fatura."},
 {tx:"VA01",say:"Abra a `VA01`, tipo **RE**, **Criar com referência** à **90000700**. Deixe 2 unidades e grave."},
 {tx:"VL01N",say:"Abra a `VL01N` com a devolução: remessa **LR**. Picking e **Registrar entrada** (651)."}
]};
A['S24']={title:"Consignação",end:"Agora, sozinho: faça a retirada KE de 4 estantes e fature.",steps:[
 {tx:"VA01",say:"Abra a `VA01`, tipo **KB**, cliente 300100, **6 EST-5P**. Grave."},
 {tx:"VL01N",say:"Remessa na `VL01N` e saída (631)."},
 {tx:"MMBE",say:"Na `MMBE`, veja o estoque especial no cliente."}
]};
A['S25']={title:"Venda direta",end:"Agora, sozinho: converta a requisição em pedido na ME21N.",steps:[
 {tx:"VA01",say:"Abra a `VA01` e crie uma ordem para 300130 com **2 BAL-200**. Grave."},
 {info:1,say:"A mensagem mostra a **requisição de compra** criada: o item é TAS."},
 {tx:"ME53N",say:"Abra a `ME53N` com a requisição: fornecedor fixo 200170, entrega no cliente."}
]};
A['S26']={title:"Nota fiscal de saída",end:"Agora, sozinho: ache na J_1BNFLIN o CFOP de cada item.",steps:[
 {tx:"J1BNFE",say:"Abra a `J1BNFE` e execute: notas de saída."},
 {info:1,say:"Abra a NF da **90000700** (SP → SP, 5101) e a da **90000704** (SP → PR, 6101). Compare CFOP e ICMS."}
]};
A['S27']={title:"IBS e CBS na venda",end:"Agora, sozinho: estorne a 90000704 e fature de novo a remessa 80000508.",steps:[
 {tx:"J1BTAX",say:"Abra a `J1BTAX` e a aba **Reforma: saída (SD)**."},
 {info:1,say:"Falta a regra para **9403.20.00 / 6101**. Use **Nova regra** e crie."}
]};
A['S28']={title:"Tabelas do SD",end:"Agora, sozinho: na VBRP, ache a ordem de origem de cada item faturado.",steps:[
 {tx:"SE16N",say:"Abra a `SE16N`."},
 {info:1,say:"Tabela `VBRK`, executar. Depois `VBFA`, `PRCD_ELEMENTS` e tente `KONV`: no S/4HANA ela não é mais usada para documentos."}
]};
A['S29']={title:"Roteiro de chamado",end:"Agora, sozinho: para cada ordem da Construtora Gama, diga onde a cadeia parou.",steps:[
 {tx:"VA05",say:"Abra a `VA05` com o cliente **300110** e execute."},
 {info:1,say:"Abra cada ordem e o **Fluxo de documentos**. Onde a cadeia parou é por onde o chamado começa."}
]};
A['S30']={title:"A fila de chamados",end:"Agora, sozinho: resolva os sete chamados de SD da fila.",steps:[
 {info:1,say:"Na fila de chamados do simulador estão os sete de SD (INC0042010 a INC0042022). Use o roteiro: documento, fluxo, status, causa, dono."}
]};
})();
