/* ===== SD: Vendas e Distribuição no mesmo SAP =====
   Este arquivo é do módulo SD. O build (scripts/build-web.mjs) injeta o código no simulador único
   (content/mm/simulador.html), antes da tela inicial, então ele usa os mesmos dados (S, MD), helpers e transações.
   Ciclo O2C: cotação (VA21) > ordem (VA01) > remessa (VL01N/VL02N, saída 601) > fatura (VF01/VF04) > contabilidade (VKOA) > NF-e de saída. */

/* ---------- dados mestres de vendas ---------- */
MD.cus={
 '300100':{n:'Comercial Beta Ltda',c:'São Paulo',uf:'SP',rua:'Rua do Comércio, 1500',cnpj:'55.555.555/0001-55',zt:'Z030',ztt:'30 dias líquido',kdgrp:'01',ktgrd:'01',lim:80000,mail:'compras@beta.exemplo'},
 '300110':{n:'Construtora Gama S.A.',c:'Belo Horizonte',uf:'MG',rua:'Av. do Contorno, 800',cnpj:'66.666.666/0001-66',zt:'Z030',ztt:'30 dias líquido',kdgrp:'02',ktgrd:'01',lim:20000},
 '300120':{n:'Alfa Comercial Rio Ltda',c:'Rio de Janeiro',uf:'RJ',rua:'Rua da Alfândega, 45',cnpj:'77.777.777/0001-77',zt:'Z028',ztt:'28 dias líquido',kdgrp:'01',ktgrd:'03',lim:50000},
 '300130':{n:'Indústria Ômega Ltda',c:'Curitiba',uf:'PR',rua:'Rod. BR-116, km 10',cnpj:'88.888.888/0001-88',zt:'Z030',ztt:'30 dias líquido',kdgrp:'02',ktgrd:'01',lim:60000}
};
MD.ktgrd={'01':'Clientes nacionais','02':'Clientes exterior','03':'Empresas coligadas'};
MD.ktgrm={'01':'Produtos acabados','02':'Mercadorias de revenda'};
MD.kdgrp={'01':'Varejo','02':'Indústria e construção'};
MD.vkorg={'1000':'Org. vendas Alfa'};MD.vtweg={'10':'Venda direta','20':'Revenda'};MD.spart={'00':'Setor comum'};
MD.vstel={'1100':'Expedição Fábrica SP','1200':'Expedição CD Contagem'};
MD.lifsk={'':'','Z1':'Z1 Aguardando pagamento antecipado','Z2':'Z2 Cliente pediu para segurar'};
MD.faksk={'':'','08':'08 Verificar nota de crédito','09':'09 Verificar nota de débito','Z3':'Z3 Liberação comercial pendente'};
MD.abgru={'':'','00':'00 Atribuído pelo sistema','01':'01 Prazo de entrega longo','02':'02 Preço não aceito pelo cliente','10':'10 Pedido do cliente cancelado'};
Object.assign(MD.mat,{
 'EST-5P':{t:'Estante de aço 5 prateleiras',um:'PC',gm:'07-MOVEIS',tp:'FERT',tpt:'Produto acabado',cl:'7920',ctl:'S',ncm:'9403.20.00',org:'0',use:'Revenda',peso:18,ekgrp:'001',mrp:'ND',lot:'EX',ss:0,prc:210},
 'CAR-150':{t:'Carrinho plataforma 150 kg',um:'PC',gm:'07-MOVEIS',tp:'FERT',tpt:'Produto acabado',cl:'7920',ctl:'S',ncm:'8716.80.00',org:'0',use:'Revenda',peso:22,ekgrp:'001',mrp:'ND',lot:'EX',ss:0,prc:280},
 'BAL-200':{t:'Balança digital de plataforma 200 kg',um:'PC',gm:'06-FERRAM',tp:'HAWA',tpt:'Mercadoria',cl:'3100',ctl:'V',ncm:'8423.82.00',org:'0',use:'Revenda',peso:15,ekgrp:'002',mrp:'ND',lot:'EX',ss:0,prc:890}
});
['EST-5P','CAR-150','BAL-200'].forEach(k=>{if(!BASEMAT.includes(k))BASEMAT.push(k)});
MD.info['BAL-200|200170']=890;BASEINFO['BAL-200|200170']=890;
/* visões de vendas do material (MVKE): grupo de categoria de item, grupo de classificação contábil, centro fornecedor */
MD.mvke={'EST-5P':{mtpos:'NORM',ktgrm:'01',dwerk:'1100'},'CAR-150':{mtpos:'NORM',ktgrm:'01',dwerk:'1100'},'BAL-200':{mtpos:'BANS',ktgrm:'02',dwerk:'1100',lifnr:'200170'}};
MD.ipiNcm={'9403.20.00':5,'8716.80.00':5,'8423.82.00':10};
Object.assign(ACCT,{'112100':'Clientes nacionais','113600':'Estoque de produtos acabados','311000':'Receita de vendas de produtos','311100':'Receita de vendas: exportação','311200':'Receita de revenda de mercadorias','311300':'Receita de vendas: coligadas','311700':'Receita de frete','311800':'Descontos concedidos','312100':'ICMS sobre vendas','312200':'PIS sobre vendas','312300':'COFINS sobre vendas','213100':'ICMS a recolher','213200':'IPI a recolher','213300':'PIS a recolher','213400':'COFINS a recolher','511000':'Custo dos produtos vendidos'});
Object.assign(MD.bwart,{'601':'SM p/remessa (venda)','602':'Estorno SM p/remessa','631':'Consignação de cliente: remessa','632':'Estorno remessa consignação','633':'Consignação de cliente: retirada','634':'Estorno retirada consignação','651':'Devolução de cliente p/estoque bloqueado','652':'Estorno devolução de cliente'});
Object.assign(MVSIGN,{'601':-1,'602':1,'631':-1,'632':1,'633':0,'634':0,'651':0,'652':0});

/* tipos de documento (VOV8), categorias de item, tipos de remessa e de fatura (VOFA) */
MD.auart={
 OR:{t:'Ordem normal',vbtyp:'C',vbt:'Ordem',lf:'LF',fk:'F2',inc:'11',cred:1,faksk:'',pi:{NORM:'TAN',BANS:'TAS'}},
 AG:{t:'Cotação',vbtyp:'B',vbt:'Cotação',lf:'',fk:'',inc:'12',cred:0,faksk:'',pi:{NORM:'AGN',BANS:'AGN'}},
 RE:{t:'Devolução',vbtyp:'H',vbt:'Devolução',lf:'LR',fk:'RE',inc:'13',cred:0,faksk:'',pi:{NORM:'REN',BANS:'REN'},ref:1},
 G2:{t:'Solicitação de nota de crédito',vbtyp:'K',vbt:'Solicitação de nota de crédito',lf:'',fk:'G2',inc:'14',cred:0,faksk:'08',pi:{NORM:'G2N',BANS:'G2N'},ref:1},
 L2:{t:'Solicitação de nota de débito',vbtyp:'L',vbt:'Solicitação de nota de débito',lf:'',fk:'L2',inc:'14',cred:1,faksk:'09',pi:{NORM:'L2N',BANS:'L2N'},ref:1},
 KB:{t:'Consignação: remessa',vbtyp:'C',vbt:'Ordem',lf:'LF',fk:'',inc:'11',cred:0,faksk:'',pi:{NORM:'KBN',BANS:'KBN'}},
 KE:{t:'Consignação: retirada',vbtyp:'C',vbt:'Ordem',lf:'LF',fk:'F2',inc:'11',cred:1,faksk:'',pi:{NORM:'KEN',BANS:'KEN'}}
};
MD.pstyv={
 TAN:{t:'Item normal',lf:1,fk:'A',prc:1,mv:'601'},AGN:{t:'Item de cotação',lf:0,fk:'',prc:1},TAS:{t:'Venda direta (terceiros)',lf:0,fk:'F',prc:1,pr:1},
 REN:{t:'Item de devolução',lf:1,fk:'A',prc:1,mv:'651'},G2N:{t:'Nota de crédito',lf:0,fk:'C',prc:1},L2N:{t:'Nota de débito',lf:0,fk:'C',prc:1},
 KBN:{t:'Consignação: remessa',lf:1,fk:'',prc:0,mv:'631'},KEN:{t:'Consignação: retirada',lf:1,fk:'A',prc:1,mv:'633'}
};
MD.fkart={F2:{t:'Fatura',vbtyp:'M',st:'S1',nf:'S1',sg:1},S1:{t:'Estorno de fatura',vbtyp:'N',sg:-1},RE:{t:'Nota de crédito p/devolução',vbtyp:'O',st:'S2',nf:'E2',sg:-1},G2:{t:'Nota de crédito',vbtyp:'O',st:'S2',sg:-1},L2:{t:'Nota de débito',vbtyp:'P',st:'S1',sg:1},S2:{t:'Estorno de nota de crédito',vbtyp:'S',sg:1}};
MD.lfart={LF:'Remessa',LR:'Remessa de devolução'};
const SDVB={B:'Cotação',C:'Ordem',H:'Devolução',K:'Solic. nota de crédito',L:'Solic. nota de débito',J:'Remessa',T:'Remessa de devolução',M:'Fatura',N:'Estorno de fatura',O:'Nota de crédito',P:'Nota de débito',S:'Estorno de nota de crédito'};
/* condições: procedimento de cálculo RVABRA (simplificado). Códigos de imposto ilustrativos: cada cliente tem os seus */
const KTAB={PR00:[['A305','Cliente/material',['vkorg','vtweg','kunnr','mat']],['A304','Material',['vkorg','vtweg','mat']]],K004:[['A004','Material',['vkorg','vtweg','mat']]],K007:[['A307','Cliente',['vkorg','vtweg','spart','kunnr']]]};
const KSCH={PR00:{t:'Preço',pct:0,kvsl:'ERL'},K004:{t:'Desconto material',pct:1,kvsl:'ERS'},K007:{t:'Desconto cliente',pct:1,kvsl:'ERS'},KF00:{t:'Frete',pct:0,kvsl:'ERF'}};
const KFLD={vkorg:['Org. vendas',5],vtweg:['Canal',3],spart:['Setor',3],kunnr:['Cliente',9],mat:['Material',12]};

/* ---------- estado inicial de vendas ---------- */
function sdSeed(z){if(z.sd1)return;z.sd1=1;
 z.nr.qt=z.nr.qt||20000105;z.nr.so=z.nr.so||10000130;z.nr.dl=z.nr.dl||80000520;z.nr.bi=z.nr.bi||90000730;z.nr.nfs=z.nr.nfs||12301;
 z.kon=[
  {ks:'PR00',tab:'A304',key:'1000|10|EST-5P',v:389,from:'01.01.2026',to:'31.12.9999',by:'CVENDAS'},
  {ks:'PR00',tab:'A304',key:'1000|10|CAR-150',v:520,from:'01.01.2026',to:'30.11.2026',by:'CVENDAS'},
  {ks:'PR00',tab:'A304',key:'1000|10|BAL-200',v:1290,from:'01.01.2026',to:'31.12.9999',by:'CVENDAS'},
  {ks:'PR00',tab:'A305',key:'1000|10|300100|EST-5P',v:375,from:'01.07.2026',to:'31.12.9999',by:'CVENDAS'},
  {ks:'K004',tab:'A004',key:'1000|10|EST-5P',v:-2,from:'01.12.2026',to:'31.12.2026',by:'CVENDAS'},
  {ks:'K007',tab:'A307',key:'1000|10|00|300130',v:-3,from:'01.01.2026',to:'31.12.2026',by:'CVENDAS'}];
 z.vkoa={'001':{'01|01|ERL':'311000','01|01|ERS':'311800','01|01|ERF':'311700','01|02|ERL':'311200','01|02|ERS':'311800','02|01|ERL':'311100','02|01|ERS':'311800'},'005':{}};
 z.ibsr=['9403.20.00|5101','8716.80.00|5101','8716.80.00|6101','8423.82.00|5102','8423.82.00|6102','9403.20.00|1201','9403.20.00|2201','8716.80.00|1201','8716.80.00|2201'];
 z.vbak={};z.likp={};z.vbrk={};
 /* estoque dos produtos acabados no depósito de expedição */
 const add=(mat,sl,q)=>{const k=`${mat}|1100|${sl}`;z.stock[k]=z.stock[k]||{f:0,q:0,b:0};z.stock[k].f+=q;const vk=`${mat}|1100`;z.val[vk]=z.val[vk]||{q:0,v:0};z.val[vk].q+=q;z.val[vk].v=r2(z.val[vk].v+q*MD.mat[mat].prc)};
 add('EST-5P','0003',180);add('CAR-150','0003',8);
 const O=(no,auart,kunnr,bstkd,dt,its,x)=>{z.vbak[no]={auart,vkorg:'1000',vtweg:'10',spart:'00',kunnr,bstkd,bstdk:dt,erdat:dt,prsdt:dt,vdatu:dt,by:'CVENDAS',lifsk:'',faksk:MD.auart[auart].faksk,cmgst:'',items:its.map((i,k)=>({posnr:(k+1)*10,mat:i[0],qty:i[1],um:MD.mat[i[0]].um,werks:'1100',vstel:'1100',pstyv:MD.auart[auart].pi[MD.mvke[i[0]].mtpos],conf:i[1],abgru:''})),...(x||{})};sdPriceAll(z,z.vbak[no]);return z.vbak[no]};
 /* 1. venda completa (exemplo de fluxo) */
 O('10000110','OR','300100','PC-4471','02.12.2026',[['EST-5P',20]]);sdDlvCreate(z,'10000110','80000500','03.12.2026',1);sdPGI(z,'80000500','03.12.2026');sdBill(z,'80000500','04.12.2026','90000700');
 /* 2. Construtora Gama: fatura de novembro em aberto (consome o limite de crédito) */
 O('10000108','OR','300110','OC-2231','20.11.2026',[['EST-5P',40]]);sdDlvCreate(z,'10000108','80000498','21.11.2026',1);sdPGI(z,'80000498','21.11.2026');sdBill(z,'80000498','21.11.2026','90000698');
 /* 3. preço vencido: remessa saiu, fatura não sai (INC0042010) */
 O('10000112','OR','300130','PO-77812','07.12.2026',[['CAR-150',4]]);sdDlvCreate(z,'10000112','80000502','08.12.2026',1);sdPGI(z,'80000502','08.12.2026');
 /* 4. coligada sem determinação de contas (INC0042012) */
 O('10000114','OR','300120','RJ-0091','09.12.2026',[['EST-5P',10]]);sdDlvCreate(z,'10000114','80000504','10.12.2026',1);sdPGI(z,'80000504','10.12.2026');sdBill(z,'80000504','10.12.2026','90000702');
 /* 5. bloqueio de faturamento esquecido (INC0042014) */
 O('10000115','OR','300100','PC-4502','10.12.2026',[['EST-5P',5]],{faksk:'Z3'});sdDlvCreate(z,'10000115','80000506','11.12.2026',1);sdPGI(z,'80000506','11.12.2026');
 /* 6. bloqueio de crédito (INC0042016) */
 const g=O('10000116','OR','300110','OC-2290','14.12.2026',[['EST-5P',30]]);g.cmgst='B';
 /* 7. incompleta: sem pedido do cliente (INC0042018) */
 O('10000118','OR','300100','','15.12.2026',[['EST-5P',12]]);
 /* 8. venda interestadual sem IBS/CBS na NF-e (INC0042020) */
 O('10000119','OR','300130','PO-77840','15.12.2026',[['EST-5P',15]]);sdDlvCreate(z,'10000119','80000508','16.12.2026',1);sdPGI(z,'80000508','16.12.2026');sdBill(z,'80000508','16.12.2026','90000704');
 /* 9. devolução lançada sem referência à fatura (INC0042022) */
 const r=O('60000010','RE','300100','DEV-0012','17.12.2026',[['EST-5P',2]]);r.noref=1;
 /* 10. cotação aberta para a Indústria Ômega */
 const q=O('20000101','AG','300130','COT-ÔMEGA-12','16.12.2026',[['EST-5P',40],['CAR-150',6]]);q.valid='15.01.2027';
}

/* ---------- preço (técnica de condições) ---------- */
function konFind(z,ks,ctx,dt){for(const [tab,,f] of (KTAB[ks]||[])){const key=f.map(x=>ctx[x]).join('|');const r=(z.kon||[]).filter(k=>k.ks===ks&&k.tab===tab&&k.key===key&&dkey(k.from)<=dkey(dt)&&dkey(dt)<=dkey(k.to)).pop();if(r)return {...r}}return null}
const sdCfop=(h,it)=>{const c=MD.cus[h.kunnr]||{},dn=c.uf==='SP',pv=MD.pstyv[it.pstyv]||{};
 if(h.auart==='RE')return (dn?'1':'2')+'201';if(it.pstyv==='KBN')return (dn?'5':'6')+'917';if(it.pstyv==='KEN')return (dn?'5':'6')+'113';
 if(it.pstyv==='TAS'||(MD.mat[it.mat]||{}).tp==='HAWA')return (dn?'5':'6')+'102';return (dn?'5':'6')+'101'};
function sdPrice(z,h,it){const c=MD.cus[h.kunnr]||{},m=MD.mat[it.mat]||{},q=pn(it.qty)||0,ctx={vkorg:h.vkorg||'1000',vtweg:h.vtweg||'10',spart:h.spart||'00',kunnr:h.kunnr,mat:it.mat};const dt=h.prsdt||h.erdat||today();
 const L=[],pv=MD.pstyv[it.pstyv]||{};const R={L,net:0,ipi:0,icms:0,pis:0,cof:0,cbs:0,ibs:0,tot:0,miss:false,gross:0,disc:0,frt:0,vprs:r2(q*(m.prc||0))};
 if(!pv.prc){L.push(['','VPRS','Custo interno (estatístico)',m.prc||0,'BRL/'+(m.um||''),R.vprs,'']);return R}
 const pr=it.man!=null&&it.man!==''?{v:pn(it.man),tab:'Manual'}:konFind(z,'PR00',ctx,dt);
 if(!pr){R.miss=true;L.push(['10','PR00','Preço',0,'BRL','—','ERL','Registro de condição não encontrado']);}
 else{R.gross=r2(q*pr.v);L.push(['10','PR00','Preço',pr.v,'BRL/'+m.um,R.gross,'ERL',pr.tab==='Manual'?'Manual':'Tabela '+pr.tab+(pr.from?' · válido '+pr.from+' a '+pr.to:'')])}
 let net=R.gross;
 ['K004','K007'].forEach(ks=>{const k=konFind(z,ks,ctx,dt);if(k&&R.gross){const v=r2(R.gross*k.v/100);R.disc=r2(R.disc+v);net=r2(net+v);L.push([ks==='K004'?'20':'30',ks,KSCH[ks].t,k.v,'%',v,'ERS','Tabela '+k.tab])}});
 const fr=pn(it.kf00)||0;if(fr){R.frt=fr;net=r2(net+fr);L.push(['40','KF00','Frete',fr,'BRL',fr,'ERF','Manual'])}
 R.net=net;L.push(['100','','Valor líquido','','',net,'','']);
 const ic=c.uf==='SP'?18:12,ip=MD.ipiNcm[m.ncm]||0,cf=sdCfop(h,it),rule=(z.ibsr||[]).includes(m.ncm+'|'+cf);
 R.icms=r2(net*ic/100);R.pis=r2(net*1.65/100);R.cof=r2(net*7.6/100);R.ipi=r2(net*ip/100);R.cbs=rule?r2(net*0.009):0;R.ibs=rule?r2(net*0.001):0;R.rule=rule;R.cfop=cf;
 L.push(['200','BX13','ICMS (incluso no preço)',ic,'%',R.icms,'','Base: valor líquido']);L.push(['210','BX82','PIS (incluso)',1.65,'%',R.pis,'','']);L.push(['220','BX72','COFINS (incluso)',7.6,'%',R.cof,'','']);
 L.push(['230','BX23','IPI (por fora)',ip,'%',R.ipi,'','NCM '+(m.ncm||'')]);
 L.push(['240','ZCBS','CBS (ano-teste 2026)',rule?0.9:0,'%',R.cbs,'',rule?'Regra NCM/CFOP encontrada':'Sem regra para NCM '+m.ncm+' / CFOP '+cf]);
 L.push(['250','ZIBS','IBS (ano-teste 2026)',rule?0.1:0,'%',R.ibs,'',rule?'':'Sem regra (J1BTAX)']);
 R.tot=r2(net+R.ipi);L.push(['300','','Total (valor líquido + IPI)','','',R.tot,'','']);
 L.push(['900','VPRS','Custo interno (estatístico)',m.prc||0,'BRL/'+m.um,R.vprs,'','Margem: '+nf(r2(net-R.vprs))]);
 return R}
function sdPriceAll(z,d){d.items.forEach(it=>{const p=sdPrice(z,d,it);it.cond=p.L;it.net=p.net;it.ipi=p.ipi;it.tot=p.tot;it.miss=p.miss;it.cfop=p.cfop;it.p=p});d.net=r2(d.items.filter(x=>!x.abgru).reduce((a,x)=>a+(x.net||0),0));d.tot=r2(d.items.filter(x=>!x.abgru).reduce((a,x)=>a+(x.tot||0),0))}

/* ---------- status, fluxo, crédito, disponibilidade ---------- */
const sdIt=(d,p)=>d.items.find(x=>x.posnr===+p);
function sdDlvQ(z,so,posnr){let q=0;Object.values(z.likp||{}).forEach(l=>l.items.forEach(x=>{if(x.vgbel===so&&x.vgpos===posnr&&!l.del)q+=x.qty}));return q}
function sdBillQ(z,ref,pos){let q=0;Object.values(z.vbrk||{}).forEach(b=>{if(b.canc||MD.fkart[b.fkart].vbtyp==='N'||MD.fkart[b.fkart].vbtyp==='S')return;b.items.forEach(x=>{if(x.vgbel===ref&&x.vgpos===pos)q+=x.qty})});return q}
function sdInc(z,d){const L=[];if(!d.kunnr)L.push(['Cabeçalho','Emissor da ordem','VBAK-KUNNR','todos']);
 if(['OR','KB','KE'].includes(d.auart)&&!String(d.bstkd||'').trim())L.push(['Cabeçalho','Nº do pedido do cliente','VBKD-BSTKD','remessa e faturamento']);
 if(d.auart==='RE'&&!d.ref&&!d.noref)L.push(['Cabeçalho','Documento de referência (fatura)','VBAK-VGBEL','faturamento']);
 d.items.forEach(x=>{if(x.abgru)return;if(x.miss)L.push(['Item '+x.posnr,'Preço (condição PR00)','KOMV-KBETR','faturamento'])});return L}
