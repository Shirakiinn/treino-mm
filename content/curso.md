# Curso de SAP MM — roteiro de aulas

Dec 12, 2026 · @Arthur

Este é o seu curso de SAP MM: 30 aulas em 8 módulos: as 23 primeiras ensinam MM na ordem em que um consultor aprende, e as últimas ensinam o ofício de engenheiro de suporte SAP, com MM como centro. A ementa segue a trilha oficial da SAP que leva à certificação C\_TS452 (cursos S4500, S4520, S4525, S4510 e S4515), completada com o que os cursos de MM mais avaliados da Udemy e de escolas brasileiras ensinam, e com o que o suporte terceirizado na Rimini Street pede: localização Brasil, IBS/CBS, análise de tickets, tabelas, logs, debug e integração com FI.

Cada aula tem quatro partes:

- **Objetivo**: o que você deve saber fazer ao final.
- **Leia**: o capítulo da [Apostila de SAP MM](https://claude.ai/artifact/9kB3LdebMNsaSBtzW92Q2j) (o livro-texto) e a unidade oficial da SAP que aprofunda o tema.
- **Pratique**: o exercício passo a passo no [simulador de SAP GUI](https://claude.ai/artifact/6T8GsXdr2fogWyWGPcxqV9), com os dados da empresa Alfa (empresa 1000, centro 1100, material PAR-M8, fornecedor 200150, pedido 4500000456). O simulador tem todas as transações usadas nas aulas.
- **Confira**: perguntas rápidas para testar se ficou.

Os cursos oficiais estão no [SAP Learning](https://learning.sap.com), de graça com login. Vários têm versão em português (sufixo "| BR"). A documentação de referência fica no [SAP Help Portal](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE): busque por "Purchasing", "Inventory Management" ou "Logistics Invoice Verification".

## Mapa do curso

| Módulo | Aulas | Transações principais | Apostila |
| --- | --- | --- | --- |
| 1. Fundamentos | 1 Navegação · 2 Estrutura organizacional · 3 O P2P inteiro | SMEN, ME51N, ME21N, MIGO, MIRO | Cap. 1, 2, 4 |
| 2. Dados mestres | 4 Material · 5 Fornecedor (BP) · 6 Info record, lista de fontes e condições | MM01/02/03, BP, XK03, ME11/12/13, ME01 | Cap. 3 |
| 3. Compras | 7 Requisição · 8 Pedido · 9 Contratos e programas · 10 Determinação de fonte · 11 Liberação · 12 Processos especiais | ME51N–ME53N, ME21N–ME23N, ME31K, ME31L, ME57, ME59N, ME29N | Cap. 4 |
| 4. Planejamento | 13 MRP baseado em consumo | MD01N, MD03, MD04, MD05 | — |
| 5. Estoque | 14 Entradas · 15 Saídas e reservas · 16 Transferências · 17 Inventário · 18 Relatórios e fechamento | MIGO, MB21, MB25, MI01–MI07, MMBE, MB51, MB52, MB5B, MMPV | Cap. 5 |
| 6. Faturas e contabilidade | 19 MIRO e bloqueios · 20 Débitos posteriores, frete, ERS · 21 Avaliação e determinação de contas | MIRO, MIR7, MRBR, MR8M, MRRL, MR11, MR21, CKM3, OBYC | Cap. 5, 6 |
| 7. Brasil | 22 Impostos e NF no MM · 23 IBS/CBS no MM | J1BTAX, FTXP, J1B3N, J1BNFE | Cap. 7 |
| 8. Engenheiro de suporte | 24 Anatomia de um ticket · 25 Tabelas · 26 Logs e erros · 27 Debug básico · 28 Customizing, transportes e notas · 29 Integração MM-FI · 30 Projeto final | SE16N, SE11, SU53, ST22, SM21, SM37, SLG1, /h, SE91, SE09, STMS, SNOTE, FB03, FBL1N | Cap. 8, 9 |

Ritmo sugerido: duas aulas por semana, cerca de 15 semanas. Faça sempre a prática no simulador antes de passar para a próxima aula.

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

**Leia:** Apostila, cap. 2. SAP: unidade "Processes and Enterprise Structure in Procurement" do S4500.

**Pratique:**

1. No `MMBE`, consulte o PAR-M8 e identifique empresa 1000, centros 1100 e 1200 e seus depósitos.
2. No `ME23N` do pedido 4500000456, ache na aba Dados organizacionais a org. de compras, o grupo de compradores e a empresa.
3. Desenhe no papel a árvore da Alfa e compare com o diagrama do cap. 2.

**Confira:** um centro pode pertencer a duas empresas? Uma org. de compras pode atender vários centros?

### Aula 3. O ciclo P2P inteiro

**Objetivo:** fazer uma compra do começo ao fim e saber que documento e lançamento contábil nasce em cada etapa.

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

**Leia:** Apostila, cap. 3.1. SAP: unidade "Master Data in Procurement" do S4500 e unidade 1 do [Purchasing in SAP S/4HANA | BR](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br) (S4520, em português, 14h35).

**Pratique:**

1. `MM03` do PAR-M8: percorra as visões Dados básicos, Compras, MRP 1 e Contabilidade 1. Anote classe de avaliação, controle de preço (S ou V) e preço.
2. `MM01`: crie um material novo de consumo (tipo NLAG ou similar) para o centro 1100, só com visões Dados básicos e Compras.
3. `MM02`: mude o grupo de compradores do material novo.
4. `MM60`: liste os materiais criados hoje.

**Confira:** por que um material sem visão Contabilidade não aceita entrada valorizada? O que muda entre preço S e V?

### Aula 5. Fornecedor (Business Partner)

**Objetivo:** entender o fornecedor no ECC (`XK0x`) e no S/4 (`BP` com papéis), e os campos fiscais do Brasil.

**Leia:** Apostila, cap. 3.2. SAP: lição "Creating Business Partners" do S4520 | BR.

**Pratique:**

1. `XK03` do 200150: ache CNPJ (STCD1), condição de pagamento e conta de reconciliação.
2. `BP` \[S/4\]: exiba o mesmo parceiro e veja os papéis FLVN00 e FLVN01.

**Confira:** em que papel do BP fica a org. de compras? E a empresa?

### Aula 6. Info record, lista de fontes e condições

**Objetivo:** saber de onde vem o preço do pedido e como o SAP escolhe o fornecedor.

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

**Leia:** SAP: unidade 2 do S4520 | BR ("Fontes de suprimento e condições").

**Pratique:**

1. `ME31K`: contrato de quantidade (MK) de 10.000 UN de PAR-M8 com 200150 por 12 meses. Para comparar, exiba no ME33K o contrato pronto 4600000010.
2. `ME21N`: pedido com referência ao contrato. Confira em `ME33K` a quantidade liberada.
3. `ME31L`: programa de remessa; `ME38`: inclua as divisões de entrega. Exemplo pronto: programa 5500000010.

**Confira:** qual a diferença entre contrato e programa de remessa para quem recebe a mercadoria?

### Aula 10. Determinação de fonte e compras automáticas

**Objetivo:** atribuir fontes a requisições e converter em pedidos em massa.

**Leia:** SAP: unidades 3 e 4 do S4520 | BR (determinação da fonte e otimização de compras), unidade "Automated Procurement Process" do S4500.

**Pratique:**

1. `ME57`: atribua fonte às requisições abertas e gere pedidos.
2. `ME59N`: conversão automática de requisições com fonte única em pedidos.
3. `MEQ1`: cota 70/30 entre dois fornecedores e veja qual a requisição pega.

**Confira:** o que precisa existir para o `ME59N` converter sem intervenção?

### Aula 11. Estratégia de liberação

**Objetivo:** entender por que um pedido fica bloqueado para aprovação, quem libera e onde se configura.

**Leia:** SAP: unidade 5 do S4520 | BR ("Processos de liberação de documento"), incluindo o workflow flexível do S/4.

**Pratique:**

1. `ME21N`: pedido acima de R$ 50.000 (código de liberação G1). Veja na aba Estratégia de liberação o código e o status.
2. `ME29N`: libere o pedido individualmente. `ME28`: liberação coletiva.
3. `ME54N`/`ME55`: o mesmo para requisições, que travam acima de R$ 10.000 (código C1).

**Confira:** um pedido bloqueado pode ter entrada de mercadoria? E saída de mensagem?

### Aula 12. Processos especiais de suprimento

**Objetivo:** reconhecer subcontratação, consignação, transferência entre centros (STO) e compra de serviços, que aparecem muito em tickets.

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

**Leia:** Apostila, cap. 5.1 e 5.2. SAP: unidade 2 do S4510 | BR ("Goods Receipts", 7h54).

**Pratique:**

1. `MIGO` A01, 101: entrada parcial de 300 UN do pedido 4500000456.
2. `MIGO` A03: estorne essa entrada (102).
3. `MIGO` 103 (estoque de entrada bloqueado) e depois 105 (libera para o estoque).
4. `MIGO` 122: devolução ao fornecedor de 50 UN com motivo.
5. `MIGO` 501: entrada sem pedido.

**Confira:** qual a diferença entre estornar (102) e devolver (122) para o fornecedor e para o fiscal?

### Aula 15. Saídas e reservas

**Objetivo:** dar baixa para centro de custo, ordem e sucata, e reservar material antes de consumir.

**Leia:** SAP: unidades 4 e 5 do S4510 | BR ("Reservations" e "Goods Issues").

**Pratique:**

1. `MIGO` A07, 201: saída de 20 UN para centro de custo.
2. `MB21`: reserva de 40 UN para centro de custo; `MB25`: liste as reservas; `MIGO` A07 com referência à reserva.
3. `MIGO` 551: sucateamento de 5 UN.

**Confira:** que conta a saída 201 debita? E a 551?

### Aula 16. Transferências e transferências de tipo de estoque

**Objetivo:** mover estoque entre depósitos, entre centros e entre tipos de estoque (livre, qualidade, bloqueado).

**Leia:** Apostila, cap. 5.1. SAP: unidade 3 do S4510 | BR.

**Pratique:**

1. `MIGO` A08, 311: 100 UN do depósito 0001 para outro depósito no centro 1100.
2. `MIGO` 301: centro 1100 para 1200 em uma etapa.
3. `MIGO` 303 + 305: o mesmo em duas etapas, vendo o estoque em trânsito no `MMBE`.
4. `MIGO` 321 e 344: qualidade para livre e livre para bloqueado.

**Confira:** por que a transferência entre centros de empresas diferentes geralmente vira pedido UB com NF?

### Aula 17. Inventário físico

**Objetivo:** fazer o ciclo completo de inventário e entender o lançamento da diferença.

**Leia:** SAP: unidade 8 do S4510, lição [Conducting Physical Inventory](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana/conducting-physical-inventory).

**Pratique:**

1. `MI01`: documento de inventário do PAR-M8 no depósito 0001.
2. `MI04`: conte 3 UN a menos que o sistema.
3. `MI20`: veja a lista de diferenças.
4. `MI07`: lance a diferença (movimento 702) e confira em `MB51`.

**Confira:** por que o bloqueio de lançamento no `MI01` importa? Qual chave de OBYC recebe a diferença (INV)?

### Aula 18. Relatórios e fechamento de período

**Objetivo:** saber qual relatório responde cada pergunta e entender o período do MM.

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

**Leia:** Apostila, cap. 4, etapa 4. SAP: unidades 1 e 2 do [Invoice Verification in SAP S/4HANA | BR](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br) (S4515, 10h35).

**Pratique:**

1. `MIRO`: fatura do pedido 4500000456 com preço 5% acima. Veja a mensagem e o bloqueio de preço (R) gravado.
2. `MIR7`: pré-edite uma fatura e depois complete.
3. `MRBR`: libere a fatura bloqueada.
4. `MR8M`: estorne uma fatura e confira o documento contábil inverso.

**Confira:** quais tolerâncias (PP, BD, DQ) existem e onde se configuram? Por que uma fatura sem entrada fica bloqueada por quantidade?

### Aula 20. Débitos posteriores, frete, crédito e ERS

**Objetivo:** lançar débito/crédito posterior, custos de frete não planejados, notas de crédito e a autofaturação (ERS).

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

**Pratique:**

1. `/h` antes de gravar no `ME21N` e avance com F5/F6/F7/F8. (o `/h` já existe no simulador)
2. `SE91`: ache a mensagem e use "onde utilizado" para ver os programas que a emitem.
3. Ponto de parada na instrução `MESSAGE` e watchpoint num campo.
4. Conheça os pontos de ampliação mais comuns de MM: BAdI `ME_PROCESS_PO_CUST` (pedido), `MB_MIGO_BADI` (MIGO), exits de `MRM` (MIRO). Ver em `SE18`/`SE19` e `SMOD`/`CMOD`.

**Confira:** como saber se um erro vem do padrão SAP ou de uma customização do cliente (programa começando com Z ou Y)?

### Aula 28. Customizing, transportes e notas

**Objetivo:** saber onde mora a configuração, como ela anda entre ambientes e o que é uma nota SAP.

**Pratique:**

1. `SPRO`: Gestão de materiais > Compras > Pedido > Definir tipos de documento. Veja NB.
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
4. `MR11`: compense diferenças antigas da GR/IR.

**Confira:** por que a conta GR/IR com saldo antigo é sintoma, e não causa?

### Aula 30. Projeto final: cinco tickets simulados

**Objetivo:** resolver do zero, no simulador, casos que aparecem no suporte de MM. Escreva para cada um: diagnóstico, evidência (transação, tabela, print) e solução.

1. "A MIRO bloqueia por preço todas as faturas do fornecedor 200150." (tolerância de 50 BRL ou 5%, liberação no MRBR)
2. "O MIGO dá erro de conta não definida para BSX." (pedido 4500000454, material TIN-AZ, classe 3050; corrija no OBYC pelo SPRO, grave a request no SE09 e importe no STMS)
3. "Não consigo lançar entrada com data de ontem, mês anterior." (MMPV/MMRV)
4. "O estoque no MMBE não bate com o MB52." (pistas: estoque 103, trânsito 303/351 ou estoque especial)
5. "A NF de entrada saiu com CBS zerada." (NF 4520; pistas no SLG1, no ST22 e no J1BTAX)

## Depois do curso: certificação

O curso cobre os sete temas da prova C\_TS452 (SAP Certified Associate, S/4HANA Sourcing and Procurement): processos e estrutura, dados mestres, compras e determinação de fonte, MRP baseado em consumo, estoque e inventário, verificação de faturas e customizing. Se quiser a certificação, o passo seguinte é refazer os cursos oficiais S4520, S4510 e S4515 inteiros e a [sessão de preparação da SAP](https://learning.sap.com/live-sessions/get-certified-sap-certified-associate-sap-s-4hana-cloud-private-edition-sourcing-and-procurement). A prova é paga à parte.

## O que o simulador ainda não faz

O simulador (versão 6, 87 transações) cobre todos os exercícios deste curso. Ficam de fora o pagamento (`F110`), lotes e o estorno dos movimentos novos: a `MIGO` A03 só estorna 101, 201 e 311. No `SE16N` há cerca de 35 tabelas, incluindo `MKPF`, `MSEG`, `BSEG`, `EORD`, `RESB`, `CDHDR`, `CDPOS`, `T030` e `MARV`, além das listadas na aula 25.

## Fontes

Ementas oficiais usadas como base (SAP Learning e SAP Training):

- [S4500 Business Processes in SAP S/4HANA Sourcing and Procurement](https://cdn20.training.sap.com/cdn/course-pdf/S4500_EN_Col17_ILT_FV_CO_A4.pdf/G/EN/S4500/017)
- [S4520 Purchasing in SAP S/4HANA](https://cdn.training.sap.com/cdn/course-pdf/S4520_EN_Col26_CO_A4.pdf/G/EN/S4520/026) ([versão BR](https://learning.sap.com/courses/purchasing-in-sap-s-4hana-br))
- [S4525 Consumption-Based Planning and Forecasting](https://cdn.training.sap.com/cdn/course-pdf/S4525_EN_Col26_CO_A4.pdf/G/EN/S4525/026)
- [S4510 Inventory Management and Physical Inventory](https://cdn.training.sap.com/cdn/course-pdf/S4510_EN_Col26_CO_A4.pdf/G/EN/S4510/026) ([versão BR](https://learning.sap.com/courses/inventory-management-and-physical-inventory-in-sap-s-4hana-br))
- [S4515 Invoice Verification](https://cdn.training.sap.com/cdn/course-pdf/S4515_EN_Col23_CO_A4.pdf/G/EN/S4515/023) ([versão BR](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana-br))
- [TS450](https://training.sap.com/course/TS450) e [TS452](https://training.sap.com/course/ts452), academia de consultor que leva à C\_TS452; [temas da prova](https://www.erpprep.com/sap-s-4hana/sap-c-ts452-certification-exam-syllabus)

Cursos de mercado consultados para conferir a cobertura:

- Udemy: [SAP MM Materials Management Full Course](https://www.udemy.com/course/sap-mm-materials-management-full-course/) (4,3 de 5 em 4.066 avaliações, 27h47, S/4HANA, inglês), [SAP MM S/4HANA for Beginners](https://www.udemy.com/course/sap-mm-s4hana-for-beginners-complete-course-for-freshers/) (4,7 em 46 avaliações, 52h, atualizado em 10/2026), [SAP MM beginner to expert](https://www.udemy.com/course/sap-mm-materials-management-beginner-to-expert-level/) (3,7 em 440 avaliações, 19h).
- Brasil: [SAPforGirls Profissional II MM](https://hotmart.com/pt-br/marketplace/produtos/sapforgirls-profissional-ii-mm/X88217403G) e [SAP MM Descomplicado](https://hotmart.com/pt-br/marketplace/produtos/sap-mm-descomplicado-programacao-e-parametrizacao-para-uma-gestao-de-materiais-eficiente/N96157451V) (Hotmart, sem nota pública na página).

Os cursos de mercado cobrem a mesma espinha (estrutura, dados mestres, compras, estoque, fatura, um pouco de customizing), com menos profundidade que a trilha oficial. Nenhum cobre localização Brasil, reforma tributária ou o trabalho de suporte, que por isso vêm dos módulos 7 e 8 deste curso.
