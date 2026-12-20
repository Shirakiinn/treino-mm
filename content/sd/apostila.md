# Apostila de SAP SD

## Como usar esta apostila

Esta é a apostila do curso de SD: o texto de referência de cada aula. Os capítulos seguem a ordem do ciclo de vendas (order to cash, O2C). Os exemplos usam os dados do simulador: organização de vendas 1000, canal 10, setor 00, centro 1100, local de expedição 1100, clientes 300100 (Comercial Beta, SP), 300110 (Construtora Gama, MG), 300120 (Alfa Comercial Rio, coligada) e 300130 (Indústria Ômega, PR), e os materiais EST-5P (estante), CAR-150 (carrinho) e BAL-200 (balança, venda direta).

Quem fez o MM vai reconhecer muita coisa: técnica de condições, documento de material, determinação de contas e nota fiscal são os mesmos mecanismos, vistos do lado da venda.

## 1. O SD e o ciclo O2C

O SD (Sales and Distribution, Vendas e Distribuição) cobre tudo o que acontece desde o primeiro contato com o cliente até a cobrança. No S/4HANA o nome oficial da área é **Sales**, e a prova de certificação é a **C\_TS462** (Sales in SAP S/4HANA): avaliação prática no sistema, 3 horas, nota de corte 82%, em inglês. Pesos: vendas 31-40%, faturamento 21-30%, preço 21-30%, remessa 11-20%, parceiro de negócios até 10%.

**O ciclo.**

| Passo | Documento | Transação | Tabela | O que acontece |
| --- | --- | --- | --- | --- |
| Pré-venda | Cotação (AG) | VA21 | VBAK/VBAP | Proposta com validade |
| Venda | Ordem (OR) | VA01 | VBAK/VBAP/VBEP | Preço, disponibilidade, crédito |
| Expedição | Remessa (LF) | VL01N | LIKP/LIPS | Picking, saída 601 (baixa estoque, lança custo) |
| Faturamento | Fatura (F2) | VF01/VF04 | VBRK/VBRP | Receita, contas a receber, NF de saída |
| Recebimento | Pagamento | F-28 (FI) | BSID/BSAD (ACDOCA) | Compensa a partida do cliente |

**Espelho do MM.** Requisição ↔ cotação, pedido de compra ↔ ordem do cliente, entrada 101 ↔ saída 601, MIRO ↔ fatura, OBYC ↔ VKOA, NF de entrada ↔ NF de saída.

**Documentos com referência.** Cada documento nasce do anterior (criar com referência). A ligação fica na **VBFA** e aparece no **fluxo de documentos** (F5 em qualquer documento de vendas). O controle de cópia decide o que pode ser copiado: VTAA (vendas → vendas), VTLA (vendas → remessa), VTFL (remessa → fatura), VTFA (vendas → fatura).

**Faixas de número no simulador:** cotação 2000..., ordem 1000..., devolução 6000..., remessa 8000..., fatura 9000... (o documento contábil recebe o mesmo número da fatura).

## 2. Estrutura organizacional de vendas

| Unidade | Campo | Para que serve | Simulador |
| --- | --- | --- | --- |
| Organização de vendas | VKORG | Responde pela venda; pertence a uma empresa | 1000 |
| Canal de distribuição | VTWEG | Como o produto chega ao cliente | 10 direta, 20 revenda |
| Setor de atividade | SPART | Linha de produto | 00 comum |
| Área de vendas | VKORG+VTWEG+SPART | Nível dos dados de vendas do cliente, preços, tipos de ordem | 1000/10/00 |
| Local de expedição | VSTEL | De onde a remessa sai | 1100 Fábrica SP |
| Escritório e equipe de vendas | VKBUR/VKGRP | Organização interna (relatórios, autorização) | — |

**Ligações (customizing, Estrutura empresarial > Atribuição).** Org. vendas → empresa (uma só); org. vendas + canal → centros que podem fornecer; centro → locais de expedição. O local de expedição do item é determinado por centro fornecedor + condição de expedição (do cliente) + grupo de carregamento (do material).

**Na prática.** O erro "cliente não está criado para a área de vendas" significa que faltam os dados KNVV do cliente na área escolhida; "material não está criado na org. de vendas" significa que faltam as visões de vendas (MVKE).