function sdCredExp(z,kunnr,ex){let e=0;Object.entries(z.vbak||{}).forEach(([no,d])=>{if(no===ex||d.kunnr!==kunnr||!MD.auart[d.auart].cred)return;d.items.forEach(x=>{if(x.abgru)return;const ref=MD.pstyv[x.pstyv].lf?null:no;const fq=x.qty?(x.tot||0)/x.qty:0;const open=x.qty-(MD.pstyv[x.pstyv].lf?sdBilledFromOrder(z,no,x.posnr):sdBillQ(z,no,x.posnr));if(open>0)e+=open*fq})});
 Object.values(z.vbrk||{}).forEach(b=>{if(b.kunnr!==kunnr||b.canc||b.clr)return;const sg=MD.fkart[b.fkart].sg;if(MD.fkart[b.fkart].vbtyp==='N'||MD.fkart[b.fkart].vbtyp==='S')return;e+=sg*b.tot});return r2(e)}
function sdBilledFromOrder(z,so,posnr){let q=0;Object.entries(z.likp||{}).forEach(([dn,l])=>l.items.forEach(x=>{if(x.vgbel===so&&x.vgpos===posnr)q+=sdBillQ(z,dn,x.posnr)}));return q}
function sdCred(z,no,d){if(!MD.auart[d.auart].cred)return '';const c=MD.cus[d.kunnr];const lim=((z.ukm||{})[d.kunnr]||{}).lim??c.lim;const e=sdCredExp(z,d.kunnr,no);return e+(d.tot||0)>lim?'B':''}
function sdAtp(z,mat,pl,exSo){let f=0;Object.keys(z.stock).forEach(k=>{if(k.startsWith(mat+'|'+pl+'|'))f+=z.stock[k].f});
 Object.values(z.likp||{}).forEach(l=>{if(l.wbstk!=='C'&&l.lfart==='LF')l.items.forEach(x=>{if(x.mat===mat&&x.werks===pl)f-=x.qty})});
 Object.entries(z.vbak||{}).forEach(([no,d])=>{if(no===exSo||!MD.auart[d.auart].lf||d.auart==='RE')return;d.items.forEach(x=>{if(x.abgru||x.mat!==mat||x.werks!==pl||!MD.pstyv[x.pstyv].lf)return;f-=Math.max(0,(x.conf||0)-sdDlvQ(z,no,x.posnr))})});return Math.max(0,f)}
function sdStat(z,no){const d=z.vbak[no],it=d.items.filter(x=>!x.abgru),A=MD.auart[d.auart];
 const lfr=it.filter(x=>MD.pstyv[x.pstyv].lf),dq=lfr.map(x=>[x.conf??x.qty,sdDlvQ(z,no,x.posnr)]);
 const lf=!lfr.length?'':dq.every(([a,b])=>b>=a&&a>0)?'C':dq.some(([a,b])=>b>0)?'B':'A';
 const fk=!A.fk?'':(()=>{const r=it.map(x=>{const p=MD.pstyv[x.pstyv];if(!p.fk)return null;return p.fk==='A'?[x.qty,sdBilledFromOrder(z,no,x.posnr)]:[x.qty,sdBillQ(z,no,x.posnr)]}).filter(Boolean);if(!r.length)return '';return r.every(([a,b])=>b>=a)?'C':r.some(([a,b])=>b>0)?'B':'A'})();
 return {inc:sdInc(z,d),lf,fk,cr:d.cmgst,rej:it.length===0}}
const sdSt=s=>({A:'Não processado',B:'Processado parcialmente',C:'Processado totalmente','':'Não relevante'})[s]||s;
function sdFlow(z,no){const R=[],seen={};const add=(lv,tp,dn,dt,st,tc)=>{if(seen[dn])return;seen[dn]=1;R.push([lv,tp,dn,dt,st,tc])};
 let root=no;const fb=(n)=>{const d=z.vbak[n];if(d&&d.ref)return d.ref.no;const l=(z.likp||{})[n];if(l)return l.vgbel;const b=(z.vbrk||{})[n];if(b)return b.ref;return null};
 for(let i=0;i<5;i++){const p=fb(root);if(!p||(!z.vbak[p]&&!(z.likp||{})[p]&&!(z.vbrk||{})[p]))break;root=p}
 const walk=(n,lv)=>{const d=z.vbak[n],l=(z.likp||{})[n],b=(z.vbrk||{})[n];
  if(d){const st=sdStat(z,n);add(lv,MD.auart[d.auart].t,n,d.erdat,d.auart==='AG'?(Object.values(z.vbak).some(x=>x.ref&&x.ref.no===n)?'Concluído':'Aberto'):st.lf==='C'||st.fk==='C'?'Concluído':'Aberto',d.auart==='AG'?'VA23':'VA03');
   Object.entries(z.vbak).filter(([k,x])=>x.ref&&x.ref.no===n).forEach(([k])=>walk(k,lv+1));
   Object.entries(z.likp||{}).filter(([k,x])=>x.vgbel===n).forEach(([k])=>walk(k,lv+1));
   Object.entries(z.vbrk||{}).filter(([k,x])=>x.ref===n).forEach(([k])=>walk(k,lv+1));
   (d.items||[]).forEach(x=>{if(x.pr)add(lv+1,'Requisição de compra',x.pr,d.erdat,'','ME53N')})}
  if(l){add(lv,MD.lfart[l.lfart],n,l.erdat,l.wbstk==='C'?'Concluído':'Aberto','VL03N');if(l.md)add(lv+1,`Mov.mercadorias ${l.lfart==='LR'?'651':l.items[0].mv||'601'}`,l.md,l.wadat,'Concluído','MIGO');Object.entries(z.vbrk||{}).filter(([k,x])=>x.ref===n).forEach(([k])=>walk(k,lv+1))}
  if(b){add(lv,MD.fkart[b.fkart].t,n,b.fkdat,b.canc?'Estornado':'Concluído','VF03');if(b.fi)add(lv+1,'Documento contábil',b.fi,b.fkdat,b.clr?'Compensado':'Não compensado','FB03');else if(b.rfbsk==='B')add(lv+1,'Documento contábil',' ',b.fkdat,'Erro: não gerado (VFX3)','');if(b.nf)add(lv+1,'Nota fiscal',b.nf,b.fkdat,(z.nf[b.nf]||{}).canc?'Cancelada':'Autorizada','J1B3N');if(b.canc)walk(b.canc,lv+1);
   Object.entries(z.vbak).filter(([k,x])=>x.ref&&x.ref.no===n).forEach(([k])=>walk(k,lv+1))}};
 walk(root,0);return R}
function sdFlowPop(no){const R=sdFlow(S,no);popup('Fluxo de documentos',`<div class="lt"><p>Documento de partida: <b>${esc(no)}</b>. Clique num documento para abrir.</p></div><div class="gw" style="max-height:380px"><table class="g alv"><thead><tr><th>Documento</th><th>Nº</th><th>Data</th><th>Status</th></tr></thead><tbody>${R.map(r=>`<tr${r[2]===no?' class="sel"':''}><td style="padding-left:${6+r[0]*18}px">${r[0]?'└ ':''}${esc(r[1])}</td><td>${r[5]?`<a href="#" data-flw="${esc(r[5])}" data-no="${esc(r[2])}">${esc(r[2])}</a>`:esc(r[2])}</td><td>${r[3]||''}</td><td>${esc(r[4])}</td></tr>`).join('')}</tbody></table></div><div class="hint" style="margin-top:6px">Tabela VBFA (fluxo de documentos de vendas). No ECC o status fica em VBUK/VBUP; no S/4HANA, nos próprios cabeçalhos e itens.</div>`,[{l:'',ic:'ok',f:closePop}]);
 $('#ovl').querySelectorAll('[data-flw]').forEach(a=>a.onclick=e=>{e.preventDefault();const tc=a.dataset.flw,n=a.dataset.no;closePop();if(tc==='MIGO')go('MIGO',{disp:n});else if(tc==='FB03'){go('FB03',{no:n});TX.FB03.act.go1()}else if(tc==='J1B3N'){go('J1B3N',{no:n});TX.J1B3N.enter()}else go(tc,{no:n})});done('sdflow')}

/* ---------- remessa, saída de mercadorias, fatura, contabilidade, NF-e ---------- */
function sdDlvCreate(z,so,no,dt,quiet){const d=z.vbak[so];const A=MD.auart[d.auart];no=no||String(z.nr.dl++);
 const its=[];d.items.forEach(x=>{if(x.abgru||!MD.pstyv[x.pstyv].lf)return;const open=(x.conf??x.qty)-sdDlvQ(z,so,x.posnr);if(open>0)its.push({posnr:its.length*10+10,vgbel:so,vgpos:x.posnr,mat:x.mat,qty:open,um:x.um,werks:x.werks,lgort:'0003',pikmg:quiet?open:0,mv:MD.pstyv[x.pstyv].mv})});
 if(!its.length)return null;z.likp[no]={lfart:A.lf,vstel:d.items[0].vstel||'1100',kunnr:d.kunnr,vgbel:so,erdat:dt||today(),lfdat:dt||today(),by:quiet?'JEXPED':U,wbstk:'A',items:its};return no}
function sdStk(z,mat,pl,sl,st,q){const k=`${mat}|${pl}|${sl}`;z.stock[k]=z.stock[k]||{f:0,q:0,b:0};z.stock[k][st]=r2((z.stock[k][st]||0)+q);const m=MD.mat[mat],vk=`${mat}|${pl}`;const v=z.val[vk]=z.val[vk]||{q:0,v:0};const p=v.q>0?v.v/v.q:(m.prc||0);v.q=r2(v.q+q);v.v=r2(v.v+q*(m.ctl==='S'?m.prc:p));return r2(Math.abs(q)*(m.ctl==='S'?m.prc:p))}
function sdPGI(z,dn,dt){const l=z.likp[dn];const no=String(z.nr.md++);const items=[];
 l.items.forEach(x=>{const mv=l.lfart==='LR'?'651':(x.mv||'601');let val=0;
  if(mv==='601')val=sdStk(z,x.mat,x.werks,x.lgort,'f',-x.qty);
  else if(mv==='651')val=sdStk(z,x.mat,x.werks,x.lgort,'b',x.qty);
  else if(mv==='631'){sdStk(z,x.mat,x.werks,x.lgort,'f',-x.qty);const k=`${x.mat}|${x.werks}|${l.kunnr}`;z.scw=z.scw||{};z.scw[k]=r2((z.scw[k]||0)+x.qty);val=r2(x.qty*(MD.mat[x.mat].prc||0))}
  else if(mv==='633'){const k=`${x.mat}|${x.werks}|${l.kunnr}`;z.scw=z.scw||{};z.scw[k]=r2((z.scw[k]||0)-x.qty);const v=z.val[`${x.mat}|${x.werks}`];val=r2(x.qty*(MD.mat[x.mat].prc||0));if(v){v.q=r2(v.q-x.qty);v.v=r2(v.v-val)}}
  items.push({mat:x.mat,qty:x.qty,um:x.um,pl:x.werks,sl:x.lgort,mov:mv,val,base:val,kunnr:l.kunnr,vbeln:dn,...(mv==='651'?{st:'b'}:{})})});
 z.md[no]={dt:dt||today(),bldat:dt||today(),lfsnr:dn,by:l.by===U?U:'JEXPED',items};l.md=no;l.wbstk='C';l.wadat=dt||today();return no}
function sdVkoa(z,ktgrd,ktgrm,kvsl){const t=z.vkoa||{};return (t['001']||{})[`${ktgrd}|${ktgrm}|${kvsl}`]||(t['005']||{})[kvsl]||''}
function sdFi(z,b){const c=MD.cus[b.kunnr]||{},sg=MD.fkart[b.fkart].sg,L=[],miss=[];
 const P=(bs,acc,txt,key,amt,x)=>L.push({bschl:bs,hkont:acc,txt:txt||ACCT[acc]||'',key,amt:r2(amt),...(x||{})});
 P(sg>0?'01':'11','112100',`Cliente ${b.kunnr} ${c.n||''}`,'',sg*b.tot,{kunnr:b.kunnr});
 b.items.forEach(x=>{const gm=(MD.mvke[x.mat]||{}).ktgrm||'01';const p=x.p||{};
  [['ERL',p.gross||0],['ERS',p.disc||0],['ERF',p.frt||0]].forEach(([k,v])=>{if(!v)return;const a=sdVkoa(z,c.ktgrd,gm,k);if(!a){miss.push(`${c.ktgrd}/${gm}/${k}`);return}P(sg>0?(v>0?'50':'40'):(v>0?'40':'50'),a,`${KSCH[k==='ERL'?'PR00':k==='ERS'?'K007':'KF00'].t}: ${x.mat}`,k,-sg*v,{mat:x.mat})});
  if(p.ipi)P(sg>0?'50':'40','213200','IPI a recolher','MW2',-sg*p.ipi);
  [['312100','213100',p.icms,'MW1'],['312200','213300',p.pis,'MW3'],['312300','213400',p.cof,'MW4']].forEach(([dA,cA,v,k])=>{if(!v)return;P(sg>0?'40':'50',dA,'',k,sg*v);P(sg>0?'50':'40',cA,'',k,-sg*v)})});
 if(miss.length)return {err:`Erro na determinação de contas: chave ${[...new Set(miss)].join(', ')} (grp.cliente/grp.material/chave)`};
 const s=r2(L.reduce((a,x)=>a+x.amt,0));if(Math.abs(s)>0.004)L[1].amt=r2(L[1].amt-s);return {L}}
function sdPost(z,no){const b=z.vbrk[no];const r=sdFi(z,b);if(r.err){b.rfbsk='B';b.err=r.err;return r.err}
 z.fiX=z.fiX||[];z.fiX.push({belnr:no,blart:MD.fkart[b.fkart].sg>0?'RV':'RV',budat:b.fkdat,xblnr:b.nf?(z.nf[b.nf]||{}).nfenum||'':'',awtyp:'VBRK',awkey:no,usnam:b.by,lines:r.L,sd:1});b.fi=no;b.rfbsk='C';b.err='';return ''}
function sdNF(z,no){const b=z.vbrk[no],F=MD.fkart[b.fkart];if(!F.nf)return '';const c=MD.cus[b.kunnr]||{};const dn=String(z.nr.nf++);const nfe=String(z.nr.nfs++).padStart(9,'0');
 const its=b.items.map(x=>({mat:x.mat,qty:x.qty,um:x.um,amt:x.net,cfop:x.cfop,p:x.p}));const cbs0=its.some(x=>x.p&&!x.p.rule);
 const key='35'+'2612'+'00000000000100'+'55'+'001'+nfe+'1'+String(no).slice(-8)+'3';
 z.nf[dn]={dir:F.nf==='E2'?'2':'1',own:1,nftype:F.nf,nfenum:nfe,series:'1',dt:b.fkdat,kunnr:b.kunnr,lifnr:'',vbrk:no,iv:'',acckey:key,items:its,cbs0,refnf:b.refnf||''};b.nf=dn;return dn}
function sdBill(z,ref,dt,no,man){const d=z.vbak[ref],l=(z.likp||{})[ref];no=no||String(z.nr.bi++);let items=[],kunnr,fkart,so;
 if(l){so=z.vbak[l.vgbel];kunnr=l.kunnr;fkart=MD.auart[so.auart].fk;l.items.forEach(x=>{const oi=sdIt(so,x.vgpos);const open=x.qty-sdBillQ(z,ref,x.posnr);if(open<=0||!MD.pstyv[oi.pstyv].fk)return;const p=sdPrice(z,so,{...oi,qty:open});items.push({posnr:x.posnr,vgbel:ref,vgpos:x.posnr,aubel:l.vgbel,aupos:x.vgpos,mat:x.mat,qty:open,um:x.um,net:p.net,ipi:p.ipi,tot:p.tot,cfop:p.cfop,p})})}
 else{so=d;kunnr=d.kunnr;fkart=MD.auart[d.auart].fk;d.items.forEach(x=>{if(x.abgru)return;const pv=MD.pstyv[x.pstyv];if(pv.fk!=='C'&&pv.fk!=='F')return;const open=x.qty-sdBillQ(z,ref,x.posnr);if(open<=0)return;const p=sdPrice(z,d,{...x,qty:open});items.push({posnr:x.posnr,vgbel:ref,vgpos:x.posnr,aubel:ref,aupos:x.posnr,mat:x.mat,qty:open,um:x.um,net:p.net,ipi:p.ipi,tot:p.tot,cfop:p.cfop,p})})}
 if(!items.length)return null;
 const b=z.vbrk[no]={fkart,kunnr,ref,so:l?l.vgbel:ref,fkdat:dt||today(),by:man?U:'JFATUR',items,net:r2(items.reduce((a,x)=>a+x.net,0)),ipi:r2(items.reduce((a,x)=>a+x.ipi,0)),tot:r2(items.reduce((a,x)=>a+x.tot,0)),rfbsk:'A',refnf:so.ref&&so.ref.nf||''};
 sdNF(z,no);if(z.nf[b.nf])z.fiXnf=1;sdPost(z,no);return no}
function sdCancel(z,no,dt){const b=z.vbrk[no];const F=MD.fkart[b.fkart];const sn=String(z.nr.bi++);
 const c=z.vbrk[sn]={fkart:F.st,kunnr:b.kunnr,ref:no,so:b.so,sfakn:no,fkdat:dt||today(),by:U,items:b.items.map(x=>({...x,vgbel:no})),net:b.net,ipi:b.ipi,tot:b.tot,rfbsk:'A'};
 if(b.fi){const o=(z.fiX||[]).find(x=>x.belnr===b.fi);if(o){z.fiX.push({belnr:sn,blart:'RV',budat:c.fkdat,xblnr:o.xblnr,awtyp:'VBRK',awkey:sn,usnam:U,lines:o.lines.map(x=>({...x,amt:-x.amt,bschl:({'01':'11','11':'01','40':'50','50':'40'})[x.bschl]||x.bschl,txt:'Estorno: '+x.txt})),sd:1});c.fi=sn;c.rfbsk='C';b.clr=sn;c.clr=no}}else c.rfbsk='C';
 if(b.nf&&z.nf[b.nf])z.nf[b.nf].canc=sn;b.canc=sn;b.rfbsk=b.rfbsk==='B'?'C':b.rfbsk;return sn}

/* ---------- helpers de tela ---------- */
const sdCusTxt=k=>{const c=MD.cus[k];return c?`${c.n} / ${c.c} - ${c.uf}`:''};
function sdNewIt(){return {posnr:0,mat:'',qty:'',um:'',pstyv:'',werks:'1100',vstel:'1100',conf:0,abgru:'',man:'',kf00:''}}
function sdIni(o,mode,qt){if(mode!=='c'){const no=o.no||(qt?S.lastQT:S.lastSO)||'';const d=S.vbak[no];
  if(!d||(qt?d.auart!=='AG':d.auart==='AG'))return {scr:0,mode,qt,no:no||'',htab:'ven',itab:'cnd',sel:0,sh:{h:1,i:1,d:1},items:[]};
  const t=JSON.parse(JSON.stringify(d));return {scr:1,mode,qt,no,h:{...t,items:undefined},items:t.items.map(x=>({...x,qty:qf(x.qty,x.um)})),htab:o.htab||'ven',itab:o.itab||'cnd',sel:0,sh:{h:1,i:1,d:1},ro:mode==='d'?1:0}}
 return {scr:0,mode:'c',qt,h:{auart:qt?'AG':(o.auart||'OR'),vkorg:'1000',vtweg:'10',spart:'00',kunnr:'',bstkd:'',bstdk:today(),vdatu:today(),lifsk:'',faksk:'',valid:qt?plusDays(30):''},items:[sdNewIt(),sdNewIt(),sdNewIt()],htab:'ven',itab:'cnd',sel:0,sh:{h:1,i:1,d:1}}}
function sdCheck(strict){const H=T.h,A=MD.auart[H.auart];H.kunnr=String(H.kunnr||'').trim();
 if(!H.kunnr){if(strict)return err('Introduzir emissor da ordem','f-h-kunnr');return true}
 const c=MD.cus[H.kunnr];if(!c)return err(`O cliente ${H.kunnr} não existe`,'f-h-kunnr','Use F4 no campo Emissor da ordem. No S/4HANA o cliente é um parceiro de negócios (BP) com o papel FLCU01 na área de vendas.');
 if(H.vtweg!=='10')return err(`O cliente ${H.kunnr} não está criado para a área de vendas ${H.vkorg}/${H.vtweg}/${H.spart}`,'f-h-kunnr','Faltam os dados de vendas (KNVV) do cliente nesta área de vendas. No S/4HANA: BP, papel FLCU01, área de vendas. No ECC: VD01/XD01.');
 let any=0;for(let i=0;i<T.items.length;i++){const x=T.items[i];if(!x.mat&&!x.qty)continue;any=1;x.mat=String(x.mat).trim().toUpperCase();const m=MD.mat[x.mat];
  if(!m){T.sel=i;return err(`O material ${x.mat||'(vazio)'} não existe`,fid(`items.${i}.mat`))}
  const v=MD.mvke[x.mat];if(!v){T.sel=i;return err(`O material ${x.mat} não está criado na org. de vendas ${H.vkorg} / canal ${H.vtweg}`,fid(`items.${i}.mat`),'Faltam as visões de vendas do material (MVKE: Vendas: org. vendas 1/2). Peça ao cadastro para ampliar o material na MM01.')}
  const q=pn(x.qty);if(!q||q<=0){T.sel=i;return err('Introduzir quantidade da ordem',fid(`items.${i}.qty`))}
  x.qty=qf(q,m.um);x.um=m.um;x.t=m.t;x.pstyv=A.pi[v.mtpos]||'TAN';x.werks=x.werks||v.dwerk;x.vstel=x.werks;if(!x.posnr)x.posnr=(Math.max(0,...T.items.map(y=>y.posnr||0)))+10;
  if(MD.pstyv[x.pstyv].lf&&H.auart!=='RE'&&x.pstyv!=='KEN'){const av=sdAtp(S,x.mat,x.werks,T.no);x.conf=Math.min(q,av);x.atp=av}else x.conf=q;
  if(x.pstyv==='KEN'){const w=(S.scw||{})[`${x.mat}|${x.werks}|${H.kunnr}`]||0;if(q>w){T.sel=i;return err(`Estoque em consignação do cliente ${H.kunnr} para ${x.mat}: só ${nf(w,0)} ${m.um}`,fid(`items.${i}.qty`),'A retirada de consignação (KE) só pode faturar o que está no cliente (estoque especial W, enviado com a KB).')}}}
 if(strict&&!any)return err('Nenhum item preenchido');
 const d={...H,items:T.items.filter(x=>x.mat).map(x=>({...x,qty:pn(x.qty)}))};sdPriceAll(S,d);
 T.items.forEach(x=>{const y=d.items.find(z=>z.posnr===x.posnr);if(y)Object.assign(x,{cond:y.cond,net:y.net,ipi:y.ipi,tot:y.tot,miss:y.miss,cfop:y.cfop,p:y.p})});T.h.net=d.net;T.h.tot=d.tot;
 if(T.items.every(x=>x.mat))T.items.push(sdNewIt());
 const w=T.items.filter(x=>x.mat&&x.atp!=null&&pn(x.qty)>x.conf);if(w.length)return `Item ${w[0].posnr}: disponível só ${nf(w[0].conf,0)} ${w[0].um} de ${w[0].mat}; restante sem confirmação (ATP)`;
 const ms=T.items.filter(x=>x.mat&&x.miss&&!x.abgru);if(ms.length)return `Item ${ms[0].posnr}: preço PR00 não encontrado para ${ms[0].mat} (documento incompleto)`;
 return true}
