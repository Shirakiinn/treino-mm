# Curso de SAP SD — roteiro de aulas

Dec 20, 2026 · @Arthur

Este é o curso de SAP SD (Sales and Distribution): 30 aulas em 9 módulos, do pedido do cliente até a nota fiscal de saída e o contas a receber. A ementa segue a trilha oficial da SAP para a certificação C\_TS462 (Sales in SAP S/4HANA) e fecha com o que o suporte pede: localização Brasil, IBS/CBS e investigação de chamados.

O SD é o espelho do MM: no MM a empresa compra (requisição, pedido, entrada, fatura do fornecedor); no SD ela vende (cotação, ordem, remessa, fatura ao cliente). Quem fez o MM já conhece metade do caminho: a técnica de condições, a saída de mercadorias, a determinação de contas e a nota fiscal funcionam do mesmo jeito, só que do outro lado.

## Mapa do curso

| Módulo | Aulas | Transações principais | Apostila |
| --- | --- | --- | --- |
| 1. O SD e a estrutura de vendas | S1 A prova C\_TS462 · S2 Estrutura de vendas · S3 O ciclo O2C inteiro | VA05, VA03, VOV8, VA01, VL01N, VF01 | Cap. 1, 2 |
| 2. Dados mestres | S4 Cliente (BP) · S5 Material para vendas · S6 Registros de condição | BP, XD03, SE16N, VK11, VK13 | Cap. 3 |
| 3. Vendas | S7 Cotação · S8 A ordem por dentro · S9 Tipos de ordem e categorias de item · S10 Bloqueios e incompletude · S11 Disponibilidade | VA21, VA01, VA02, VA03, VOV8, V.02 | Cap. 4 |
| 4. Determinação de preço | S12 Técnica de condições · S13 Preço na ordem · S14 Descontos, frete e impostos | VK11, VK12, VK13, VA02 | Cap. 5 |
| 5. Remessa e crédito | S15 Remessa · S16 Saída de mercadorias · S17 Estorno da remessa · S18 Gestão de crédito | VL01N, VL02N, VL09, MB51, UKM\_BP, VKM1 | Cap. 6, 7 |
| 6. Faturamento | S19 Fatura · S20 Índice de faturamento · S21 Fatura na contabilidade · S22 Estorno, crédito e débito · S23 Devolução | VF01, VF03, VF04, VFX3, VKOA, FBL5N, VF11 | Cap. 8, 9 |
| 7. Processos especiais | S24 Consignação · S25 Venda direta | VA01 (KB/KE), VL01N, ME21N, VF01 | Cap. 10 |
| 8. Brasil e reforma | S26 Nota fiscal de saída · S27 IBS e CBS na venda | J1BNFE, J1B3N, J1BTAX | Cap. 11 |
| 9. Suporte em SD | S28 Tabelas do SD · S29 Roteiro de chamado · S30 A fila de chamados | SE16N, VA05, VA03, VFX3 | Cap. 12 |

## Módulo 1. O SD e a estrutura de vendas

O que é o SD, como a SAP cobra o módulo na prova e onde a venda acontece dentro da empresa.

### Aula S1. A prova C\_TS462 e o mapa do SD

**Chamado INC0060101 · Prioridade 4 · Seu líder:** "Você vai começar a acompanhar os chamados de vendas. Antes, me diga: quais documentos existem numa venda e em que ordem eles nascem?"

**Objetivo:** saber o que a prova C\_TS462 cobra e enxergar a cadeia de documentos de uma venda no fluxo de documentos.

**Entenda:**

- **A prova.** A C\_TS462 (SAP Certified Associate, Sales in SAP S/4HANA) é uma avaliação prática no sistema (System Based Assessment): 3 horas, nota de corte 82%, em inglês. Os pesos: vendas 31-40%, faturamento 21-30%, preço 21-30%, remessa 11-20% e parceiro de negócios até 10%. A trilha de preparação "Implementing Sales in SAP S/4HANA Cloud Private Edition" tem sistema de prática.
- **O ciclo O2C (order to cash).** Cotação (opcional) → ordem do cliente → remessa → picking → saída de mercadorias → fatura → documento contábil → recebimento. Cada passo é um documento com número próprio, e cada um nasce **com referência** ao anterior.
- **Fluxo de documentos.** Todo documento de vendas tem o botão Fluxo de documentos (F5), que mostra a cadeia inteira com o status de cada passo. É a primeira coisa que o suporte abre num chamado de SD. Por trás, a tabela é a VBFA.
- **Faixas de número.** No simulador: cotações 2000..., ordens 1000..., devoluções 6000..., remessas 8000..., faturas 9000.... O documento contábil da fatura tem o mesmo número da fatura.