## 3. Dados mestres: cliente, material e condições

**3.1 Cliente (BP).** No S/4HANA o cliente é um **parceiro de negócios** (transação `BP`). Papéis: FLCU00 (contabilidade: conta de reconciliação, condições de pagamento por empresa, tabela KNB1) e FLCU01 (vendas: dados por área de vendas, tabela KNVV). Dados gerais em KNA1. XD01-03 e VD01-03 não existem mais no S/4HANA (a CVI sincroniza o BP com as tabelas de cliente).

Campos de vendas que mais importam: esquema do cliente (preço), grupo de clientes, condição de expedição, centro fornecedor, Incoterms, condições de pagamento, **grupo de classificação contábil (KTGRD)** e classificação fiscal.

**Funções de parceiro:** emissor da ordem (AG/SP), recebedor da mercadoria (WE/SH), recebedor da fatura (RE/BP), pagador (RG/PY). Tabela do documento: VBPA.

**3.2 Material.** Visões Vendas: org. vendas 1 e 2 (MVKE, por org. vendas + canal): unidade de venda, **grupo de categoria de item (MTPOS)**, **grupo de class. contábil do material (KTGRM)**, grupo de preço. Vendas: dados gerais/centro: grupo de disponibilidade, grupo de transporte, grupo de carregamento. No Brasil: NCM, origem, utilização do material.

| Material | Tipo | MTPOS | KTGRM | Comportamento |
| --- | --- | --- | --- | --- |
| EST-5P | FERT | NORM | 01 | Item TAN, remessa, receita de produto |
| CAR-150 | FERT | NORM | 01 | Igual; preço venceu em 30.11.2026 |
| BAL-200 | HAWA | BANS | 02 | Item TAS (venda direta), receita de revenda |

**3.3 Registros de condição.** `VK11` criar, `VK12` modificar, `VK13` exibir. Cada registro é um valor para uma chave numa **tabela de condição**, com validade. No simulador: A304 (org. vendas/canal/material), A305 (org. vendas/canal/cliente/material), A004 (material, descontos), A307 (cliente, descontos). Preço novo = registro com nova data de início (o anterior é cortado no dia anterior). Registros têm cabeçalho em KONH e valores em KONP.

**3.4 Registro info cliente-material** (`VD51`): número do material do cliente. Útil quando o cliente pede pelo código dele.

## 4. Documentos de vendas

**4.1 Estrutura.** Cabeçalho (VBAK, dados comerciais VBKD), item (VBAP), linha de divisão (VBEP), parceiros (VBPA). No S/4HANA, os status ficam na VBAK/VBAP (VBUK/VBUP eliminadas).

**4.2 Tipos de documento (`VOV8`, TVAK).** Categoria do documento (VBTYP: B cotação, C ordem, H devolução, K solicitação de crédito, L solicitação de débito), faixa de número, esquema de incompletude, referência obrigatória, bloqueio de faturamento padrão (G2 = 08), tipo de remessa e de fatura padrão, verificação de crédito, esquema do documento (preço).

| Tipo | Uso | Remessa | Fatura |
| --- | --- | --- | --- |
| AG | Cotação | — | — |
| OR | Ordem normal | LF | F2 |
| RE | Devolução (com referência) | LR | RE |
| G2 / L2 | Solicitação de crédito/débito | — | G2 / L2 |
| KB / KE | Consignação: remessa / retirada | LF | — / F2 |

**4.3 Categoria de item (`VOV7`, TVAP).** Relevância para remessa, relevância para faturamento (A remessa, C ordem, F pedido de compra), determinação de preço, linhas de divisão. **Determinação (`VOV4`):** tipo de ordem + grupo de categoria de item do material (+ uso + item superior). OR+NORM = TAN; OR+BANS = TAS; RE+NORM = REN; KB+NORM = KBN; KE+NORM = KEN.

**4.4 Linhas de divisão (`VOV6`).** Data e quantidade confirmadas; categoria (CP com MRP, CN sem, CS venda direta) define o tipo de movimento e se gera requisição.

**4.5 Disponibilidade (ATP).** Estoque livre + entradas previstas − saídas prometidas, conforme regra de verificação e grupo de disponibilidade. O que não há hoje vai para outra divisão ou fica sem confirmação. No S/4HANA, aATP (alocação de produto, reconfirmação em massa).