function sdCondPane(it){if(!it||!it.cond)return '<span class="hint">Informe material e quantidade e tecle Enter.</span>';
 return (T.h&&T.items?`<div style="margin-bottom:4px">${btn('sdanal','chk','Análise','Análise de preço: acessos de cada condição')}</div>`:'')+`<div class="gw" style="max-height:none"><table class="g alv"><thead><tr><th>Nív.</th><th>TpCd.</th><th>Denominação</th><th class="nr">Montante</th><th>Unid.</th><th class="nr">Valor condição</th><th>Chv.cta</th><th>Origem</th></tr></thead><tbody>${it.cond.map(c=>`<tr class="${c[1]?'':'tot'}" style="${c[1]==='PR00'&&c[5]==='—'?'color:#bb0000':''}${/^Z(CBS|IBS)/.test(c[1])?'background:#f4f9ff':''}"><td>${c[0]}</td><td>${c[1]}</td><td>${esc(c[2])}</td><td class="nr">${c[3]===''?'':nf(c[3])}</td><td>${esc(c[4])}</td><td class="nr">${typeof c[5]==='number'?nf(c[5]):esc(c[5])}</td><td>${c[6]||''}</td><td style="font-size:11px;color:#556">${esc(c[7]||'')}</td></tr>`).join('')}</tbody></table></div>`+
 (T.mode!=='d'?`<div class="cols" style="margin-top:6px"><div>${row('Preço manual (PR00)',inp(`items.${T.sel}.man`,{w:10,num:1,h:'KOMV-KBETR'})+' BRL')}${row('Frete (KF00)',inp(`items.${T.sel}.kf00`,{w:10,num:1,h:'KOMV-KWERT'})+' BRL')}</div><div class="hint" style="max-width:420px">Esquema RVABRA (simplificado). Sequência de acesso do PR00: A305 cliente/material, depois A304 material; a primeira que acha vence. Códigos de imposto ilustrativos: confira os do cliente.</div></div>`:'<div class="hint" style="margin-top:6px">Esquema RVABRA (simplificado). No S/4HANA as condições do documento ficam na PRCD_ELEMENTS; no ECC, na KONV.</div>')}
/* análise de preço: cada acesso da sequência, na data de determinação do preço */
GA.sdanal=()=>{const H=T.h,it=T.items&&T.items[T.sel];if(!H||!it||!it.mat)return msg('W','Selecione um item com material');const dt=H.prsdt||today();const ctx={vkorg:H.vkorg||'1000',vtweg:H.vtweg||'10',spart:H.spart||'00',kunnr:H.kunnr,mat:String(it.mat).toUpperCase()};let fin={};
 const L=Object.keys(KTAB).flatMap(ks=>KTAB[ks].map(([tab,nm,f])=>{if(fin[ks])return [ks,tab,nm,f.map(x=>ctx[x]).join(' / '),'Não executado: condição já encontrada'];const key=f.map(x=>ctx[x]).join('|');const all=(S.kon||[]).filter(k=>k.ks===ks&&k.tab===tab&&k.key===key);const ok=all.filter(k=>dkey(k.from)<=dkey(dt)&&dkey(dt)<=dkey(k.to)).pop();if(ok){fin[ks]=1;return [ks,tab,nm,f.map(x=>ctx[x]).join(' / '),`Registro encontrado: ${nf(ok.v)} ${KSCH[ks].pct?'%':'BRL'} (${ok.from} a ${ok.to})`]}
  return [ks,tab,nm,f.map(x=>ctx[x]).join(' / '),all.length?`Registro existe mas não é válido em ${dt} (válido ${all.map(k=>k.from+' a '+k.to).join('; ')})`:'Nenhum registro']}));
 popup('Análise de preço',`<div class="lt"><p>Item ${it.posnr||''} ${esc(ctx.mat)} · data de determinação do preço ${dt}</p></div><div class="gw" style="max-height:none"><table class="g alv"><thead><tr><th>TpCd.</th><th>Tabela</th><th>Acesso</th><th>Chave</th><th>Resultado</th></tr></thead><tbody>${L.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td style="${/^Registro encontrado/.test(r[4])?'color:#107e3e':/^Nenhum|não é válido/.test(r[4])?'color:#bb0000':''}">${esc(r[4])}</td></tr>`).join('')}</tbody></table></div>`);done('sdanal')};
function sdView(){const H=T.h||{},A=MD.auart[H.auart],c=MD.cus[H.kunnr],it=T.items[T.sel]||T.items[0],ip=`items.${T.sel}`;
 if(!T.scr)return gbox('Dados organizacionais',row('Tipo de ordem',T.mode==='c'&&!T.qt?sel('h.auart',Object.entries(MD.auart).filter(([k])=>k!=='AG').map(([k,v])=>[k,k+' '+v.t]),{w:34,h:'VBAK-AUART',ro:false}):T.mode==='c'?out('AG Cotação',20,'VBAK-AUART'):inp('no',{w:12,f4:T.qt?'vbakq':'vbak',req:1,ro:false,h:'VBAK-VBELN'}))+(T.mode==='c'?row('Organização de vendas',inp('h.vkorg',{w:5,h:'VBAK-VKORG'})+`<span class="dsc">${esc(MD.vkorg[H.vkorg]||'')}</span>`)+row('Canal de distribuição',inp('h.vtweg',{w:3,h:'VBAK-VTWEG'})+`<span class="dsc">${esc(MD.vtweg[H.vtweg]||'')}</span>`)+row('Setor de atividade',inp('h.spart',{w:3,h:'VBAK-SPART'})+`<span class="dsc">${esc(MD.spart[H.spart]||'')}</span>`):''))+(T.mode==='c'?`<div class="hint">${T.qt?'Cotação: o cliente recebe uma proposta com validade; depois vira ordem com referência (VA01 > Criar com referência).':'Devolução (RE), notas de crédito/débito (G2/L2) e consignação (KB/KE) se criam com referência: use o botão Criar com referência.'}</div>`:'');
 const st=T.no&&S.vbak[T.no]?sdStat(S,T.no):null;
 let ht='';if(T.htab==='ven')ht=`<div class="cols"><div>${row('Data do pedido',inp('h.bstdk',{w:10,h:'VBKD-BSTDK'}))}${row('Data de remessa desejada',inp('h.vdatu',{w:10,h:'VBAK-VDATU'}))}${T.qt||H.auart==='AG'?row('Válido até',inp('h.valid',{w:10,h:'VBAK-BNDDT'})):''}</div><div>${row('Cond. pagamento',out(c?c.zt:'',5,'VBKD-ZTERM')+`<span class="dsc">${esc(c?c.ztt:'')}</span>`)}${row('Esquema de cálculo',out('RVABRA',8,'VBAK-KALSM'))}${row('Área de vendas',out(`${H.vkorg} / ${H.vtweg} / ${H.spart}`,14))}</div></div>`;
 else if(T.htab==='exp')ht=row('Bloqueio de remessa',sel('h.lifsk',Object.entries(MD.lifsk).map(([k,v])=>[k,v]),{w:34,h:'VBAK-LIFSK'}))+row('Local de expedição',out((T.items[0]||{}).vstel||'1100',5,'VBAP-VSTEL')+`<span class="dsc">${esc(MD.vstel[(T.items[0]||{}).vstel||'1100'])}</span>`);
 else if(T.htab==='fat')ht=row('Bloqueio de faturamento',sel('h.faksk',Object.entries(MD.faksk).map(([k,v])=>[k,v]),{w:34,h:'VBAK-FAKSK'}))+row('Grp.class.contábil cliente',out(c?c.ktgrd+' '+MD.ktgrd[c.ktgrd]:'',26,'KNVV-KTGRD'))+row('Tipo de fatura',out(A.fk||'(não relevante)',16,'TVAK-FKARV'));
 else if(T.htab==='st')ht=st?`<div class="cols"><div>${row('Remessa',out(sdSt(st.lf),24,'VBAK-LFSTK'))}${row('Faturamento',out(sdSt(st.fk),24,'VBAK-FKSTK'))}${row('Crédito',out(st.cr==='B'?'Bloqueado (limite excedido)':st.cr==='D'?'Liberado manualmente':'Verificado: OK',28,'VBAK-CMGST'))}</div><div>${row('Incompletude',out(st.inc.length?'Incompleto ('+st.inc.length+')':'Completo',20,'VBAK-UVALL'))}${row('Criado por',out(H.by||U,12))}${row('Referência',out(H.ref?H.ref.no:'',12,'VBAK-VGBEL'))}</div></div>`:'<span class="hint">Grave para ver o status.</span>';
 let itp='';if(T.itab==='cnd')itp=sdCondPane(it);
 else if(T.itab==='div')itp=it&&it.mat?`<div class="gw" style="max-height:none"><table class="g alv"><thead><tr><th>Data remessa</th><th class="nr">Qtd. ordem</th><th class="nr">Qtd. confirmada</th><th>UM</th><th>Disponível (ATP)</th></tr></thead><tbody><tr><td>${esc(H.vdatu)}</td><td class="nr">${esc(it.qty)}</td><td class="nr">${nf(it.conf||0,0)}</td><td>${esc(it.um)}</td><td>${it.atp!=null?nf(it.atp,0)+' no centro '+it.werks:'-'}</td></tr>${pn(it.qty)>(it.conf||0)?`<tr><td>${plusDays(14)}</td><td class="nr">0</td><td class="nr">${nf(pn(it.qty)-(it.conf||0),0)}</td><td>${esc(it.um)}</td><td>Confirmação após reposição (simulada)</td></tr>`:''}</tbody></table></div><div class="hint" style="margin-top:6px">Divisões (tabela VBEP). A verificação de disponibilidade olha o estoque de utilização livre menos o que já está prometido em ordens e remessas.</div>`:'';
 else if(T.itab==='fis'){const m=MD.mat[it&&it.mat]||{},p=it&&it.p||{};itp=it&&it.mat?`<div class="cols"><div>${row('CFOP',out(it.cfop||'',6,'J_1BNFLIN-CFOP'))}${row('NCM',out(m.ncm||'',11,'MARC-STEUC'))}${row('Origem',out('0 Nacional',12))}</div><div>${row('ICMS',out(nf(p.icms||0),12,'',1))}${row('IPI',out(nf(p.ipi||0),12,'',1))}${row('CBS / IBS (teste)',out(nf(p.cbs||0)+' / '+nf(p.ibs||0),16,'',1))}</div></div><div class="hint" style="margin-top:6px">CFOP 5101/6101 = venda de produção dentro/fora do estado; 5102/6102 = revenda; 1201/2201 = devolução de venda; 5917/6917 = remessa em consignação. ${p.rule===false?'<b style="color:#bb0000">Sem regra de IBS/CBS para este NCM e CFOP (J1BTAX): a NF-e vai sair sem o grupo IBSCBS.</b>':''}</div>`:''}
 else if(T.itab==='rec')itp=row('Motivo de recusa',sel(ip+'.abgru',Object.entries(MD.abgru).map(([k,v])=>[k,v]),{w:34,h:'VBAP-ABGRU'}))+'<div class="hint">Item recusado não vai para remessa nem para fatura e sai do valor da ordem. Não se elimina item que já tem documento seguinte.</div>';
 const cols=[{k:'posnr',l:'Item',w:4,calc:(r,i)=>r.posnr||(i+1)*10},{k:'mat',l:'Material',w:10,f4:'matsd',h:'VBAP-MATNR'},{k:'qty',l:'Qtd.ordem',w:7,num:1,h:'VBAP-KWMENG'},{k:'um',l:'UM',w:3,calc:r=>r.um||''},{k:'t',l:'Denominação',w:22,calc:r=>(MD.mat[r.mat]||{}).t||''},{k:'pstyv',l:'CtgI',w:4,calc:r=>r.pstyv||'',h:'VBAP-PSTYV'},{k:'werks',l:'Centro',w:4,h:'VBAP-WERKS'},{k:'conf',l:'Qtd.conf.',w:6,num:1,calc:r=>r.mat?nf(r.conf||0,0):''},{k:'net',l:'Valor líquido',w:9,num:1,calc:r=>r.mat&&r.net!=null?nf(r.net):''},{k:'abgru',l:'Rec.',w:3,calc:r=>r.abgru||''}];
 const tit=T.mode==='c'?'':`<span style="margin:0 10px 0 4px">${MD.auart[H.auart].t} <b>${esc(T.no)}</b></span>`;
 return gbox('',`<div class="r">${tit}<label style="width:auto;margin-right:4px">Emissor da ordem</label>${inp('h.kunnr',{w:9,f4:'cus',h:'VBAK-KUNNR',req:1,ro:T.mode!=='c'})}<span class="dsc" style="min-width:230px">${esc(sdCusTxt(H.kunnr))}</span><label style="width:auto;margin:0 4px 0 10px">Pedido do cliente</label>${inp('h.bstkd',{w:12,h:'VBKD-BSTKD'})}</div><div class="r"><label style="width:auto;margin-right:4px">Valor líquido</label>${out(nf(H.net||0),12,'VBAK-NETWR',1)}<span style="margin:0 6px">BRL</span><label style="width:auto;margin:0 4px 0 14px">Total c/ IPI</label>${out(nf(H.tot||0),12,'',1)}${st&&st.cr==='B'?'<span style="color:#bb0000;margin-left:12px;font-weight:bold">Bloqueado por crédito</span>':''}${st&&st.inc.length?'<span style="color:#b07000;margin-left:12px">Documento incompleto</span>':''}</div>`)+
  sect('h','Cabeçalho',tabs('htab',[['ven','Vendas'],['exp','Expedição'],['fat','Faturamento'],['st','Status']])+`<div class="tp" style="min-height:60px">${ht}</div>`)+
  sect('i','Todos os itens',grid('items',cols,T.items,{sel:T.sel,mh:150,ro:T.mode==='d'}))+
  sect('d','Item',itemSel(T.items.map(x=>({...x,mat:x.mat})))+tabs('itab',[['cnd','Condições'],['div','Divisões'],['fis','Fiscal'],['rec','Recusa']])+`<div class="tp">${itp}</div>`)}
function sdSave(){const r=sdCheck(true);if(!r)return;const H=T.h,A=MD.auart[H.auart];if(A.ref&&!H.ref&&!H.noref)return err(`O tipo ${H.auart} precisa de referência: volte e use Criar com referência`,null,'Devolução e notas de crédito/débito nascem de uma fatura: a referência copia cliente, itens, preços e a NF de origem (refNFe). Sem ela, a NF-e de devolução fica sem nota referenciada.');
 const items=T.items.filter(x=>x.mat).map(x=>({...x,qty:pn(x.qty),man:x.man===''?'':x.man,kf00:x.kf00===''?'':x.kf00}));
 const isNew=T.mode==='c';const no=isNew?String(H.auart==='AG'?S.nr.qt++:H.auart==='RE'?(S.nr.re=S.nr.re||60000011,S.nr.re++):S.nr.so++):T.no;const old=S.vbak[no];
 const d={...H,items,by:isNew?U:old.by,erdat:isNew?today():old.erdat,prsdt:isNew?today():(old.prsdt||old.erdat)};delete d.net;delete d.tot;sdPriceAll(S,d);
 if(!isNew)d.items.forEach(x=>{const o=old.items.find(y=>y.posnr===x.posnr);if(o&&!x.repr&&o.cond&&!x.man&&!T.repr){/* modificação sem novo cálculo: mantém o preço gravado */const p=sdPrice(S,{...d,prsdt:old.prsdt||old.erdat},x);x.cond=p.L;x.net=p.net;x.ipi=p.ipi;x.tot=p.tot;x.miss=p.miss;x.p=p}});
 if(T.repr){d.prsdt=old?old.prsdt:today();sdPriceAll(S,d)}
 d.net=r2(d.items.filter(x=>!x.abgru).reduce((a,x)=>a+(x.net||0),0));d.tot=r2(d.items.filter(x=>!x.abgru).reduce((a,x)=>a+(x.tot||0),0));
 const cr=old&&old.cmgst==='D'&&d.tot<=old.tot?'D':sdCred(S,no,d);d.cmgst=cr;
 S.vbak[no]=d;let extra='';
 d.items.forEach(x=>{if(MD.pstyv[x.pstyv].pr&&!x.pr){const v=MD.mvke[x.mat].lifnr,m=MD.mat[x.mat];const pr=String(S.nr.pr++);S.pr[pr]={bsart:'NB',dt:today(),by:U,items:[{mat:x.mat,t:m.t,qty:x.qty,um:m.um,dt:plusDays(7),gm:m.gm,pl:x.werks,sl:'',grp:m.ekgrp,ekorg:'1000',req:'VENDAS '+no,fix:v,po:'',poi:0,so:no,sop:x.posnr,kunnr:d.kunnr}]};x.pr=pr;extra=` · requisição de compra ${pr} criada (venda direta)`;done('sdtas')}});
 if(H.auart==='AG')S.lastQT=no;else S.lastSO=no;
 const inc=sdInc(S,d);done(isNew?(H.auart==='AG'?'va21':'va01'):'va02');if(isNew)done('va01_'+H.auart);if(T.repr)done('sdrepr');
 if(!isNew&&old.bstkd!==d.bstkd)logChg('ORDEM',no,'VBKD-BSTKD',old.bstkd,d.bstkd);if(!isNew&&old.faksk!==d.faksk){logChg('ORDEM',no,'VBAK-FAKSK',old.faksk,d.faksk);if(!d.faksk)done('sdfaksk')}if(!isNew&&old.lifsk!==d.lifsk)logChg('ORDEM',no,'VBAK-LIFSK',old.lifsk,d.lifsk);
 if(!isNew&&!inc.length&&sdInc(S,old).length)done('sdinc');
 persist();const tp=A.t;T=sdIni({},isNew?'c':T.mode,T.qt);if(!isNew){T=sdIni({no},'m',H.auart==='AG')}clean();render();
 if(cr==='B')return msg('W',`${tp} ${no} gravada · bloqueada por crédito: limite do cliente ${d.kunnr} excedido`,'A verificação de crédito (SAP Credit Management no S/4HANA, FD32 no ECC) somou a exposição do cliente (ordens em aberto, remessas, faturas não pagas) com esta ordem e passou do limite. A ordem não vai para remessa até ser liberada na VKM1 ou o limite ser revisto.');
 if(inc.length)return msg('W',`${tp} ${no} gravada · documento incompleto: ${inc.map(x=>x[1]).join(', ')}`,'Os dados que faltam bloqueiam os passos seguintes (veja a coluna "bloqueia" no log de incompletude, ou a V.02).');
 msg('S',`${tp} ${no} gravada${extra}`)}
function sdIncPop(){const d={...T.h,items:T.items.filter(x=>x.mat)};const L=sdInc(S,d);popup('Log de incompletude',L.length?`<div class="gw" style="max-height:none"><table class="g alv"><thead><tr><th>Onde</th><th>Falta</th><th>Campo</th><th>Bloqueia</th></tr></thead><tbody>${L.map(r=>`<tr><td>${r[0]}</td><td>${esc(r[1])}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div><div class="hint" style="margin-top:6px">Esquema de incompletude ${MD.auart[T.h.auart].inc} (VOV8 > tipo de ordem). Complete os campos e grave.</div>`:'<div class="lt"><p>O documento está completo.</p></div>');done('sdinclog')}
function sdRefPop(){popup('Criar com referência',row('Documento',`<input id="rf-no" style="width:120px" data-f4="${T.h.auart==='OR'?'vbakq':'vbrk'}">`)+`<div class="hint" style="margin-top:6px">${T.h.auart==='OR'?'Para OR: informe a cotação (20000...).':'Para RE, G2 e L2: informe a fatura (90000...). Para KB/KE: a ordem anterior, se houver.'}</div>`,[{l:'Copiar',ic:'ok',f(){const n=$('#rf-no').value.trim();const H=T.h;
  const q=S.vbak[n],b=S.vbrk[n];closePop();
  if(q&&q.auart==='AG'&&H.auart==='OR'){if(q.valid&&dkey(q.valid)<dkey(today()))return msg('E',`A cotação ${n} venceu em ${q.valid}`);Object.assign(H,{kunnr:q.kunnr,bstkd:q.bstkd,ref:{tp:'B',no:n}});T.items=q.items.map(x=>({...sdNewIt(),posnr:x.posnr,mat:x.mat,qty:qf(x.qty,x.um)}));T.scr=1;sdCheck(false);render();done('sdref_ag');return msg('S',`Itens da cotação ${n} copiados`)}
  if(b&&['RE','G2','L2'].includes(H.auart)){if(b.canc)return msg('E',`A fatura ${n} está estornada`);Object.assign(H,{kunnr:b.kunnr,faksk:MD.auart[H.auart].faksk||'',bstkd:(S.vbak[b.so]||{}).bstkd||'',ref:{tp:'M',no:n,nf:b.nf?S.nf[b.nf].nfenum:''}});T.items=b.items.map(x=>({...sdNewIt(),posnr:x.posnr,mat:x.mat,qty:qf(x.qty,x.um),man:nf(r2(x.p&&x.qty?(x.p.gross/x.qty):0))}));T.scr=1;sdCheck(false);render();done('sdref_'+H.auart);return msg('S',`Itens da fatura ${n} copiados (preço da fatura)`)}
  msg('E',`Documento ${n||'(vazio)'} não pode ser referência para o tipo ${H.auart}`)}},{l:'',ic:'canc',f:closePop}])}
