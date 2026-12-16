# Apostila de SAP MM — do zero

Dec 9, 2026 · @Arthur

## Como usar esta apostila

Esta apostila ensina SAP MM para quem não tem acesso ao sistema, usando um único exemplo que atravessa todos os capítulos: a empresa fictícia **Alfa Indústria Ltda.** comprando parafusos para a fábrica de São Paulo. Leia em ordem; cada capítulo usa o anterior.

Convenções usadas no texto:

- **Transação** em código: `ME21N`, `MIGO`. É o "atalho" digitado no campo de comando do SAP para abrir uma tela.
- **Tabela** em maiúsculas: `EKKO`, `MARA`. É onde o dado fica gravado no banco.
- **\[Tela descrita\]** marca a descrição em texto de como uma tela aparece, já que você não pode abri-la.
- **\[Suposição\]** marca o que pode variar de cliente para cliente. Confirme com os engenheiros do L4 antes de tratar como regra.
- **\[S/4\]** marca o que mudou do SAP ECC para o SAP S/4HANA.

Como estudar sem acesso: leia um capítulo, depois abra um ticket real de MM e tente achar nele os termos do capítulo (centro, tipo de movimento, chave de conta). O capítulo 9 traz um roteiro para isso.

&#91;Suposição\] O texto parte de um cliente brasileiro em SAP S/4HANA, com o pacote de localização Brasil ativo. Muitos clientes da Rimini Street ainda rodam ECC 6.0; as diferenças estão marcadas com \[S/4\].

## 1. O que é SAP e onde o MM se encaixa

O SAP é um ERP: um único sistema onde compras, estoque, vendas, finanças e produção gravam no mesmo banco de dados. O MM (Materials Management) cuida de tudo que entra na empresa: o que comprar, de quem, quanto está em estoque e quanto isso vale.

### Os módulos que conversam com o MM

| Módulo | Nome | O que faz | Onde encosta no MM |
| --- | --- | --- | --- |
| MM | Materials Management | Compras, estoque, verificação de fatura | — |
| FI | Financial Accounting | Contabilidade, contas a pagar, impostos | Toda entrada de mercadoria e fatura gera lançamento no FI |
| CO | Controlling | Custos e centros de custo | Compras para consumo vão para um centro de custo |
| SD | Sales and Distribution | Vendas e faturamento | Usa o mesmo cadastro de material e o mesmo estoque |
| PP | Production Planning | Produção | Consome materiais do estoque; o MRP gera requisições de compra |
| WM / EWM | Warehouse Management | Posições dentro do armazém | Detalha o estoque que o MM controla por depósito |

No dia a dia de suporte, quase todo problema de MM vira também uma pergunta de FI: "por que esse lançamento foi para essa conta?" ou "por que o imposto saiu errado?". Por isso esta apostila dedica capítulos à avaliação e à determinação de contas.

### ECC 6.0 e S/4HANA

O SAP ECC 6.0 é a geração anterior; o SAP S/4HANA é a atual. A SAP encerra a manutenção padrão do ECC no fim de 2027, mas a Rimini Street existe justamente para dar suporte a clientes que continuam no ECC. Por isso você verá os dois. As diferenças que mais aparecem em MM:

| Assunto | ECC 6.0 | S/4HANA |
| --- | --- | --- |
| Fornecedor | Cadastro próprio, transação `XK01` / `MK01` | Business Partner, transação `BP` |
| Documento de material | Tabelas `MKPF` (cabeçalho) e `MSEG` (itens) | Tabela única `MATDOC` (MKPF/MSEG viram visões de compatibilidade) |
| Lançamento contábil | `BKPF` + `BSEG`, mais tabelas de totais | `ACDOCA` (Universal Journal) reúne FI e CO |
| Número de material | Até 18 caracteres | Até 40 caracteres |
| Transações antigas | `ME21`, `MB01`, `MB1A` existem | Substituídas por `ME21N` e `MIGO` |

### Como você navega no SAP

&#91;Tela descrita\] Ao logar no SAP GUI, você vê no topo esquerdo um campo de comando branco. Digita ali `ME23N` e aperta Enter, e a tela de exibição de pedido abre. Prefixos úteis: `/n` antes da transação (`/nMIGO`) fecha a tela atual e abre a nova; `/o` abre em outra janela. Abaixo do campo fica o menu "SAP Easy Access", uma árvore de pastas com as mesmas transações por nome. No S/4HANA, muitos clientes também usam o Fiori, um portal web com "tiles" (blocos) no lugar das transações, mas as transações clássicas continuam funcionando.

Convenção de nomes das transações: o final indica a ação. `01` ou `1N` cria, `02` ou `2N` modifica, `03` ou `3N` exibe. Assim, `ME21N` cria pedido, `ME22N` modifica e `ME23N` exibe. `MM01`, `MM02` e `MM03` fazem o mesmo com o cadastro de material.

## 2. Estrutura organizacional

A estrutura organizacional diz **onde** cada coisa acontece: qual empresa paga, qual fábrica recebe, em qual depósito o material fica. Quase todo campo de uma tela de MM pede um desses níveis, e muito erro de ticket é um nível errado ou não configurado.

&#91;embedded content: estrutura organizacional da Alfa · mandante, empresa, centros, depósitos\]

O depósito 0001 aparece duas vezes porque cada centro tem o seu; a organização de compras fica ao lado da hierarquia e é atribuída aos centros para os quais compra.

| Nível | Campo / código | O que representa | Exemplo na Alfa | Tabela |
| --- | --- | --- | --- | --- |
| Mandante (client) | `MANDT`, 3 dígitos | Um "universo" isolado de dados dentro do servidor. Ambientes de desenvolvimento, teste e produção costumam ter mandantes diferentes | 100 = desenvolvimento, 300 = produção | `T000` |
| Empresa (company code) | `BUKRS`, 4 caracteres | A pessoa jurídica que tem balanço e CNPJ raiz | 1000 = Alfa Indústria Ltda. | `T001` |
| Centro (plant) | `WERKS`, 4 caracteres | Uma fábrica, CD ou filial. É o nível mais importante do MM: estoque, MRP e quase sempre a avaliação acontecem por centro | 1100 = Fábrica São Paulo; 1200 = CD Recife | `T001W` |
| Depósito (storage location) | `LGORT`, 4 caracteres | Uma área física dentro do centro | 0001 = Almoxarifado; 0002 = Expedição | `T001L` |
| Organização de compras | `EKORG`, 4 caracteres | Quem negocia com o fornecedor e é responsável legal pela compra | 1000 = Compras Corporativas | `T024E` |
| Grupo de compradores | `EKGRP`, 3 caracteres | O comprador ou a equipe que opera o pedido no dia a dia. Não é nível organizacional de verdade, é um rótulo | 001 = João (MRO) | `T024` |
| Área de avaliação | `BWKEY` | Onde o valor do estoque é calculado. No Brasil quase sempre = centro | 1100 | `T001K` |

### Como os níveis se ligam

- Cada **centro** pertence a uma única empresa (via a área de avaliação).
- Cada **depósito** pertence a um único centro. O código 0001 pode existir em vários centros, mas são depósitos diferentes.
- A **organização de compras** é atribuída aos centros para os quais pode comprar. Pode ser centralizada (uma org. compra para todas as empresas), por empresa ou por centro.

### Particularidade brasileira: local de negócios

No Brasil cada estabelecimento tem CNPJ e inscrição estadual próprios. O SAP representa isso com o **local de negócios** (business place, `BRANCH`, tabela `J_1BBRANCH`), ligado ao centro. É ele que define qual CNPJ aparece na nota fiscal e como os impostos são apurados. Para o projeto de IBS/CBS isso importa porque a apuração dos novos tributos também parte do estabelecimento.

### Erro típico em ticket

"Centro 1200 não está atribuído à organização de compras 1000" ao criar um pedido: falta a ligação entre os dois na configuração (SPRO, caminho Estrutura empresarial → Atribuição → Administração de materiais). Quem corrige é o consultor funcional, não o usuário.

## 3. Dados mestres

Dados mestres são cadastros que mudam pouco e são reutilizados em milhares de documentos: o material, o fornecedor e as condições de compra. Quando um pedido sai com preço, imposto ou conta errada, a causa costuma estar aqui, não no pedido.

### 3.1 Mestre de material

Transações: `MM01` (criar), `MM02` (modificar), `MM03` (exibir), `MM60` (lista de materiais).

