/* Mila mais presente: dicas que mudam a cada abertura, nomes e tela de níveis, moedas e a loja da Mila
   (roupinhas, acessórios, fundos e upgrades) e a Mila aparecendo pelo app para comentar o estudo.
   Moedas não são guardadas: saem do XP, dos níveis, das metas batidas e das conquistas (assim a
   sincronização entre aparelhos não duplica nada). Gastos = itens comprados (tmm-loja, sincronizado). */
(function(){
'use strict';
var G=window.Gami,M=window.Mascote,A=window.AndroidApp||null;
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){localStorage.setItem(k,JSON.stringify(v))}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------------- dicas ---------------- */
/* [categoria, texto, módulo]: 'g' = geral (aparece em todos os módulos); 'mm' só no MM; 'sd' só no SD. Fundamentos mostra só as gerais. */
var TIPS=[
 ['tx','A ME2M lista pedidos por material; a ME2L, por fornecedor; a ME2N, por número. No chamado, comece pela que bate com o que o usuário te deu.','mm'],
 ['tx','MB51 mostra os documentos de material; MMBE mostra o estoque agora. Quando os dois "não batem", olhe estoque em trânsito e bloqueado.','mm'],
 ['tx','A MIGO estorna com A03. Escolha o documento de material, não o pedido, e o sistema propõe o movimento de estorno (102, 202, 312…).','mm'],
 ['tx','Na MIRO, o saldo precisa ficar zero (semáforo verde) antes de lançar. Diferença pequena pode ser imposto ou frete não planejado.','mm'],
 ['tx','Fatura bloqueada por preço ou quantidade é liberada na MRBR. O motivo aparece como R no documento.','mm'],
 ['tx','MMPV abre o período novo de MM. Se a MIGO reclama de período, confira a MMRV antes de abrir chamado para o FI.','mm'],
 ['tx','ME54N libera uma requisição; ME29N libera um pedido. As listas em massa são ME55 e ME28.','mm'],
 ['tx','ME57 atribui fonte de suprimento às requisições; a ME59N transforma requisições com fonte em pedidos de uma vez.','mm'],
 ['tx','MD04 é a primeira tela num chamado de MRP: ela mostra estoque, necessidades e propostas com a data de cada uma.','mm'],
 ['tx','MD14 converte ordem planejada em requisição de compra. Se o MRP criou ordem planejada em vez de requisição, olhe o grupo MRP na OPPR.','mm'],
 ['tx','ME11 cria registro de informações (preço por fornecedor e material). ME13 só exibe; é a mais segura para olhar num chamado.','mm'],
 ['tx','ME31K cria contrato de quantidade ou valor; ME31L cria programa de remessas. Pedido com referência a contrato consome o saldo dele.','mm'],
 ['tx','MI01 cria o documento de inventário, MI04 registra a contagem e MI07 lança a diferença. A ordem importa.','mm'],
 ['tx','MRRL é a liquidação automática (ERS): a fatura nasce da entrada de mercadorias, sem MIRO. Exige ERS no fornecedor e no pedido.','mm'],
 ['tx','MR8M estorna uma fatura da MIRO. Se ela já foi paga, primeiro estorne a compensação no FI (FBRA).','mm'],
 ['tx','SU53 logo depois do erro de autorização mostra qual objeto faltou. Peça o print dela ao usuário: economiza horas.','mm'],
 ['tx','ST22 guarda os dumps; SM21 é o log do sistema; SM37 mostra jobs. Os três juntos respondem "o que aconteceu às 3 da manhã?".','mm'],
 ['tx','SE16N lê qualquer tabela, mas não é lugar de corrigir dado em produção. Use para provar o que está gravado.','mm'],
 ['tabela','EKKO é o cabeçalho do pedido, EKPO os itens e EKBE o histórico (entradas e faturas) de cada item.','mm'],
 ['tabela','EBAN guarda as requisições de compra. O campo BANFN é o número; BNFPO, o item.','mm'],
 ['tabela','Desde o S/4HANA os movimentos ficam na MATDOC. MKPF e MSEG ainda existem como visões de compatibilidade.','mm'],
 ['tabela','RBKP é o cabeçalho da fatura da MIRO e RSEG os itens. O número do documento FI está no BKPF com AWKEY.','mm'],
 ['tabela','MARA é o material no geral, MARC por centro, MARD por depósito e MBEW a avaliação (preço e estoque valorado).','mm'],
 ['tabela','EINA e EINE são o registro de informações: EINA no geral, EINE por organização de compras e centro.','mm'],
 ['tabela','EORD é o registro de fontes. Fonte fixa (FLIFN) faz o sistema propor esse fornecedor sozinho.','mm'],
 ['tabela','T030 guarda a determinação de contas (OBYC). Erro "conta não determinada" quase sempre termina nela.','mm'],
 ['erro','"Conta não determinada para a transação BSX": falta entrada na OBYC para a classe de avaliação do material.','mm'],
 ['erro','M7 021: quantidade insuficiente em estoque. Confira se o estoque está em livre utilização, não bloqueado ou em controle de qualidade.','mm'],
 ['erro','"Período não aberto" na MIGO: a MMPV não foi rodada ou a data de lançamento caiu num período fechado no FI (OB52).','mm'],
 ['erro','Pedido sem preço na ME21N? Veja se existe registro de informações (ME13) ou condição; senão o preço fica em branco.','mm'],
 ['erro','Fatura bloqueada? Compare preço do pedido, quantidade recebida e quantidade faturada no histórico do pedido (EKBE).','mm'],
 ['erro','"Material não está ampliado para o centro": falta a visão de centro (MARC). MM01 com a visão que falta resolve.','mm'],
 ['conceito','Pedido, entrada de mercadorias e fatura precisam bater: é a conferência a três vias que a MIRO faz.','mm'],
 ['conceito','Tipo de movimento 101 é entrada por pedido; 201 consumo para centro de custo; 261 para ordem; 311 transferência entre depósitos.','mm'],
 ['conceito','Categoria de item K é consignação, L subcontratação, D serviço, U transferência. Cada uma muda o fluxo de estoque.','mm'],
 ['conceito','Preço médio móvel (V) muda a cada entrada; preço standard (S) fica fixo e a diferença vai para conta de variação.','mm'],
 ['conceito','Classe de avaliação no material + chave de operação (BSX, WRX, GBB) = conta contábil. É assim que MM conversa com FI.','mm'],
 ['conceito','A conta WRX (compensação EM/RF) recebe a entrada e é zerada pela fatura. Saldo parado nela = algo não foi faturado.','mm'],
 ['conceito','Estratégia de liberação usa classificação (classe 032). Se a liberação não aparece, confira as características do documento.','mm'],
 ['conceito','Avaliação separada guarda o mesmo material com preços diferentes por tipo, como NACIONAL e IMPORTADO.','mm'],
 ['conceito','Seleção de campos: entre tipo de documento e transação, vale o mais restritivo (ocultar > exibir > obrigatório > opcional).','mm'],
 ['conceito','MRP com VB (ponto de reabastecimento) só planeja quando o estoque cai abaixo do ponto. PD planeja pelas necessidades.','mm'],
 ['conceito','Tamanho de lote EX compra exatamente a falta; FX compra lote fixo; HB completa até o estoque máximo.','mm'],
 ['conceito','Requisição é pedido interno (ninguém de fora vê). O pedido de compra é o documento que vai para o fornecedor.','mm'],
 ['prova','A C_TS452 é prática: você faz tarefas num sistema de verdade, com consulta. Saber onde fica cada coisa vale mais que decorar.','mm'],
 ['prova','Na prova, comece pelas tarefas que você domina. Customizing costuma tomar mais tempo: deixe para quando o resto estiver feito.','mm'],
 ['prova','Configuração vale de 11% a 20% da prova. Treine OBYC, OMJJ, OMF4 e OMWC no simulador até ficar automático.','mm'],
 ['prova','Source to Pay é a maior fatia da prova (21% a 30%): requisição, pedido, entrada e fatura precisam sair de olhos fechados.','mm'],
 ['prova','Nota de corte 76%. No simulado, mire 85% para ter folga no dia.','mm'],
 ['prova','Leia o enunciado até o fim antes de abrir a transação: muitas tarefas pedem um dado específico do documento.','mm'],
 ['suporte','Em chamado de "valor errado", siga o dinheiro: pedido (EKPO), entrada (MATDOC), fatura (RSEG) e contabilidade (BSEG).','mm'],
 ['suporte','Responda ao usuário em linguagem de negócio: "a nota está bloqueada por diferença de preço" é melhor que "status R na RBKP".','mm'],
 ['suporte','Ticket em inglês? "Goods receipt" é entrada de mercadorias, "invoice" é fatura, "purchase order" é pedido.','mm'],
 ['br','IBS e CBS substituem PIS, Cofins, ICMS e ISS aos poucos. Em 2026 é ano-teste: CBS 0,9% e IBS 0,1%.','mm'],
 ['br','Na reforma, cClassTrib e CST novos vão na nota. Nota com CBS zerada sem motivo? Olhe a J1BTAX e o log (SLG1).','mm'],
 ['br','A J1BNFE mostra o status das NF-e. Rejeição do SEFAZ aparece lá com o código e o motivo.','mm'],
 ['estudo','Errou uma questão? Ela vai para o Caderno de erros. Volte lá antes de fazer outro simulado.','mm'],
 ['estudo','Use a Consulta rápida (a lupa no topo) quando travar numa transação ou mensagem de erro.','mm'],
 ['estudo','O Mapa das tabelas mostra como EKKO, EKBE, MATDOC e RBKP se ligam. É o mapa do tesouro dos chamados.','mm'],
 ['nav','Digite /n antes da transação (ex.: /nSE16N) para trocar de tela na mesma janela. /o abre numa janela nova.','g'],
 ['nav','/nend sai do SAP pedindo confirmação; /nex sai na hora, sem perguntar. Use com cuidado: o que não foi gravado se perde.','g'],
 ['nav','F1 em qualquer campo mostra a ajuda; em \"Informações técnicas\" aparecem a tabela e o campo onde aquilo é gravado.','g'],
 ['nav','F4 abre a lista de valores possíveis de um campo. Quando não souber o código, comece pelo F4.','g'],
 ['nav','Ctrl+S grava, F3 volta, Shift+F3 sai da transação e F12 cancela. Os mesmos ícones ficam na barra de cima.','g'],
 ['nav','O SAP Easy Access (SMEN) é o menu em árvore. Clique com o botão direito numa transação para colocar nos Favoritos.','g'],
 ['nav','Em Sistema > Status você vê a transação, o programa e o número da tela. É o primeiro print que o suporte pede.','g'],
 ['nav','Barra de status vermelha é erro (não deixa seguir), amarela é aviso (dá para continuar com Enter) e verde é sucesso.','g'],
 ['nav','Variante guarda os filtros de um relatório. Salve as que você usa todo dia e ganhe tempo nos chamados.','g'],
 ['nav','O nome da transação costuma dizer o que ela faz: final 01 cria, 02 modifica, 03 exibe. Vale em quase todos os módulos.','g'],
 ['conceito','Mandante (client) é um \"SAP dentro do SAP\": mesmos programas, dados separados. Produção, qualidade e desenvolvimento são mandantes ou sistemas diferentes.','g'],
 ['conceito','Desenvolvimento → Qualidade → Produção: toda mudança nasce no DEV, é testada no QAS e só depois chega ao PRD.','g'],
 ['conceito','Empresa (company code) é a unidade que tem balanço próprio. Quase tudo no SAP aponta para uma empresa.','g'],
 ['conceito','Dado mestre muda pouco (cliente, fornecedor, material). Documento é o movimento do dia a dia (pedido, nota, lançamento).','g'],
 ['conceito','Customizing é a configuração feita pelo consultor (SPRO). Dado mestre é cadastro. Documento é transação do usuário. Saber de qual dos três vem o problema já é meio caminho.','g'],
 ['conceito','SAP é integrado: um movimento num módulo costuma gerar documento em outro. Por isso quase todo erro de logística acaba no FI.','g'],
 ['conceito','S/4HANA é a geração atual do SAP; ECC é a anterior. Muitos clientes de suporte ainda estão no ECC, então conheça os dois.','g'],
 ['conceito','Na contabilidade, todo lançamento tem débito e crédito com o mesmo valor. Se não fecha, o SAP não deixa gravar.','g'],
 ['conceito','Fiori é a interface web do SAP (apps em blocos). O SAP GUI é a interface clássica. As duas mexem nos mesmos dados.','g'],
 ['conceito','Período contábil aberto é o mês em que dá para lançar. Erro de \"período fechado\" quase sempre é calendário, não bug.','g'],
 ['conceito','Um ERP junta numa base só o que antes ficava em sistemas separados: compras, vendas, estoque, financeiro e RH.','g'],
 ['br','No Brasil, quase todo movimento de mercadoria tem nota fiscal eletrônica (NF-e). Por isso o fiscal aparece em quase todo módulo.','g'],
 ['br','A reforma tributária troca PIS, Cofins, ICMS, ISS e IPI por CBS, IBS e Imposto Seletivo, com transição de 2026 a 2033.','g'],
 ['br','CFOP diz a natureza da operação (compra, venda, transferência) e muda se é dentro ou fora do estado.','g'],
 ['suporte','Ticket bom tem: o que o usuário fez, o que esperava, o que aconteceu, print do erro e número do documento.','g'],
 ['suporte','Antes de responder um chamado, reproduza o erro. Se não reproduz, peça a SU53 e a data e hora exatas.','g'],
 ['suporte','Mudança de customizing vai num request de transporte (SE09/SE10) e passa por qualidade antes de produção.','g'],
 ['suporte','Responda ao usuário em linguagem de negócio, sem código de tabela. Ele quer saber o que fazer, não como o SAP guarda.','g'],
 ['suporte','SU53 logo depois do erro mostra qual autorização faltou. Sem ela, \"não tenho acesso\" vira adivinhação.','g'],
 ['suporte','ST22 lista os dumps (erros de programa). Se o usuário viu \"Erro de tempo de execução\", comece por ela.','g'],
 ['suporte','Mensagem de erro tem classe e número (ex.: M7 021, uma mensagem do MM). Com eles você acha a nota da SAP ou o ponto do código.','g'],
 ['suporte','Antes de mudar qualquer coisa em produção, confirme com o cliente e registre no ticket o que vai fazer.','g'],
 ['suporte','SE16N mostra o conteúdo de uma tabela. É a lupa do suporte: confirma o que o sistema gravou de verdade.','g'],
 ['suporte','Notas SAP (SAP Notes) são correções e explicações oficiais. Procure pelo número da mensagem de erro antes de inventar solução.','g'],
 ['suporte','Prioridade de ticket mede impacto no negócio, não pressa do usuário. Parada de faturamento vale mais que relatório lento.','g'],
 ['ingles','\"Company code\" é empresa, \"plant\" é centro, \"posting\" é lançamento e \"document\" é documento.','g'],
 ['ingles','No ticket em inglês, \"it throws an error\" é \"dá erro\" e \"it doesn\'t let me save\" é \"não deixa gravar\".','g'],
 ['ingles','\"Workaround\" é a solução provisória; \"root cause\" é a causa raiz. O cliente quer as duas no fechamento do ticket.','g'],
 ['estudo','Revisar um pouco todo dia vence uma maratona no domingo. Os cartões aparecem no dia certo para você não esquecer.','g'],
 ['estudo','Depois de ler uma aula, faça o \"Pratique\" no simulador. Fazer com as mãos fixa muito mais que só ler.','g'],
 ['estudo','Não decore código de transação solto: ligue cada uma a uma pergunta de negócio (\"onde vejo o estoque?\").','g'],
 ['estudo','Entendeu a base? Os módulos (MM, SD, FI...) ficam muito mais fáceis, porque todos usam a mesma lógica.','g'],
 ['tx','A VA05 lista as ordens por cliente ou material. Num chamado de vendas, comece por ela e abra o fluxo de documentos.','sd'],
 ['tx','VF04 mostra o que está pronto para faturar. Se a remessa não aparece, marque "exibir documentos com bloqueio" e olhe a ordem.','sd'],
 ['tx','Fatura sem contábil vai para a VFX3. Leia o erro, corrija a VKOA com a contabilidade e libere ali mesmo, sem refazer a fatura.','sd'],
 ['tx','VKM1 lista as ordens bloqueadas por crédito. Quem libera é a área de crédito, não o suporte.','sd'],
 ['tx','V.02 lista as ordens incompletas. O aviso amarelo na gravação quase sempre acaba aqui.','sd'],
 ['tx','VK13 mostra os registros de condição. Preço sumiu? Veja a validade antes de tudo.','sd'],
 ['conceito','O SD é o espelho do MM: cotação ↔ requisição, ordem ↔ pedido, saída 601 ↔ entrada 101, fatura ↔ MIRO, VKOA ↔ OBYC.','sd'],
 ['conceito','Área de vendas = org. vendas + canal + setor. Cliente sem dados na área (KNVV) não entra na ordem.','sd'],
 ['conceito','A categoria de item vem do tipo de ordem + grupo de categoria de item do material: OR + NORM = TAN; OR + BANS = TAS.','sd'],
 ['conceito','A sequência de acesso lê da tabela mais específica para a geral e para na primeira que acha. Por isso o preço do cliente ganha do preço geral.','sd'],
 ['conceito','A saída de mercadorias lança custo contra estoque. A receita só nasce na fatura.','sd'],
 ['conceito','Bloqueio de faturamento (FAKSK) segura a fatura; bloqueio de remessa (LIFSK) segura a remessa; motivo de recusa fecha o item.','sd'],
 ['tabela','No S/4HANA não existem VBUK e VBUP: os status estão na VBAK e na VBAP. E a KONV virou PRCD_ELEMENTS.','sd'],
 ['tabela','VBFA é o fluxo de documentos: ordem → remessa → fatura. VBRP-AUBEL diz de que ordem veio cada item faturado.','sd'],
 ['suporte','Chamado vago de vendas? Ache o documento, abra o fluxo e veja qual passo ficou em aberto. Daí em diante é só seguir o log daquele passo.','sd'],
 ['suporte','Use a Análise de preço na aba Condições do item: ela mostra cada tabela consultada e por que o preço não veio.','sd'],
 ['br','CFOP 5xxx é dentro do estado e 6xxx fora. Venda de produção: 5101/6101; revenda: 5102/6102.','sd'],
 ['br','NF-e de saída sem grupo IBSCBS quase sempre é regra fiscal faltando para aquele NCM e CFOP. Compare uma nota certa com a errada.','sd'],
 ['prova','A C_TS462 é prática: 3 horas no sistema, corte 82%. Vendas pesa 31-40%; preço e faturamento, 21-30% cada.','sd'],
 ['erro','Devolução sem referência à fatura fica sem a NF original (refNFe). Crie a RE com referência e recuse a antiga.','sd']
];
var JOKES=[
 ['Por que o pedido de compra foi ao psicólogo? Tinha muitos problemas de liberação. 😅','mm'],
 ['Meu relacionamento com a MIRO? É complicado: sempre sobra uma diferença de centavos.','mm'],
 ['Não existe "funciona na minha máquina" no SAP. Existe "funciona no mandante 100".','g'],
 ['Bati o ponto de reabastecimento de café. MRP pessoal: VB, tamanho de lote HB. ☕','mm'],
 ['Estorno é tipo pedir desculpas: tem que ser do documento certo, senão piora.','mm'],
 ['Se a SU53 estiver vazia, não é falta de autorização: é falta de café do usuário.','g'],
 ['Minha estratégia de liberação para o fim de semana: aprovada sem workflow. 🎉','mm'],
 ['A remessa saiu, a fatura não. Clássico bloqueio de faturamento emocional. 🧾','sd'],
 ['Pedi aumento de limite de crédito para o café. A VKM1 ainda está analisando. ☕','sd'],
 ['Sequência de acesso da vida: primeiro o preço especial, depois o geral, por último o "faz por quanto?". 🏷️','sd']
];
var MS=ld('tmm-mila',{});
function save(){sv('tmm-mila',MS)}
/* uma dica nova a cada abertura do app (e a cada toque no balão) */
var tipIdx=(function(){
 var n=TIPS.length;if(MS.ord==null||!MS.perm||MS.perm.length!==n){var p=[];for(var i=0;i<n;i++)p.push(i);for(i=n-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=p[i];p[i]=p[j];p[j]=t}MS.perm=p;MS.ord=0}
 MS.ord=(MS.ord+1)%n;save();return MS.ord;
})();
var hasUp;
function tipAt(k){
 var md=window.Modulos?Modulos.ativo():'mm',ok=function(m){return m==='g'||m===md};
 if(hasUp('piadas')&&k%4===3){var jl=JOKES.filter(function(j){return ok(j[1])});if(jl.length)return {c:'piada',t:jl[(k>>2)%jl.length][0]}}
 /* só as dicas do módulo ativo e as gerais, na ordem embaralhada; cada k é uma dica diferente */
 var L=MS.perm.map(function(i){return TIPS[i]}).filter(function(t){return t&&ok(t[2])});
 if(!L.length)return {c:'estudo',t:'Bons estudos!'};
 var t=L[k%L.length];return {c:t[0],t:t[1]};
}
function tip(off){return tipAt(tipIdx+(off||0))}
function nextTip(){tipIdx=(tipIdx+1)%TIPS.length;MS.ord=tipIdx;save();return tip()}
var CAT={hoje:'Hoje',nav:'Navegação',ingles:'Inglês de suporte',tx:'Transação',tabela:'Tabela',erro:'Erro comum',conceito:'Conceito',prova:'Dica de prova',suporte:'Dica de suporte',br:'Brasil',estudo:'Dica de estudo',piada:'Piada de SAP'};
function tipHTML(t,cls){return '<div class="mtip '+(cls||'')+'" data-tip><small>💡 '+CAT[t.c]+'</small><span>'+esc(t.t)+'</span></div>'}

/* ---------------- níveis ---------------- */
/* o nível é geral (vale para todos os módulos), então os nomes não citam módulo */
var NAMES=['Estagiária(o) SAP','Analista júnior','Analista SAP','Analista pleno','Analista sênior','Consultor(a) júnior','Consultor(a) SAP','Consultor(a) sênior','Especialista SAP','Engenheiro(a) L2','Engenheiro(a) L3','Engenheiro(a) L4','Arquiteto(a) de soluções','Mestre do S/4HANA','Lu, a lenda do SAP'];
var LV=[0,100,250,500,900,1400,2000,2800,3800,5000,6500,8500,11000,14000,18000];
function lvName(n){return NAMES[Math.min(NAMES.length,Math.max(1,n))-1]}

/* ---------------- loja ---------------- */
var SHOP=[
 {id:'jk:verde',cat:'roupa',t:'Jaqueta verde',p:0,lv:1,look:{jk:'verde'}},
 {id:'jk:azul',cat:'roupa',t:'Jaqueta azul',p:60,lv:1,look:{jk:'azul'}},
 {id:'jk:rosa',cat:'roupa',t:'Jaqueta rosa',p:60,lv:1,look:{jk:'rosa'}},
 {id:'jk:roxa',cat:'roupa',t:'Jaqueta roxa',p:80,lv:2,look:{jk:'roxa'}},
 {id:'jk:laranja',cat:'roupa',t:'Jaqueta laranja',p:80,lv:3,look:{jk:'laranja'}},
 {id:'jk:amarela',cat:'roupa',t:'Jaqueta amarela',p:100,lv:4,look:{jk:'amarela'}},
 {id:'jk:jaleco',cat:'roupa',t:'Jaleco de consultora',p:150,lv:6,look:{jk:'jaleco'}},
 {id:'jk:preta',cat:'roupa',t:'Jaqueta preta Rimini',p:200,lv:8,look:{jk:'preta'}},
 {id:'jk:banda',cat:'roupa',t:'Camiseta de banda',p:70,lv:1,look:{jk:'banda'}},
 {id:'jk:xadrez',cat:'roupa',t:'Camisa xadrez de flanela',p:90,lv:2,look:{jk:'xadrez'}},
 {id:'jk:jeans',cat:'roupa',t:'Jaqueta jeans com patches',p:110,lv:3,look:{jk:'jeans'}},
 {id:'jk:moletom',cat:'roupa',t:'Moletom de caveirinha',p:130,lv:5,look:{jk:'moletom'}},
 {id:'jk:couro',cat:'roupa',t:'Jaqueta de couro',p:220,lv:7,look:{jk:'couro'}},
 {id:'hr:mecha',cat:'cabelo',t:'Mechas roxas',p:80,lv:1,look:{hair:'mecha'}},
 {id:'hr:pontas',cat:'cabelo',t:'Pontas azuis',p:80,lv:2,look:{hair:'pontas'}},
 {id:'hr:franja',cat:'cabelo',t:'Franja reta',p:60,lv:1,look:{hair:'franja'}},
 {id:'hr:vinho',cat:'cabelo',t:'Cabelo vinho',p:120,lv:3,look:{hair:'vinho'}},
 {id:'hr:rosa',cat:'cabelo',t:'Cabelo rosa',p:140,lv:4,look:{hair:'rosa'}},
 {id:'hr:roxo',cat:'cabelo',t:'Cabelo roxo',p:140,lv:5,look:{hair:'roxo'}},
 {id:'hr:preto',cat:'cabelo',t:'Cabelo preto',p:160,lv:6,look:{hair:'preto'}},
 {id:'mk:delineado',cat:'make',t:'Delineado gatinho',p:40,lv:1,look:{mk:'delineado'}},
 {id:'mk:vinho',cat:'make',t:'Batom vinho',p:50,lv:1,look:{mk:'vinho'}},
 {id:'mk:roxo',cat:'make',t:'Batom roxo',p:60,lv:2,look:{mk:'roxo'}},
 {id:'mk:preto',cat:'make',t:'Batom preto',p:70,lv:3,look:{mk:'preto'}},
 {id:'mk:sombra',cat:'make',t:'Sombra esfumada',p:80,lv:4,look:{mk:'sombra'}},
 {id:'mk:gotica',cat:'make',t:'Make gótica completa',p:120,lv:6,look:{mk:'gotica'}},
 {id:'ac:argolas',cat:'acess',t:'Argolas e piercings',p:50,lv:1,look:{acc:'argolas'}},
 {id:'ac:corrente',cat:'acess',t:'Corrente prateada',p:70,lv:2,look:{acc:'corrente'}},
 {id:'ac:rebites',cat:'acess',t:'Ombreiras de rebite',p:90,lv:4,look:{acc:'rebites'}},
 {id:'ac:spikes',cat:'acess',t:'Gargantilha de spikes',p:110,lv:5,look:{acc:'spikes'}},
 {id:'hd:laco',cat:'cabeca',t:'Laço',p:40,lv:1,look:{head:'laco'}},
 {id:'hd:flor',cat:'cabeca',t:'Florzinha',p:40,lv:1,look:{head:'flor'}},
 {id:'hd:bone',cat:'cabeca',t:'Boné do módulo',p:70,lv:2,look:{head:'bone'}},
 {id:'hd:capacete',cat:'cabeca',t:'Capacete do almoxarifado',p:90,lv:3,look:{head:'capacete'}},
 {id:'hd:headset',cat:'cabeca',t:'Headset de suporte',p:120,lv:5,look:{head:'headset'}},
 {id:'hd:coroa',cat:'cabeca',t:'Coroa lendária',p:300,lv:10,look:{head:'coroa'}},
 {id:'hd:gorro',cat:'cabeca',t:'Gorro preto',p:60,lv:1,look:{head:'gorro'}},
 {id:'hd:bandana',cat:'cabeca',t:'Bandana vermelha',p:70,lv:2,look:{head:'bandana'}},
 {id:'hd:fones',cat:'cabeca',t:'Fones de ouvido',p:100,lv:4,look:{head:'fones'}},
 {id:'hd:chifres',cat:'cabeca',t:'Tiara de chifrinhos',p:130,lv:6,look:{head:'chifres'}},
 {id:'fc:oculos',cat:'rosto',t:'Óculos redondos',p:50,lv:1,look:{face:'oculos'}},
 {id:'fc:sol',cat:'rosto',t:'Óculos escuros',p:90,lv:3,look:{face:'sol'}},
 {id:'fc:estrela',cat:'rosto',t:'Estrelinha',p:30,lv:1,look:{face:'estrela'}},
 {id:'fc:coracao',cat:'rosto',t:'Coraçãozinho preto',p:30,lv:1,look:{face:'coracao'}},
 {id:'fc:raio',cat:'rosto',t:'Raio no rosto',p:40,lv:2,look:{face:'raio'}},
 {id:'fc:septo',cat:'rosto',t:'Piercing de septo',p:70,lv:3,look:{face:'septo'}},
 {id:'fc:redondo',cat:'rosto',t:'Óculos redondos escuros',p:120,lv:5,look:{face:'redondo'}},
 {id:'hn:prancheta',cat:'maos',t:'Prancheta de inventário',p:60,lv:1,look:{hand:'prancheta'}},
 {id:'hn:cafe',cat:'maos',t:'Caneca de café',p:50,lv:1,look:{hand:'cafe'}},
 {id:'hn:notebook',cat:'maos',t:'Notebook',p:110,lv:4,look:{hand:'notebook'}},
 {id:'hn:tablet',cat:'maos',t:'Tablet do módulo',p:140,lv:6,look:{hand:'tablet'}},
 {id:'hn:baquetas',cat:'maos',t:'Baquetas',p:70,lv:2,look:{hand:'baquetas'}},
 {id:'hn:vinil',cat:'maos',t:'Disco de vinil',p:90,lv:3,look:{hand:'vinil'}},
 {id:'hn:microfone',cat:'maos',t:'Microfone',p:120,lv:5,look:{hand:'microfone'}},
 {id:'hn:guitarra',cat:'maos',t:'Guitarra',p:250,lv:8,look:{hand:'guitarra'}},
 {id:'bg:verde',cat:'fundo',t:'Fundo menta',p:30,lv:1,look:{bg:'verde'}},
 {id:'bg:sol',cat:'fundo',t:'Pôr do sol',p:60,lv:2,look:{bg:'sol'}},
 {id:'bg:almox',cat:'fundo',t:'Almoxarifado',p:90,lv:3,look:{bg:'almox'}},
 {id:'bg:estrelas',cat:'fundo',t:'Noite estrelada',p:120,lv:5,look:{bg:'estrelas'}},
 {id:'bg:rimini',cat:'fundo',t:'Rimini',p:150,lv:7,look:{bg:'rimini'}},
 {id:'bg:grafite',cat:'fundo',t:'Muro grafitado',p:90,lv:3,look:{bg:'grafite'}},
 {id:'bg:vinilbg',cat:'fundo',t:'Vinil gigante',p:110,lv:4,look:{bg:'vinilbg'}},
 {id:'bg:show',cat:'fundo',t:'Show lotado',p:160,lv:6,look:{bg:'show'}},
 {id:'bg:palco',cat:'fundo',t:'Palco com holofotes',p:200,lv:9,look:{bg:'palco'}},
 {id:'set:rock',cat:'set',t:'Visual rock',d:'Camiseta de banda, mechas roxas, delineado, argolas e baquetas.',p:300,lv:5,comps:['jk:banda','hr:mecha','mk:delineado','ac:argolas','hn:baquetas']},
 {id:'set:lu',cat:'set',t:'Visual da Lu',d:'O visual completo de quem inspirou a Mila: couro, spikes, make gótica, guitarra e palco. Prêmio do último nível.',p:0,lv:15,comps:['jk:couro','hr:mecha','mk:gotica','ac:spikes','hn:guitarra','bg:palco','fc:septo']},
 {id:'up:presente',cat:'up',ic:'💬',t:'Mila mais presente',d:'Ela aparece bem mais vezes para comentar quando você acerta, revisa e estuda.',p:80,lv:1},
 {id:'up:piadas',cat:'up',ic:'🃏',t:'Piadas de SAP',d:'De vez em quando, no lugar de uma dica, a Mila conta uma piada de consultor.',p:50,lv:2},
 {id:'up:frz',cat:'up',ic:'🧊',t:'Proteção de ofensiva',d:'Cobre um dia sem estudo. Você pode guardar até 2.',p:150,lv:1,cons:1}
];
/* peças com a cara da Lu (rock/alternativo) aparecem primeiro na loja */
var ROCK={};['jk:banda','jk:xadrez','jk:jeans','jk:moletom','jk:couro','jk:preta','hd:gorro','hd:bandana','hd:fones','hd:chifres','fc:coracao','fc:raio','fc:septo','fc:redondo','fc:sol','hn:baquetas','hn:vinil','hn:microfone','hn:guitarra','bg:grafite','bg:vinilbg','bg:show','bg:palco'].forEach(function(k){ROCK[k]=1});
var CATS=[['roupa','👕','Roupas'],['cabelo','💈','Cabelo'],['make','💄','Make'],['acess','⛓','Acessórios'],['cabeca','🎓','Na cabeça'],['rosto','👀','Rosto'],['maos','🎸','Nas mãos'],['fundo','✨','Fundo'],['set','🤘','Visuais'],['up','🚀','Upgrades']];
var BY={};SHOP.forEach(function(i){BY[i.id]=i});
SHOP.forEach(function(i){if(i.comps){i.look=null;i.setLook={};i.comps.forEach(function(c){var x=BY[c];if(x&&x.look)for(var k in x.look)i.setLook[k]=x.look[k]})}});
function LJ(){var l=ld('tmm-loja',{});l.own=l.own||{};l.buys=l.buys||[];l.eq=l.eq||{};return l}
function saveLJ(l){l.t=Date.now();sv('tmm-loja',l);applyLook()}
function upId(id){return id.indexOf('up:')===0?id:'up:'+id}
hasUp=function(id){return !!LJ().own[upId(id)]};
function earned(){
 if(!G)return 0;var s=G.stats(),n=Object.keys(s.ach||{}).length;
 return Math.floor(s.total/5)+40*(s.level.n-1)+10*((s.cnt&&s.cnt.meta)||0)+5*n;
}
function spent(){var l=LJ(),t=0;Object.keys(l.own).forEach(function(id){if(BY[id]&&!BY[id].cons)t+=BY[id].p});l.buys.forEach(function(b){var it=BY[b[1]];if(it)t+=it.p});return t}
function coins(){return Math.max(0,earned()-spent())}
function look(){var l=LJ(),o={};Object.keys(l.eq).forEach(function(k){var it=BY[l.eq[k]];if(it&&it.look)for(var x in it.look)o[x]=it.look[x]});return o}
function applyLook(){if(M&&M.setLook)M.setLook(look());wSync()}
/* ---------------- widgets do Android ---------------- */
// Mila com a roupa da loja vira PNG para os widgets (só quando a roupa muda)
var wT=0;
function wSync(){if(!A||!A.setMila||!M)return;clearTimeout(wT);wT=setTimeout(wDraw,1200)}
function wDraw(){
 var lk=look(),key=JSON.stringify(lk);try{if(localStorage.getItem('tmm-wmila')==='c2'+key)return}catch(e){}
 var moods=['feliz','festa','foco','dormindo'],out={},n=0;
 if(!Object.keys(lk).length){try{A.setMila('{}');localStorage.setItem('tmm-wmila','c2'+key)}catch(e){}return}
 moods.forEach(function(md){
  var im=new Image();
  im.onload=function(){try{var cv=document.createElement('canvas');var wb=lk.bg?[232,264,-4,-24]:[196,282,-22,-6];cv.width=wb[0];cv.height=wb[1];cv.getContext('2d').drawImage(im,wb[2],wb[3],240,288);out[md]=cv.toDataURL('image/png')}catch(e){}fin()};
  im.onerror=fin;
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(M.svg(md,240,lk));
 });
 function fin(){if(++n<moods.length)return;try{A.setMila(JSON.stringify(out));localStorage.setItem('tmm-wmila','c2'+key)}catch(e){}if(M.setLook)M.setLook(lk)}
}
// dados para os widgets: nível, moedas, dicas e contagem da prova
function widget(){
 var s=G?G.stats():null,lv=s?s.level.n:1,tips=[],p=window.Plus&&Plus.plano?Plus.plano():null,ex='';
 for(var i=0;i<12;i++){var t=tipAt(tipIdx+1+i);tips.push(['💡 '+(t.c==='piada'?'Piada de SAP':CAT[t.c]||'Dica'),t.t])}
 if(p&&p.d>0)ex=p.d+(p.d===1?' dia':' dias')+' até a '+(((window.Modulos&&Modulos.questoes())||window.QUESTOES||{}).cert||'C_TS452');else if(p&&p.d===0)ex='Hoje é dia de prova! Boa sorte!';
 return {coins:coins(),lv:lvName(lv),tips:tips,exam:ex};
}
applyLook();
function slot(it){return it.look?Object.keys(it.look)[0]:null}
function owned(it){if(it.p===0)return !it.comps||!G||G.stats().level.n>=it.lv;return !!LJ().own[it.id]}
function buy(id){
 var it=BY[id],l=LJ(),s=G?G.stats():{level:{n:1}};
 if(!it)return 'Item não existe.';
 if(s.level.n<it.lv)return 'Disponível no nível '+it.lv+'.';
 if(coins()<it.p)return 'Faltam '+(it.p-coins())+' moedas.';
 if(it.cons){if(!G||!G.addFreeze||s.freezes>=2)return 'Você já tem 2 proteções.';l.buys.push([Date.now(),id]);G.addFreeze();saveLJ(l);return ''}
 if(it.comps){if(!owned(it))l.own[id]=Date.now();it.comps.forEach(function(c){var x=BY[c];l.own[c]=l.own[c]||Date.now();if(slot(x))l.eq[slot(x)]=c});saveLJ(l);return ''}
 if(owned(it))return '';
 l.own[id]=Date.now();if(slot(it))l.eq[slot(it)]=id;saveLJ(l);return '';
}
function equip(id){var it=BY[id],l=LJ();if(it&&it.comps){it.comps.forEach(function(c){var x=BY[c];l.own[c]=l.own[c]||Date.now();l.eq[slot(x)]=c});saveLJ(l);return}var k=slot(it);if(!k)return;if(l.eq[k]===id&&id!=='jk:verde')delete l.eq[k];else l.eq[k]=id;saveLJ(l)}

/* sincronização: compras por união, visual do aparelho mais recente */
window.SyncMerge=window.SyncMerge||{};
window.SyncMerge['tmm-loja']=function(a,b){var x={},y={};try{x=JSON.parse(a)||{}}catch(e){}try{y=JSON.parse(b)||{}}catch(e){}
 var o={own:Object.assign({},y.own||{},x.own||{}),buys:[],eq:((x.t||0)>=(y.t||0)?x.eq:y.eq)||{},t:Math.max(x.t||0,y.t||0)};
 var seen={};(x.buys||[]).concat(y.buys||[]).forEach(function(b){var k=b[0]+b[1];if(!seen[k]){seen[k]=1;o.buys.push(b)}});
 return JSON.stringify(o);
};

/* ---------------- Mila aparecendo pelo app ---------------- */
var REACT={
 cartao:[['feliz','Isso! Cartão lembrado é cartão que não cai na prova.'],['foco','Mais um! A memória agradece.'],['feliz','Revisão em dia é ofensiva garantida.']],
 sessao:[['festa','Sessão de revisão fechada! 🎉'],['feliz','Cérebro treinado por hoje. Orgulho!']],
 quiz:[['feliz','Acertou! Você está pegando o jeito.'],['festa','Mandou bem no quiz!']],
 simulado:[['festa','Simulado entregue! Olhe as erradas no Caderno de erros.'],['pensando','Cada simulado mostra onde focar. Bora pro ponto fraco?']],
 treino:[['feliz','Boa! Treino de questões conta muito.'],['foco','Mais uma certa. Continua!']],
 capitulo:[['feliz','Capítulo lido! Agora pratique no simulador.']],
 missao:[['festa','Missão cumprida! 🏅']],
 pratica_fim:[['festa','Prova prática feita! Isso é o mais parecido com a prova real.']],
 campo:[['feliz','Você já reconhece as telas do SAP de cabeça!']],
 qdia:[['feliz','Questão do dia feita. Volte amanhã para outra!']],
 _:[['feliz','Mais XP na conta! ⚡'],['oi','Tô vendo seu esforço, viu?'],['foco','Bora, cada pontinho conta!']]
};
var lastPeek=0;
function peek(mood,text,ms){
 if(document.querySelector('.cel')||document.body.classList.contains('insim'))return;
 var sim=document.getElementById('simv');if(sim&&!sim.hidden)return;
 var o=document.getElementById('mpeek');if(o)o.remove();
 var d=document.createElement('div');d.id='mpeek';d.innerHTML='<div class="mp-m">'+(M?M.svg(mood,64):'')+'</div><div class="mp-b">'+esc(text)+'</div>';
 d.onclick=function(){d.classList.add('out');setTimeout(function(){d.remove()},300)};
 document.body.appendChild(d);lastPeek=Date.now();
 setTimeout(function(){if(d.isConnected){d.classList.add('out');setTimeout(function(){d.remove()},300)}},ms||3800);
}
if(G)G.on(function(ev){
 if(!ev||ev.motivo==='check')return;
 var lvUp=ev.before&&ev.stats&&ev.stats.level.n>ev.before.level.n;
 if(lvUp){whenFree(function(){levelUp(ev.stats.level.n)});return}
 if(ev.motivo==='aula'||ev.streakUp)return; /* essas já têm tela de comemoração */
 var gap=hasUp('presente')?9000:30000,p=hasUp('presente')?0.75:0.3;
 if(Date.now()-lastPeek<gap||Math.random()>p)return;
 var L=REACT[ev.motivo]||REACT._,r=L[Math.floor(Math.random()*L.length)];
 setTimeout(function(){peek(r[0],r[1])},700);
});
function whenFree(f,n){n=n||0;if(document.querySelector('.cel')&&n<60)return setTimeout(function(){whenFree(f,n+1)},800);setTimeout(f,500)}
function levelUp(n){
 var d=document.createElement('div');d.className='cel lvup';
 var conf='';for(var i=0;i<28;i++)conf+='<i style="--l:'+Math.round(Math.random()*100)+'%;--d:'+(Math.random()*0.8).toFixed(2)+'s;--c:'+['#f5b800','#14a38b','#1f9cf0','#ff6b9a','#8e5cf7'][i%5]+'"></i>';
 var un=SHOP.filter(function(it){return it.lv===n&&(it.p>0||it.comps)});
 d.innerHTML='<div class="cel-conf">'+conf+'</div><div class="cel-in"><div class="cel-m">'+(M?M.svg('festa',140):'')+'</div><small class="lv-k">NÍVEL '+n+'</small><h2>'+esc(lvName(n))+'</h2><p>Você subiu de nível! A Mila te deu um bônus.</p>'+
  '<div class="cel-chips"><div class="chip coin"><small>MOEDAS</small><b>🪙 +40</b></div></div>'+
  (un.length?'<p class="muted">Liberado na loja: '+un.map(function(i){return esc(i.t)}).join(', ')+'</p>':'')+
  '<button class="btn3d w" id="lvok">Continuar</button><a class="btn3d ghost w" href="#/niveis" id="lvsee">Ver níveis</a></div>';
 document.body.appendChild(d);if(A&&A.vibrate)try{A.vibrate(60)}catch(e){}
 d.querySelector('#lvok').onclick=function(){d.remove()};d.querySelector('#lvsee').onclick=function(){d.remove()};
}

/* ---------------- telas ---------------- */
var XPWAYS=[['🎓','Concluir uma aula','50'],['📖','Ler um capítulo da apostila','20'],['🧠','Cartão revisado','2 (+10 por sessão)'],['✅','Quiz da aula','10 por acerto'],['🎯','Simulado completo','20 + 2 por acerto'],['🏅','Missão do dia','15 (+30 com as três)'],['⏱️','Prova prática','10 + 2 por critério'],['❓','Questão do dia','5'],['👑','Modo lendário','40 na primeira vez'],['🧩','Qual é este campo?','3 por acerto']];
function niveis(c){
 c.header('Níveis','Do estágio à lenda do SAP',true);c.nav('mais');
 var s=G.stats(),lv=s.level,h='';
 h+='<div class="pf lvh"><div class="pf-m">'+(M?M.svg('festa',92):'')+'</div><div class="pf-t"><small>NÍVEL '+lv.n+' DE '+LV.length+'</small><b>'+esc(lvName(lv.n))+'</b><div class="lvbar"><i style="width:'+lv.pct+'%"></i></div><span>'+(lv.n<LV.length?'Faltam '+(lv.to-s.total)+' XP para '+esc(lvName(lv.n+1)):'Nível máximo! Você é lenda.')+'</span></div></div>';
 h+='<div class="lvl">';
 LV.forEach(function(x,i){var n=i+1,st=n<lv.n?'ok':n===lv.n?'cur':'lock',un=SHOP.filter(function(it){return it.lv===n&&(it.p>0||it.comps)});
  h+='<div class="lv-i '+st+'"><span class="lv-n">'+(st==='ok'?'✓':n)+'</span><div><b>'+esc(lvName(n))+'</b><small>'+x.toLocaleString('pt-BR')+' XP'+(n>1?' · 🪙 +40':'')+'</small>'+(un.length?'<em>Libera: '+un.map(function(i){return esc(i.t)}).join(', ')+'</em>':'')+'</div>'+(st==='cur'?'<i class="lv-you">VOCÊ</i>':'')+'</div>'});
 h+='</div>';
 h+='<h3 class="mod">Como ganhar XP</h3><div class="card xpw">'+XPWAYS.map(function(w){return '<div><span>'+w[0]+'</span><b>'+w[1]+'</b><em>'+w[2]+'</em></div>'}).join('')+'</div>';
 h+='<h3 class="mod">Moedas da Mila</h3><div class="card"><p class="muted" style="margin-top:0">Você ganha 🪙 1 moeda a cada 5 XP, 40 a cada nível novo, 10 por meta diária batida e 5 por conquista. Gaste na loja com roupinhas, acessórios e upgrades para a Mila.</p><a class="btn3d w" href="#/loja">🛍️ Abrir a loja · 🪙 '+coins()+'</a></div>';
 c.view.innerHTML=h;
}
var shopCat='roupa',sel=null;
/* recorte do desenho que mostra só a parte do item (para o cartão da loja) */
var CROP={roupa:'34 126 132 110',cabeca:'22 0 156 118',rosto:'46 62 108 70',maos:'40 130 140 90',fundo:'0 20 200 210',cabelo:'26 20 148 150',make:'56 70 88 64',acess:'26 90 148 110',set:'0 4 200 236'};
function itemArt(it,cur){
 var lk=Object.assign({},cur,it.look||it.setLook);if(it.cat==='maos'){lk.bg=null}
 var sv=M?M.svg(/roupa|acess/.test(it.cat)?'oi':'feliz',80,lk):'';return sv.replace('viewBox="0 0 200 240"','viewBox="'+CROP[it.cat]+'" preserveAspectRatio="xMidYMid meet"').replace(/width="80" height="96"/,'width="100%" height="100%"');
}
function slotName(k){return {jk:'Roupa',head:'Cabeça',face:'Rosto',hand:'Mãos',bg:'Fundo',hair:'Cabelo',mk:'Make',acc:'Acessório'}[k]}
function loja(c){
 c.header('Loja da Mila','',true);c.nav('mais');
 var s=G?G.stats():{level:{n:1},freezes:0},l=LJ(),cur=look(),it=sel&&BY[sel];
 var pv=it&&(it.look||it.setLook)?Object.assign({},cur,it.look||it.setLook):cur,co=coins();
 function isOn(x){return x.comps?x.comps.every(function(c){var y=BY[c];return l.eq[slot(y)]===c}):l.eq[slot(x)]===x.id}
 var h='<div class="shop-top"><div class="shop-stage"><div class="shop-m">'+(M?M.svg(it&&/roupa|acess/.test(it.cat)?'oi':'feliz',92,pv):'')+'</div><span class="shop-coin">🪙 <b id="coinn">'+co+'</b></span>';
 var eq=Object.keys(l.eq).filter(function(k){return BY[l.eq[k]]&&l.eq[k]!=='jk:verde'});
 h+='<div class="shop-eq">'+(eq.length?eq.map(function(k){return '<button class="eqc" data-off="'+k+'"><small>'+slotName(k)+'</small>'+esc(BY[l.eq[k]].t)+' <i>✕</i></button>'}).join(''):'<span class="eq0">Toque num item para experimentar</span>')+'</div></div>';
 h+='<div class="shop-c" role="tablist">'+CATS.map(function(k){return '<button role="tab" data-c="'+k[0]+'" class="'+(k[0]===shopCat?'on':'')+'"><span>'+k[1]+'</span>'+k[2]+'</button>'}).join('')+'</div></div>';
 var items=SHOP.filter(function(i){return i.cat===shopCat}).sort(function(a,b){return (ROCK[b.id]?1:0)-(ROCK[a.id]?1:0)||a.lv-b.lv||a.p-b.p});
 if(shopCat==='up')h+='<div class="ups2">'+items.map(function(u){var ow=!u.cons&&owned(u),lock=s.level.n<u.lv,can=co>=u.p&&!(u.cons&&s.freezes>=2);
  return '<div class="up2'+(ow?' own':'')+'"><span class="up2-i">'+u.ic+'</span><div class="up2-t"><b>'+esc(u.t)+'</b><small>'+esc(u.d)+(u.cons?' Você tem '+s.freezes+' de 2.':'')+'</small></div>'+
   (ow?'<span class="tag ok">Ativo</span>':lock?'<span class="tag lk">🔒 Nível '+u.lv+'</span>':'<button class="pbtn'+(can?'':' no')+'" data-buy="'+u.id+'">🪙 '+u.p+'</button>')+'</div>'}).join('')+'</div>';
 else h+='<div class="shop-g">'+items.map(function(x){var ow=owned(x),lock=s.level.n<x.lv,on=isOn(x)||(x.id==='jk:verde'&&!l.eq.jk);
  var tag=on?'<span class="tag ok">✓ Usando</span>':ow?'<span class="tag">Seu</span>':lock?'<span class="tag lk">🔒 Nível '+x.lv+'</span>':'<span class="tag pr'+(co<x.p?' no':'')+'">🪙 '+x.p+'</span>';
  return '<button class="si'+(on?' on':'')+(lock?' lock':'')+(sel===x.id?' sel':'')+'" data-it="'+x.id+'"><span class="si-art">'+itemArt(x,cur)+'</span><b>'+esc(x.t)+'</b>'+tag+'</button>'}).join('')+'</div>';
 h+='<div style="height:96px"></div>';
 c.view.innerHTML=h;
 /* barra de ação do item escolhido */
 var bar=document.getElementById('shopbar');if(bar)bar.remove();
 if(it&&it.cat!=='up'){
  var ow=owned(it),lock=s.level.n<it.lv,on=isOn(it),act;
  if(on)act=it.id==='jk:verde'||it.comps?'<button class="btn3d sm ghost" data-x>Fechar</button>':'<button class="btn3d sm ghost" data-off="'+slot(it)+'">Tirar</button>';
  else if(ow)act='<button class="btn3d sm" data-use="'+it.id+'">Usar</button>';
  else if(lock)act='<span class="tag lk">🔒 Libera no nível '+it.lv+'</span>';
  else act='<button class="btn3d sm'+(co<it.p?' no':'')+'" data-buy="'+it.id+'">Comprar · 🪙 '+it.p+'</button>';
  bar=document.createElement('div');bar.id='shopbar';
  bar.innerHTML='<div class="sb-t"><b>'+esc(it.t)+'</b><small>'+(it.comps&&!on?esc(it.d):on?'Você está usando':ow?'Já é seu':lock?esc(lvName(it.lv)):co<it.p?'Faltam '+(it.p-co)+' moedas':'Experimentando na Mila')+'</small></div>'+act+'<button class="sb-x" data-x aria-label="Fechar">✕</button>';
  document.body.appendChild(bar);
 }
 var root=[c.view,bar].filter(Boolean);
 function bq(q,f){root.forEach(function(r){r.querySelectorAll(q).forEach(function(b){b.onclick=function(e){e.stopPropagation();f(b)}})})}
 bq('.shop-c button',function(b){shopCat=b.dataset.c;sel=null;loja(c)});
 bq('[data-it]',function(b){sel=sel===b.dataset.it?null:b.dataset.it;loja(c)});
 bq('[data-use]',function(b){equip(b.dataset.use);sel=null;loja(c);if(window.UX)UX.hap(15)});
 bq('[data-off]',function(b){var L=LJ();delete L.eq[b.dataset.off];saveLJ(L);sel=null;loja(c)});
 bq('[data-x]',function(){sel=null;loja(c)});
 bq('[data-buy]',function(b){var id=b.dataset.buy,x=BY[id],e=buy(id);if(e){c.toast(e);return}
  sel=null;loja(c);burst();if(window.UX)UX.hap(30);
  peek('festa',x.cons?'Proteção guardada! Sua ofensiva está segura. 🧊':x.cat==='up'?'Upgrade ativado: '+x.t+'!':'Amei o presente: '+x.t+'! Obrigada! 💖',3200)});
 var cb=c.view.querySelector('.shop-c .on');if(cb&&cb.scrollIntoView)cb.scrollIntoView({inline:'center',block:'nearest'});
}
function burst(){
 if(document.documentElement.classList.contains('noanim'))return;var st=document.querySelector('.shop-stage');if(!st)return;
 for(var i=0;i<14;i++){var e=document.createElement('i');e.className='spark';e.style.setProperty('--a',(i*360/14)+'deg');e.style.setProperty('--c',['#f5b800','#14a38b','#1f9cf0','#ff6b9a','#8e5cf7'][i%5]);st.appendChild(e);(function(e){setTimeout(function(){e.remove()},900)})(e)}
}
addEventListener('hashchange',function(){if(!/^#\/loja/.test(location.hash)){sel=null;var b=document.getElementById('shopbar');if(b)b.remove()}});
function route(h,c){if(h[0]==='niveis')niveis(c);else loja(c)}

/* balão de dica no topo das abas Revisar e Simulados */
function bindTips(root){
 root.querySelectorAll('[data-tip]').forEach(function(el){el.onclick=function(){var n=document.createElement('div');n.innerHTML=tipHTML(nextTip(),el.className.replace('mtip','').trim());var ne=n.firstChild;el.replaceWith(ne);ne.classList.add('swap');bindTips(ne.parentNode)}});
}
function after(h0,h1){
 var v=document.getElementById('view');if(!v)return;
 if(!h1){
  var off={revisar:1,provas:2,mais:3}[h0];
  if(off&&!v.querySelector('.mtipw')){
   var moods={revisar:'pensando',provas:'foco',mais:'oi'},d=document.createElement('div');d.className='mtipw';
   var hasM=!!v.querySelector('svg.mila');d.innerHTML=(hasM?'':'<div class="mtipw-m">'+(M?M.svg(moods[h0],54):'')+'</div>')+tipHTML(tip(off),'side');
   var anchor=h0==='mais'?v.querySelector('.pf-g'):null;
   if(anchor)anchor.after(d);else v.insertBefore(d,v.firstChild);
  }
 }
 bindTips(v);
}
addEventListener('hashchange',function(){var o=document.getElementById('mpeek');if(o&&Date.now()-lastPeek>1200)o.remove()});
/* na Trilha: só a dica; o recado do dia (ofensiva, meta) entra no rodízio como mais uma dica */
function homeTip(f){var t=MS.ord%4===0?{c:'hoje',t:f[1]}:tip();t.mood=t.c==='hoje'?f[0]:['feliz','oi','pensando','foco'][MS.ord%4];return t}
if(G&&G.push)setTimeout(G.push,1800);setTimeout(wSync,4000);
window.MilaX={widget:widget,wSync:wSync,homeTip:homeTip,tip:tip,nextTip:nextTip,tipHTML:tipHTML,lvName:lvName,coins:coins,route:route,after:after,peek:peek,look:look,_shop:SHOP,_buy:buy};
})();