function sdTx(mode,qt){return {t:()=>{const k=qt?'cotação':'ordem';if(!T.scr)return `${mode==='c'?'Criar':mode==='m'?'Modificar':'Exibir'} ${k}: tela inicial`;const A=MD.auart[T.h.auart];return mode==='c'?`Criar ${A.t}: síntese`:`${A.t} ${T.no} (${mode==='m'?'Modificar':'Exibir'})`},
 prog:()=>['SAPMV45A',T.scr?'4001':'0101'],menu:[qt?'Cotação':'Ordem do cliente','Processar','Ir para','Ambiente','Sistema','Ajuda'],guard:mode!=='d'?1:0,
 init:o=>sdIni(o,mode,qt),
 tb:()=>!T.scr?(mode==='c'&&!qt?btn('ref','oth','Criar com referência'):''):btn('flx','dov','Fluxo de documentos','Fluxo de documentos (F5)')+btn('inc','chk','','Log de incompletude')+(mode==='m'?btn('repr','exe','Novo cálculo','Novo cálculo de preço (tipo B: tudo de novo)'):'')+(mode==='d'?btn('chg','edt','','Exibir/Modificar'):''),
 view:sdView,
 enter(){if(!T.scr){if(mode==='c'){const H=T.h;if(!MD.vkorg[H.vkorg])return err(`Organização de vendas ${H.vkorg} não existe`,'f-h-vkorg');if(!MD.vtweg[H.vtweg])return err(`Canal de distribuição ${H.vtweg} não existe`,'f-h-vtweg');if(!MD.spart[H.spart])return err(`Setor ${H.spart} não existe`,'f-h-spart');if(MD.auart[H.auart].ref)return err(`O tipo ${H.auart} é criado com referência: use o botão Criar com referência`);H.faksk=MD.auart[H.auart].faksk||'';T.scr=1;render();return msg('S','')}
   T.no=String(T.no||'').trim();const d=S.vbak[T.no];if(!d||(qt?d.auart!=='AG':d.auart==='AG'))return err(`${qt?'Cotação':'Documento de vendas'} ${T.no||'(vazio)'} não existe`,'f-no');const o=sdIni({no:T.no},mode,qt);T=o;if(mode==='d')done(qt?'va23':'va03');render();return msg('S','')}
  const r=sdCheck(false);if(r){render();r===true?msg('S',''):msg('W',r)}},
 check(){const r=sdCheck(true);if(r){render();msg(r===true?'S':'W',r===true?'Nenhuma mensagem durante a verificação':r)}},
 save(){if(mode==='d')return msg('W','Modo de exibição: nada a gravar');if(!T.scr)return msg('W','Nada a gravar');sdSave()},
 back(){if(T.scr&&mode!=='c'){T={...sdIni({},mode,qt),no:T.no,scr:0};render();return true}if(T.scr&&mode==='c'){T.scr=0;render();return true}},
 act:{ref(){sdRefPop()},flx(){if(!T.no)return msg('W','Grave o documento antes');sdFlowPop(T.no)},inc(){sdIncPop()},chg(){go(qt?'VA22':'VA02',{no:T.no})},
  repr(){const r=sdCheck(false);if(!r)return;T.repr=1;T.items.forEach(x=>{if(x.mat){x.man=''}});const d={...T.h,prsdt:today(),items:T.items.filter(x=>x.mat).map(x=>({...x,qty:pn(x.qty)}))};sdPriceAll(S,d);T.items.forEach(x=>{const y=d.items.find(z=>z.posnr===x.posnr);if(y)Object.assign(x,{cond:y.cond,net:y.net,ipi:y.ipi,tot:y.tot,miss:y.miss,p:y.p})});T.h.net=d.net;T.h.tot=d.tot;T.h.prsdt=today();dirtyOn();render();msg('S','Novo cálculo de preço executado (tipo B); grave para manter')}}}}
TX.VA01=sdTx('c',0);TX.VA02=sdTx('m',0);TX.VA03=sdTx('d',0);TX.VA21=sdTx('c',1);TX.VA22=sdTx('m',1);TX.VA23=sdTx('d',1);

/* ---------- remessa VL01N / VL02N / VL03N / VL09 ---------- */
function dlvView(){const l=T.l,its=l.items;return gbox('',`<div class="cols"><div>${row('Remessa',out(T.no||'(nova)',12,'LIKP-VBELN'))}${row('Tipo de remessa',out(l.lfart+' '+MD.lfart[l.lfart],22,'LIKP-LFART'))}${row('Recebedor da mercadoria',out(l.kunnr,9,'LIKP-KUNNR')+`<span class="dsc">${esc(sdCusTxt(l.kunnr))}</span>`)}</div><div>${row('Local de expedição',out(l.vstel,5,'LIKP-VSTEL'))}${row('Data de remessa',out(l.lfdat,10,'LIKP-LFDAT'))}${row('Status SM',out(l.wbstk==='C'?'Lançada ('+l.md+')':'Não lançada',22,'LIKP-WBSTK'))}</div></div>`)+
 `<div class="gw" style="max-height:none;margin-top:6px"><table class="g alv"><thead><tr><th>Item</th><th>Material</th><th>Denominação</th><th class="nr">Qtd.remessa</th><th>UM</th><th>Centro</th><th>Depósito</th><th class="nr">Qtd.picking</th><th>Ordem</th><th class="nr">Utiliz.livre</th></tr></thead><tbody>${its.map((x,i)=>`<tr><td>${x.posnr}</td><td>${esc(x.mat)}</td><td>${esc(MD.mat[x.mat].t)}</td><td class="nr">${nf(x.qty,0)}</td><td>${x.um}</td><td>${x.werks}</td><td>${T.ro||l.wbstk==='C'?x.lgort:inp(`l.items.${i}.lgort`,{w:4,f4:'sl',h:'LIPS-LGORT'})}</td><td class="nr">${T.ro||l.wbstk==='C'?nf(x.pikmg,0):inp(`l.items.${i}.pikmg`,{w:6,num:1,h:'LIPS-PIKMG'})}</td><td>${x.vgbel} / ${x.vgpos}</td><td class="nr">${nf(((S.stock[`${x.mat}|${x.werks}|${x.lgort}`]||{}).f)||0,0)}</td></tr>`).join('')}</tbody></table></div><div class="hint" style="margin-top:6px">${l.lfart==='LR'?'Remessa de devolução: a entrada (movimento 651) põe o material no estoque bloqueado, para inspeção.':'Picking = quantidade separada no depósito. A saída de mercadorias (601) baixa o estoque e lança o custo (CPV); depois disso a remessa vai para a fatura (VF01/VF04).'} No S/4HANA as remessas ficam em LIKP/LIPS e o documento de material na MATDOC.</div>`}
function dlvLoad(no,ro){const l=S.likp[no];return {scr:1,no,l:JSON.parse(JSON.stringify(l)),ro}}
function dlvPGI(){const l=T.l;if(l.wbstk==='C')return msg('W',`A saída de mercadorias da remessa ${T.no} já foi lançada (${l.md})`);
 for(let i=0;i<l.items.length;i++){const x=l.items[i];x.pikmg=pn(x.pikmg)||0;x.lgort=String(x.lgort||'').trim();if(!MD.sl[x.lgort])return err(`Depósito ${x.lgort||'(vazio)'} não existe`,fid(`l.items.${i}.lgort`));
  if(x.pikmg!==x.qty)return err(`Item ${x.posnr}: quantidade de picking (${nf(x.pikmg,0)}) diferente da quantidade de remessa (${nf(x.qty,0)})`,fid(`l.items.${i}.pikmg`),'Antes da saída de mercadorias o picking tem de estar completo: informe a quantidade separada igual à da remessa (ou reduza a quantidade da remessa).');
  if(l.lfart==='LF'&&x.mv!=='633'){const f=((S.stock[`${x.mat}|${x.werks}|${x.lgort}`]||{}).f)||0;if(f<x.qty)return err(`Déficit de estoque de utilização livre ${x.mat} ${x.werks} ${x.lgort} ${nf(x.qty-f,0)} ${x.um}`,fid(`l.items.${i}.lgort`),'Mensagem M7 021. O estoque não está neste depósito (veja a MMBE). Mude o depósito da remessa para onde o estoque está ou faça a transferência (311) antes.')}}
 if(T.isNew){S.likp[T.no]=JSON.parse(JSON.stringify(l))}else Object.assign(S.likp[T.no],{items:JSON.parse(JSON.stringify(l.items))});
 const md=sdPGI(S,T.no,today());done(l.lfart==='LR'?'sd651':'sdpgi');persist();T=dlvLoad(T.no,1);T.isNew=0;clean();render();msg('S',`Remessa ${T.no} gravada · ${l.lfart==='LR'?'entrada de devolução':'saída de mercadorias'} lançada (documento ${md})`)}
TX.VL01N={t:()=>T.scr?`Criar ${MD.lfart[T.l.lfart]||'remessa'}: síntese`:'Criar remessa de saída com referência a ordem',prog:()=>['SAPMV50A',T.scr?'1000':'4001'],menu:['Remessa de saída','Processar','Ir para','Extras','Ambiente','Sistema','Ajuda'],guard:1,
 init:o=>({scr:0,vstel:'1100',dt:plusDays(7),so:o.so||S.lastSO||''}),
 tb:()=>T.scr?btn('pgi','exe','Registrar saída de mercadorias','Gravar e lançar a saída (ou entrada de devolução)'):'',
 view(){if(!T.scr)return gbox('',row('Local de expedição',inp('vstel',{w:5,req:1,h:'LIKP-VSTEL'})+`<span class="dsc">${esc(MD.vstel[T.vstel]||'')}</span>`)+row('Data de seleção',inp('dt',{w:10,h:'LV50C-DATBI'})))+gbox('Dados da ordem',row('Ordem',inp('so',{w:12,f4:'vbak',req:1,h:'LV50C-VBELN'})))+'<div class="hint">A remessa pega os itens confirmados da ordem até a data de seleção.</div>';return dlvView()},
 enter(){if(T.scr)return render();T.so=String(T.so).trim();const d=S.vbak[T.so];if(!d)return err(`Documento de vendas ${T.so||'(vazio)'} não existe`,'f-so');
  if(!MD.vstel[T.vstel])return err(`Local de expedição ${T.vstel} não existe`,'f-vstel');if(d.items[0]&&d.items[0].vstel!==T.vstel)return err(`A ordem ${T.so} é expedida pelo local ${d.items[0].vstel}, não pelo ${T.vstel}`,'f-vstel');
  const A=MD.auart[d.auart];if(!A.lf)return err(`O documento ${T.so} (${d.auart}) não é relevante para remessa`,'f-so',d.auart==='AG'?'Cotação não vai para remessa: crie a ordem com referência a ela (VA01).':'Notas de crédito e débito são faturadas direto da solicitação (VF01).');
  if(d.cmgst==='B')return err(`Documento ${T.so} bloqueado por crédito: remessa não é possível`,'f-so','O cliente passou do limite de crédito. Quem tem autorização libera na VKM1 (ou revisa o limite no UKM_BP / FD32). Depois tente de novo.');
  if(d.lifsk)return err(`Documento ${T.so} com bloqueio de remessa ${d.lifsk}`,'f-so','Tire o bloqueio de remessa na ordem (VA02 > Cabeçalho > Expedição) se a área comercial autorizar.');
  const inc=sdInc(S,d).filter(x=>/remessa|todos/.test(x[3]));if(inc.length)return err(`Documento ${T.so} incompleto: não relevante para remessa (${inc.map(x=>x[1]).join(', ')})`,'f-so','Abra a ordem na VA02, veja o log de incompletude e complete o que falta. A V.02 lista todas as ordens incompletas.');
  if(d.auart==='RE'&&!d.ref)return err(`Devolução ${T.so} sem fatura de referência`,'f-so');
  const no=String(S.nr.dl);const tmp=JSON.parse(JSON.stringify(S));const n=sdDlvCreate(tmp,T.so,no,today());if(!n)return err(`Não há itens a fornecer na ordem ${T.so} (já fornecidos, recusados ou sem confirmação)`,'f-so');
  S.nr.dl++;T={scr:1,no,l:tmp.likp[no],isNew:1};T.l.by=U;render();msg('S','Verifique o depósito e informe a quantidade de picking')},
 save(){if(!T.scr)return msg('W','Nada a gravar');const l=T.l;l.items.forEach(x=>{x.pikmg=pn(x.pikmg)||0;x.lgort=String(x.lgort||'').trim()});S.likp[T.no]=JSON.parse(JSON.stringify(l));S.lastDL=T.no;done('vl01n');persist();const no=T.no;clean();T=TX.VL01N.init({});render();msg('S',`Remessa ${no} gravada`)},
 act:{pgi(){S.lastDL=T.no;done('vl01n');dlvPGI()}}};
TX.VL02N={t:()=>T.scr?`Modificar remessa ${T.no}: síntese`:'Modificar remessa de saída',prog:()=>['SAPMV50A',T.scr?'1000':'4004'],menu:['Remessa de saída','Processar','Ir para','Extras','Ambiente','Sistema','Ajuda'],guard:1,
 init:o=>o.no&&S.likp[o.no]?dlvLoad(o.no,0):{scr:0,no:o.no||S.lastDL||''},
 tb:()=>T.scr?btn('pgi','exe',T.l.lfart==='LR'?'Registrar entrada':'Registrar saída de mercadorias')+btn('flx','dov','Fluxo de documentos'):'',
 view(){if(!T.scr)return gbox('',row('Remessa',inp('no',{w:12,f4:'likp',req:1,h:'LIKP-VBELN'})));return dlvView()},
 enter(){if(T.scr)return render();T.no=String(T.no).trim();if(!S.likp[T.no])return err(`Remessa ${T.no||'(vazio)'} não existe`,'f-no');T=dlvLoad(T.no,0);render();msg('S','')},
 save(){if(!T.scr)return;if(T.l.wbstk==='C')return msg('W','Saída já lançada: a remessa não pode mais ser modificada (estorne na VL09)');T.l.items.forEach(x=>{x.pikmg=pn(x.pikmg)||0;x.lgort=String(x.lgort||'').trim()});S.likp[T.no].items=JSON.parse(JSON.stringify(T.l.items));done('vl02n');persist();clean();render();msg('S',`Remessa ${T.no} gravada`)},
 back(){if(T.scr){T={scr:0,no:T.no};render();return true}},
 act:{pgi(){done('vl02n');dlvPGI()},flx(){sdFlowPop(T.no)}}};
TX.VL03N={t:()=>T.scr?`Exibir remessa ${T.no}: síntese`:'Exibir remessa de saída',prog:()=>['SAPMV50A',T.scr?'1000':'4004'],menu:['Remessa de saída','Processar','Ir para','Extras','Ambiente','Sistema','Ajuda'],
 init:o=>o.no&&S.likp[o.no]?dlvLoad(o.no,1):{scr:0,no:o.no||S.lastDL||''},
 tb:()=>T.scr?btn('flx','dov','Fluxo de documentos'):'',view(){if(!T.scr)return gbox('',row('Remessa',inp('no',{w:12,f4:'likp',req:1,h:'LIKP-VBELN'})));return dlvView()},
 enter(){if(T.scr)return;T.no=String(T.no).trim();if(!S.likp[T.no])return err(`Remessa ${T.no||'(vazio)'} não existe`,'f-no');T=dlvLoad(T.no,1);done('vl03n');render();msg('S','')},
 back(){if(T.scr){T={scr:0,no:T.no};render();return true}},act:{flx(){sdFlowPop(T.no)}}};
TX.VL09={t:()=>'Estornar movimentos de mercadorias da remessa',prog:['RVV50L09','1000'],menu:['Programa','Processar','Sistema','Ajuda'],guard:1,
 init:o=>({no:o.no||''}),tb:()=>btn('rev','exe','Estornar'),
 view(){const L=Object.entries(S.likp).filter(([k,l])=>l.wbstk==='C'&&!l.rev);return gbox('',row('Remessa',inp('no',{w:12,f4:'likp',h:'LIKP-VBELN'})))+`<div class="gw"><table class="g alv"><thead><tr><th>Remessa</th><th>Recebedor</th><th>Doc.material</th><th>Data SM</th><th>Faturada?</th></tr></thead><tbody>${L.map(([k,l])=>`<tr><td>${k}</td><td>${l.kunnr}</td><td>${l.md}</td><td>${l.wadat}</td><td>${Object.values(S.vbrk).some(b=>b.ref===k&&!b.canc)?'Sim':'Não'}</td></tr>`).join('')}</tbody></table></div>`},
 enter(){render()},
 act:{rev(){const no=String(T.no).trim(),l=S.likp[no];if(!l)return err(`Remessa ${no||'(vazio)'} não existe`,'f-no');if(l.wbstk!=='C')return err(`A remessa ${no} não tem saída lançada`,'f-no');
  if(Object.values(S.vbrk).some(b=>b.ref===no&&!b.canc&&MD.fkart[b.fkart].sg))return err(`A remessa ${no} já foi faturada: estorne a fatura antes (VF11)`,'f-no','A ordem é sempre a inversa: primeiro estorna a fatura (VF11), depois a saída de mercadorias (VL09). Só então a remessa pode ser modificada ou eliminada.');
  const md=S.md[l.md];const n=String(S.nr.md++);S.md[n]={dt:today(),bldat:today(),lfsnr:no,by:U,items:md.items.map(x=>{const rv={'601':'602','651':'652','631':'632','633':'634'}[x.mov];if(rv==='602')sdStk(S,x.mat,x.pl,x.sl,'f',x.qty);else if(rv==='652')sdStk(S,x.mat,x.pl,x.sl,'b',-x.qty);return {...x,mov:rv}})};
  l.wbstk='A';l.md='';l.items.forEach(x=>x.pikmg=0);done('vl09');persist();render();msg('S',`Saída de mercadorias da remessa ${no} estornada (documento ${n})`)}}};
/* fiMDlines: custo da venda (601) e devolução (651) */
{const _f=fiMDlines;fiMDlines=function(d){const sd=d.items.filter(x=>['601','602','651','652','633','634'].includes(x.mov));if(!sd.length)return _f(d);const L=[];
 sd.forEach(x=>{const v=r2(x.val||0),P=(k,a,key,amt)=>L.push({bschl:k,hkont:a,txt:ACCT[a]||'',key,amt:r2(amt),mat:x.mat});const bsx=MD.mat[x.mat].cl==='7920'?'113600':'113100';
  if(x.mov==='601'||x.mov==='633'){P('81','511000','GBB-VAX',v);P('99',bsx,'BSX',-v)}else if(x.mov==='602'||x.mov==='634'){P('91','511000','GBB-VAX',-v);P('89',bsx,'BSX',v)}else if(x.mov==='651'){P('89',bsx,'BSX',v);P('91','511000','GBB-VAX',-v)}else{P('99',bsx,'BSX',-v);P('81','511000','GBB-VAX',v)}});return L}}
{const _fd=fiDocs;fiDocs=function(){const R=_fd();R.forEach(d=>{if(d.awtyp==='MKPF'){const m=S.md[d.awkey];if(m&&m.items.some(x=>/^6[035]/.test(x.mov)))d.blart='WL'}});return R}}
{const _o=TX.FB03.act.orig;TX.FB03.act.orig=function(){const d=fiFind(T.no);if(d&&d.awtyp==='VBRK')return go('VF03',{no:d.awkey});return _o.apply(this,arguments)}}

/* ---------- faturamento VF01 / VF03 / VF04 / VF11 / VFX3 ---------- */
function billChk(ref){const l=S.likp[ref],d=S.vbak[ref];
 if(l){if(l.wbstk!=='C')return [`Remessa ${ref}: saída de mercadorias não lançada`,'Fatura com base em remessa só depois da saída de mercadorias (VL02N > Registrar saída).'];
  const so=S.vbak[l.vgbel];if(!MD.auart[so.auart].fk)return [`Remessa ${ref} não é relevante para faturamento`,'A remessa de consignação (KB) só move o estoque para o cliente; quem fatura é a retirada (KE).'];
  if(so.faksk)return [`Documento ${l.vgbel} com bloqueio de faturamento ${so.faksk}`,'O bloqueio está no cabeçalho da ordem (VA02 > Faturamento). Quem pediu o bloqueio libera; depois a remessa aparece na VF04.'];
  const inc=sdInc(S,so).filter(x=>/faturamento|todos/.test(x[3]));if(inc.length)return [`Documento ${l.vgbel} incompleto para faturamento: ${inc.map(x=>x[1]).join(', ')}`,'A ordem tem dado faltando que bloqueia a fatura. Se for preço: crie ou corrija o registro de condição (VK11) e faça Novo cálculo na VA02 (ou um novo preço manual). Veja o log de incompletude.'];
  if(so.auart==='RE'&&!(so.ref&&so.ref.nf))return [`Devolução ${l.vgbel} sem nota fiscal referenciada (refNFe)`,'A NF-e de entrada de devolução precisa da chave da nota de saída original. Crie a devolução com referência à fatura (VA01 > RE > Criar com referência).'];
  if(!l.items.some(x=>x.qty-sdBillQ(S,ref,x.posnr)>0))return [`A remessa ${ref} já foi faturada`,'Veja o fluxo de documentos (VL03N > Fluxo).'];return null}
 if(d){const A=MD.auart[d.auart];if(A.lf&&!d.items.some(x=>MD.pstyv[x.pstyv].fk==='F'))return [`O documento ${ref} é faturado com base na remessa`,'Informe a remessa (80000...) ou use a VF04.'];if(!A.fk)return [`O documento ${ref} não é relevante para faturamento`,''];
  if(d.faksk)return [`Documento ${ref} com bloqueio de faturamento ${d.faksk}`,'Solicitações de nota de crédito (G2) e débito (L2) nascem bloqueadas (08/09) para alguém aprovar. Tire o bloqueio na VA02 depois da aprovação.'];
  if(d.cmgst==='B')return [`Documento ${ref} bloqueado por crédito`,'Libere na VKM1.'];
  const inc=sdInc(S,d).filter(x=>/faturamento|todos/.test(x[3]));if(inc.length)return [`Documento ${ref} incompleto: ${inc.map(x=>x[1]).join(', ')}`,''];
  if(d.items.some(x=>x.pstyv==='TAS'&&!(S.pr[x.pr]||{items:[{}]}).items[0].po))return [`Venda direta ${ref}: o pedido ao fornecedor ainda não existe`,'No item TAS a ordem gera uma requisição de compra. Compras converte em pedido (ME21N / ME59N); no padrão a fatura ao cliente segue a quantidade da fatura do fornecedor (relevância F).'];
  if(!d.items.some(x=>!x.abgru&&x.qty-sdBillQ(S,ref,x.posnr)>0))return [`O documento ${ref} já foi faturado`,''];return null}
 return [`Documento ${ref||'(vazio)'} não existe`,'']}