O cadastro é dividido em **visões** (abas), e cada visão é mantida em um nível organizacional diferente. Isso explica por que um material pode "existir" no centro 1100 e dar erro no centro 1200: a visão daquele centro não foi criada.

| Visão | Nível | Campos que mais importam em MM | Tabela |
| --- | --- | --- | --- |
| Dados básicos 1 e 2 | Mandante (vale para todos) | Descrição, unidade de medida básica, grupo de mercadorias, peso | `MARA`, `MAKT` (descrições) |
| Compras | Centro | Grupo de compradores, tempo de entrega, tolerâncias de entrega | `MARC` |
| MRP 1 a 4 | Centro | Tipo de MRP, ponto de reabastecimento, tamanho de lote | `MARC` |
| Depósito / estoque | Centro e depósito | Local de armazenagem | `MARD` |
| Contabilidade 1 e 2 | Área de avaliação | Classe de avaliação, controle de preço (S ou V), preço | `MBEW` |
| Fiscal / Brasil | Centro | NCM, origem do material, utilização, categoria CFOP | `MARC` (campos `STEUC`, `J_1BMATORG` etc.) |

Dois campos de Dados básicos definem o comportamento do material inteiro:

- **Tipo de material** (`MTART`): ROH = matéria-prima, HALB = semiacabado, FERT = produto acabado, HAWA = mercadoria para revenda, ERSA = peça de reposição, DIEN = serviço, NLAG = não estocável. O tipo decide quais visões existem, a numeração e se o estoque é controlado em quantidade e valor.
- **Grupo de mercadorias** (`MATKL`): agrupa materiais parecidos (ex.: "Fixadores") para relatórios e para compras sem código de material.

&#91;Tela descrita\] Ao entrar na `MM01`, a primeira tela pede material (pode ficar em branco se a numeração for automática), setor industrial e tipo de material. Ao apertar Enter, abre uma janela com uma lista de caixas de seleção: "Dados básicos 1", "Compras", "Contabilidade 1" etc. Você marca as visões que quer criar, e uma segunda janela pede centro e depósito.

Exemplo Alfa: material **PAR-M8** "Parafuso sextavado M8 x 30 aço", tipo ROH, unidade UN, grupo de mercadorias FIX01, NCM 7318.15.00, classe de avaliação 3000, preço médio móvel (V) R$ 0,50.

&#91;Suposição\] NCM e classe de avaliação do exemplo são ilustrativos; cada cliente usa sua própria lista de classes.

### 3.2 Fornecedor e Business Partner

No ECC o fornecedor tem cadastro próprio (`XK01`/`XK02`/`XK03`; `MK01` só a parte de compras). \[S/4\] No S/4HANA tudo passa pela transação `BP` (Business Partner), e o fornecedor é um **papel** do parceiro de negócios. Por trás, as tabelas antigas continuam sendo gravadas.

| Parte do cadastro | Nível | Conteúdo | Tabela |
| --- | --- | --- | --- |
| Dados gerais | Mandante | Nome, endereço, CNPJ/CPF, inscrição estadual | `LFA1` (ECC e S/4); `BUT000` (BP) |
| Dados da empresa | Empresa | Conta de reconciliação (conta do razão de fornecedores), condição de pagamento, forma de pagamento | `LFB1` |
| Dados de compras | Organização de compras | Moeda do pedido, Incoterms, verificação de fatura baseada em entrada de mercadoria | `LFM1` |
| Banco | Mandante | Dados bancários | `LFBK` |

No Brasil, CNPJ e inscrições ficam nos campos fiscais (`STCD1` = CNPJ, `STCD3` = inscrição estadual em `LFA1`). O fornecedor também guarda informações que influenciam imposto, como se é optante do Simples Nacional.

Exemplo Alfa: fornecedor **200150** "Fixa Brasil Comércio de Fixadores Ltda.", CNPJ cadastrado, condição de pagamento 30 dias líquidos (Z030), conta de reconciliação 2110001 Fornecedores nacionais.

### 3.3 Registro de informações (info record)

O info record liga **um material a um fornecedor** e guarda o preço negociado, o prazo de entrega e o código de imposto padrão. Quando o comprador cria um pedido do PAR-M8 com a Fixa Brasil, o SAP sugere o preço do info record.

- Transações: `ME11` (criar), `ME12` (modificar), `ME13` (exibir).
- Tabelas: `EINA` (dados gerais material × fornecedor), `EINE` (dados por organização de compras e centro).
- O preço em si é uma **condição** (tipo PB00 ou similar), gravada nas tabelas de condição `A017`/`A018` (chave de acesso) e `KONP` (valor).

Exemplo Alfa: PAR-M8 × 200150, org. de compras 1000, centro 1100: preço R$ 0,48 por UN, prazo de entrega 5 dias, código de imposto padrão "I1".

&#91;Suposição\] "I1" é um código de imposto inventado. Cada cliente define os seus, e no projeto de IBS/CBS é provável que novos códigos estejam sendo criados.

### 3.4 Lista de fontes e acordos

- **Lista de fontes** (`ME01`, tabela `EORD`): diz de quais fornecedores um material pode ser comprado em um centro, e qual é o fixo. O MRP usa para atribuir fornecedor à requisição.
- **Contrato** (`ME31K`) e **programa de remessas** (`ME31L`): acordos de longo prazo com quantidade ou valor total. Pedidos "chamam" o contrato.
- **Cotação / RFQ** (`ME41`, `ME47`, `ME49`): pedir preço a vários fornecedores e comparar.

### 3.5 Condições e esquema de cálculo

Preço, desconto, frete e impostos de um pedido são **condições**. O SAP decide quais condições aplicar usando o **esquema de cálculo** (pricing procedure): uma lista ordenada de passos, como PB00 preço bruto → RA01 desconto % → FRB1 frete. No Brasil, os impostos de compra (ICMS, IPI, PIS, COFINS) são calculados por outro esquema, o de impostos, ligado ao código de imposto (detalhes no capítulo 7).

## 4. O ciclo P2P (Procure to Pay)

O P2P é o caminho de uma compra do "preciso de algo" até o "paguei o fornecedor". São cinco etapas, cada uma gera um documento com número próprio, e o documento de cada etapa aponta para o anterior. Entender essa corrente é o que permite ler qualquer ticket de MM.

&#91;embedded content: ciclo P2P da Alfa · 5 etapas, documento e lançamento de cada uma\]

A conta GR/IR é creditada na entrada e debitada na fatura: enquanto a fatura não chega, ela guarda o valor do que foi recebido e ainda não faturado.

### O exemplo que vamos seguir

A Fábrica São Paulo (centro 1100) da Alfa precisa de 1.000 parafusos PAR-M8. O fornecedor é a Fixa Brasil (200150), a R$ 0,48 por unidade, total R$ 480,00. Para manter o raciocínio limpo, este capítulo ignora impostos; o capítulo 7 mostra como eles entram.

&#91;Suposição\] Todos os números de documento abaixo são inventados, mas seguem as faixas mais comuns (pedidos começam com 45, documentos de material com 49 ou 50, faturas MM com 51).

### Etapa 1. Requisição de compra (RC / purchase requisition)

Um pedido interno: "alguém precisa comprar isso". Ainda não vai para o fornecedor e não gera nada contábil.

- Criada manualmente pela área (`ME51N`) ou automaticamente pelo MRP (`MD01N` / `MD04` mostra a situação).
- Pode passar por **estratégia de liberação** (aprovação) por valor ou grupo de mercadorias: `ME54N` libera uma, `ME55` libera em massa.
- Tabela: `EBAN`.

&#91;Tela descrita\] A `ME51N` tem três faixas empilhadas: no topo o cabeçalho com texto livre; no meio uma grade de itens com colunas Material, Texto breve, Quantidade, Unidade, Data de remessa, Centro, Depósito, Grupo de compradores; embaixo, os detalhes do item selecionado, em abas (Avaliação, Fonte de suprimento, Estratégia de liberação).

Exemplo: RC **10000123**, item 10, PAR-M8, 1.000 UN, centro 1100, depósito 0001, data de remessa daqui a 7 dias.

### Etapa 2. Pedido de compra (PO / purchase order)

O documento oficial enviado ao fornecedor, com preço, quantidade, data e condições. Ainda não gera lançamento contábil (só compromisso, se o cliente usa controle orçamentário).

