# Apostila de Fundamentos SAP

## Como usar esta apostila

Esta é a base para qualquer módulo do SAP. Não precisa saber contabilidade, logística nem fiscal antes: cada capítulo explica o mínimo para você entender o que acontece dentro do sistema. Leia em ordem, porque cada capítulo usa o anterior.

O exemplo é sempre o mesmo: a **Alfa Indústria Ltda.**, uma fábrica em São Paulo que compra matéria-prima, produz e vende.

## 1. O que é um ERP e o que é o SAP

Uma empresa tem compras, estoque, vendas, produção, contabilidade, folha de pagamento. Sem um sistema único, cada área tem a sua planilha ou o seu programa, e ninguém confia nos números dos outros. Um **ERP** (Enterprise Resource Planning) junta tudo isso num sistema só, com um único banco de dados.

O **SAP** é o ERP mais usado por empresas grandes. Ele é dividido em **módulos**, um para cada área:

| Módulo | Área |
| --- | --- |
| FI | Contabilidade financeira |
| CO | Controladoria e custos |
| MM | Materiais e compras |
| SD | Vendas e distribuição |
| PP | Planejamento da produção |
| WM / EWM | Armazém |
| QM | Qualidade |
| HCM | Pessoas e folha |

Os módulos não são sistemas separados. Quando o almoxarifado registra que chegou mercadoria, o estoque sobe e a contabilidade já recebe o lançamento, na mesma hora. Essa **integração** é o motivo de existir um ERP, e é também o motivo de um problema numa área aparecer em outra.

**Versões.** O **SAP ECC 6.0** é a versão clássica, ainda usada por muitas empresas. O **SAP S/4HANA** é a versão atual, com banco de dados HANA, tabelas simplificadas e telas novas. Muito do que você aprende vale para os dois; as diferenças aparecem nos detalhes.

**Duas interfaces.** O **SAP GUI** é o programa instalado no computador, com telas abertas por **transações** (códigos curtos). O **SAP Fiori** é a interface no navegador, com apps em blocos. As duas acessam o mesmo sistema e os mesmos dados.

## 2. Navegar no SAP

No SAP GUI tudo começa pelo **campo de comando**, no canto de cima. Nele você digita o código da transação e aperta Enter.

| Comando | O que faz |
| --- | --- |
| `/n` + código | Sai da tela atual e abre a transação |
| `/o` + código | Abre a transação numa janela nova (outra sessão) |
| `/n` sozinho | Volta para o menu inicial |
| `/nex` | Sai do SAP sem perguntar |

**Teclas que você vai usar o tempo todo:**

- **Enter** confere os dados da tela.
- **F1** mostra a ajuda do campo e o nome técnico dele (tabela e campo).
- **F4** abre a lista de valores possíveis do campo.
- **F3** volta uma tela; **F12** cancela.
- **Ctrl+S** grava.

**Mensagens.** Aparecem na barra de baixo e têm tipo:

| Tipo | Significado |
| --- | --- |
| S | Sucesso: deu certo, muitas vezes com o número do documento criado |
| I | Informação, numa janela |
| W | Aviso: dá para continuar com Enter |
| E | Erro: precisa corrigir antes de seguir |
| A | Erro grave: a transação é interrompida |

Toda mensagem tem uma **classe** e um **número**. Clicar nela abre a explicação longa. É assim que se pesquisa um problema: pela classe e número, não pelo texto.

**Outras coisas úteis:** favoritos no menu inicial, **variantes** (filtros de relatório salvos) e **layouts** (colunas de uma lista salvas do seu jeito).

## 3. Estrutura e dados do SAP

**Estrutura organizacional** é como a empresa é desenhada dentro do SAP. É configurada uma vez e quase nunca muda.