function billDo(ref){const e=billChk(ref);if(e)return e;const no=sdBill(S,ref,today(),null,1);if(!no)return ['Nada a faturar',''];S.lastBI=no;done('vf01');const b=S.vbrk[no];if(b.fkart==='RE')done('sdre');if(b.fkart==='G2')done('sdg2');if(b.nf&&S.nf[b.nf].cbs0===false&&MD.cus[b.kunnr].uf!=='SP')done('sdibsok');persist();return no}
function billView(no){const b=S.vbrk[no],F=MD.fkart[b.fkart],c=MD.cus[b.kunnr];const it=b.items[T.sel||0]||b.items[0];
 return gbox('',`<div class="cols"><div>${row('Documento',out(no,12,'VBRK-VBELN'))}${row('Tipo de fatura',out(b.fkart+' '+F.t,26,'VBRK-FKART'))}${row('Pagador',out(b.kunnr,9,'VBRK-KUNRG')+`<span class="dsc">${esc(sdCusTxt(b.kunnr))}</span>`)}</div><div>${row('Data de faturamento',out(b.fkdat,10,'VBRK-FKDAT'))}${row('Valor líquido',out(nf(b.net),12,'VBRK-NETWR',1)+' BRL')}${row('Status contábil',out(b.canc?'Estornado ('+b.canc+')':b.rfbsk==='C'?'Contabilizado ('+(b.fi||'')+')':b.rfbsk==='B'?'Erro: não passou para a contabilidade':'Não contabilizado',36,'VBRK-RFBSK'))}${row('Nota fiscal',out(b.nf?b.nf+' / NF-e '+S.nf[b.nf].nfenum:'(sem NF)',22))}</div></div>${b.err?`<div style="color:#bb0000;margin-top:4px">${esc(b.err)}</div>`:''}`)+
 `<div class="gw" style="max-height:none;margin-top:6px"><table class="g alv"><thead><tr><th>Item</th><th>Material</th><th class="nr">Qtd.faturada</th><th>UM</th><th class="nr">Valor líquido</th><th class="nr">IPI</th><th>CFOP</th><th>Ref.</th></tr></thead><tbody>${b.items.map((x,i)=>`<tr class="${i===(T.sel||0)?'sel':''}" data-act="bsel" data-i="${i}" style="cursor:pointer"><td>${x.posnr}</td><td>${esc(x.mat)}</td><td class="nr">${nf(x.qty,0)}</td><td>${x.um}</td><td class="nr">${nf(x.net)}</td><td class="nr">${nf(x.ipi)}</td><td>${x.cfop||''}</td><td>${x.vgbel} / ${x.vgpos}</td></tr>`).join('')}</tbody></table></div>`+
 (it&&it.p&&it.p.L?`<h4 style="margin:10px 0 4px">Condições do item ${it.posnr}</h4>`+(()=>{const s=T.sel;const tmp={cond:it.p.L};const mode=T.mode;T.mode='d';const h=sdCondPane(tmp);T.mode=mode;return h})():'')}
TX.VF01={t:()=>T.scr?'Criar documento de faturamento: síntese':'Criar documento de faturamento',prog:()=>['SAPMV60A',T.scr?'0104':'0102'],menu:['Documento de faturamento','Processar','Ir para','Ambiente','Sistema','Ajuda'],guard:0,
 init:o=>({scr:0,ref:o.ref||S.lastDL||'',dt:today()}),
 view(){if(T.scr)return billView(T.no);return gbox('',row('Data de faturamento',inp('dt',{w:10,h:'RV60A-FKDAT'})))+gbox('Documentos a processar',row('Documento',inp('ref',{w:12,f4:'bdue',req:1,h:'KOMFK-VBELN'})))+'<div class="hint">Informe a remessa (fatura com base em remessa) ou a ordem/solicitação (fatura com base em ordem: G2, L2, venda direta). Ctrl+S grava.</div>'},
 enter(){if(T.scr)return;T.ref=String(T.ref).trim();const e=billChk(T.ref);if(e)return err(e[0],'f-ref',e[1]);msg('S','Sem erros: grave (Ctrl+S) para criar a fatura')},
 save(){if(T.scr)return msg('W','Documento já gravado');T.ref=String(T.ref).trim();const r=billDo(T.ref);if(Array.isArray(r))return err(r[0],'f-ref',r[1]);const b=S.vbrk[r];T={scr:1,no:r,sel:0};render();
  if(b.rfbsk==='B')return msg('W',`Documento ${r} gravado · não passou para a contabilidade: ${b.err}`,'A fatura foi criada, mas o documento contábil não. Veja na VFX3 e corrija a determinação de contas na VKOA (grupo de class. contábil do cliente, do material e chave de conta). Depois libere na VFX3.');
  msg('S',`Documento ${r} gravado${b.nf?' · NF-e '+S.nf[b.nf].nfenum+' gerada (DocNum '+b.nf+')':''}`)},
 back(){if(T.scr){T=TX.VF01.init({});render();return true}},act:{bsel(el){T.sel=+el.dataset.i;render()}}};
TX.VF03={t:()=>T.scr?`${MD.fkart[S.vbrk[T.no].fkart].t} ${T.no} (Exibir): síntese`:'Exibir documento de faturamento',prog:()=>['SAPMV60A',T.scr?'0104':'0101'],menu:['Documento de faturamento','Processar','Ir para','Ambiente','Sistema','Ajuda'],
 init:o=>o.no&&S.vbrk[o.no]?(done('vf03'),{scr:1,no:o.no,sel:0}):{scr:0,no:o.no||S.lastBI||''},
 tb:()=>T.scr?btn('acc','txi','Contabilidade','Documento contábil (FB03)')+btn('nfx','oth','Nota fiscal','Abrir a NF-e (J1B3N)')+btn('flx','dov','Fluxo de documentos'):'',
 view(){if(!T.scr)return gbox('',row('Documento',inp('no',{w:12,f4:'vbrk',req:1,h:'VBRK-VBELN'})));return billView(T.no)},
 enter(){if(T.scr)return;T.no=String(T.no).trim();if(!S.vbrk[T.no])return err(`Documento de faturamento ${T.no||'(vazio)'} não existe`,'f-no');T={scr:1,no:T.no,sel:0};done('vf03');render();msg('S','')},
 back(){if(T.scr){T={scr:0,no:T.no};render();return true}},
 act:{bsel(el){T.sel=+el.dataset.i;render()},flx(){sdFlowPop(T.no)},acc(){const b=S.vbrk[T.no];if(!b.fi)return msg('E',b.rfbsk==='B'?'Documento de faturamento não foi transferido para a contabilidade (veja a VFX3)':'Nenhum documento contábil');go('FB03',{no:b.fi});TX.FB03.act.go1()},
  nfx(){const b=S.vbrk[T.no];if(!b.nf)return msg('W','Este tipo de fatura não gera nota fiscal');go('J1B3N',{no:b.nf});TX.J1B3N.enter()}}};
function bdue(blk){const R=[];Object.entries(S.likp).forEach(([k,l])=>{if(l.wbstk!=='C')return;const so=S.vbak[l.vgbel];if(!so||!MD.auart[so.auart].fk)return;const open=l.items.reduce((a,x)=>a+Math.max(0,x.qty-sdBillQ(S,k,x.posnr)),0);if(open<=0)return;if(so.faksk&&!blk)return;R.push([k,'Remessa',l.kunnr,MD.cus[l.kunnr].n,l.wadat,MD.auart[so.auart].fk,so.faksk||''])});
 Object.entries(S.vbak).forEach(([k,d])=>{const A=MD.auart[d.auart];if(!A.fk)return;if(!d.items.some(x=>!x.abgru&&['C','F'].includes(MD.pstyv[x.pstyv].fk)&&x.qty-sdBillQ(S,k,x.posnr)>0))return;if((d.faksk||d.cmgst==='B')&&!blk)return;R.push([k,'Ordem',d.kunnr,MD.cus[d.kunnr].n,d.erdat,A.fk,d.faksk||''])});return R}
