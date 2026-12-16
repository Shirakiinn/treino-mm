# Curso de SAP MM — roteiro de aulas

Dec 12, 2026 · @Arthur

Este é o seu curso de SAP MM: 42 aulas em 9 módulos. O Módulo 0 (os Fundamentos) dá a base para quem começa do zero (ERP, contabilidade, estoque em valor, processos e fiscal); a aula P6 explica a prova C\_TS452; as aulas 1 a 23 ensinam MM na ordem em que um consultor aprende, e as últimas ensinam o ofício de engenheiro de suporte SAP, com MM como centro. A ementa segue a trilha oficial da SAP que leva à certificação C\_TS452 (cursos S4500, S4520, S4525, S4510 e S4515), completada com o que os cursos de MM mais avaliados da Udemy e de escolas brasileiras ensinam, e com o que o suporte terceirizado na Rimini Street pede: localização Brasil, IBS/CBS, análise de tickets, tabelas, logs, debug e integração com FI.

Cada aula tem quatro partes:

- **Objetivo**: o que você deve saber fazer ao final.
- **Leia**: o capítulo da [Apostila de SAP MM](https://claude.ai/artifact/9kB3LdebMNsaSBtzW92Q2j) (o livro-texto) e a unidade oficial da SAP que aprofunda o tema.
- **Pratique**: o exercício passo a passo no [simulador de SAP GUI](https://claude.ai/artifact/6T8GsXdr2fogWyWGPcxqV9), com os dados da empresa Alfa (empresa 1000, centro 1100, material PAR-M8, fornecedor 200150, pedido 4500000456). O simulador tem todas as transações usadas nas aulas.
- **Confira**: perguntas rápidas para testar se ficou.

Cada aula também começa com um **Chamado**, no estilo dos tickets de suporte, que a prática resolve, e termina com a **Resolução do chamado** e um **Quiz** de três perguntas com explicação. No app, o chamado vai junto para o simulador e se fecha sozinho quando você faz o que resolve o caso; o quiz é interativo. O **Mapa do ciclo de compras** (no app, na tela inicial) liga cada etapa às aulas, transações e tabelas.

Quase todas as aulas têm também um bloco **Entenda**, antes do Leia: um resumo em português do que a lição oficial da SAP explica, com o link da fonte. Assim o essencial do material oficial já está aqui, e o link fica para quem quiser ver as telas e os vídeos.

Os cursos oficiais estão no [SAP Learning](https://learning.sap.com), de graça com login. Vários têm versão em português (sufixo "| BR"). A documentação de referência fica no [SAP Help Portal](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE): busque por "Purchasing", "Inventory Management" ou "Logistics Invoice Verification".

## Mapa do curso

| Módulo | Aulas | Transações principais | Apostila |
| --- | --- | --- | --- |
| 0. A base de SAP (Fundamentos) | P1 ERP e SAP · P2 Contabilidade · P3 Estoque em valor · P4 Processos ponta a ponta · P5 Fiscal brasileiro | SMEN, FB03, MM03, J1B3N | Apostila dos Fundamentos |
| 1. Fundamentos de MM | P6 A prova C\_TS452 · 1 Navegação · 2 Estrutura organizacional · 3 O P2P inteiro | SMEN, /UI2/FLP, ME51N, ME21N, MIGO, MIRO | Cap. 1, 2, 4 |
| 2. Dados mestres | 4 Material · 5 Fornecedor (BP) · 6 Info record, lista de fontes e condições | MM01/02/03, BP, XK03, ME11/12/13, ME01 | Cap. 3 |
| 3. Compras | 7 Requisição · 8 Pedido · 8B Configurar o pedido · 8C Saída do pedido e modificação em massa · 9 Contratos e programas · 10 Determinação de fonte · 11 Liberação · 11B Configurar a liberação · 12 Processos especiais | ME51N–ME53N, ME21N–ME23N, OMF4, M/08, MEK1, MN04, ME9F, SOST, MEMASSPO, ME31K, ME31L, ME57, ME59N, ME29N, CL24N | Cap. 4, 10 |
| 4. Planejamento | 13 MRP baseado em consumo · 13B Configurar o MRP | MD01N, MD03, MD04, MD05, MD14, OMDQ, OMI4, OPPR | Cap. 11 |
| 5. Estoque | 14 Entradas · 15 Saídas e reservas · 16 Transferências · 17 Inventário · 18 Relatórios e fechamento | MIGO, MB21, MB25, MI01–MI07, MMBE, MB51, MB52, MB5B, MMPV, OB52 | Cap. 5 |
| 6. Faturas e contabilidade | 19 MIRO e bloqueios · 20 Débitos posteriores, frete, ERS · 21 Avaliação e determinação de contas · 21B Avaliação separada | MIRO, MIR7, MRBR, MR8M, MRRL, MR11, MR21, CKM3, OBYC, OMWC, OMS2, OMSK | Cap. 5, 6 |
| 7. Brasil | 22 Impostos e NF no MM · 22B NF-e de entrada por XML · 23 IBS/CBS no MM · 23B Reforma na prática: pedido, NF-e e contabilização · 23C Aplicar uma entrega fiscal | J1BTAX, FTXP, J1B3N, J1BNFE, EDOC_COCKPIT, SE09, STMS | Cap. 7 |
| 8. Engenheiro de suporte | 24 Anatomia de um ticket · 25 Tabelas · 26 Logs e erros · 27 Debug básico · 28 Customizing, transportes e notas · 29 Integração MM-FI · 30 Projeto final | SE16N, SE11, SU53, ST22, SM21, SM37, SLG1, WE02, BD87, /h, SE91, SE09, STMS, SNOTE, FB03, FBL1N | Cap. 8, 9, 12, 13 |

Ritmo sugerido: duas ou três aulas por semana, cerca de 15 semanas (as aulas do Módulo 0 são curtas). Faça sempre a prática no simulador antes de passar para a próxima aula.

## Módulo 0. A base de SAP

Comece aqui se SAP, contabilidade, processos ou fiscal ainda são novidade. São cinco aulas curtas, sem pré-requisito, que dão o vocabulário que qualquer módulo assume que você já tem.

### Aula P1. O que é um ERP e o que é o SAP

**Chamado INC0050101 · Prioridade 4 · RH / onboarding:** "Bom dia. Acabei de entrar na empresa e todo mundo fala em "lançar no SAP". O que exatamente é o SAP, e como eu acho uma tela nele?"

**Objetivo:** explicar o que um ERP resolve, como o SAP se organiza em módulos, a diferença entre ECC e S/4HANA e como se navega no SAP GUI.

**Entenda:**

- **ERP** é um sistema único onde todas as áreas da empresa gravam seus dados: compras, estoque, vendas, produção, contabilidade, pessoas. A vantagem é a **integração**: quando uma área registra algo que mexe com dinheiro, a contabilidade recebe o lançamento na mesma hora, sem digitação dupla.
- O SAP é dividido em **módulos**: FI (contabilidade financeira), CO (custos), MM (materiais e compras), SD (vendas), PP (produção), WM/EWM (armazém), QM (qualidade), HCM (pessoas). Os módulos não são sistemas separados: o documento de uma área vira lançamento de outra.
- **SAP ECC 6.0** é a geração anterior. **SAP S/4HANA** é a atual: roda só no banco HANA, simplificou tabelas (ex.: `ACDOCA` reúne as linhas contábeis), obriga o parceiro de negócios (`BP`) para clientes e fornecedores e traz as telas Fiori. O suporte padrão da SAP ao ECC vai até o fim de 2027 (com extensão paga até 2030), por isso tantos clientes estão migrando ou mantendo o ECC com suporte de terceiros. A Rimini Street, por exemplo, anunciou suporte a ECC 6.0 e S/4HANA até 2040 ([The Register, jun/2025](https://tollbit.theregister.com/2025/06/20/rimini_street_sap_ecc)).
- O S/4HANA pode ser contratado **on-premise** (o cliente instala), **Cloud Private Edition** (a SAP hospeda, mas o sistema é exclusivo e tem customizing completo) ou **Cloud Public Edition** (SaaS padronizado, configuração limitada).
- Duas interfaces: **SAP GUI** (o programa instalado, com **transações** como `FB03`, que o simulador imita) e **SAP Fiori** (apps no navegador). Quase todo app Fiori tem uma transação equivalente.
- No SAP GUI tudo começa pelo **campo de comando**: `/n` + código abre a transação na mesma janela, `/o` + código numa janela nova. **F1** mostra a ajuda e o nome técnico do campo, **F4** a lista de valores, e **Sistema > Status** diz em que transação e tela você está.

**Leia:** Apostila dos Fundamentos, cap. 1 e 2. SAP: curso gratuito [Executing Basic ERP Processes with SAP S/4HANA](https://learning.sap.com/courses/executing-basic-erp-processes-with-sap-s-4hana) (4h17, iniciante), unidades 1 e 2.

**Pratique:**

1. No simulador, na tela inicial (`SMEN`), abra a árvore **Contabilidade > Contabilidade financeira** e abra a `FB03` pelo menu.
2. Volte com `/nSMEN` e abra a mesma `FB03` digitando o código no campo de comando.
3. Na `FB03`, coloque o cursor no campo do número do documento e aperte **F1**: anote a tabela e o campo técnicos. Depois abra **Sistema > Status**.

**Confira:** qual a vantagem de um ERP integrado sobre um sistema por área? Cite duas diferenças entre ECC e S/4HANA que você vai ver em tickets.

**Resolução do chamado:** É um pedido de informação, comum no suporte. Responda em linguagem simples: o SAP é um ERP, um sistema único em que todas as áreas gravam no mesmo banco de dados, dividido em módulos (FI, CO, MM, SD e outros). Para achar uma tela, use o menu em árvore (`SMEN`) ou digite o código da transação no campo de comando com `/n`. Mostre o caminho no simulador e feche o chamado com o link do material de treinamento.

**Quiz:**

1. Por que um lançamento de uma área aparece na hora na contabilidade?
    - [ ] Porque um job noturno copia os dados de uma área para a outra
    - [x] Porque todas as áreas gravam no mesmo sistema integrado, e o movimento com valor gera o documento contábil junto
    - [ ] Porque alguém da contabilidade digita de novo

    Por quê: No ERP integrado, o mesmo registro gera o documento da área e o documento contábil, sem interface entre os módulos.

2. Qual a diferença central entre ECC e S/4HANA que você vai ver em tickets?
    - [x] O S/4HANA roda no banco HANA, simplificou tabelas (por exemplo ACDOCA) e cliente e fornecedor viraram Business Partner
    - [ ] O S/4HANA não tem módulo de contabilidade
    - [ ] O ECC só funciona na nuvem

    Por quê: Tabelas novas e o BP são as diferenças que mais aparecem em análise de tickets.

3. O que acontece ao digitar `/nFB03` no campo de comando?
    - [ ] Abre a FB03 numa janela nova
    - [x] Sai da tela atual e abre a FB03 na mesma janela
    - [ ] Mostra a ajuda da FB03

    Por quê: `/n` troca de transação na mesma janela; `/o` abriria outra janela.

### Aula P2. Contabilidade para quem não é contador

**Chamado INC0050102 · Prioridade 3 · Contabilidade:** "Recebi um documento contábil para conferir, mas não entendo nada: tem débito, crédito, várias contas, e o total dá zero. Isso está certo?"

**Objetivo:** ler um documento contábil e entender débito, crédito, razão, conta de fornecedor e período.

**Entenda:**

- **Partidas dobradas:** todo lançamento tem pelo menos um débito e um crédito de mesmo valor. Não é "bom" nem "ruim": débito é o lado esquerdo, crédito o direito. Por isso a soma de um documento sempre fecha em zero.
- **Ativo** (o que a empresa tem: caixa, estoque, clientes a receber) aumenta no débito. **Passivo** (o que deve: fornecedores, impostos a pagar) aumenta no crédito. **Despesa** aumenta no débito; **receita** no crédito.
- **Razão** (G/L, *general ledger*) é o conjunto das contas contábeis; o **plano de contas** é a lista delas. Cada **empresa** (`BUKRS`) tem balanço próprio e usa um plano de contas.
- **Contas a pagar e a receber:** cada fornecedor e cada cliente tem uma conta própria (razão auxiliar), ligada a uma **conta de reconciliação** no razão. Por isso o saldo de todos os fornecedores aparece somado numa conta só do balanço.
- Exemplo da Alfa, sem impostos para simplificar:

| Fato | Débito | Crédito |
| --- | --- | --- |
| Compra a prazo de R$ 500 em matéria-prima | Estoque R$ 500 | Fornecedor R$ 500 |
| Pagamento do fornecedor | Fornecedor R$ 500 | Banco R$ 500 |
| Venda a prazo de R$ 800 | Cliente R$ 800 | Receita de vendas R$ 800 |
| Recebimento do cliente | Banco R$ 800 | Cliente R$ 800 |

- Todo documento contábil tem **cabeçalho** (empresa, número, data, tipo, referência) e **linhas** (conta, débito ou crédito, valor). O campo **transação de origem** diz qual área gerou o lançamento.
- **Exercício** é o ano contábil; **período** é o mês. Lançar com data de um período fechado dá erro, um dos chamados mais comuns.

**Leia:** Apostila dos Fundamentos, cap. 4.

**Pratique:**

1. No simulador, abra a `FB03`, aperte **F4** no número do documento e escolha um documento de **fatura** (tipo RE).
2. Nas linhas, ache o débito e o crédito, a conta do fornecedor e confira que a soma fecha em zero. Veja também a **transação de origem** no cabeçalho.

**Confira:** numa compra a prazo, em que lado aumenta a conta do fornecedor? E num pagamento, o que acontece com o banco?

**Resolução do chamado:** Está certo. Em partidas dobradas todo lançamento tem débito e crédito de mesmo valor, por isso o total dá zero. Mostre no documento (`FB03`) o cabeçalho (empresa, exercício, tipo, transação de origem) e as linhas: quem foi debitado e quem foi creditado. O chamado fecha quando você tiver aberto um documento na FB03.

**Quiz:**

1. Numa compra a prazo de matéria-prima, o lançamento é:
    - [ ] D Fornecedor / C Estoque
    - [x] D Estoque / C Fornecedor
    - [ ] D Banco / C Estoque

    Por quê: O estoque (ativo) aumenta no débito e a dívida com o fornecedor (passivo) aumenta no crédito.

2. Por que a soma das linhas de um documento contábil dá zero?
    - [x] Porque débitos e créditos têm o mesmo valor (partidas dobradas)
    - [ ] Porque o documento foi estornado
    - [ ] Porque o SAP apaga os valores depois de gravar

    Por quê: Sem débito e crédito iguais, o SAP não grava o documento.

3. Um usuário não consegue lançar com data do mês passado. Causa mais provável:
    - [ ] Falta de internet
    - [x] O período contábil daquele mês está fechado
    - [ ] O plano de contas está errado

    Por quê: Período fechado bloqueia lançamentos com aquela data; é preciso abrir o período ou mudar a data.

### Aula P3. Estoque em valor e custos

**Chamado INC0050103 · Prioridade 4 · Controladoria:** "O preço do PAR-M8 no cadastro não mudou depois da última compra, que foi mais cara. Isso é erro do sistema?"

**Objetivo:** entender por que o estoque tem preço, o que é preço padrão e preço médio, e a diferença entre estoque e despesa.

**Entenda:**

- No balanço, estoque é dinheiro parado: quantidade × preço. O SAP guarda esse preço no cadastro do material, na visão de contabilidade, que é usada por todas as áreas.
- **Preço médio móvel (V):** recalculado a cada entrada. Ex.: 1.000 UN a R$ 0,50 (R$ 500) + entrada de 1.000 UN a R$ 0,60 (R$ 600) = 2.000 UN por R$ 1.100, preço médio R$ 0,55.
- **Preço padrão (S):** fixo no período. Se a compra sair por outro valor, a diferença não mexe no estoque: vai para uma conta de **diferença de preço**. Indústrias usam padrão para ter custo de produção estável.
- **Estoque x despesa:** o que vai para o estoque só vira custo quando sai (consumo ou venda). O que é comprado para uso direto (material de escritório, serviço) vira **despesa** na hora, num centro de custo.
- **Centro de custo** é um departamento que acumula despesas (ex.: manutenção, TI). **Ordem** junta custos de um trabalho específico. Os dois são do CO e mostram onde o dinheiro foi gasto.

**Leia:** Apostila dos Fundamentos, cap. 5.

**Pratique:**

1. No simulador, `MM03` do PAR-M8, visão Contabilidade 1: anote o controle de preço e o preço.
2. No papel: se entrassem 1.000 UN a R$ 0,60, qual seria o novo preço com preço médio? E com preço padrão, para onde iria a diferença?

**Confira:** com preço padrão, para onde vai a diferença entre o preço pago e o padrão? Uma compra para uso direto, com centro de custo, aumenta o estoque?

**Resolução do chamado:** Depende do controle de preço do material. Com preço padrão (S) o preço do cadastro não muda: a diferença entre o preço pago e o padrão vai para a conta de diferença de preço. Com preço médio móvel (V) o preço é recalculado a cada entrada. Abra o PAR-M8 na MM03, visão Contabilidade 1, e confira o campo Controle de preço antes de responder. Não é erro.

**Quiz:**

1. Com preço padrão (S), para onde vai a diferença entre o preço pago e o padrão numa entrada?
    - [x] Para a conta de diferença de preço
    - [ ] Para o estoque
    - [ ] Para o fornecedor

    Por quê: O estoque fica sempre no preço padrão; a diferença vai para a conta de diferença de preço.

2. Com preço médio móvel (V), uma entrada mais cara:
    - [ ] Não muda o preço do material
    - [x] Muda o preço médio do material
    - [ ] Bloqueia a entrada

    Por quê: No V o preço é recalculado: (valor em estoque + valor da entrada) / (quantidade total).

3. Uma compra para uso direto, com centro de custo, aumenta o estoque?
    - [ ] Sim, no depósito da empresa
    - [x] Não, o valor vai direto para despesa no centro de custo
    - [ ] Só se o material tiver preço padrão

    Por quê: Compra para consumo não passa pelo estoque: vira despesa do centro de custo.

### Aula P4. Processos de negócio de ponta a ponta

**Chamado INC0050104 · Prioridade 4 · Suporte:** "O ticket diz que o problema é no O2C e não no P2P. O que são essas siglas e como eu sei de onde veio um documento?"

**Objetivo:** conhecer os grandes processos que atravessam o SAP e como os documentos se ligam entre si.

**Entenda:**

- **Procure to Pay (P2P), compra até o pagamento:** necessidade > requisição (interna) > pedido de compra (vai ao fornecedor) > entrada de mercadoria > conferência da fatura > pagamento.
- **Order to Cash (O2C), venda até o recebimento:** cotação > ordem de venda > entrega e saída de mercadoria > faturamento (nota para o cliente) > recebimento.
- **Plan to Produce:** o planejamento olha demanda e estoque e sugere comprar ou produzir; a ordem de produção consome matéria-prima e entrega produto acabado.
- **Record to Report (R2R):** os lançamentos de todas as áreas chegam à contabilidade, que fecha o período e gera balanço e resultado.
- Em todos eles cada etapa gera um **documento ligado ao anterior** (o "fluxo de documentos"). Para investigar, comece pelo documento que deu problema e siga a cadeia para trás e para frente.
- Termos que aparecem em qualquer processo: **lead time** (prazo do pedido à entrega), **estoque de segurança** (colchão contra atraso), **Incoterms** (quem paga frete e seguro, ex.: CIF e FOB), **conferência de três vias** (a fatura só é paga se bater com o pedido e com o recebimento).

**Leia:** Apostila dos Fundamentos, cap. 6. SAP: unidade 2 do [Executing Basic ERP Processes with SAP S/4HANA](https://learning.sap.com/courses/executing-basic-erp-processes-with-sap-s-4hana).

**Pratique:**

1. No papel, desenhe o P2P e o O2C da Alfa lado a lado, com quem faz cada passo (área que pede, compras, almoxarifado, vendas, expedição, contas a pagar, contas a receber).
2. No simulador, abra a `FB03`, escolha um documento com F4 e veja a **transação de origem**: ela diz de que processo o lançamento veio. Use **Documento original** para abrir o documento que o gerou.

**Confira:** em qual processo está o faturamento ao cliente? Por que seguir o fluxo de documentos ajuda num ticket?

**Resolução do chamado:** P2P (Procure to Pay) é o processo de compras, da necessidade ao pagamento do fornecedor; O2C (Order to Cash) é o de vendas, da ordem ao recebimento do cliente. Para saber de onde veio um documento, siga o fluxo: no lançamento contábil (`FB03`), a transação de origem e o botão Documento original levam ao documento que o gerou.

**Quiz:**

1. Em qual processo fica o faturamento ao cliente?
    - [ ] Procure to Pay
    - [x] Order to Cash
    - [ ] Record to Report

    Por quê: O O2C vai da ordem de venda ao recebimento, passando pela entrega e pelo faturamento.

2. Qual documento vai para o fornecedor no P2P?
    - [ ] Requisição de compra
    - [x] Pedido de compra
    - [ ] Ordem de venda

    Por quê: A requisição é interna; o pedido é o compromisso com o fornecedor.

3. Por que seguir o fluxo de documentos ajuda num ticket?
    - [x] Porque cada etapa gera um documento ligado ao anterior, e assim se acha onde o problema começou
    - [ ] Porque o SAP apaga documentos antigos
    - [ ] Porque só o último documento importa

    Por quê: A cadeia de documentos mostra o caminho do processo e em que etapa algo saiu errado.

### Aula P5. Fiscal brasileiro em uma aula

**Chamado INC0050105 · Prioridade 3 · Fiscal:** "A NF 4521 está com CFOP 2101. Está certo? O emitente é de outro estado."

**Objetivo:** entender os impostos e documentos fiscais que aparecem em toda operação com mercadoria no Brasil.

**Entenda:**

- **NF-e** (modelo 55) é o documento fiscal eletrônico de toda venda ou transferência de mercadoria, autorizado pela **Sefaz** antes de a mercadoria circular. Quem vende emite; quem compra recebe e registra a NF de entrada.
- **CFOP** (4 dígitos) diz a natureza da operação: começando com 1 = entrada dentro do estado, 2 = de outro estado, 3 = do exterior; 5, 6 e 7 = as saídas equivalentes. **NCM** (8 dígitos) classifica o produto e define alíquotas. **CST** diz a situação tributária de cada imposto.
- Impostos principais: **ICMS** (estadual, sobre circulação), **IPI** (federal, sobre produto industrializado), **PIS** e **COFINS** (federais, sobre faturamento), **ISS** (municipal, sobre serviços).
- **Crédito:** em muitas compras a empresa recupera o imposto pago (ex.: ICMS de matéria-prima). O SAP separa o imposto recuperável numa conta de imposto a recuperar e o não recuperável no custo.
- No SAP, os impostos nascem do **código de imposto** de cada item e das regras da localização Brasil (`J1BTAX`), e vão para a NF (`J1B3N`).

**Leia:** Apostila dos Fundamentos, cap. 7.

**Pratique:**

1. No simulador, abra a NF 4521 no `J1B3N` e ache CFOP, NCM e os impostos de cada item.
2. Para cada imposto, diga quem cobra (estado, União ou município).

**Confira:** o que diz um CFOP 2101? Por que o ICMS recuperável não entra no custo do material?

**Resolução do chamado:** Está certo. CFOP que começa com 1 é entrada de dentro do estado, com 2 é de outro estado e com 3 é do exterior; o 101 é compra para industrialização. Confira na J1B3N o CFOP, o NCM e os impostos do item. O chamado fecha quando você tiver aberto a NF.

**Quiz:**

1. O primeiro dígito 2 no CFOP de entrada indica:
    - [ ] Operação dentro do estado
    - [x] Operação com outro estado
    - [ ] Importação

    Por quê: 1 = estadual, 2 = interestadual, 3 = exterior (nas entradas).

2. Por que o ICMS recuperável de uma compra não entra no custo do material?
    - [x] Porque vira crédito: vai para uma conta de imposto a recuperar e abate o ICMS devido nas vendas
    - [ ] Porque o ICMS só vale para serviços
    - [ ] Porque o SAP ignora o ICMS

    Por quê: O imposto que a empresa recupera não é custo; o SAP o separa numa conta de imposto a recuperar.

3. O que decide quais impostos o SAP calcula em cada item?
    - [x] O código de imposto do item e as regras fiscais da localização Brasil
    - [ ] A cor da nota
    - [ ] O nome do usuário que lançou

    Por quê: O código de imposto, junto com as regras da J1BTAX, define o cálculo de cada imposto.

### Aula P6. Como funciona a prova C\_TS452 e como usar este curso para ela

**Chamado INC0050106 · Prioridade 4 · Você mesmo:** "Lembrete de carreira: marcar a prova C_TS452 e montar o plano de estudo com o simulado do app."

**Objetivo:** saber o que a prova cobra, em que formato, e como treinar.

**Entenda:**

- A certificação é **SAP Certified Associate - SAP S/4HANA Cloud Private Edition, Sourcing and Procurement (C\_TS452)**. Segundo a [página oficial](https://learning.sap.com/certifications/sap-certified-associate-sap-s-4hana-sourcing-and-procurement) (consultada em dezembro de 2026), é uma **avaliação baseada em sistema** de 3 horas, em inglês, com nota de corte de **76%**.
- A SAP está trocando as provas de múltipla escolha por **provas práticas**: você recebe tarefas para executar e configurar num sistema real, sem fiscal, e pode consultar documentação e IA ([regras de exame](https://learning.sap.com/helpcenter/certification-support/exam-essentials)). Ou seja: saber **fazer** no sistema pesa mais que decorar.
- Pesos oficiais por tema:

| Tema da prova | Peso | Onde está no curso |
| --- | --- | --- |
| Source to Pay Process | 21-30% | Aulas 3, 7, 8, 14, 19, 20 |
| Special Procurement Process | 11-20% | Aulas 12, 16 |
| Master Data | 11-20% | Aulas 4, 5, 6 |
| Source Determination | 11-20% | Aulas 6, 10 |
| Configuration | 11-20% | Aulas 8B, 11B, 13B, 21B e 28, e as tarefas de customizing do simulador |
| Contract Management | até 10% | Aula 9 |
| Inventory Management | até 10% | Aulas 14 a 18 |
| Materials Requirement Planning | até 10% | Aulas 13 e 13B |

- **Como treinar:** (1) faça as aulas em ordem; (2) use a aba **Simulados** do app: o simulado no formato e pesos da prova, o treino por tema e as tarefas práticas no simulador; (3) antes da prova, faça a jornada oficial [Implementing SAP S/4HANA Cloud Private Edition, Sourcing and Procurement](https://learning.sap.com/learning-journeys/implementing-sap-s-4hana-cloud-private-edition-sourcing-and-procurement), que tem sistema de prática da SAP.
- A prova é em inglês. Este glossário liga os termos do curso aos da prova:

| Português (SAP BR) | Inglês (prova) |
| --- | --- |
| Requisição de compra | Purchase requisition |
| Pedido de compra | Purchase order |
| Pedido de cotação / cotação | Request for quotation (RFQ) / quotation |
| Contrato / contrato básico | Contract / outline agreement |
| Programa de remessas | Scheduling agreement |
| Registro info para compras | Purchasing info record |
| Lista de opções de fornecimento | Source list |
| Cotização | Quota arrangement |
| Determinação da fonte de suprimento | Source determination |
| Estratégia de liberação | Release strategy |
| Organização de compras / grupo de compradores | Purchasing organization / purchasing group |
| Empresa / centro / depósito | Company code / plant / storage location |
| Entrada de mercadorias | Goods receipt |
| Saída de mercadorias | Goods issue |
| Transferência | Transfer posting / stock transfer |
| Tipo de movimento | Movement type |
| Revisão de faturas logística | Logistics invoice verification |
| Conta de compensação EM/EF | GR/IR clearing account |
| Preço médio móvel / preço padrão | Moving average price / standard price |
| Classe de avaliação | Valuation class |
| Categoria de classificação contábil | Account assignment category |
| Categoria de item | Item category |
| Consignação / subcontratação | Consignment / subcontracting |
| Ponto de reabastecimento | Reorder point |
| Faturamento de entrada de mercadorias | Evaluated receipt settlement (ERS) |
| Parceiro de negócios | Business partner |

**Confira:** qual tema tem mais peso na prova? O que muda no seu estudo quando a prova é prática?

**Resolução do chamado:** Abra a aba Simulados do app, faça o diagnóstico e anote os dois temas com menor acerto. Os temas de maior peso na C_TS452 são compras e gestão de estoques; foque neles primeiro. Feche este lembrete quando tiver a data da prova ou o plano anotado.

**Quiz:**

1. Qual o código da certificação de S/4HANA Sourcing and Procurement usada no curso?
    - [x] C_TS452
    - [ ] C_TS4FI
    - [ ] C_ACT

    Por quê: C_TS452 é a prova associada de S/4HANA Sourcing and Procurement.

2. Qual a melhor forma de usar o simulador para a prova?
    - [ ] Decorar os códigos de transação
    - [x] Fazer o processo inteiro e entender por que cada documento nasce
    - [ ] Só ler a apostila

    Por quê: As perguntas cobram processo e consequência, não só código de transação.

3. Quais temas pesam mais na prova?
    - [x] Compras e gestão de estoques
    - [ ] Debug ABAP
    - [ ] Folha de pagamento

    Por quê: O núcleo de procurement e inventory management concentra a maior parte das questões.

## Módulo 1. Fundamentos

### Aula 1. Navegar no SAP GUI

**Chamado INC0050201 · Prioridade 4 · Usuário novo (Compras):** "Ao abrir a ME23N a transação que eu estava usando fechou e perdi o que tinha digitado. Tem como abrir outra sem fechar a atual? E onde vejo de qual tabela vem o campo Fornecedor?"

**Objetivo:** abrir transações pelo código e pelo menu, usar `/n` e `/o`, achar a ajuda de campo e descobrir a tabela e o programa por trás de uma tela.

**Leia:** Apostila, cap. 1. SAP: unidade "Navigation in SAP S/4HANA" do curso [Business Processes in SAP S/4HANA Sourcing and Procurement](https://learning.sap.com/courses/business-processes-in-sap-s-4hana-sourcing-and-procurement) (S4500, 6h35).

**Pratique:**

1. No `SMEN`, abra Logística > Gestão de materiais > Compras > Pedido > `ME23N` pelo menu. Feche e abra de novo digitando `/nME23N`.
2. Exiba o pedido 4500000456. Clique no campo Fornecedor e aperte F1: anote tabela e campo (EKKO-LIFNR).
3. Vá em Sistema > Status e anote o nome do programa e da tela.
4. Abra `/oMMBE` para ter duas janelas ao mesmo tempo.
5. No S/4HANA o usuário de negócio quase sempre trabalha no **Fiori**. Abra `/n/UI2/FLP` (ou Logística > SAP Fiori) e use os apps Gerenciar pedidos de compra (F0842A), Estoque: material individual (F1076) e Lista de faturas de fornecedor (F1060A). Cada um mostra a transação de SAP GUI equivalente: quando o usuário mandar print de um app Fiori, é nela que você reproduz. No modo ECC o launchpad não existe.

**Confira:** qual a diferença entre `/n` e `/o`? Por que um consultor pede o F1 técnico num ticket?

**Resolução do chamado:** /n abre a transação na mesma janela (fecha a atual); /o abre numa janela nova. O F1 no campo e depois o botão de informação técnica mostram tabela e campo (EKKO-LIFNR). Sistema > Status mostra o programa e a tela. Mostre isso no simulador: ME23N do pedido 4500000456, F1 no fornecedor e /oMMBE.

**Quiz:**

1. Para abrir a MMBE numa janela nova, sem fechar a atual, digite:
    - [ ] /nMMBE
    - [x] /oMMBE
    - [ ] /iMMBE

    Por quê: /o = nova janela (modo). /n = mesma janela. /i fecha a janela atual.

2. Onde fica o fornecedor do pedido no banco de dados?
    - [ ] EKPO-LIFNR
    - [x] EKKO-LIFNR
    - [ ] EBAN-LIFNR

    Por quê: O fornecedor é do cabeçalho do pedido: tabela EKKO.

3. Para descobrir o programa e a tela que estão abertos, use:
    - [x] Sistema > Status
    - [ ] F4
    - [ ] Ctrl+S

    Por quê: Sistema > Status mostra transação, programa e número de tela, dado obrigatório em ticket técnico.

### Aula 2. Estrutura organizacional

**Chamado INC0050202 · Prioridade 3 · Planejamento:** "O PAR-M8 tem estoque no centro 1100, mas o centro 1200 diz que não tem nada. Os dois não são da mesma empresa? Por que não aparece junto?"

**Objetivo:** explicar mandante, empresa, centro, depósito, organização de compras e grupo de compradores, e como se ligam.

**Entenda (resumo da fonte oficial):** a SAP divide o ciclo de compras entre cinco áreas, cada uma com seu papel. O departamento usuário cria a requisição e confirma o recebimento. O planejamento (MRP) analisa estoque e necessidades e roda o MRP. Compras cria o pedido, manual ou automaticamente, e a folha de serviço. O almoxarifado acompanha o estoque e lança a entrada. A contabilidade lança a fatura e roda a autofaturação (ERS). Num ticket, saber qual área fez o passo diz com quem falar. Fonte: [Outlining a General Procurement Process](https://learning.sap.com/courses/business-processes-in-sap-s-4hana-sourcing-and-procurement/outlining-a-general-procurement-process_dfbc33f8-72f1-4d30-a4cd-bd63d48d7a70), SAP Learning.

**Leia:** Apostila, cap. 2. SAP: unidade "Processes and Enterprise Structure in Procurement" do S4500.

**Pratique:**

1. No `MMBE`, consulte o PAR-M8 e identifique empresa 1000, centros 1100 e 1200 e seus depósitos.
2. No `ME23N` do pedido 4500000456, ache na aba Dados organizacionais a org. de compras, o grupo de compradores e a empresa.
3. Desenhe no papel a árvore da Alfa e compare com o diagrama do cap. 2.

**Confira:** um centro pode pertencer a duas empresas? Uma org. de compras pode atender vários centros?

**Resolução do chamado:** Os dois centros pertencem à empresa 1000, mas estoque é controlado por centro e depósito. Na MMBE aparecem os níveis empresa > centro > depósito. Para usar o estoque do 1100 no 1200 é preciso transferir (aula 16). Mostre a MMBE do PAR-M8 e a aba Dados organizacionais do pedido na ME23N.

**Quiz:**

1. Um centro pode pertencer a duas empresas?
    - [ ] Sim
    - [x] Não, cada centro é de uma única empresa
    - [ ] Só no S/4HANA

    Por quê: Centro > empresa é 1:1. Uma empresa pode ter vários centros.

2. Onde o estoque físico é controlado em quantidade?
    - [ ] Na empresa
    - [x] No centro e depósito
    - [ ] Na organização de compras

    Por quê: Quantidade fica por centro/depósito (MARD); valor por área de avaliação, normalmente o centro.

3. Uma organização de compras pode atender vários centros?
    - [x] Sim
    - [ ] Não
    - [ ] Só se forem de empresas diferentes

    Por quê: A organização de compras é atribuída aos centros que ela atende, podendo ser vários.

### Aula 3. O ciclo P2P inteiro

**Chamado INC0050203 · Prioridade 3 · Contas a pagar:** "Recebemos a NF do fornecedor 200150 de 500 parafusos M8, mas não acho pedido nem entrada no sistema. Podem verificar se o processo foi feito?"

**Objetivo:** fazer uma compra do começo ao fim e saber que documento e lançamento contábil nasce em cada etapa.

**Entenda (resumo da fonte oficial):**

- **Seis etapas:** necessidade (requisição, manual ou pelo MRP) > fonte de suprimento (pedidos anteriores, contratos, info records, cotações) > pedido > entrada de mercadoria (ou folha de serviço, para serviços) > fatura > pagamento. O pagamento é do FI, não do MM.
- **Pedido de estoque:** só se pede material para estoque se ele tiver mestre de material. O pedido copia do mestre a unidade, a descrição, o grupo de mercadorias e o texto, e do fornecedor o endereço e o pagamento. Cada pedido gera uma mensagem de saída (impressão, e-mail ou EDI), ao gravar ou depois.
- **Entrada:** com referência ao pedido, o sistema propõe os itens em aberto. Nasce um documento de material (material, quantidade, centro, depósito) e, se o movimento é valorizado, um documento contábil. O histórico do pedido é atualizado e o comprador vê o que falta entregar.
- **Fatura:** lançada contra o pedido e/ou a entrada. O sistema propõe fornecedor, condição de pagamento, quantidade e valor esperado. Diferenças de preço ou quantidade geram aviso e, conforme a configuração, bloqueio para pagamento. Nascem um documento de fatura e um contábil.

Fontes: lições [Outlining a General Procurement Process](https://learning.sap.com/courses/business-processes-in-sap-s-4hana-sourcing-and-procurement/outlining-a-general-procurement-process_dfbc33f8-72f1-4d30-a4cd-bd63d48d7a70), [Creating a Purchase Order for Stock Material](https://learning.sap.com/courses/business-processes-in-sap-s-4hana-sourcing-and-procurement/creating-a-purchase-order-for-stock-material_d01052af-3055-4481-92cb-200e70de19f4), [Posting a Goods Receipt for Stock Material](https://learning.sap.com/courses/business-processes-in-sap-s-4hana-sourcing-and-procurement/posting-a-goods-receipt-for-stock-material_ed2c23f1-b874-4f21-8b87-f6063bde0dd4) e [Entering an Invoice for Stock Material](https://learning.sap.com/courses/business-processes-in-sap-s-4hana-sourcing-and-procurement/entering-an-invoice-for-stock-material_c5215178-39f9-4023-8c54-2a8976f9566a), SAP Learning.

**Leia:** Apostila, cap. 4. SAP: unidade "Plain Procurement Process" do S4500 e a jornada [Procurement Process Overview](https://learning.sap.com/learning-journeys/introducing-procurement-processes) (5h41).

**Pratique:**

1. `ME51N`: requisição de 500 UN de PAR-M8, centro 1100.
2. `ME21N`: pedido com referência à requisição, fornecedor 200150.
3. `MIGO` A01, movimento 101: entrada total do pedido.
4. `MIRO`: fatura do valor exato do pedido.
5. `ME23N`, aba Histórico do pedido: confira a entrada e a fatura ligadas.

**Confira:** quais contas a entrada debita e credita? O que zera a conta GR/IR?

**Resolução do chamado:** Falta o processo inteiro. O certo é: requisição (ME51N) > pedido com referência (ME21N) > entrada 101 (MIGO) > fatura (MIRO), e conferir no histórico do pedido (ME23N). Faça o ciclo no simulador com 500 UN de PAR-M8 no centro 1100 e fornecedor 200150. O chamado fecha quando houver um pedido seu com entrada e fatura lançadas.

**Quiz:**

1. Qual a ordem correta do P2P?
    - [ ] Pedido > requisição > fatura > entrada
    - [x] Requisição > pedido > entrada > fatura > pagamento
    - [ ] Entrada > pedido > fatura

    Por quê: Necessidade, pedido, entrada, fatura e pagamento.

2. Onde se vê a entrada e a fatura ligadas ao pedido?
    - [x] ME23N, aba Histórico do pedido
    - [ ] MMBE
    - [ ] ME5A

    Por quê: O histórico do pedido (tabela EKBE) mostra entradas e faturas.

3. Que documento nasce na MIRO?
    - [ ] Documento de material
    - [x] Documento de faturamento e documento contábil
    - [ ] Requisição

    Por quê: A MIRO gera o documento de fatura (RBKP/RSEG) e o contábil.

## Módulo 2. Dados mestres

### Aula 4. Mestre de material

**Chamado INC0050204 · Prioridade 3 · Compras (centro 1100):** "Preciso comprar um item de escritório que não tem cadastro e o grupo de compradores do material novo está errado. Podem cadastrar e corrigir?"

**Objetivo:** criar e consultar material, entender visões, tipo de material, grupo de mercadorias e campos que afetam compras, MRP e avaliação.

**Entenda (resumo da fonte oficial):**

- **Visões:** Dados básicos (texto, unidade básica, peso), Vendas, Compras (grupo de compradores, tolerâncias de entrega, unidade do pedido), MRP (estoque de segurança, prazo, tipo de MRP), Contabilidade (controle de preço, preço de avaliação), Depósito e Previsão.
- **Status de atualização:** cada visão marca um status. Compras é o **E**, exigido para criar pedido. Material com estoque valorizado precisa também do **B** (Contabilidade). `MM50` mostra visões faltando.
- **Níveis:** dados de mandante (grupo de mercadorias, descrição, unidade básica) valem em todo lugar. A maior parte dos dados de compras fica no **centro** (grupo de compradores, pedido automático permitido, lista de fontes obrigatória).
- **Tipo de material** (obrigatório, configurado na `OMS2`) controla numeração, telas, visões possíveis, suprimento interno ou externo, se atualiza quantidade e valor, e as classes de avaliação. Só muda sem estoque e sem documentos abertos (`MMAM`). Exemplos: **ROH** matéria-prima; **NLAG** não estocável, vira consumo na entrada; **UNBW** atualiza quantidade mas não valor; **SERV** serviço.

Fonte: [Criação de registros mestre de materiais para compras](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/criacao-de-registros-mestre-de-materiais-para-compras_a351f345-c866-45dd-835f-db467ba97259_pt-BR), SAP Learning, em português.

**Leia:** Apostila, cap. 3.1. SAP: unidade "Master Data in Procurement" do S4500 e unidade 1 do [Purchasing in SAP S/4HANA | BR](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br) (S4520, em português, 14h35).

**Pratique:**

1. `MM03` do PAR-M8: percorra as visões Dados básicos, Compras, MRP 1 e Contabilidade 1. Anote classe de avaliação, controle de preço (S ou V) e preço.
2. `MM01`: crie um material novo de consumo (tipo NLAG ou similar) para o centro 1100, só com visões Dados básicos e Compras.
3. `MM02`: mude o grupo de compradores do material novo.
4. `MM60`: liste os materiais criados hoje.

**Confira:** por que um material sem visão Contabilidade não aceita entrada valorizada? O que muda entre preço S e V?

**Resolução do chamado:** Crie o material na MM01 (tipo de consumo, visões Dados básicos e Compras) e corrija o grupo de compradores na MM02. Em produção isso costuma ser da equipe de dados mestres; o suporte orienta e confere. O chamado fecha quando você tiver criado e modificado um material no simulador.

**Quiz:**

1. Por que um material sem a visão Contabilidade não aceita entrada valorizada?
    - [x] Porque não tem classe de avaliação nem preço
    - [ ] Porque falta a visão MRP
    - [ ] Porque o centro está bloqueado

    Por quê: Sem visão Contabilidade 1 não há classe de avaliação (conta) nem preço para valorizar.

2. Qual transação modifica um material?
    - [ ] MM01
    - [x] MM02
    - [ ] MM03

    Por quê: MM01 cria, MM02 modifica, MM03 exibe.

3. O que o tipo de material controla?
    - [x] Visões possíveis, numeração e se é valorizado em quantidade e valor
    - [ ] O fornecedor fixo
    - [ ] A data de remessa

    Por quê: O tipo (ex.: ROH, NLAG) define visões, numeração e atualização de quantidade/valor.

### Aula 5. Fornecedor (Business Partner)

**Chamado INC0050205 · Prioridade 3 · Fiscal:** "Preciso confirmar o CNPJ e a condição de pagamento do fornecedor 200150, e me disseram que no S/4 não existe mais XK03. Como consulto?"

**Objetivo:** entender o fornecedor no ECC (`XK0x`) e no S/4 (`BP` com papéis), e os campos fiscais do Brasil.

**Entenda (resumo da fonte oficial):**

- No S/4 o fornecedor é um **parceiro de negócios (BP)**. O BP guarda os dados básicos (nome, endereço, banco, CNPJ) e, conforme as **funções** atribuídas, vira fornecedor e/ou cliente. O registro de fornecedor clássico é criado em segundo plano.
- **Funções:** FLVN00 = Fornecedor FI (dados da empresa); FLVN01 = Fornecedor (dados de compras). Se um campo é obrigatório numa função, a obrigatoriedade prevalece.
- **Agrupamento** define a faixa de numeração e o grupo de contas do fornecedor. Existe agrupamento para fornecedor ocasional.
- **Três níveis de dados:** geral (mandante: endereço, banco); contábil (empresa: conta de reconciliação, retenção, forma de pagamento); compras (org. de compras: moeda, Incoterms, funções do parceiro, esquema do fornecedor).
- A integração BP/fornecedor se configura no IMG em "Sincronização de dados mestre" (o famoso CVI). É ali que se decide se BP e fornecedor têm o mesmo número. Tabela do BP: `BUT000`.

Fonte: [Criar parceiros de negócios](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/criar-parceiros-de-negocios_f0dda63a-1345-43ea-a099-8acffd527870_pt-BR), SAP Learning.

**Leia:** Apostila, cap. 3.2. SAP: lição "Creating Business Partners" do S4520 | BR.

**Pratique:**

1. `XK03` do 200150: ache CNPJ (STCD1), condição de pagamento e conta de reconciliação.
2. `BP` \[S/4\]: exiba o mesmo parceiro e veja os papéis FLVN00 e FLVN01.
3. ECC: em Configurações > Simulador, troque o sistema para ECC 6.0 e crie um fornecedor na `XK01` (deixe o número em branco: numeração interna). Depois volte para o S/4HANA e tente a `XK01` de novo: ela leva para a BP.

**Confira:** em que papel do BP fica a org. de compras? E a empresa?

**Resolução do chamado:** No ECC a XK03 mostra o fornecedor. No S/4HANA o fornecedor é um Business Partner (BP) com papéis: FLVN00 (dados de compras, org. de compras) e FLVN01 (dados da empresa: conta de reconciliação, pagamento). O CNPJ fica nos números fiscais (STCD1). No simulador, abra as duas e feche o chamado com os dados.

**Quiz:**

1. Em que papel do BP ficam os dados da organização de compras?
    - [x] FLVN00
    - [ ] FLVN01
    - [ ] FLCU00

    Por quê: FLVN00 = fornecedor (compras). FLVN01 = fornecedor (contabilidade financeira).

2. Onde fica a conta de reconciliação do fornecedor?
    - [x] Nos dados da empresa (LFB1 / papel FLVN01)
    - [ ] Nos dados gerais (LFA1)
    - [ ] No info record

    Por quê: É por empresa: dados de contabilidade do fornecedor.

3. O CNPJ do fornecedor fica no campo:
    - [x] STCD1
    - [ ] LIFNR
    - [ ] KTOKK

    Por quê: STCD1 é o número fiscal 1, usado para CNPJ no Brasil.

### Aula 6. Info record, lista de fontes e condições

**Chamado INC0050206 · Prioridade 2 · Compras:** "O pedido que criei hoje para o PAR-M8 veio com preço antigo (0,45) e o fornecedor já cobra 0,48 desde este mês. De onde o SAP tira esse preço?"

**Objetivo:** saber de onde vem o preço do pedido e como o SAP escolhe o fornecedor.

**Entenda (resumo da fonte oficial):**

- **Info record** liga material (ou grupo de mercadorias) a fornecedor. Dados gerais ficam no mandante; condições, controle e textos ficam na org. de compras ou na org. de compras + centro (o nível de centro precisa ser permitido no customizing). Guarda preço e condições, material do fornecedor, prazo previsto, tolerâncias e o último pedido.
- O pedido grava dados no info record se o indicador **AtualizInfo** estiver marcado, mas nunca cria ou altera condições. Relatórios: `ME1L`, `ME1M`, `ME1W`; histórico de preço `ME1P`.
- **Condições** são preços, descontos, sobretaxas e frete. Em info record e contrato são dependentes do tempo (têm validade); no pedido, não.
- **Esquema de cálculo** define preço bruto, líquido e efetivo, a ordem dos tipos de condição e subtotais. O padrão de compras é **RM0000**. O esquema do fornecedor vem do campo "grupo de esquema do fornecedor" nos dados de compras do BP. **PB00** é o preço bruto por quantidade.

Fontes: [Trabalhar com registros info para compras](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/trabalhar-com-registros-info-para-compras_b9e65ec3-562e-47d4-b781-e2924885cd96_pt-BR) e [Análise dos fundamentos da determinação do preço](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/analise-dos-fundamentos-da-determinacao-do-preco_de4cbff7-ca39-49c6-bda5-2431082f57b9_pt-BR), SAP Learning.

**Leia:** Apostila, cap. 3.3 a 3.5. SAP: unidades 2 e 3 do S4520 | BR (fontes de suprimento, condições e determinação da fonte).

**Pratique:**

1. `ME13`: exiba o info record PAR-M8 × 200150 e anote o preço e o código de imposto.
2. `ME11`: crie um info record para o material da aula 4 com outro preço.
3. `ME12`: altere o preço com validade a partir do mês que vem.
4. `ME01`: crie lista de fontes deixando 200150 como fornecedor fixo.
5. `ME21N`: crie pedido sem informar preço e veja de onde ele veio (item > aba Condições).

**Confira:** se existem info record e contrato para o mesmo material, qual o SAP propõe?

**Resolução do chamado:** O preço proposto vem do info record (material x fornecedor x org. de compras), ou de um contrato se houver. Confira na ME13, ajuste na ME12 com validade nova e crie um pedido para ver o preço novo na aba Condições. O chamado fecha quando você tiver exibido e criado/alterado um info record.

**Quiz:**

1. Qual transação exibe um info record?
    - [ ] ME11
    - [ ] ME12
    - [x] ME13

    Por quê: ME11 cria, ME12 modifica, ME13 exibe.

2. Para mudar o preço só a partir do mês que vem, você:
    - [ ] Altera o preço antigo
    - [x] Cria nova validade nas condições do info record
    - [ ] Muda o pedido

    Por quê: Condições têm validade; uma validade nova mantém o histórico.

3. Um fornecedor fixo na lista de fontes faz o quê?
    - [ ] Bloqueia o fornecedor
    - [x] É proposto como fonte nas requisições e pedidos do material
    - [ ] Muda o preço

    Por quê: A lista de fontes (ME01, tabela EORD) define fornecedores permitidos e o fixo.

## Módulo 3. Compras

### Aula 7. Requisição de compra e classificação contábil

**Chamado INC0050207 · Prioridade 3 · Administrativo:** "Pedi papel A4 pelo sistema sem código de material e a requisição foi para o estoque. Não era para ir para o meu centro de custo?"

**Objetivo:** criar requisições para material de estoque e de consumo, e entender a categoria de classificação contábil (K = centro de custo, F = ordem, A = imobilizado, em branco = estoque).

**Entenda (resumo da fonte oficial):** material de consumo não precisa de mestre. O item de texto livre exige texto breve, grupo de mercadorias e unidade. Para consumo direto, o item precisa de **categoria de classificação contábil**, que define o objeto que recebe o custo: K centro de custo, P projeto (PEP), C ordem de cliente, F ordem, A imobilizado. Na entrada e/ou na fatura, o valor é debitado na conta de consumo do item e o objeto é atualizado; o estoque normalmente não muda. Fonte: [Creating a Purchase Order for Consumable Material](https://learning.sap.com/courses/business-processes-in-sap-s-4hana-sourcing-and-procurement/creating-a-purchase-order-for-consumable-material_ef18e834-009e-4b76-a138-8134b7f7bd53), SAP Learning.

**Leia:** Apostila, cap. 4, etapa 1. SAP: unidades "Stock Material Compared with Consumable Material" do S4500.

**Pratique:**

1. `ME51N`: requisição de PAR-M8 para estoque (sem classificação).
2. `ME51N`: requisição de material de escritório sem código de material, texto breve "Papel A4", grupo de mercadorias, classificação K e um centro de custo.
3. `ME52N`: mude a quantidade da primeira requisição.
4. `ME5A`: liste as requisições abertas do centro 1100.

**Confira:** por que a entrada de um item K não aumenta estoque? Para onde vai o custo?

**Resolução do chamado:** Material de consumo sem código deve ter categoria de classificação contábil K e o centro de custo. Sem categoria, o item é de estoque. Corrija a requisição na ME52N (ou crie de novo na ME51N com K) e mostre na ME5A as requisições abertas. O chamado fecha quando você tiver criado e modificado requisições.

**Quiz:**

1. Categoria de classificação K significa:
    - [x] Centro de custo
    - [ ] Ordem
    - [ ] Imobilizado

    Por quê: K = centro de custo, F = ordem, A = imobilizado, em branco = estoque.

2. Por que a entrada de um item K não aumenta o estoque?
    - [x] Porque vai direto para consumo (despesa) no centro de custo
    - [ ] Porque fica bloqueado
    - [ ] Porque a MIGO não aceita

    Por quê: O valor é lançado como despesa no objeto de custo informado.

3. Qual transação lista requisições abertas?
    - [x] ME5A
    - [ ] ME23N
    - [ ] MB51

    Por quê: ME5A lista requisições com filtros como centro e status.

### Aula 8. Pedido de compra a fundo

**Chamado INC0050208 · Prioridade 3 · Comprador:** "O fornecedor pediu para entregar o pedido mais tarde. Mudei a data, mas o gerente quer saber quem mudou e quando. Onde vejo isso?"

**Objetivo:** dominar as abas do `ME21N` (cabeçalho, item, condições, fatura, entrega, histórico), tipos de documento (NB, UB, FO) e saída de mensagens.

**Leia:** Apostila, cap. 4, etapa 2. SAP: unidade "Advanced Transactions in Procurement" do S4500.

**Pratique:**

1. `ME21N`: pedido NB com dois itens, um de estoque e outro K. Use o botão Verificar antes de gravar e leia as mensagens.
2. `ME22N`: mude a data de remessa e veja o log de modificações (Ambiente > Modificações no cabeçalho).
3. `ME9F`: reemita a mensagem do pedido.
4. `ME2L` e `ME2M`: encontre o pedido por fornecedor e por material. `ME2N` por número.

**Confira:** onde fica o código de imposto do item? O que bloqueia a gravação de um pedido sem preço?

**Resolução do chamado:** Mude a data de remessa na ME22N e abra Ambiente > Modificações no cabeçalho: o log mostra campo, valor antigo, novo, usuário e data (tabelas CDHDR/CDPOS). O chamado fecha quando você tiver criado e modificado um pedido no simulador.

**Quiz:**

1. Onde se vê quem modificou um pedido?
    - [x] Ambiente > Modificações (CDHDR/CDPOS)
    - [ ] MB51
    - [ ] SU53

    Por quê: Os documentos de modificação ficam em CDHDR (cabeçalho) e CDPOS (itens).

2. O tipo de documento UB é:
    - [x] Pedido de transferência entre centros
    - [ ] Pedido normal
    - [ ] Contrato

    Por quê: NB = normal, UB = transferência (STO), FO = pedido limite.

3. Onde fica a data de remessa do item?
    - [ ] EKKO
    - [x] EKET (divisões)
    - [ ] EKBE

    Por quê: Datas e quantidades de entrega ficam nas divisões, tabela EKET.

### Aula 8B. Configurar o pedido: seleção de campos e esquema de cálculo

**Chamado INC0050242 · Prioridade 3 · Compras:** "Desde a mudança de ontem, o pedido NB não grava sem depósito e o grupo de mercadorias ficou cinza na alteração. Além disso, o fornecedor 200150 começou a cobrar frete de 2% e o pedido não mostra. Quem mexeu e onde?"

**Objetivo:** saber de onde vem o status de cada campo do pedido (obrigatório, opcional, exibir, oculto) e de onde vem o preço líquido, para responder chamados de "campo sumiu" e "preço errado" sem chutar.

**Entenda (resumo da fonte oficial):**

- **Seleção de campos**: cada campo do documento de compras tem um de quatro status: oculto, só exibição, entrada obrigatória ou entrada opcional. Várias **chaves de seleção** valem ao mesmo tempo: a do **tipo de documento** (ex.: `NBF` para o NB, `UBF` para o UB, que esconde preço e unidade de preço), a da **transação** (`ME21N`, `ME22N`), a da atividade (`AKTH` criar, `AKTV` modificar, `AKTA` exibir), a da categoria de item (ex.: `PT3F` subcontratação em pedido) e a da autorização de preço do comprador (parâmetro `EFB`).
- **A mais restritiva vence**: oculto > exibir > obrigatório > opcional. Exemplo oficial: o grupo de mercadorias é opcional em `ME21N`, `AKTV` e `NBF`, mas obrigatório em `PT0F`; no pedido, fica obrigatório.
- O lugar no customizing é "Definir layout de tela no nível do documento" (`OMF4` no pedido). O tipo de documento aponta para a sua chave (tabela `T161`).
- **Esquema de cálculo** agrupa os tipos de condição que formam o preço, na ordem e com subtotais. O padrão de compras é **RM0000**; **PB00** é o preço bruto. O esquema usado vem do **grupo de esquema do fornecedor** (dados de compras do BP) combinado com o da organização de compras.
- **Registros de condição** (descontos, fretes) gerais do fornecedor se mantêm na `MEKE`/`MEK1`. No info record e no contrato as condições têm validade; no pedido, não.

Fontes: [Configurar a seleção de campos nos documentos de compras](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/setting-up-field-selection-in-purchasing-documents) e [Análise dos fundamentos da determinação do preço](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/analyzing-price-determination-basics), SAP Learning.

**Leia:** Apostila, cap. 4. SAP: unidade "Customizing selecionado" e "Determinação de preço" do S4520 | BR.

**Pratique:**

1. `OMF4`: veja as chaves `NBF`, `UBF`, `ME21N` e `ME22N`. No simulador, a visão `V_T161F` (SPRO, Compras > Pedido) mostra qual chave cada tipo de documento usa.
2. Na chave `NBF`, deixe o **Depósito** como obrigatório e grave. Crie na `ME21N` um pedido NB sem depósito e leia a mensagem: ela diz qual chave obrigou o campo.
3. Na chave `ME22N`, deixe o **Grupo de mercadorias** como "Exibir". Abra o pedido 4500000456 na `ME22N` (campo cinza) e confira que na `ME21N` ele continua editável. Volte as duas chaves ao padrão.
4. `M/08`: abra o esquema RM0000 e anote em que passo entram PB00, RA01 e FRB1. `OMFJ`: veja qual grupo de esquema do fornecedor leva ao ZM0001 (o que tem frete FRA1).
5. `MEK1`: crie um desconto RA01 de 3% para 200150 / PAR-M8. Crie um pedido sem preço: o preço vem do info record e a aba **Condições** do item mostra PB00, RA01 e o líquido menor.

**Confira:** um campo está "obrigatório" na chave do tipo de documento e "exibir" na chave da transação. Como ele aparece na tela? E se o usuário disser que o preço do pedido "veio errado", o que você abre primeiro?

**Resolução do chamado:** Os dois sintomas são customizing, não erro do usuário. O depósito obrigatório e o grupo cinza vêm da seleção de campos (`OMF4`): a chave `NBF` do tipo NB e a chave da transação `ME22N`; vale sempre o status mais restritivo. O frete de 2% depende do esquema: o fornecedor precisa do grupo de esquema que leva ao ZM0001 (`OMFJ`) e de um registro de condição. Quem mexeu aparece no log de customizing (`SCU3`) e na request. O chamado fecha quando você tiver gravado uma mudança na `OMF4` e criado um pedido com mais de uma condição no preço.

**Quiz:**

1. A chave do tipo de documento deixa um campo obrigatório e a da transação deixa o mesmo campo oculto. O que aparece?
    - [ ] Obrigatório
    - [x] Oculto
    - [ ] Opcional

    Por quê: Vale o mais restritivo: oculto > exibir > obrigatório > opcional.

2. Por que no pedido UB (transferência) não aparecem preço e unidade de preço?
    - [x] A chave de seleção UBF do tipo UB esconde esses campos
    - [ ] Falta registro info
    - [ ] O usuário não tem autorização

    Por quê: Cada tipo de documento aponta para uma chave de seleção; a UBF oculta preço.

3. Qual é o esquema de cálculo padrão de compras e de onde vem o esquema de um fornecedor?
    - [x] RM0000; do grupo de esquema nos dados de compras do fornecedor
    - [ ] PB00; do info record
    - [ ] RM0000; do tipo de material

    Por quê: PB00 é o tipo de condição do preço bruto. O esquema é determinado pelo grupo de esquema do fornecedor (e o da org. de compras).

### Aula 8C. Saída do pedido e modificação em massa

**Chamado INC0050246 · Prioridade 2 · Compras:** "Três fornecedores ligaram hoje dizendo que não receberam pedidos da semana passada. E a área fiscal pediu para trocar o código de imposto de todos os pedidos em aberto da Ferragens Modelo. Dá para fazer isso sem abrir pedido por pedido?"

**Objetivo:** seguir o pedido do momento em que é gravado até o e-mail sair do SAP, achar onde ele parou e fazer uma mudança em vários pedidos de uma vez, com log.

**Entenda:**

- **Determinação de mensagens.** Ao gravar o pedido, o SAP procura um **registro de condição** do tipo de mensagem `NEU` para o fornecedor e a org. de compras (`MN04`). O registro diz o **meio** (1 impressão, 5 envio externo/e-mail) e o **momento** (4 = enviar ao gravar). Sem registro, o pedido simplesmente não gera mensagem, e ninguém percebe até o fornecedor reclamar. O customizing (tipos de mensagem, esquema `RMBEF1`, requisito "só pedido liberado") fica na `NACE`.
- **Processar a mensagem.** A `ME9F` lista os pedidos com mensagem e processa as pendentes. "Processada com sucesso" quer dizer que a mensagem foi gerada, não que o e-mail chegou.
- **A fila de envio.** O e-mail vai para o SAPconnect. A `SOST` mostra cada envio com status: amarelo (na fila), verde (entregue ao servidor de e-mail), vermelho (erro). Fila parada quase sempre é o nó SMTP inativo ou o job de envio parado, na `SCOT`, que em produção é do time Basis.
- **Modificação em massa.** A `MEMASSPO` troca um campo (código de imposto, data de remessa, grupo de compradores) em vários pedidos e devolve um log item a item. Item já faturado não aceita troca de código de imposto. Antes de rodar, levante o impacto na `ME80FN`, que filtra pedidos por qualquer combinação de critérios. Na reforma tributária é assim que se atualiza o código de imposto dos pedidos abertos depois de uma entrega fiscal.
- **Onde fica.** Mensagens geradas: tabela `NAST`. Registro de condição: `B025`/`NACH`. Envios: `SOOD`/`SOES`. Modificações: `CDHDR`/`CDPOS`.
- **ECC e S/4HANA.** A determinação clássica (tabela `NAST`) é o padrão no S/4HANA on-premise; o Output Management novo é o padrão na nuvem e fica inativo on-premise. A ativação é por objeto, então os dois podem conviver, e na conversão de um ECC a recomendação é manter o NAST.

Fonte: [Controlling the Output of Messages in Purchasing](https://learning.sap.com/courses/cross-functional-customizing-in-sap-s-4hana-materials-management/controlling-the-output-of-messages-in-purchasing), SAP Learning (sem versão em português). A `SOST`/`SCOT` vem da documentação do SAPconnect.

**Leia:** Apostila, cap. 12.7.

**Pratique:**

1. `NACE`: veja na aplicação EF o tipo `NEU`, o esquema `RMBEF1` e o requisito de pedido liberado.
2. `MN05`: veja quais fornecedores têm registro `NEU`. Repare que o 200170 não tem.
3. `ME9F`: o pedido 4500000894 aparece "sem mensagem". Crie o registro do 200170 na `MN04` (meio 5, momento 4) e processe o pedido de novo.
4. `SOST`: o pedido 4500000893 está amarelo. Tente enviar e leia o erro. Ative o nó na `SCOT` e envie de novo pela `SOST`.
5. `ME80FN`: liste os pedidos do fornecedor 200170 e anote o código de imposto (coluna IVA).
6. `MEMASSPO`: troque a data de remessa (ou o código de imposto) dos pedidos do 200170 e leia o log. Confira a mudança na `ME23N` (Ambiente > Modificações).

**Confira:** a `ME9F` diz "processada com sucesso" e o fornecedor jura que não recebeu. Qual é a próxima transação? E se o pedido nem aparece com mensagem?

**Resolução do chamado:** Os pedidos que "não chegaram" se dividem em dois casos. Fornecedor sem registro `NEU` na `MN04` nunca gera mensagem: crie o registro e processe na `ME9F`. Mensagem gerada mas parada na `SOST` em amarelo é o SAPconnect: nó SMTP inativo na `SCOT` (Basis), depois de ativo envie pela `SOST`. Para o código de imposto, levante os pedidos na `ME80FN` e troque na `MEMASSPO`, lendo o log, porque item já faturado não muda. O chamado fecha quando você tiver criado um registro na `MN04`, enviado um e-mail pela `SOST` e gravado uma modificação em massa.

**Quiz:**

1. O pedido do fornecedor 200170 não aparece com mensagem na ME9F. Causa mais provável?
    - [x] Falta registro de condição NEU para o fornecedor na MN04
    - [ ] O nó SMTP está inativo
    - [ ] O fornecedor está bloqueado

    Por quê: Sem registro de condição a determinação não acha mensagem nenhuma. Nó SMTP inativo deixa o e-mail amarelo na SOST, mas a mensagem existe.

2. Na SOST o e-mail do pedido está amarelo. O que isso quer dizer?
    - [ ] O fornecedor recebeu e não abriu
    - [x] O e-mail está na fila do SAP e ainda não saiu
    - [ ] O e-mail voltou com erro

    Por quê: Amarelo = aguardando envio. Verde = entregue ao servidor de e-mail; vermelho = erro.

3. Por que a MEMASSPO recusou trocar o código de imposto de um item?
    - [ ] Falta autorização na SU53
    - [x] O item já foi faturado
    - [ ] O pedido não foi liberado

    Por quê: Depois da fatura, o código de imposto do item fica travado; o log da modificação em massa mostra item a item o que não mudou.

### Aula 9. Contratos e programas de remessa

**Chamado INC0050209 · Prioridade 3 · Compras:** "Temos contrato com o 200150 para o PAR-M8, mas os pedidos não estão abatendo do contrato. Como sei quanto já foi consumido?"

**Objetivo:** saber quando usar contrato de quantidade, contrato de valor e programa de remessa, e como liberar contra eles.

**Entenda (resumo da fonte oficial):**

- **Contrato** é acordo de longo prazo com prazo e volume ou valor total, sem datas de entrega. **MK** (quantidade) se cumpre ao atingir a quantidade-alvo de cada item; **WK** (valor) ao atingir o valor fixado no cabeçalho. Cada pedido com referência ao contrato é uma **solicitação** (release order), registrada na documentação de liberação com quantidade/valor já usados e saldo.
- No contrato de consumo, a classificação pode ser **U** (desconhecida) e ser definida só no pedido. Contrato central vale para todos os centros da org. de compras; para bloquear um centro, use a lista de fontes dele.
- **Programa de remessas** é sempre por centro. Em vez de um pedido por entrega, um único documento recebe **divisões** (data + quantidade), que o MRP pode gerar sozinho se o material tem suprimento externo (F) e o planejamento permite. Não aceita classificação U.
- Transações: `ME31K/32K/33K`, `ME31L/32L/33L`, `ME38/ME39` (divisões), relatórios `ME3L`, `ME3M`, `ME80RN`. Excesso de quantidade ou valor gera aviso, que pode virar erro.

Fontes: [Trabalho com contratos](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/trabalho-com-contratos_ac451c0a-e9ad-44f0-b7dd-13b415097f43_pt-BR) e [Trabalhando com programas de remessas](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/trabalhando-com-programas-de-remessas_d4bad6de-390d-4d72-8e24-9edb4852d1a1_pt-BR), SAP Learning.

**Leia:** Apostila, cap. 10.1. SAP: unidade 2 do S4520 | BR ("Fontes de suprimento e condições").

**Pratique:**

1. `ME31K`: contrato de quantidade (MK) de 10.000 UN de PAR-M8 com 200150 por 12 meses. Para comparar, exiba no ME33K o contrato pronto 4600000010.
2. `ME21N`: pedido com referência ao contrato. Confira em `ME33K` a quantidade liberada.
3. `ME31L`: programa de remessa; `ME38`: inclua as divisões de entrega. Exemplo pronto: programa 5500000010.

**Confira:** qual a diferença entre contrato e programa de remessa para quem recebe a mercadoria?

**Resolução do chamado:** O pedido só abate do contrato se for criado com referência a ele (número do contrato no item). Na ME33K, a quantidade liberada mostra o que já foi pedido contra o contrato 4600000010. Crie um pedido com referência e confira. Para entregas programadas, o programa de remessa (ME31L + divisões na ME38) é a alternativa.

**Quiz:**

1. Contrato de quantidade é o tipo:
    - [x] MK
    - [ ] WK
    - [ ] LP

    Por quê: MK = quantidade, WK = valor, LP = programa de remessa.

2. Para um pedido abater do contrato ele precisa:
    - [x] Ter referência ao contrato no item
    - [ ] Ter o mesmo fornecedor
    - [ ] Ser do mesmo mês

    Por quê: Sem referência o pedido é avulso e o contrato não é atualizado.

3. Diferença do programa de remessa para quem recebe:
    - [x] As entregas seguem divisões com datas e quantidades definidas
    - [ ] Não há entrada de mercadoria
    - [ ] A fatura é automática

    Por quê: O programa de remessa programa as entregas, sem criar um pedido para cada uma.

### Aula 10. Determinação de fonte e compras automáticas

**Chamado INC0050210 · Prioridade 3 · Compras:** "O job que converte requisições em pedidos deixou várias requisições de fora. Por quê?"

**Objetivo:** atribuir fontes a requisições e converter em pedidos em massa.

**Entenda (resumo da fonte oficial):**

- **Lista de fontes (`ME01`)**: fontes possíveis de um material num centro (fornecedor, item de contrato ou centro fornecedor), com validade. **Fixa** = preferida (só pode haver uma fonte fixa por período); não vale para o MRP. **Bloqueada** = não pode ser usada. **MRP 1** = o MRP considera; **MRP 2** = gera divisões de programa de remessas. A lista pode ser **obrigatória** no material ou no centro inteiro; `ME06` acha materiais sem lista.
- **Cotização (`MEQ1`)**: reparte as necessidades entre fontes por cotas. A próxima necessidade vai para a fonte com menor índice = (quantidade cotizada + quantidade-base) / cota. Só divide na execução do MRP; uma requisição manual vai inteira para uma fonte. Extras > Simulação mostra o resultado antes.
- **Requisições sem fonte**: `ME56` atribui fonte; `ME57` atribui e já converte em pedido, contrato ou cotação. Se uma requisição já atribuída recebe outra fonte na determinação automática, a anterior é trocada sem aviso (boa causa de ticket "o fornecedor mudou sozinho").

Fontes: [Controle da determinação da fonte com listas de opções de fornecimento](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/controle-da-determinacao-da-fonte-de-suprimento-com-listas-de-opcoes-de-fornecimento_a556c636-e0a0-4b7d-90cc-e8dfe378299c_pt-BR), [Controle da determinação com cotizações](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/controle-da-determinacao-da-fonte-de-suprimento-com-cotizacoes_ec1059fc-47d0-48f7-9ebd-a448b37213bf_pt-BR) e [Processamento de requisições não atribuídas](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/processamento-de-requisicoes-de-compra-nao-atribuidas_b55f07bf-17d3-4e05-b42e-a7cfb2c8968e_pt-BR), SAP Learning. O pré-requisito do `ME59N` (indicador "pedido automático" no material e no fornecedor) não está nessas lições; vem da apostila.

**Leia:** Apostila, cap. 10.2. SAP: unidades 3 e 4 do S4520 | BR (determinação da fonte e otimização de compras), unidade "Automated Procurement Process" do S4500.

**Pratique:**

1. `ME57`: atribua fonte às requisições abertas e gere pedidos.
2. `ME59N`: conversão automática de requisições com fonte única em pedidos.
3. `MEQ1`: cota 70/30 entre dois fornecedores e veja qual a requisição pega.

**Confira:** o que precisa existir para o `ME59N` converter sem intervenção?

**Resolução do chamado:** A ME59N só converte sozinha requisições com fonte única atribuída (fornecedor fixo, info record ou contrato) e com o indicador de pedido automático. Sem fonte, a requisição vai para a ME57, onde o comprador atribui a fonte manualmente. Rode a ME59N no simulador e veja quais foram convertidas.

**Quiz:**

1. O que a ME59N precisa para converter sem intervenção?
    - [x] Requisição liberada com fonte de suprimento única atribuída
    - [ ] Requisição com texto longo
    - [ ] Pedido já criado

    Por quê: Sem fonte atribuída não há fornecedor, então ela fica para a ME57.

2. A ME57 serve para:
    - [x] Atribuir fonte às requisições e gerar pedidos
    - [ ] Liberar pedidos
    - [ ] Lançar faturas

    Por quê: É a lista de atribuição de requisições.

3. Uma cota 70/30 (MEQ1) define:
    - [x] Como dividir as necessidades entre fornecedores
    - [ ] O desconto
    - [ ] A tolerância da MIRO

    Por quê: O arranjo de cotas reparte a demanda entre fontes.

### Aula 11. Estratégia de liberação

**Chamado INC0050211 · Prioridade 2 · Almoxarifado:** "O pedido de R$ 60.000 está aprovado pelo gerente por e-mail, mas o fornecedor não recebeu e a MIGO diz que o pedido não está liberado."

**Objetivo:** entender por que um pedido fica bloqueado para aprovação, quem libera e onde se configura.

**Entenda (resumo da fonte oficial):**

- A liberação bloqueia o documento até a aprovação: requisição bloqueada não vira pedido; pedido bloqueado não é impresso nem transmitido.
- **Requisição**: dois processos, que se excluem. Sem classificação: só por item, com poucos critérios. Com classificação: por item (grupo de liberação 01) ou geral (02), com qualquer campo como critério.
- **Pedido, contrato e cotação**: só com classificação, e sempre no cabeçalho (o documento inteiro). Os critérios são campos de cabeçalho, como valor total.
- **Código de liberação**: dois caracteres que dizem quem libera. Estorno da liberação só se ainda não houver documento seguinte.
- Transações: `ME54N`/`ME55` (requisição, individual/coletiva), `ME29N`/`ME28` (pedido), `ME35K` (contrato), `ME35L` (programa), `ME45` (cotação). Divisões de programa de remessas não têm liberação. No S/4 existe também o **workflow flexível**, configurado à parte.

Fontes: [Liberar requisições de compra](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/liberar-requisicoes-de-compra_a877f21b-6e84-48d8-862d-61bbd2f89d17_pt-BR) e [Liberação de documentos de compra](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/liberacao-de-documentos-de-compra_eb25aaa7-0741-43db-81c0-be545c8bc8e7_pt-BR), SAP Learning.

**Leia:** Apostila, cap. 10.3. SAP: unidade 5 do S4520 | BR ("Processos de liberação de documento"), incluindo o workflow flexível do S/4.

**Pratique:**

1. `ME21N`: pedido acima de R$ 50.000 (código de liberação C1). Veja na aba Estratégia de liberação o código e o status.
2. `ME29N`: libere o pedido individualmente. `ME28`: liberação coletiva.
3. `ME54N`/`ME55`: o mesmo para requisições, que travam acima de R$ 10.000 (código G1).

**Confira:** um pedido bloqueado pode ter entrada de mercadoria? E saída de mensagem?

**Resolução do chamado:** Pedido acima de R$ 50.000 cai na estratégia de liberação. Enquanto não for liberado no sistema, não sai mensagem para o fornecedor nem aceita entrada. O aprovador libera na ME29N (individual) ou ME28 (coletiva); e-mail não conta. O chamado fecha quando você liberar um pedido na ME29N.

**Quiz:**

1. Um pedido bloqueado para liberação aceita entrada de mercadoria?
    - [ ] Sim
    - [x] Não
    - [ ] Só parcial

    Por quê: Sem liberação o pedido não pode ser processado (nem entrada nem mensagem de saída).

2. Qual transação libera um pedido individualmente?
    - [x] ME29N
    - [ ] ME28
    - [ ] ME54N

    Por quê: ME29N individual, ME28 coletiva. Requisições: ME54N e ME55.

3. O que determina se o pedido entra na estratégia?
    - [x] Características como valor, tipo e grupo de compradores (classificação)
    - [ ] O usuário que criou
    - [ ] A data de remessa

    Por quê: A estratégia usa classificação com características como valor total.

### Aula 11B. Configurar a estratégia de liberação

**Chamado INC0050243 · Prioridade 2 · Diretoria de compras:** "A partir de hoje, pedidos NB acima de R$ 200.000 precisam do diretor de compras e depois do gerente geral. Ontem um pedido de R$ 250.000 saiu só com uma aprovação. Pode conferir a configuração?"

**Objetivo:** ler e ajustar uma estratégia de liberação com classificação: características, classe, grupo, códigos, estratégia com pré-requisitos e os valores que escolhem a estratégia.

**Entenda (resumo da fonte oficial):**

- A configuração segue uma ordem: **características** (um campo do documento cada, ligado à estrutura `CEBAN` da requisição ou `CEKKO` do pedido, ex.: `CEKKO-GNETW` valor total) > **classe** do tipo 032 que junta as características > **grupo de liberação** que liga a classe ao objeto (requisição ou pedido) > **códigos de liberação** (quem libera) > **estratégias**.
- Requisição aceita até duas classes (liberação geral ou por item); pedido usa uma classe só, e a SAP recomenda ter o tipo de documento como característica.
- Cada **estratégia** define os códigos envolvidos, os **pré-requisitos** (ex.: C1 antes de C2), o status depois de cada passo (o primeiro costuma ser "bloqueado") e os **valores de classificação** que a escolhem.
- Valores de classificação: característica sem valor na estratégia tem de estar vazia no documento; fornecedor e centro de custo vão com zeros à esquerda. Para ignorar uma característica, tire-a da classe.
- O botão **Simulação de liberação** mostra o status que cada código produz. Requisição tem ainda indicadores de liberação (o que já é permitido em cada status); pedido bloqueado não sai como mensagem.

Fonte: [Configuring Release Procedures in Customizing](https://learning.sap.com/courses/purchasing-in-sap-s-4hana/configuring-release-procedures-in-customizing), SAP Learning.

**Leia:** Apostila, cap. 10.3, e a aula 11 (o uso da liberação). SAP: unidade 5 do S4520 | BR, lição de customizing do procedimento de liberação.

**Pratique:** (no `SPRO`, pasta "Customizing: estratégia de liberação")

1. `CT04` e `CL02`: veja as características GNETW, BSART, EKGRP e WERKS e quais estão atribuídas às classes `FRG_EBAN` (requisição) e `FRG_EKKO` (pedido).
2. Veja os grupos de liberação (01 requisição, 02 pedido), os códigos (G1, G2, C1, C2) e as estratégias S1, S2, P1 e P2 com os pré-requisitos.
3. `CL24N`: anote a faixa de valor de cada estratégia. Confira que a P2 vale para NB acima de 200.000 e tem C1 antes de C2.
4. `ME21N`: crie um pedido acima de 200.000. Na `ME29N`, tente liberar C2 primeiro e leia o erro; libere C1 e depois C2.
5. `ME51N`: crie uma requisição de uns R$ 1.500 e veja na simulação do SPRO que estratégia ela recebe (nenhuma: a S1 começa em 10.000). Depois faça as tarefas T41 a T43 da aba Simulados.

**Confira:** um pedido de 60.000 do grupo de compradores 002 deveria bloquear e não bloqueou. Quais três lugares você confere?

**Resolução do chamado:** A estratégia é escolhida pelos valores de classificação (`CL24N`) e a ordem de aprovação vem dos pré-requisitos da estratégia. Se a P2 não tiver "acima de 200.000" e o tipo NB, ou não tiver C1 como pré-requisito de C2, o pedido sai com uma aprovação. Corrija no customizing (DEV, com request) e prove com um pedido novo. O chamado fecha quando você liberar na `ME29N` um pedido que precisou de dois códigos.

**Quiz:**

1. Qual a ordem da configuração com classificação?
    - [x] Características > classe > grupo de liberação > códigos > estratégias
    - [ ] Estratégias > códigos > classe > características
    - [ ] Códigos > características > grupo > classe

    Por quê: Primeiro os campos (características) e a classe; o grupo liga a classe ao objeto; depois códigos e estratégias.

2. O que garante que o gerente geral só libera depois do diretor?
    - [ ] A ordem alfabética dos códigos
    - [x] O pré-requisito na estratégia (C1 antes de C2)
    - [ ] O grupo de compradores

    Por quê: Os pré-requisitos definem a sequência obrigatória dos códigos.

3. Um pedido não entra em nenhuma estratégia. O que acontece com ele?
    - [x] Não fica bloqueado: pode ser enviado e recebido
    - [ ] Fica bloqueado para sempre
    - [ ] Vai para o primeiro código do grupo

    Por quê: Sem estratégia não há liberação. Por isso uma faixa de valor errada na CL24N deixa pedido passar sem aprovação.

### Aula 12. Processos especiais de suprimento

**Chamado INC0050212 · Prioridade 3 · Contas a pagar:** "Consumimos material em consignação do fornecedor 200170 e ele mandou cobrança. Não existe fatura para lançar. Como pagamos?"

**Objetivo:** reconhecer subcontratação, consignação, transferência entre centros (STO) e compra de serviços, que aparecem muito em tickets.

**Entenda (resumo da fonte oficial):**

- **Consignação**: o material fica no seu depósito mas é do fornecedor. Precisa de info record de categoria Consignação. Item de pedido **K**, sem preço e sem fatura; a entrada não é avaliada e cai no estoque especial K. A dívida nasce só na retirada (consumo) ou na transferência para estoque próprio (**411**), pelo preço do info record no dia. A liquidação é no `MRKO`, que gera nota de crédito (autofatura); não há `MIRO`.
- **Subcontratação**: você manda componentes e o fornecedor devolve o produto pronto. Os componentes viram estoque especial **O** (seu, avaliado, no fornecedor) pelo movimento **541**, com ou sem referência ao pedido. O `ME2ON` (cockpit de subcontratação) mostra o que enviar. Na entrada do produto, o documento traz o item de entrada e itens de consumo dos componentes. Consumo a mais ou a menos se acerta depois com a compensação posterior na `MIGO`.

Fontes: [Execução do processo de materiais do fornecedor em consignação](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/execucao-do-processo-de-materiais-do-fornecedor-em-consignacao_ed3aefcf-3f7a-4fd1-a005-944b6929a44c_pt-BR) e [Execução do processo de subcontratação](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/execucao-do-processo-de-subcontratacao_eede49a4-3d0c-4907-b28f-1f6e2f1f67b4_pt-BR), SAP Learning.

**Leia:** SAP: unidade 6 do S4520 | BR e unidade "Special Procurement Processes" do [Inventory Management and Physical Inventory in SAP S/4HANA | BR](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br) (S4510, 27h52).

**Pratique:**

1. Subcontratação (exemplo pronto: pedido 4500000452, produto SUP-01 com componente CHP-AC2, 2 KG): pedido com categoria L, envio de componentes no `ME2O` (movimento 541) e entrada do produto acabado (101 com 543 automático).
2. Consignação (exemplo pronto: pedido 4500000451): pedido com categoria K, entrada 101 K, consumo 201 K e liquidação no `MRKO`.
3. Pedido de transferência UB do centro 1100 para o 1200 (exemplo pronto: 4500000450): saída 351, entrada 101.
4. Serviço: pedido com categoria D e folha de registro de serviço (`ML81N` no ECC; app Gerenciar folha de registro de serviço no S/4).

**Confira:** de quem é o estoque em consignação até o consumo? Quando ele passa para a Alfa?

**Resolução do chamado:** Na consignação o estoque é do fornecedor até o consumo (201 K / retirada). A dívida nasce no consumo e é liquidada pela MRKO, que gera o documento de faturamento para os consumos. Faça a liquidação no simulador (pedido 4500000451) e confira.

**Quiz:**

1. De quem é o estoque em consignação antes do consumo?
    - [ ] Da empresa
    - [x] Do fornecedor
    - [ ] Do transportador

    Por quê: Só passa para a empresa (e vira dívida) quando é retirado do estoque de consignação.

2. Qual transação liquida a consignação?
    - [x] MRKO
    - [ ] MRRL
    - [ ] MIRO

    Por quê: MRKO liquida consumos de consignação e pipeline.

3. Na subcontratação, o envio de componentes ao fornecedor usa o movimento:
    - [x] 541
    - [ ] 101
    - [ ] 311

    Por quê: 541 transfere para o estoque em poder do fornecedor; o 543 consome na entrada do acabado.

## Módulo 4. Planejamento de necessidades

### Aula 13. MRP baseado em consumo

**Chamado INC0050213 · Prioridade 2 · Produção:** "O PAR-M8 está abaixo do ponto de reabastecimento e o MRP não gerou requisição. Vai faltar parafuso na linha!"

**Objetivo:** entender ponto de reabastecimento, planejamento por previsão, tamanho de lote, e ler a lista de necessidades/estoque.

**Entenda (resumo da fonte oficial):**

- **Ponto de reabastecimento** = estoque de segurança + consumo diário previsto × tempo de reposição. Fica no mestre, por centro. Se o estoque disponível cai abaixo dele, o MRP gera suprimento. **VB**: ponto informado à mão; **VM**: calculado pela previsão.
- **Tamanho de lote** é calculado depois das necessidades líquidas: aplica a regra de lote, depois mínimo/máximo e arredondamento (valor fixo ou perfil).
- **Execução**: só materiais no **arquivo de planejamento** (marcados quando algo relevante muda) são planejados, salvo no modo regenerativo. Propostas fixadas não são mexidas. Para material comprado, o MRP cria requisição ou, se houver programa de remessas válido, divisão.
- **MRP Live (`MD01N`)** roda dentro do HANA e é mais rápido; o que ele não suporta (ex.: planejamento por previsão VV) cai automaticamente no MRP clássico. Ele não gera mais a lista MRP (fotografia); use o `MD04` para a situação atual.

Fontes: [Introdução ao MRP baseado no consumo](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp-br/introducao-ao-mrp-baseado-no-consumo_f4cef532-7533-442a-8e0c-374b9351144b_pt-BR), [Cálculo das necessidades líquidas](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp-br/compreender-o-calculo-das-necessidades-liquidas-para-o-mrp-do-ponto-de-reabastecimento_a67a5fbb-a5b0-4245-ba64-acbef93cbdae_pt-BR), [Cálculo do tamanho do lote](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp-br/compreensao-do-calculo-do-tamanho-do-lote_f775f979-2481-411f-989b-11c6a0c94ef5_pt-BR) e [Planejamento utilizando o MRP Live](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp-br/planejamento-utilizando-o-mrp-live_dc470728-f1f2-4d93-97c8-7af876b36a30_pt-BR), SAP Learning. Parte do cálculo de necessidades líquidas está só em vídeo na fonte.

**Leia:** Apostila, cap. 11. SAP: [Consumption-Based Planning and Forecasting in SAP Cloud ERP](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp) (S4525, há versão | BR), unidades 1 e 3.

**Pratique:**

1. `MM03` do PAR-M8, visões MRP 1 a 3: anote tipo de MRP (VB = ponto de reabastecimento), ponto de reabastecimento e tamanho de lote.
2. `MD04`: leia a lista de necessidades/estoque e identifique estoque, requisições, pedidos e saídas previstas.
3. `MD03` ou `MD01N` \[S/4 = MRP Live\]: rode o MRP para o PAR-M8 depois de baixar o estoque abaixo do ponto. Veja a requisição nova no `MD04`.
4. `MD05`: leia o log da última execução.

**Confira:** que número o MRP compara com o ponto de reabastecimento? Por que a requisição gerada vem com data e quantidade sugeridas?

**Resolução do chamado:** O MRP por ponto de reabastecimento (VB) compara o estoque disponível com o ponto. Confira na MM03 (visões MRP) e na MD04. Rode o MRP (MD03 ou MD01N) e veja a requisição nova; o log fica na MD05. Causas comuns: material sem tipo de MRP, execução que não rodou (SM37) ou pedidos abertos que já cobrem o ponto.

**Quiz:**

1. O que o MRP compara com o ponto de reabastecimento?
    - [x] Estoque disponível (mais entradas firmes, conforme configuração)
    - [ ] O preço
    - [ ] A quantidade do contrato

    Por quê: Se o disponível ficar abaixo do ponto, gera uma proposta.

2. Qual transação mostra a situação atual de necessidades e estoque?
    - [x] MD04
    - [ ] MD05
    - [ ] MD03

    Por quê: MD04 é a lista dinâmica; MD05 é o log da última execução.

3. VB no tipo de MRP significa:
    - [x] Planejamento por ponto de reabastecimento manual
    - [ ] MRP determinístico
    - [ ] Sem planejamento

    Por quê: VB = ponto de reabastecimento manual; PD = MRP; ND = sem planejamento.

### Aula 13B. Configurar o MRP: tipo de MRP, tamanho de lote e grupo MRP

**Chamado INC0050244 · Prioridade 3 · Planejamento:** "O MRP de ontem criou ordens planejadas do PAR-M8 em vez de requisições, e a quantidade veio redonda em 5.000. Compras não enxerga nada para converter em pedido."

**Objetivo:** saber quais configurações decidem se o MRP roda, o que ele cria (requisição ou ordem planejada) e quanto ele pede, e como transformar a proposta em requisição.

**Entenda (resumo da fonte oficial):**

- O **tipo de MRP** (visão MRP 1) diz o procedimento: MRP com necessidades (ex.: PD), ponto de reabastecimento (VB, V1) ou sem planejamento (ND). O **tamanho de lote** diz quanto pedir: exato (EX), fixo (FX), até o estoque máximo (HB) ou por período (semana, mês). O cálculo do lote vem **depois** das necessidades líquidas; depois dele entram mínimo, máximo e arredondamento.
- O **grupo MRP** junta parâmetros de controle para um grupo de materiais; material sem grupo usa os parâmetros do centro. Um desses parâmetros é o **indicador de criação**: só ordens planejadas, só requisições, ou requisições dentro do horizonte de abertura e ordens planejadas fora dele.
- O indicador de criação também pode ser informado na tela inicial da execução (`MD01`/`MD03`); o do grupo MRP, quando existe, vale para o material.
- A execução tem tipo de processamento (NETCH só o que mudou; NEUPL tudo) e modo de planejamento (1 ajusta, 3 apaga e recria propostas).
- Ordem planejada é uma proposta interna: para compras, precisa virar requisição (`MD14`, ou pela `MD04`).

Fontes: [Planning with Classic MRP](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp/scheduling-planning-runs) e [Cálculo do tamanho do lote](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp-br/compreensao-do-calculo-do-tamanho-do-lote_f775f979-2481-411f-989b-11c6a0c94ef5_pt-BR), SAP Learning.

**Leia:** Apostila, cap. 11.1 e 11.3, e a aula 13 (o uso do MRP). SAP: unidades de configuração do S4525.

**Pratique:** (no `SPRO`, pasta "Planejamento de necessidades (MRP)")

1. `OMDU` (ou `OPPQ`): confira que o planejamento está ativo no centro 1100.
2. `OMDQ`: veja os tipos PD, VB, V1 e ND e o procedimento de cada um. `OMI4`: veja os tamanhos de lote EX, FX, HB, WB e MB.
3. `OPPR`: anote o indicador de criação dos grupos 0010 e 0020 no centro 1100. (No sistema real, a manutenção completa dos grupos MRP também fica na `OPPZ`.)
4. `MM02` do PAR-M8, visão MRP 1: grupo MRP `0020`, tamanho de lote `FX` e lote fixo `5000`. Grave.
5. `MD03` para o PAR-M8 no centro 1100 e depois `MD04`: a proposta nova é uma **ordem planejada** de 5.000.
6. `MD14`: converta a ordem planejada em requisição. Volte o PAR-M8 ao grupo 0010 e ao lote EX. Depois faça a tarefa T38 da aba Simulados.

**Confira:** o MRP gerou a quantidade "errada". Em que ordem você olha tipo de MRP, tamanho de lote, arredondamento e estoque de segurança?

**Resolução do chamado:** Quem decide requisição ou ordem planejada é o indicador de criação: do grupo MRP do material (`OPPR`/`OPPZ`) ou da tela de execução. Os 5.000 redondos vêm do tamanho de lote fixo (FX) na visão MRP 1 (procedimentos na `OMI4`). Corrija o material (ou o grupo) e converta as ordens já criadas na `MD14`. O chamado fecha quando você alterar a visão MRP de um material, rodar o MRP e converter uma ordem planejada.

**Quiz:**

1. O que decide se o MRP cria requisição de compra ou ordem planejada?
    - [x] O indicador de criação (grupo MRP ou tela da execução)
    - [ ] O tipo de material
    - [ ] O fornecedor fixo da lista de fontes

    Por quê: O grupo MRP (ou a tela inicial da MD01/MD03) traz o indicador de criação.

2. Material com tamanho de lote FX de 5.000 e falta de 1.200. Quanto o MRP propõe?
    - [ ] 1.200
    - [x] 5.000
    - [ ] 6.200

    Por quê: Lote fixo pede sempre a quantidade fixa (ou múltiplos dela, se uma não bastar).

3. Ordem planejada de material comprado: como vira compra?
    - [x] Convertendo em requisição (MD14 ou MD04) e depois em pedido
    - [ ] Vira pedido sozinha no dia da remessa
    - [ ] Pela MIGO

    Por quê: Ordem planejada é proposta interna; compras trabalha a partir da requisição.

## Módulo 5. Gestão de estoque

### Aula 14. Entradas de mercadoria

**Chamado INC0050214 · Prioridade 3 · Almoxarifado:** "Lancei a entrada de 300 UN do pedido 4500000456, mas chegaram só 250. Como corrijo?"

**Objetivo:** fazer entradas com e sem pedido, entradas em estoque de qualidade e bloqueado, estornos e devoluções, e entender tolerâncias e o indicador de remessa final.

**Entenda (resumo da fonte oficial):**

- **Com referência (101)**: entrada planejada, a partir do pedido. Pode ir para livre, qualidade ou bloqueado. **103** põe no estoque bloqueado de EM **não avaliado** (o valor só entra na liberação **105**; se não liberar, devolve com **124**). **107/109** fazem o mesmo, mas avaliado.
- **Sem referência**: **501** (sem pedido), **521** (sem ordem), **511** (gratuito: com preço médio, só a quantidade sobe e o preço cai), **561** (carga inicial de estoque).
- **Estorno**: sempre que possível com referência ao documento original; o tipo de estorno é o original + 1 (101 > 102, 122 > 123). Entrada com pedido é estornada pelo valor do pedido.
- **Devolução (122)**: com referência ao documento de material, com motivo por item (o motivo pode ser obrigatório, `OMBS`). Se marcar "Via remessa", gera entrega em vez de saída direta. A `OMBZ` define se estorno ou devolução é permitido depois da fatura.
- **Tolerâncias** de entrega a mais/a menos vêm do material, do info record ou do item do pedido. O **código de remessa final** zera a quantidade pendente, tira o item do MRP e das cobranças; pode ser automático por centro (`OMCD`). A mensagem **M7 433** pode bloquear entradas a mais.

Fontes: lições [EM sem referência](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/lancamento-de-uma-entrada-de-mercadorias-sem-referencia_e0c44c04-86d9-4ac0-9d8a-ab610eaf7f4c_pt-BR), [EM com referência](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/registro-de-uma-entrada-de-mercadorias-com-referencia_f0815cb8-1b68-4ebe-9ba5-5c093e222735_pt-BR), [Estornos e devoluções](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/lancamento-de-estornos-devolucoes-e-devolucoes_a336fd34-fed2-4ead-9951-f8a354af7925_pt-BR) e [Tolerâncias e remessa final](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/aplicacao-de-tolerancias-e-do-codigo-de-remessa-final_f7b56c1a-9ce8-4e99-a45f-8a8be3b07d27_pt-BR), SAP Learning.

**Leia:** Apostila, cap. 5.1 e 5.2. SAP: unidade 2 do S4510 | BR ("Goods Receipts", 7h54).

**Pratique:**

1. `MIGO` A01, 101: entrada parcial de 300 UN do pedido 4500000456.
2. `MIGO` A03: estorne essa entrada (102).
3. `MIGO` 103 (estoque de entrada bloqueado) e depois 105 (libera para o estoque).
4. `MIGO` 122: devolução ao fornecedor de 50 UN com motivo.
5. `MIGO` 501: entrada sem pedido. Material com lote: faça uma entrada do OLE-15W e informe lote e vencimento na aba Lote; depois veja o lote no MSC3N.

**Confira:** qual a diferença entre estornar (102) e devolver (122) para o fornecedor e para o fiscal?

**Resolução do chamado:** Se a entrada foi lançada errado, estorne (MIGO A03, gera o 102) e lance a quantidade certa. Se a mercadoria chegou e vai voltar ao fornecedor, é devolução (122), que tem efeito fiscal (nota de devolução). O chamado fecha quando você tiver estornado uma entrada no simulador.

**Quiz:**

1. Diferença entre estorno (102) e devolução (122):
    - [ ] Nenhuma
    - [x] Estorno corrige um lançamento errado; devolução registra mercadoria que volta ao fornecedor
    - [ ] Devolução só para serviços

    Por quê: Devolução é um evento real com nota fiscal; estorno é correção de lançamento.

2. O movimento 103 coloca a mercadoria em:
    - [ ] Utilização livre
    - [x] Estoque de entrada bloqueado (fora do estoque valorizado)
    - [ ] Qualidade

    Por quê: 103 = EM bloqueado; 105 libera para o estoque valorizado.

3. Onde se informa o vencimento de um lote na entrada?
    - [x] Aba Lote no detalhe do item da MIGO
    - [ ] ME21N
    - [ ] MM03

    Por quê: Data de produção e vencimento ficam no lote (MCH1/MCHA).

### Aula 15. Saídas e reservas

**Chamado INC0050215 · Prioridade 3 · Manutenção (CC 4300):** "Separei 40 UN de PAR-M8 para a parada de manutenção, mas outra área consumiu antes. Como garantir o material?"

**Objetivo:** dar baixa para centro de custo, ordem e sucata, e reservar material antes de consumir.

**Entenda (resumo da fonte oficial):**

- **Saídas não planejadas**: 201 (centro de custo), 221 (projeto), 241 (imobilizado). O tipo de movimento define o objeto obrigatório. Consumo só sai do estoque livre; sucata e amostra podem sair também de qualidade e bloqueado.
- A saída gera documento de material e contábil, baixa o estoque e lança o valor (preço do mestre) numa conta de consumo. Consumo não planejado atualiza as estatísticas de consumo (que alimentam a previsão); sucata e amostra não.
- **Reservas** planejam saídas e transferências de uma etapa (311, 301). Cada reserva tem um só tipo de movimento e uma só classificação, que não mudam depois. Só itens com **movimento permitido** aceitam saída. **Saída final** encerra o item (automático ao retirar tudo). Além das manuais (`MB21/MB22/MB23`), existem reservas automáticas de ordens, projetos e do MRP.

Fontes: [Registro de saídas não planejadas](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/registro-de-saidas-de-mercadorias-nao-planejadas_f731175a-5017-43e7-b5aa-5bc5692c5669_pt-BR) e [Criação de reservas manuais](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/criacao-de-reservas-manuais_a2a3312e-391e-4f5f-83ee-87ccfeff01a5_pt-BR), SAP Learning. As lições de estoque negativo e de determinação de estoque têm só o título no texto público.

**Leia:** SAP: unidades 4 e 5 do S4510 | BR ("Reservations" e "Goods Issues").

**Pratique:**

1. `MIGO` A07, 201: saída de 20 UN para centro de custo.
2. `MB21`: reserva de 40 UN para centro de custo; `MB25`: liste as reservas; `MIGO` A07 com referência à reserva.
3. `MIGO` 551: sucateamento de 5 UN.
4. ECC: com o simulador em ECC 6.0, faça a mesma saída 201 na `MB1A` e confira o documento na `MB03`. No S/4HANA a MB1A dá "transação obsoleta" (M7 499).

**Confira:** que conta a saída 201 debita? E a 551?

**Resolução do chamado:** Crie uma reserva (MB21) para o centro de custo; ela aparece no MRP e na MMBE como quantidade comprometida. Na hora da retirada use a MIGO A07 com referência à reserva (201). Liste na MB25. O chamado fecha quando você criar a reserva e fizer uma saída.

**Quiz:**

1. Qual movimento dá baixa para centro de custo?
    - [x] 201
    - [ ] 261
    - [ ] 551

    Por quê: 201 = consumo para centro de custo; 261 = ordem; 551 = sucata.

2. A saída 201 debita qual conta?
    - [x] Despesa de consumo (GBB) no centro de custo
    - [ ] Estoque
    - [ ] Fornecedor

    Por quê: Crédito no estoque (BSX) e débito na despesa (GBB, modificação VBR).

3. Onde se listam as reservas?
    - [x] MB25
    - [ ] MB52
    - [ ] ME2N

    Por quê: MB25 lista reservas; MB21 cria.

### Aula 16. Transferências e transferências de tipo de estoque

**Chamado INC0050216 · Prioridade 3 · Logística:** "Mandei 100 UN do centro 1100 para o 1200 e o 1200 diz que não chegou nada. Onde está o material?"

**Objetivo:** mover estoque entre depósitos, entre centros e entre tipos de estoque (livre, qualidade, bloqueado).

**Entenda (resumo da fonte oficial):**

- **Transferência de tipo de estoque**: livre, qualidade e bloqueado (ex.: **321** qualidade > livre). Se o controle de qualidade (QM) estiver ativo, o estoque de qualidade só sai pela decisão de utilização do QM. **309** troca material por material (mesma unidade básica, só livre > livre).
- **Entre centros**: só gera lançamento contábil se os centros estiverem em áreas de avaliação diferentes; o valor é o preço do centro fornecedor. Entre empresas diferentes, nascem dois documentos contábeis. **301** = uma etapa. **303** tira do centro de origem para o "estoque em transferência" (aqui é avaliado); **305** dá a entrada no destino, sem nova avaliação.
- **Com pedido de transferência**: saída **351** contra o pedido e entrada **101** normal. A mercadoria fica como **estoque em trânsito** no centro receptor (`MB5T`). Vantagens: MRP, frete, histórico e classificação contábil. Com remessa e faturamento pela expedição, é o caminho usual entre empresas, onde no Brasil há NF.

Fontes: [Execução de transferências](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/execucao-de-transferencias_a419d5d4-7296-40e0-b2ac-adc797baf3d9_pt-BR) e [Transferências de estoque entre centros](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/execucao-de-transferencias-de-estoque-entre-centros_c2b88211-ab8a-44e2-842b-be878258f0e5_pt-BR), SAP Learning. A observação sobre NF é da apostila.

**Leia:** Apostila, cap. 5.1. SAP: unidade 3 do S4510 | BR.

**Pratique:**

1. `MIGO` A08, 311: 100 UN do depósito 0001 para outro depósito no centro 1100.
2. `MIGO` 301: centro 1100 para 1200 em uma etapa.
3. `MIGO` 303 + 305: o mesmo em duas etapas, vendo o estoque em trânsito no `MMBE`.
4. `MIGO` 321 e 344: qualidade para livre e livre para bloqueado.

**Confira:** por que a transferência entre centros de empresas diferentes geralmente vira pedido UB com NF?

**Resolução do chamado:** Na transferência em duas etapas, o 303 tira do centro de origem e deixa em trânsito; só o 305 no destino coloca em estoque. Veja o estoque em trânsito na MMBE do centro destino e faça o 305. O chamado fecha quando houver 303 e 305 seus.

**Quiz:**

1. Onde aparece o estoque em trânsito?
    - [x] MMBE
    - [ ] MB52
    - [ ] ME23N

    Por quê: A MMBE mostra trânsito; a MB52 não.

2. 311 é:
    - [x] Transferência entre depósitos do mesmo centro
    - [ ] Entre empresas
    - [ ] Sucata

    Por quê: 311 = depósito para depósito, uma etapa.

3. Por que transferência entre empresas costuma virar pedido UB com NF?
    - [x] Porque há venda entre pessoas jurídicas diferentes, com efeito fiscal
    - [ ] Porque a MIGO não deixa
    - [ ] Porque é mais rápido

    Por quê: Empresas diferentes = operação fiscal, exige nota.

### Aula 17. Inventário físico

**Chamado INC0050217 · Prioridade 3 · Contabilidade:** "A contagem do inventário do PAR-M8 deu 3 UN a menos e a diferença ainda não apareceu no estoque. Quando ela entra?"

**Objetivo:** fazer o ciclo completo de inventário e entender o lançamento da diferença.

**Entenda (resumo da fonte oficial):**

- **Unidade de estoque** contada: material + centro + depósito + tipo de estoque + lote/tipo de avaliação + estoque especial. Cada uma é contada e lançada separadamente.
- **Documento** por centro e depósito. Antes da contagem, quase tudo pode mudar; depois, pouco.
- **Bloqueio de lançamento** impede movimentos durante o inventário e sai ao digitar a contagem. Alternativa: **fixar o estoque contábil** (permitido por depósito na `OMBP`).
- **Contagem**: a data define o estoque contábil e o período. Contagem zero se marca no campo "Contagem zero", não digitando 0. Recontagem cria documento novo e trava o original.
- **Lançamento da diferença** é obrigatório em todos os itens, mesmo sem diferença. Tolerâncias por grupo de usuário na `OMJ2` (boa causa de ticket "não consigo lançar a diferença").
- **Contabilidade**: falta = crédito no estoque e débito em despesa de inventário; sobra = o contrário, com receita. Vale o preço atual, que não muda. Em consignação, a falta vira retirada (dívida com o fornecedor).

Fonte: [Realização de inventário físico](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/realizacao-de-inventario-fisico_a5964c55-766b-4da0-96e4-50083236b053_pt-BR), SAP Learning.

**Leia:** SAP: unidade 8 do S4510, lição [Conducting Physical Inventory](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana/conducting-physical-inventory).

**Pratique:**

1. `MI01`: documento de inventário do PAR-M8 no depósito 0001.
2. `MI04`: conte 3 UN a menos que o sistema.
3. `MI20`: veja a lista de diferenças.
4. `MI07`: lance a diferença (movimento 702) e confira em `MB51`.

**Confira:** por que o bloqueio de lançamento no `MI01` importa? Qual chave de OBYC recebe a diferença (INV)?

**Resolução do chamado:** A diferença só vai para o estoque quando é lançada na MI07 (movimento 701/702), depois da contagem na MI04 e da conferência na MI20. A conta recebe pela chave INV. O chamado fecha quando você lançar a diferença.

**Quiz:**

1. Qual transação lança a diferença de inventário?
    - [x] MI07
    - [ ] MI04
    - [ ] MI01

    Por quê: MI01 cria o documento, MI04 registra a contagem, MI07 lança a diferença.

2. A falta de material (contou menos) gera o movimento:
    - [ ] 701
    - [x] 702
    - [ ] 122

    Por quê: 702 = diferença negativa (perda). 701 = sobra.

3. Para que serve o bloqueio de lançamento no MI01?
    - [x] Impedir movimentos durante a contagem
    - [ ] Bloquear o fornecedor
    - [ ] Bloquear a MIRO

    Por quê: Evita que entradas e saídas durante a contagem distorçam a diferença.

### Aula 18. Relatórios e fechamento de período

**Chamado INC0050218 · Prioridade 3 · Auditoria:** "Preciso do estoque do PAR-M8 como estava em 30.11. A MB52 só mostra o de hoje."

**Objetivo:** saber qual relatório responde cada pergunta e entender o período do MM.

**Entenda (resumo da fonte oficial): qual relatório responde o quê.**

| Pergunta | Transação |
| --- | --- |
| Quanto tem do material em cada centro, depósito e tipo de estoque? | `MMBE` |
| Quanto vale o estoque por depósito? (filtra negativos) | `MB52` |
| Quanto tinha numa data passada, e o que entrou e saiu no período? | `MB5B` |
| Que movimentos houve? | `MB51` (documentos de material), `MR51` (documentos contábeis do material) |
| Que documentos foram estornados? | `MBSM` |
| O estoque em valor bate com o razão? | `MB5L` |
| Os dados de estoque estão consistentes? | `MB5K` |
| O que está em trânsito? | `MB5T` |
| O que está com o subcontratado? | `MBLB` |
| Disponibilidade e necessidades | `MD04`, `MB53`, `CO09` |

**Dois períodos, duas transações.** O período do MM (`MMRV`/`MMPV`) decide se a MIGO e a MIRO aceitam a data no lado do estoque. O período do FI (`OB52`) decide no lado contábil, por tipo de conta: `+` vale para todos, `K` fornecedores, `M` materiais, `S` contas do Razão. Um lançamento precisa de tudo aberto. A mensagem do FI é "Período de lançamento 011 2026 não está aberto" (F5 201), e quem abre ou fecha é a contabilidade, não o suporte MM.

Fontes: [Listas de estoques e de documentos clássicas](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/utilizacao-de-listas-de-estoques-e-listas-de-documentos-classicas_b0667890-c299-4b36-b73d-b7000931f8b0_pt-BR) e [Processamento periódico](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/aplicacao-de-processamento-periodico_c11a5029-6217-41a9-8f6c-58d4b88d58b9_pt-BR), SAP Learning. O fechamento de período (`MMPV`/`MMRV`) não está nessas lições; o conteúdo vem da apostila, cap. 5.6.

**Leia:** Apostila, cap. 5.6. SAP: unidade 9 do S4510 ("Analyses").

**Pratique:**

1. `MMBE`: estoque por tipo e depósito.
2. `MB52`: estoque valorizado por depósito do centro 1100.
3. `MB51`: todos os movimentos do PAR-M8 neste mês; clique duas vezes num documento.
4. `MB5B`: estoque em data passada.
5. `MMRV`/`MMPV`: veja e avance o período do MM.
6. `OB52`: veja o período do FI por tipo de conta. O tipo K (fornecedores) está fechado para novembro e o M (materiais) não: a MIGO de novembro passa, a MIRO de novembro não. É o chamado INC0041090 da fila.

**Confira:** um ticket diz "não consigo lançar MIGO com data do mês passado". Que transação você olha primeiro?

**Resolução do chamado:** A MB5B reconstrói o estoque numa data passada a partir dos movimentos. A MB52 é o saldo atual por depósito; a MB51 lista os movimentos. Para fechar o mês, os períodos do MM ficam na MMRV/MMPV. Responda com a MB5B; o chamado fecha quando você rodar a MB5B.

**Quiz:**

1. Qual relatório mostra estoque em data passada?
    - [x] MB5B
    - [ ] MB52
    - [ ] MMBE

    Por quê: MB5B calcula o saldo na data com base nos movimentos.

2. "Não consigo lançar MIGO com data do mês passado." Primeiro você olha:
    - [x] MMRV (períodos abertos)
    - [ ] SU53
    - [ ] ME23N

    Por quê: O MM só aceita o período atual e o anterior (se permitido).

3. Qual relatório lista todos os movimentos de um material?
    - [x] MB51
    - [ ] MB52
    - [ ] ME2M

    Por quê: MB51 = lista de documentos de material.

## Módulo 6. Faturas e contabilidade

### Aula 19. MIRO, desvios e bloqueios

**Chamado INC0050219 · Prioridade 2 · Contas a pagar:** "A fatura do pedido 4500000456 está bloqueada para pagamento com "R". O fornecedor está cobrando."

**Objetivo:** lançar e pré-editar faturas, entender o three-way match, os motivos de bloqueio e como liberar.

**Entenda (resumo da fonte oficial):**

- Cada fatura gera um **documento de fatura MM** (`RBKP`/`RSEG`) e um **documento contábil FI**. Pode entrar manualmente, por EDI/XML, Ariba ou autofaturação.
- **Efeito do controle de preço**: na entrada, o estoque recebe débito e a conta **EM/EF** (GR/IR) recebe crédito pelo preço do pedido. Na fatura, a EM/EF é zerada e o fornecedor creditado. Se a fatura difere do pedido: com preço **S**, a diferença vai sempre para **diferença de preço** (PRD); com **V**, vai para o estoque enquanto houver estoque para cobrir.
- **Desvios**: quantidade, preço, unidade de preço e data. As tolerâncias ficam na `OMR6`, por chave: **PP** preço, **DQ** quantidade, **BD** diferença pequena, **ST** data, **AN/AP** montante, **KW/PS** preço, **BR/BW** unidade de preço, **VP** variação do PMM. Abaixo do limite inferior: aceita. Entre os limites: aviso. Acima do superior: aviso + **bloqueio de pagamento da fatura inteira**.
- **Pré-registro (`MIR7`)** grava sem lançar e sem exigir saldo zero; "gravar como completo" exige saldo zero e pode passar por workflow. "Memorizar" não manda nada para o FI.
- **Liberação (`MRBR`)**: o bloqueio fica na partida do fornecedor e impede o pagamento automático. Pode ser por desvio, manual, estocástico (aleatório) ou pela condição de pagamento. A liberação automática revê os motivos (ex.: a entrada que faltava chegou) e só vale para bloqueio por desvio; roda em background com `RM08RELEASE`. Quem pode liberar é controlado pelo objeto de autorização `M_RECH_SPG`.

Fontes: lições [Introdução à revisão de faturas](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br/introducao-a-revisao-de-faturas_a_69d3b41ee90b_0_1786658669841_pt-BR), [Entrada de faturas com desvios](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br/entrada-de-faturas-com-desvios_a_2c14fcc925f8_0_1786658669841_pt-BR), [Pré-registro de documentos](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br/pre-registro-de-documentos_dc2871fd-ee07-4808-9f9d-76a6cef7272a_pt-BR) e [Liberação de faturas bloqueadas](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br/liberacao-de-faturas-bloqueadas_a_fa37257c029e_0_1786658669841_pt-BR), SAP Learning.

**Leia:** Apostila, cap. 4, etapa 4. SAP: unidades 1 e 2 do [Invoice Verification in SAP S/4HANA | BR](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br) (S4515, 10h35).

**Pratique:**

1. `MIRO`: fatura do pedido 4500000456 com preço 8% acima (passa do limite de 5%). Veja a mensagem e o bloqueio de preço (R) gravado.
2. `MIR7`: pré-edite uma fatura e depois complete.
3. `MRBR`: libere a fatura bloqueada.
4. `MR8M`: estorne uma fatura e confira o documento contábil inverso.

**Confira:** quais tolerâncias (PP, BD, DQ) existem e onde se configuram? Por que uma fatura sem entrada fica bloqueada por quantidade?

**Resolução do chamado:** R é bloqueio da revisão de faturas: preço ou quantidade fora da tolerância. Confirme a diferença com o comprador. Se ela estiver correta, libere na MRBR; se não, estorne (MR8M) e lance de novo. O chamado fecha quando você liberar uma fatura na MRBR.

**Quiz:**

1. O que significa bloqueio R numa fatura?
    - [x] Bloqueio da revisão de faturas por diferença fora de tolerância
    - [ ] Fatura estornada
    - [ ] Fornecedor bloqueado

    Por quê: R = bloqueio automático por tolerância (PP, DQ, etc.).

2. Qual transação libera faturas bloqueadas?
    - [x] MRBR
    - [ ] MR8M
    - [ ] MIR4

    Por quê: MRBR libera; MR8M estorna; MIR4 exibe.

3. Onde se configuram as tolerâncias da MIRO?
    - [x] No customizing da revisão de faturas (OMR6)
    - [ ] No pedido
    - [ ] No fornecedor

    Por quê: Chaves como PP (preço) e DQ (quantidade) por empresa.

### Aula 20. Débitos posteriores, frete, crédito e ERS

**Chamado INC0050220 · Prioridade 3 · Fornecedor 200160:** "Temos ERS ativo com vocês e não recebemos o pagamento das entregas de dezembro. Não precisamos mandar nota, certo?"

**Objetivo:** lançar débito/crédito posterior, custos de frete não planejados, notas de crédito e a autofaturação (ERS).

**Entenda (resumo da fonte oficial):**

- **Débito/crédito posterior** muda só o valor faturado, não a quantidade, e só existe se o item já foi faturado. Se a mercadoria já entrou, a contrapartida vai para estoque (V) ou diferença de preço (S), ou consumo se o item tem classificação; se ainda não entrou, vai para a EM/EF.
- **Nota de crédito** reduz a quantidade faturada (ex.: devolução) e liquida na EM/EF. **Estorno da fatura** (`MR8M`) gera automaticamente uma nota de crédito do documento inteiro; não se estorna um estorno nem fatura já compensada. Use estorno para documento errado e nota de crédito para ajuste parcial.
- **Custos complementares planejados** (frete, despesas de importação) entram no pedido como condições e passam a fazer parte do valor do material na entrada. **Não planejados** são digitados na aba Detalhe da `MIRO` e, conforme a configuração, são rateados entre os itens ou vão para uma conta separada.
- **Autofaturação (ERS, `MRRL`)**: o fornecedor não manda fatura; o sistema gera a partir do pedido e das entradas. Exige o indicador ERS no fornecedor (dados de compras) e, no item do pedido, ERS, revisão baseada em EM e código de imposto, sem preço estimado.
- **EM/EF com saldo** acontece quando entrada e fatura não batem. Se não vir mais nada para o item, limpa-se com `MR11` (estorno da limpeza: `MR11SHOW`). A contrapartida segue a mesma lógica de S, V ou consumo.

Fontes: [Débitos/créditos posteriores](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br/entrada-de-debitos-creditos-posteriores_a4a4bfec-369b-4d2c-8df5-2f1b007fa815_pt-BR), [Notas de crédito e estornos](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br/processamento-de-notas-de-credito-e-estornos_a_8d9bfdb995f5_0_1786658669841_pt-BR), [Custos complementares](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br/entrada-de-custos-complementares-de-aquisicao_a_412faf9e3d98_0_1786658669841_pt-BR), [Faturamento de entrada de mercadorias](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br/realizacao-do-faturamento-de-entrada-de-mercadorias_c4e6e0d3-c6cd-4ba3-bdd6-d2b1a61e4ff3_pt-BR) e [Atualização de contas EM/EF](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br/execucao-da-atualizacao-de-contas-em-ef_bbfd1a18-0dcf-475b-80bb-760a9693e840_pt-BR), SAP Learning.

**Leia:** SAP: unidades 3 a 5 do S4515 | BR.

**Pratique:**

1. `MIRO` operação "Débito posterior": cobrança extra de R$ 200 no item.
2. `MIRO` com custo de frete não planejado na aba Detalhe.
3. `MIRO` operação "Nota de crédito": devolução de 50 UN.
4. `MRRL`: autofaturação dos pedidos do fornecedor 200160, que tem ERS ativo.
5. `MR11`: limpeza da conta GR/IR para pedido fechado com diferença.

**Confira:** um débito posterior mexe no estoque? Depende de quê?

**Resolução do chamado:** Com ERS (autofaturação) a empresa gera a fatura a partir das entradas, via MRRL, normalmente num job. Se o job não rodou ou falhou, as entradas ficam sem fatura. Rode a MRRL para o 200160 no simulador e confira a fatura criada.

**Quiz:**

1. ERS gera a fatura a partir de:
    - [x] Entradas de mercadoria e condições do pedido
    - [ ] Nota enviada pelo fornecedor
    - [ ] Requisições

    Por quê: Sem nota do fornecedor: entrada x preço do pedido.

2. Qual transação executa o ERS?
    - [x] MRRL
    - [ ] MRKO
    - [ ] MIRO

    Por quê: MRRL = Evaluated Receipt Settlement.

3. Um débito posterior mexe no estoque?
    - [x] Depende de ainda haver estoque do material (e do controle de preço)
    - [ ] Nunca
    - [ ] Sempre

    Por quê: Com preço V e estoque suficiente vai para o estoque; senão para diferença de preço.

### Aula 21. Avaliação de material e determinação de contas

**Chamado INC0050221 · Prioridade 3 · Controladoria:** "O preço padrão do PAR-M8 foi alterado e apareceu um lançamento numa conta de reavaliação. Que conta é essa e de onde ela vem?"

**Objetivo:** seguir o valor de um movimento até a conta contábil: tipo de movimento > chave de operação > classe de avaliação > conta.

**Entenda (resumo da fonte oficial):**

- Todo movimento gera **documento de material**; se for relevante para avaliação, gera também **documento contábil** (empresa + número + exercício). Transferência dentro do mesmo centro não gera contábil. Documento de material não se altera: corrige-se estornando e lançando de novo.
- **Determinação automática de contas** combina três coisas: a organização (plano de contas da empresa + área de avaliação, que vem do centro, + agrupamento de avaliação), o material (**classe de avaliação**) e a operação (tipo de movimento > **chave de operação**, com modificação de conta).
- **Chaves principais**: **BSX** estoque; **WRX** compensação EM/EF; **PRD** diferença de preço (preço S ou falta de cobertura); **KDM** diferença de câmbio; **UMB** reavaliação. A **classe de avaliação** liga-se ao tipo de material pela **referência de categoria de conta**; a SAP recomenda uma classe por referência para evitar erro.

Fontes: [Analyzing Material Valuation](https://learning.sap.com/courses/describing-master-data-for-sourcing-and-procurement/analyzing-material-valuation_f73a0789-fa13-42c1-86d1-fe6be79aa124), [Describing Automatic Account Determination](https://learning.sap.com/courses/cross-functional-customizing-in-sap-s-4hana-materials-management/describing-automatic-account-determination), [Setting Up Account Determination for Specific Transactions](https://learning.sap.com/courses/cross-functional-customizing-in-sap-s-4hana-materials-management/setting-up-account-determination-for-specific-transactions) e [Creating Valuation Classes](https://learning.sap.com/courses/cross-functional-customizing-in-sap-s-4hana-materials-management/creating-valuation-classes-and-account-category-references), SAP Learning. GBB e suas modificações (VBR, VAX, INV, VNG) não aparecem nessas lições; vêm da apostila, cap. 6.2.

**Leia:** Apostila, cap. 5.3 a 5.5 e cap. 6. SAP: lição "Analyzing Material Valuation" do curso [Describing Master Data for Sourcing and Procurement](https://learning.sap.com/courses/describing-master-data-for-sourcing-and-procurement) e unidade 7 do S4510.

**Pratique:**

1. `MIGO` 101 do PAR-M8 e, no documento, clique em Doc. contábil. Anote as contas de BSX e WRX.
2. `OBYC`: ache essas contas pela classe 3000.
3. `MR21`: mude o preço padrão do PAR-M8 e veja a conta de reavaliação.
4. `CKM3` \[S/4\]: veja o ledger de materiais do PAR-M8.

**Confira:** num erro "Conta não definida para chave de operação BSX", que cinco informações você precisa para achar a linha que falta?

**Resolução do chamado:** A MR21 muda o preço e reavalia o estoque existente; a diferença vai para a conta de reavaliação, determinada pela OBYC (chave UMB). O ledger de materiais (CKM3) mostra o histórico. O chamado fecha quando você tiver feito uma MR21 e aberto a CKM3.

**Quiz:**

1. A cadeia para achar uma conta é:
    - [x] Tipo de movimento > chave de operação > classe de avaliação > conta
    - [ ] Fornecedor > pedido > conta
    - [ ] Centro > depósito > conta

    Por quê: Mais empresa (plano de contas) e área de avaliação (agrupamento).

2. A chave BSX representa:
    - [x] Conta de estoque
    - [ ] GR/IR
    - [ ] Diferença de preço

    Por quê: BSX = estoque; WRX = GR/IR; PRD = diferença de preço.

3. Qual transação mostra a determinação de contas do MM?
    - [x] OBYC
    - [ ] FB03
    - [ ] ME23N

    Por quê: OBYC (tabela T030).

### Aula 21B. Avaliação separada e classes de avaliação no customizing

**Chamado INC0050245 · Prioridade 2 · Custos:** "O aço ACO-1020 importado custa bem mais que o nacional, mas a produção diz que só existe 'um estoque' e a baixa de 50 KG saiu com o preço do nacional. Dá para separar? E por que o MM01 recusou a classe 3050 num ROH novo?"

**Objetivo:** configurar e usar avaliação separada (mesmo material, estoques com preço próprio) e entender a amarração tipo de material > referência de categoria de conta > classe de avaliação.

**Entenda (resumo da fonte oficial):**

- **Avaliação separada** permite avaliar de forma diferente estoques do mesmo material numa área de avaliação, e até usar contas diferentes, por exemplo por **origem** (nacional ou importado) ou por **tipo de suprimento** (produção própria ou compra).
- Passos: **ativar** a avaliação separada (não liga para todos os materiais, só habilita); criar as **categorias de avaliação** (o critério, ex.: origem) e os **tipos de avaliação** (os valores, ex.: NACIONAL, IMPORTADO) no nível global e ligar uns aos outros; depois, nas **definições locais**, dizer quais categorias valem em cada área de avaliação (o centro).
- No material, a **categoria de avaliação** vai na visão de contabilidade; ela diz quais tipos podem ser usados. No simulador, o cabeçalho de um material com avaliação separada tem de ter preço médio móvel (V).
- No **pedido** o tipo de avaliação é opcional; se ficar vazio, tem de ser informado na **entrada de mercadorias**. Se vier no pedido, a entrada usa esse tipo e não muda. Toda **saída** precisa dizer de qual estoque parcial sai.
- Só se ativa avaliação separada num material **sem estoque e sem documentos abertos**.
- A **classe de avaliação** (visão de contabilidade) liga o material às contas da `OBYC`. Ela só é aceita se pertencer à **referência de categoria de conta** do tipo de material (`OMS2` no tipo, `OMSK` na classe).

Fontes: [Ajustar as configurações para avaliação separada](https://learning.sap.com/courses/cross-functional-customizing-in-sap-s-4hana-materials-management-br/adjusting-settings-for-split-valuation) e [Creating Valuation Classes](https://learning.sap.com/courses/cross-functional-customizing-in-sap-s-4hana-materials-management/creating-valuation-classes-and-account-category-references), SAP Learning.

**Leia:** Apostila, cap. 5 e 6. SAP: lição "Configuring Split Valuation" do S4510.

**Pratique:**

1. `OMS2`: anote a referência de categoria de conta do tipo ROH. `OMSK`: veja quais classes pertencem a ela. No `MM01`, tente criar um ROH com a classe 3050, leia o erro e crie com a 3000.
2. `OMW0`: confira que a avaliação separada está ativa. `OMWC`: veja os tipos globais (NACIONAL, IMPORTADO...), a categoria H (origem) com os seus tipos e as definições locais do centro 1100.
3. `MM03` do ACO-1020 (visão Contabilidade 1): categoria de avaliação H. `MMBE`: os dois estoques, 600 KG NACIONAL e 400 KG IMPORTADO, com preços diferentes.
4. `ME21N`: pedido de 100 KG de ACO-1020 do fornecedor 200160 com tipo de avaliação IMPORTADO. `MIGO` 101 e `MIRO`. Confira na `MMBE` que só o IMPORTADO mudou.
5. `MIGO` 201: tire 50 KG do IMPORTADO para o centro de custo 4300 e veja na `MB51` o tipo no documento. Depois faça as tarefas T20, T37 e T40 da aba Simulados.

**Confira:** um usuário diz que a MIGO "pede um campo a mais" para o ACO-1020 e não para o PAR-M8. O que é e por quê?

**Resolução do chamado:** O ACO-1020 já tem avaliação separada por origem (categoria H): cada tipo, NACIONAL e IMPORTADO, é um estoque parcial com quantidade e preço próprios. A baixa saiu pelo preço do nacional porque foi lançada com o tipo NACIONAL; a correção é estornar e lançar de novo com o tipo IMPORTADO. Já o MM01 recusou a 3050 porque ela é de outra referência de categoria de conta, diferente da do ROH (`OMS2`/`OMSK`). O chamado fecha quando você lançar um movimento com tipo de avaliação.

**Quiz:**

1. Na avaliação separada, o que é NACIONAL e IMPORTADO?
    - [ ] Categorias de avaliação
    - [x] Tipos de avaliação da categoria "origem"
    - [ ] Classes de avaliação

    Por quê: A categoria é o critério (origem); os tipos são os valores. Classe de avaliação é outra coisa (liga o material às contas).

2. O pedido de um material com avaliação separada saiu sem tipo de avaliação. O que acontece?
    - [x] O tipo tem de ser informado na entrada de mercadorias
    - [ ] O sistema usa sempre o primeiro tipo
    - [ ] O pedido não grava

    Por quê: No pedido o tipo é opcional; vazio, a MIGO exige.

3. Por que o MM01 recusa uma classe de avaliação num tipo de material?
    - [x] A classe não pertence à referência de categoria de conta do tipo de material
    - [ ] Falta info record
    - [ ] A classe só vale no ECC

    Por quê: Tipo de material (OMS2) e classe (OMSK) se ligam pela referência de categoria de conta.

## Módulo 7. Brasil

### Aula 22. Impostos e nota fiscal no MM

**Chamado INC0050222 · Prioridade 2 · Fiscal:** "A NF de entrada saiu com ICMS calculado errado. O comprador diz que é problema do SAP."

**Objetivo:** entender como o código de imposto do pedido gera ICMS, IPI, PIS e COFINS, e onde a NF de entrada nasce.

**Entenda (resumo da fonte oficial):** todo item de fatura precisa de **código de imposto**. Com pedido, ele vem do item do pedido (que por sua vez costuma vir do info record ou do contrato); sem código no item, vale o padrão do cabeçalho definido por empresa na `OMR2`. Os códigos são criados no FI por país (`FTXP`), e um código já usado não pode ser apagado nem ter a alíquota alterada: muda-se criando um novo. No Brasil, o código de imposto aponta para os grupos e regras da localização (`J1BTAX`), que calculam ICMS, IPI, PIS e COFINS. Fonte: [Aplicação de impostos](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br/aplicacao-de-impostos_d7f084b0-dbba-4214-9d3e-3ccb4b5f5faf_pt-BR), SAP Learning. A parte de `J1BTAX` vem da apostila, porque a SAP não tem lição aberta de localização Brasil.

**Leia:** Apostila, cap. 7.1 e 7.2.

**Pratique:**

1. `ME23N`: na aba Fatura do item, ache o código de imposto; em Condições, as condições fiscais.
2. `MIRO`: confira a aba Imposto e os valores calculados.
3. `J1B3N`: exiba a NF criada pela entrada/fatura e confira CFOP, NCM e bases.
4. `J1BTAX` e `FTXP`: veja como o código de imposto é configurado.
5. `J1BNFE`: monitor de NF-e.

**Confira:** de onde vem o CFOP na NF de entrada? Por que um código de imposto errado vira ticket de fiscal e não de MM?

**Resolução do chamado:** O cálculo vem do código de imposto do item do pedido (que normalmente veio do info record) e das regras da localização (J1BTAX). Confira o código no pedido (ME23N), o cálculo na MIRO e na NF (J1B3N) e a configuração na J1BTAX. Código errado no pedido é correção de dado mestre/pedido, com o fiscal definindo o código certo.

**Quiz:**

1. De onde o item do pedido tira o código de imposto?
    - [x] Normalmente do info record ou do contrato
    - [ ] Do fornecedor
    - [ ] Do centro

    Por quê: Sem info record, vale o padrão ou o informado manualmente.

2. Onde se vê a NF criada pela entrada/fatura?
    - [x] J1B3N
    - [ ] FB03
    - [ ] ME23N

    Por quê: J1B3N exibe a nota fiscal (J_1BNFDOC).

3. Um código de imposto já usado pode ter a alíquota alterada?
    - [ ] Sim, na FTXP
    - [x] Não; cria-se um novo código
    - [ ] Só com nota SAP

    Por quê: Mudar um código usado distorceria documentos antigos.

### Aula 22B. NF-e de entrada: do XML à MIGO e à MIRO

**Chamado INC0050247 · Prioridade 2 · Recebimento fiscal:** "Chegaram três notas hoje e o monitor de entrada está colorido: uma verde, uma vermelha e uma amarela. O almoxarifado quer dar entrada e a gente não sabe o que pode e o que não pode."

**Objetivo:** ler o XML da NF-e do fornecedor, conferir com o pedido, registrar a manifestação do destinatário e lançar entrada e fatura a partir do XML.

**Entenda:**

- **O caminho do XML.** O fornecedor emite a NF-e, a SEFAZ autoriza e o XML chega à empresa (e-mail, portal ou download da SEFAZ). A **mensageria** (GRC NF-e, DRC ou um produto de terceiros) recebe, valida a assinatura e a autorização e mostra num monitor. O SAP não confere sozinho o comercial: é o monitor que compara o XML com o pedido.
- **A conferência.** Os campos que mais travam: `xPed`/`nItemPed` (pedido e item que o fornecedor informou), CNPJ do emitente x fornecedor do pedido, NCM, quantidade (`qCom`) x quantidade em aberto, preço (`vUnCom`) x preço do pedido. Divergência de preço ou quantidade não se resolve no recebimento: o comprador corrige o pedido, ou a nota é recusada.
- **Manifestação do destinatário.** Eventos que a empresa envia à SEFAZ sobre a nota: 210210 Ciência da operação, 210200 Confirmação da operação, 210220 Desconhecimento da operação e 210240 Operação não realizada. Recusar mercadoria com nota errada é 210240.
- **Entrada e fatura a partir do XML.** Validada a nota, a MIGO é lançada com o pedido do XML e o número da NF na nota de remessa; a MIRO recebe número, série, chave de acesso e valor da nota. Na reforma, o grupo `IBSCBS` do XML (CST e cClassTrib) também é conferido, e em 2026 é informativo.
- **No dia a dia.** No GRC o monitor de entrada fica no próprio GRC; no DRC é o eDocument Cockpit (`EDOC_COCKPIT`); nas mensagerias de terceiros cada uma tem o seu. A tela muda, os passos não. O GRC NF-e teve fim de manutenção em 31/12/2025, e o sucessor é o DRC ([blog SAP](https://blogs.sap.com/2023/04/13/sap-electronic-invoicing-for-brazil-sap-nfe-end-of-maintenance/)).

Fonte: [Discovering SAP Document and Reporting Compliance](https://learning.sap.com/courses/sap-btp-fundamentals-level-3-advanced-services-integration-enterprise-architecture/managing-sap-document-and-reporting-compliance), SAP Learning, e o Manual de Orientação do Contribuinte da NF-e (eventos do destinatário) no Portal Nacional da NF-e.

**Leia:** Apostila, cap. 7.6.

**Pratique:**

1. `EDOC_COCKPIT`: veja as três notas e o status de cada uma.
2. NF-e 7781 (verde): abra a aba XML e ache `xPed`, `qCom`, `vUnCom` e o grupo `IBSCBS`. Registre a Ciência da operação (Manifestar) e use Lançar entrada: confira na MIGO o pedido e a nota de remessa e lance. Volte e use Lançar fatura.
3. NF-e 7790 (vermelha): na Conferência, ache o campo divergente. Decida com o "comprador": corrigir o pedido na `ME22N` ou registrar 210240. É o chamado INC0041096.
4. NF-e 4533 (amarela): sem `xPed`. Ache o pedido do 200160 para CHP-AC2 (`ME2L`), atribua e lance a entrada. É o chamado INC0041098.
5. Aba Documentos SAP: veja o documento de material e a fatura ligados à nota.

**Confira:** o almoxarifado quer dar entrada numa nota vermelha "porque o material está certo". O que você responde? Que evento a empresa manda quando recusa a mercadoria?

**Resolução do chamado:** Verde é nota conferida com o pedido: pode dar entrada (MIGO) e depois lançar a fatura (MIRO) a partir do XML. Vermelha é divergência (na 7790, o preço): não se dá entrada; o comprador corrige o pedido ou a empresa registra 210240 e pede nota nova. Amarela é nota sem pedido: alguém precisa atribuir o pedido certo antes. O chamado fecha quando uma NF-e tiver entrada lançada pelo monitor e você tiver registrado uma manifestação.

**Quiz:**

1. A NF-e chegou com preço unitário maior que o do pedido. O que o recebimento faz?
    - [ ] Dá entrada e deixa a MIRO resolver
    - [x] Não dá entrada: o comprador confirma e corrige o pedido, ou a nota é recusada
    - [ ] Muda o preço no XML

    Por quê: O XML é assinado e não pode ser alterado. Entrar com divergência joga o problema para a MIRO (bloqueio R) e para o pagamento.

2. Qual evento a empresa registra quando recusa a mercadoria de uma NF-e?
    - [ ] 210210 Ciência da operação
    - [ ] 210200 Confirmação da operação
    - [x] 210240 Operação não realizada

    Por quê: 210240 informa à SEFAZ que a operação não aconteceu; 210220 é para nota que a empresa nem reconhece.

3. O XML veio sem `xPed`. Qual é a ação certa?
    - [x] Achar o pedido em aberto do fornecedor e atribuir no monitor
    - [ ] Criar um pedido novo igual à nota
    - [ ] Lançar a entrada sem pedido (movimento 501)

    Por quê: O pedido já existe; falta só a referência. Criar pedido ou entrada sem pedido duplica compromisso e perde o controle de compras.

### Aula 23. IBS e CBS no MM

**Chamado INC0050223 · Prioridade 3 · Fornecedor 200150:** "Na fatura de dezembro apareceu CBS de 0,9% e IBS de 0,1%, mas o total a pagar não mudou. Vocês calcularam errado?"

**Objetivo:** saber o que a reforma muda no ciclo de compras e onde isso aparece nas telas que você já domina.

**Entenda (fontes oficiais):**

- A SAP mantém a KBA [3642384, Brazil Tax Reform Troubleshooting Guide](https://userapps.support.sap.com/sap/support/knowledge/en/3642384), que cobre ECC 6.0, S/4HANA e DRC (NF-e) nas áreas de MM, SD e localização, com base na EC 132/2023 e na LC 214/2025, e é atualizada conforme surgem problemas. **Só a prévia é aberta**; o texto completo exige login de cliente SAP (S-user) no SAP for Me. Clientes da Rimini sem contrato SAP podem não ter esse acesso: vale perguntar ao time L4 que fonte eles usam.
- A KBA pública [3679926](https://userapps.support.sap.com/sap/support/knowledge/en/3679926) (S/4HANA Cloud) diz que os novos tipos de imposto entram aos poucos e que em **2026 são estatísticos**: aparecem na nota, mas não precisam de chave contábil. A SAP prevê entregar o conteúdo contábil para 2027.
- Na prática: em 2026 a CBS (0,9%) e o IBS (0,1%) são destacados mas não mudam o valor a pagar. O erro típico de ticket é classificação tributária (CST, cClassTrib) faltando ou errada, e não valor errado. Para o regime regular, informar o grupo IBS/CBS na NF-e é obrigatório desde 3/8/2026 (Ato Conjunto RFB/CGIBS 4/2026), mas a rejeição 1115 ("Grupo IBSCBS não informado") ainda está só em homologação; em produção a nota passa e o erro aparece depois, em auditoria ou no cliente.

As notas técnicas da NF-e (NT 2025.001 e 2025.002) são públicas no Portal Nacional da NF-e e são a referência oficial para os campos novos.

**Leia:** Apostila, cap. 7.3 a 7.5.

**Pratique:**

1. Refaça o P2P da aula 3 e acompanhe, em cada tela, os campos de CBS e IBS do ano-teste de 2026 (CBS 0,9%, IBS 0,1%).
2. Na NF (`J1B3N`), ache CST e cClassTrib e explique o que cada um diz.
3. Escreva em 5 linhas como você explicaria a um cliente por que a CBS aparece na fatura mas não muda o valor a pagar em 2026.

**Confira:** que dado do cadastro de material ou de fornecedor um erro de classificação tributária costuma apontar?

**Resolução do chamado:** Não está errado. 2026 é o ano-teste da reforma: CBS 0,9% e IBS 0,1% são destacados nos documentos fiscais, mas quem cumpre as obrigações acessórias fica dispensado do recolhimento. Por isso são informativos e não mudam o total. Mostre os campos de CBS e IBS na NF (J1B3N).

**Quiz:**

1. Em 2026, a CBS destacada na nota:
    - [x] É informativa: não muda o total a pagar para quem cumpre as obrigações
    - [ ] Substitui o PIS
    - [ ] É cobrada em dobro

    Por quê: Ano-teste: destaque obrigatório, sem recolhimento efetivo.

2. Quais tributos a CBS substitui?
    - [x] PIS e COFINS
    - [ ] ICMS e ISS
    - [ ] IPI

    Por quê: CBS (União) substitui PIS e COFINS; IBS substitui ICMS e ISS.

3. Qual campo da NF-e diz a classificação tributária de IBS/CBS do item?
    - [x] cClassTrib
    - [ ] CFOP
    - [ ] NCM

    Por quê: Junto com o CST do IBS/CBS, o cClassTrib define o tratamento.

### Aula 23B. Reforma tributária no MM na prática: pedido, NF-e e contabilização

**Chamado INC0050224 · Prioridade 2 · Fiscal:** "A NF-e 4520 do fornecedor 200160 foi escriturada com CBS e IBS zerados, mas o XML do fornecedor destaca os dois. Precisamos achar a causa antes da apuração."

**Objetivo:** seguir a CBS e o IBS do pedido até a contabilização, saber o que muda entre 2026 e 2027 e diagnosticar os chamados mais comuns da virada.

**Entenda (fontes oficiais):**

- **O calendário que manda no sistema.** Em 2026 é o ano-teste: CBS de 0,9% e IBS de 0,1% (só a parcela estadual; a municipal é zero) são destacados nos documentos fiscais eletrônicos. Quem cumpre as obrigações acessórias está dispensado de recolher. Para o regime regular, preencher o grupo IBS/CBS na NF-e é obrigatório desde 3/8/2026 (Ato Conjunto RFB/CGIBS 4/2026); a rejeição 1115 de nota sem o grupo vale em homologação e, em produção, ainda não tem data (NT 2025.002, "implementação futura"). A NT 2025.002 já passou da v1.61 (dez/2026), então confira sempre a versão mais nova no Portal Nacional da NF-e. Para Simples Nacional e MEI (CRT 1, 2 e 4), IBS e CBS só valem a partir de 2027 (art. 348 da LC 214/2025), com as regras da nota ainda por sair em NT futura. Em 2027 a CBS entra de verdade, o PIS e a COFINS deixam de existir, o Imposto Seletivo começa e o IPI vai a zero (exceto Zona Franca de Manaus). Em 2027 e 2028 o IBS continua simbólico (0,05% estadual e 0,05% municipal). De 2029 a 2032 o ICMS e o ISS caem aos poucos enquanto o IBS sobe, e em 2033 o sistema novo está completo. Fontes: [LC 214/2025](https://planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm) e o [comunicado da Receita Federal e do Comitê Gestor do IBS sobre o ambiente beta de 2026](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/reforma-tributaria-do-consumo/comunicado-sobre-o-ambiente-de-producao-beta-versao-1-dezembro25).
- **No pedido (ME21N/ME23N).** Nada muda no jeito de comprar: o código de imposto do item continua decidindo o cálculo. O que muda é que ele também tem que levar a CBS e o IBS e a classificação tributária. Em 2026 os dois são calculados à parte e não mexem no valor líquido do pedido nem no custo do material. Pedido aberto em 2026 e faturado em 2027 com código de imposto antigo é um chamado previsível na virada.
- **Na NF-e.** A NT 2025.002 (Portal Nacional da NF-e) criou, por item, o grupo `IBSCBS`: **CST** do IBS/CBS (3 dígitos), **cClassTrib** (classificação tributária, 6 dígitos), base de cálculo e os subgrupos `gIBSUF`, `gIBSMun` e `gCBS`, com alíquota e valor de cada um; os totais vão em `IBSCBSTot`. Desde janeiro de 2026 a apuração assistida da Receita processa documentos com CST 000 (tributação integral) e 200 (alíquota reduzida); os outros CST entram ao longo do ano. No SAP, esses dados aparecem nos impostos da NF (`J1B3N`, tabela `J_1BNFSTX`) e no XML (monitor `J1BNFE`).
- **Na contabilização (MIRO).** A SAP trata os novos impostos como **estatísticos em 2026**: saem na nota, mas não precisam de chave contábil, e o conteúdo contábil está previsto para 2027 (KBA pública [3679926](https://userapps.support.sap.com/sap/support/knowledge/en/3679926)). A partir de 2027 a CBS paga na compra vira **crédito** (conta de imposto a recuperar, como o PIS/COFINS de hoje), num modelo de não cumulatividade ampla. Por isso a determinação de contas e o código de imposto vão mudar no customizing, e é aí que nascem chamados de "conta não definida" ou "imposto indo para custo".
- **Onde o suporte entra.** A KBA [3642384](https://userapps.support.sap.com/sap/support/knowledge/en/3642384) é o guia de troubleshooting da SAP para a reforma (só a prévia é aberta). Cliente da Rimini usa a solução da Rimini para a reforma (Apostila, cap. 7.5): confirme com o time L4 os nomes de objetos, condições e códigos que ela usa.

**Os quatro chamados mais comuns da reforma no MM:**

| Sintoma | Onde olhar | Causa típica |
| --- | --- | --- |
| NF-e rejeitada ou com aviso por classificação tributária | `J1BNFE`, `SLG1` | CST ou cClassTrib faltando no cadastro (material/NCM) ou no código de imposto |
| CBS/IBS zerados numa nota que o fornecedor destacou | `J1B3N`, `SLG1`, `ST22`, `J1BTAX` | Falta de registro de imposto para o grupo na tabela fiscal |
| Pedido antigo faturado com código de imposto velho | `ME23N` (aba Fatura), `MIRO` (aba Imposto) | Código de imposto sem CBS/IBS no item do pedido |
| "Conta não definida" na MIRO (a partir de 2027) | `OBYC`, `FTXP` | Chave contábil do imposto novo sem conta |

**Leia:** Apostila, cap. 7.3 a 7.5. Para o detalhe dos campos, a NT 2025.002 no Portal Nacional da NF-e.

**Pratique:**

1. `ME23N` do pedido 4500000456: na aba Condições do item, ache CBS e IBS e confirme que o valor líquido não muda.
2. `MIRO` do mesmo pedido: na aba Imposto, veja CBS 0,9% e IBS 0,1% informativos e o total da fatura.
3. `J1B3N`: abra a NF e encontre CST, cClassTrib, base e valores de CBS e IBS.
4. Chamado da NF 4520: `J1B3N` (impostos zerados) > `SLG1` (log) > `ST22` (dump do dia) > `J1BTAX` (registro que falta).
5. `SE16N` da tabela `J_1BNFSTX`: veja as linhas de imposto da NF direto na tabela.

**Confira:** em 2027, para onde vai a CBS paga numa compra para estoque: custo do material ou imposto a recuperar? Que chamado você espera se o código de imposto do pedido não foi atualizado?

**Resolução do chamado:** Siga a trilha: J1B3N mostra a nota com CBS/IBS zerados; a SLG1 tem o log da NF e a ST22 o dump do dia; a causa é a falta de registro de IBS/CBS para o grupo de imposto na J1BTAX. A correção é de customizing fiscal (com aprovação do fiscal e transporte), não do MM. O chamado fecha quando você tiver visto a J1BTAX e a SLG1.

**Quiz:**

1. Em 2026, a SAP trata IBS e CBS como:
    - [x] Impostos estatísticos: aparecem na nota, sem chave contábil
    - [ ] Impostos com conta a recuperar
    - [ ] Custo do material

    Por quê: KBA 3679926: estatísticos em 2026; conteúdo contábil previsto para 2027.

2. A partir de 2027, a CBS na compra para revenda ou industrialização vira:
    - [x] Crédito a recuperar, como o PIS/COFINS de hoje
    - [ ] Custo do estoque
    - [ ] Despesa

    Por quê: A reforma é não cumulativa: imposto pago na compra gera crédito.

3. CBS zerada numa NF com destaque do fornecedor costuma apontar:
    - [x] Falta de configuração/registro de imposto ou classificação tributária
    - [ ] Erro na MIGO
    - [ ] Fornecedor bloqueado

    Por quê: É dado fiscal (J1BTAX, cClassTrib, CST), não de MM.

### Aula 23C. Aplicar uma entrega fiscal de IBS/CBS, do release note ao teste

**Chamado INC0050232 · Prioridade 2 · Fiscal:** "Chegou o pacote fiscal BR-2026.12, que corrige a regra de IBS/CBS da chapa de aço comprada de Minas. Podem aplicar em produção e confirmar que as notas novas saem com CBS e IBS?"

**Objetivo:** aplicar uma correção fiscal como o suporte faz no dia a dia: ler o release note, reproduzir o problema antes, importar o transporte, testar depois e dizer ao cliente o que a correção resolve e o que não resolve.

**Entenda:**

- **Como uma entrega fiscal chega.** Na Rimini Street, a equipe de atualizações fiscais pesquisa a lei, os desenvolvedores mudam os objetos, o QA testa, e o cliente recebe os objetos com instruções de instalação, release notes e um guia dos objetos para testar e levar à produção ([Rimini Street: tax, legal and regulatory updates](https://www.riministreet.com/solutions/support-services/tax-legal-regulatory-updates)). Na SAP o caminho equivalente seria uma nota aplicada pela SNOTE. Nos dois casos o trabalho do suporte é o mesmo: entender o que muda, aplicar na ordem certa e provar que funcionou. \[Suposição: o pacote BR-2026.12, a request e os objetos desta aula são fictícios. Confirme com o time L4 o formato real das entregas.\]
- **Leia o release note antes de tudo.** Ele diz o problema corrigido, os pré-requisitos, os objetos, os passos manuais e como testar. Pular essa leitura é a causa mais comum de "apliquei e não funcionou".
- **Reproduza antes, teste depois.** Sem um "antes" documentado (print da NF com CBS zerada, log da SLG1), você não consegue provar que a correção resolveu.
- **Transporte, não digitação.** Produção não aceita customizing direto (SCC4): a correção vem numa request, que se confere na SE09 (objetos) e se importa na STMS, na ordem DEV > QAS > PRD.
- **A correção não é retroativa.** Documentos já lançados continuam como estão. O que fazer com eles (estornar e lançar de novo, ajuste manual ou nada, já que em 2026 o IBS e a CBS são informativos) é decisão do fiscal do cliente, não do suporte.

**Release note do pacote (fictício):**

> **BR-2026.12 · IBS/CBS: regra para NCM 7208.39.90 em entradas interestaduais**
>
> **Problema corrigido:** NF-e de entrada de NCM 7208.39.90 com CFOP 2101 grava CBS e IBS com valor zero; a SLG1 (objeto J1BNFE, subobjeto REFORMA) mostra "Nenhuma regra de IBS/CBS encontrada".
>
> **Objetos:** request `DEVK900140` com a tabela de regras (entrada nova: NCM 7208.39.90, CFOP 2101, CST 000, cClassTrib 000001, CBS 0,90%, IBS UF 0,10%) e o programa de determinação.
>
> **Pré-requisito:** request `DEVK900101` (regras iniciais) já importada.
>
> **Passos manuais:** nenhum.
>
> **Teste:** lance uma entrada e uma fatura de NCM 7208.39.90 de fornecedor de fora de SP e confira CBS e IBS na J1B3N e o log na SLG1.
>
> **Limitação:** não reprocessa notas já lançadas.

**Leia:** Apostila, cap. 7.5; aulas 23B (o diagnóstico da NF 4520) e 28 (transportes).

**Pratique:**

1. **Antes:** `MIRO` do pedido 4500000457 (chapa CHP-AC2 do fornecedor 200160, de MG), que já tem 1.000 KG recebidos e não faturados. Abra a NF na `J1B3N` e o log na `SLG1`: CBS e IBS zerados, "nenhuma regra".
2. `SE09`: selecione a request `DEVK900140` e veja os objetos. Confira na lista que a `DEVK900101` (pré-requisito) já foi importada.
3. `STMS`: importe a `DEVK900140` em PRD.
4. `J1BTAX`, aba Reforma: IBS/CBS: a regra nova aparece.
5. **Depois:** `MIGO` 101 dos outros 1.000 KG do pedido 4500000457 e `MIRO`. Na `J1B3N`, CBS e IBS calculados; na `SLG1`, "Regra IBS/CBS encontrada".
6. Escreva a resposta ao cliente em 4 linhas: o que foi aplicado, como você testou, o que mudou e o que não mudou (notas antigas).

**Confira:** por que você lançou a fatura do passo 1 antes de importar? O que você responderia se o fiscal pedisse para "corrigir a NF 4520 pela STMS"?

**Resolução do chamado:** Leia o release note, reproduza o erro (NF com CBS zerada e log "nenhuma regra"), confira os objetos e o pré-requisito na SE09, importe a DEVK900140 na STMS e teste com uma nota nova do mesmo NCM e CFOP: CBS e IBS calculados e log verde. Responda ao cliente com o antes e o depois e deixe claro que as notas já lançadas não mudam; o que fazer com elas é decisão do fiscal. O chamado fecha quando a request estiver importada e uma NF nova de NCM 7208.39.90 sair com CBS.

**Quiz:**

1. Antes de importar uma correção fiscal em produção, o primeiro passo é:
    - [x] Ler o release note e reproduzir o problema para ter o "antes"
    - [ ] Importar logo, porque o pacote já foi testado
    - [ ] Pedir ao usuário para lançar notas até funcionar

    Por quê: o release note diz pré-requisitos, passos manuais e como testar; sem o "antes" você não prova a correção.

2. Depois de importar a regra nova, a NF 4520 (lançada antes) passa a ter CBS?
    - [ ] Sim, a STMS reprocessa as notas
    - [x] Não, a correção vale para documentos novos
    - [ ] Só se rodar a MMPV

    Por quê: correções de customizing e de determinação não são retroativas; documentos antigos são decisão do fiscal.

3. Por que a correção chega numa request de transporte e não digitada em produção?
    - [x] Porque produção não aceita modificações (SCC4) e toda mudança precisa passar por DEV e QAS
    - [ ] Porque a J1BTAX não existe em produção
    - [ ] Porque a SE09 é mais rápida

    Por quê: o cliente de produção é fechado a modificações; o transporte garante rastreabilidade e teste antes.

## Módulo 8. Engenheiro de suporte SAP

Este módulo é o que nenhum curso de MM ensina e o que mais pesa no dia a dia da Rimini Street: transformar um ticket em diagnóstico. Os clientes da Rimini em geral não têm mais contrato de suporte com a SAP, então a solução costuma sair da análise do próprio sistema e de correções da Rimini, e não de uma nota nova da SAP. \[Suposição: confirme com o time L4 como as correções são entregues.\]

### Aula 24. Anatomia de um ticket

**Chamado INC0050225 · Prioridade 3 · Usuário (Almoxarifado):** "A MIGO deu erro."

**Objetivo:** ler um ticket e montar as perguntas certas antes de abrir o SAP: o quê, onde (mandante, empresa, centro), quando começou, mensagem exata, documento de exemplo e o que mudou.

**Leia:** Apostila, cap. 9.1, 9.2 e 13 (casos clássicos).

**Pratique:**

1. Pegue três tickets reais de MM que você já viu (sem dados de cliente) e reescreva cada um no formato: sintoma, transação, mensagem com classe e número, documento de exemplo, hipótese.
2. No simulador, reproduza o sintoma de um deles e anote o caminho até a causa.

**Confira:** por que "MIGO deu erro" não é um ticket analisável? O que você pediria ao usuário?

**Resolução do chamado:** Esse ticket não é analisável. Peça antes de abrir o SAP: transação, mensagem exata com classe e número (duplo clique na mensagem), documento de exemplo (pedido ou material), centro e depósito, desde quando acontece e o que mudou. Reescreva o ticket no formato sintoma / transação / mensagem / documento / hipótese e marque como resolvido.

**Quiz:**

1. Qual é a primeira coisa que você pede num ticket "a MIGO deu erro"?
    - [x] Mensagem exata com classe e número e um documento de exemplo
    - [ ] Acesso a produção
    - [ ] Reiniciar o servidor

    Por quê: Sem mensagem e exemplo não há como reproduzir.

2. "O que mudou?" serve para:
    - [x] Achar a causa em transportes, cadastros ou volume novos
    - [ ] Culpar o usuário
    - [ ] Fechar o ticket

    Por quê: Algo que funcionava e parou quase sempre tem uma mudança por trás.

3. Onde se vê classe e número de uma mensagem no SAP GUI?
    - [x] Duplo clique na mensagem (ajuda de desempenho)
    - [ ] F4
    - [ ] Ctrl+P

    Por quê: O texto longo mostra a classe (ex.: M7) e o número (ex.: 021).

### Aula 25. Tabelas: SE16N, SE11 e o mapa do MM

**Chamado INC0050226 · Prioridade 3 · Contabilidade:** "Preciso saber o documento contábil da fatura do pedido 4500000453, mas não tenho acesso à MIRO."

**Objetivo:** achar qualquer documento de MM direto nas tabelas e saber como elas se ligam.

**Leia:** Apostila, cap. 8 (cola de tabelas) e 12.1.

**Pratique:**

1. Pedido: `EKKO` (cabeçalho) > `EKPO` (item) > `EKET` (divisões) > `EKBE` (histórico).
2. Material: `MARA` > `MARC` (centro) > `MARD` (depósito) > `MBEW` (avaliação).
3. Movimento: `MKPF`/`MSEG` no ECC, `MATDOC` \[S/4\].
4. Fatura: `RBKP`/`RSEG`. Contábil: `BKPF`/`BSEG` no ECC, `ACDOCA` \[S/4\].
5. NF Brasil: `J_1BNFDOC` (cabeçalho), `J_1BNFLIN` (item), `J_1BNFSTX` (impostos).
6. Em `SE11`, abra `EKPO` e veja chaves, elementos de dados e a tabela de verificação de um campo.

**Confira:** a partir do número do pedido, como você chega no documento contábil da fatura só por tabelas?

**Resolução do chamado:** Só por tabelas: EKBE (histórico do pedido) dá o documento de fatura; RBKP/RSEG mostram a fatura; o documento contábil fica em BKPF/ACDOCA com a chave de referência (AWKEY = nº fatura + ano). Use SE16N e SE11. O chamado fecha quando você tiver usado as duas.

**Quiz:**

1. Onde fica o histórico de entradas e faturas do pedido?
    - [x] EKBE
    - [ ] EKET
    - [ ] EBAN

    Por quê: EKBE = histórico do documento de compras.

2. No S/4HANA, os documentos de material ficam em:
    - [x] MATDOC
    - [ ] MSEG apenas
    - [ ] MARD

    Por quê: MATDOC substitui MKPF/MSEG (que viram visões de compatibilidade).

3. Para ver campos, chaves e tabela de verificação de uma tabela, use:
    - [x] SE11
    - [ ] SE16N
    - [ ] SM37

    Por quê: SE11 = dicionário de dados; SE16N = conteúdo.

### Aula 26. Logs, erros e autorizações

**Chamado INC0050227 · Prioridade 2 · Comprador:** "Gravei o pedido, apareceu o número, mas quando vou exibir dá que o pedido não existe."

**Objetivo:** saber onde olhar para cada tipo de falha.

**Fonte oficial:** a SAP não tem lição aberta no SAP Learning sobre essas transações, e o SAP Help Portal não pôde ser lido daqui. O conteúdo desta aula vem da apostila e da prática no simulador. Para aprofundar, busque no help.sap.com por "ABAP Runtime Error ST22", "System Log SM21" e "SU53 authorization check".

**Leia:** Apostila, cap. 12.2 e 12.3.

**Pratique:**

1. `SU53`: depois de um "Sem autorização", veja o objeto e o campo que faltaram. Para provocar o erro: abra a tabela PA0008 no SE16N ou lance o movimento 551 no centro 1200.
2. `ST22`: leia um dump (tipo de erro, programa, linha, "O que aconteceu").
3. `SM21`: log do sistema na hora do erro.
4. `SM37`: job do MRP ou do `MRRL` que falhou; abra o log do job.
5. `SLG1`: log de aplicação (muito usado por interfaces e NF-e).
6. `SM13`: atualização que falhou depois de gravar (documento "sumiu").
7. Mensagem: clique duas vezes na mensagem de erro e leia o texto longo; anote classe e número (ex.: M7 021, ME 083).
8. `WE02`: filtre IDocs de entrada com status 51 e leia o texto do status. Um IDoc é a mensagem de uma interface (EDI com fornecedor, outro sistema): o registro de controle diz quem mandou e o tipo (`ORDRSP` = confirmação de pedido, `INVOIC` = fatura, `DESADV` = aviso de remessa), os segmentos trazem os dados e os status contam a história (53 = gravado, 51 = erro, 64 = esperando processamento, 69 = editado). Corrija a causa e reprocesse na `BD87`. É o chamado INC0041100 da fila.

**Confira:** usuário diz "gravei o pedido mas ele não existe". Qual transação primeiro?

**Resolução do chamado:** Sintoma clássico de atualização que falhou depois da gravação: o número foi dado, mas a gravação no banco (update task) abortou. Olhe a SM13 (atualizações com erro), e o dump na ST22 se houver. O chamado fecha quando você tiver aberto a SM13.

**Quiz:**

1. "Gravei e sumiu": qual transação primeiro?
    - [x] SM13
    - [ ] SU53
    - [ ] SE91

    Por quê: SM13 mostra atualizações que falharam.

2. Depois de "Sem autorização", você roda:
    - [x] SU53
    - [ ] ST22
    - [ ] SM21

    Por quê: SU53 mostra o objeto e os campos que faltaram.

3. Log de aplicação, muito usado por NF-e e interfaces:
    - [x] SLG1
    - [ ] SM37
    - [ ] SE09

    Por quê: SLG1 = Application Log.

### Aula 27. Debug básico

**Chamado INC0050228 · Prioridade 3 · L4 (time de suporte):** "A mensagem ME 083 aparece ao gravar o pedido no cliente. Precisamos saber se é padrão ou de um programa Z."

**Objetivo:** seguir um erro até o ponto do código que o dispara, sem ser programador ABAP.

**Entenda (resumo da fonte oficial):** o debugger para a execução num **breakpoint** (do usuário, que fica salvo depois do logoff) e deixa seguir passo a passo: **F5** entra em cada instrução, **F6** passa por cima de uma chamada, **F7** sai da rotina atual, **F8** continua até o próximo breakpoint. Há breakpoints de instrução (param em qualquer comando de um tipo, como `MESSAGE`), de exceção e condicionais. **Watchpoint** para quando uma variável muda. Na visão de variáveis dá para ver e, com autorização, alterar valores, inclusive tabelas internas. Fonte: [Debugging an ABAP Program](https://learning.sap.com/courses/basic-abap-programming/debugging-an-abap-program_d070e545-efd5-4d87-8b75-20f18d7b7d3b), SAP Learning (mostrado no Eclipse/ADT; no SAP GUI a lógica e as teclas são as mesmas, e o `/h` liga o debug antes da próxima ação).

**Leia:** Apostila, cap. 12.4.

**Pratique:**

1. `/h` antes de gravar no `ME21N` e avance com F5/F6/F7/F8. (o `/h` já existe no simulador)
2. `SE91`: ache a mensagem e use "onde utilizado" para ver os programas que a emitem.
3. Ponto de parada na instrução `MESSAGE` e watchpoint num campo.
4. Conheça os pontos de ampliação mais comuns de MM: BAdI `ME_PROCESS_PO_CUST` (pedido), `MB_MIGO_BADI` (MIGO), exits de `MRM` (MIRO). Ver em `SE18`/`SE19` e `SMOD`/`CMOD`.

**Confira:** como saber se um erro vem do padrão SAP ou de uma customização do cliente (programa começando com Z ou Y)?

**Resolução do chamado:** Na SE91, procure a mensagem (classe e número) e use "onde utilizado" para ver os programas que a emitem. Se for um programa Z ou Y, é customização do cliente. No debug (/h), coloque ponto de parada na instrução MESSAGE para parar onde ela é disparada. O chamado fecha quando você tiver usado a SE91.

**Quiz:**

1. Programas do cliente geralmente começam com:
    - [x] Z ou Y
    - [ ] S
    - [ ] SAP

    Por quê: Namespace do cliente: Z* e Y*.

2. O que /h faz?
    - [x] Liga o debug na próxima ação
    - [ ] Abre ajuda
    - [ ] Fecha a sessão

    Por quê: /h ativa o modo de depuração.

3. BAdI do pedido de compra mais comum:
    - [x] ME_PROCESS_PO_CUST
    - [ ] MB_MIGO_BADI
    - [ ] MRM_HEADER_CHECK

    Por quê: ME_PROCESS_PO_CUST é o BAdI do ME21N/ME22N.

### Aula 28. Customizing, transportes e notas

**Chamado INC0050229 · Prioridade 2 · Almoxarifado:** "O erro de conta da tinta TIN-AZ foi corrigido em QAS, mas em produção continua."

**Objetivo:** saber onde mora a configuração, como ela anda entre ambientes e o que é uma nota SAP.

**Leia:** Apostila, cap. 12.5 e 12.6.

**Pratique:**

1. `SPRO`: Gestão de materiais > Compras > Pedido > Definir tipos de documento. Veja NB. O simulador deixa editar parte do customizing (tolerâncias, liberação, lista de fontes, tipos de movimento, estrutura de compras, esquema de cálculo, determinação de contas, seleção de campos, avaliação separada e MRP), grava cada mudança numa request, mostra o log no SCU3 e tem reset: faça as tarefas de customizing da aba Simulados (T13 a T20 e T36 a T43).
2. `SE09`/`SE10`: uma ordem de transporte, suas tarefas e objetos. `STMS`: fila de importação DEV > QAS > PRD.
3. `SCC4`: por que o mandante de produção não aceita customizing.
4. `SNOTE`: o que é uma nota SAP, como se verifica se está implementada e por que a Rimini muitas vezes entrega a correção por conta própria.

**Confira:** uma mudança funcionou em QAS e não em PRD. O que você compara?

**Resolução do chamado:** Customizing feito em DEV/QAS só chega em produção por transporte. Ache a request na SE09 (liberada?) e veja na STMS se foi importada em PRD. O chamado fecha quando você importar a request no simulador.

**Quiz:**

1. Por que o mandante de produção não aceita customizing direto?
    - [x] Configuração do mandante (SCC4) bloqueia alterações
    - [ ] Falta autorização da SU53
    - [ ] Porque é noite

    Por quê: SCC4 define se o mandante aceita mudanças.

2. A ordem certa é:
    - [x] Criar na DEV > liberar na SE09 > importar na STMS
    - [ ] Mudar em PRD e copiar
    - [ ] Só SNOTE

    Por quê: DEV > QAS > PRD por transporte.

3. Funcionou em QAS e não em PRD. Você compara primeiro:
    - [x] Se a request foi importada em PRD e na mesma ordem
    - [ ] O usuário
    - [ ] O fornecedor

    Por quê: Transporte faltando ou fora de ordem é a causa mais comum.

### Aula 29. Integração MM-FI na prática

**Chamado INC0050230 · Prioridade 3 · Contabilidade:** "A conta GR/IR tem saldo antigo de pedidos que o fornecedor não vai mais faturar. Como limpamos?"

**Objetivo:** fechar a ponte entre o documento de MM e o contábil, que é onde muitos tickets terminam.

**Leia:** Apostila, cap. 6. SAP: unidade 5 do S4515 | BR (manutenção da conta GR/IR).

**Pratique:**

1. `FB03`: abra o documento contábil da entrada e da fatura e compare com o `MB51`/`MIR4`.
2. `FBL1N`: partidas do fornecedor 200150; ache a fatura e o status de pagamento.
3. `FBL3N`: conta GR/IR com partidas em aberto; relacione cada uma a um pedido.
4. `MR11`: compense diferenças antigas da GR/IR. Depois rode o pagamento no F110 para o fornecedor 200150 e veja no FBL1N a fatura passar de aberta para compensada.

**Confira:** por que a conta GR/IR com saldo antigo é sintoma, e não causa?

**Resolução do chamado:** Confira no histórico do pedido (ME23N) e no FBL3N quais itens têm entrada sem fatura (ou o contrário). Confirmado com compras que não haverá fatura, compense na MR11. O chamado fecha quando você rodar a MR11.

**Quiz:**

1. Saldo antigo na GR/IR é:
    - [x] Sintoma de entrada sem fatura ou fatura sem entrada
    - [ ] Causa de erro na MIGO
    - [ ] Normal para sempre

    Por quê: A causa está no processo do pedido.

2. Qual transação compensa saldos da GR/IR?
    - [x] MR11
    - [ ] F110
    - [ ] MR8M

    Por quê: MR11 = manutenção da conta GR/IR.

3. Onde se vêem as partidas do fornecedor?
    - [x] FBL1N
    - [ ] FBL3N
    - [ ] MB51

    Por quê: FBL1N = fornecedor; FBL3N = conta do razão.

### Aula 30. Projeto final: cinco tickets simulados

**Chamado INC0050231 · Prioridade 2 · Coordenação L4:** "Plantão de fim de semana: a fila de chamados do simulador tem casos abertos. Resolva pelo menos cinco e documente diagnóstico, evidência e solução de cada um."

**Objetivo:** resolver do zero, no simulador, casos que aparecem no suporte de MM. Escreva para cada um: diagnóstico, evidência (transação, tabela, print) e solução.

**Leia:** Apostila, cap. 13 (casos clássicos).

1. "A MIRO bloqueia por preço todas as faturas do fornecedor 200150." (tolerância de 50 BRL ou 5%, liberação no MRBR)
2. "O MIGO dá erro de conta não definida para BSX." (pedido 4500000454, material TIN-AZ, classe 3050; corrija no OBYC pelo SPRO, grave a request no SE09 e importe no STMS)
3. "Não consigo lançar entrada com data de ontem, mês anterior." (MMPV/MMRV)
4. "O estoque no MMBE não bate com o MB52." (pistas: estoque 103, trânsito 303/351 ou estoque especial)
5. "A NF de entrada saiu com CBS zerada." (NF 4520; pistas no SLG1, no ST22 e no J1BTAX)

Os cinco casos mais comuns do dia a dia também estão na fila. Vale treinar todos, porque aparecem toda semana:

6. "O sistema mostra zero, mas o material está na prateleira." (SUP-01: a entrada foi para o estoque em controle de qualidade; MMBE e MIGO 321)
7. "O fornecedor não aparece no pedido." (200190 existe na contabilidade, mas não tem dados de compras na org. 1000; BP papel FLVN01 ou MK01)
8. "O item sumiu da MIGO." (pedido 4500000892 com Remessa final marcada antes da hora; ME23N histórico e ME22N aba Remessa)
9. "A requisição não vira pedido." (10001290 bloqueada pela estratégia de liberação; ME53N, ME54N e ME59N)
10. "Lançaram a entrada com a quantidade errada." (documento 5000000951 com 1.000 em vez de 100; estorno na MIGO A03 e nova entrada)

**Resolução do chamado:** Abra a Fila de chamados no painel lateral do simulador e resolva cinco. Para cada um, escreva: sintoma, transação, mensagem (classe e número), documento, causa e solução. O chamado fecha quando cinco chamados da fila estiverem resolvidos.

**Quiz:**

1. Num ticket de autorização, o suporte MM:
    - [x] Encaminha ao time de segurança com o print da SU53
    - [ ] Dá SAP_ALL
    - [ ] Fecha sem resposta

    Por quê: Autorização é de segurança/GRC.

2. Erro "BSX ... 3050 não é possível" pede:
    - [x] Entrada na OBYC por transporte
    - [ ] Mudar o pedido
    - [ ] Nova MIRO

    Por quê: Falta a conta para a classe de avaliação na determinação de contas.

3. Fatura compensada não estorna na MR8M porque:
    - [x] Precisa anular a compensação antes (FBRA)
    - [ ] A MR8M está quebrada
    - [ ] Precisa de nota SAP

    Por quê: Primeiro desfaz o pagamento, depois estorna.

## Depois do curso: certificação

O curso cobre os oito temas da prova C\_TS452 (veja a tabela de pesos na aula P6). A prova agora é prática: tarefas num sistema, 3 horas, consulta permitida, corte de 76%. Para chegar pronto: (1) termine as aulas; (2) na aba Simulados do app, faça o simulado cronometrado até passar de 76% com folga e refaça o treino dos temas fracos; (3) faça as 43 tarefas práticas no simulador sem abrir a aula; (4) faça a jornada oficial [Implementing SAP S/4HANA Cloud Private Edition, Sourcing and Procurement](https://learning.sap.com/learning-journeys/implementing-sap-s-4hana-cloud-private-edition-sourcing-and-procurement) com o sistema de prática da SAP e assista à [sessão de preparação da SAP](https://learning.sap.com/live-sessions/get-certified-sap-certified-associate-sap-s-4hana-cloud-private-edition-sourcing-and-procurement). As questões do app são originais, escritas a partir do conteúdo oficial; não são questões da prova real.

## O que o simulador ainda não faz

O simulador (mais de 140 transações, de S/4HANA e de ECC, em dezembro de 2026) cobre todos os exercícios deste curso, inclusive pagamento (`F110`), lotes, números de série e o estorno dos movimentos novos na `MIGO` A03. No `SE16N` há cerca de 35 tabelas, incluindo `MKPF`, `MSEG`, `BSEG`, `EORD`, `RESB`, `CDHDR`, `CDPOS`, `T030` e `MARV`, além das listadas na aula 25. O customizing já é editável em parte (veja a aula 28); o resto do `SPRO` ainda é só leitura.

## Quanto do conteúdo oficial está aqui

Os blocos "Entenda" resumem, em português e com link, o texto das lições oficiais do SAP Learning (cursos S4500, S4520, S4525, S4510, S4515 e de customizing de MM). As lições abrem sem login. O que ficou de fora:

- **Vídeos, demos e exercícios interativos** das lições: não têm texto na página. Ex.: o cálculo detalhado de necessidades líquidas do MRP está só em vídeo.
- **Lições lidas só pelo título**: estoque negativo, determinação de estoque e fechamento de período (`MMPV`). Esses temas vêm da apostila.
- **SAP Help Portal**: não pôde ser lido daqui. Os temas de suporte (`ST22`, `SM21`, `SU53`, transportes) vêm da apostila e da prática.
- **Notas e KBAs completas da SAP**: exigem login de cliente SAP (S-user), que é diferente da conta gratuita do SAP Learning. Ex.: a KBA 3642384 da reforma tributária.
- **Localização Brasil**: a SAP não tem lição aberta sobre `J1BTAX` e NF; vem da apostila.

Uma conta gratuita no SAP Learning libera os quizzes e o acompanhamento de progresso, mas não muda o que está resumido aqui.

## Fontes

Ementas oficiais usadas como base (SAP Learning e SAP Training):

- [S4500 Business Processes in SAP S/4HANA Sourcing and Procurement](https://cdn20.training.sap.com/cdn/course-pdf/S4500_EN_Col17_ILT_FV_CO_A4.pdf/G/EN/S4500/017)
- [S4520 Purchasing in SAP S/4HANA](https://cdn.training.sap.com/cdn/course-pdf/S4520_EN_Col26_CO_A4.pdf/G/EN/S4520/026) ([versão BR](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br))
- [S4525 Consumption-Based Planning and Forecasting](https://cdn.training.sap.com/cdn/course-pdf/S4525_EN_Col26_CO_A4.pdf/G/EN/S4525/026)
- [S4510 Inventory Management and Physical Inventory](https://cdn.training.sap.com/cdn/course-pdf/S4510_EN_Col26_CO_A4.pdf/G/EN/S4510/026) ([versão BR](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br))
- [S4515 Invoice Verification](https://cdn.training.sap.com/cdn/course-pdf/S4515_EN_Col23_CO_A4.pdf/G/EN/S4515/023) ([versão BR](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br))
- [TS450](https://training.sap.com/course/TS450) e [TS452](https://training.sap.com/course/ts452), academia de consultor que leva à C\_TS452; [página oficial da certificação](https://learning.sap.com/certifications/sap-certified-associate-sap-s-4hana-sourcing-and-procurement) (formato, pesos e temas)

Cursos de mercado consultados para conferir a cobertura:

- Udemy: [SAP MM Materials Management Full Course](https://www.udemy.com/course/sap-mm-materials-management-full-course/) (4,3 de 5 em 4.066 avaliações, 27h47, S/4HANA, inglês), [SAP MM S/4HANA for Beginners](https://www.udemy.com/course/sap-mm-s4hana-for-beginners-complete-course-for-freshers/) (4,7 em 46 avaliações, 52h, atualizado em 10/2026), [SAP MM beginner to expert](https://www.udemy.com/course/sap-mm-materials-management-beginner-to-expert-level/) (3,7 em 440 avaliações, 19h).
- Brasil: [SAPforGirls Profissional II MM](https://hotmart.com/pt-br/marketplace/produtos/sapforgirls-profissional-ii-mm/X88217403G) e [SAP MM Descomplicado](https://hotmart.com/pt-br/marketplace/produtos/sap-mm-descomplicado-programacao-e-parametrizacao-para-uma-gestao-de-materiais-eficiente/N96157451V) (Hotmart, sem nota pública na página).

Os cursos de mercado cobrem a mesma espinha (estrutura, dados mestres, compras, estoque, fatura, um pouco de customizing), com menos profundidade que a trilha oficial. Nenhum cobre localização Brasil, reforma tributária ou o trabalho de suporte, que por isso vêm dos módulos 7 e 8 deste curso.