Fonte: a página da certificação no [SAP Learning](https://learning.sap.com) (busque C\_TS462) e a trilha [Implementing Sales in SAP S/4HANA Cloud Private Edition](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition).

**Leia:** Apostila de SD, cap. 1.

**Pratique:**

1. `VA05`: execute sem filtro e veja as ordens da área de vendas 1000/10/00.
2. Clique na ordem 10000110 (abre na `VA03`) e use o Fluxo de documentos.
3. No fluxo, abra a remessa 80000500 e depois a fatura 90000700. Na fatura, use Contabilidade e Nota fiscal.

**Confira:** quais são os quatro documentos da venda 10000110? Qual tabela guarda a ligação entre eles?

**Resolução do chamado:** Ordem 10000110 → remessa 80000500 (com documento de material de saída 601) → fatura 90000700 → documento contábil 90000700 e NF-e. A ligação fica no fluxo de documentos (VBFA). O chamado fecha quando você abre o fluxo de uma ordem.

**Quiz:**

1. Qual é a ordem certa do ciclo O2C?
    - [ ] Ordem, fatura, remessa, saída de mercadorias
    - [x] Ordem, remessa, saída de mercadorias, fatura
    - [ ] Remessa, ordem, fatura, saída de mercadorias

    Por quê: No padrão, a fatura de mercadoria é feita com base na remessa, depois que a saída de mercadorias baixou o estoque.

2. Onde o suporte começa a investigar um chamado de vendas?
    - [x] No fluxo de documentos da ordem
    - [ ] Na SE38
    - [ ] Na MIGO

    Por quê: O fluxo mostra até onde o processo chegou e qual documento está com status em aberto.

3. A prova C\_TS462 é:
    - [ ] Teórica, de múltipla escolha, com 80 questões
    - [x] Prática no sistema, 3 horas, nota de corte 82%
    - [ ] Oral, com um consultor da SAP

    Por quê: Desde 2025 a SAP troca as provas de múltipla escolha por avaliações práticas (System Based Assessment).

### Aula S2. Estrutura organizacional de vendas

**Chamado INC0060102 · Prioridade 4 · Comercial:** "O cliente novo de revenda não consegue ser usado na ordem: diz que não está criado para a área de vendas. Que área é essa?"

**Objetivo:** reconhecer organização de vendas, canal de distribuição, setor de atividade, área de vendas e local de expedição, e como eles se ligam à empresa e ao centro.

**Entenda:**

- **Organização de vendas** (VKORG): a unidade que vende e responde pela venda (preço, garantia, devolução). Pertence a uma só empresa (BUKRS). No simulador: 1000.
- **Canal de distribuição** (VTWEG): como o produto chega ao cliente: venda direta, revenda, e-commerce. No simulador: 10 venda direta e 20 revenda.
- **Setor de atividade** (SPART): linha de produto. Muitas empresas usam só o 00 (setor comum).
- **Área de vendas** = org. vendas + canal + setor. Cliente, preço e tipos de ordem são definidos por área de vendas. Cliente sem dados na área (tabela KNVV) não entra na ordem.
- **Local de expedição** (VSTEL): de onde a mercadoria sai. É determinado pelo centro fornecedor, pela condição de expedição e pelo grupo de carregamento. Cada remessa tem um só local de expedição.
- **Ligações.** Org. vendas → empresa (a contabilidade da venda), org. vendas + canal → centros permitidos, centro → locais de expedição. Isso é configurado uma vez no customizing (Estrutura empresarial > Atribuição > Vendas e distribuição).

Fonte: [Organizational Units in Sales](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 2.

**Pratique:**

1. `VA01`: veja os campos da tela inicial (tipo de ordem, org. vendas, canal, setor). Troque o canal para 20 e tente criar uma ordem para o cliente 300100: leia a mensagem de erro e o texto longo.
2. `VOV8`: abra o tipo OR e veja o que o tipo de ordem controla.
3. `SE16N`, tabela `KNVV`: veja em quais áreas de vendas cada cliente está criado.

**Confira:** quantas áreas de vendas existem com 1 org. vendas, 2 canais e 1 setor? O que falta para o cliente vender no canal 20?

**Resolução do chamado:** O cliente só existe na área 1000/10/00. Para vender em revenda (canal 20) o cadastro precisa ampliar o cliente para a área 1000/20/00 (no S/4HANA: BP, papel FLCU01, botão Áreas de vendas; no ECC: VD01/XD01). O chamado fecha quando você consulta a KNVV.

**Quiz:**

1. Área de vendas é a combinação de:
    - [ ] Empresa, centro e depósito
    - [x] Organização de vendas, canal de distribuição e setor de atividade
    - [ ] Local de expedição e rota

    Por quê: Os dados de vendas do cliente (KNVV) e muitos customizings são por área de vendas.

2. Uma organização de vendas pode pertencer a quantas empresas?
    - [x] Uma
    - [ ] Duas
    - [ ] Quantas quiser

    Por quê: A receita da venda precisa ir para uma contabilidade só; uma empresa pode ter várias org. vendas.

3. Quem determina o local de expedição do item?
    - [ ] O vendedor, sempre à mão
    - [x] O centro fornecedor, a condição de expedição e o grupo de carregamento
    - [ ] A organização de vendas

    Por quê: É a determinação de local de expedição (customizing de expedição); na ordem ele vem sugerido no item.

### Aula S3. O ciclo O2C de ponta a ponta

**Chamado INC0060103 · Prioridade 3 · Comercial:** "O Comercial Beta pediu 10 estantes EST-5P (pedido PC-777). Preciso da nota emitida hoje. Pode fazer o processo todo?"

**Objetivo:** criar ordem, remessa com saída de mercadorias e fatura, e ver o documento contábil e a NF-e que a fatura gera.

**Entenda:**

- **Ordem (VA01).** Cliente (emissor da ordem), pedido do cliente (BSTKD), material e quantidade. O SAP determina categoria de item, preço, centro, local de expedição e confirma a quantidade disponível.
- **Remessa (VL01N).** Criada com referência à ordem, para o local de expedição. Leva o depósito e a quantidade de picking (o que foi separado).
- **Saída de mercadorias.** Movimento 601: baixa o estoque e lança o custo (débito em custo das vendas, crédito em estoque). É o mesmo documento de material do MM (MIGO/MB51).
- **Fatura (VF01).** Com referência à remessa. Gera o documento contábil (débito no cliente, crédito em receita e impostos) e, no Brasil, a nota fiscal de saída.

Fonte: [Sales Order Processing](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 1. Para fazer o ciclo inteiro no simulador: Apostila de SD, cap. 14.

**Pratique:**

1. `VA01`: tipo OR, área 1000/10/00, Enter. Emissor 300100, pedido do cliente PC-777, item EST-5P, quantidade 10. Enter: veja preço, CFOP e total. Grave (Ctrl+S).
2. `VL01N`: local de expedição 1100, ordem que você criou, Enter. Confira o depósito 0003, informe a quantidade de picking igual à da remessa e use Registrar saída de mercadorias.
3. `VF01`: informe a remessa e grave. Na `VF03`, abra Contabilidade (a `FB03` mostra cliente, receita e impostos) e Nota fiscal (a `J1B3N`).

**Confira:** que movimento a saída de mercadorias usa? Que contas a fatura movimenta?

**Resolução do chamado:** Ordem gravada, remessa com saída 601, fatura com documento contábil e NF-e autorizada. O chamado fecha quando existe uma fatura nova criada por você a partir de uma remessa com saída lançada.

**Quiz:**

1. A fatura de mercadorias é criada com referência a:
    - [ ] Ordem, sempre
    - [x] Remessa, depois da saída de mercadorias
    - [ ] Pedido do cliente

    Por quê: Itens de mercadoria (TAN) são relevantes para faturamento com base na remessa.

2. O movimento da saída de mercadorias para remessa é:
    - [ ] 101
    - [ ] 261
    - [x] 601

    Por quê: 601 baixa o estoque contra o custo das vendas; o estorno é 602.

3. O que a fatura gera, além do documento de faturamento?
    - [ ] Um pedido de compra
    - [x] Documento contábil e, no Brasil, nota fiscal de saída
    - [ ] Uma nova remessa

    Por quê: A fatura é a ponte do SD com o FI e com o fiscal.

## Módulo 2. Dados mestres

Cliente, material e preço: o que o SD lê antes de qualquer documento.

### Aula S4. Cliente: parceiro de negócios e funções de parceiro

**Chamado INC0060104 · Prioridade 3 · Cadastro:** "No S/4HANA a XD03 não abre mais. Onde vejo as condições de pagamento e o grupo de classificação contábil do cliente 300120?"

**Objetivo:** ver o cliente como parceiro de negócios (BP), achar os dados gerais, da empresa e de vendas, e entender as funções de parceiro.

**Entenda:**

- **BP.** No S/4HANA o cliente é um parceiro de negócios com papéis: FLCU00 (cliente na contabilidade: conta de reconciliação, condições de pagamento da empresa) e FLCU01 (cliente em vendas: dados por área de vendas). XD01/XD02/XD03 e VD01/VD02/VD03 foram substituídas pela BP. A integração cliente-BP (CVI) mantém as tabelas antigas: KNA1 (geral), KNB1 (empresa), KNVV (área de vendas).
- **Dados de vendas (KNVV).** Grupo de clientes, esquema de cálculo do cliente, condição de expedição, centro fornecedor, Incoterms, condições de pagamento e **grupo de classificação contábil (KTGRD)**, que decide a conta de receita na VKOA.
- **Funções de parceiro.** Emissor da ordem (AG/SP), recebedor da mercadoria (WE/SH), recebedor da fatura (RE/BP) e pagador (RG/PY). Num cliente simples, os quatro são o mesmo número. Em redes de lojas, o emissor é a matriz e o recebedor é cada loja.

Fonte: [Business Partner in Sales](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 3.

**Pratique:**

1. `BP`: abra o parceiro 300120. Veja os papéis, a aba de vendas (grupo de class. contábil 03) e a empresa.
2. Digite `/nXD03`: no S/4HANA o simulador manda para a BP, como o sistema real. Mude para ECC em Mais > Sistema e veja a `XD03` com as três visões.
3. `SE16N`: tabela `KNA1` e depois `KNVV`.

**Confira:** qual papel guarda os dados de vendas? Em que tabela fica o grupo de classificação contábil do cliente?

**Resolução do chamado:** No S/4HANA, BP 300120, papel FLCU01, área de vendas 1000/10/00: condições de pagamento Z028 e grupo de class. contábil 03 (coligadas). Na tabela, KNVV-KTGRD. O chamado fecha quando você abre um cliente na BP.

**Quiz:**

1. No S/4HANA, como se cria um cliente?
    - [ ] XD01
    - [x] BP, com os papéis FLCU00 e FLCU01
    - [ ] VD01

    Por quê: As transações XD/VD foram substituídas pela BP; as tabelas KNA1, KNB1 e KNVV continuam.

2. Qual função de parceiro recebe a mercadoria?
    - [ ] Emissor da ordem
    - [x] Recebedor da mercadoria
    - [ ] Pagador

    Por quê: O recebedor (WE/SH) define o endereço da remessa; o pagador (RG/PY) é quem paga a fatura.

3. Onde fica o grupo de classificação contábil do cliente?
    - [ ] KNA1
    - [ ] KNB1
    - [x] KNVV

    Por quê: É um dado de vendas, por área de vendas, e entra na determinação de contas de receita.

### Aula S5. Material para vendas

**Chamado INC0060105 · Prioridade 3 · Comercial:** "O material BAL-200 entra na ordem como venda direta e o fornecedor entrega no cliente. Por que ele não vai para a remessa como as estantes?"

**Objetivo:** reconhecer as visões de vendas do material e os campos que mudam o comportamento da ordem.

**Entenda:**

- **Visões Vendas: org. vendas 1 e 2** (tabela MVKE, por org. vendas e canal): unidade de venda, quantidade mínima, **grupo de categoria de item** (MTPOS), **grupo de classificação contábil do material** (KTGRM), grupo de preço e centro fornecedor.
- **Grupo de categoria de item.** NORM (normal), BANS (venda direta pelo fornecedor), LEIS (serviço) e outros. Junto com o tipo de ordem, define a categoria de item: OR + NORM = TAN; OR + BANS = TAS.
- **Vendas: dados gerais/centro.** Grupo de disponibilidade (ATP), grupo de transporte, grupo de carregamento (local de expedição) e, no Brasil, NCM, origem e utilização do material.
- **Sem visão de vendas, não há ordem.** O erro é "material não está criado na org. de vendas". Quem resolve é o cadastro, ampliando o material na MM01.

Fonte: [Material Master in Sales](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 3.

**Pratique:**

1. `SE16N`, tabela `MVKE`: compare EST-5P, CAR-150 e BAL-200 (grupo de categoria de item e grupo de class. contábil).
2. `MM03` EST-5P: veja tipo de material (FERT) e NCM na visão fiscal.
3. `VA01`: crie uma ordem com BAL-200 e veja a categoria de item TAS no item.

**Confira:** que combinação gera a categoria TAS? Por que a receita de BAL-200 vai para outra conta?

**Resolução do chamado:** BAL-200 tem grupo de categoria de item BANS: na ordem OR o item vira TAS (venda direta), que não gera remessa e cria uma requisição de compra para o fornecedor entregar no cliente. Ele também tem grupo de class. contábil 02 (revenda), que manda a receita para outra conta na VKOA. O chamado fecha quando você consulta a MVKE.

**Quiz:**

1. Onde fica o grupo de categoria de item do material?
    - [x] Visão Vendas: org. vendas 2 (MVKE)
    - [ ] Visão Compras
    - [ ] Visão Contabilidade 1

    Por quê: É por org. vendas e canal, junto com o grupo de class. contábil do material.

2. Ordem OR com material de grupo BANS gera item:
    - [ ] TAN
    - [x] TAS
    - [ ] REN

    Por quê: A determinação de categoria de item usa tipo de ordem + grupo de categoria de item.

3. Ao criar a ordem, aparece "material não está criado na org. de vendas". Quem resolve?
    - [ ] O vendedor, mudando o canal
    - [x] O cadastro, ampliando o material para as visões de vendas
    - [ ] O fiscal, no J1BTAX

    Por quê: Faltam os dados da MVKE para aquela org. vendas/canal.

### Aula S6. Registros de condição

**Chamado INC0060106 · Prioridade 2 · Comercial:** "A tabela de preços de dezembro tem o EST-5P a 389 reais, mas para o Comercial Beta combinamos 375. Onde está isso no SAP?"

**Objetivo:** consultar e criar registros de condição de preço e desconto, com validade, nas tabelas de condição certas.

**Entenda:**

- **Registro de condição** = um preço ou desconto gravado para uma chave (ex.: material; cliente + material) com validade (desde/até). Transações: `VK11` criar, `VK12` modificar, `VK13` exibir.
- **Tabela de condição** = a combinação de campos da chave. No simulador: A304 (org. vendas/canal/material), A305 (org. vendas/canal/cliente/material), A004 (material, para desconto), A307 (cliente, para desconto).
- **Validade.** Preço novo não apaga o antigo: cria-se um registro com nova data de início, e o SAP fecha o anterior no dia anterior. Ordem antiga mantém o preço da data de determinação do preço.
- **Escala.** Um registro pode ter escala por quantidade (de 1, de 100...). No sistema real, também por valor ou peso.

Fonte: [Condition Records](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 3.

**Pratique:**

1. `VK13`: tipo PR00, material EST-5P. Veja o registro geral (A304) e o específico do cliente 300100 (A305).
2. `VK13`: tipo PR00, material CAR-150. Repare na validade.
3. `VK11`: crie um desconto K007 para o cliente 300110 de -1,5% a partir de hoje.

**Confira:** se existem preço por cliente/material e preço só por material, qual o SAP usa? O que acontece com o registro do CAR-150 numa ordem de hoje?

**Resolução do chamado:** O preço do Beta está no registro PR00 da tabela A305 (cliente 300100 + EST-5P = 375,00). Como a sequência de acesso lê primeiro a tabela mais específica, a ordem do Beta pega 375 e as dos outros clientes pegam 389 (A304). O chamado fecha quando você cria um registro de condição.

**Quiz:**

1. Qual transação cria um registro de condição de preço?
    - [x] VK11
    - [ ] V/06
    - [ ] VOK0

    Por quê: V/06 cria o tipo de condição (customizing); VK11 cria o registro (dado mestre).

2. Há preço por cliente/material (A305) e por material (A304). Qual entra na ordem?
    - [x] O mais específico, se a sequência de acesso lê A305 antes
    - [ ] Sempre o mais barato
    - [ ] A média dos dois

    Por quê: A sequência de acesso para na primeira tabela que encontra registro válido.

3. Como se muda um preço a partir de janeiro sem perder o de dezembro?
    - [ ] Modificando o montante do registro atual
    - [x] Criando um registro com início em janeiro
    - [ ] Apagando o registro de dezembro

    Por quê: O SAP corta a validade do antigo e guarda os dois, com histórico.

## Módulo 3. Vendas

Cotação e ordem: a parte com mais peso na prova (31-40%).

### Aula S7. Cotação e ordem com referência

**Chamado INC0060107 · Prioridade 3 · Comercial:** "A Indústria Ômega aprovou a cotação de 2 balanças. Preciso transformar em pedido sem digitar tudo de novo."

**Objetivo:** criar cotação, criar ordem com referência a ela e entender a cópia entre documentos.

**Entenda:**

- **Documentos de pré-venda.** Consulta (IN) e cotação (AG) não movem estoque nem geram fatura. A cotação tem validade (válido até) e pode ser recusada item a item (motivo de recusa).
- **Criar com referência.** A ordem copia cliente, itens, quantidades e preço da cotação. A cotação fica "processada totalmente" (status) e aparece no fluxo.
- **Controle de cópia.** O que pode ser copiado de qual tipo para qual tipo é customizing: `VTAA` (vendas → vendas), `VTLA` (vendas → remessa), `VTFL` (remessa → fatura), `VTFA` (vendas → fatura). Ali ficam também as rotinas de cópia e o tipo de cálculo de preço da cópia.
- **Cotação vencida** não é copiada (o SAP avisa e bloqueia, conforme o customizing).

Fonte: [Pre-Sales Documents](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 4.

**Pratique:**

1. `VA21`: cotação para 300130 com 2 BAL-200. Grave e anote o número.
2. `VA23`: veja a cotação 20000101 (validade até 15.01.2027).
3. `VA01`: Criar com referência, informe a cotação, preencha o pedido do cliente e grave. Abra o Fluxo de documentos.

**Confira:** que transação de customizing define se uma cotação AG pode virar ordem OR? O que acontece com o status da cotação?

**Resolução do chamado:** Ordem criada com referência à cotação, com itens e preço copiados (VTAA AG → OR). A cotação aparece no fluxo como processada. O chamado fecha quando você cria uma ordem com referência a cotação.

**Quiz:**

1. Cotação gera movimento de estoque?
    - [ ] Sim, reserva o estoque
    - [x] Não, é documento de pré-venda
    - [ ] Só se tiver validade

    Por quê: Só a remessa com saída de mercadorias move estoque.

2. Onde se configura a cópia de cotação para ordem?
    - [x] VTAA
    - [ ] VTFL
    - [ ] VOV8

    Por quê: VTAA é o controle de cópia de documento de vendas para documento de vendas.

3. A cotação venceu. O que a ordem com referência faz?
    - [ ] Copia normalmente
    - [x] Avisa ou bloqueia a cópia, conforme o customizing
    - [ ] Cria uma nova cotação

    Por quê: A validade (VBAK-BNDDT) é verificada na cópia.

### Aula S8. A ordem por dentro: cabeçalho, item e divisão

**Chamado INC0060108 · Prioridade 3 · Comercial:** "O cliente pediu para mudar a data de entrega da ordem 10000110 e eu não acho onde. Tem um monte de abas."

**Objetivo:** navegar na ordem entre cabeçalho, item e linhas de divisão, e saber o que fica em cada nível.

**Entenda:**

- **Cabeçalho (VBAK/VBKD).** Cliente, área de vendas, pedido do cliente, condições de pagamento, Incoterms, bloqueios de remessa e faturamento, data de determinação de preço.
- **Item (VBAP).** Material, quantidade, categoria de item, centro, local de expedição, motivo de recusa, condições do item.
- **Linha de divisão (VBEP).** Datas e quantidades confirmadas. Um item pode ter várias divisões (10 hoje, 5 semana que vem). A categoria da divisão (CP com MRP, CN sem) decide se gera necessidade e se é relevante para remessa.
- **Modificar (VA02).** Muda-se o que ainda não foi processado: item já fornecido não muda quantidade abaixo do fornecido; ordem faturada só aceita mudanças que não afetem a fatura.
- **Status.** Global, de remessa, de faturamento, de crédito. No S/4HANA os status estão na própria VBAK/VBAP (as tabelas VBUK e VBUP foram eliminadas).

Fonte: [Sales Order Structure](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 4.

**Pratique:**

1. `VA03` 10000110: passe pelas abas do cabeçalho (Vendas, Expedição, Faturamento, Status) e do item (Condições, Divisões, Fiscal).
2. `VA02` 10000118: veja o aviso amarelo. Preencha o pedido do cliente e grave.
3. `SE16N`: tabelas `VBAK`, `VBAP` e `VBEP` da ordem 10000110.

**Confira:** em que nível fica a data de entrega confirmada? Por que a VBUK não existe no S/4HANA?

**Resolução do chamado:** A data desejada está no cabeçalho (aba Vendas) e a confirmada está na linha de divisão do item. Com a remessa já criada, a data muda só para o que falta entregar. O chamado fecha quando você modifica uma ordem na VA02.

**Quiz:**

1. Quantidade e data confirmadas ficam em:
    - [ ] VBAK
    - [ ] VBAP
    - [x] VBEP (linhas de divisão)

    Por quê: Cada linha de divisão é uma data com quantidade confirmada.

2. No S/4HANA, onde ficam os status do documento de vendas?
    - [ ] VBUK e VBUP
    - [x] Na própria VBAK e VBAP
    - [ ] Na VBFA

    Por quê: A simplificação do S/4HANA levou os campos de status para as tabelas de cabeçalho e item.

3. O pedido do cliente (número que o cliente informa) fica em:
    - [x] Cabeçalho, dados comerciais (VBKD-BSTKD)
    - [ ] Item, divisão
    - [ ] No parceiro

    Por quê: É dado comercial do cabeçalho, e vai para a NF-e (xPed).

### Aula S9. Tipos de ordem e categorias de item

**Chamado INC0060109 · Prioridade 4 · Seu líder:** "O cliente quer saber por que a ordem de devolução não deixa criar sem fatura e a ordem normal deixa. Explica para ele?"

**Objetivo:** entender o que o tipo de documento de vendas e a categoria de item controlam e como a categoria é determinada.

**Entenda:**

- **Tipo de documento de vendas (VOV8, tabela TVAK).** Categoria (C ordem, B cotação, H devolução, K/L solicitação de crédito/débito), faixa de número, esquema de incompletude, se exige referência, bloqueio de faturamento padrão, tipo de remessa e tipo de fatura padrão, verificação de crédito.
- **Categoria de item (VOV7, tabela TVAP).** Relevância para remessa, relevância para faturamento (A = remessa, C = ordem, F = pedido de compra), se determina preço, se tem linhas de divisão.
- **Determinação da categoria de item (VOV4).** Tipo de ordem + grupo de categoria de item do material + uso + categoria do item superior. Exemplos: OR+NORM = TAN; OR+BANS = TAS; RE+NORM = REN; KB+NORM = KBN.
- **Categoria de divisão (VOV6).** Tipo de movimento (601, 651, 631...) e se gera requisição de compra (TAS: CS).

Fonte: [Sales Document Types and Item Categories](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 4.

**Pratique:**

1. `VOV8`: compare OR, RE e G2 (referência obrigatória, bloqueio padrão, tipo de fatura).
2. `SE16N`: tabela `TVAP`. Veja a relevância de faturamento de TAN, TAS e G2N.
3. `VA01`: tente criar uma RE sem referência e leia a mensagem.

**Confira:** que categoria de item uma devolução de EST-5P recebe? Qual a relevância de faturamento do TAS?

**Resolução do chamado:** A devolução (RE) tem referência obrigatória no tipo de documento porque precisa da fatura de origem: preço, cliente e, no Brasil, a nota referenciada (refNFe). A ordem OR não exige. O chamado fecha quando você abre a VOV8.

**Quiz:**

1. Onde se define se um tipo de ordem exige referência?
    - [x] VOV8 (tipo de documento de vendas)
    - [ ] VOV7
    - [ ] VKOA

    Por quê: Referência obrigatória é campo do tipo de documento (TVAK).

2. A categoria de item é determinada por:
    - [ ] Cliente e preço
    - [x] Tipo de ordem e grupo de categoria de item do material
    - [ ] Centro e depósito

    Por quê: É a determinação da VOV4.

3. Relevância de faturamento "A" significa:
    - [x] Fatura com base na remessa
    - [ ] Fatura com base na ordem
    - [ ] Não fatura

    Por quê: A = remessa; B/C = ordem; F = pedido de compra (venda direta).

### Aula S10. Bloqueios, recusa e incompletude

**Chamado INC0060110 · Prioridade 3 · Expedição:** "Tem ordem gravada que não aparece na lista de remessas. O comercial jura que está tudo certo."

**Objetivo:** achar ordens incompletas e bloqueadas, ler o log de incompletude e saber quem resolve cada caso.

**Entenda:**

- **Incompletude.** O esquema de incompletude (por tipo de ordem e de item) lista campos obrigatórios e o que cada falta bloqueia: remessa, faturamento ou tudo. A ordem pode ser gravada incompleta (aviso amarelo), mas o passo bloqueado não anda. Lista: `V.02`. Na ordem: log de incompletude.
- **Bloqueio de remessa** (VBAK-LIFSK): segura a remessa (pagamento antecipado, pedido do cliente).
- **Bloqueio de faturamento** (VBAK-FAKSK): segura a fatura. Solicitação de nota de crédito nasce com 08 para aprovação.
- **Motivo de recusa** (VBAP-ABGRU): fecha o item sem fornecer. Não se apaga item fornecido; recusa-se o resto.
- **Bloqueio de crédito**: veja a aula S18.

Fonte: [Incompletion Log](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 4.

**Pratique:**

1. `V.02`: execute e ache a ordem 10000118. O que falta e o que bloqueia?
2. `VA02` 10000118: abra o log de incompletude, preencha o pedido do cliente na aba Vendas e grave.
3. `VL01N` para a 10000118: agora a remessa sai.

**Confira:** por que a ordem gravou se estava incompleta? Qual a diferença entre motivo de recusa e bloqueio?

**Resolução do chamado:** A 10000118 foi gravada sem o pedido do cliente, que no esquema de incompletude do tipo OR bloqueia remessa e fatura. Completando o campo na VA02 ela vai para a expedição. O chamado fecha quando uma ordem sai da lista de incompletos e você lê o log de incompletude.

**Quiz:**

1. Que transação lista os documentos de vendas incompletos?
    - [ ] VA05
    - [x] V.02
    - [ ] VKM1

    Por quê: V.02 é a lista de incompletos; VKM1 é a de bloqueados por crédito.

2. Um item não será mais entregue. O que se faz?
    - [ ] Apaga-se o item, mesmo se já houve remessa parcial
    - [x] Informa-se um motivo de recusa
    - [ ] Põe-se bloqueio de faturamento

    Por quê: O motivo de recusa fecha o item e mantém o histórico.

3. A solicitação de nota de crédito G2 nasce com bloqueio de faturamento. Por quê?
    - [x] Para alguém aprovar o crédito antes da fatura
    - [ ] Porque está incompleta
    - [ ] Por falta de estoque

    Por quê: É controle interno: crédito ao cliente é dinheiro saindo.

### Aula S11. Disponibilidade e linhas de divisão

**Chamado INC0060111 · Prioridade 3 · Comercial:** "Lancei 20 carrinhos CAR-150 e a ordem confirmou só 8. O cliente quer saber quando chega o resto."

**Objetivo:** entender a verificação de disponibilidade (ATP) e como ela gera as linhas de divisão.

**Entenda:**

- **ATP (available to promise).** Estoque livre + entradas previstas − saídas já prometidas (ordens e remessas abertas). O grupo de disponibilidade do material (visão MRP 3 / Vendas) e a regra de verificação definem o que entra na conta.
- **Resultado.** O que há hoje é confirmado na data desejada; o resto vai para outra linha de divisão na data em que haverá estoque (com lead time ou reposição), ou fica sem confirmação.
- **Entrega completa x parcial.** O acordo de entrega (no cliente ou na ordem) diz se pode entregar parcial. Com entrega completa, a ordem espera tudo.
- **No S/4HANA** a verificação avançada (aATP) acrescenta alocação de produto e reconfirmação em massa (BOP). No simulador, a verificação é a simples: estoque livre no centro menos ordens abertas.

Fonte: [Availability Check](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 4.

**Pratique:**

1. `MMBE` CAR-150: veja o estoque livre no centro 1100.
2. `VA01`: ordem para 300100 com 20 CAR-150. Leia o aviso de confirmação parcial e a aba Divisões do item.
3. `VA05`: ache a ordem e veja a quantidade.

**Confira:** de onde vem o número confirmado? O que a empresa pode fazer para confirmar o resto?

**Resolução do chamado:** O ATP só encontrou 8 livres no centro 1100; o restante ficou sem confirmação até haver estoque (produção ou compra). O comercial pode avisar o cliente, entregar parcial ou pedir reposição ao planejamento (MD04). O chamado fecha quando você cria uma ordem e consulta o estoque.

**Quiz:**

1. A verificação de disponibilidade considera:
    - [ ] Só o estoque livre
    - [x] Estoque, entradas previstas e saídas já prometidas, conforme a regra de verificação
    - [ ] O limite de crédito

    Por quê: É a conta ATP; o escopo vem da regra de verificação e do grupo de disponibilidade.

2. A quantidade confirmada fica em:
    - [ ] Cabeçalho
    - [x] Linha de divisão
    - [ ] Remessa

    Por quê: Cada divisão tem data e quantidade confirmada.

3. O que é aATP?
    - [x] A verificação avançada do S/4HANA, com alocação e reconfirmação em massa
    - [ ] Um tipo de fatura
    - [ ] Um tipo de condição

    Por quê: Advanced ATP é a evolução da verificação de disponibilidade no S/4HANA.

## Módulo 4. Determinação de preço

A técnica de condições: o mesmo motor do pedido de compra do MM, agora no lado da venda.

### Aula S12. Técnica de condições

**Chamado INC0060112 · Prioridade 3 · Seu líder:** "Você já viu a determinação de preço no pedido de compra do MM. Me explica em que o SD é igual e em que é diferente."

**Objetivo:** ligar procedimento de cálculo, tipo de condição, sequência de acesso e tabela de condição, e ler a análise de preço.

**Entenda:**

- **Ponte com o MM.** É a mesma técnica da aula 8B do MM (esquema de cálculo do pedido de compra, RM0000). No SD o procedimento padrão é o RVAA01; no Brasil, há procedimentos com os impostos (no simulador, RVABRA).
- **Procedimento de cálculo** (`V/08`): a lista ordenada de condições (preço, descontos, frete, subtotais, impostos), com passo, contador, de/até para base de cálculo, obrigatória, estatística, fórmula e **chave de conta** (ERL receita, ERS dedução, ERF frete).
- **Determinação do procedimento** (`OVKK`): área de vendas + esquema do documento (no tipo de ordem) + esquema do cliente (na KNVV).
- **Tipo de condição** (`V/06`): PR00 preço, K004 desconto material, K007 desconto cliente, KF00 frete, VPRS custo (estatística). Diz se é valor ou %, acréscimo ou dedução, e qual sequência de acesso usa.
- **Sequência de acesso** (`V/07`): as tabelas que o SAP lê, da mais específica para a mais geral, parando na primeira com registro válido.
- **Análise de preço.** Na condição do item, o botão Análise mostra cada acesso tentado e o resultado ("registro encontrado", "nenhum registro"). É a ferramenta número um em chamado de preço.

Fonte: [Pricing Fundamentals](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 5.

**Pratique:**

1. `VA03` 10000110: aba Condições do item. Identifique PR00, os descontos, os impostos e o total.
2. Use a Análise de preço do item e veja qual tabela forneceu o PR00.
3. `VK13` PR00 EST-5P: compare com o que a ordem mostrou.
4. Para comparar com o MM: `ME23N` 4500000456, aba Condições do item.

**Confira:** se a ordem não acha registro na A305, o que o SAP faz? Qual é a chave de conta de PR00?

**Resolução do chamado:** É o mesmo motor: procedimento, tipos de condição, sequência de acesso e tabelas. As diferenças: no SD o procedimento é determinado por área de vendas + esquema do documento + esquema do cliente (no MM, pelo grupo de esquemas do fornecedor), e as condições levam chave de conta para a VKOA (no MM, a conta vem da OBYC). O chamado fecha quando você consulta as condições de uma ordem e um registro na VK13.

**Quiz:**

1. A sequência de acesso:
    - [x] Lê as tabelas de condição em ordem e para na primeira com registro válido
    - [ ] Soma todos os preços encontrados
    - [ ] Escolhe o menor preço

    Por quê: Por isso as tabelas mais específicas vêm primeiro.

2. Onde a condição recebe a chave de conta que vai para a VKOA?
    - [ ] No registro de condição
    - [x] No procedimento de cálculo
    - [ ] No cliente

    Por quê: Cada passo do procedimento tem chave de conta (ERL, ERS, ERF...).

3. A determinação do procedimento de cálculo usa:
    - [x] Área de vendas, esquema do documento e esquema do cliente
    - [ ] Material e centro
    - [ ] Empresa e conta

    Por quê: É a OVKK.

### Aula S13. Preço na ordem: novo cálculo e preço manual

**Chamado INC0060113 · Prioridade 2 · Faturamento:** "A ordem 10000112 dos carrinhos ficou sem preço e a fatura não sai. O comercial diz que cadastrou o preço novo."

**Objetivo:** resolver item sem preço: criar o registro certo, refazer o cálculo na ordem e faturar.

**Entenda:**

- **Sem preço = incompleto.** Se a PR00 é obrigatória no procedimento e não há registro válido, o item fica incompleto para faturamento: a remessa pode até sair, a fatura não.
- **Data de determinação do preço.** A ordem busca o registro válido na data de preço (em geral, a data de criação). Registro novo com início depois dessa data não entra sozinho.
- **Novo cálculo.** Na VA02, Novo cálculo (tipos de cálculo: B tudo de novo; C mantém manuais; G reavalia impostos). Na fatura, o tipo de cálculo da cópia (VTFL) decide se o preço vem da ordem ou é recalculado.
- **Preço manual.** Se a condição permite entrada manual, o vendedor digita. É o jeito rápido, mas o certo é corrigir o cadastro para não repetir o erro.

Fonte: [Pricing in Sales Documents](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 5.

**Pratique:**

1. `VA03` 10000112: item sem PR00. Abra a análise de preço.
2. `VK13` PR00 CAR-150: o registro venceu em 30.11.2026.
3. `VK11` PR00, tabela A304 (material), CAR-150, 540,00 a partir de 01.12.2026.
4. `VA02` 10000112: Novo cálculo, grave. `VF01` para a remessa 80000502. Esse é o chamado INC0042010 da fila do simulador.

**Confira:** por que só criar o registro não bastou? Quando é melhor o preço manual?

**Resolução do chamado:** O preço do CAR-150 tinha validade até 30.11 e a ordem foi criada em dezembro: sem PR00, o item ficou incompleto para faturamento. Com o registro novo na VK11 e o Novo cálculo na VA02, o item ganhou preço e a remessa 80000502 foi faturada. O chamado fecha quando a remessa 80000502 tem fatura.

**Quiz:**

1. Um registro de preço criado depois da ordem entra nela sozinho?
    - [ ] Sim, sempre
    - [x] Não; é preciso novo cálculo (ou a cópia para a fatura recalcular)
    - [ ] Só no dia seguinte

    Por quê: O preço gravado na ordem é o da data de preço; mudanças no cadastro não reprocessam documentos.

2. O tipo de novo cálculo "B" faz:
    - [x] Tudo de novo, inclusive condições manuais
    - [ ] Só impostos
    - [ ] Nada

    Por quê: B = cálculo completo; C mantém os componentes manuais.

3. Item sem preço obrigatório bloqueia:
    - [ ] A gravação da ordem
    - [x] A fatura (incompleto para faturamento)
    - [ ] A cotação

    Por quê: A ordem grava com aviso; o esquema de incompletude bloqueia o faturamento.

### Aula S14. Descontos, frete e impostos nas condições

**Chamado INC0060114 · Prioridade 3 · Comercial:** "A Indústria Ômega tem 3% de desconto de cliente e em dezembro há 2% no EST-5P. O desconto é somado ou um em cima do outro?"

**Objetivo:** ler a cascata de condições do item: preço, descontos, frete, valor líquido, impostos e total.

**Entenda:**

- **Descontos.** K004 (material) e K007 (cliente) são percentuais negativos com base no preço bruto (passo "de"), ou no subtotal anterior, conforme o procedimento. Por isso o procedimento é que responde "soma ou cascata".
- **Frete (KF00).** Acréscimo, em geral manual ou por peso, com chave de conta ERF.
- **Exclusão e condições de grupo.** Grupos de exclusão (só o melhor desconto vale) e condições de grupo (escala pela soma dos itens do documento) existem para regras comerciais mais finas.
- **Impostos no Brasil.** ICMS, IPI, PIS, COFINS e agora CBS/IBS entram no procedimento como condições calculadas pela localização (a lógica fica no J1BTAX e na função de cálculo de impostos). O valor da NF-e sai daqui.
- **VPRS.** Custo do material (preço médio/padrão), estatístico: serve para margem, não entra no total.

Fonte: [Condition Types](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning, e a apostila (impostos Brasil).

**Leia:** Apostila de SD, cap. 5.

**Pratique:**

1. `VA01`: ordem para 300130 com 10 EST-5P. Na aba Condições do item, veja PR00, K004 (-2%), K007 (-3%), valor líquido, IPI e ICMS.
2. Informe um frete KF00 manual e tecle Enter: veja o total mudar.
3. `VK13` K007 300130 e K004 EST-5P.

**Confira:** os descontos foram calculados sobre o preço bruto ou em cascata? A VPRS entra no valor da NF?

**Resolução do chamado:** No procedimento do simulador os dois descontos incidem sobre o preço bruto (de PR00), então se somam: 5%. Em outro procedimento poderiam ser em cascata. O chamado fecha quando você cria um registro de condição de desconto.

**Quiz:**

1. Qual condição é estatística e mostra o custo?
    - [ ] PR00
    - [ ] K007
    - [x] VPRS

    Por quê: VPRS traz o custo do material para cálculo de margem; não soma no total.

2. Quem define se dois descontos se somam ou são em cascata?
    - [ ] O cliente
    - [x] O procedimento de cálculo (passo "de" de cada condição)
    - [ ] A VKOA

    Por quê: A base de cada condição vem do procedimento.

3. A chave de conta do frete cobrado do cliente costuma ser:
    - [ ] ERL
    - [x] ERF
    - [ ] ERS

    Por quê: ERF = receita de frete; ERL = receita; ERS = deduções (descontos).

## Módulo 5. Remessa e crédito

Da ordem para o caminhão: remessa, picking, saída de mercadorias e o limite de crédito do cliente.

### Aula S15. Remessa de saída e picking

**Chamado INC0060115 · Prioridade 3 · Expedição:** "A remessa da ordem do Comercial Beta foi criada, mas a saída de mercadorias dá erro de quantidade."

**Objetivo:** criar a remessa, ajustar depósito e picking e entender o que bloqueia a saída.

**Entenda:**

- **Criar remessa (VL01N).** Com referência à ordem, por local de expedição e data de seleção. Itens com data de remessa até a data de seleção e quantidade confirmada entram.
- **Tipo de remessa.** LF (saída normal), LR (devolução), LO (sem referência). Vem do tipo de ordem.
- **Picking.** Separação no depósito. A quantidade de picking tem de ser igual à de remessa antes da saída (status de picking completo). Com WM/EWM, o picking é por ordem de transferência ou tarefa de depósito.
- **Depósito.** Determinado pela regra de picking (local de expedição + centro + condição de armazenagem); pode ser informado à mão.
- **Coletivo.** `VL10A` cria várias remessas em massa (lista de itens a fornecer).

Fonte: [Outbound Delivery](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 6.

**Pratique:**

1. `VA01`: ordem para 300100 com 5 EST-5P (ou use a do chamado da aula S3).
2. `VL01N`: crie a remessa. Tente Registrar saída sem picking e leia o erro.
3. Informe o picking e grave a remessa (Ctrl+S) sem lançar a saída. Abra na `VL02N` e confira.

**Confira:** o que acontece se o depósito não tiver estoque? Onde ver de qual ordem veio cada item da remessa?

**Resolução do chamado:** A saída exige picking completo: a quantidade separada tem de ser igual à da remessa. Informada a quantidade (ou reduzida a remessa), a saída é lançada. O chamado fecha quando você cria uma remessa.

**Quiz:**

1. A remessa é criada com referência a:
    - [x] Ordem
    - [ ] Fatura
    - [ ] Pedido de compra

    Por quê: É o controle de cópia VTLA (vendas → remessa).

2. Antes da saída de mercadorias, a quantidade de picking deve ser:
    - [ ] Zero
    - [x] Igual à quantidade de remessa
    - [ ] Maior que a da ordem

    Por quê: Status de picking completo é pré-requisito da saída.

3. Qual transação cria remessas em massa?
    - [ ] VL01N
    - [x] VL10A
    - [ ] VF04

    Por quê: VL10A (e variantes) processa a lista de itens a fornecer.

### Aula S16. Saída de mercadorias: estoque e contabilidade

**Chamado INC0060116 · Prioridade 3 · Controladoria:** "Saíram 10 estantes ontem. Quanto foi o custo lançado e em que conta? O estoque do MM já baixou?"

**Objetivo:** lançar a saída de mercadorias e ver o documento de material e o contábil gerados, ligando SD com MM e FI.

**Entenda:**

- **Movimento 601.** Baixa o estoque de utilização livre do depósito da remessa. Ponte com o MM: é o mesmo documento de material que você vê na `MB51` e na `MIGO` (exibir).
- **Contabilidade.** Débito em custo das mercadorias vendidas (OBYC, transação GBB, modificação VAX) e crédito em estoque (BSX), pelo preço médio ou padrão do material. A receita só vem na fatura.
- **Status.** Remessa com saída lançada fica com status de movimento de mercadorias "C" e entra no índice de faturamento.
- **Estorno.** `VL09` (movimento 602), e só se a remessa ainda não foi faturada.

Fonte: [Goods Issue](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 6.

**Pratique:**

1. `VL02N`: abra a remessa da aula anterior e use Registrar saída de mercadorias.
2. `MB51` EST-5P: veja o movimento 601 com a remessa.
3. `VL03N` da remessa: Fluxo de documentos, clique no movimento de mercadorias. Na `MIGO` (exibir), use Doc.FI e veja as contas de custo e estoque.
4. `MMBE` EST-5P: estoque baixou.

**Confira:** a saída lança receita? Que chave da OBYC dá a conta de custo?

**Resolução do chamado:** A saída 601 baixou 10 unidades no depósito 0003 e lançou débito em custo das vendas e crédito em estoque de produtos acabados, pelo preço do material. A receita será lançada pela fatura. O chamado fecha quando você lança uma saída de mercadorias.

**Quiz:**

1. A saída de mercadorias de uma venda lança:
    - [x] Custo das vendas contra estoque
    - [ ] Receita contra cliente
    - [ ] Fornecedor contra estoque

    Por quê: Receita e cliente são da fatura.

2. Qual transação mostra o documento de material 601?
    - [ ] VF03
    - [x] MB51 / MIGO (exibir)
    - [ ] VKOA

    Por quê: É um documento de material comum do MM.

3. Uma remessa faturada pode ter a saída estornada direto?
    - [ ] Sim, na VL09
    - [x] Não; primeiro estorna-se a fatura (VF11)
    - [ ] Só no fim do mês

    Por quê: A ordem é a inversa da criação: fatura, depois saída.

### Aula S17. Estorno da saída e erros de remessa

**Chamado INC0060117 · Prioridade 2 · Expedição:** "Lançamos a saída da remessa errada. O caminhão não saiu. Dá para desfazer?"

**Objetivo:** estornar a saída de mercadorias na VL09 e reconhecer os erros mais comuns na remessa.

**Entenda:**

- **VL09.** Estorna a saída (602), volta o estoque e o custo. A remessa volta a "saída não lançada" e pode ser modificada ou apagada.
- **Se já faturou.** Estorna a fatura (`VF11`) primeiro; a remessa volta ao índice de faturamento; então VL09.
- **Erros comuns.** Déficit de estoque no depósito (M7 021: o estoque está em outro depósito, ou bloqueado/em controle de qualidade); período de MM fechado (MMPV/OB52 no MM); ordem bloqueada para remessa; item incompleto; ordem bloqueada por crédito.

Fonte: [Reversing Goods Issue](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 6.

**Pratique:**

1. `VL09`: veja a lista de remessas com saída lançada. Estorne a sua remessa da aula anterior.
2. `MB51`: veja o 602.
3. Tente estornar a 80000500 (já faturada) e leia a mensagem.

**Confira:** em que ordem se desfaz uma venda faturada? Que movimento o estorno da saída usa?

**Resolução do chamado:** Sem fatura, a VL09 estorna a saída (602): o estoque volta e a remessa pode ser corrigida. Se já tivesse fatura, primeiro a VF11. O chamado fecha quando você estorna uma saída.

**Quiz:**

1. Estorno da saída de mercadorias para remessa:
    - [ ] MIGO com 102
    - [x] VL09 com 602
    - [ ] VF11

    Por quê: VL09 é o estorno de movimentos da remessa.

2. A saída dá "déficit de estoque de utilização livre". Causa provável:
    - [x] O estoque está em outro depósito ou em outro tipo de estoque
    - [ ] O preço está errado
    - [ ] Falta a VKOA

    Por quê: M7 021 é estoque: confira na MMBE.

3. Para estornar a saída de uma remessa faturada:
    - [ ] Basta a VL09
    - [x] Estorne a fatura antes (VF11)
    - [ ] Apague a ordem

    Por quê: O SAP não deixa estornar a saída com fatura válida.

### Aula S18. Gestão de crédito

**Chamado INC0060118 · Prioridade 2 · Expedição:** "A ordem 10000116 da Construtora Gama não vai para remessa. O caminhão sai às 14h."

**Objetivo:** ler o bloqueio de crédito, a exposição do cliente e liberar ou rever o limite.

**Entenda:**

- **Verificação.** Na gravação da ordem, o SAP soma a exposição do cliente (ordens abertas, remessas e faturas não pagas) com o valor da ordem e compara com o limite. Passou: status de crédito bloqueado; a ordem não vai para remessa.
- **S/4HANA.** SAP Credit Management: limite e classe de risco no BP (`UKM_BP`, papel UKM000, tabelas UKMBP_CMS_SGM e UKM_ITEM). No ECC: `FD32`/`FD33` (KNKK) e verificação no tipo de ordem (OVA8).
- **Liberar.** `VKM1` (documentos bloqueados) com autorização da área de crédito. Ou rever o limite, se a política permitir.
- **Pagamento.** Quando o cliente paga as faturas (compensação no FI), a exposição cai.

Fonte: [Credit Management](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 7.

**Pratique:**

1. `VA03` 10000116: aba Status. `VKM1`: ache a ordem e veja exposição e limite.
2. `UKM_BP` 300110: veja limite e exposição. (No ECC: `FD33`.)
3. Com o "ok" do crédito: libere na `VKM1`. Crie a remessa na `VL01N`. É o chamado INC0042016 da fila.

**Confira:** que valores entram na exposição? Quem decide liberar?

**Resolução do chamado:** A ordem passou o limite de 20.000 da Gama (exposição com faturas abertas + 30 estantes). Com aprovação da área de crédito, ela foi liberada na VKM1 e a remessa saiu. O chamado fecha quando a ordem 10000116 tem remessa.

**Quiz:**

1. No S/4HANA, o limite de crédito fica em:
    - [ ] FD32
    - [x] BP / UKM_BP (SAP Credit Management)
    - [ ] VKOA

    Por quê: FD32/FD33 são do ECC; o S/4HANA usa o SAP Credit Management.

2. Que transação libera ordens bloqueadas por crédito?
    - [x] VKM1
    - [ ] V.02
    - [ ] VA05

    Por quê: VKM1 lista e libera documentos SD bloqueados.

3. A exposição de crédito inclui:
    - [ ] Só a ordem atual
    - [x] Ordens abertas, remessas e faturas não pagas
    - [ ] Só faturas pagas

    Por quê: É o compromisso total do cliente com a empresa.

## Módulo 6. Faturamento

A fatura e o caminho dela até a contabilidade: 21-30% da prova.

### Aula S19. Fatura e tipos de fatura

**Chamado INC0060119 · Prioridade 3 · Faturamento:** "Qual é a diferença entre F2, RE, G2 e S1? Aparecem todas no relatório."

**Objetivo:** criar e exibir faturas e entender o que o tipo de fatura controla.

**Entenda:**

- **Tipos (VOFA, tabela TVFK).** F2 fatura, RE nota de crédito de devolução, G2 nota de crédito, L2 nota de débito, S1 estorno de fatura, S2 estorno de nota de crédito. Cada tipo tem tipo de estorno, procedimento de determinação de contas (KOFI) e, no Brasil, o tipo de nota fiscal.
- **Com base em remessa ou em ordem.** Vem da relevância de faturamento da categoria de item (A remessa, C ordem, F pedido de compra).
- **Data de faturamento.** Data da fatura e do documento contábil; tem de estar em período aberto no FI.
- **Divisão e junção.** Várias remessas do mesmo pagador e mesmos dados de cabeçalho podem virar uma fatura só; dados diferentes (condições de pagamento, Incoterms) dividem.

Fonte: [Billing](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 8.

**Pratique:**

1. `VOFA`: compare F2, RE, G2 e S1.
2. `VF03` 90000700: itens, condições, contabilidade e nota fiscal.
3. `VF01`: fature a remessa que você criou na aula S15 (refaça a saída se estornou).

**Confira:** que tipo de fatura um estorno de F2 gera? O G2 é faturado com base em quê?

**Resolução do chamado:** F2 é a fatura normal; RE é a nota de crédito da devolução; G2 e L2 são notas de crédito e débito sem mercadoria; S1 é o estorno de uma F2. O chamado fecha quando você abre a VOFA e cria uma fatura.

**Quiz:**

1. O estorno de uma fatura F2 gera documento do tipo:
    - [ ] RE
    - [x] S1
    - [ ] G2

    Por quê: S1 é o tipo de estorno configurado na F2.

2. Nota de crédito G2 é faturada com base em:
    - [x] Ordem (solicitação de nota de crédito)
    - [ ] Remessa
    - [ ] Pedido de compra

    Por quê: Não há mercadoria: relevância C.

3. Duas remessas do mesmo cliente viram uma fatura só quando:
    - [ ] Nunca
    - [x] Pagador e dados de cabeçalho da fatura são iguais
    - [ ] Sempre

    Por quê: A junção depende dos campos de divisão iguais.

### Aula S20. Índice de faturamento e faturamento coletivo

**Chamado INC0060120 · Prioridade 3 · Faturamento:** "A remessa 80000506 não aparece na VF04. As outras aparecem."

**Objetivo:** usar a VF04, faturar em massa e achar por que um documento não aparece.

**Entenda:**

- **Índice de faturamento (VKDFS).** Lista o que está pronto para faturar: remessas com saída e ordens relevantes para faturamento.
- **VF04.** Seleciona por data, pagador, tipo; fatura individual (abre a VF01) ou coletivo (grava tudo e mostra o log, V.21). Em produção, roda em job (`VF06`).
- **Por que não aparece.** Bloqueio de faturamento na ordem (o mais comum), ordem incompleta para faturamento, saída não lançada, data de faturamento futura, já faturada.
- **Não basta tirar o bloqueio "no escuro".** Bloqueio de faturamento é decisão comercial: quem pediu libera.

Fonte: [Billing Due List](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 8.

**Pratique:**

1. `VF04`: execute. A 80000506 não está. Marque Exibir documentos com bloqueio e execute de novo.
2. `VA03` da ordem 10000115: aba Faturamento, bloqueio Z3.
3. Com o "ok" comercial: `VA02`, tire o bloqueio, grave. `VF04`: marque e use Faturamento coletivo. É o chamado INC0042014.

**Confira:** onde fica o bloqueio de faturamento? Como o faturamento roda em produção?

**Resolução do chamado:** A ordem 10000115 tinha bloqueio de faturamento Z3 (liberação comercial pendente), por isso a remessa não entrava no índice. Liberado pelo comercial e retirado na VA02, a remessa apareceu e foi faturada. O chamado fecha quando a 80000506 tem fatura.

**Quiz:**

1. A VF04 lista:
    - [x] O índice de faturamento (documentos prontos para faturar)
    - [ ] Faturas com erro contábil
    - [ ] Ordens bloqueadas por crédito

    Por quê: Erro contábil é VFX3; crédito é VKM1.

2. Remessa com saída lançada não aparece na VF04. Primeira coisa a ver:
    - [ ] A VKOA
    - [x] Bloqueio de faturamento e incompletude na ordem
    - [ ] O J1BTAX

    Por quê: São as causas mais comuns; a VKOA só dá erro depois da fatura criada.

3. Faturamento em job usa:
    - [ ] VF01
    - [x] VF06 (ou a VF04 em background)
    - [ ] VA05

    Por quê: É o processamento em massa agendado.

### Aula S21. A fatura na contabilidade: VKOA e VFX3

**Chamado INC0060121 · Prioridade 2 · Contabilidade:** "A fatura 90000702 da Alfa Comercial Rio não aparece no contas a receber. O fechamento é amanhã."

**Objetivo:** entender a determinação de contas de receita e resolver fatura que não foi para a contabilidade.

**Entenda:**

- **Determinação de contas de receita (`VKOA`).** Tabela por plano de contas, org. vendas, **grupo de class. contábil do cliente (KTGRD)**, **grupo de class. contábil do material (KTGRM)** e **chave de conta** (da condição: ERL, ERS, ERF...). Ponte com o FI: a conta do cliente vem da conta de reconciliação do BP (KNB1) e os impostos das contas de imposto.
- **Sem conta.** A fatura é gravada, mas o documento contábil não: status contábil "erro na determinação de contas". Ela aparece na `VFX3`.
- **Corrigir.** Criar a entrada na VKOA (com a contabilidade, porque é decisão contábil e vai por request de transporte) e liberar na VFX3. Não é preciso refazer a fatura.
- **FBL5N.** Partidas do cliente: depois da liberação, a fatura aparece em aberto.

Fonte: [Revenue Account Determination](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 9.

**Pratique:**

1. `VFX3`: execute e leia o erro da 90000702.
2. `VKOA`: veja as entradas da tabela 001. Falta o grupo 03. Em modo modificar, crie 03 / 01 / ERL → 311000 e 03 / 01 / ERS → 311800.
3. `VFX3`: libere a fatura. `FBL5N` 300120: a partida está lá. É o chamado INC0042012.

**Confira:** de onde vem o grupo 03? Por que a fatura não precisou ser refeita?

**Resolução do chamado:** O cliente 300120 tem grupo de classificação contábil 03 (coligadas) e a VKOA não tinha conta para 03/01/ERL e ERS. Criadas as entradas, a VFX3 liberou a fatura e o documento contábil nasceu com o mesmo número. O chamado fecha quando a 90000702 está contabilizada.

**Quiz:**

1. A VKOA determina a conta por:
    - [x] Grupo de class. contábil do cliente, do material e chave de conta
    - [ ] Centro e depósito
    - [ ] Tipo de movimento

    Por quê: Tipo de movimento é a OBYC do MM.

2. Fatura gravada sem documento contábil aparece em:
    - [ ] VF04
    - [x] VFX3
    - [ ] V.02

    Por quê: VFX3 lista faturas bloqueadas ou com erro na transferência para a contabilidade.

3. Depois de corrigir a VKOA, o que se faz com a fatura?
    - [ ] Estorna e fatura de novo
    - [x] Libera na VFX3
    - [ ] Nada: ela contabiliza sozinha à noite

    Por quê: A liberação refaz a transferência para o FI.

### Aula S22. Estorno de fatura, nota de crédito e de débito

**Chamado INC0060122 · Prioridade 3 · Comercial:** "Cobramos o Comercial Beta a mais em uma estante. Precisamos dar um crédito, sem devolver mercadoria."

**Objetivo:** estornar uma fatura e criar notas de crédito e débito com aprovação.

**Entenda:**

- **Estorno (VF11).** Cria S1, estorna o documento contábil e cancela a NF-e (evento de cancelamento, no prazo legal). A remessa volta ao índice. Use quando a fatura inteira está errada.
- **Nota de crédito (G2) e de débito (L2).** Ajuste de valor sem mercadoria: solicitação (VA01 tipo G2/L2) com referência à fatura, nasce com bloqueio de faturamento (08/09) para aprovação, depois VF01. No Brasil, crédito ao cliente costuma exigir NF complementar ou carta de correção, conforme o caso: o fiscal decide.
- **Diferença.** Estorno anula; crédito/débito ajusta.

Fonte: [Credit and Debit Memos](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 8.

**Pratique:**

1. `VA01`: tipo G2, Criar com referência à fatura 90000700. Deixe 1 unidade e grave. Repare no bloqueio 08.
2. `VF01` da solicitação: erro de bloqueio. `VA02`: tire o bloqueio (aprovação simulada), grave, e fature.
3. `VF11`: estorne a sua fatura da aula S19 e veja a S1 e a NF cancelada.

**Confira:** quando usar estorno e quando usar nota de crédito? Por que a G2 nasce bloqueada?

**Resolução do chamado:** Como foi só valor, sem devolução: solicitação G2 com referência à fatura, aprovada (bloqueio 08 retirado) e faturada. O chamado fecha quando você cria uma nota de crédito G2.

**Quiz:**

1. Para anular uma fatura inteira emitida por engano:
    - [x] VF11
    - [ ] G2
    - [ ] RE

    Por quê: VF11 estorna (S1) e cancela a NF-e.

2. A solicitação de nota de crédito nasce com bloqueio:
    - [ ] Z3
    - [x] 08
    - [ ] Nenhum

    Por quê: 08 = verificar nota de crédito (09 para débito).

3. Nota de débito (L2) serve para:
    - [ ] Devolver mercadoria
    - [x] Cobrar um valor a mais do cliente sem nova remessa
    - [ ] Estornar a remessa

    Por quê: É ajuste de valor a favor da empresa.

### Aula S23. Devolução do cliente

**Chamado INC0060123 · Prioridade 3 · Fiscal:** "O Comercial Beta devolveu 2 estantes. Lançaram a devolução 60000010, mas a NF de entrada não pode ser emitida: falta a nota referenciada."

**Objetivo:** fazer a devolução completa: ordem RE com referência, remessa de devolução, entrada e nota de crédito.

**Entenda:**

- **Fluxo.** Ordem de devolução RE (com referência à fatura) → remessa de devolução LR → entrada de mercadorias (651, em estoque bloqueado para inspeção) → nota de crédito RE (com base na remessa) → NF-e de entrada de devolução (ou a NF de devolução emitida pelo cliente, conforme o caso).
- **Por que a referência.** Copia preço e cliente da fatura e leva a chave da NF de saída (refNFe) para a nota de devolução. Sem ela, o fiscal não emite.
- **Depois da inspeção.** Transferir de bloqueado para livre (MIGO 343) ou sucatear (MIGO 555), decisão da qualidade.
- **CFOP.** Devolução de venda: 1201/2201 (industrialização) ou 1202/2202 (revenda), conforme a operação original.

Fonte: [Returns](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 8.

**Pratique:**

1. `VA03` 60000010: sem referência. Tente a `VL01N` e leia o erro.
2. `VA01`: tipo RE, Criar com referência à 90000700, deixe 2 unidades, grave.
3. `VL01N` da devolução (remessa LR), picking e Registrar entrada (651). `VF01` da remessa: nota de crédito RE com NF. É o chamado INC0042022.

**Confira:** para que estoque vai a mercadoria devolvida? Por que a RE exige referência?

**Resolução do chamado:** A 60000010 foi criada sem referência à fatura, então não tinha a nota de origem. A devolução correta foi criada com referência à 90000700: remessa LR, entrada 651 em bloqueado e nota de crédito RE com a NF de devolução referenciando a NF-e original. A 60000010 deve receber motivo de recusa. O chamado fecha quando existe devolução com referência faturada.

**Quiz:**

1. A entrada da devolução usa o movimento:
    - [ ] 601
    - [x] 651
    - [ ] 101

    Por quê: 651 = devolução do cliente, para estoque bloqueado.

2. A nota de crédito da devolução é do tipo:
    - [x] RE
    - [ ] G2
    - [ ] S1

    Por quê: RE é faturada com base na remessa de devolução.

3. Sem referência à fatura, a devolução fica sem:
    - [ ] Material
    - [x] Nota fiscal referenciada (refNFe) e preço da venda original
    - [ ] Cliente

    Por quê: A referência traz os dados da venda original.

## Módulo 7. Processos especiais

Consignação e venda direta: os processos que mais aparecem em chamado fora do fluxo padrão.

### Aula S24. Consignação de cliente

**Chamado INC0060124 · Prioridade 3 · Comercial:** "Mandamos 6 estantes em consignação para o Comercial Beta. Ele vendeu 4. Como faturo só as 4?"

**Objetivo:** fazer a remessa e a retirada de consignação e ver o estoque especial do cliente.

**Entenda:**

- **Quatro passos.** Remessa de consignação KB (631: o estoque vai para o cliente, mas continua da empresa, sem fatura) → retirada KE (633: o cliente vendeu ou usou; gera fatura) → recolha KA (632) → devolução de consignação KR (634).
- **Estoque especial W.** Estoque da empresa no cliente. Aparece na `MMBE` como consignação de cliente. Não há receita na KB: a fatura é na KE.
- **Fiscal.** A remessa em consignação tem NF de remessa (CFOP 5917/6917) e a venda tem NF própria (5113/6113 ou conforme a operação). No simulador, a KB não gera fatura.

Fonte: [Customer Consignment](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 10.

**Pratique:**

1. `VA01`: tipo KB, cliente 300100, 6 EST-5P, pedido CONS-1. Grave. `VL01N` e saída (631).
2. `MMBE` EST-5P: veja o estoque especial no cliente.
3. `VA01`: tipo KE, 300100, 4 EST-5P. `VL01N` e saída (633). `VF01` da remessa: fatura F2.

**Confira:** em que passo nasce a receita? Quanto sobra no cliente?

**Resolução do chamado:** A KB mandou 6 estantes para o estoque especial do cliente sem faturar. A KE baixou 4 desse estoque (633) e gerou a fatura das 4. Sobram 2 em consignação. O chamado fecha quando há uma retirada KE faturada.

**Quiz:**

1. Qual tipo de ordem fatura a consignação?
    - [ ] KB
    - [x] KE
    - [ ] KA

    Por quê: KB só transfere para o estoque especial; KE é a venda.

2. O movimento da remessa de consignação é:
    - [x] 631
    - [ ] 601
    - [ ] 651

    Por quê: 631 move para o estoque especial W do cliente.

3. Estoque em consignação no cliente é propriedade de quem?
    - [ ] Do cliente
    - [x] Da empresa, até a retirada
    - [ ] Do transportador

    Por quê: Por isso não há receita na KB.

### Aula S25. Venda direta (fornecedor entrega no cliente)

**Chamado INC0060125 · Prioridade 3 · Compras:** "Apareceu uma requisição de compra de BAL-200 que ninguém de compras criou. De onde ela veio?"

**Objetivo:** seguir a venda direta (third-party) da ordem até a fatura, passando pelo MM.

**Entenda:**

- **Item TAS.** Material com grupo de categoria de item BANS gera item TAS: sem remessa; a divisão (CS) cria uma **requisição de compra** com o cliente como endereço de entrega.
- **Ponte com o MM.** Compras converte a requisição em pedido (`ME21N`/`ME59N`), o fornecedor entrega direto no cliente, a fatura do fornecedor entra na `MIRO`. A entrada de mercadorias é opcional (estatística, sem estoque).
- **Faturamento.** Relevância F: a fatura ao cliente usa a quantidade da fatura do fornecedor (MIRO). Em outro customizing, pode ser pela quantidade da ordem.
- **Contabilidade.** A receita vai para a conta do grupo de material 02 (revenda) na VKOA; o custo é a fatura do fornecedor.

Fonte: [Third-Party Order Processing](https://learning.sap.com/learning-journeys/implementing-sales-in-sap-s-4hana-cloud-private-edition), SAP Learning.

**Leia:** Apostila de SD, cap. 10.

**Pratique:**

1. `VA01`: ordem para 300130 com 2 BAL-200, pedido DIR-1. Grave e anote a requisição.
2. `ME53N`: veja a requisição (fornecedor fixo 200170, endereço do cliente).
3. `ME21N` com referência à requisição (ou `ME59N`). Depois o fluxo da ordem mostra a requisição.

**Confira:** por que o TAS não tem remessa? De quem é a quantidade faturada no padrão?

**Resolução do chamado:** A requisição veio da ordem de venda direta: o BAL-200 tem grupo BANS, o item virou TAS e a divisão criou a requisição para o fornecedor 200170 entregar no cliente. Compras precisa convertê-la em pedido. O chamado fecha quando uma ordem gera requisição de venda direta.

**Quiz:**

1. Que categoria de item gera requisição de compra na ordem?
    - [ ] TAN
    - [x] TAS
    - [ ] KBN

    Por quê: TAS = venda direta (third-party).

2. Na venda direta, quem entrega a mercadoria?
    - [ ] A expedição da empresa
    - [x] O fornecedor, direto no cliente
    - [ ] O cliente retira

    Por quê: Por isso não há remessa.

3. No padrão, a fatura ao cliente da venda direta usa a quantidade:
    - [x] Da fatura do fornecedor (MIRO)
    - [ ] Da remessa
    - [ ] Da cotação

    Por quê: Relevância de faturamento F.

## Módulo 8. Brasil e reforma

Nota fiscal de saída, CFOP e o IBS/CBS na venda.

### Aula S26. Nota fiscal de saída

**Chamado INC0060126 · Prioridade 2 · Fiscal:** "A NF da venda para Curitiba saiu com CFOP 5101. Não deveria ser 6101?"

**Objetivo:** ver como a fatura gera a nota fiscal, ler CFOP e impostos na NF e acompanhar no monitor.

**Entenda:**

- **Da fatura à NF.** O tipo de fatura aponta o tipo de nota fiscal (no simulador, S1 saída, E2 entrada de devolução). Ao gravar a fatura, a localização cria a NF (`J1B3N`, tabelas J_1BNFDOC/J_1BNFLIN/J_1BNFSTX) e a mensageria (GRC, DRC ou terceiros) envia à SEFAZ. Status no monitor (`J1BNFE`).
- **CFOP.** Vem da determinação de CFOP: utilização do material, categoria de NF, região do emissor x destinatário (dentro do estado 5xxx, fora 6xxx, exterior 7xxx), e no ECC pela `J1BTAX`/customizing de CFOP. 5101/6101 venda de produção; 5102/6102 revenda; 5917/6917 remessa em consignação; 1201/2201 devolução.
- **Impostos.** ICMS (alíquota interestadual 12% ou 7% conforme a rota, interna conforme o estado), IPI pela NCM, PIS e COFINS. Saem das condições do procedimento de cálculo.
- **NF de devolução e cancelamento.** Devolução gera NF de entrada referenciando a de saída; estorno da fatura (VF11) cancela a NF (evento de cancelamento dentro do prazo).

Fonte: apostila (localização Brasil); a SAP não tem lição aberta de NF-e de saída.

**Leia:** Apostila de SD, cap. 11.

**Pratique:**

1. `J1BNFE`: notas de saída. Veja status e números.
2. `J1B3N` da NF da 90000700 (SP → SP, 5101) e da 90000704 (SP → PR, 6101). Compare CFOP e ICMS.
3. `SE16N`: `J_1BNFLIN` e veja CFOP por item.

**Confira:** de que depende o primeiro dígito do CFOP? Que transação mostra a NF?

**Resolução do chamado:** A NF para Curitiba está com 6101 (operação interestadual). A 5101 que o usuário viu era de outra nota, para cliente de SP. O CFOP sai da determinação (região do emissor x destinatário e utilização). O chamado fecha quando você abre uma NF de saída na J1B3N.

**Quiz:**

1. Venda de produção de SP para PR usa CFOP:
    - [ ] 5101
    - [x] 6101
    - [ ] 7101

    Por quê: 6 = operação interestadual.

2. A NF de saída nasce:
    - [ ] Na ordem
    - [ ] Na remessa
    - [x] Na fatura

    Por quê: O tipo de fatura aponta o tipo de nota fiscal.

3. Estornar a fatura com NF autorizada faz o quê com a NF?
    - [x] Cancela (evento de cancelamento, no prazo legal)
    - [ ] Nada
    - [ ] Apaga o XML

    Por quê: O cancelamento é evento enviado à SEFAZ.

### Aula S27. IBS e CBS na venda

**Chamado INC0060127 · Prioridade 2 · Fiscal:** "A NF-e da fatura 90000704 saiu sem o grupo IBSCBS. Aplicaram a nota SAP do leiaute novo semana passada. As vendas dentro de SP saem certas."

**Objetivo:** entender o IBS/CBS na NF-e de saída e achar por que uma nota saiu sem o grupo.

**Entenda:**

- **Calendário.** Em 2026 a CBS (0,9%) e o IBS (0,1%) são destacados de forma informativa (teste), sem recolhimento. Para o regime regular, o grupo IBSCBS na NF-e ficou obrigatório desde 03/08/2026; para Simples/MEI, só em 2027. Fonte: NT 2025.002 e Ato Conjunto RFB/CGIBS.
- **Na venda.** Cada item leva CST do IBS/CBS e cClassTrib (classificação tributária). A SAP entrega por notas de correção (no ECC e no S/4HANA), e cada cliente configura as regras: NCM, CFOP, operação → CST/cClassTrib.
- **Por que só algumas notas.** Regra faltando para uma combinação (ex.: NCM 9403.20.00 com CFOP 6101). As internas (5101) têm regra, as interestaduais não: o item sai sem grupo.
- **Corrigir.** Criar a regra que falta (com o fiscal), estornar a fatura (VF11, cancela a NF) e faturar de novo, ou emitir conforme orientação do fiscal (no regime informativo, a empresa pode decidir só corrigir dali em diante).

Fonte: NT 2025.002 no [Portal Nacional da NF-e](https://www.nfe.fazenda.gov.br) e o capítulo de IBS/CBS da apostila de MM, para o lado da compra.

**Leia:** Apostila de SD, cap. 11.

**Pratique:**

1. `J1B3N` da NF da 90000704: sem IBS/CBS. Compare com a da 90000700.
2. `J1BTAX`, aba Reforma: saída (SD). Falta 9403.20.00 / 6101. Crie a regra.
3. `VF11` da 90000704. `VF01` da remessa 80000508. Abra a NF nova. É o chamado INC0042020.

**Confira:** por que as notas de SP saíam certas? O que muda em 2027?

**Resolução do chamado:** A tabela de regras de IBS/CBS de saída tinha 9403.20.00 só com o CFOP 5101; a venda para o PR (6101) não achava regra e saía sem o grupo IBSCBS. Com a regra criada, a fatura foi estornada e refeita, e a NF nova saiu com CBS e IBS. O chamado fecha quando uma fatura interestadual sai com IBS/CBS.

**Quiz:**

1. Em 2026, o IBS/CBS na NF-e de saída é:
    - [ ] Recolhido integralmente
    - [x] Destacado como teste (informativo), sem recolhimento
    - [ ] Ignorado

    Por quê: 2026 é ano de teste: CBS 0,9% e IBS 0,1% informativos.

2. Venda interna sai com IBS/CBS e interestadual sem. Causa provável:
    - [x] Regra faltando para o CFOP interestadual
    - [ ] Cliente sem limite de crédito
    - [ ] Material sem visão de vendas

    Por quê: A determinação depende de NCM e CFOP (e operação).

3. Depois de corrigir a regra, a NF errada:
    - [ ] Corrige sozinha
    - [x] Precisa de estorno e nova fatura (ou a decisão do fiscal sobre corrigir dali em diante)
    - [ ] É editada no XML

    Por quê: XML autorizado não se altera.

## Módulo 9. Suporte em SD

Tabelas, roteiro de investigação e a fila de chamados.

### Aula S28. Tabelas do SD

**Chamado INC0060128 · Prioridade 3 · Seu líder:** "Preciso de uma lista de todas as faturas do Comercial Beta com o número da ordem. Consegue tirar direto das tabelas?"

**Objetivo:** saber em que tabela está cada dado de vendas e montar consultas na SE16N.

**Entenda:**

- **Vendas.** VBAK (cabeçalho), VBAP (item), VBEP (divisão), VBKD (dados comerciais), VBPA (parceiros). Status: VBAK/VBAP no S/4HANA (VBUK/VBUP só no ECC).
- **Remessa.** LIKP, LIPS. **Fatura.** VBRK, VBRP. **Fluxo.** VBFA (documento anterior → seguinte).
- **Preço.** Condições do documento: PRCD_ELEMENTS no S/4HANA (KONV no ECC). Registros: KONH/KONP e as tabelas Annn (A304, A305...).
- **Cliente.** KNA1, KNB1, KNVV; crédito: UKMBP_CMS_SGM (S/4HANA), KNKK (ECC).
- **Customizing.** TVAK (tipo de ordem), TVAP (categoria de item), TVFK (tipo de fatura), C001 (VKOA).
- **Dica.** Para "faturas de uma ordem", VBFA com VBELV = ordem e VBTYP_N = M; ou VBRP-AUBEL.

Fonte: apostila (tabelas) e a [simplification list do S/4HANA](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE) (SD: status e condições).

**Leia:** Apostila de SD, cap. 12.

**Pratique:**

1. `SE16N`: `VBRK` com pagador 300100. Depois `VBRP` e veja a ordem (AUBEL) de cada item.
2. `VBFA` da ordem 10000110.
3. `PRCD_ELEMENTS` e tente `KONV`. Mude para ECC e tente de novo. Faça o mesmo com `VBUK`.

**Confira:** onde ficam as condições da ordem no S/4HANA? Qual tabela liga ordem, remessa e fatura?

**Resolução do chamado:** VBRK (cabeçalho da fatura, pagador KUNRG = 300100) com VBRP (item, AUBEL = ordem). Ou VBFA a partir das ordens. O chamado fecha quando você consulta uma tabela de SD na SE16N.

**Quiz:**

1. No S/4HANA, as condições de preço do documento ficam em:
    - [ ] KONV
    - [x] PRCD_ELEMENTS
    - [ ] KONP

    Por quê: KONV foi substituída; KONP é do registro de condição.

2. Qual tabela guarda o fluxo de documentos?
    - [x] VBFA
    - [ ] VBUK
    - [ ] LIPS

    Por quê: VBFA liga documento anterior e seguinte.

3. VBUK e VBUP no S/4HANA:
    - [ ] Continuam iguais
    - [x] Foram eliminadas; os status estão na VBAK/VBAP (e LIKP/LIPS, VBRK)
    - [ ] Viraram VBFA

    Por quê: Simplificação do modelo de dados.

### Aula S29. Roteiro de chamado em SD

**Chamado INC0060129 · Prioridade 3 · Seu líder:** "Chegou um chamado vago: 'a venda do cliente X travou'. Qual é o seu roteiro?"

**Objetivo:** ter um roteiro fixo para chamados de vendas, do fluxo de documentos à causa.

**Entenda:**

- **1. Ache o documento.** Ordem, remessa ou fatura (`VA05`, `VL03N`, `VF03`, ou a NF no `J1BNFE`).
- **2. Fluxo de documentos.** Onde a cadeia parou? Ordem sem remessa, remessa sem saída, remessa sem fatura, fatura sem contábil, fatura sem NF autorizada.
- **3. Status e logs.** Ordem: incompletude (V.02), bloqueios (remessa, faturamento), crédito (VKM1). Remessa: picking e estoque. Fatura: VFX3 (contabilidade), monitor da NF.
- **4. Causa.** Cadastro (cliente, material, condição), customizing (VKOA, cópia, CFOP, regra fiscal) ou processo (alguém esqueceu um passo). Mostre a evidência (print, tabela).
- **5. Quem resolve.** Cadastro, comercial (bloqueio, preço), crédito, contabilidade (VKOA), fiscal (regras), TI (customizing com transporte). O suporte acha a causa e orienta; não libera crédito nem muda preço sem o dono.

Fonte: prática de suporte. Notas SAP se buscam no [SAP for Me](https://me.sap.com).

**Leia:** Apostila de SD, cap. 12.

**Pratique:**

1. `VA05` cliente 300110: ache as ordens.
2. Em cada uma, o fluxo de documentos: qual parou e onde?
3. Para a que parou, ache a causa com o roteiro (V.02, VKM1, VF04, VFX3).

**Confira:** "a fatura não foi para a contabilidade" começa em qual transação? E "a remessa não aparece para faturar"?

**Resolução do chamado:** Roteiro: documento → fluxo → status/log do passo parado → causa (cadastro, customizing ou processo) → dono da correção. O chamado fecha quando você usa a VA05 e o fluxo de documentos.

**Quiz:**

1. Primeiro passo num chamado vago de vendas:
    - [ ] Debugar
    - [x] Achar o documento e abrir o fluxo
    - [ ] Pedir para o usuário refazer

    Por quê: O fluxo mostra onde parou.

2. "Fatura sem contábil" leva a:
    - [x] VFX3 e VKOA
    - [ ] VKM1
    - [ ] V.02

    Por quê: Erro de determinação de contas aparece na VFX3.

3. Ordem bloqueada por crédito: o suporte...
    - [ ] Libera, porque o cliente é antigo
    - [x] Mostra a causa e encaminha para a área de crédito decidir
    - [ ] Apaga a ordem

    Por quê: Liberação de crédito é decisão de negócio.

### Aula S30. A fila de chamados de SD

**Chamado INC0060130 · Prioridade 2 · Seu líder:** "A fila de vendas está com 7 chamados abertos. Resolva todos até o fim do dia."

**Objetivo:** resolver sozinho os chamados de SD da fila do simulador, usando o roteiro da aula S29.

**Entenda:**

- **A fila.** Na fila de chamados do simulador: INC0042010 (preço), INC0042012 (VKOA), INC0042014 (bloqueio de faturamento), INC0042016 (crédito), INC0042018 (incompletude), INC0042020 (IBS/CBS) e INC0042022 (devolução sem referência).
- **Cada chamado** fecha sozinho quando o estado do sistema mostra a correção. A dica do chamado ajuda, mas tente antes sem ela.
- **Registre.** Para cada um, escreva em duas linhas: causa e o que foi feito. É o que vai no ticket real.

**Leia:** Apostila de SD, cap. 13. Para revisar o curso: Apostila de SD, cap. 15.

**Pratique:**

1. Abra a fila de chamados no simulador e escolha um.
2. Use o roteiro: documento, fluxo, status, causa, dono.
3. Resolva os sete. Se um não fechar, volte ao fluxo de documentos.

**Confira:** qual dos sete exigiu customizing? Quais dependem de uma decisão de outra área?

**Resolução do chamado:** Customizing: VKOA (INC0042012) e regra fiscal de IBS/CBS (INC0042020). Decisão de outra área: crédito (INC0042016), bloqueio de faturamento (INC0042014) e preço (INC0042010). Processo: incompletude (INC0042018) e devolução sem referência (INC0042022). O chamado fecha quando os sete estão resolvidos.

**Quiz:**

1. Qual chamado se resolve na VFX3 depois de corrigir a VKOA?
    - [x] Fatura que não foi para a contabilidade
    - [ ] Ordem sem preço
    - [ ] Remessa fora da VF04

    Por quê: A VFX3 libera a transferência para o FI.

2. Ordem 10000118 sem remessa e com aviso amarelo. Primeira transação:
    - [ ] VKM1
    - [x] V.02 (ou o log de incompletude na VA02)
    - [ ] VKOA

    Por quê: O aviso amarelo na gravação era incompletude.

3. Devolução sem referência: a correção certa é
    - [ ] Digitar a chave da NF à mão no XML
    - [x] Criar a devolução com referência à fatura e recusar a antiga
    - [ ] Faturar mesmo assim

    Por quê: A referência traz preço, cliente e a NF de origem.