TX.VF04={t:()=>T.scr?'Processar índice de faturamento: lista':'Processar índice de faturamento',prog:()=>['SDBILLDL',T.scr?'0120':'1000'],menu:['Índice de faturamento','Processar','Ir para','Sistema','Ajuda'],isRpt:1,
 init:o=>({scr:0,dt:plusDays(7),kunnr:'',blk:false,chk:{}}),
 tb:()=>T.scr?btn('ind','exe','Faturamento individual')+btn('col','exe','Faturamento coletivo'):btn('exec','exe','','Executar (F8)'),
 view(){if(!T.scr)return gbox('Dados de faturamento',row('Data de faturamento até',inp('dt',{w:10,h:'RV60A-FKDAT'}))+row('Org. vendas',out('1000',5))+row('Pagador',inp('kunnr',{w:9,f4:'cus',h:'VBRK-KUNRG'})))+gbox('Documentos a selecionar',row('Relevantes para remessa e ordem',chk('blk',{ro:false})+' Exibir documentos com bloqueio de faturamento'))+'<div class="hint">O índice de faturamento (VKDFS) lista o que está pronto para faturar. Documento com bloqueio de faturamento não aparece, a não ser que você marque a opção.</div>';
  const R=bdue(T.blk).filter(r=>!T.kunnr||r[2]===T.kunnr);T._R=R;return `<div class="gw"><table class="g alv"><thead><tr><th></th><th>Documento</th><th>Categoria</th><th>Pagador</th><th>Nome</th><th>Data</th><th>Tipo fatura</th><th>Bloq.fat.</th></tr></thead><tbody>${R.map(r=>`<tr><td><input type="checkbox" data-act="vfc" data-no="${r[0]}" ${T.chk[r[0]]?'checked':''} ${r[6]?'disabled':''}></td>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="hint" style="margin-top:6px">${R.length} documento${R.length===1?"":"s"}. Marque e use Faturamento individual (abre cada um) ou coletivo (grava todos de uma vez e mostra o log).</div>`},
 enter(){if(!T.scr)TX.VF04.act.exec()},exec(){TX.VF04.act.exec()},back(){if(T.scr){T.scr=0;render();return true}},
 act:{exec(){T.kunnr=String(T.kunnr||'').trim();T.scr=1;T.chk={};done('vf04');render();msg('S','')},vfc(el){T.chk[el.dataset.no]=el.checked},
  ind(){const L=Object.keys(T.chk).filter(k=>T.chk[k]);if(!L.length)return msg('W','Marque um documento');go('VF01',{ref:L[0]});TX.VF01.enter()},
  col(){const L=Object.keys(T.chk).filter(k=>T.chk[k]);if(!L.length)return msg('W','Marque ao menos um documento');const log=L.map(k=>{const r=billDo(k);return Array.isArray(r)?[k,'E',r[0]]:[k,S.vbrk[r].rfbsk==='B'?'W':'S',`Documento ${r} criado`+(S.vbrk[r].rfbsk==='B'?': '+S.vbrk[r].err:'')]});done('vf04col');persist();T.chk={};render();
   popup('Log do faturamento coletivo',`<div class="gw" style="max-height:none"><table class="g alv"><thead><tr><th>Documento</th><th></th><th>Mensagem</th></tr></thead><tbody>${log.map(l=>`<tr><td>${l[0]}</td><td>${IC[l[1]]}</td><td>${esc(l[2])}</td></tr>`).join('')}</tbody></table></div><div class="hint" style="margin-top:6px">No sistema real o log fica na VF04 > Ambiente > Log (V.21).</div>`)}}};
TX.VF11={t:()=>'Estornar documento de faturamento',prog:['SAPMV60A','0103'],menu:['Documento de faturamento','Processar','Ir para','Sistema','Ajuda'],guard:0,
 init:o=>({no:o.no||S.lastBI||'',dt:today()}),
 view(){return gbox('Documentos a processar',row('Documento',inp('no',{w:12,f4:'vbrk',req:1,h:'VBRK-VBELN'}))+row('Data de faturamento',inp('dt',{w:10})))+'<div class="hint">O estorno cria um documento S1 (ou S2 para nota de crédito), estorna o documento contábil e cancela a NF-e. A remessa volta a ficar pendente de faturamento.</div>'},
 enter(){const no=String(T.no).trim(),b=S.vbrk[no];if(!b)return err(`Documento de faturamento ${no||'(vazio)'} não existe`,'f-no');if(b.canc)return err(`O documento ${no} já foi estornado (${b.canc})`,'f-no');if(['N','S'].includes(MD.fkart[b.fkart].vbtyp))return err(`O documento ${no} já é um estorno`,'f-no');msg('S','Grave (Ctrl+S) para estornar')},
 save(){const no=String(T.no).trim(),b=S.vbrk[no];if(!b)return err(`Documento de faturamento ${no||'(vazio)'} não existe`,'f-no');if(b.canc)return err(`O documento ${no} já foi estornado (${b.canc})`,'f-no');if(['N','S'].includes(MD.fkart[b.fkart].vbtyp))return err(`O documento ${no} já é um estorno`,'f-no');
  const sn=sdCancel(S,no,today());S.lastBI=no;done('vf11');persist();render();msg('S',`Documento ${sn} gravado (estorno do ${no})${b.nf?' · NF '+b.nf+' cancelada':''}`)}};
TX.VFX3={t:()=>T.scr?'Liberar documentos de faturamento para a contabilidade: lista':'Liberar documentos de faturamento para a contabilidade',prog:()=>['SDVFX3',T.scr?'0120':'1000'],menu:['Programa','Processar','Ir para','Sistema','Ajuda'],isRpt:1,
 init:()=>({scr:0,sel:''}),
 tb:()=>T.scr?btn('rel','ok','Liberar para contabilidade'):btn('exec','exe','','Executar (F8)'),
 view(){if(!T.scr)return gbox('Seleção',row('Org. vendas',out('1000',5))+row('Status',out('Contabilização bloqueada / com erro',30)))+'<div class="hint">Lista faturas que foram gravadas mas não geraram documento contábil (status VBRK-RFBSK).</div>';
  const L=Object.entries(S.vbrk).filter(([k,b])=>b.rfbsk==='B'&&!b.canc);return `<div class="gw"><table class="g alv"><thead><tr><th></th><th></th><th>Documento</th><th>Tipo</th><th>Pagador</th><th>Data</th><th class="nr">Valor</th><th>Erro</th></tr></thead><tbody>${L.map(([k,b])=>`<tr><td><input type="radio" name="vfx" data-act="pick" data-no="${k}" ${T.sel===k?'checked':''}></td><td>${IC.E}</td><td>${k}</td><td>${b.fkart}</td><td>${b.kunnr} ${esc(MD.cus[b.kunnr].n)}</td><td>${b.fkdat}</td><td class="nr">${nf(b.tot)}</td><td>${esc(b.err)}</td></tr>`).join('')}</tbody></table></div><div class="hint" style="margin-top:6px">${L.length?'Corrija a causa (VKOA) e libere. Liberar sem corrigir dá o mesmo erro.':'Nenhum documento bloqueado.'}</div>`},
 enter(){if(!T.scr)TX.VFX3.act.exec()},exec(){TX.VFX3.act.exec()},back(){if(T.scr){T.scr=0;render();return true}},
 act:{exec(){T.scr=1;done('vfx3');render();msg('S','')},pick(el){T.sel=el.dataset.no},
  rel(){if(!T.sel)return msg('W','Selecione um documento');const e=sdPost(S,T.sel);persist();render();if(e)return err(`Documento ${T.sel}: ${e}`,null,'A determinação de contas (VKOA) procura a conta de receita por grupo de class. contábil do cliente (KNVV-KTGRD), do material (MVKE-KTGRM) e chave de conta (ERL receita, ERS descontos). Crie a entrada que falta e libere de novo.');done('vfx3rel');msg('S',`Documento ${T.sel} contabilizado (documento contábil ${S.vbrk[T.sel].fi})`);T.sel=''}}};

/* ---------- condições VK11 / VK12 / VK13 ---------- */
function vkKeyRows(ks,tab){return (S.kon||[]).map((k,i)=>({...k,i})).filter(k=>k.ks===ks&&(!tab||k.tab===tab))}
function vkTx(mode){return {t:()=>T.scr?`${mode==='c'?'Criar':mode==='m'?'Modificar':'Exibir'} condição ${T.ks} (${(KTAB[T.ks].find(x=>x[0]===T.tab)||[])[1]||''}): ${mode==='c'?'tela de entrada rápida':'síntese'}`:`${mode==='c'?'Criar':mode==='m'?'Modificar':'Exibir'} registros de condição`,prog:()=>['SAPMV13A',T.scr?'1304':'0100'],menu:['Registro de condição','Processar','Ir para','Ambiente','Sistema','Ajuda'],guard:mode==='c'?1:0,
 init:o=>({scr:0,ks:o.ks||'PR00',tab:'',f:{vkorg:'1000',vtweg:'10',spart:'00',kunnr:'',mat:o.mat||''},rows:[{k:'',v:'',from:today(),to:'31.12.9999'},{k:'',v:'',from:today(),to:'31.12.9999'}]}),
 view(){if(!T.scr)return gbox('',row('Tipo de condição',inp('ks',{w:5,f4:'kschl',req:1,h:'RV13A-KSCHL'})+`<span class="dsc">${esc((KSCH[String(T.ks).toUpperCase()]||{}).t||'')}</span>`))+(mode!=='c'?gbox('Seleção',row('Material',inp('f.mat',{w:12,f4:'matsd'}))+row('Cliente',inp('f.kunnr',{w:9,f4:'cus'}))):'')+`<div class="hint">${mode==='c'?'Enter: escolha a combinação de chaves (a tabela de condição).':'Mostra também registros vencidos, com a validade.'}</div>`;
  const tb=KTAB[T.ks].find(x=>x[0]===T.tab),F=tb[2],K=KSCH[T.ks];
  if(mode==='c')return gbox(`Tabela ${T.tab}: ${tb[1]}`,F.filter(f=>!['vkorg','vtweg','spart'].includes(f)||true).map(f=>row(KFLD[f][0],f==='mat'||f==='kunnr'?'':inp('f.'+f,{w:KFLD[f][1]}))).join(''))+
   grid('rows',[...(F.includes('kunnr')?[{k:'kunnr',l:'Cliente',w:9,f4:'cus'}]:[]),...(F.includes('mat')?[{k:'mat',l:'Material',w:12,f4:'matsd'}]:[]),{k:'v',l:K.pct?'Montante (%)':'Montante',w:9,num:1,h:'KONP-KBETR'},{k:'u',l:'Unid.',w:5,calc:()=>K.pct?'%':'BRL'},{k:'from',l:'Válido desde',w:9,h:'RV13A-DATAB'},{k:'to',l:'Válido até',w:9,h:'RV13A-DATBI'}],T.rows,{mh:200})+`<div class="hint" style="margin-top:6px">${K.pct?'Desconto: valor negativo (ex.: -3 = 3% de desconto).':'Preço por unidade do material.'} Se houver registro com a mesma chave no mesmo período, o novo vale a partir da data dele.</div>`;
  const L=vkKeyRows(T.ks).filter(k=>(!T.f.mat||k.key.includes(String(T.f.mat).toUpperCase()))&&(!T.f.kunnr||k.key.includes(T.f.kunnr)));
  return `<div class="gw" style="max-height:none"><table class="g alv"><thead><tr><th>Tabela</th><th>Chave</th><th class="nr">Montante</th><th>Unid.</th><th>Válido desde</th><th>Válido até</th><th>Situação</th><th>Criado por</th></tr></thead><tbody>${L.map(k=>{const ok=dkey(k.from)<=dkey(today())&&dkey(today())<=dkey(k.to);return `<tr style="${ok?'':'color:#999'}"><td>${k.tab}</td><td>${esc(k.key)}</td><td class="nr">${mode==='m'?`<input data-kon="${k.i}" data-f="v" value="${nf(k.v)}" style="width:80px;text-align:right">`:nf(k.v)}</td><td>${KSCH[k.ks].pct?'%':'BRL'}</td><td>${k.from}</td><td>${mode==='m'?`<input data-kon="${k.i}" data-f="to" value="${k.to}" style="width:80px">`:k.to}</td><td>${ok?'Válido hoje':dkey(k.to)<dkey(today())?'Vencido':'Futuro'}</td><td>${k.by||''}</td></tr>`}).join('')}</tbody></table></div><div class="hint" style="margin-top:6px">Chave = org. vendas | canal | (cliente) | material. Tabelas A304, A305, A004, A307 (registro em KONH/KONP). Registro vencido não é achado pela determinação de preço.</div>`},
 enter(){if(T.scr)return render();T.ks=String(T.ks).trim().toUpperCase();if(!KTAB[T.ks])return err(`Tipo de condição ${T.ks||'(vazio)'} não previsto (use PR00, K004 ou K007)`,'f-ks');
  if(mode!=='c'){T.tab='*';T.scr=1;T.tab=KTAB[T.ks][0][0];done(mode==='d'?'vk13':'vk12');render();return msg('S','')}
  const opts=KTAB[T.ks];if(opts.length===1){T.tab=opts[0][0];T.scr=1;render();return msg('S','')}
  popup('Combinação de chaves',opts.map((o,i)=>`<div class="r"><label style="width:auto"><input type="radio" name="kc" value="${o[0]}" ${i===0?'checked':''}> ${o[1]} (${o[0]})</label></div>`).join(''),[{l:'',ic:'ok',f(){T.tab=document.querySelector('input[name=kc]:checked').value;closePop();T.scr=1;render();msg('S','')}},{l:'',ic:'canc',f:closePop}])},
 save(){if(!T.scr)return msg('W','Nada a gravar');if(mode==='d')return msg('W','Modo de exibição');
  if(mode==='m'){document.querySelectorAll('[data-kon]').forEach(e=>{const k=S.kon[+e.dataset.kon];const v=e.value.trim();if(e.dataset.f==='v'){const n=pn(v);if(n!=null&&n!==k.v){logChg('CONDICAO',k.ks+' '+k.key,'KONP-KBETR',k.v,n);k.v=n}}else if(okDate(v)&&v!==k.to){logChg('CONDICAO',k.ks+' '+k.key,'RV13A-DATBI',k.to,v);k.to=v}});persist();done('vk12s');render();return msg('S','Registros de condição gravados')}
  const tb=KTAB[T.ks].find(x=>x[0]===T.tab),F=tb[2];let n=0;
  for(let i=0;i<T.rows.length;i++){const r=T.rows[i];const v=pn(r.v);if(v==null&&!r.mat&&!r.kunnr)continue;const ctx={...T.f,kunnr:String(r.kunnr||'').trim(),mat:String(r.mat||'').trim().toUpperCase()};
   if(F.includes('mat')&&!MD.mvke[ctx.mat])return err(`Material ${ctx.mat||'(vazio)'} não existe na org. de vendas ${ctx.vkorg}`,fid(`rows.${i}.mat`));if(F.includes('kunnr')&&!MD.cus[ctx.kunnr])return err(`Cliente ${ctx.kunnr||'(vazio)'} não existe`,fid(`rows.${i}.kunnr`));
   if(v==null)return err('Introduzir montante',fid(`rows.${i}.v`));if(!okDate(r.from)||!okDate(r.to))return err('Validade no formato DD.MM.AAAA',fid(`rows.${i}.from`));if(dkey(r.to)<dkey(r.from))return err('Data final antes da inicial',fid(`rows.${i}.to`));
   const key=F.map(f=>ctx[f]).join('|');(S.kon||[]).forEach(k=>{if(k.ks===T.ks&&k.tab===T.tab&&k.key===key&&dkey(k.from)<dkey(r.from)&&dkey(k.to)>=dkey(r.from)){const d=r.from.split('.').map(Number);const p=new Date(d[2],d[1]-1,d[0]-1);k.to=pad(p.getDate())+'.'+pad(p.getMonth()+1)+'.'+p.getFullYear()}});
   S.kon.push({ks:T.ks,tab:T.tab,key,v,from:r.from,to:r.to,by:U});n++}
  if(!n)return err('Nenhuma linha preenchida');done('vk11');if(T.ks==='PR00')done('vk11pr00');persist();clean();T=TX.VK11.init({});render();msg('S',`${n} registro(s) de condição gravado(s)`)},
 back(){if(T.scr){T.scr=0;render();return true}}}}
TX.VK11=vkTx('c');TX.VK12=vkTx('m');TX.VK13=vkTx('d');

/* ---------- relatórios e listas: VA05, V.02, VKM1 ---------- */
TX.VA05=rpt({st:'Lista de ordens',lt:'Lista de ordens',prog:'SAPMV75A',done:'va05',init:o=>({kunnr:o.kunnr||'',mat:'',inc:false}),
 sel:()=>gbox('Critérios de seleção',row('Emissor da ordem',inp('kunnr',{w:9,f4:'cus',h:'VBAK-KUNNR'}))+row('Material',inp('mat',{w:12,f4:'matsd',h:'VBAP-MATNR'})))+'<div class="hint">Deixe em branco para todas as ordens da área de vendas 1000/10/00.</div>',
 check:()=>{T.kunnr=String(T.kunnr||'').trim();T.mat=String(T.mat||'').trim().toUpperCase();if(T.kunnr&&!MD.cus[T.kunnr])return [`Cliente ${T.kunnr} não existe`,'f-kunnr']},
 data:()=>{const R=[];Object.entries(S.vbak).forEach(([no,d])=>{if(T.kunnr&&d.kunnr!==T.kunnr)return;const st=sdStat(S,no);d.items.forEach(x=>{if(T.mat&&x.mat!==T.mat)return;R.push([no,d.auart,d.erdat,d.kunnr,MD.cus[d.kunnr].n,d.bstkd||'',x.posnr,x.mat,x.qty,x.um,x.net||0,d.cmgst==='B'?'Bloq. crédito':st.inc.length?'Incompleto':x.abgru?'Recusado':sdSt(st.lf||st.fk)])})});
  return [[{l:'Documento',lk:'opso'},{l:'Tp'},{l:'Data'},{l:'Emissor'},{l:'Nome'},{l:'Pedido cliente'},{l:'Item'},{l:'Material'},{l:'Qtd.',n:1,f:v=>nf(v,0)},{l:'UM'},{l:'Valor líquido',n:1,sum:1,f:v=>nf(v)},{l:'Status'}],R]},note:'Clique no documento para abrir na VA03.'});
TX.VA05.act.opso=el=>{const d=S.vbak[el.dataset.no];go(d&&d.auart==='AG'?'VA23':'VA03',{no:el.dataset.no})};
TX['V.02']=rpt({st:'Lista de documentos de vendas incompletos',lt:'Documentos de vendas incompletos',prog:'RVAUFERR',done:'v02',init:()=>({}),
 sel:()=>gbox('Seleção',row('Org. vendas',out('1000',5))+row('Status',out('Incompleto (todos os tipos)',26))),check:()=>{},
 data:()=>{const R=[];Object.entries(S.vbak).forEach(([no,d])=>{sdInc(S,d).forEach(x=>R.push([no,d.auart,d.erdat,d.kunnr,MD.cus[d.kunnr]?MD.cus[d.kunnr].n:'',x[0],x[1],x[3]]))});return [[{l:'Documento',lk:'opso2'},{l:'Tp'},{l:'Data'},{l:'Emissor'},{l:'Nome'},{l:'Onde'},{l:'Falta'},{l:'Bloqueia'}],R]},note:'Clique no documento para abrir na VA02 e completar.'});
TX['V.02'].act.opso2=el=>go('VA02',{no:el.dataset.no});
TX.VKM1={t:()=>'Documentos SD bloqueados (crédito)',prog:['RVKRED01','0120'],menu:['Lista','Processar','Ir para','Sistema','Ajuda'],guard:0,
 init:()=>({sel:''}),tb:()=>btn('rel','ok','Liberar','Liberar o documento selecionado')+btn('cus','oth','Dados de crédito','Abrir o perfil de crédito do cliente'),
 view(){const L=Object.entries(S.vbak).filter(([k,d])=>d.cmgst==='B');return `<div class="gw"><table class="g alv"><thead><tr><th></th><th>Documento</th><th>Tipo</th><th>Cliente</th><th>Nome</th><th class="nr">Valor</th><th class="nr">Exposição</th><th class="nr">Limite</th><th>Data</th></tr></thead><tbody>${L.map(([k,d])=>{const lim=((S.ukm||{})[d.kunnr]||{}).lim??MD.cus[d.kunnr].lim;return `<tr><td><input type="radio" name="vkm" data-act="pick" data-no="${k}" ${T.sel===k?'checked':''}></td><td><a href="#" data-act="open" data-no="${k}">${k}</a></td><td>${d.auart}</td><td>${d.kunnr}</td><td>${esc(MD.cus[d.kunnr].n)}</td><td class="nr">${nf(d.tot)}</td><td class="nr">${nf(sdCredExp(S,d.kunnr,k))}</td><td class="nr">${nf(lim)}</td><td>${d.erdat}</td></tr>`}).join('')}</tbody></table></div><div class="hint" style="margin-top:6px">${L.length?'Liberar é decisão do crédito/financeiro (com autorização). O suporte explica o motivo e mostra os números; não libera por conta própria.':'Nenhum documento bloqueado por crédito.'}</div>`},
 enter(){render()},onShow(){done('vkm1')},
 act:{pick(el){T.sel=el.dataset.no},open(el){go('VA03',{no:el.dataset.no})},cus(){const d=S.vbak[T.sel];if(!d)return msg('W','Selecione um documento');go(ECC()?'FD33':'UKM_BP',{kunnr:d.kunnr})},
  rel(){const d=S.vbak[T.sel];if(!d)return msg('W','Selecione um documento');popup('Liberar documento',`<div class="lt"><p>Liberar a ordem ${T.sel} (${esc(MD.cus[d.kunnr].n)}, ${nf(d.tot)} BRL) apesar do limite?</p></div>`,[{l:'Liberar',ic:'ok',f(){closePop();d.cmgst='D';logChg('ORDEM',T.sel,'VBAK-CMGST','B','D');done('vkm1rel');persist();const n=T.sel;T.sel='';render();msg('S',`Documento ${n} liberado`)}},{l:'',ic:'canc',f:closePop}])}}};
/* perfil de crédito: UKM_BP (S/4HANA, SAP Credit Management) e FD32/FD33 (ECC) */
function credTx(edit,s4){return {t:()=>s4?'Parceiro de negócios: perfil de crédito (UKM_BP)':`${edit?'Modificar':'Exibir'} gestão de crédito: dados de controle`,prog:()=>s4?['SAPLBUS_LOCATOR','3000']:['SAPMF02C','0210'],menu:['Parceiro','Processar','Ir para','Sistema','Ajuda'],guard:edit?1:0,
 init:o=>({scr:o.kunnr?1:0,kunnr:o.kunnr||'300110',lim:''}),
 view(){if(!T.scr)return gbox('',row(s4?'Parceiro de negócios':'Cliente',inp('kunnr',{w:9,f4:'cus',req:1,h:'KNKK-KUNNR'}))+row('Área de controle de crédito',out('1000',5)));
  const c=MD.cus[T.kunnr],lim=((S.ukm||{})[T.kunnr]||{}).lim??c.lim,e=sdCredExp(S,T.kunnr,'');if(T.lim==='')T.lim=nf(lim);
  const open=Object.entries(S.vbak).filter(([k,d])=>d.kunnr===T.kunnr&&MD.auart[d.auart].cred&&d.cmgst!=='B').length,ar=Object.values(S.vbrk).filter(b=>b.kunnr===T.kunnr&&!b.canc&&!b.clr&&MD.fkart[b.fkart].sg>0&&MD.fkart[b.fkart].vbtyp!=='N').reduce((a,b)=>a+b.tot,0);
  return gbox('',row(s4?'Parceiro':'Cliente',out(T.kunnr,9)+`<span class="dsc">${esc(c.n)}</span>`)+row(s4?'Segmento de crédito':'Área de controle',out(s4?'1000 Segmento Alfa':'1000',18))+row('Classe de risco',out(c.kdgrp==='02'?'B Médio':'A Baixo',12)))+
   gbox('Limite e exposição',row('Limite de crédito',edit?inp('lim',{w:12,num:1,h:'KNKK-KLIMK'}):out(nf(lim),12,'KNKK-KLIMK',1))+row('Exposição de crédito',out(nf(e),12,'',1))+row('  Faturas em aberto (contas a receber)',out(nf(ar),12,'',1))+row('  Ordens/remessas não faturadas',out(nf(r2(e-ar)),12,'',1))+row('Utilização',out(nf(lim?100*e/lim:0,1)+' %',8,'',1)))+
   `<div class="hint">${s4?'No S/4HANA o limite fica no BP (papel UKM000, tabela UKMBP_CMS_SGM) e a exposição em UKM_ITEM. No ECC a FD32 grava em KNKK.':'No ECC a gestão de crédito é a FD32/FD33 (tabela KNKK) e a exposição vem de S066/S067. No S/4HANA isso virou o SAP Credit Management (UKM_BP).'} Mudar o limite não libera ordem já bloqueada: libere na VKM1 ou grave a ordem de novo (VA02).</div>`},
 enter(){if(!T.scr){T.kunnr=String(T.kunnr).trim();if(!MD.cus[T.kunnr])return err(`${s4?'Parceiro':'Cliente'} ${T.kunnr||'(vazio)'} não existe`,'f-kunnr');T.scr=1;T.lim='';done(s4?'ukmbp':'fd33');render();msg('S','')}else render()},
 save(){if(!edit)return msg('W','Modo de exibição');const v=pn(T.lim);if(v==null||v<0)return err('Limite inválido','f-lim');S.ukm=S.ukm||{};const old=((S.ukm[T.kunnr]||{}).lim??MD.cus[T.kunnr].lim);S.ukm[T.kunnr]={lim:v};logChg('CREDITO',T.kunnr,'KLIMK',old,v);done('sdlim');persist();clean();render();msg('S',`Limite de crédito do ${T.kunnr} alterado para ${nf(v)}`)},
 back(){if(T.scr){T.scr=0;render();return true}}}}
TX.UKM_BP=credTx(1,1);TX.FD32=credTx(1,0);TX.FD33=credTx(0,0);
S4_ONLY.UKM_BP='No ECC 6.0 não há SAP Credit Management: o limite de crédito fica na FD32 (modificar) e FD33 (exibir), tabela KNKK.';
{const _g=go;go=function(tc,o){const c=String(tc).toUpperCase();if(!ECC()&&(c==='FD32'||c==='FD33')){_g('UKM_BP',o);return msg('I',`No S/4HANA a ${c} foi substituída pelo SAP Credit Management (UKM_BP)`)}
 if(!ECC()&&(c==='XD03'||c==='VD03'||c==='XD02'||c==='VD02')){_g('BP',{no:(o||{}).no||'300100',cus:1});done('s4bpcus');return msg('I',`No S/4HANA a ${c} foi substituída pela BP (parceiro de negócios, papéis FLCU00/FLCU01)`)}return _g.apply(this,arguments)}}

/* ---------- customizing de vendas (leitura) e VKOA ---------- */
TX.VOV8={t:()=>T.k?`Exibir tipo de documento de vendas ${T.k}: detalhe`:'Exibir visão "Tipos de documento de vendas": síntese',prog:()=>['SAPL0VTA',T.k?'0101':'0100'],menu:['Tabela','Processar','Ir para','Sistema','Ajuda'],
 init:()=>({k:''}),view(){if(!T.k)return `<div class="gw"><table class="g alv"><thead><tr><th>TpDV</th><th>Denominação</th><th>Ctg.documento</th></tr></thead><tbody>${Object.entries(MD.auart).map(([k,a])=>`<tr><td><a href="#" data-act="o" data-k="${k}">${k}</a></td><td>${esc(a.t)}</td><td>${a.vbtyp} ${esc(SDVB[a.vbtyp])}</td></tr>`).join('')}</tbody></table></div><div class="hint" style="margin-top:6px">Tabela TVAK. Só leitura no simulador. O nome técnico alemão aparece em alguns clientes: OR = TA, AG = AN.</div>`;
  const a=MD.auart[T.k];return gbox('Tipo de documento de vendas',row('Tipo',out(T.k,4,'TVAK-AUART')+`<span class="dsc">${esc(a.t)}</span>`)+row('Categoria do documento',out(a.vbtyp+' '+SDVB[a.vbtyp],26,'TVAK-VBTYP')))+gbox('Controle',row('Esquema de incompletude',out(a.inc,4,'TVAK-FEHGR'))+row('Verificação de crédito',out(a.cred?'D Gestão de crédito: verificação automática':'(sem verificação)',40,'TVAK-KLIMP'))+row('Bloqueio de faturamento',out(a.faksk||'',4,'TVAK-FAKSK'))+row('Referência obrigatória',out(a.ref?'M Fatura':'',12,'TVAK-VBKLT')))+gbox('Expedição e faturamento',row('Tipo de remessa',out(a.lf||'',4,'TVAK-LFARV')+`<span class="dsc">${esc(MD.lfart[a.lf]||'')}</span>`)+row('Fatura com base em ordem',out(a.fk&&!a.lf?a.fk:'',4,'TVAK-FKARA'))+row('Fatura com base em remessa',out(a.fk&&a.lf?a.fk:'',4,'TVAK-FKARV')))+gbox('Categoria de item (determinação, VOV4)',Object.entries(a.pi).map(([g,p])=>row('Grupo '+g,out(p,5)+`<span class="dsc">${esc(MD.pstyv[p].t)} · ${MD.pstyv[p].lf?'relevante p/remessa':'sem remessa'} · faturamento ${MD.pstyv[p].fk||'não relevante'}</span>`)).join(''))},
 enter(){},back(){if(T.k){T.k='';render();return true}},onShow(){done('vov8')},act:{o(el){T.k=el.dataset.k;render()}}};
TX.VOFA={t:()=>T.k?`Exibir tipo de documento de faturamento ${T.k}: detalhe`:'Exibir visão "Tipos de documento de faturamento": síntese',prog:()=>['SAPL0VTF',T.k?'0101':'0100'],menu:['Tabela','Processar','Ir para','Sistema','Ajuda'],
 init:()=>({k:''}),view(){if(!T.k)return `<div class="gw"><table class="g alv"><thead><tr><th>TpFt</th><th>Denominação</th><th>Ctg.documento</th></tr></thead><tbody>${Object.entries(MD.fkart).map(([k,a])=>`<tr><td><a href="#" data-act="o" data-k="${k}">${k}</a></td><td>${esc(a.t)}</td><td>${a.vbtyp} ${esc(SDVB[a.vbtyp])}</td></tr>`).join('')}</tbody></table></div><div class="hint" style="margin-top:6px">Tabela TVFK. Só leitura.</div>`;
  const a=MD.fkart[T.k];return gbox('Tipo de documento de faturamento',row('Tipo',out(T.k,4,'TVFK-FKART')+`<span class="dsc">${esc(a.t)}</span>`)+row('Categoria do documento',out(a.vbtyp+' '+SDVB[a.vbtyp],26,'TVFK-VBTYP'))+row('Tipo de estorno',out(a.st||'',4,'TVFK-FKARTS'))+row('Determinação de contas',out('KOFI00 (VKOA)',14,'TVFK-KAPPL'))+row('Categoria de NF',out(a.nf?a.nf+(a.nf==='S1'?' NF-e de saída':' NF-e de entrada (devolução)'):'(não gera NF)',30,'J_1BNFTYPE')))},
 enter(){},back(){if(T.k){T.k='';render();return true}},onShow(){done('vofa')},act:{o(el){T.k=el.dataset.k;render()}}};
TX.VKOA={t:()=>T.ed?'Modificar visão "Determinação de contas: receitas": síntese':'Exibir visão "Determinação de contas: receitas": síntese',prog:['SAPL1VKO','0100'],menu:['Tabela','Processar','Ir para','Sistema','Ajuda'],guard:1,
 init:()=>({ed:0,tab:'001'}),
 tb:()=>btn('ed','edt',T.ed?'Exibir':'Modificar')+(T.ed?btn('new','new','Novas entradas'):''),
 view(){const t=S.vkoa||{};const rows=T.tab==='001'?Object.entries(t['001']||{}).map(([k,a])=>{const[g,m,kv]=k.split('|');return ['V','KOFK','1000',g,m,kv,a]}):Object.entries(t['005']||{}).map(([kv,a])=>['V','KOFK','1000','','',kv,a]);
  return tabs('tab',[['001','001 Grp.cliente/Grp.material/Chave'],['005','005 Chave de conta']])+`<div class="tp"><div class="gw" style="max-height:none"><table class="g alv"><thead><tr><th>Apl.</th><th>TpCd.</th><th>PlCt</th>${T.tab==='001'?'<th>GrCC</th><th>GCCMt</th>':''}<th>ChvCt</th><th>Conta do Razão</th><th>Denominação</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td>${T.tab==='001'?`<td>${r[3]} ${esc(MD.ktgrd[r[3]]||'')}</td><td>${r[4]} ${esc(MD.ktgrm[r[4]]||'')}</td>`:''}<td>${r[5]}</td><td>${r[6]}</td><td>${esc(ACCT[r[6]]||'')}</td></tr>`).join('')}</tbody></table></div><div class="hint" style="margin-top:6px">Sequência de acesso KOFI: primeiro 001 (grupo de class. contábil do cliente + do material + chave), depois 005 (só a chave). Chaves: ERL receita, ERS descontos, ERF frete. Tabelas C001 e C005.</div></div>`},
 enter(){},onShow(){done('vkoa')},
 act:{ed(){T.ed=!T.ed;render()},new(){popup('Novas entradas: '+(T.tab==='001'?'Grp.cliente/Grp.material/Chave':'Chave de conta'),(T.tab==='001'?row('Grp.class.contábil cliente',`<select id="va-g">${Object.entries(MD.ktgrd).map(([k,v])=>`<option value="${k}">${k} ${v}</option>`).join('')}</select>`)+row('Grp.class.contábil material',`<select id="va-m">${Object.entries(MD.ktgrm).map(([k,v])=>`<option value="${k}">${k} ${v}</option>`).join('')}</select>`):'')+row('Chave de conta',`<select id="va-k"><option>ERL</option><option>ERS</option><option>ERF</option></select>`)+row('Conta do Razão',`<input id="va-a" style="width:90px" data-f4="acc">`),
  [{l:'',ic:'ok',f(){const a=$('#va-a').value.trim(),kv=$('#va-k').value;if(!ACCT[a]||!/^31/.test(a))return msg('E',`Conta ${a||'(vazia)'} não é conta de receita/dedução (31...)`);S.vkoa=S.vkoa||{'001':{},'005':{}};const key=T.tab==='001'?`${$('#va-g').value}|${$('#va-m').value}|${kv}`:kv;
   const old=S.vkoa[T.tab][key];S.vkoa[T.tab][key]=a;closePop();cfgLog('VKOA',`C${T.tab} ${key}: ${old||'(nova)'} -> ${a}`);logChg('CUSTOMIZING','C'+T.tab,key,old||'',a);done('vkoaed');persist();render();msg('S','Entrada gravada')}},{l:'',ic:'canc',f:closePop}])}},
 save(){msg('S','Dados gravados');clean()}};

/* ---------- cliente: BP (S/4HANA), XD03/VD03 (ECC) e FBL5N ---------- */
function cusView(no,tab){const c=MD.cus[no];if(tab==='gen')return row('Nome',out(c.n,40,'KNA1-NAME1'))+row('Rua',out(c.rua,34))+row('Cidade / UF',out(c.c+' / '+c.uf,26,'KNA1-REGIO'))+row('CNPJ',out(c.cnpj,20,'KNA1-STCD1'))+row('E-mail',out(c.mail||'',24));
 if(tab==='emp')return row('Empresa',out('1000',5))+row('Conta de reconciliação',out('112100',8,'KNB1-AKONT')+'<span class="dsc">Clientes nacionais</span>')+row('Condições de pagamento',out(c.zt,5,'KNB1-ZTERM')+`<span class="dsc">${esc(c.ztt)}</span>`);
 return row('Área de vendas',out('1000 / 10 / 00',14))+row('Grupo de clientes',out(c.kdgrp+' '+MD.kdgrp[c.kdgrp],26,'KNVV-KDGRP'))+row('Esquema do cliente (preço)',out('1 Padrão',10,'KNVV-KALKS'))+row('Local de expedição (centro fornecedor)',out('1100',5,'KNVV-VWERK'))+row('Condições de pagamento',out(c.zt,5,'KNVV-ZTERM'))+row('Grp.class.contábil cliente',out(c.ktgrd+' '+MD.ktgrd[c.ktgrd],26,'KNVV-KTGRD'))+row('Classificação fiscal',out('1 Contribuinte de ICMS',22,'KNVI-TAXKD'))}
{const _v=TX.BP.view,_o=TX.BP.act.open,_i=TX.BP.init;TX.BP.init=function(o){const t=_i(o);if(o&&o.cus)t.no=o.no||'300100';return t};
 TX.BP.view=function(){if(!T.scr||!MD.cus[T.no]){const h=_v.apply(this,arguments);return T.scr?h:h.replace('No S/4HANA fornecedor e cliente','No S/4HANA fornecedor (2001xx) e cliente (3001xx)')}
  if(!['000000','FLCU00','FLCU01'].includes(T.role))T.role='000000';const tab=T.role==='FLCU00'?'emp':T.role==='FLCU01'?'ven':'gen';
  return gbox('',row('Parceiro de negócios',out(T.no,10)+`<span class="dsc">${esc(MD.cus[T.no].n)}</span>`)+row('Exibir no papel BP',sel('role',[['000000','000000 Parceiro de negócios (gen.)'],['FLCU00','FLCU00 Cliente (contab. financeira)'],['FLCU01','FLCU01 Cliente']],{w:40,ro:false})))+`<div class="tp">${cusView(T.no,tab)}</div><div class="hint" style="margin-top:6px">Papel FLCU01 = dados de vendas por área de vendas (KNVV); FLCU00 = dados da empresa (KNB1). Dados gerais em KNA1 (via sincronização CVI).</div>`};
 TX.BP.act.open=function(){T.no=String(T.no).trim();if(MD.cus[T.no]){T.scr=1;T.role='000000';done('bp');done('bpcus');render();return msg('S','')}return _o.apply(this,arguments)}}
{const _f=F4.ven;F4.ven=el=>{const r=_f(el);if(cur==='BP')r[2]=r[2].concat(Object.entries(MD.cus).map(([k,c])=>[k,c.n,c.c,c.uf]));return r}}
function xdTx(vd){return {t:()=>T.scr?`Exibir cliente: ${T.tab==='gen'?'dados gerais':T.tab==='emp'?'dados da empresa':'dados de vendas'}`:'Exibir cliente: tela inicial',prog:()=>['SAPMF02D',T.scr?'0110':'0101'],menu:['Cliente','Processar','Ir para','Extras','Ambiente','Sistema','Ajuda'],
 init:o=>({scr:0,no:o.no||'300100',tab:vd?'ven':'gen'}),
 view(){if(!T.scr)return gbox('',row('Cliente',inp('no',{w:10,f4:'cus',req:1,h:'KNA1-KUNNR'}))+(vd?'':row('Empresa',out('1000',5)))+row('Org. vendas',out('1000',5))+row('Canal de distribuição',out('10',3))+row('Setor de atividade',out('00',3)));
  return gbox('',row('Cliente',out(T.no,10)+`<span class="dsc">${esc(MD.cus[T.no].n)}</span>`))+tabs('tab',vd?[['gen','Dados gerais'],['ven','Dados de vendas']]:[['gen','Dados gerais'],['emp','Dados da empresa'],['ven','Dados de vendas']])+`<div class="tp">${cusView(T.no,T.tab)}</div>`},
 enter(){if(!T.scr){T.no=String(T.no).trim();if(!MD.cus[T.no])return err(`O cliente ${T.no||'(vazio)'} não existe`,'f-no');T.scr=1;done(vd?'vd03':'xd03');render();msg('S','')}},back(){if(T.scr){T.scr=0;render();return true}}}}