- Transações: `ME21N` cria, `ME22N` modifica, `ME23N` exibe. `ME57` ou `ME59N` convertem requisições em pedidos.
- Tabelas: `EKKO` (cabeçalho), `EKPO` (itens), `EKET` (datas de remessa), `EKBE` (histórico: entradas e faturas ligadas ao pedido), `EKKN` (classificação contábil), condições em `PRCD_ELEMENTS` \[S/4\] ou `KONV` (ECC).
- **Tipo de documento**: NB = pedido normal. Outros tipos são criados pelo cliente.
- **Categoria de item**: em branco = normal; K = consignação; L = subcontratação; D = serviço; U = transferência de estoque.
- **Categoria de classificação contábil** (account assignment): em branco = compra para estoque; K = centro de custo (consumo); A = imobilizado; F = ordem interna; P = projeto. Ela define se o valor vai para o estoque ou direto para a despesa.

&#91;Tela descrita\] A `ME21N` parece com a `ME51N`, mas o cabeçalho tem abas Dados de remessa/fatura, Condições, Textos, Endereço, Comunicação, e o campo Fornecedor fica ao lado do tipo de documento. No detalhe do item há a aba **Fatura**, com o código de imposto, e a aba **Histórico do pedido**, que aparece só depois da primeira entrada ou fatura e lista cada documento ligado. Para suporte, essa aba é o melhor ponto de partida.

Exemplo: pedido **4500000456**, tipo NB, fornecedor 200150, org. de compras 1000, item 10: PAR-M8, 1.000 UN a R$ 0,48 (sugerido pelo info record), centro 1100, código de imposto I1.

### Etapa 3. Entrada de mercadorias (MIGO, goods receipt)

O caminhão chega e o almoxarifado registra o recebimento com referência ao pedido. A partir daqui o estoque aumenta e a contabilidade é movimentada.

- Transação: `MIGO`, ação "Entrada de mercadorias", referência "Pedido". Tipo de movimento **101**. O estorno é o **102** (ou `MBST` para estornar o documento inteiro).
- Gera dois documentos: o **documento de material** (o quê, quanto, onde) e o **documento contábil** (quanto vale).
- Tabelas: `MATDOC` \[S/4\] ou `MKPF`/`MSEG` (ECC); histórico em `EKBE`.

&#91;Tela descrita\] A `MIGO` tem, na primeira linha, duas listas suspensas (ação e documento de referência), um campo para o número do pedido e o tipo de movimento. Embaixo do cabeçalho fica a lista de itens do pedido; no detalhe de cada item há abas Material, Quantidade, Onde (centro, depósito) e a caixa **Item OK**, que precisa estar marcada para o item ser lançado. Os botões Verificar e Gravar ficam no topo.

Exemplo: documento de material **5000000789**, 1.000 UN de PAR-M8 no depósito 0001. Lançamento contábil gerado:

| Conta | Débito | Crédito | Chave de operação |
| --- | --- | --- | --- |
| 1140001 Estoque de matéria-prima | 480,00 |  | BSX |
| 2119001 Fornecedores a faturar (GR/IR) |  | 480,00 | WRX |

A conta **GR/IR** (WE/RE em alemão, "mercadoria recebida / fatura recebida") é uma conta de passagem. Ela fica com saldo credor até a fatura chegar e zera na MIRO. Saldos antigos na GR/IR são um tema clássico de ticket e de fechamento (`MR11` faz a manutenção).

### Etapa 4. Verificação de fatura (MIRO, invoice verification)

O fornecedor manda a nota fiscal e o fiscal ou contas a pagar registra a fatura contra o pedido. O SAP faz o **three-way match**: compara pedido (preço), entrada (quantidade) e fatura.

- Transação: `MIRO`. Exibir: `MIR4`. Estornar: `MR8M`. Faturas bloqueadas para pagamento: `MRBR` libera.
- Tabelas: `RBKP` (cabeçalho), `RSEG` (itens), `BSEG`/`ACDOCA` para o lançamento.
- Se preço ou quantidade passarem das tolerâncias (configuradas em chaves de tolerância como PP e DQ), a fatura é gravada mas **bloqueada para pagamento**.
- No Brasil, a MIRO também gera a **nota fiscal de entrada** no sistema (visualizada em `J1B3N`, tabelas `J_1BNFDOC`/`J_1BNFLIN`), com o tipo de NF definido na aba Detalhe.

&#91;Tela descrita\] A `MIRO` tem à esquerda o cabeçalho com abas Dados básicos (data da fatura, referência = número da NF, montante, código de imposto), Pagamento, Detalhe e, no Brasil, Nota fiscal. À direita fica o quadro de saldo com um semáforo: vermelho enquanto o montante digitado não bate com os itens, verde quando bate. Embaixo, informa-se o pedido e o SAP traz os itens já recebidos.

Exemplo: documento de fatura **5105600111**, referência NF 12345 série 1, montante R$ 480,00.

| Conta | Débito | Crédito | Chave |
| --- | --- | --- | --- |
| 2119001 GR/IR | 480,00 |  | WRX |
| 2110001 Fornecedores nacionais (Fixa Brasil) |  | 480,00 | (conta de reconciliação do fornecedor) |

Se a fatura viesse a R$ 0,50 por unidade (R$ 500,00), a diferença de R$ 20,00 iria para o estoque (preço médio, se ainda houver saldo) ou para a conta de diferença de preço (PRD). O capítulo 5 explica a regra.

### Etapa 5. Pagamento (FI)

O pagamento já é do módulo FI, mas fecha o ciclo: o programa de pagamento automático (`F110`) escolhe as faturas vencidas e não bloqueadas e gera o pagamento.

| Conta | Débito | Crédito |
| --- | --- | --- |
| 2110001 Fornecedores nacionais | 480,00 |  |
| 1120001 Banco |  | 480,00 |

### Resumo da corrente de documentos

| Etapa | Transação | Documento | Tabela principal | Lançamento contábil? |
| --- | --- | --- | --- | --- |
| Requisição | `ME51N` | 10000123 | `EBAN` | Não |
| Pedido | `ME21N` | 4500000456 | `EKKO`/`EKPO` | Não |
| Entrada | `MIGO` (101) | 5000000789 | `MATDOC` | Sim: estoque × GR/IR |
| Fatura | `MIRO` | 5105600111 | `RBKP`/`RSEG` | Sim: GR/IR × fornecedor |
| Pagamento | `F110` | documento FI | `BKPF`/`ACDOCA` | Sim: fornecedor × banco |

Dica de suporte: em `ME23N`, aba Histórico do pedido, cada linha mostra o tipo de movimento, o documento e o valor. Um clique duplo abre o documento. É o jeito mais rápido de reconstruir o que aconteceu num pedido citado em ticket.

## 5. Estoque, tipos de movimento e avaliação

Todo movimento de estoque no SAP é identificado por um **tipo de movimento** de 3 dígitos, e todo estoque tem um **valor**, calculado por preço padrão (S) ou preço médio móvel (V). Saber esses dois conceitos resolve boa parte das dúvidas "por que o estoque ficou com esse valor?".

### 5.1 Tipos de estoque

Dentro de cada depósito o saldo se divide em:

- **Livre utilização**: pode ser consumido ou vendido.
- **Em controle de qualidade**: recebido, mas aguardando inspeção.
- **Bloqueado**: não pode ser usado (avaria, disputa com fornecedor).
- Estoques especiais, como consignação de fornecedor (indicador K) e material em poder de terceiros para subcontratação (O).

Consultas: `MMBE` (visão geral de um material em todos os centros e depósitos), `MB52` (estoque por depósito, vários materiais), `MB51` (lista de documentos de material), `MB5B` (estoque numa data passada).

### 5.2 Tipos de movimento mais comuns

| Tipo | O que faz | Exemplo | Estorno |
| --- | --- | --- | --- |
| 101 | Entrada de mercadorias por pedido ou ordem de produção | Recebimento dos parafusos | 102 |
| 122 | Devolução ao fornecedor | Parafusos com rosca errada voltam | 123 |
| 201 | Saída para centro de custo | Manutenção retira 50 parafusos | 202 |
| 261 | Saída para ordem de produção | Produção consome parafusos | 262 |
| 301 | Transferência entre centros em uma etapa | SP manda para Recife | 302 |
| 311 | Transferência entre depósitos do mesmo centro | Almoxarifado → Expedição | 312 |
| 321 | Controle de qualidade → livre utilização | Inspeção aprovada | 322 |
| 551 | Sucateamento | Parafusos oxidados | 552 |
| 561 | Carga inicial de estoque | Go-live do SAP | 562 |
| 601 | Saída por entrega de venda (SD) | Venda de peças | 602 |
| 701 / 702 | Diferença de inventário, sobra / falta | Contagem achou 10 a mais / a menos | — |