- **Mandante:** o nível mais alto, um "sistema dentro do sistema". Desenvolvimento, teste e produção costumam ter mandantes diferentes.
- **Empresa:** a unidade com contabilidade própria e CNPJ. Exemplo: Alfa Indústria, empresa 1000.
- **Centro:** um local físico, como uma fábrica ou um depósito regional.

Cada módulo acrescenta os seus níveis (organização de compras, de vendas, área de contabilidade de custos), sempre pendurados nesses três.

**Três tipos de dado.** Quase tudo no SAP é um destes:

| Tipo | O que é | Exemplo |
| --- | --- | --- |
| Configuração (customizing) | Regras do sistema, feitas pelos consultores | Quais tipos de documento existem |
| Dados mestres | Cadastros usados de novo e de novo | Material, cliente, fornecedor, conta contábil |
| Dados de transação | Os documentos do dia a dia | Pedido, nota, lançamento contábil |

Um documento sempre usa dados mestres, e os dados mestres seguem a configuração. Por isso um erro num documento costuma ter a causa num cadastro ou numa regra, não no documento em si.

**Documentos têm número.** Cada documento gravado ganha um número único, dado por uma faixa de numeração. Guardar esse número é o primeiro passo para investigar qualquer coisa.

## 4. Contabilidade para quem não é contador

A contabilidade registra tudo o que a empresa tem, deve e movimenta. O SAP faz isso no módulo FI.

**Partidas dobradas.** Todo lançamento tem dois lados que somam o mesmo valor: **débito** e **crédito**. Não pense em "bom" ou "ruim": é só o lado em que o valor entra.

- Contas de **ativo** (o que a empresa tem: caixa, estoque) aumentam no débito.
- Contas de **passivo** (o que ela deve: fornecedores, impostos a pagar) aumentam no crédito.
- **Receitas** aumentam no crédito; **despesas** aumentam no débito.

Exemplo: a Alfa compra R$ 1.000 em matéria-prima a prazo. O estoque (ativo) sobe com um débito de 1.000, e o fornecedor (passivo) sobe com um crédito de 1.000.

**Documento contábil.** Cada lançamento no SAP vira um documento com cabeçalho (empresa, data, tipo) e linhas (conta, débito ou crédito, valor). Débitos e créditos do documento sempre fecham em zero.

**Plano de contas e razão.** O plano de contas é a lista de contas. O **razão** é o saldo de cada conta ao longo do tempo.

**Exercício e período.** O exercício é o ano contábil; o período é normalmente o mês. Um período fechado não aceita lançamentos, e esse é um erro comum ao tentar gravar algo com data antiga.

**Integração.** Quando outra área faz algo que mexe com valor (receber mercadoria, faturar uma venda, pagar um salário), o SAP gera o documento contábil sozinho. Quem decide em que conta cai é uma regra de configuração, a **determinação de contas**.

## 5. Estoque em valor e custos

Para a contabilidade, estoque não é só quantidade: é **dinheiro parado**. Cada material tem um preço usado para valorizar o que está no depósito.

**Duas formas de valorizar:**

- **Preço médio móvel (V):** o preço muda a cada entrada, fazendo a média entre o que já havia e o que chegou. Comprou mais caro, o preço médio sobe.
- **Preço padrão (S):** o preço é fixo por um período. Se a compra sair mais cara ou mais barata, a diferença vai para uma conta de **diferença de preço**, e o estoque continua no padrão.

Exemplo: a Alfa tem 100 peças a R$ 10. Chegam 100 a R$ 12. No preço médio, o novo preço é R$ 11. No preço padrão de R$ 10, o estoque fica a R$ 10 e os R$ 200 de diferença vão para a conta de diferença.

**Custo do que foi vendido ou consumido.** Quando o material sai do estoque (para a produção ou para o cliente), o valor sai do ativo e vira custo ou despesa.

**Custos por área.** O módulo CO organiza os gastos por **centro de custo** (um departamento) e por **ordem** (um projeto ou uma ordem de produção). Assim a empresa sabe não só quanto gastou, mas onde e com o quê.