TX.XD03=xdTx(0);TX.VD03=xdTx(1);
TX.FBL5N=rpt({st:'Partidas individuais de clientes',lt:'Partidas individuais de clientes',prog:'RFITEMAR',done:'fbl5n',init:o=>({kunnr:o.kunnr||'',bukrs:'1000'}),
 sel:()=>gbox('Seleção de clientes',row('Conta do cliente',inp('kunnr',{w:10,f4:'cus',h:'KNA1-KUNNR'}))+row('Empresa',inp('bukrs',{w:5}))),
 check:()=>{T.kunnr=String(T.kunnr||'').trim();if(T.kunnr&&!MD.cus[T.kunnr])return [`Cliente ${T.kunnr} não existe`,'f-kunnr']},
 data:()=>{const R=[];(S.fiX||[]).filter(x=>x.sd).forEach(x=>{const l=x.lines.find(y=>y.kunnr);if(!l||(T.kunnr&&l.kunnr!==T.kunnr))return;const b=S.vbrk[x.awkey]||{};R.push([x.belnr,x.blart,x.budat,l.kunnr,MD.cus[l.kunnr].n,x.awkey,l.amt,b.clr?'Compensado '+b.clr:'Em aberto'])});
  return [[{l:'Nº documento',lk:'openfi'},{l:'Tp'},{l:'Data lçto'},{l:'Cliente'},{l:'Nome'},{l:'Referência (fatura)'},{l:'Montante',n:1,sum:1,f:v=>nf(v)},{l:'Status'}],R]},note:'Montante positivo = débito do cliente (a receber). Fatura que não passou para a contabilidade (VFX3) não aparece aqui.'});
TX.FBL5N.act.openfi=el=>{go('FB03',{no:el.dataset.no});if(cur==='FB03')TX.FB03.act.go1()};

/* ---------- NF-e de saída: J1BNFE, J1B3N, J1BTAX ---------- */
{const _c=TX.J1BNFE;const sel0=_c.view;TX.J1BNFE=rpt({st:'Monitor NF-e: seleção',lt:'Monitor NF-e',prog:'J_1BNFE_MONITOR',init:()=>({bukrs:'1000',dir:'2'}),done:'j1bnfe',
 sel:()=>gbox('Seleção',row('Empresa',inp('bukrs',{w:5}))+row('Direção',sel('dir',[['2','2 Entrada (NF de fornecedores e devoluções)'],['1','1 Saída (vendas)']],{w:40}))),check:()=>{if(T.dir==='1')done('j1bnfe1')},
 data:()=>[[{l:'DocNum',lk:'opennf'},{l:'NF-e'},{l:'Série'},{l:'Data'},{l:'Parceiro'},{l:'Chave de acesso'},{l:'Status SEFAZ'},{l:'CBS',n:1,f:v=>nf(v)},{l:'IBS',n:1,f:v=>nf(v)},{l:'Observação'}],
  Object.entries(S.nf).filter(([k,n])=>(n.dir||'2')===T.dir).map(([k,n])=>{const t=n.own?{cbs:r2(n.items.reduce((a,x)=>a+((x.p||{}).cbs||0),0)),ibs:r2(n.items.reduce((a,x)=>a+((x.p||{}).ibs||0),0))}:nfTax(n);return [k,n.nfenum,n.series,n.dt,n.kunnr||n.lifnr,n.acckey||'',n.canc?'101 Cancelamento homologado':'100 Autorizado o uso da NF-e',t.cbs,t.ibs,n.cbs0?(n.own?'Sem grupo IBSCBS: falta regra NCM/CFOP (J1BTAX)':'CBS/IBS zerados: ver SLG1'):n.own&&n.nftype==='E2'?'NF própria de entrada (devolução)':'']})],note:'Clique no DocNum para abrir na J1B3N. Saída = notas emitidas pela Alfa nas vendas (VF01).'});
 TX.J1BNFE.act.opennf=el=>{go('J1B3N',{no:el.dataset.no});if(cur==='J1B3N')TX.J1B3N.enter()}}
{const _v=TX.J1B3N.view;TX.J1B3N.view=function(){const n=T.scr&&S.nf[T.no];if(!n||!n.own)return _v.apply(this,arguments);const c=MD.cus[n.kunnr]||{},its=n.items;const it=its[T.sel||0]||its[0],p=it.p||{};
  const sum=k=>r2(its.reduce((a,x)=>a+((x.p||{})[k]||0),0)),prod=r2(its.reduce((a,x)=>a+x.amt,0));let tp='';
  if(T.tab==='it')tp=`<div class="gw" style="max-height:none"><table class="g alv"><thead><tr><th>Item</th><th>Material</th><th>Texto</th><th>NCM</th><th>CFOP</th><th class="nr">Quantidade</th><th>UM</th><th class="nr">Valor</th></tr></thead><tbody>${its.map((x,i)=>{const m=MD.mat[x.mat]||{};return `<tr><td>${(i+1)*10}</td><td>${esc(x.mat)}</td><td>${esc(m.t||'')}</td><td>${m.ncm||''}</td><td>${x.cfop}</td><td class="nr">${nf(x.qty,0)}</td><td>${x.um}</td><td class="nr">${nf(x.amt)}</td></tr>`}).join('')}</tbody></table></div>`;
  else if(T.tab==='imp')tp=itemSel(its)+`<div class="gw" style="max-height:none;margin-top:6px"><table class="g alv"><thead><tr><th>Tipo</th><th>Denominação</th><th class="nr">Base</th><th class="nr">Imposto</th></tr></thead><tbody>${[['ICMS','ICMS (destacado)',p.icms],['IPI','IPI',p.ipi],['PIS','PIS',p.pis],['COFINS','COFINS',p.cof]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td class="nr">${nf(it.amt)}</td><td class="nr">${nf(r[2]||0)}</td></tr>`).join('')}<tr style="background:#f4f9ff"><td>CBS</td><td>CBS (ano-teste)</td><td class="nr">${nf(it.amt)}</td><td class="nr">${nf(p.cbs||0)}</td></tr><tr style="background:#f4f9ff"><td>IBS</td><td>IBS (ano-teste)</td><td class="nr">${nf(it.amt)}</td><td class="nr">${nf(p.ibs||0)}</td></tr></tbody></table></div><div class="cols" style="margin-top:6px"><div>${row('CST IBS/CBS',out(p.rule?'000':'',4))}${row('cClassTrib',out(p.rule?'000001':'',7))}</div><div class="hint" style="max-width:420px;font-style:normal">${p.rule?'':'<b style="color:#bb0000">Sem regra de IBS/CBS para NCM '+esc((MD.mat[it.mat]||{}).ncm)+' e CFOP '+it.cfop+': o XML sai sem o grupo IBSCBS. Crie a regra (J1BTAX > Reforma: saída) e refaça a nota (VF11 + VF01). </b>'}Valores ilustrativos do ano-teste 2026.</div></div>`;
  else if(T.tab==='tot')tp=`<div class="cols"><div>${gbox('Valores',row('Valor dos produtos',out(nf(prod),14,'',1))+row('IPI',out(nf(sum('ipi')),14,'',1))+row('Total da nota',out(nf(r2(prod+sum('ipi'))),14,'',1)))}</div><div>${gbox('Impostos',row('ICMS',out(nf(sum('icms')),12,'',1))+row('PIS',out(nf(sum('pis')),12,'',1))+row('COFINS',out(nf(sum('cof')),12,'',1))+row('CBS (teste)',out(nf(sum('cbs')),12,'',1))+row('IBS (teste)',out(nf(sum('ibs')),12,'',1)))}</div></div>`;
  else tp=row('Chave de acesso',out(n.acckey,48,'J_1BNFDOC-ACCKEY'))+row('Status',out(n.canc?'Cancelada (estorno '+n.canc+')':'100 Autorizado o uso da NF-e',40))+row('NF referenciada',out(n.refnf||'',12))+row('Forma de emissão',out('1 Normal',12));
  return gbox('',`<div class="cols"><div>${row('Nº documento',out(T.no,10,'J_1BNFDOC-DOCNUM'))}${row('Categoria NF',out(n.nftype+(n.nftype==='E2'?' NF-e entrada (devolução)':' NF-e saída'),26,'J_1BNFDOC-NFTYPE'))}${row('Nº NF-e / série',out(n.nfenum+' - '+n.series,16,'J_1BNFDOC-NFENUM'))}</div><div>${row('Data do documento',out(n.dt,10,'J_1BNFDOC-DOCDAT'))}${row('Parceiro',out(n.kunnr,9,'J_1BNFDOC-PARID')+`<span class="dsc">${esc(c.n||'')}</span>`)}${row('Doc. de referência',out(n.vbrk,11)+'<span class="dsc">fatura (VF03)</span>')}</div></div>${n.canc?'<div style="color:#bb0000;font-weight:bold;margin-top:4px">Nota fiscal cancelada</div>':''}`)+tabs('tab',[['it','Itens'],['imp','Impostos'],['tot','Totais'],['nfe','NF-e']])+`<div class="tp">${tp}</div>`}}
{const r=TB['J_1BNFLIN'].rows;TB['J_1BNFLIN'].rows=()=>r().map(x=>{const n=S.nf[x[0]];if(n&&n.own){const it=n.items[x[1]/10-1];if(it)x[4]=it.cfop}return x})}
{const r=TB['J_1BNFDOC'].rows;TB['J_1BNFDOC'].rows=()=>r().map(x=>{const n=S.nf[x[0]];if(n&&n.own)x[5]=n.kunnr;return x})}
{const _v=TX.J1BTAX.view;TX.J1BTAX.view=function(){if(T.tab!=='sd'){const h=_v.apply(this,arguments);return h.replace('</div><div class="tp">','<button data-act="tab" data-k="tab" data-v="sd">Reforma: saída (SD)</button></div><div class="tp">')}
  const h=_v.call(this).split('<div class="tp">')[0].replace('</div>','<button data-act="tab" data-k="tab" data-v="sd" class="on">Reforma: saída (SD)</button></div>');const R=(S.ibsr||[]).map(k=>k.split('|'));
  return h+`<div class="tp"><div class="gw" style="max-height:none"><table class="g alv"><thead><tr><th>NCM</th><th>CFOP</th><th>CST IBS/CBS</th><th>cClassTrib</th><th>CBS</th><th>IBS UF</th><th>Válido desde</th></tr></thead><tbody>${R.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>000</td><td>000001</td><td>0,90 %</td><td>0,10 %</td><td>01.01.2026</td></tr>`).join('')}</tbody></table></div><div style="margin-top:6px">${btn('ibsnew','new','Nova regra')}</div><div class="hint" style="margin-top:6px">Regras das notas de saída (vendas e devoluções). Sem regra para o NCM e o CFOP da nota, a NF-e sai sem o grupo IBSCBS. Tabela e códigos ilustrativos: a solução fiscal de cada cliente tem os seus objetos.</div></div>`};
 TX.J1BTAX.act=TX.J1BTAX.act||{};TX.J1BTAX.act.ibsnew=()=>popup('Nova regra IBS/CBS (saída)',row('NCM',`<input id="ib-n" style="width:100px" placeholder="9403.20.00">`)+row('CFOP',`<input id="ib-c" style="width:60px" placeholder="6101">`),[{l:'',ic:'ok',f(){const n=$('#ib-n').value.trim(),c=$('#ib-c').value.trim();if(!/^\d{4}\.\d{2}\.\d{2}$/.test(n))return msg('E','NCM no formato 0000.00.00');if(!/^[1-7]\d{3}$/.test(c))return msg('E','CFOP com 4 dígitos');S.ibsr=S.ibsr||[];if(S.ibsr.includes(n+'|'+c)){closePop();return msg('W','Regra já existe')}S.ibsr.push(n+'|'+c);cfgLog('J1BTAX',`Regra IBS/CBS saída ${n} / ${c}`);done('ibsrule');persist();closePop();render();msg('S',`Regra criada para NCM ${n} / CFOP ${c}`)}},{l:'',ic:'canc',f:closePop}])}

/* ---------- SE16N / SE11: tabelas de SD ---------- */
const sdIts=()=>Object.entries(S.vbak).flatMap(([k,d])=>d.items.map(x=>[k,d,x]));
tdef('KNA1','Mestre de clientes: dados gerais',fx('KUNNR:Cliente,NAME1:Nome,ORT01:Cidade,REGIO:UF,STCD1:CNPJ'),()=>Object.entries(MD.cus).map(([k,c])=>[k,c.n,c.c,c.uf,c.cnpj]));
tdef('KNB1','Mestre de clientes: empresa',fx('KUNNR:Cliente,BUKRS:Empresa,AKONT:Conta reconc.,ZTERM:Cond.pgto'),()=>Object.entries(MD.cus).map(([k,c])=>[k,'1000','112100',c.zt]));
tdef('KNVV','Mestre de clientes: dados de vendas',fx('KUNNR:Cliente,VKORG:OrgV,VTWEG:Canal,SPART:Setor,KDGRP:Grp.clientes,KTGRD:Grp.class.contábil,ZTERM:Cond.pgto,KALKS:Esq.cliente'),()=>Object.entries(MD.cus).map(([k,c])=>[k,'1000','10','00',c.kdgrp,c.ktgrd,c.zt,'1']));
tdef('MVKE','Material: dados de vendas',fx('MATNR:Material,VKORG:OrgV,VTWEG:Canal,MTPOS:Grp.ctg.item,KTGRM:Grp.class.contábil,DWERK:Centro fornecedor'),()=>Object.entries(MD.mvke).map(([k,v])=>[k,'1000','10',v.mtpos,v.ktgrm,v.dwerk]));
tdef('VBAK','Documento de vendas: cabeçalho',fx('VBELN:Documento,AUART:Tipo,VBTYP:Categoria,KUNNR:Emissor,BSTNK:Pedido cliente,ERDAT:Data,NETWR:Valor líquido,LIFSK:Bloq.remessa,FAKSK:Bloq.fatura,CMGST:Status crédito,VGBEL:Referência'),()=>Object.entries(S.vbak).map(([k,d])=>[k,d.auart,MD.auart[d.auart].vbtyp,d.kunnr,d.bstkd||'',d.erdat,nf(d.net||0),d.lifsk||'',d.faksk||'',d.cmgst||'',d.ref?d.ref.no:'']));
tdef('VBAP','Documento de vendas: item',fx('VBELN:Documento,POSNR:Item,MATNR:Material,KWMENG:Qtd.ordem,VRKME:UM,PSTYV:Ctg.item,WERKS:Centro,NETWR:Valor líquido,ABGRU:Motivo recusa'),()=>sdIts().map(([k,d,x])=>[k,x.posnr,x.mat,x.qty,x.um,x.pstyv,x.werks,nf(x.net||0),x.abgru||'']));
tdef('VBEP','Documento de vendas: divisões',fx('VBELN:Documento,POSNR:Item,ETENR:Divisão,EDATU:Data,WMENG:Qtd.ordem,BMENG:Qtd.confirmada'),()=>sdIts().map(([k,d,x])=>[k,x.posnr,1,d.vdatu,x.qty,x.conf??x.qty]));
tdef('VBKD','Documento de vendas: dados comerciais',fx('VBELN:Documento,POSNR:Item,BSTKD:Pedido cliente,BSTDK:Data pedido,ZTERM:Cond.pgto'),()=>Object.entries(S.vbak).map(([k,d])=>[k,'000000',d.bstkd||'',d.bstdk||'',(MD.cus[d.kunnr]||{}).zt||'']));
tdef('LIKP','Remessa: cabeçalho',fx('VBELN:Remessa,LFART:Tipo,VSTEL:Local exped.,KUNNR:Recebedor,LFDAT:Data remessa,WADAT_IST:Data SM,WBSTK:Status SM'),()=>Object.entries(S.likp).map(([k,l])=>[k,l.lfart,l.vstel,l.kunnr,l.lfdat,l.wadat||'',l.wbstk==='C'?'C':'A']));
tdef('LIPS','Remessa: item',fx('VBELN:Remessa,POSNR:Item,MATNR:Material,LFIMG:Qtd.fornecida,MEINS:UM,WERKS:Centro,LGORT:Depósito,VGBEL:Ordem,VGPOS:Item ordem'),()=>Object.entries(S.likp).flatMap(([k,l])=>l.items.map(x=>[k,x.posnr,x.mat,x.qty,x.um,x.werks,x.lgort,x.vgbel,x.vgpos])));
tdef('VBRK','Documento de faturamento: cabeçalho',fx('VBELN:Fatura,FKART:Tipo,KUNRG:Pagador,FKDAT:Data,NETWR:Valor líquido,RFBSK:Status contábil,SFAKN:Estorno de,FKSTO:Estornado'),()=>Object.entries(S.vbrk).map(([k,b])=>[k,b.fkart,b.kunnr,b.fkdat,nf(b.net),b.rfbsk,b.sfakn||'',b.canc?'X':'']));
tdef('VBRP','Documento de faturamento: item',fx('VBELN:Fatura,POSNR:Item,MATNR:Material,FKIMG:Qtd.faturada,NETWR:Valor líquido,VGBEL:Doc.referência,AUBEL:Ordem'),()=>Object.entries(S.vbrk).flatMap(([k,b])=>b.items.map(x=>[k,x.posnr,x.mat,x.qty,nf(x.net),x.vgbel,x.aubel||''])));
tdef('VBFA','Fluxo de documentos de vendas',fx('VBELV:Doc.precedente,POSNV:Item,VBTYP_V:Ctg.prec.,VBELN:Doc.subsequente,POSNN:Item,VBTYP_N:Ctg.subs.,RFMNG:Quantidade'),()=>{const R=[];Object.entries(S.vbak).forEach(([k,d])=>{if(d.ref)d.items.forEach(x=>R.push([d.ref.no,x.posnr,d.ref.tp,k,x.posnr,MD.auart[d.auart].vbtyp,x.qty]))});Object.entries(S.likp).forEach(([k,l])=>{l.items.forEach(x=>R.push([x.vgbel,x.vgpos,MD.auart[S.vbak[x.vgbel].auart].vbtyp,k,x.posnr,l.lfart==='LR'?'T':'J',x.qty]));if(l.md)l.items.forEach(x=>R.push([k,x.posnr,l.lfart==='LR'?'T':'J',l.md,x.posnr,'R',x.qty]))});Object.entries(S.vbrk).forEach(([k,b])=>b.items.forEach(x=>R.push([x.vgbel,x.vgpos,S.likp[x.vgbel]?'J':S.vbrk[x.vgbel]?'M':'C',k,x.posnr,MD.fkart[b.fkart].vbtyp,x.qty])));return R});
const konRows=()=>Object.values(S.vbak).flatMap(d=>d.items.flatMap(x=>(x.cond||[]).filter(c=>c[1]).map(c=>[d,x,c])));
tdef('PRCD_ELEMENTS','Elementos de preço do documento (S/4HANA)',fx('KNUMV:Nº condição doc.,KPOSN:Item,STUNR:Nível,KSCHL:Tipo cond.,KBETR:Montante,KWERT:Valor,KVSL1:Chave conta'),()=>Object.entries(S.vbak).flatMap(([k,d])=>d.items.flatMap(x=>(x.cond||[]).filter(c=>c[1]).map(c=>['00'+k,x.posnr,c[0],c[1],typeof c[3]==='number'?nf(c[3]):'',typeof c[5]==='number'?nf(c[5]):c[5],c[6]||'']))));
tdef('KONV','Condições do documento (ECC)',fx('KNUMV:Nº condição doc.,KPOSN:Item,STUNR:Nível,KSCHL:Tipo cond.,KBETR:Montante,KWERT:Valor,KVSL1:Chave conta'),()=>TB.PRCD_ELEMENTS.rows());
tdef('KONP','Registros de condição: itens',fx('KSCHL:Tipo cond.,KOTABNR:Tabela,VAKEY:Chave,KBETR:Montante,DATAB:Válido desde,DATBI:Válido até'),()=>(S.kon||[]).map(k=>[k.ks,k.tab,k.key,nf(k.v),k.from,k.to]));
['A304','A305','A004','A307'].forEach(t=>tdef(t,'Tabela de condição '+t,fx('KSCHL:Tipo cond.,VAKEY:Chave,DATAB:Válido desde,DATBI:Válido até,KBETR:Montante'),()=>(S.kon||[]).filter(k=>k.tab===t).map(k=>[k.ks,k.key,k.from,k.to,nf(k.v)])));
tdef('TVAK','Tipos de documento de vendas',fx('AUART:Tipo,BEZEI:Denominação,VBTYP:Categoria,LFARV:Tipo remessa,FKARV:Tipo fatura,FAKSK:Bloq.fatura'),()=>Object.entries(MD.auart).map(([k,a])=>[k,a.t,a.vbtyp,a.lf,a.fk,a.faksk]));
tdef('TVFK','Tipos de documento de faturamento',fx('FKART:Tipo,VTEXT:Denominação,VBTYP:Categoria,FKARTS:Tipo estorno'),()=>Object.entries(MD.fkart).map(([k,a])=>[k,a.t,a.vbtyp,a.st||'']));
tdef('TVAP','Categorias de item de vendas',fx('PSTYV:Ctg.item,VTEXT:Denominação,FKREL:Relev.faturamento'),()=>Object.entries(MD.pstyv).map(([k,a])=>[k,a.t,a.fk]));
tdef('C001','Determinação de contas SD: grp.cliente/grp.material/chave',fx('KAPPL:Apl.,KSCHL:Tp.cond.,KTOPL:Plano contas,KTGRD:Grp.cliente,KTGRM:Grp.material,KVSL1:Chave,SAKN1:Conta'),()=>Object.entries((S.vkoa||{})['001']||{}).map(([k,a])=>{const[g,m,kv]=k.split('|');return ['V','KOFK','1000',g,m,kv,a]}));
tdef('VBUK','Status do documento de vendas: cabeçalho (ECC)',fx('VBELN:Documento,LFSTK:Status remessa,FKSTK:Status fatura,UVALL:Incompleto,CMGST:Status crédito'),()=>Object.keys(S.vbak).map(k=>{const s=sdStat(S,k);return [k,s.lf,s.fk,s.inc.length?'A':'C',S.vbak[k].cmgst||'']}));
tdef('VBUP','Status do documento de vendas: item (ECC)',fx('VBELN:Documento,POSNR:Item,LFSTA:Status remessa,FKSTA:Status fatura'),()=>sdIts().map(([k,d,x])=>{const q=x.conf??x.qty,dq=sdDlvQ(S,k,x.posnr);return [k,x.posnr,MD.pstyv[x.pstyv].lf?(dq>=q?'C':dq?'B':'A'):'',MD.pstyv[x.pstyv].fk?'A':'']}));
tdef('UKMBP_CMS_SGM','Crédito: segmento do parceiro (S/4HANA)',fx('PARTNER:Parceiro,CREDIT_SGMNT:Segmento,CREDIT_LIMIT:Limite'),()=>Object.entries(MD.cus).map(([k,c])=>[k,'1000',nf(((S.ukm||{})[k]||{}).lim??c.lim)]));
tdef('KNKK','Crédito: dados de controle do cliente (ECC)',fx('KUNNR:Cliente,KKBER:Área crédito,KLIMK:Limite,CTLPC:Classe de risco'),()=>Object.entries(MD.cus).map(([k,c])=>[k,'1000',nf(((S.ukm||{})[k]||{}).lim??c.lim),c.kdgrp==='02'?'B':'A']));
{const _ex=TX.SE16N.act.exec;TX.SE16N.act.exec=function(){const t=String(T.tab||'').trim().toUpperCase();
 if(!ECC()&&['VBUK','VBUP','KNKK'].includes(t))return err(`A tabela ${t} não está ativa ou não existe`,'f-tab',t==='KNKK'?'No S/4HANA o crédito virou SAP Credit Management: limite em UKMBP_CMS_SGM.':'No S/4HANA o status dos documentos de vendas foi para os próprios cabeçalhos e itens (VBAK, VBAP, LIKP, LIPS, VBRK): VBUK e VBUP saíram (nota 2198647).');
 if(!ECC()&&t==='KONV')return err('A tabela KONV não é mais usada para documentos','f-tab','No S/4HANA as condições do documento ficam na PRCD_ELEMENTS (nota 2267308). No ECC, na KONV.');
 if(ECC()&&['PRCD_ELEMENTS','UKMBP_CMS_SGM'].includes(t))return err(`A tabela ${t} não está ativa ou não existe`,'f-tab',t==='PRCD_ELEMENTS'?'No ECC as condições do documento ficam na KONV.':'No ECC o limite de crédito fica na KNKK (FD32).');
 if(['VBAK','VBAP','LIKP','VBRK','VBFA','KNVV','PRCD_ELEMENTS','KONV','KONP'].includes(t))done('se16_sd');return _ex.apply(this,arguments)}}