A regra prática: o estorno de um tipo é o número seguinte. Tipos 9xx e Zxx são criados pelo cliente. A configuração fica na transação `OMJJ`, tabela `T156`.

### 5.3 Controle de preço: padrão (S) e médio móvel (V)

O campo "Controle de preço" na visão Contabilidade 1 decide como o valor unitário do estoque se comporta.

|  | Preço padrão (S) | Preço médio móvel (V) |
| --- | --- | --- |
| Valor unitário | Fixo, só muda por alteração de preço (`MR21`) ou custeio | Recalculado a cada entrada |
| Diferença entre preço do pedido e preço do estoque | Vai para conta de diferença de preço (PRD) | Entra no estoque |
| Uso típico | Produtos fabricados (FERT, HALB) | Materiais comprados (ROH, HAWA) |

**Exemplo com preço médio (V).** Antes da compra, o centro 1100 tem 2.000 UN de PAR-M8 valendo R$ 900,00 (R$ 0,45 cada). Chega a entrada de 1.000 UN a R$ 0,48:

```latex
\text{novo preço médio} = \frac{900{,}00 + 480{,}00}{2.000 + 1.000} = \frac{1.380{,}00}{3.000} = 0{,}46
```

Depois a fatura chega a R$ 0,50 (R$ 500,00). Os R$ 20,00 de diferença vão para o estoque, porque as 1.000 unidades ainda estão lá: novo valor R$ 1.400,00 para 3.000 UN, preço médio R$ 0,4667. Se parte já tivesse sido consumida, a parcela proporcional ao consumido iria para a PRD.

**Exemplo com preço padrão (S).** Se o PAR-M8 tivesse preço padrão R$ 0,45, a mesma entrada geraria:

| Conta | Débito | Crédito | Chave |
| --- | --- | --- | --- |
| Estoque | 450,00 |  | BSX |
| Diferença de preço | 30,00 |  | PRD |
| GR/IR |  | 480,00 | WRX |

### 5.4 Classe de avaliação

A **classe de avaliação** (`BKLAS`, ex.: 3000 = matéria-prima, 7920 = produto acabado no padrão SAP) fica na visão Contabilidade 1 e é a ponte entre o material e a conta contábil de estoque. Materiais diferentes com a mesma classe caem na mesma conta. O capítulo 6 mostra como.

### 5.5 Ledger de materiais \[S/4\]

No S/4HANA o **ledger de materiais** (material ledger) é obrigatório. Ele guarda o valor do estoque em mais de uma moeda (por exemplo BRL e USD) e permite o custo real no fechamento. Transação de consulta: `CKM3`. No ECC ele é opcional, e muitos clientes brasileiros não usam.

### 5.6 Fechamento de período

O MM tem um período aberto por empresa (`MMPV` abre o próximo, `MMRV` consulta). Lançar com data num período fechado gera o erro "Lançamento só é possível nos períodos...", muito comum em tickets da virada do mês. Além do período de MM, o FI tem os próprios períodos (`OB52`).

## 6. Determinação de contas

A determinação de contas é a regra que escolhe, sem ninguém digitar, para qual conta contábil vai cada linha do lançamento de um movimento de MM. Ela é configurada na transação `OBYC` e combina cinco ingredientes.

### 6.1 Os cinco ingredientes

1. **Plano de contas** (`KTOPL`): vem da empresa. Ex.: PCBR, plano de contas Brasil.
2. **Código de agrupamento de avaliação** (valuation grouping code): permite que centros diferentes usem contas diferentes. Muitos clientes não usam e deixam em branco.
3. **Chave de operação** (transaction key, 3 letras): o "tipo de linha" do lançamento. Vem do tipo de movimento.
4. **Modificação de conta** (account modifier, chamada de "modificação geral"): refina a chave. Ex.: dentro de GBB, VBR = consumo e BSA = carga inicial.
5. **Classe de avaliação** (`BKLAS`): vem do mestre de material.

O caminho, em palavras: o tipo de movimento aponta para uma sequência de chaves de operação (o "string de valores", ex.: WE01 para o 101). Para cada chave, o SAP procura na `OBYC` a linha com o plano de contas, o agrupamento, a modificação e a classe de avaliação do material, e acha a conta.

### 6.2 Chaves de operação que mais aparecem

| Chave | Significado | Quando aparece | Exemplo de conta |
| --- | --- | --- | --- |
| BSX | Lançamento no estoque | Toda entrada ou saída de material avaliado | 1140001 Estoque MP |
| WRX | Conta GR/IR | Entrada com pedido (101) e na MIRO | 2119001 Fornecedores a faturar |
| PRD | Diferença de preço | Preço padrão, ou médio sem estoque suficiente | 4190001 Variação de preço |
| GBB | Contrapartida de movimentos de estoque | Saídas para consumo, sucata, inventário, carga inicial | 4110001 Consumo MP |
| KDM | Diferença de câmbio | Fatura em moeda estrangeira com taxa diferente da entrada | 4710001 Variação cambial |
| FR1 | Frete a pagar | Pedido com condição de frete | 2119002 Frete a faturar |
| UMB | Reavaliação | Mudança de preço com `MR21` | 4190002 Reavaliação |
| AUM | Diferença em transferência | Transferência entre centros com preços diferentes | 4190003 |

Modificações de GBB mais comuns: **VBR** (saída para consumo, 201/261), **VAX/VAY** (saída para venda), **INV** (diferença de inventário, 701/702), **VNG** (sucata, 551), **BSA** (carga inicial, 561), **ZOB** (entrada sem pedido).

&#91;Suposição\] Os números de conta são inventados. O plano de contas varia muito entre clientes.

### 6.3 Exemplo: a entrada dos parafusos

Movimento 101 do PAR-M8 (classe 3000) na empresa 1000 (plano PCBR):

| Linha | Chave | Busca na `OBYC` | Conta encontrada |
| --- | --- | --- | --- |
| Débito estoque | BSX | PCBR + BSX + classe 3000 | 1140001 Estoque MP |
| Crédito GR/IR | WRX | PCBR + WRX (não depende da classe) | 2119001 Fornecedores a faturar |

Se a manutenção retirar 50 parafusos para o centro de custo 4100 (movimento 201): BSX credita 1140001 e GBB/VBR + classe 3000 debita 4110001 Consumo MP, com o centro de custo como objeto de CO.

### 6.4 Compras para consumo direto

Quando o item do pedido tem classificação contábil K (centro de custo), o material não passa pelo estoque. A conta de despesa vem do próprio pedido (aba Classificação contábil), muitas vezes sugerida pela chave GBB/VBR da classe de avaliação do grupo de mercadorias. Na entrada, o lançamento é despesa × GR/IR.

### 6.5 Como investigar "foi para a conta errada"

1. Abra o documento contábil gerado e veja a chave de operação de cada linha (campo `KTOSL` em `BSEG`/`ACDOCA`).
2. Confira a classe de avaliação do material na visão Contabilidade 1 (`MM03`).
3. Procure a linha correspondente na `OBYC` (ou simule na `OMWB`, que mostra a conta que seria usada para cada tipo de movimento).
4. Se a conta é de imposto, o caminho é outro: chaves de imposto (VST, ICM, IPI…) configuradas em `OB40`, ligadas ao código de imposto. Veja o capítulo 7.

## 7. Impostos no MM e a reforma tributária (IBS/CBS)

No Brasil, todo item de pedido e de fatura carrega um **código de imposto** (IVA, campo `MWSKZ`), e é ele que liga o MM ao cálculo de ICMS, IPI, PIS e COFINS. A reforma tributária acrescenta CBS e IBS a esse mesmo mecanismo, por isso entender o cálculo atual é o primeiro passo para entender os tickets do projeto.

### 7.1 As peças do cálculo de impostos no SAP Brasil