**4.6 Bloqueios e incompletude.**

| Situação | Campo | Efeito | Onde ver |
| --- | --- | --- | --- |
| Incompleto | Esquema de incompletude | Bloqueia remessa e/ou fatura | Log de incompletude, `V.02` |
| Bloqueio de remessa | VBAK-LIFSK | Não gera remessa | VA03 > Expedição |
| Bloqueio de faturamento | VBAK-FAKSK | Não entra na VF04 | VA03 > Faturamento |
| Bloqueio de crédito | Status de crédito | Não gera remessa | `VKM1` |
| Recusa | VBAP-ABGRU | Fecha o item | VA03 > item |

**4.7 Pré-venda e referência.** Cotação (VA21) tem validade; a ordem com referência copia cliente, itens e preço (VTAA). Cotação vencida não é copiada.

## 5. Determinação de preço

É a **técnica de condições**, a mesma do pedido de compra do MM.

| Elemento | Transação | O que é |
| --- | --- | --- |
| Tabela de condição | V/03 | Campos da chave (ex.: A305 cliente/material) |
| Sequência de acesso | V/07 | Ordem das tabelas, da mais específica para a geral |
| Tipo de condição | V/06 | PR00, K004, K007, KF00, VPRS...: valor ou %, sequência de acesso |
| Procedimento de cálculo | V/08 | Lista ordenada: passo, de/até (base), obrigatória, estatística, chave de conta |
| Determinação do procedimento | OVKK | Área de vendas + esquema do documento + esquema do cliente |

**Exemplo (simulador, esquema RVABRA simplificado).**

| Passo | Condição | Base | Chave de conta |
| --- | --- | --- | --- |
| 10 | PR00 Preço | — | ERL |
| 20 | K004 Desconto material | PR00 | ERS |
| 30 | K007 Desconto cliente | PR00 | ERS |
| 40 | KF00 Frete | — | ERF |
| 100 | Valor líquido | soma | — |
| 110-170 | ICMS, PIS, COFINS, IPI, CBS, IBS | líquido | impostos |
| 200 | Total | — | — |
| 900 | VPRS Custo (estatística) | — | — |

Os códigos dos impostos no simulador são ilustrativos: cada empresa tem o seu procedimento com as condições da localização Brasil.

**Análise de preço.** No item, aba Condições, botão Análise: mostra cada acesso (tabela, chave) e o resultado (encontrado, inexistente, fora da validade). É a primeira ferramenta em chamado de preço.

**Novo cálculo.** Mudanças no cadastro não reprocessam documentos. Na VA02, Novo cálculo (B tudo de novo; C mantém manuais; G reavalia impostos). Na fatura, o tipo de cálculo da cópia (VTFL) decide.

**Outros recursos:** escalas, condições de grupo, grupos de exclusão, preço mínimo, condição manual, condições de cabeçalho rateadas.

## 6. Expedição

**Remessa (`VL01N`).** Com referência à ordem, por local de expedição e data de seleção. Tipo LF (normal), LR (devolução). Coletivo: `VL10A`. Modificar/exibir: `VL02N`/`VL03N`.

**Picking.** Separação no depósito; depósito vem da regra de picking. A quantidade de picking deve ser igual à de remessa antes da saída. Com WM/EWM, o picking é por ordem de transferência/tarefa de depósito.

**Saída de mercadorias.** Movimento 601: baixa o estoque livre, documento de material (MATDOC; `MB51`), contábil: débito custo das vendas (OBYC GBB/VAX) e crédito estoque (BSX). A receita é da fatura.

**Estorno.** `VL09` (602), só sem fatura válida; com fatura, primeiro `VF11`.

**Monitorar e criar em massa.** `VL10A` lista os itens de ordem vencidos para remessa (por local de expedição e data) e cria as remessas de uma vez; o log mostra o que não foi criado e por quê. `VL06O` é o monitor de remessas de saída: para picking, para saída de mercadorias, para faturamento. No dia a dia do suporte, é ali que se vê a fila parada.

**Datas da remessa.** A ordem calcula para trás a partir da data pedida pelo cliente: tempo de trânsito, de carregamento e de picking (rota e local de expedição). Remessa com data futura não aparece na seleção de hoje; aumentar a data de seleção na VL10A resolve.