## 6. Processos de negócio de ponta a ponta

O SAP é organizado em processos que passam por várias áreas. Conhecer os principais ajuda a entender de onde vem cada documento.

**Compra até o pagamento (Procure to Pay).**

1. Alguém pede um material: **requisição de compra** (documento interno).
2. Compras escolhe o fornecedor e envia o **pedido de compra** (documento externo).
3. A mercadoria chega: **entrada de mercadoria**, o estoque sobe.
4. Chega a nota do fornecedor: **revisão da fatura**, que confere pedido, entrada e nota.
5. O financeiro **paga** o fornecedor.

**Venda até o recebimento (Order to Cash).** Cotação, **ordem de venda**, entrega e **saída de mercadoria**, **faturamento** (nota para o cliente) e **recebimento** do cliente.

**Planejamento e produção (Plan to Produce).** O planejamento olha a demanda e o estoque e sugere o que comprar ou produzir. A **ordem de produção** consome matéria-prima e entrega produto acabado.

**Registro até o relatório (Record to Report).** Os lançamentos de todas as áreas chegam ao FI, que fecha o período e gera balanço e resultado.

Em todos eles o padrão é o mesmo: cada etapa gera um documento ligado ao anterior. Seguir essa cadeia de documentos é a forma mais rápida de achar onde algo deu errado.

## 7. Fiscal brasileiro básico

O Brasil tem uma das legislações fiscais mais complexas do mundo, e o SAP tem uma localização própria para ela.

**Nota fiscal eletrônica (NF-e).** Toda circulação de mercadoria precisa de uma nota, autorizada pela Secretaria da Fazenda antes de a mercadoria sair. A nota tem uma **chave de acesso** de 44 dígitos.

**Códigos que aparecem em toda nota:**

- **CFOP:** diz o tipo de operação. Começa com 1 (entrada no mesmo estado), 2 (entrada de outro estado), 3 (entrada do exterior), 5, 6 e 7 para as saídas equivalentes.
- **NCM:** classifica o produto (8 dígitos). Define, por exemplo, a alíquota de IPI.
- **CST:** diz como cada tributo foi tratado (tributado, isento, com redução...).

**Tributos principais sobre mercadorias e serviços:**

| Tributo | Quem cobra | Sobre o quê |
| --- | --- | --- |
| ICMS | Estado | Circulação de mercadorias |
| IPI | União | Produtos industrializados |
| PIS e Cofins | União | Receita das empresas |
| ISS | Município | Serviços |

**Crédito.** Muitos tributos pagos na compra viram **crédito** para abater do que a empresa deve na venda. Por isso o imposto recuperável não entra no custo do material: ele vai para uma conta de imposto a recuperar.

No SAP, a nota fiscal é um documento próprio, ligado ao documento de compra ou venda que a originou.

## 8. Glossário

| Termo | Significado |
| --- | --- |
| Transação | Código que abre uma tela no SAP GUI |
| Mandante | Ambiente lógico dentro do sistema (desenvolvimento, teste, produção) |
| Empresa | Unidade com contabilidade própria |
| Centro | Local físico, como uma fábrica |
| Dado mestre | Cadastro usado em muitos documentos |
| Customizing | Configuração das regras do sistema |
| Documento | Registro de uma transação, com número único |
| Débito / crédito | Os dois lados de um lançamento contábil |
| Exercício / período | Ano contábil / mês contábil |
| Determinação de contas | Regra que escolhe a conta contábil de um lançamento automático |
| Preço médio / padrão | Formas de valorizar o estoque |
| Centro de custo | Departamento que acumula gastos |
| NF-e | Nota fiscal eletrônica |
| CFOP / NCM / CST | Códigos fiscais de operação, produto e tributação |
| ECC / S/4HANA | Versão clássica / versão atual do SAP |
| GUI / Fiori | Interface instalada / interface no navegador |