| Peça | O que é | Onde se vê |
| --- | --- | --- |
| Código de imposto (IVA) | Código de 2 caracteres no item do pedido e da fatura. Diz quais impostos incidem e se são recuperáveis (geram crédito) | `FTXP` cria/exibe; tabela `T007A` |
| Esquema de cálculo de imposto | Lista de condições que calculam base e valor de cada imposto. MM no Brasil usa TAXBRA (baseado em condições); clientes antigos podem usar TAXBRJ (baseado em fórmulas) | Configuração, `OBQ3` |
| Leis fiscais (direitos fiscais) | Códigos que definem a situação tributária (CST) de ICMS, IPI, PIS e COFINS. Vêm do código de imposto ou da utilização do material | Campos na NF, tabelas `J_1BATL1` a `J_1BATL5` |
| Alíquotas | Registros de condição: ICMS por UF de origem e destino, IPI por NCM, PIS/COFINS por grupo | `J1BTAX` |
| CFOP | Código fiscal da operação (ex.: 1101 compra para industrialização dentro do estado) | Determinado por utilização, origem e categoria CFOP do material |
| Chave de imposto → conta | Para onde vai o valor do imposto recuperável | `OB40` |
| Nota fiscal | Documento fiscal gerado pela MIRO ou MIGO | `J1B3N`, tabelas `J_1BNFDOC`, `J_1BNFLIN`, `J_1BNFSTX` (impostos por item) |

### 7.2 Exemplo simplificado com ICMS

Suponha que o preço de R$ 0,48 dos parafusos já inclua ICMS de 18% e que a Alfa tenha direito a crédito. O imposto recuperável sai do valor do estoque e vai para uma conta de imposto a recuperar:

| Conta | Débito | Crédito |
| --- | --- | --- |
| Estoque MP (BSX) | 393,60 |  |
| ICMS a recuperar | 86,40 |  |
| GR/IR (WRX) |  | 480,00 |

Se o código de imposto disser que o ICMS **não** é recuperável (ex.: material de uso e consumo), os R$ 480,00 inteiros vão para o estoque ou para a despesa. Por isso um código de imposto errado no pedido muda o custo do material, não só o imposto.

&#91;Suposição\] O exemplo ignora IPI, PIS e COFINS e a regra de exclusão do ICMS da base de PIS/COFINS. Na vida real os quatro impostos aparecem juntos.

### 7.3 O que a reforma muda

A Emenda Constitucional 132/2023 e a Lei Complementar 214/2025 substituem cinco tributos por um IVA dual:

| Hoje | Passa a ser | Quem cobra |
| --- | --- | --- |
| PIS e COFINS | CBS (Contribuição sobre Bens e Serviços) | União |
| ICMS e ISS | IBS (Imposto sobre Bens e Serviços) | Estados e municípios, via Comitê Gestor |
| IPI (parte) | IS (Imposto Seletivo), sobre produtos prejudiciais à saúde ou ao meio ambiente | União |

Calendário de transição:

| Ano | O que acontece |
| --- | --- |
| 2026 | Fase de teste: CBS 0,9% e IBS 0,1% destacados na nota, compensáveis com PIS/COFINS; grupo IBS/CBS obrigatório na NF-e do regime regular desde 3/8/2026 |
| 2027 | CBS em alíquota cheia; PIS e COFINS extintos; IS começa; IPI zerado, exceto Zona Franca de Manaus; Simples Nacional e MEI passam a ter IBS/CBS (art. 348 da LC 214/2025, regras da NF-e em NT futura) |
| 2027 e 2028 | IBS simbólico: 0,05% estadual e 0,05% municipal |
| 2029 a 2032 | ICMS e ISS caem gradualmente enquanto o IBS sobe |
| 2033 | Sistema novo completo; ICMS e ISS extintos |

### 7.4 Onde isso encosta no SAP MM