**Erros comuns.**

| Mensagem | Causa | Ação |
| --- | --- | --- |
| Déficit de estoque de utilização livre (M7 021) | Estoque em outro depósito, bloqueado ou em CQ | MMBE; corrigir depósito ou transferir |
| Picking incompleto | Quantidade de picking diferente | Informar picking |
| Período não aberto | Período de MM fechado | MMPV / OB52 (MM e FI) |
| Documento bloqueado / incompleto | Ordem com bloqueio, crédito ou incompletude | V.02, VKM1, VA02 |

## 7. Gestão de crédito

**Como funciona.** Na gravação (e na remessa, conforme o customizing), a exposição do cliente (ordens abertas + remessas não faturadas + faturas não pagas) mais o documento é comparada ao limite. Passou: ordem bloqueada por crédito.

| | S/4HANA | ECC |
| --- | --- | --- |
| Solução | SAP Credit Management | Crédito do SD (FI-AR) |
| Limite | `UKM_BP` (BP papel UKM000), UKMBP_CMS_SGM | `FD32`/`FD33`, KNKK |
| Exposição | UKM_ITEM | S066/S067 |
| Liberação | `VKM1` / UKM_CASE | `VKM1` |

**Tipos de verificação.** Estática: compara toda a exposição com o limite. Dinâmica: considera só o que vence até um horizonte (por exemplo, 30 dias), útil para clientes com pedidos programados. Documento máximo: bloqueia uma ordem acima de um valor, mesmo com limite. A regra vem da combinação área de controle de crédito + categoria de risco do cliente + grupo de crédito do documento (`OVA8` no ECC; regras do SAP Credit Management no S/4HANA).

**Quando a verificação roda.** Na gravação da ordem e, se configurado, na remessa e na saída de mercadorias. Uma ordem liberada que é modificada (mais quantidade, mais valor) pode voltar a bloquear.

**Quem decide.** A área de crédito libera ou revê o limite. O suporte mostra a causa (exposição x limite) e encaminha.

## 8. Faturamento

**Tipos (`VOFA`, TVFK).**

| Tipo | Uso | Base | Estorno |
| --- | --- | --- | --- |
| F2 | Fatura | Remessa (ou ordem) | S1 |
| RE | Nota de crédito de devolução | Remessa de devolução | S2 |
| G2 | Nota de crédito | Solicitação G2 | S2 |
| L2 | Nota de débito | Solicitação L2 | S1 |

**Criar.** `VF01` (individual), `VF04` (índice de faturamento VKDFS, individual ou coletivo, log V.21), `VF06` (job). Junção: remessas do mesmo pagador com mesmos dados de cabeçalho viram uma fatura.

**Por que não aparece na VF04.** Bloqueio de faturamento, incompleto para faturamento, saída não lançada, data futura, já faturada.

**Estorno (`VF11`).** Cria S1/S2, estorna o contábil e cancela a NF. A remessa volta ao índice.

**Crédito e débito sem mercadoria.** Solicitação G2/L2 com referência à fatura, bloqueio 08/09 para aprovação, depois VF01.

**Devolução.** RE com referência à fatura → remessa LR → entrada 651 (estoque bloqueado) → nota de crédito RE → NF de devolução com a chave da NF original. Depois da inspeção, 343 (para livre) ou 555 (sucata).

## 9. Integração com a contabilidade

**Determinação de contas de receita (`VKOA`).** Procedimento KOFI (no tipo de fatura). Acessos típicos:

| Tabela | Chave | Exemplo |
| --- | --- | --- |
| 001 | Grp.cliente / Grp.material / Chave de conta | 01 / 01 / ERL → 311000 |
| 005 | Chave de conta | ERL → conta geral |

Chaves de conta comuns: ERL receita, ERS deduções, ERF frete, EVV/ERU conforme o caso. A conta do cliente vem da conta de reconciliação (KNB1); impostos vêm das contas de imposto (OB40).

**Fatura sem documento contábil.** Status contábil "erro na determinação de contas": a fatura aparece na `VFX3`. Corrige-se a VKOA (pela contabilidade, com transporte) e libera-se na VFX3, sem refazer a fatura.