/* ---------- F4, F1, menu, ajuda da tela ---------- */
Object.assign(F4,{
 cus:()=>['Cliente',['Cliente','Nome','Cidade','UF','Grp.class.cont.'],Object.entries(MD.cus).map(([k,c])=>[k,c.n,c.c,c.uf,c.ktgrd])],
 matsd:()=>['Material (vendas)',['Material','Texto breve','UM','Grp.ctg.item'],Object.entries(MD.mvke).map(([k,v])=>[k,MD.mat[k].t,MD.mat[k].um,v.mtpos])],
 vbak:()=>['Documento de vendas',['Documento','Tipo','Cliente','Data','Valor','Status'],Object.entries(S.vbak).filter(([k,d])=>d.auart!=='AG').map(([k,d])=>{const s=sdStat(S,k);return [k,d.auart,d.kunnr,d.erdat,nf(d.tot||0),d.cmgst==='B'?'Bloq. crédito':s.inc.length?'Incompleto':sdSt(s.lf||s.fk)]})],
 vbakq:()=>['Cotação',['Cotação','Cliente','Data','Válida até','Valor'],Object.entries(S.vbak).filter(([k,d])=>d.auart==='AG').map(([k,d])=>[k,d.kunnr,d.erdat,d.valid||'',nf(d.tot||0)])],
 likp:()=>['Remessa',['Remessa','Tipo','Recebedor','Data','Status SM'],Object.entries(S.likp).map(([k,l])=>[k,l.lfart,l.kunnr,l.lfdat,l.wbstk==='C'?'Lançada':'Pendente'])],
 vbrk:()=>['Documento de faturamento',['Fatura','Tipo','Pagador','Data','Valor','Status'],Object.entries(S.vbrk).map(([k,b])=>[k,b.fkart,b.kunnr,b.fkdat,nf(b.tot),b.canc?'Estornada':b.rfbsk==='B'?'Erro contábil':'Contabilizada'])],
 bdue:()=>['Documentos a faturar',['Documento','Categoria','Pagador','Nome','Data','Tipo fatura','Bloqueio'],bdue(true)],
 kschl:()=>['Tipo de condição',['Tipo','Denominação'],Object.entries(KSCH).filter(([k])=>KTAB[k]).map(([k,v])=>[k,v.t])]});
Object.assign(DESC,{
 'VBAK-AUART':['Tipo de documento de vendas','Define o processo: OR ordem normal, AG cotação, RE devolução, G2/L2 solicitação de nota de crédito/débito, KB/KE consignação. Configurado na VOV8 (tabela TVAK).'],
 'VBAK-VBELN':['Documento de vendas','Número da ordem ou cotação (cabeçalho VBAK, itens VBAP).'],
 'VBAK-VKORG':['Organização de vendas','Unidade que vende e responde pelas condições de venda. Com canal e setor forma a área de vendas.'],
 'VBAK-VTWEG':['Canal de distribuição','Como o produto chega ao cliente (venda direta, revenda...).'],'VBAK-SPART':['Setor de atividade','Linha de produtos.'],
 'VBAK-KUNNR':['Emissor da ordem','Cliente que faz o pedido. Dele vêm os parceiros (recebedor, pagador), condições de pagamento e dados fiscais.'],
 'VBKD-BSTKD':['Nº do pedido do cliente','Número do pedido de compra do cliente. Em muitos clientes é obrigatório (esquema de incompletude) e vai para a NF-e (xPed).'],
 'VBKD-BSTDK':['Data do pedido do cliente','Data do pedido de compra do cliente.'],'VBAK-VDATU':['Data de remessa desejada','Quando o cliente quer receber.'],
 'VBAK-LIFSK':['Bloqueio de remessa','Impede criar remessa para a ordem até alguém tirar o bloqueio (VA02).'],
 'VBAK-FAKSK':['Bloqueio de faturamento','Impede faturar. A remessa sai, mas o documento não aparece na VF04 até tirar o bloqueio. G2/L2 nascem com 08/09.'],
 'VBAK-CMGST':['Status de crédito','B = bloqueado pela verificação de crédito (não vai para remessa); D = liberado manualmente (VKM1).'],
 'VBAP-MATNR':['Material','Material vendido. Precisa das visões de vendas (MVKE) na org. de vendas e canal.'],
 'VBAP-KWMENG':['Quantidade da ordem','Quantidade pedida pelo cliente na unidade de venda.'],
 'VBAP-PSTYV':['Categoria de item','Decide se o item vai para remessa, como é faturado e se tem preço. Vem do tipo de ordem + grupo de categoria de item do material (VOV4): OR + NORM = TAN.'],
 'VBAP-WERKS':['Centro fornecedor','Centro de onde sai a mercadoria; vem do material (MVKE-DWERK) ou do cliente.'],'VBAP-VSTEL':['Local de expedição','Ponto que organiza a expedição (separação e saída).'],
 'VBAP-ABGRU':['Motivo de recusa','Fecha o item: ele não vai para remessa nem fatura e sai do valor da ordem.'],
 'VBAK-NETWR':['Valor líquido','Soma do valor líquido dos itens (sem IPI). Com IPI dá o total da nota.'],
 'LIKP-VSTEL':['Local de expedição','Ponto de expedição da remessa.'],'LIKP-VBELN':['Remessa','Número da remessa (LIKP/LIPS).'],
 'LIPS-PIKMG':['Quantidade de picking','Quanto foi separado no depósito. Tem de bater com a quantidade da remessa antes da saída de mercadorias.'],
 'LIPS-LGORT':['Depósito','De onde sai o material. Precisa ter estoque de utilização livre.'],
 'VBRK-VBELN':['Documento de faturamento','Fatura, nota de crédito ou estorno (VBRK/VBRP). Gera o documento contábil (RV) e a NF-e.'],
 'VBRK-RFBSK':['Status de transferência para a contabilidade','C = contabilizado; B/A = não passou (veja a VFX3, normalmente erro de determinação de contas).'],
 'KONP-KBETR':['Montante da condição','Preço (BRL por unidade) ou percentual (desconto em %, negativo).'],'RV13A-DATAB':['Válido desde','Início da validade do registro de condição.'],'RV13A-DATBI':['Válido até','Fim da validade. Depois dessa data o registro não é mais achado e a ordem fica sem preço.'],
 'RV13A-KSCHL':['Tipo de condição','PR00 preço, K004 desconto por material, K007 desconto por cliente.'],
 'KNVV-KTGRD':['Grupo de classificação contábil do cliente','Usado na VKOA para achar a conta de receita (01 nacionais, 02 exterior, 03 coligadas).'],
 'KNA1-KUNNR':['Cliente','Número do cliente (KNA1 dados gerais, KNB1 empresa, KNVV vendas).'],
 'KNKK-KLIMK':['Limite de crédito','Quanto o cliente pode dever (faturas em aberto + ordens não faturadas). Passou, a ordem bloqueia.'],
 'J_1BNFLIN-CFOP':['CFOP','Código fiscal de operações: 5xxx dentro do estado, 6xxx outro estado; 1xxx/2xxx entradas (devolução).']});
{const sdTree=['Vendas e distribuição',[
  ['Vendas',[['Cotação',[['VA21','Criar'],['VA22','Modificar'],['VA23','Exibir']]],['Ordem',[['VA01','Criar'],['VA02','Modificar'],['VA03','Exibir']]],['Lista de ordens',[['VA05','Lista de ordens'],['V.02','Documentos incompletos']]],['Crédito',[['VKM1','Documentos SD bloqueados'],['UKM_BP','Perfil de crédito (S/4HANA)']]]]],
  ['Expedição',[['VL01N','Criar remessa'],['VL02N','Modificar remessa'],['VL03N','Exibir remessa'],['VL09','Estornar saída de mercadorias']]],
  ['Faturamento',[['VF01','Criar fatura'],['VF03','Exibir fatura'],['VF04','Processar índice de faturamento'],['VF11','Estornar fatura'],['VFX3','Liberar para contabilidade']]],
  ['Dados mestre',[['Condições',[['VK11','Criar'],['VK12','Modificar'],['VK13','Exibir']]],['Cliente',[['XD03','Exibir (central)'],['VD03','Exibir (vendas)']]]]],
  ['Customizing de vendas',[['VOV8','Tipos de documento de vendas'],['VOFA','Tipos de documento de faturamento'],['VKOA','Determinação de contas: receitas']]]]];
 const lg=TREE[1][1].find(x=>x[0]==='Logística');if(lg&&!lg[1].some(x=>x[0]==='Vendas e distribuição'))lg[1].splice(1,0,sdTree);
 const cb=TREE[1][1].find(x=>x[0]==='Contabilidade');if(cb){const ff=cb[1].find(x=>x[0]==='Contabilidade financeira');if(ff)ff[1].push(['Contas a receber',[['FBL5N','Partidas de clientes'],['FD33','Exibir crédito do cliente (ECC)'],['FD32','Modificar crédito do cliente (ECC)']]])}
 (function walk(n){if(typeof n[1]==='string'){TNAME[n[0]]=TNAME[n[0]]||n[1];return}n[1].forEach(walk)})(['',[sdTree,['',[['FBL5N','Partidas de clientes'],['FD32','Modificar crédito do cliente'],['FD33','Exibir crédito do cliente']]]]])}
{const _e=eccTree;eccTree=function(n){const c=_e(n);const walk=(arr,f)=>arr.forEach(x=>{f(x);if(Array.isArray(x[1]))walk(x[1],f)});walk([c],x=>{if(x[0]==='Crédito')x[1]=[['VKM1','Documentos SD bloqueados'],['FD32','Modificar crédito do cliente'],['FD33','Exibir crédito do cliente']]});return c}}
Object.assign(GH,{
 VA01:{what:'Cria a ordem do cliente: tipo de ordem e área de vendas na tela inicial; na síntese, emissor, pedido do cliente e itens. Enter determina categoria de item, preço (condições), disponibilidade e CFOP.',tb:'VBAK, VBAP, VBKD, VBEP; condições em PRCD_ELEMENTS (S/4HANA) ou KONV (ECC)'},
 VA02:{what:'Modifica a ordem: bloqueios, pedido do cliente, quantidades, motivo de recusa e novo cálculo de preço. Mudanças ficam no log (CDHDR/CDPOS).',tb:'VBAK, VBAP, VBKD, CDHDR'},
 VA03:{what:'Exibe a ordem e o fluxo de documentos (cotação, remessa, saída, fatura, contabilidade, NF-e).',tb:'VBAK, VBAP, VBFA'},
 VA21:{what:'Cria cotação (AG) com validade. Depois a ordem é criada com referência a ela.',tb:'VBAK (VBTYP B), VBAP'},VA22:{what:'Modifica cotação.',tb:'VBAK, VBAP'},VA23:{what:'Exibe cotação.',tb:'VBAK, VBAP'},
 VA05:{what:'Lista ordens por cliente ou material, com status.',tb:'VBAK, VBAP'},'V.02':{what:'Lista documentos de vendas incompletos e o que falta em cada um.',tb:'VBUV'},
 VL01N:{what:'Cria a remessa a partir da ordem (itens confirmados). Daqui já dá para registrar a saída de mercadorias.',tb:'LIKP, LIPS'},VL02N:{what:'Modifica a remessa: depósito, picking e saída de mercadorias (601).',tb:'LIKP, LIPS, MATDOC'},VL03N:{what:'Exibe a remessa.',tb:'LIKP, LIPS'},VL09:{what:'Estorna a saída de mercadorias da remessa (602). Antes, estorne a fatura.',tb:'LIKP, MATDOC'},
 VF01:{what:'Cria a fatura a partir da remessa (ou da ordem, em G2/L2/venda direta). Gera documento contábil (VKOA) e NF-e.',tb:'VBRK, VBRP, BKPF/ACDOCA, J_1BNFDOC'},VF03:{what:'Exibe a fatura, com links para a contabilidade e a NF-e.',tb:'VBRK, VBRP'},
 VF04:{what:'Índice de faturamento: tudo que está pronto para faturar. Bloqueados não aparecem.',tb:'VKDFS'},VF11:{what:'Estorna a fatura (S1/S2): estorna a contabilidade e cancela a NF-e.',tb:'VBRK'},VFX3:{what:'Faturas que não passaram para a contabilidade (normalmente erro na VKOA). Corrija e libere.',tb:'VBRK-RFBSK'},
 VK11:{what:'Cria registros de condição (preço PR00, descontos K004/K007) com validade.',tb:'KONH, KONP, A304/A305/A004/A307'},VK12:{what:'Modifica registros de condição (montante e validade).',tb:'KONP'},VK13:{what:'Exibe registros de condição, inclusive vencidos.',tb:'KONP'},
 VKM1:{what:'Ordens bloqueadas pela verificação de crédito. Liberar é decisão do crédito.',tb:'VBAK-CMGST'},UKM_BP:{what:'Perfil de crédito do parceiro (S/4HANA): limite, exposição e classe de risco.',tb:'UKMBP_CMS_SGM, UKM_ITEM'},FD32:{what:'Limite de crédito do cliente (ECC).',tb:'KNKK'},FD33:{what:'Exibe o crédito do cliente (ECC).',tb:'KNKK, S066, S067'},
 VOV8:{what:'Tipos de documento de vendas (só leitura): categoria, incompletude, crédito, remessa e fatura.',tb:'TVAK'},VOFA:{what:'Tipos de documento de faturamento (só leitura).',tb:'TVFK'},VKOA:{what:'Determinação de contas de receita: grupo de class. contábil do cliente + do material + chave (ERL, ERS).',tb:'C001, C005'},
 XD03:{what:'Exibe cliente (ECC): dados gerais, empresa e vendas.',tb:'KNA1, KNB1, KNVV'},VD03:{what:'Exibe cliente, só dados de vendas (ECC).',tb:'KNA1, KNVV'},FBL5N:{what:'Partidas individuais de clientes (contas a receber).',tb:'BSID/BSAD (ECC), ACDOCA (S/4HANA)'}});
{const _z=seed;seed=function(){const z=_z.apply(this,arguments);sdSeed(z);return z}}
sdSeed(S);persist();

/* ---------- fila de chamados de SD ---------- */
TICKETS.push(
 {id:'INC0042010',p:'2 Alta',who:'Faturamento',tit:'Ordem 10000112 sem preço: fatura não sai',txt:'A remessa 80000502 da Indústria Ômega (4 carrinhos CAR-150) já saiu da fábrica, mas a fatura não sai. A VF01 diz que o documento está incompleto. O cliente precisa da NF hoje.',
  hint:'Na VA03 da ordem 10000112, aba Condições do item: o PR00 está vazio. Na VK13 (PR00, material CAR-150) o registro venceu em 30.11.2026. Peça o preço à área comercial, crie o registro novo na VK11 (A304) a partir de 01.12.2026, faça Novo cálculo na VA02, grave e fature a remessa.',
  ok:()=>Object.values(S.vbrk||{}).some(b=>b.ref==='80000502'&&!b.canc),g:['VA03',{no:'10000112'}]},
 {id:'INC0042012',p:'2 Alta',who:'Contabilidade',tit:'Fatura 90000702 não foi para a contabilidade',txt:'A fatura 90000702 da Alfa Comercial Rio (empresa do grupo) não aparece no contas a receber. O fechamento é amanhã.',
  hint:'Na VFX3 a fatura aparece com erro na determinação de contas: o cliente 300120 tem grupo de classificação contábil 03 (coligadas) e a VKOA não tem conta para 03. Com a contabilidade, crie as entradas na VKOA (03 / 01 / ERL e ERS) e libere na VFX3. Confira na FBL5N.',
  ok:()=>((S.vbrk||{})['90000702']||{}).rfbsk==='C',g:['VFX3',{}]},
 {id:'INC0042014',p:'3 Média',who:'Faturamento',tit:'Remessa 80000506 não aparece na VF04',txt:'O Comercial Beta recebeu as 5 estantes (remessa 80000506) mas a remessa não aparece para faturar na VF04. Outras aparecem.',
  hint:'Na VF04 marque "exibir documentos com bloqueio": a 80000506 aparece com bloqueio Z3. O bloqueio está na ordem 10000115 (VA02 > Cabeçalho > Faturamento). Confirme com o comercial, tire o bloqueio e fature.',
  ok:()=>Object.values(S.vbrk||{}).some(b=>b.ref==='80000506'&&!b.canc),g:['VF04',{}]},
 {id:'INC0042016',p:'2 Alta',who:'Expedição',tit:'Ordem da Construtora Gama não vai para remessa',txt:'A ordem 10000116 de 30 estantes da Construtora Gama está pronta, mas a VL01N não deixa criar a remessa. O caminhão sai às 14h.',
  hint:'A VL01N diz que o documento está bloqueado por crédito. Na VKM1 aparece a ordem: a fatura de novembro (90000698) ainda está em aberto e, somada à ordem nova, passa do limite de 20.000 (UKM_BP). Explique ao usuário e encaminhe ao crédito; com a aprovação, libere na VKM1 e crie a remessa.',
  ok:()=>Object.values(S.likp||{}).some(l=>l.vgbel==='10000116'),g:['VKM1',{}]},
 {id:'INC0042018',p:'3 Média',who:'Comercial',tit:'Ordem 10000118 não gera remessa',txt:'Criei a ordem 10000118 de 12 estantes para o Comercial Beta e ela não aparece para a expedição. Gravou sem erro, só deu um aviso amarelo.',
  hint:'Na V.02 a ordem aparece incompleta: falta o nº do pedido do cliente (BSTKD), que neste cliente bloqueia remessa e faturamento. Peça o número ao comercial (ex.: PC-4519), complete na VA02 e crie a remessa.',
  ok:()=>Object.values(S.likp||{}).some(l=>l.vgbel==='10000118'),g:['V.02',{}]},
 {id:'INC0042020',p:'2 Alta',who:'Fiscal',tit:'NF-e da Indústria Ômega saiu sem IBS/CBS',txt:'A NF-e da fatura 90000704 (15 estantes para Curitiba) saiu sem o grupo IBSCBS. Aplicaram a nota SAP do leiaute novo semana passada. As vendas dentro de SP saem certas.',
  hint:'Na J1B3N, aba Impostos: sem regra para NCM 9403.20.00 / CFOP 6101. Na J1BTAX (Reforma: saída) só existe a regra 5101 para esse NCM. Crie a regra 9403.20.00 / 6101 (com o fiscal) e refaça a nota: estorne a fatura na VF11 e fature a remessa 80000508 de novo. Confira a NF nova no J1BNFE.',
  ok:()=>Object.values(S.vbrk||{}).some(b=>b.ref==='80000508'&&!b.canc&&b.nf&&!S.nf[b.nf].cbs0),g:['J1BNFE',{}]},
 {id:'INC0042022',p:'3 Média',who:'Fiscal',tit:'Devolução 60000010 sem nota de referência',txt:'O Comercial Beta devolveu 2 estantes (pedido DEV-0012). Lançaram a devolução 60000010, mas a NF de entrada não pode ser emitida: falta a nota referenciada.',
  hint:'A devolução foi criada sem referência à fatura (VA03: campo Referência vazio). Recuse o item da 60000010 (VA02 > Recusa) e crie a devolução certa: VA01, tipo RE, Criar com referência à fatura 90000700. Depois remessa de devolução (VL01N), entrada 651 e nota de crédito (VF01).',
  ok:()=>Object.values(S.vbak||{}).some(d=>d.auart==='RE'&&d.ref&&d.ref.no==='90000700'),g:['VA03',{no:'60000010'}]});