- **Esquema TAXBRA**: ganha condições para CBS, IBS e IS. O domínio `J_1BTAXGRP` (grupos de imposto) ganha os novos grupos.
- **Código de imposto**: códigos existentes precisam calcular também CBS/IBS, ou novos códigos são criados. Pedidos abertos com código antigo são um ponto clássico de ticket na virada.
- **Classificação tributária**: CBS e IBS têm CST e código de classificação tributária próprios (no XML da NF-e, o grupo `<IBSCBS>`, com `<gIBSUF>`, `<gIBSMun>` e `<gCBS>`).
- **Crédito na compra**: a reforma adota não cumulatividade ampla, com crédito ligado ao pagamento do imposto na etapa anterior. Isso afeta como a MIRO separa imposto recuperável do custo.
- **Nota fiscal de entrada**: a NF gravada pela MIRO e o XML recebido do fornecedor trazem os novos campos, e o status da SEFAZ (cStat) passou de 4 para 5 dígitos.
- **Notas SAP de referência**: 3561376 (guia principal da reforma) e 3605421 (cStat com 5 dígitos), conforme [este resumo](https://www.reformatributaria.com/wp-content/uploads/2025/08/Reforma-Tributaria-Brasileira-e-SAP-Impactos-Adaptacoes-e-Detalhamento-das-SAP-Notes.pdf).

### 7.5 O papel da Rimini Street

Clientes da Rimini não recebem as notas SAP; a Rimini [entrega a própria solução da reforma em releases](https://www.riministreet.com/br/?p=276735), com cadernos de teste e instruções de instalação. Já foram entregues o CNPJ alfanumérico e a preparação para 2027 em MM, SD e contabilidade; Imposto Seletivo e split payment aguardam a regulamentação. Colocar a solução em produção no cliente é um projeto à parte.

&#91;Suposição\] Não sei os nomes de objetos, condições e códigos que a solução da Rimini usa. Se você puder mandar um print ou ticket (sem dados do cliente), esta seção pode ser ajustada para o que você vê no dia a dia.

### 7.6 NF-e de entrada: do XML ao SAP

- O XML do fornecedor chega à mensageria (GRC NF-e, DRC ou terceiros), que confere assinatura e autorização na SEFAZ e mostra a nota num monitor (no DRC, `EDOC_COCKPIT`).
- O monitor compara o XML com o pedido: `xPed`/`nItemPed`, CNPJ do emitente, NCM, quantidade (`qCom`) e preço (`vUnCom`); na reforma, também o grupo `IBSCBS` (CST e cClassTrib).
- Verde: entrada (MIGO) e fatura (MIRO) a partir do XML. Vermelho: divergência, o comprador corrige o pedido ou a nota é recusada. Amarelo: falta o pedido, alguém atribui.
- Manifestação do destinatário: 210210 Ciência, 210200 Confirmação, 210220 Desconhecimento, 210240 Operação não realizada.
- Interfaces que chegam por EDI viram IDocs: `WE02` mostra controle, segmentos e status (53 ok, 51 erro, 64 esperando, 69 editado) e a `BD87` reprocessa depois de corrigida a causa.

## 8. Cola: transações e tabelas

As listas abaixo cobrem o que mais aparece em tickets de MM. Para ver o conteúdo de qualquer tabela, quem tem acesso usa `SE16N` (ou `SE16H`); para ver os campos, `SE11`.

### Transações

| Área | Transação | Para quê |
| --- | --- | --- |
| Material | `MM01` / `MM02` / `MM03` | Criar / modificar / exibir material |
| Material | `MM60` | Lista de materiais |
| Material | `MM17` | Alteração em massa |
| Parceiro | `BP` \[S/4\] | Business Partner (fornecedor e cliente) |
| Fornecedor | `XK01`–`XK03`, `MK01`–`MK03` (ECC) | Fornecedor central / só compras |
| Info record | `ME11` / `ME12` / `ME13` | Criar / modificar / exibir |
| Lista de fontes | `ME01` / `ME03` | Manter / exibir |
| Requisição | `ME51N` / `ME52N` / `ME53N` | Criar / modificar / exibir |
| Requisição | `ME54N`, `ME55` | Liberar uma / em massa |
| Requisição | `ME5A` | Lista de requisições |
| Pedido | `ME21N` / `ME22N` / `ME23N` | Criar / modificar / exibir |
| Pedido | `ME28`, `ME29N` | Liberar pedidos |
| Pedido | `ME2L` / `ME2M` / `ME2N` | Pedidos por fornecedor / material / número |
| Pedido | `ME80FN` | Relatório geral de compras (muito flexível) |
| Contrato | `ME31K` / `ME33K` | Criar / exibir contrato |
| Estoque | `MIGO` | Entradas, saídas, transferências, estornos |
| Estoque | `MMBE`, `MB52`, `MB5B` | Saldos de estoque |
| Estoque | `MB51` | Lista de documentos de material |
| Inventário | `MI01`, `MI04`, `MI07` | Criar documento, contar, lançar diferença |
| Fatura | `MIRO` / `MIR4` / `MR8M` | Registrar / exibir / estornar fatura |
| Fatura | `MRBR` | Liberar faturas bloqueadas |
| Fatura | `MIR6` | Lista de faturas |
| GR/IR | `MB5S` | Lista de saldos GR/IR por pedido |
| GR/IR | `MR11` | Manutenção de contas GR/IR |
| Avaliação | `MR21`, `CKM3` | Alterar preço, analisar ledger de materiais |
| Período | `MMPV`, `MMRV` | Abrir / consultar período de MM |
| MRP | `MD04`, `MD01N` | Situação de necessidades, rodar MRP |
| Fiscal Brasil | `J1B3N`, `J1BNFE` | Exibir nota fiscal, monitor NF-e |
| Fiscal Brasil | `FTXP`, `J1BTAX` | Código de imposto, alíquotas e regras fiscais |
| Configuração | `SPRO`, `OBYC`, `OMWB`, `OMJJ` | Customizing, determinação de contas, tipos de movimento |
| Documento FI | `FB03` | Exibir lançamento contábil |

### Tabelas

| Assunto | Tabela | Conteúdo | Chave principal |
| --- | --- | --- | --- |
| Material | `MARA` | Dados gerais | `MATNR` |
| Material | `MAKT` | Descrições por idioma | `MATNR`, `SPRAS` |
| Material | `MARC` | Dados por centro (compras, MRP, fiscal) | `MATNR`, `WERKS` |
| Material | `MARD` | Estoque por depósito | `MATNR`, `WERKS`, `LGORT` |
| Material | `MBEW` | Avaliação: preço, classe, valor total | `MATNR`, `BWKEY` |
| Fornecedor | `LFA1` / `LFB1` / `LFM1` | Geral / empresa / compras | `LIFNR` |
| Business Partner | `BUT000` | Dados gerais do BP | `PARTNER` |
| Info record | `EINA` / `EINE` | Geral / por org. de compras | `INFNR` |
| Lista de fontes | `EORD` | Fornecedores permitidos | `MATNR`, `WERKS` |
| Requisição | `EBAN` | Itens da requisição | `BANFN`, `BNFPO` |
| Pedido | `EKKO` / `EKPO` | Cabeçalho / itens | `EBELN`, `EBELP` |
| Pedido | `EKET` | Datas de remessa | `EBELN`, `EBELP`, `ETENR` |
| Pedido | `EKBE` | Histórico (entradas e faturas) | `EBELN`, `EBELP` |
| Pedido | `EKKN` | Classificação contábil | `EBELN`, `EBELP` |
| Condições | `PRCD_ELEMENTS` \[S/4\] / `KONV` (ECC) | Condições do documento | `KNUMV` |
| Condições mestre | `KONP` | Valores dos registros de condição | `KNUMH` |
| Doc. de material | `MATDOC` \[S/4\] / `MKPF` + `MSEG` (ECC) | Movimentos de estoque | `MBLNR`, `MJAHR`, `ZEILE` |
| Fatura | `RBKP` / `RSEG` | Cabeçalho / itens da fatura MM | `BELNR`, `GJAHR` |
| Contábil | `BKPF` / `BSEG` | Cabeçalho / itens FI | `BUKRS`, `BELNR`, `GJAHR` |
| Contábil | `ACDOCA` \[S/4\] | Universal Journal | `RLDNR`, `RBUKRS`, `GJAHR`, `BELNR` |
| Nota fiscal | `J_1BNFDOC` / `J_1BNFLIN` / `J_1BNFSTX` | Cabeçalho / itens / impostos da NF | `DOCNUM` |
| Config | `T001W`, `T001L`, `T024E`, `T156` | Centros, depósitos, org. de compras, tipos de movimento | — |

Como ler os nomes: `E` = Einkauf (compras, em alemão), `M` = material, `T` = tabela de configuração, `J_1B` = localização Brasil. Muitos nomes de campo também vêm do alemão: `WERKS` = Werk (fábrica), `LIFNR` = Lieferant (fornecedor), `BUKRS` = Buchungskreis (empresa), `MWSKZ` = Mehrwertsteuerkennzeichen (código de imposto).

## 9. Ler tickets, glossário e exercícios

O jeito mais rápido de aprender MM sem acesso ao sistema é usar cada ticket como estudo de caso: identificar em que etapa do P2P ele está, quais documentos cita e qual dado mestre ou configuração pode estar por trás.

### 9.1 Roteiro para ler um ticket de MM

1. **Em que etapa?** Requisição, pedido, entrada (MIGO), fatura (MIRO), pagamento ou estoque/fechamento. A transação citada geralmente já responde.
2. **Quais documentos?** Anote os números: pedido (45…), documento de material, fatura, nota fiscal (DOCNUM). Eles reconstroem a corrente do capítulo 4.
3. **Qual a mensagem de erro?** Mensagens do SAP têm classe e número (ex.: M7 021, M8 082). O número ajuda a achar notas e casos parecidos.
4. **Dado mestre ou configuração?** Se o erro acontece só para um material ou fornecedor, suspeite do cadastro. Se acontece para todos de um centro ou empresa, suspeite da configuração.
5. **Valor ou quantidade?** Problema de valor leva a avaliação, determinação de contas e impostos (capítulos 5 a 7). Problema de quantidade leva a estoque e tipos de movimento.
6. **É da reforma?** Se envolve código de imposto, CST, campos IBS/CBS ou XML de NF-e, é o seu projeto. Compare com o caderno de teste da release.

### 9.2 Mensagens de erro que você vai ver

| Mensagem (resumo) | Classe/número | Causa provável |
| --- | --- | --- |
| Estoque disponível insuficiente | M7 021 | Saída maior que o saldo livre |
| Lançamento só possível nos períodos… | M7 053 | Período de MM fechado (`MMPV`) |
| Material não criado no centro | M3 351 / M7 001 | Falta a visão do centro no mestre de material |
| Conta não determinada para a chave de operação… | M8 147 | Falta linha na `OBYC` |
| Saldo não é zero (MIRO) | M8 534 \[Suposição\] | Montante digitado diferente da soma dos itens |

&#91;Suposição\] Os números de mensagem são os que lembro do padrão SAP; confira no primeiro ticket em que aparecerem.

### 9.3 Glossário

| Termo | Inglês | Significado |
| --- | --- | --- |
| Centro | Plant | Fábrica, CD ou filial; nível principal do MM |
| Depósito | Storage location | Área dentro do centro |
| Requisição de compra (RC) | Purchase requisition (PR) | Pedido interno de compra |
| Pedido de compra | Purchase order (PO) | Documento enviado ao fornecedor |
| Entrada de mercadorias | Goods receipt (GR) | Recebimento físico, `MIGO` 101 |
| Verificação de fatura | Invoice verification / logistics invoice verification (LIV) | Registro da fatura, `MIRO` |
| Conta GR/IR | GR/IR clearing account | Conta de passagem entre entrada e fatura |
| Registro de informações | Purchasing info record (PIR) | Preço e dados material × fornecedor |
| Classe de avaliação | Valuation class | Liga material à conta de estoque |
| Chave de operação | Transaction key / transaction event key | BSX, WRX, PRD… |
| Tipo de movimento | Movement type | 101, 201, 261… |
| Código de imposto | Tax code | IVA no pedido e na fatura |
| Customizing / SPRO | Configuration / IMG | Configuração do sistema |
| Transporte / request | Transport request | Pacote que leva mudanças de DEV para QAS e PRD |
| Nota SAP | SAP Note | Correção ou instrução oficial da SAP |

### 9.4 Exercícios

Responda sem consultar; as respostas estão no fim.

1. A Alfa recebeu os parafusos, mas a fatura ainda não chegou. Qual conta está com saldo credor de R$ 480,00?
2. Um usuário diz que não consegue criar pedido do PAR-M8 para o centro 1200, mas para o 1100 funciona. Qual a primeira hipótese?
3. Qual tipo de movimento estorna uma entrada por pedido?
4. O material tem preço padrão R$ 1,00 e o pedido foi a R$ 1,10. Na entrada de 100 UN, quanto vai para a conta de diferença de preço e com qual chave?
5. Em qual transação e aba você veria todas as entradas e faturas de um pedido?
6. Um parafuso comprado para manutenção com classificação contábil K passa pelo estoque?
7. Em 2027, quais dois tributos de compras deixam de existir e qual os substitui?
8. O lançamento de consumo de um material caiu na conta errada. Quais três dados você confere para achar a linha da `OBYC`?

**Respostas.** 1: GR/IR (WRX). 2: falta a visão do centro 1200 no material, ou o centro não está atribuído à org. de compras. 3: 102. 4: R$ 10,00, chave PRD. 5: `ME23N`, aba Histórico do pedido. 6: não, vai direto para despesa no centro de custo. 7: PIS e COFINS, substituídos pela CBS. 8: chave de operação (GBB), modificação (VBR) e classe de avaliação do material, além do plano de contas.

## 10. Compras avançadas: contratos, fontes e liberação

O capítulo 4 seguiu uma compra simples: requisição, pedido, entrada, fatura. Na vida real boa parte das compras se apoia em acordos de longo prazo, o sistema escolhe o fornecedor sozinho e documentos acima de certo valor esperam aprovação. É aqui que nascem muitos chamados do tipo "por que o sistema escolheu esse fornecedor?" e "por que o pedido não sai?".

### 10.1 Contratos e programas de remessa

Os dois são **acordos de longo prazo** (outline agreements) com o fornecedor. Nenhum deles, sozinho, gera entrada ou fatura.

- **Contrato** (`ME31K` cria, `ME33K` exibe): fixa preço e condições por um período. Pode ser de **quantidade** (tipo MK, ex.: 100.000 parafusos no ano) ou de **valor** (tipo WK, ex.: R$ 50.000 em ferragens). Cada compra contra o contrato é um **pedido de liberação** (release order): um pedido normal (`ME21N`) com o número do contrato no item. O contrato acompanha quanto já foi consumido.
- **Programa de remessa** (`ME31L` cria, `ME38` mantém as divisões, `ME33L` exibe): além de preço, traz as **divisões de remessa** (datas e quantidades). Não há pedido no meio: o fornecedor entrega contra as divisões e a entrada é feita com referência ao programa. É comum em fornecimento contínuo para produção.
- Tabelas: os dois ficam em `EKKO`/`EKPO`, como o pedido (categoria do documento K para contrato, L para programa). As divisões do programa ficam em `EKET`.

Exemplo do simulador: contrato **4600000010** de PAR-M8 a R$ 0,43 e programa **5500000010**.

### 10.2 Determinação da fonte de suprimento

"Fonte" é de onde vem o material: um fornecedor com info record, um contrato, um programa de remessa ou outro centro. Quando a requisição é criada (manual ou pelo MRP), o sistema tenta achar a fonte nesta ordem:

1. **Regra de cotas** (quota arrangement, `MEQ1`): divide o volume entre fornecedores por percentuais.
2. **Lista de fontes** (`ME01`): quais fornecedores podem fornecer o material num centro e num período. Uma linha pode ser **fixa** (preferida) ou **bloqueada** (proibida). Se o centro exige lista de fontes, só se compra de quem está nela.
3. **Contratos** e **info records** válidos.

Se o sistema acha uma única fonte, ela vai para a requisição como **fornecedor fixo**. Com fornecedor fixo e liberação feita, a `ME59N` converte a requisição em pedido sem ninguém digitar. Sem fonte única, a requisição fica para o comprador atribuir na `ME57`.

Tabelas: lista de fontes em `EORD`, regra de cotas em `EQUK`/`EQUP`, info record em `EINA`/`EINE`.

### 10.3 Estratégia de liberação

A liberação é a aprovação dentro do SAP. Documento bloqueado não segue: requisição bloqueada não vira pedido; pedido bloqueado não é impresso nem enviado e não aceita entrada.

- **Requisição**: libera-se na `ME54N` (uma) ou na `ME55` (várias). Pode ser por item ou geral.
- **Pedido**: `ME29N` (um) ou `ME28` (vários). Sempre o documento inteiro.
- **Como o sistema escolhe a estratégia**: por **classificação**. Cada campo que decide (valor total, tipo de documento, grupo de compradores, centro) é uma **característica**; as características ficam numa **classe** (tipo 032); cada **estratégia** tem valores para essas características (ex.: valor acima de 50.000) e uma lista de **códigos de liberação** em ordem, com **pré-requisitos** (o segundo aprovador só libera depois do primeiro).
- Transações de configuração: `CT04` (características), `CL02` (classes), SPRO (grupos, códigos, estratégias) e `CL24N` (valores de cada estratégia).
- Tabelas: status de liberação no cabeçalho do pedido (`EKKO-FRGKE`, `EKKO-FRGZU`) e da requisição (`EBAN-FRGKZ`, `EBAN-FRGZU`); estratégias em `T16FS`.

&#91;Suposição\] No S/4HANA existe também o **workflow flexível** para aprovação de compras, configurado à parte e mais usado com Fiori. Clientes que vieram do ECC costumam manter a liberação clássica.

O que olhar num chamado de liberação: o documento caiu na estratégia esperada? (aba Estratégia de liberação no documento.) Quem tem o código? (autorização do usuário, objeto `M_EINK_FRG`.) O valor mudou depois da liberação? (alteração de valor pode reiniciar a liberação.)

## 11. Planejamento de necessidades (MRP)

O MRP olha estoque, entradas previstas (pedidos, requisições) e saídas previstas (reservas, necessidades) de cada material e, se faltar, cria **propostas de suprimento**. Para materiais comprados, a proposta é uma requisição de compra (ou uma ordem planejada, que depois vira requisição).

### 11.1 Os parâmetros que ficam no material

Nas visões MRP 1 a 4 do mestre de material (`MM02`/`MM03`):

- **Tipo de MRP**: o procedimento. **PD** = MRP com base nas necessidades; **VB** = ponto de reabastecimento manual; **V1** = ponto de reabastecimento com necessidades externas; **ND** = sem planejamento.
- **Ponto de reabastecimento** (para VB/V1): quando o estoque disponível fica abaixo dele, o MRP pede.
- **Estoque de segurança**: reserva que o MRP tenta manter.
- **Tamanho de lote**: quanto pedir. **EX** = exatamente a falta; **FX** = sempre uma quantidade fixa; **HB** = completar até o estoque máximo; **WB**/**MB** = juntar a necessidade da semana ou do mês. Depois do lote entram mínimo, máximo e arredondamento.
- **Grupo MRP**: junta parâmetros de controle. Um deles é o **indicador de criação**: gerar requisição de compra ou ordem planejada.

### 11.2 Rodar e ler o MRP

- `MD01N` \[S/4\] (MRP Live) ou `MD01` (ECC): planejamento do centro inteiro, normalmente em job noturno (`SM37`).
- `MD03`: um material só. Bom para reproduzir um chamado.
- `MD04`: **lista de necessidades/estoque**, a foto atual: estoque, pedidos, requisições, reservas e o saldo no tempo. É a primeira tela em qualquer chamado de MRP.
- `MD05`: lista MRP, a foto da última execução (com mensagens de exceção).
- `MD14`: converte ordem planejada em requisição.

### 11.3 Configuração

Tipos de MRP (`OMDQ`), procedimentos de tamanho de lote (`OMI4`), grupos MRP (`OPPZ`/`OPPR`) e a ativação do planejamento no centro (`OMDU`). Uma mudança aqui afeta todos os materiais que usam o tipo, o lote ou o grupo.

### 11.4 Chamados típicos de MRP

| Sintoma | Onde olhar |
| --- | --- |
| "O MRP não gerou nada" | `MD04` (o disponível ficou mesmo abaixo do ponto?), tipo de MRP ND, job que não rodou (`SM37`), planejamento inativo no centro |
| "Gerou quantidade errada" | Tamanho de lote, mínimo/máximo, arredondamento e estoque de segurança na visão MRP |
| "Gerou ordem planejada e compras não vê" | Indicador de criação do grupo MRP; converter na `MD14` |
| "Requisição do MRP foi para o fornecedor errado" | Fonte: lista de fontes, regra de cotas, contrato (capítulo 10.2) |

## 12. Ferramentas do suporte: tabelas, logs, autorizações, debug e transportes

O suporte trabalha mais com evidência do que com opinião. Estas transações respondem às perguntas de quase todo chamado: o que está gravado, o que deu erro, quem não tem acesso e o que mudou.

### 12.1 Ver o dado gravado

- `SE16N`: lê uma tabela com filtros. É a ferramenta número 1: confirma se o dado do chamado existe e como está (ex.: `EKPO` do pedido, `MARD` do estoque por depósito, `EORD` da lista de fontes). Em produção, só leitura.
- `SE11`: o dicionário de dados. Mostra os campos de uma tabela e os elementos de dados. Use para descobrir em que tabela um campo mora.
- **F1 > Informação técnica** em qualquer campo de tela mostra tabela e campo. **Sistema > Status** mostra transação, programa e número da tela.

### 12.2 Erros e logs

- **Mensagem na barra de status**: anote sempre a **classe e o número** (ex.: M7 021). Clicando na mensagem aparece o texto longo. A `SE91` mostra a mensagem e onde ela é usada.
- `ST22`: **dumps**, erros de programa (o sistema "caiu" naquela tela). Mostra tipo de erro, programa, linha e "o que aconteceu". Anexe ao chamado.
- `SM21`: log do sistema (erros técnicos do servidor no horário).
- `SLG1`: log de aplicação. Muitas rotinas, como a NF-e, gravam aqui o passo a passo e os erros.
- `SM13`: atualizações que falharam depois da gravação. Sintoma clássico: "o número saiu, mas o documento não existe".
- `SM37`: jobs. Para tudo que roda em lote (MRP noturno, ERS, pagamento).

### 12.3 Autorização

Quando aparece "Sem autorização", peça ao usuário para rodar a `SU53` logo depois do erro. Ela mostra o **objeto de autorização** que faltou e os campos (ex.: `M_MSEG_BWA` com o tipo de movimento, `M_MSEG_WWA` com o centro). O suporte MM não concede acesso: encaminha ao time de segurança com o print da SU53.

### 12.4 Debug

O debug (`/h` no campo de comando antes da ação) para o programa linha a linha e mostra variáveis e tabelas internas. Em suporte serve para entender **por que** uma regra decidiu algo (ex.: por que o imposto veio zerado). Em produção, normalmente só com autorização especial e **sem alterar valores**. \[Suposição\] Na Rimini o debug em produção segue o processo do cliente; confirme com o L4 antes de usar.

### 12.5 Customizing, transportes e notas

- Configuração é feita no ambiente de desenvolvimento (DEV), gravada numa **request** e levada para QAS e PRD por **transporte**. `SE09`/`SE10` mostram as requests; `STMS` mostra as filas de importação. "Funciona em QAS e não em PRD" quase sempre é request não importada ou importada fora de ordem.
- `SCC4` define se um mandante aceita mudança direta (produção não aceita).
- `SCU3` mostra o **log de alterações** de tabelas de customizing: quem mudou o quê e quando.
- `SNOTE` aplica **notas SAP** (correções oficiais). \[Suposição\] Como a Rimini substitui o suporte da SAP, parte das correções vem como entrega própria (programa, tabela ou configuração), com documentação e request.

### 12.6 Quem mudou o dado mestre ou o documento

- Documentos de compras: **Ambiente > Modificações** no pedido mostra cada alteração com usuário e data.
- Material: `MM04`; fornecedor: `XK04` (ECC) ou o log da BP.
- Por baixo, tudo fica em `CDHDR` (cabeçalho da modificação) e `CDPOS` (campo antigo e novo), que se lêem na `SE16N`.

### 12.7 Período do FI e saída do pedido

- **Dois períodos.** `MMRV`/`MMPV` controlam o período do MM; `OB52` controla o do FI, por tipo de conta (`+` todos, `K` fornecedores, `M` materiais, `S` Razão). A MIRO precisa de K e S abertos; a MIGO, de M e S. Erro do FI: "Período de lançamento 011 2026 não está aberto" (F5 201). Quem abre é a contabilidade; o normal é lançar no período aberto mantendo a data do documento.
- **Pedido que não chega ao fornecedor.** Siga as três portas: registro de condição `NEU` para o fornecedor (`MN04`/`MN05`; customizing na `NACE`, esquema `RMBEF1`), mensagem processada (`ME9F`, tabela `NAST`) e e-mail enviado (`SOST`). E-mail amarelo na SOST = parado na fila; a causa costuma ser o nó SMTP ou o job de envio na `SCOT` (time Basis).
- **Correção em vários pedidos.** Levante com a `ME80FN` e corrija com a `MEMASSPO` (código de imposto, data de remessa, grupo de compradores), lendo o log: item já faturado não aceita troca de código de imposto.

## 13. Casos clássicos de chamado

Uma parte grande da fila de MM é sempre a mesma meia dúzia de casos. Reconhecer o padrão encurta o diagnóstico de horas para minutos. Todos estes estão na Fila de chamados do simulador.

**"O sistema mostra zero, mas o material está na prateleira"**

- Onde olhar: `MMBE` (tipo de estoque).
- Causa mais comum: entrada foi para controle de qualidade ou bloqueado.
- Solução: com o ok da qualidade, transferir para livre (`MIGO` 321 ou 343).

**"A MIGO diz déficit, mas eu vi o estoque"**

- Onde olhar: `MMBE` por depósito e lote.
- Causa mais comum: estoque em outro depósito, lote vencido ou estoque especial.
- Solução: retirar do depósito certo ou transferir (311).

**"O fornecedor não aparece no pedido"**

- Onde olhar: mensagem do `ME21N`, BP/`XK03`.
- Causa mais comum: fornecedor sem dados de compras na org. de compras, ou bloqueado para compras.
- Solução: ampliar o fornecedor (BP papel FLVN01 ou `MK01`) ou tirar o bloqueio, com o dono do cadastro.

**"O item sumiu da MIGO"**

- Onde olhar: `ME23N`: histórico e aba Remessa.
- Causa mais comum: remessa final marcada, item já todo entregue ou pedido não liberado.
- Solução: desmarcar a remessa final (`ME22N`) se ainda vai chegar mercadoria; liberar o pedido.

**"A requisição não vira pedido"**

- Onde olhar: `ME53N`: liberação e fonte.
- Causa mais comum: requisição bloqueada pela estratégia ou sem fornecedor fixo.
- Solução: liberar (`ME54N`) ou atribuir fonte (`ME57`).

**"Lançaram a entrada com a quantidade errada"**

- Onde olhar: `MB51`, histórico do pedido.
- Causa mais comum: erro de digitação.
- Solução: estornar o documento (`MIGO` A03, 102) e lançar de novo; nunca "ajustar" com saída ou inventário.

**"A fatura bloqueou"**

- Onde olhar: `MIRO`/`MRBR`.
- Causa mais comum: preço ou quantidade fora da tolerância.
- Solução: confirmar com o comprador e liberar na `MRBR` (ou corrigir pedido/fatura).

**"A MIGO dá erro de conta"**

- Onde olhar: mensagem (chave e classe), `OBYC`.
- Causa mais comum: falta a linha da determinação de contas.
- Solução: criar a entrada na `OBYC` em DEV e transportar.

**"Não consigo lançar com data do mês passado"**

- Onde olhar: `MMRV`.
- Causa mais comum: período do MM fechado.
- Solução: abrir o período anterior (`MMPV`/`MMRV`) se a contabilidade autorizar.

**"MMBE e MB52 não batem"**

- Onde olhar: as duas, lado a lado.
- Causa mais comum: A MMBE mostra EM bloqueado, trânsito e estoque especial.
- Solução: explicar: as duas estão certas.

**"Imposto veio zerado na nota"**

- Onde olhar: `J1B3N`, `SLG1`, `J1BTAX`.
- Causa mais comum: falta regra fiscal para a combinação.
- Solução: configuração fiscal com aprovação do fiscal.

**"Sem autorização"**

- Onde olhar: `SU53`.
- Causa mais comum: falta objeto de autorização.
- Solução: encaminhar à segurança com o print.

&#91;Suposição\] A ordem de frequência varia por cliente. Em projeto de reforma tributária, chamados de imposto e de NF-e sobem bastante.

### Fontes

- [Reforma Tributária Brasileira e SAP: impactos, adaptações e notas](https://www.reformatributaria.com/wp-content/uploads/2025/08/Reforma-Tributaria-Brasileira-e-SAP-Impactos-Adaptacoes-e-Detalhamento-das-SAP-Notes.pdf) (reformatributaria.com, ago/2025)
- [Rimini Street: Reforma Tributária para clientes SAP](https://www.riministreet.com/br/?p=276735)
- Os capítulos 1 a 6, 8 e 10 a 13 descrevem o SAP padrão, conferido com o conteúdo do curso e do SAP Learning quando possível; os pontos que variam por cliente estão marcados com \[Suposição\].