**Contas a receber.** `FBL5N` (partidas do cliente), `FB03` (documento). O pagamento compensa a partida (F-28), e a exposição de crédito cai.

**Documento contábil da venda (exemplo, 10 EST-5P a 375 para SP).** Débito cliente (total com IPI); crédito receita 311000 (líquido); crédito IPI a recolher; débito/crédito ICMS, PIS e COFINS (despesa x a recolher). Na saída: débito custo 511000, crédito estoque 113600.

## 10. Processos especiais

**Consignação de cliente.** KB (631, remessa para o estoque especial W do cliente, sem fatura) → KE (633, retirada, com fatura) → KA (632, recolha) → KR (634, devolução). Estoque W aparece na MMBE. Fiscal: remessa em consignação 5917/6917.

**Venda direta (third-party).** Material com MTPOS BANS → item TAS → divisão CS cria requisição de compra com o cliente como entrega → pedido (ME21N/ME59N) → fornecedor entrega no cliente → MIRO → fatura ao cliente (relevância F: quantidade da fatura do fornecedor).

**Venda para entrega futura (Brasil).** Fatura antecipada (simples faturamento, CFOP 5922/6922, sem saída) e depois as remessas (5116/6116) com saída. No SAP, tipos de ordem e de fatura próprios da localização (com cópia entre eles).

**Remessa para industrialização.** Envio de material para terceiro industrializar (5901/6901) e retorno (1902/2902 e a cobrança do serviço). Em geral montado com subcontratação no MM e notas de remessa/retorno.

**Outros.** Ordem urgente (SO, remessa e fatura na hora), venda à vista (BV, fatura imediata), contratos de quantidade e valor (CQ/WK), programas de remessa.

## 11. Brasil: nota fiscal de saída e reforma

**Da fatura à NF.** O tipo de fatura aponta o tipo de nota fiscal. Ao gravar a fatura, a localização cria a NF (`J1B3N`; tabelas J_1BNFDOC, J_1BNFLIN, J_1BNFSTX) e a mensageria envia à SEFAZ (GRC NF-e até 2025, DRC no BTP, ou terceiros). Monitor: `J1BNFE`.

**CFOP.** Determinado por utilização do material, categoria de NF, região do emissor e do destinatário e tipo de operação.

| Operação | Dentro do estado | Fora do estado |
| --- | --- | --- |
| Venda de produção | 5101 | 6101 |
| Revenda | 5102 | 6102 |
| Remessa em consignação | 5917 | 6917 |
| Venda de consignação | 5113 | 6113 |
| Devolução de venda (entrada) | 1201 / 1202 | 2201 / 2202 |

**Impostos.** ICMS (interno pela UF; interestadual 12% ou 7%), IPI pela NCM, PIS e COFINS, ICMS-ST e DIFAL quando aplicáveis. Saem das condições do procedimento de cálculo; a lógica fica na `J1BTAX` e na função de impostos.

**IBS e CBS.** Em 2026 destacados como teste: CBS 0,9% e IBS 0,1%, sem recolhimento. Grupo IBSCBS na NF-e obrigatório para o regime regular desde 03/08/2026; para Simples/MEI, em 2027. Por item: CST do IBS/CBS e cClassTrib. A SAP entrega por notas; cada empresa configura as regras (NCM, CFOP, operação). Regra faltando = item sem grupo IBSCBS. Corrigir a regra e, conforme o fiscal, estornar e refaturar. A transição segue até 2033 (redução de ICMS/ISS e aumento de IBS).

**Cancelamento e devolução.** VF11 cancela a NF (evento, no prazo). Devolução: NF de entrada com a chave da original (refNFe).

## 12. Ferramentas do suporte em SD

**Tabelas.**

| Área | Tabelas |
| --- | --- |
| Ordem | VBAK, VBAP, VBEP, VBKD, VBPA |
| Remessa | LIKP, LIPS |
| Fatura | VBRK, VBRP |
| Fluxo | VBFA |
| Preço | PRCD_ELEMENTS (S/4HANA), KONV (ECC), KONH/KONP, Annn |
| Cliente | KNA1, KNB1, KNVV; crédito UKMBP_CMS_SGM (S/4HANA), KNKK (ECC) |
| Status | Na VBAK/VBAP, LIKP/LIPS, VBRK (S/4HANA); VBUK/VBUP (ECC) |
| Customizing | TVAK, TVAP, TVFK, C001 (VKOA) |
| NF | J_1BNFDOC, J_1BNFLIN, J_1BNFSTX |

