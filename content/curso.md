# Curso de SAP MM — roteiro de aulas

Dec 12, 2026 · @Arthur

Este é o seu curso de SAP MM: 36 aulas em 9 módulos. O Módulo 0 dá a base para quem começa do zero (ERP, contabilidade, compras, fiscal e a prova); as aulas 1 a 23 ensinam MM na ordem em que um consultor aprende, e as últimas ensinam o ofício de engenheiro de suporte SAP, com MM como centro. A ementa segue a trilha oficial da SAP que leva à certificação C\_TS452 (cursos S4500, S4520, S4525, S4510 e S4515), completada com o que os cursos de MM mais avaliados da Udemy e de escolas brasileiras ensinam, e com o que o suporte terceirizado na Rimini Street pede: localização Brasil, IBS/CBS, análise de tickets, tabelas, logs, debug e integração com FI.

Cada aula tem quatro partes:

- **Objetivo**: o que você deve saber fazer ao final.
- **Leia**: o capítulo da [Apostila de SAP MM](https://claude.ai/artifact/9kB3LdebMNsaSBtzW92Q2j) (o livro-texto) e a unidade oficial da SAP que aprofunda o tema.
- **Pratique**: o exercício passo a passo no [simulador de SAP GUI](https://claude.ai/artifact/6T8GsXdr2fogWyWGPcxqV9), com os dados da empresa Alfa (empresa 1000, centro 1100, material PAR-M8, fornecedor 200150, pedido 4500000456). O simulador tem todas as transações usadas nas aulas.
- **Confira**: perguntas rápidas para testar se ficou.

Quase todas as aulas têm também um bloco **Entenda**, antes do Leia: um resumo em português do que a lição oficial da SAP explica, com o link da fonte. Assim o essencial do material oficial já está aqui, e o link fica para quem quiser ver as telas e os vídeos.

Os cursos oficiais estão no [SAP Learning](https://learning.sap.com), de graça com login. Vários têm versão em português (sufixo "| BR"). A documentação de referência fica no [SAP Help Portal](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE): busque por "Purchasing", "Inventory Management" ou "Logistics Invoice Verification".

## Mapa do curso

| Módulo | Aulas | Transações principais | Apostila |
| --- | --- | --- | --- |
| 0. Antes do MM | P1 ERP e SAP · P2 Contabilidade · P3 Estoque em valor · P4 Compras no mundo real · P5 Fiscal brasileiro · P6 A prova C\_TS452 | SMEN, FB03, MM03, J1B3N | Cap. 1, 4, 5, 7 |
| 1. Fundamentos | 1 Navegação · 2 Estrutura organizacional · 3 O P2P inteiro | SMEN, ME51N, ME21N, MIGO, MIRO | Cap. 1, 2, 4 |
| 2. Dados mestres | 4 Material · 5 Fornecedor (BP) · 6 Info record, lista de fontes e condições | MM01/02/03, BP, XK03, ME11/12/13, ME01 | Cap. 3 |
| 3. Compras | 7 Requisição · 8 Pedido · 9 Contratos e programas · 10 Determinação de fonte · 11 Liberação · 12 Processos especiais | ME51N–ME53N, ME21N–ME23N, ME31K, ME31L, ME57, ME59N, ME29N | Cap. 4 |
| 4. Planejamento | 13 MRP baseado em consumo | MD01N, MD03, MD04, MD05 | — |
| 5. Estoque | 14 Entradas · 15 Saídas e reservas · 16 Transferências · 17 Inventário · 18 Relatórios e fechamento | MIGO, MB21, MB25, MI01–MI07, MMBE, MB51, MB52, MB5B, MMPV | Cap. 5 |
| 6. Faturas e contabilidade | 19 MIRO e bloqueios · 20 Débitos posteriores, frete, ERS · 21 Avaliação e determinação de contas | MIRO, MIR7, MRBR, MR8M, MRRL, MR11, MR21, CKM3, OBYC | Cap. 5, 6 |
| 7. Brasil | 22 Impostos e NF no MM · 23 IBS/CBS no MM | J1BTAX, FTXP, J1B3N, J1BNFE | Cap. 7 |
| 8. Engenheiro de suporte | 24 Anatomia de um ticket · 25 Tabelas · 26 Logs e erros · 27 Debug básico · 28 Customizing, transportes e notas · 29 Integração MM-FI · 30 Projeto final | SE16N, SE11, SU53, ST22, SM21, SM37, SLG1, /h, SE91, SE09, STMS, SNOTE, FB03, FBL1N | Cap. 8, 9 |

Ritmo sugerido: duas ou três aulas por semana, cerca de 15 semanas (as aulas do Módulo 0 são curtas). Faça sempre a prática no simulador antes de passar para a próxima aula.

## Módulo 0. Antes do MM: a base

Comece aqui se SAP, contabilidade ou compras ainda são novidade. São seis aulas curtas, sem pré-requisito, que dão o vocabulário que o resto do curso e a prova assumem que você já tem.

### Aula P1. O que é um ERP e o que é o SAP

**Objetivo:** explicar o que um ERP resolve, como o SAP se organiza em módulos e a diferença entre ECC, S/4HANA e as formas de contratar o S/4.

**Entenda:**

- **ERP** é um sistema único onde todas as áreas da empresa gravam seus dados: compras, estoque, vendas, produção, contabilidade. A vantagem é a **integração**: quando o almoxarifado lança uma entrada, o estoque sobe e a contabilidade recebe o lançamento na mesma hora, sem digitação dupla.
- O SAP é dividido em **módulos**: MM (materiais e compras), SD (vendas), PP (produção), FI (contabilidade financeira), CO (custos), WM/EWM (armazém), QM (qualidade). Os módulos não são sistemas separados: o pedido do MM vira lançamento do FI, a ordem do PP consome estoque do MM.
- **SAP ECC 6.0** é a geração anterior (banco de dados de vários fornecedores, tabelas de totais, fornecedor em `XK01`). **SAP S/4HANA** é a atual: roda só no banco HANA, simplificou tabelas (ex.: `MATDOC` no lugar de `MKPF`/`MSEG`, `ACDOCA` no FI), obriga o parceiro de negócios (`BP`) e traz as telas Fiori. O suporte padrão da SAP ao ECC vai até 2027, por isso tantos clientes estão migrando ou, como os da Rimini, mantendo o ECC com suporte de terceiros.
- O S/4HANA pode ser contratado **on-premise** (o cliente instala), **Cloud Private Edition** (a SAP hospeda, mas o sistema é exclusivo e tem customizing completo; é o que a prova C\_TS452 usa) ou **Cloud Public Edition** (SaaS padronizado, configuração limitada). **RISE with SAP** é o pacote comercial que leva o cliente para a nuvem.
- Duas interfaces: **SAP GUI** (transações como `ME21N`, a que o simulador imita) e **SAP Fiori** (apps no navegador). A prova e a documentação nova falam muito em apps Fiori; quase todo app tem uma transação equivalente.

**Leia:** Apostila, cap. 1. SAP: curso gratuito [Executing Basic ERP Processes with SAP S/4HANA](https://learning.sap.com/courses/executing-basic-erp-processes-with-sap-s-4hana) (4h17, iniciante), unidades 1 e 2.

**Pratique:**

1. No simulador, abra o `SMEN` e percorra o menu Logística > Gestão de materiais. Note como Compras, Gestão de estoques e Revisão de faturas ficam lado a lado.
2. Faça a aula 3 do Módulo 1 só lendo: identifique em cada etapa qual módulo trabalha (MM, MM, MM, MM/FI, FI).

**Confira:** por que uma entrada de mercadoria no MM gera um documento no FI? Cite duas diferenças entre ECC e S/4HANA que você vai ver em tickets.

### Aula P2. Contabilidade para quem não é contador

**Objetivo:** ler um lançamento contábil de compra e entender débito, crédito, razão, fornecedor e conta de compensação.

**Entenda:**

- **Partidas dobradas:** todo lançamento tem pelo menos um débito e um crédito de mesmo valor. Não é "bom" nem "ruim": débito é o lado esquerdo, crédito o direito.
- **Ativo** (o que a empresa tem: estoque, banco) aumenta no débito. **Passivo** (o que deve: fornecedores) aumenta no crédito. **Despesa** aumenta no débito; **receita** no crédito.
- **Razão** (G/L, *general ledger*) é o conjunto das contas contábeis; o **plano de contas** é a lista delas. Cada empresa (`BUKRS`) usa um plano de contas.
- **Contas a pagar**: cada fornecedor tem uma conta própria (subrazão) ligada a uma **conta de reconciliação** no razão, cadastrada no fornecedor. Por isso o saldo de todos os fornecedores aparece somado numa conta só do balanço.
- Exemplo da Alfa, compra de 1.000 UN de PAR-M8 a R$ 0,50 (sem impostos, para simplificar):

| Momento | Débito | Crédito |
| --- | --- | --- |
| Entrada de mercadoria (`MIGO` 101) | Estoque R$ 500 | Compensação EM/EF (GR/IR) R$ 500 |
| Fatura (`MIRO`) | Compensação EM/EF R$ 500 | Fornecedor 200150 R$ 500 |
| Pagamento (`F110`, do FI) | Fornecedor 200150 R$ 500 | Banco R$ 500 |

- A conta **EM/EF** é uma conta de passagem: fica com saldo entre a entrada e a fatura. Saldo velho nela é sintoma de entrada sem fatura ou fatura sem entrada.
- **Exercício** é o ano contábil; **período** é o mês. O FI e o MM controlam separadamente que períodos estão abertos.

**Leia:** Apostila, cap. 4 (etapas 3 a 5) e cap. 6.

**Pratique:**

1. No simulador, faça uma entrada 101 do pedido 4500000456 e abra o documento contábil a partir do documento de material. Identifique o débito e o crédito.
2. Abra o mesmo documento no `FB03` e veja os campos empresa, exercício e chave de lançamento. Nos lançamentos automáticos do MM, a conta de estoque usa 89 (débito) ou 99 (crédito) e a EM/EF usa 96 (crédito) ou 86 (débito); a fatura credita o fornecedor com 31; lançamentos manuais no razão usam 40 e 50.

**Confira:** se a fatura chegar antes da mercadoria, como fica a conta EM/EF? Em que lado aumenta a conta do fornecedor?

### Aula P3. Estoque em valor e custos

**Objetivo:** entender por que o estoque tem preço, o que é preço padrão e preço médio, e a diferença entre comprar para estoque e para consumo.

**Entenda:**

- No balanço, estoque é dinheiro parado: quantidade × preço. O SAP guarda esse preço no mestre de material, visão Contabilidade.
- **Preço médio móvel (V):** recalculado a cada entrada. Ex.: 1.000 UN a R$ 0,50 (R$ 500) + entrada de 1.000 UN a R$ 0,60 (R$ 600) = 2.000 UN por R$ 1.100, preço médio R$ 0,55.
- **Preço padrão (S):** fixo no período. Se a compra sair por outro valor, a diferença não mexe no estoque: vai para uma conta de **diferença de preço**. Indústrias usam padrão para ter custo de produção estável.
- **Comprar para estoque:** o valor vai para o estoque e só vira custo quando o material sai (consumo). **Comprar para consumo** (com classificação contábil, como centro de custo): o valor vira despesa na hora da entrada ou da fatura.
- **Centro de custo** é um departamento que acumula despesas (ex.: manutenção). **Ordem** junta custos de um trabalho específico. Ambos são do CO, mas aparecem no pedido de compra.

**Leia:** Apostila, cap. 5.3 a 5.5.

**Pratique:**

1. `MM03` do PAR-M8, visão Contabilidade 1: anote o controle de preço e o preço.
2. Faça uma entrada de 100 UN com preço diferente do mestre (altere o preço no pedido antes) e confira no `MM03` se o preço mudou. Explique por quê.

**Confira:** com preço padrão, para onde vai a diferença entre o preço do pedido e o padrão? Uma compra com categoria K aumenta o estoque?

### Aula P4. Compras e logística no mundo real

**Objetivo:** conhecer o processo de compras de uma empresa antes de ver as telas.

**Entenda:**

- O ciclo **Procure-to-Pay (P2P)** é: necessidade > cotação e escolha do fornecedor > pedido > recebimento > conferência da fatura > pagamento.
- **Requisição** é o pedido interno ("preciso disto"). **Pedido de compra** é o documento externo, com valor jurídico, enviado ao fornecedor. **Cotação** (RFQ) é pedir preço a vários fornecedores.
- **Contrato** fixa preço e volume por um período; cada compra depois é só uma "liberação" contra ele. **Programa de remessas** é o contrato de entregas programadas (comum na indústria).
- **Conferência de três vias** (*three-way match*): a fatura só é paga se bater com o pedido (preço) e com o recebimento (quantidade).
- Termos de logística: **lead time** (prazo do pedido à entrega), **estoque de segurança** (colchão contra atraso), **ponto de reabastecimento** (nível que dispara nova compra), **Incoterms** (quem paga frete e seguro, ex.: CIF e FOB), **lote** (grupo de unidades fabricadas juntas).
- **Estoque especial:** material no seu armazém que é do fornecedor (consignação) ou material seu no fornecedor (subcontratação).

**Leia:** Apostila, cap. 4. SAP: unidade 2 do [Executing Basic ERP Processes with SAP S/4HANA](https://learning.sap.com/courses/executing-basic-erp-processes-with-sap-s-4hana) (Procure-to-Pay).

**Pratique:** desenhe no papel o P2P da Alfa para o PAR-M8, com quem faz cada passo (departamento, compras, almoxarifado, contas a pagar, tesouraria). Depois compare com a aula 2.

**Confira:** qual a diferença entre requisição e pedido? O que a conferência de três vias compara?

### Aula P5. Fiscal brasileiro em uma aula

**Objetivo:** entender os impostos e documentos fiscais que aparecem em toda compra no Brasil.

**Entenda:**

- **NF-e** (modelo 55) é o documento fiscal eletrônico de toda venda ou transferência de mercadoria. Quem vende emite; quem compra recebe e registra a NF de entrada.
- **CFOP** (4 dígitos) diz a natureza da operação: começando com 1 = entrada dentro do estado, 2 = de outro estado, 3 = do exterior; 5, 6 e 7 = as saídas equivalentes. **NCM** (8 dígitos) classifica o produto e define alíquotas. **CST** diz a situação tributária de cada imposto.
- Impostos de hoje: **ICMS** (estadual, sobre circulação), **IPI** (federal, sobre produto industrializado), **PIS** e **COFINS** (federais, sobre faturamento), **ISS** (municipal, sobre serviços).
- **Crédito:** em muitas compras a empresa recupera o imposto pago (ex.: ICMS de matéria-prima). O SAP separa o imposto recuperável numa conta de imposto a recuperar e o não recuperável no custo do material.
- **Reforma tributária** (EC 132/2023, LC 214/2025): **CBS** (federal) e **IBS** (estados e municípios) substituem PIS, COFINS, IPI, ICMS e ISS aos poucos. Em 2026 é ano de teste: CBS 0,9% e IBS 0,1%, destacados na nota mas compensáveis. Em 2027 a CBS entra de vez e PIS/COFINS acabam. De 2029 a 2032 o ICMS e o ISS caem gradualmente, e em 2033 o sistema novo vale sozinho.
- No SAP, tudo isso nasce do **código de imposto** do item do pedido e das regras da localização Brasil (`J1BTAX`), e vira a NF (`J1B3N`).

**Leia:** Apostila, cap. 7.

**Pratique:**

1. No simulador, abra a NF de entrada do pedido 4500000456 no `J1B3N` e ache CFOP, NCM e os impostos.
2. No `ME23N`, ache o código de imposto do item.

**Confira:** o que diz um CFOP 2101? Por que a CBS de 2026 não muda o custo da compra?

### Aula P6. Como funciona a prova C\_TS452 e como usar este curso para ela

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
| Configuration | 11-20% | Aulas 11, 21, 28 e as tarefas de customizing do simulador |
| Contract Management | até 10% | Aula 9 |
| Inventory Management | até 10% | Aulas 14 a 18 |
| Materials Requirement Planning | até 10% | Aula 13 |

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

## Módulo 1. Fundamentos

### Aula 1. Navegar no SAP GUI

**Objetivo:** abrir transações pelo código e pelo menu, usar `/n` e `/o`, achar a ajuda de campo e descobrir a tabela e o programa por trás de uma tela.

**Leia:** Apostila, cap. 1. SAP: unidade "Navigation in SAP S/4HANA" do curso [Business Processes in SAP S/4HANA Sourcing and Procurement](https://learning.sap.com/courses/business-processes-in-sap-s-4hana-sourcing-and-procurement) (S4500, 6h35).

**Pratique:**

1. No `SMEN`, abra Logística > Gestão de materiais > Compras > Pedido > `ME23N` pelo menu. Feche e abra de novo digitando `/nME23N`.
2. Exiba o pedido 4500000456. Clique no campo Fornecedor e aperte F1: anote tabela e campo (EKKO-LIFNR).
3. Vá em Sistema > Status e anote o nome do programa e da tela.
4. Abra `/oMMBE` para ter duas janelas ao mesmo tempo.

**Confira:** qual a diferença entre `/n` e `/o`? Por que um consultor pede o F1 técnico num ticket?

### Aula 2. Estrutura organizacional

**Objetivo:** explicar mandante, empresa, centro, depósito, organização de compras e grupo de compradores, e como se ligam.

**Entenda (resumo da fonte oficial):** a SAP divide o ciclo de compras entre cinco áreas, cada uma com seu papel. O departamento usuário cria a requisição e confirma o recebimento. O planejamento (MRP) analisa estoque e necessidades e roda o MRP. Compras cria o pedido, manual ou automaticamente, e a folha de serviço. O almoxarifado acompanha o estoque e lança a entrada. A contabilidade lança a fatura e roda a autofaturação (ERS). Num ticket, saber qual área fez o passo diz com quem falar. Fonte: [Outlining a General Procurement Process](https://learning.sap.com/courses/business-processes-in-sap-s-4hana-sourcing-and-procurement/outlining-a-general-procurement-process_dfbc33f8-72f1-4d30-a4cd-bd63d48d7a70), SAP Learning.

**Leia:** Apostila, cap. 2. SAP: unidade "Processes and Enterprise Structure in Procurement" do S4500.

**Pratique:**

1. No `MMBE`, consulte o PAR-M8 e identifique empresa 1000, centros 1100 e 1200 e seus depósitos.
2. No `ME23N` do pedido 4500000456, ache na aba Dados organizacionais a org. de compras, o grupo de compradores e a empresa.
3. Desenhe no papel a árvore da Alfa e compare com o diagrama do cap. 2.

**Confira:** um centro pode pertencer a duas empresas? Uma org. de compras pode atender vários centros?

### Aula 3. O ciclo P2P inteiro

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

## Módulo 2. Dados mestres

### Aula 4. Mestre de material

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

### Aula 5. Fornecedor (Business Partner)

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

**Confira:** em que papel do BP fica a org. de compras? E a empresa?

### Aula 6. Info record, lista de fontes e condições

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

## Módulo 3. Compras

### Aula 7. Requisição de compra e classificação contábil

**Objetivo:** criar requisições para material de estoque e de consumo, e entender a categoria de classificação contábil (K = centro de custo, F = ordem, A = imobilizado, em branco = estoque).

**Entenda (resumo da fonte oficial):** material de consumo não precisa de mestre. O item de texto livre exige texto breve, grupo de mercadorias e unidade. Para consumo direto, o item precisa de **categoria de classificação contábil**, que define o objeto que recebe o custo: K centro de custo, P projeto (PEP), C ordem de cliente, F ordem, A imobilizado. Na entrada e/ou na fatura, o valor é debitado na conta de consumo do item e o objeto é atualizado; o estoque normalmente não muda. Fonte: [Creating a Purchase Order for Consumable Material](https://learning.sap.com/courses/business-processes-in-sap-s-4hana-sourcing-and-procurement/creating-a-purchase-order-for-consumable-material_ef18e834-009e-4b76-a138-8134b7f7bd53), SAP Learning.

**Leia:** Apostila, cap. 4, etapa 1. SAP: unidades "Stock Material Compared with Consumable Material" do S4500.

**Pratique:**

1. `ME51N`: requisição de PAR-M8 para estoque (sem classificação).
2. `ME51N`: requisição de material de escritório sem código de material, texto breve "Papel A4", grupo de mercadorias, classificação K e um centro de custo.
3. `ME52N`: mude a quantidade da primeira requisição.
4. `ME5A`: liste as requisições abertas do centro 1100.

**Confira:** por que a entrada de um item K não aumenta estoque? Para onde vai o custo?

### Aula 8. Pedido de compra a fundo

**Objetivo:** dominar as abas do `ME21N` (cabeçalho, item, condições, fatura, entrega, histórico), tipos de documento (NB, UB, FO) e saída de mensagens.

**Leia:** Apostila, cap. 4, etapa 2. SAP: unidade "Advanced Transactions in Procurement" do S4500.

**Pratique:**

1. `ME21N`: pedido NB com dois itens, um de estoque e outro K. Use o botão Verificar antes de gravar e leia as mensagens.
2. `ME22N`: mude a data de remessa e veja o log de modificações (Ambiente > Modificações no cabeçalho).
3. `ME9F`: reemita a mensagem do pedido.
4. `ME2L` e `ME2M`: encontre o pedido por fornecedor e por material. `ME2N` por número.

**Confira:** onde fica o código de imposto do item? O que bloqueia a gravação de um pedido sem preço?

### Aula 9. Contratos e programas de remessa

**Objetivo:** saber quando usar contrato de quantidade, contrato de valor e programa de remessa, e como liberar contra eles.

**Entenda (resumo da fonte oficial):**

- **Contrato** é acordo de longo prazo com prazo e volume ou valor total, sem datas de entrega. **MK** (quantidade) se cumpre ao atingir a quantidade-alvo de cada item; **WK** (valor) ao atingir o valor fixado no cabeçalho. Cada pedido com referência ao contrato é uma **solicitação** (release order), registrada na documentação de liberação com quantidade/valor já usados e saldo.
- No contrato de consumo, a classificação pode ser **U** (desconhecida) e ser definida só no pedido. Contrato central vale para todos os centros da org. de compras; para bloquear um centro, use a lista de fontes dele.
- **Programa de remessas** é sempre por centro. Em vez de um pedido por entrega, um único documento recebe **divisões** (data + quantidade), que o MRP pode gerar sozinho se o material tem suprimento externo (F) e o planejamento permite. Não aceita classificação U.
- Transações: `ME31K/32K/33K`, `ME31L/32L/33L`, `ME38/ME39` (divisões), relatórios `ME3L`, `ME3M`, `ME80RN`. Excesso de quantidade ou valor gera aviso, que pode virar erro.

Fontes: [Trabalho com contratos](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/trabalho-com-contratos_ac451c0a-e9ad-44f0-b7dd-13b415097f43_pt-BR) e [Trabalhando com programas de remessas](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/trabalhando-com-programas-de-remessas_d4bad6de-390d-4d72-8e24-9edb4852d1a1_pt-BR), SAP Learning.

**Leia:** SAP: unidade 2 do S4520 | BR ("Fontes de suprimento e condições").

**Pratique:**

1. `ME31K`: contrato de quantidade (MK) de 10.000 UN de PAR-M8 com 200150 por 12 meses. Para comparar, exiba no ME33K o contrato pronto 4600000010.
2. `ME21N`: pedido com referência ao contrato. Confira em `ME33K` a quantidade liberada.
3. `ME31L`: programa de remessa; `ME38`: inclua as divisões de entrega. Exemplo pronto: programa 5500000010.

**Confira:** qual a diferença entre contrato e programa de remessa para quem recebe a mercadoria?

### Aula 10. Determinação de fonte e compras automáticas

**Objetivo:** atribuir fontes a requisições e converter em pedidos em massa.

**Entenda (resumo da fonte oficial):**

- **Lista de fontes (`ME01`)**: fontes possíveis de um material num centro (fornecedor, item de contrato ou centro fornecedor), com validade. **Fixa** = preferida (só pode haver uma fonte fixa por período); não vale para o MRP. **Bloqueada** = não pode ser usada. **MRP 1** = o MRP considera; **MRP 2** = gera divisões de programa de remessas. A lista pode ser **obrigatória** no material ou no centro inteiro; `ME06` acha materiais sem lista.
- **Cotização (`MEQ1`)**: reparte as necessidades entre fontes por cotas. A próxima necessidade vai para a fonte com menor índice = (quantidade cotizada + quantidade-base) / cota. Só divide na execução do MRP; uma requisição manual vai inteira para uma fonte. Extras > Simulação mostra o resultado antes.
- **Requisições sem fonte**: `ME56` atribui fonte; `ME57` atribui e já converte em pedido, contrato ou cotação. Se uma requisição já atribuída recebe outra fonte na determinação automática, a anterior é trocada sem aviso (boa causa de ticket "o fornecedor mudou sozinho").

Fontes: [Controle da determinação da fonte com listas de opções de fornecimento](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/controle-da-determinacao-da-fonte-de-suprimento-com-listas-de-opcoes-de-fornecimento_a556c636-e0a0-4b7d-90cc-e8dfe378299c_pt-BR), [Controle da determinação com cotizações](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/controle-da-determinacao-da-fonte-de-suprimento-com-cotizacoes_ec1059fc-47d0-48f7-9ebd-a448b37213bf_pt-BR) e [Processamento de requisições não atribuídas](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/processamento-de-requisicoes-de-compra-nao-atribuidas_b55f07bf-17d3-4e05-b42e-a7cfb2c8968e_pt-BR), SAP Learning. O pré-requisito do `ME59N` (indicador "pedido automático" no material e no fornecedor) não está nessas lições; vem da apostila.

**Leia:** SAP: unidades 3 e 4 do S4520 | BR (determinação da fonte e otimização de compras), unidade "Automated Procurement Process" do S4500.

**Pratique:**

1. `ME57`: atribua fonte às requisições abertas e gere pedidos.
2. `ME59N`: conversão automática de requisições com fonte única em pedidos.
3. `MEQ1`: cota 70/30 entre dois fornecedores e veja qual a requisição pega.

**Confira:** o que precisa existir para o `ME59N` converter sem intervenção?

### Aula 11. Estratégia de liberação

**Objetivo:** entender por que um pedido fica bloqueado para aprovação, quem libera e onde se configura.

**Entenda (resumo da fonte oficial):**

- A liberação bloqueia o documento até a aprovação: requisição bloqueada não vira pedido; pedido bloqueado não é impresso nem transmitido.
- **Requisição**: dois processos, que se excluem. Sem classificação: só por item, com poucos critérios. Com classificação: por item (grupo de liberação 01) ou geral (02), com qualquer campo como critério.
- **Pedido, contrato e cotação**: só com classificação, e sempre no cabeçalho (o documento inteiro). Os critérios são campos de cabeçalho, como valor total.
- **Código de liberação**: dois caracteres que dizem quem libera. Estorno da liberação só se ainda não houver documento seguinte.
- Transações: `ME54N`/`ME55` (requisição, individual/coletiva), `ME29N`/`ME28` (pedido), `ME35K` (contrato), `ME35L` (programa), `ME45` (cotação). Divisões de programa de remessas não têm liberação. No S/4 existe também o **workflow flexível**, configurado à parte.

Fontes: [Liberar requisições de compra](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/liberar-requisicoes-de-compra_a877f21b-6e84-48d8-862d-61bbd2f89d17_pt-BR) e [Liberação de documentos de compra](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br/liberacao-de-documentos-de-compra_eb25aaa7-0741-43db-81c0-be545c8bc8e7_pt-BR), SAP Learning.

**Leia:** SAP: unidade 5 do S4520 | BR ("Processos de liberação de documento"), incluindo o workflow flexível do S/4.

**Pratique:**

1. `ME21N`: pedido acima de R$ 50.000 (código de liberação G1). Veja na aba Estratégia de liberação o código e o status.
2. `ME29N`: libere o pedido individualmente. `ME28`: liberação coletiva.
3. `ME54N`/`ME55`: o mesmo para requisições, que travam acima de R$ 10.000 (código C1).

**Confira:** um pedido bloqueado pode ter entrada de mercadoria? E saída de mensagem?

### Aula 12. Processos especiais de suprimento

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

## Módulo 4. Planejamento de necessidades

### Aula 13. MRP baseado em consumo

**Objetivo:** entender ponto de reabastecimento, planejamento por previsão, tamanho de lote, e ler a lista de necessidades/estoque.

**Entenda (resumo da fonte oficial):**

- **Ponto de reabastecimento** = estoque de segurança + consumo diário previsto × tempo de reposição. Fica no mestre, por centro. Se o estoque disponível cai abaixo dele, o MRP gera suprimento. **VB**: ponto informado à mão; **VM**: calculado pela previsão.
- **Tamanho de lote** é calculado depois das necessidades líquidas: aplica a regra de lote, depois mínimo/máximo e arredondamento (valor fixo ou perfil).
- **Execução**: só materiais no **arquivo de planejamento** (marcados quando algo relevante muda) são planejados, salvo no modo regenerativo. Propostas fixadas não são mexidas. Para material comprado, o MRP cria requisição ou, se houver programa de remessas válido, divisão.
- **MRP Live (`MD01N`)** roda dentro do HANA e é mais rápido; o que ele não suporta (ex.: planejamento por previsão VV) cai automaticamente no MRP clássico. Ele não gera mais a lista MRP (fotografia); use o `MD04` para a situação atual.

Fontes: [Introdução ao MRP baseado no consumo](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp-br/introducao-ao-mrp-baseado-no-consumo_f4cef532-7533-442a-8e0c-374b9351144b_pt-BR), [Cálculo das necessidades líquidas](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp-br/compreender-o-calculo-das-necessidades-liquidas-para-o-mrp-do-ponto-de-reabastecimento_a67a5fbb-a5b0-4245-ba64-acbef93cbdae_pt-BR), [Cálculo do tamanho do lote](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp-br/compreensao-do-calculo-do-tamanho-do-lote_f775f979-2481-411f-989b-11c6a0c94ef5_pt-BR) e [Planejamento utilizando o MRP Live](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp-br/planejamento-utilizando-o-mrp-live_dc470728-f1f2-4d93-97c8-7af876b36a30_pt-BR), SAP Learning. Parte do cálculo de necessidades líquidas está só em vídeo na fonte.

**Leia:** SAP: [Consumption-Based Planning and Forecasting in SAP Cloud ERP](https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp) (S4525, há versão | BR), unidades 1 e 3.

**Pratique:**

1. `MM03` do PAR-M8, visões MRP 1 a 3: anote tipo de MRP (VB = ponto de reabastecimento), ponto de reabastecimento e tamanho de lote.
2. `MD04`: leia a lista de necessidades/estoque e identifique estoque, requisições, pedidos e saídas previstas.
3. `MD03` ou `MD01N` \[S/4 = MRP Live\]: rode o MRP para o PAR-M8 depois de baixar o estoque abaixo do ponto. Veja a requisição nova no `MD04`.
4. `MD05`: leia o log da última execução.

**Confira:** que número o MRP compara com o ponto de reabastecimento? Por que a requisição gerada vem com data e quantidade sugeridas?

## Módulo 5. Gestão de estoque

### Aula 14. Entradas de mercadoria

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

### Aula 15. Saídas e reservas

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

**Confira:** que conta a saída 201 debita? E a 551?

### Aula 16. Transferências e transferências de tipo de estoque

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

### Aula 17. Inventário físico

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

### Aula 18. Relatórios e fechamento de período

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

Fontes: [Listas de estoques e de documentos clássicas](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/utilizacao-de-listas-de-estoques-e-listas-de-documentos-classicas_b0667890-c299-4b36-b73d-b7000931f8b0_pt-BR) e [Processamento periódico](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br/aplicacao-de-processamento-periodico_c11a5029-6217-41a9-8f6c-58d4b88d58b9_pt-BR), SAP Learning. O fechamento de período (`MMPV`/`MMRV`) não está nessas lições; o conteúdo vem da apostila, cap. 5.6.

**Leia:** Apostila, cap. 5.6. SAP: unidade 9 do S4510 ("Analyses").

**Pratique:**

1. `MMBE`: estoque por tipo e depósito.
2. `MB52`: estoque valorizado por depósito do centro 1100.
3. `MB51`: todos os movimentos do PAR-M8 neste mês; clique duas vezes num documento.
4. `MB5B`: estoque em data passada.
5. `MMRV`/`MMPV`: veja e avance o período do MM.

**Confira:** um ticket diz "não consigo lançar MIGO com data do mês passado". Que transação você olha primeiro?

## Módulo 6. Faturas e contabilidade

### Aula 19. MIRO, desvios e bloqueios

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

### Aula 20. Débitos posteriores, frete, crédito e ERS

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

### Aula 21. Avaliação de material e determinação de contas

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

## Módulo 7. Brasil

### Aula 22. Impostos e nota fiscal no MM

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

### Aula 23. IBS e CBS no MM

**Objetivo:** saber o que a reforma muda no ciclo de compras e onde isso aparece nas telas que você já domina.

**Entenda (fontes oficiais):**

- A SAP mantém a KBA [3642384, Brazil Tax Reform Troubleshooting Guide](https://userapps.support.sap.com/sap/support/knowledge/en/3642384), que cobre ECC 6.0, S/4HANA e DRC (NF-e) nas áreas de MM, SD e localização, com base na EC 132/2023 e na LC 214/2025, e é atualizada conforme surgem problemas. **Só a prévia é aberta**; o texto completo exige login de cliente SAP (S-user) no SAP for Me. Clientes da Rimini sem contrato SAP podem não ter esse acesso: vale perguntar ao time L4 que fonte eles usam.
- A KBA pública [3679926](https://userapps.support.sap.com/sap/support/knowledge/en/3679926) (S/4HANA Cloud) diz que os novos tipos de imposto entram aos poucos e que em **2026 são estatísticos**: aparecem na nota, mas não precisam de chave contábil. A SAP prevê entregar o conteúdo contábil para 2027.
- Na prática: em 2026 a CBS (0,9%) e o IBS (0,1%) são destacados mas não mudam o valor a pagar. O erro típico de ticket é classificação tributária (CST, cClassTrib) faltando ou errada, o que dá rejeição da NF-e, e não valor errado.

As notas técnicas da NF-e (NT 2025.001 e 2025.002) são públicas no Portal Nacional da NF-e e são a referência oficial para os campos novos.

**Leia:** Apostila, cap. 7.3 a 7.5.

**Pratique:**

1. Refaça o P2P da aula 3 e acompanhe, em cada tela, os campos de CBS e IBS do ano-teste de 2026 (CBS 0,9%, IBS 0,1%).
2. Na NF (`J1B3N`), ache CST e cClassTrib e explique o que cada um diz.
3. Escreva em 5 linhas como você explicaria a um cliente por que a CBS aparece na fatura mas não muda o valor a pagar em 2026.

**Confira:** que dado do cadastro de material ou de fornecedor um erro de classificação tributária costuma apontar?

## Módulo 8. Engenheiro de suporte SAP

Este módulo é o que nenhum curso de MM ensina e o que mais pesa no dia a dia da Rimini Street: transformar um ticket em diagnóstico. Os clientes da Rimini em geral não têm mais contrato de suporte com a SAP, então a solução costuma sair da análise do próprio sistema e de correções da Rimini, e não de uma nota nova da SAP. \[Suposição: confirme com o time L4 como as correções são entregues.\]

### Aula 24. Anatomia de um ticket

**Objetivo:** ler um ticket e montar as perguntas certas antes de abrir o SAP: o quê, onde (mandante, empresa, centro), quando começou, mensagem exata, documento de exemplo e o que mudou.

**Leia:** Apostila, cap. 9.1 e 9.2.

**Pratique:**

1. Pegue três tickets reais de MM que você já viu (sem dados de cliente) e reescreva cada um no formato: sintoma, transação, mensagem com classe e número, documento de exemplo, hipótese.
2. No simulador, reproduza o sintoma de um deles e anote o caminho até a causa.

**Confira:** por que "MIGO deu erro" não é um ticket analisável? O que você pediria ao usuário?

### Aula 25. Tabelas: SE16N, SE11 e o mapa do MM

**Objetivo:** achar qualquer documento de MM direto nas tabelas e saber como elas se ligam.

**Leia:** Apostila, cap. 8 (cola de tabelas).

**Pratique:**

1. Pedido: `EKKO` (cabeçalho) > `EKPO` (item) > `EKET` (divisões) > `EKBE` (histórico).
2. Material: `MARA` > `MARC` (centro) > `MARD` (depósito) > `MBEW` (avaliação).
3. Movimento: `MKPF`/`MSEG` no ECC, `MATDOC` \[S/4\].
4. Fatura: `RBKP`/`RSEG`. Contábil: `BKPF`/`BSEG` no ECC, `ACDOCA` \[S/4\].
5. NF Brasil: `J_1BNFDOC` (cabeçalho), `J_1BNFLIN` (item), `J_1BNFSTX` (impostos).
6. Em `SE11`, abra `EKPO` e veja chaves, elementos de dados e a tabela de verificação de um campo.

**Confira:** a partir do número do pedido, como você chega no documento contábil da fatura só por tabelas?

### Aula 26. Logs, erros e autorizações

**Objetivo:** saber onde olhar para cada tipo de falha.

**Fonte oficial:** a SAP não tem lição aberta no SAP Learning sobre essas transações, e o SAP Help Portal não pôde ser lido daqui. O conteúdo desta aula vem da apostila e da prática no simulador. Para aprofundar, busque no help.sap.com por "ABAP Runtime Error ST22", "System Log SM21" e "SU53 authorization check".

**Pratique:**

1. `SU53`: depois de um "Sem autorização", veja o objeto e o campo que faltaram. Para provocar o erro: abra a tabela PA0008 no SE16N ou lance o movimento 551 no centro 1200.
2. `ST22`: leia um dump (tipo de erro, programa, linha, "O que aconteceu").
3. `SM21`: log do sistema na hora do erro.
4. `SM37`: job do MRP ou do `MRRL` que falhou; abra o log do job.
5. `SLG1`: log de aplicação (muito usado por interfaces e NF-e).
6. `SM13`: atualização que falhou depois de gravar (documento "sumiu").
7. Mensagem: clique duas vezes na mensagem de erro e leia o texto longo; anote classe e número (ex.: M7 021, ME 083).

**Confira:** usuário diz "gravei o pedido mas ele não existe". Qual transação primeiro?

### Aula 27. Debug básico

**Objetivo:** seguir um erro até o ponto do código que o dispara, sem ser programador ABAP.

**Entenda (resumo da fonte oficial):** o debugger para a execução num **breakpoint** (do usuário, que fica salvo depois do logoff) e deixa seguir passo a passo: **F5** entra em cada instrução, **F6** passa por cima de uma chamada, **F7** sai da rotina atual, **F8** continua até o próximo breakpoint. Há breakpoints de instrução (param em qualquer comando de um tipo, como `MESSAGE`), de exceção e condicionais. **Watchpoint** para quando uma variável muda. Na visão de variáveis dá para ver e, com autorização, alterar valores, inclusive tabelas internas. Fonte: [Debugging an ABAP Program](https://learning.sap.com/courses/basic-abap-programming/debugging-an-abap-program_d070e545-efd5-4d87-8b75-20f18d7b7d3b), SAP Learning (mostrado no Eclipse/ADT; no SAP GUI a lógica e as teclas são as mesmas, e o `/h` liga o debug antes da próxima ação).

**Pratique:**

1. `/h` antes de gravar no `ME21N` e avance com F5/F6/F7/F8. (o `/h` já existe no simulador)
2. `SE91`: ache a mensagem e use "onde utilizado" para ver os programas que a emitem.
3. Ponto de parada na instrução `MESSAGE` e watchpoint num campo.
4. Conheça os pontos de ampliação mais comuns de MM: BAdI `ME_PROCESS_PO_CUST` (pedido), `MB_MIGO_BADI` (MIGO), exits de `MRM` (MIRO). Ver em `SE18`/`SE19` e `SMOD`/`CMOD`.

**Confira:** como saber se um erro vem do padrão SAP ou de uma customização do cliente (programa começando com Z ou Y)?

### Aula 28. Customizing, transportes e notas

**Objetivo:** saber onde mora a configuração, como ela anda entre ambientes e o que é uma nota SAP.

**Pratique:**

1. `SPRO`: Gestão de materiais > Compras > Pedido > Definir tipos de documento. Veja NB. O simulador deixa editar parte do customizing (OMR6, OMJJ, OBYC, OX10, OME4, OMSF, FTXP e visões no SM30), grava cada mudança numa request, mostra o log no SCU3 e tem reset: faça as tarefas T13 a T17 da aba Simulados.
2. `SE09`/`SE10`: uma ordem de transporte, suas tarefas e objetos. `STMS`: fila de importação DEV > QAS > PRD.
3. `SCC4`: por que o mandante de produção não aceita customizing.
4. `SNOTE`: o que é uma nota SAP, como se verifica se está implementada e por que a Rimini muitas vezes entrega a correção por conta própria.

**Confira:** uma mudança funcionou em QAS e não em PRD. O que você compara?

### Aula 29. Integração MM-FI na prática

**Objetivo:** fechar a ponte entre o documento de MM e o contábil, que é onde muitos tickets terminam.

**Leia:** Apostila, cap. 6. SAP: unidade 5 do S4515 | BR (manutenção da conta GR/IR).

**Pratique:**

1. `FB03`: abra o documento contábil da entrada e da fatura e compare com o `MB51`/`MIR4`.
2. `FBL1N`: partidas do fornecedor 200150; ache a fatura e o status de pagamento.
3. `FBL3N`: conta GR/IR com partidas em aberto; relacione cada uma a um pedido.
4. `MR11`: compense diferenças antigas da GR/IR. Depois rode o pagamento no F110 para o fornecedor 200150 e veja no FBL1N a fatura passar de aberta para compensada.

**Confira:** por que a conta GR/IR com saldo antigo é sintoma, e não causa?

### Aula 30. Projeto final: cinco tickets simulados

**Objetivo:** resolver do zero, no simulador, casos que aparecem no suporte de MM. Escreva para cada um: diagnóstico, evidência (transação, tabela, print) e solução.

1. "A MIRO bloqueia por preço todas as faturas do fornecedor 200150." (tolerância de 50 BRL ou 5%, liberação no MRBR)
2. "O MIGO dá erro de conta não definida para BSX." (pedido 4500000454, material TIN-AZ, classe 3050; corrija no OBYC pelo SPRO, grave a request no SE09 e importe no STMS)
3. "Não consigo lançar entrada com data de ontem, mês anterior." (MMPV/MMRV)
4. "O estoque no MMBE não bate com o MB52." (pistas: estoque 103, trânsito 303/351 ou estoque especial)
5. "A NF de entrada saiu com CBS zerada." (NF 4520; pistas no SLG1, no ST22 e no J1BTAX)

## Depois do curso: certificação

O curso cobre os oito temas da prova C\_TS452 (veja a tabela de pesos na aula P6). A prova agora é prática: tarefas num sistema, 3 horas, consulta permitida, corte de 76%. Para chegar pronto: (1) termine as aulas; (2) na aba Simulados do app, faça o simulado cronometrado até passar de 76% com folga e refaça o treino dos temas fracos; (3) faça as 12 tarefas práticas no simulador sem abrir a aula; (4) faça a jornada oficial [Implementing SAP S/4HANA Cloud Private Edition, Sourcing and Procurement](https://learning.sap.com/learning-journeys/implementing-sap-s-4hana-cloud-private-edition-sourcing-and-procurement) com o sistema de prática da SAP e assista à [sessão de preparação da SAP](https://learning.sap.com/live-sessions/get-certified-sap-certified-associate-sap-s-4hana-cloud-private-edition-sourcing-and-procurement). As questões do app são originais, escritas a partir do conteúdo oficial; não são questões da prova real.

## O que o simulador ainda não faz

O simulador (97 transações em dezembro de 2026) cobre todos os exercícios deste curso, inclusive pagamento (`F110`), lotes, números de série e o estorno dos movimentos novos na `MIGO` A03. No `SE16N` há cerca de 35 tabelas, incluindo `MKPF`, `MSEG`, `BSEG`, `EORD`, `RESB`, `CDHDR`, `CDPOS`, `T030` e `MARV`, além das listadas na aula 25. O customizing já é editável em parte (veja a aula 28); o resto do `SPRO` ainda é só leitura.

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