**Roteiro de chamado.**

1. Ache o documento (`VA05`, `VL03N`, `VF03`, `J1BNFE`).
2. Fluxo de documentos: onde a cadeia parou?
3. Status/log do passo: incompletude (`V.02`), crédito (`VKM1`), bloqueios (VA03), picking/estoque (VL03N, MMBE), contabilidade (`VFX3`), NF (monitor).
4. Causa: cadastro, customizing ou processo. Evidência: tabela, print.
5. Dono da correção: cadastro, comercial, crédito, contabilidade, fiscal, TI (customizing com transporte).

**Onde parou x onde olhar.**

| Sintoma | Primeira transação |
| --- | --- |
| Ordem não vai para remessa | V.02, VKM1, VA03 (bloqueio de remessa) |
| Remessa não sai | VL02N (picking), MMBE |
| Remessa não aparece para faturar | VF04 com bloqueados, VA03 (bloqueio de faturamento) |
| Fatura sem contábil | VFX3, VKOA |
| Preço errado ou ausente | Análise de preço, VK13 |
| NF rejeitada ou sem grupo | J1BNFE, J1B3N, regras fiscais |

## 13. Cola e casos clássicos

**Transações.**

| Transação | Para quê |
| --- | --- |
| VA21/22/23 | Cotação |
| VA01/02/03 | Ordem |
| VA05 | Lista de ordens |
| V.02 | Documentos incompletos |
| VK11/12/13 | Registros de condição |
| VL01N/02N/03N | Remessa |
| VL09 | Estorno de saída |
| VF01/03/04 | Fatura, índice de faturamento |
| VF11 | Estorno de fatura |
| VFX3 | Faturas não contabilizadas |
| VKM1 | Bloqueados por crédito |
| UKM_BP / FD32 | Limite de crédito (S/4HANA / ECC) |
| VKOA | Contas de receita |
| VOV8 / VOFA | Tipos de ordem / de fatura |
| BP / XD03 | Cliente (S/4HANA / ECC) |
| FBL5N | Partidas do cliente |
| J1BNFE / J1B3N | Monitor e NF |

**Casos clássicos.**

| Caso | Causa | Solução |
| --- | --- | --- |
| Ordem sem preço, fatura não sai | Registro vencido ou ausente | VK11 + Novo cálculo (VA02) |
| Fatura não foi para a contabilidade | VKOA sem conta para o grupo do cliente | VKOA + VFX3 |
| Remessa fora da VF04 | Bloqueio de faturamento | Liberação comercial, VA02 |
| Ordem não vai para remessa | Crédito ou incompletude | VKM1 / V.02 |
| NF sem IBS/CBS | Regra fiscal faltando | Regra + estorno e nova fatura |
| Devolução sem nota de referência | RE criada sem referência | RE com referência à fatura |
| CFOP errado | Utilização do material ou região | Cadastro do material/cliente, determinação de CFOP |

## 14. Estudo de caso de ponta a ponta

Siga com o simulador aberto. Cliente 300100 (Comercial Beta, SP), material EST-5P, 10 unidades.

1. **Cotação (`VA21`).** Área 1000/10/00; a cotação tem validade. Grave e anote o número (2000...).
2. **Ordem com referência (`VA01`).** Tipo OR, botão Criar com referência, aba Cotação. Itens e preço vêm da cotação; o fluxo liga os dois. Confira na aba Condições: PR00 da A305 ou da A304, descontos e impostos.
3. **Disponibilidade.** A linha de divisão mostra a data confirmada. Se faltar estoque, a confirmação vai para outra data.
4. **Crédito.** Ao gravar, o sistema compara a exposição com o limite. Para ver um bloqueio, faça o mesmo com o cliente 300110 (limite 20.000) e uma quantidade alta; libere na `VKM1`.
5. **Remessa (`VL01N`).** Local de expedição 1100, data de hoje. Picking de 10 no depósito; Registrar saída de mercadorias: movimento 601 (veja na `MB03`) e lançamento de custo das vendas x estoque.
6. **Fatura (`VF04` ou `VF01`).** A remessa aparece no índice; fature. O número da fatura (9000...) é também o do documento contábil: débito cliente, crédito receita (VKOA, ERL), impostos.
7. **NF de saída (`J1BNFE`).** Status, CFOP 5101 (venda de produção dentro do estado) e o grupo IBS/CBS.
8. **Recebimento (`FBL5N`).** A partida do cliente está em aberto até o pagamento (F-28 no FI).

**O que olhar no fluxo de documentos ao final:** cotação → ordem → remessa → saída (documento de material) → fatura → documento contábil e NF. Se um elo falta, é ali que o chamado começa.

**Variações para treinar.** CAR-150 (preço vencido em 30.11: ordem incompleta para faturamento até o novo registro e o Novo cálculo); BAL-200 (item TAS, sem remessa; requisição de compra para o fornecedor); 300120 (grupo de class. contábil 03, coligada: sem conta na VKOA, fatura cai na VFX3).

## 15. Glossário e exercícios

**Glossário rápido.**

| Termo | Significado |
| --- | --- |
| AG, WE, RE, RG | Emissor da ordem, recebedor da mercadoria, recebedor da fatura, pagador |
| ATP | Verificação de disponibilidade |
| Área de vendas | Org. vendas + canal + setor de atividade |
| Categoria de item | Comportamento do item (TAN, TAS, REN, KBN...) |
| Chave de conta | Liga a condição à conta (ERL, ERS, ERF) |
| Controle de cópia | O que um documento copia do anterior (VTAA, VTLA, VTFL) |
| Esquema de incompletude | Campos obrigatórios e o que a falta bloqueia |
| Exposição de crédito | Ordens + remessas + faturas em aberto |
| Fluxo de documentos | Cadeia de documentos (VBFA) |
| Índice de faturamento | Lista do que está pronto para faturar (VF04) |
| Linha de divisão | Data e quantidade confirmadas do item |
| Local de expedição | De onde a remessa sai |
| O2C | Order to cash |
| Procedimento de cálculo | Esquema de preço do documento |
| Sequência de acesso | Ordem de busca das tabelas de condição |
| Venda direta | Fornecedor entrega direto ao cliente (TAS) |

**Exercícios.** Responda e confira na linha de baixo.

1. Uma ordem não aparece para criar remessa. Onde você olha primeiro?
   *Log de incompletude (VA03 ou `V.02`) e bloqueio de remessa no cabeçalho; depois crédito na `VKM1`.*
2. A fatura foi gravada, mas a `FBL5N` não mostra a partida do cliente. O que aconteceu?
   *A fatura não passou para a contabilidade: ver `VFX3` (em geral, conta não encontrada na `VKOA`).*
3. O cliente mudou de estado e as notas saem com CFOP 5101. Por quê?
   *A região do cliente no BP ainda é a antiga, ou a determinação de CFOP não considera a nova; corrigir o cadastro e refaturar conforme o fiscal.*
4. O preço do material mudou ontem, mas a ordem de hoje cedo saiu com o valor antigo. É erro?
   *Não necessariamente: o registro novo vale a partir da data de início; ordens gravadas antes não recalculam sozinhas. Se o comercial quiser, Novo cálculo na VA02.*
5. Precisa estornar a saída de mercadorias de uma remessa já faturada. Qual a ordem dos passos?
   *Estornar a fatura (`VF11`), depois a saída (`VL09`), corrigir e refazer.*
6. Na venda direta, o cliente pede a nota, mas não há remessa. Está certo?
   *Sim: o item TAS é faturado com base na fatura do fornecedor (relevância F); não há remessa nem saída no seu estoque.*
7. Uma nota de crédito G2 não aparece para faturar. Por quê?
   *A solicitação G2 nasce com bloqueio de faturamento (08) para aprovação; liberar na VA02.*
8. A NF de saída foi autorizada sem o grupo IBS/CBS em setembro de 2026. Qual a gravidade?
   *Alta para o regime regular: o grupo é obrigatório desde 03/08/2026. Corrigir a regra fiscal e tratar a nota com o fiscal (estorno e nova emissão, ou o procedimento que a empresa definir).*
