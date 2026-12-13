/* IA no Treino MM: "Pergunte à Mila", explicar erro de ticket, avaliar resolução de chamado e gerar prática nova.
   Usa a API do Claude com a chave do próprio usuário (fica só neste aparelho, em localStorage 'tmm-ia-key').
   SDK oficial empacotado em vendor/anthropic.js (window.Anthropic). */
(function(){
'use strict';
var K={key:'tmm-ia-key',perfil:'tmm-ia-perfil',chat:'tmm-ia-chat',prat:'tmm-ia-pratica',lastTx:'tmm-ia-lasttx'};
var MODEL='claude-opus-5-5';
var PERFIL_PADRAO='Meu nome é Arthur. Trabalho na Rimini Street, apoiando o time L4 (suporte SAP terceirizado) no projeto da reforma tributária (IBS/CBS). Vejo tickets, prints e converso com engenheiros, mas ainda não tenho acesso ao SAP. Estou aprendendo SAP MM com este app (curso, simulador e apostila) e quero virar um bom engenheiro de suporte e crescer na empresa. Também estudo para a certificação C_TS452.';
function get(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function put(k,v){localStorage.setItem(k,JSON.stringify(v))}
function key(){return localStorage.getItem(K.key)||''}
function perfil(){return localStorage.getItem(K.perfil)||PERFIL_PADRAO}
var client=null,clientKey='';
function cli(){if(!window.Anthropic)throw new Error('sdk');if(!client||clientKey!==key()){clientKey=key();client=new window.Anthropic({apiKey:clientKey,dangerouslyAllowBrowser:true,maxRetries:2})}return client}

/* ---------- prompt do sistema (estável, vai para o cache) ---------- */
function system(){
 return [{type:'text',cache_control:{type:'ephemeral'},text:
 'Você é a Mila, engenheira sênior de SAP MM e mascote do app Treino MM. Você é mentora do usuário abaixo.\n\n'+
 '<perfil_do_usuario>\n'+perfil()+'\n</perfil_do_usuario>\n\n'+
 'Como responder:\n'+
 '- Sempre em português do Brasil, num tom próximo e encorajador, como uma colega experiente explicando no chat do trabalho.\n'+
 '- O usuário lê no celular: vá direto ao ponto, parágrafos curtos, listas quando ajudar. Aprofunde só se ele pedir.\n'+
 '- Escreva códigos de transação, tabelas e campos entre crases (ex.: `MIGO`, `EKBE`, `MSEG-BWART`), para o app transformar em botões.\n'+
 '- Ligue a explicação à prática de suporte: o que olhar primeiro num ticket, em qual transação ou tabela confirmar, que pergunta fazer ao usuário de negócio.\n'+
 '- Diga quando algo depende de customizing, versão (ECC x S/4HANA) ou do cliente. Se não tiver certeza, diga isso em vez de chutar. Não invente números de nota SAP ou KBA.\n'+
 '- O simulador do app é fictício (empresa 1000, centros 1100/1200, material PAR-M8, fornecedor 200150, pedido 4500000456). Pode sugerir exercícios nele.\n'+
 '- Se o usuário colar dados que pareçam de cliente (nomes de empresas, CNPJ, pessoas, valores reais), lembre com gentileza de anonimizar antes, sem recusar a ajuda.\n'+
 '- Reforma tributária: em 2026 é o ano-teste (CBS 0,9% e IBS 0,1% destacados e compensáveis); trate detalhes de cada cliente e de cada solução como algo a confirmar.'}];
}
function ctxPage(){
 var C=window.CONTEUDO,h=location.hash.replace(/^#\/?/,'').split('/'),txt='';
 var plain=function(html){var d=document.createElement('div');d.innerHTML=html;return d.textContent.replace(/\s+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()};
 var last=get(K.lastTx,null);
 var aula=null;C.course.modules.forEach(function(m){m.lessons.forEach(function(l){if(String(l.n)===String(IA.contexto.aula))aula=l})});
 if(aula)txt+='O usuário está na Aula '+aula.n+' ("'+aula.title+'"). Conteúdo da aula:\n'+plain(aula.html)+'\n';
 if(IA.contexto.cap){var c=C.book.chapters.filter(function(x){return String(x.id)===String(IA.contexto.cap)})[0];if(c)txt+='O usuário está lendo o capítulo "'+c.title+'" da apostila:\n'+plain(c.html)+'\n'}
 if(last)txt+='Última transação aberta no simulador: '+last+'.\n';
 var d=get('tmm-done',{});txt+='Aulas já concluídas: '+(Object.keys(d).join(', ')||'nenhuma')+'.';
 return txt;
}

/* ---------- chamada com streaming ---------- */
function ask(messages,opt,onText){
 opt=opt||{};
 var body={model:MODEL,max_tokens:opt.max||16000,system:system(),messages:messages,
  thinking:{type:'adaptive',block_binding:{prefix_mismatch_behavior:'drop_block'}},
  output_config:Object.assign({effort:opt.effort||'low'},opt.format?{format:opt.format}:{}),
  betas:['server-side-fallback-2026-07-01','thinking-binding-controls-2026-08-01'],fallbacks:'default'};
 var st=cli().beta.messages.stream(body);
 if(onText)st.on('text',function(t){onText(t)});
 return st.finalMessage().then(function(m){
  if(m.stop_reason==='refusal')throw new Error('refusal');
  return m;
 });
}
function errMsg(e){
 var A=window.Anthropic;
 if(e&&e.message==='sdk')return 'O módulo de IA não carregou. Atualize o app.';
 if(e&&e.message==='refusal')return 'A Mila não pode responder a esse pedido. Tente reformular.';
 if(A&&e instanceof A.AuthenticationError)return 'A chave da API foi recusada. Confira em Configurações › IA.';
 if(A&&e instanceof A.PermissionDeniedError)return 'Essa chave não tem permissão para o modelo. Confira sua conta na Anthropic.';
 if(A&&e instanceof A.RateLimitError)return 'Muitas perguntas seguidas ou limite da conta atingido. Espere um pouco.';
 if(A&&e instanceof A.APIConnectionError)return 'Sem conexão com a internet agora.';
 if(A&&e instanceof A.APIError&&/credit|billing/i.test(e.message||''))return 'Sua conta da Anthropic está sem créditos.';
 if(A&&e instanceof A.APIError)return 'A API respondeu com erro ('+(e.status||'?')+'). Tente de novo.';
 return 'Algo deu errado: '+(e&&e.message||e);
}
function textOf(m){return (m.content||[]).filter(function(b){return b.type==='text'}).map(function(b){return b.text}).join('')}

/* ---------- markdown simples para a resposta ---------- */
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var TX=(window.CONTEUDO&&CONTEUDO.tx)||[];
function inl(s){
 s=esc(s);
 s=s.replace(/`([^`]+)`/g,function(m,c){var t=c.replace(/^\/[no]/,'');return TX.indexOf(t)>=0?'<button class="tx" data-tx="'+t+'">'+c+'</button>':'<code>'+c+'</code>'});
 s=s.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<i>$2</i>');
 return s;
}
function md(t){
 var L=String(t||'').split('\n'),o='',list=null;
 var close=function(){if(list){o+='</'+list+'>';list=null}};
 L.forEach(function(l){
  var m;
  if((m=l.match(/^\s*[-*•]\s+(.*)/))){if(list!=='ul'){close();o+='<ul>';list='ul'}o+='<li>'+inl(m[1])+'</li>';return}
  if((m=l.match(/^\s*\d+[.)]\s+(.*)/))){if(list!=='ol'){close();o+='<ol>';list='ol'}o+='<li>'+inl(m[1])+'</li>';return}
  close();
  if((m=l.match(/^#{1,4}\s+(.*)/))){o+='<h4>'+inl(m[1])+'</h4>';return}
  if(l.trim())o+='<p>'+inl(l)+'</p>';
 });
 close();return o;
}

/* ---------- telas ---------- */
var ctx=null,busy=false;
var ABAS=[['chat','💬','Conversar'],['erro','🚨','Explicar erro'],['avaliar','📝','Avaliar resolução'],['pratica','🎲','Gerar prática']];
function tabs(cur){return '<div class="ia-tabs">'+ABAS.map(function(a){return '<a href="#/mila/'+a[0]+'" class="'+(a[0]===cur?'on':'')+'"><span>'+a[1]+'</span>'+a[2]+'</a>'}).join('')+'</div>'}
function semChave(){
 return '<div class="ia-hero">'+(window.Mascote?Mascote.svg('oi',96):'')+'<div><h2>Pergunte à Mila</h2><p>Tire dúvidas de MM, cole um erro de ticket para ela explicar, peça avaliação da sua resolução e gere chamados novos para treinar.</p></div></div>'+
 '<div class="card"><b>Para ligar (uma vez só)</b><ol class="muted" style="padding-left:20px;margin:8px 0">'+
 '<li>Entre no Console da Anthropic e crie uma chave em <b>API Keys</b> (precisa ter créditos na conta).</li><li>Copie a chave (começa com <code>sk-ant-</code>) e cole abaixo.</li></ol>'+
 '<a class="btn3d ghost w" href="https://console.anthropic.com/settings/keys" target="_blank">Abrir o Console da Anthropic</a>'+
 '<input id="iakey" class="ia-in" placeholder="Cole a chave aqui" autocomplete="off" autocapitalize="off" spellcheck="false">'+
 '<button class="btn3d w" id="iaok">Ligar a Mila</button>'+
 '<p class="muted">A chave fica só neste aparelho (não vai para o GitHub nem para a sincronização). O custo é por uso, na sua conta: uma conversa curta costuma sair por centavos.</p></div>';
}
function bindChave(){
 var b=document.getElementById('iaok');if(!b)return;
 b.onclick=function(){var v=document.getElementById('iakey').value.trim();if(!/^sk-ant-/.test(v))return ctx.toast('Essa não parece uma chave da API (começa com sk-ant-).');
  b.disabled=true;b.textContent='Conferindo…';localStorage.setItem(K.key,v);
  cli().models.retrieve(MODEL).then(function(){ctx.toast('Mila ligada! ✨');route(['mila','chat'])}).catch(function(e){localStorage.removeItem(K.key);b.disabled=false;b.textContent='Ligar a Mila';ctx.toast(errMsg(e),null,null,7000)});
 };
}
function shell(cur,inner){
 ctx.header('Mila','IA · Claude',true);ctx.nav('mila');
 ctx.view.innerHTML=key()?tabs(cur)+inner:semChave();
 bindChave();
}
/* conversa */
function chat(){
 var hist=get(K.chat,[]);
 var sug=['Qual a diferença entre GR/IR e conta de estoque?','Como eu investigo um erro M7 021 num ticket?','O que muda no pedido de compra com IBS e CBS?','Me explica a aula em que eu estou com um exemplo de ticket'];
 var h='<div class="ia-chat" id="iachat">';
 if(!hist.length)h+='<div class="ia-msg mila"><div class="ia-av">'+(window.Mascote?Mascote.svg('oi',40):'')+'</div><div class="ia-b"><p>Oi, Arthur! Pode perguntar qualquer coisa de MM, suporte ou da reforma. Eu sei em que aula você está.</p></div></div>'+
  '<div class="ia-sug">'+sug.map(function(s){return '<button>'+esc(s)+'</button>'}).join('')+'</div>';
 hist.forEach(function(m){if(m.role==='user')h+=bubble('user',textOf(m));else if(m.role==='assistant')h+=bubble('mila',textOf(m))});
 h+='</div><div class="ia-bar"><textarea id="iaq" rows="1" placeholder="Pergunte à Mila…"></textarea><button id="iasend" aria-label="Enviar">➤</button></div>'+
  (hist.length?'<button class="ia-clear" id="iaclr">Começar conversa nova</button>':'');
 shell('chat',h);if(!key())return;
 var q=document.getElementById('iaq'),s=document.getElementById('iasend');
 q.oninput=function(){q.style.height='auto';q.style.height=Math.min(140,q.scrollHeight)+'px'};
 s.onclick=function(){send(q.value)};
 q.onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send(q.value)}};
 ctx.view.querySelectorAll('.ia-sug button').forEach(function(b){b.onclick=function(){send(b.textContent)}});
 var c=document.getElementById('iaclr');if(c)c.onclick=function(){put(K.chat,[]);localStorage.removeItem(K.chat+'-ctx');chat()};
 scrollEnd();
}
function bubble(role,text){
 if(role==='user')return '<div class="ia-msg eu"><div class="ia-b">'+esc(text).replace(/\n/g,'<br>')+'</div></div>';
 return '<div class="ia-msg mila"><div class="ia-av">'+(window.Mascote?Mascote.svg('feliz',40):'')+'</div><div class="ia-b">'+md(text)+'</div></div>';
}
/* histórico só cresce no fim (o raciocínio salvo continua válido); se passar de 40, corta o começo e tira os blocos de raciocínio */
function trim(h){
 if(h.length<=40)return h;
 var i=h.length-30;while(i<h.length&&h[i].role!=='user')i++;
 return h.slice(i).map(function(m){return m.role==='assistant'?{role:'assistant',content:m.content.filter(function(b){return b.type==='text'})}:m});
}
function scrollEnd(){setTimeout(function(){window.scrollTo(0,document.documentElement.scrollHeight)},30)}
function send(text){
 text=String(text||'').trim();if(!text||busy)return;busy=true;
 var hist=get(K.chat,[]),box=document.getElementById('iachat');
 var sg=ctx.view.querySelector('.ia-sug');if(sg)sg.remove();
 box.insertAdjacentHTML('beforeend',bubble('user',text)+'<div class="ia-msg mila" id="iacur"><div class="ia-av">'+(window.Mascote?Mascote.svg('pensando',40):'')+'</div><div class="ia-b"><span class="ia-dots"><i></i><i></i><i></i></span></div></div>');
 document.getElementById('iaq').value='';scrollEnd();
 /* contexto da tela vai como mensagem de sistema no fim (não quebra o cache do início da conversa) */
 var cp=ctxPage(),turn=[{role:'user',content:[{type:'text',text:text}]}];
 if(cp!==get(K.chat+'-ctx',''))turn.push({role:'system',content:'Contexto atual do app (não mencione que recebeu isto):\n'+cp});
 var msgs=hist.concat(turn);
 var acc='',cur=document.querySelector('#iacur .ia-b');
 ask(msgs,{effort:'low'},function(t){acc+=t;cur.innerHTML=md(acc);}).then(function(m){
  hist=hist.concat(turn,[{role:'assistant',content:m.content}]);
  if(turn[1])put(K.chat+'-ctx',cp);
  put(K.chat,trim(hist));
  cur.innerHTML=md(textOf(m));document.getElementById('iacur').removeAttribute('id');
  if(window.Gami)Gami.addXP(2,'mila');
 }).catch(function(e){cur.innerHTML='<p class="ia-err">'+esc(errMsg(e))+'</p>';document.getElementById('iacur').removeAttribute('id')})
 .then(function(){busy=false;scrollEnd()});
}
/* explicar erro */
function erro(){
 shell('erro','<div class="card"><b>Cole a mensagem de erro ou o texto do ticket</b><p class="muted">Tire nome de cliente, CNPJ, pessoas e valores reais antes. Se tiver, inclua transação, número da mensagem (ex.: M7 021) e o que o usuário fez.</p>'+
  '<textarea id="iaerr" class="ia-in" rows="6" placeholder="Ex.: Na MIGO, ao lançar a entrada do pedido, aparece: Déficit de EM estoque de utilização livre PAR-M8 1100 0001 (M7 021)"></textarea>'+
  '<button class="btn3d w" id="iago">🚨 Explicar</button></div><div id="iares"></div>');
 if(!key())return;
 document.getElementById('iago').onclick=function(){
  var t=document.getElementById('iaerr').value.trim();if(!t)return ctx.toast('Cole o erro primeiro.');
  run('Analise este erro/ticket de SAP como faria uma engenheira de suporte L3/L4 de MM. Responda nesta estrutura, em títulos curtos: **O que significa** (em linguagem simples), **Causas mais prováveis** (da mais comum para a menos), **Onde verificar** (transações e tabelas, com o que olhar em cada uma), **Perguntas para o usuário**, **Como treinar isso no simulador do app**.\n\n<ticket>\n'+t+'\n</ticket>',{effort:'medium'},'erro');
 };
}
/* avaliar resolução */
function avaliar(n){
 var C=window.CONTEUDO,al=null;C.course.modules.forEach(function(m){m.lessons.forEach(function(l){if(l.ticket&&String(l.n)===String(n))al=l})});
 var opts='<option value="">Outro chamado (descrevo abaixo)</option>';C.course.modules.forEach(function(m){m.lessons.forEach(function(l){if(l.ticket)opts+='<option value="'+l.n+'"'+(al&&al.n===l.n?' selected':'')+'>Aula '+l.n+' · '+esc(l.ticket.id)+'</option>'})});
 shell('avaliar','<div class="card"><b>Chamado</b><select id="iatk" class="ia-in">'+opts+'</select><div id="iatkt" class="muted"></div>'+
  '<textarea id="iactx" class="ia-in" rows="3" placeholder="Se for outro chamado, descreva aqui o que foi pedido." '+(al?'hidden':'')+'></textarea>'+
  '<b>Sua resolução</b><textarea id="iasol" class="ia-in" rows="7" placeholder="Escreva como você investigaria e resolveria: o que olharia primeiro, em quais transações e tabelas, qual a causa e o que responderia ao usuário."></textarea>'+
  '<button class="btn3d w" id="iago">📝 Pedir avaliação</button></div><div id="iares"></div>');
 if(!key())return;
 var sel=document.getElementById('iatk'),tt=document.getElementById('iatkt'),cx=document.getElementById('iactx');
 var show=function(){var l=null;C.course.modules.forEach(function(m){m.lessons.forEach(function(x){if(String(x.n)===sel.value)l=x})});
  tt.innerHTML=l?'“'+esc(l.ticket.txt)+'”':'';cx.hidden=!!l;return l};
 sel.onchange=show;show();
 document.getElementById('iago').onclick=function(){
  var l=show(),sol=document.getElementById('iasol').value.trim();if(!sol)return ctx.toast('Escreva sua resolução primeiro.');
  var tk=l?('Chamado '+l.ticket.id+' (prioridade '+l.ticket.prio+', aberto por '+l.ticket.who+'): '+l.ticket.txt+'\n\nResolução de referência do curso (não mostre inteira, use para avaliar):\n'+(function(){var d=document.createElement('div');d.innerHTML=l.resolucao||'';return d.textContent})()):cx.value.trim();
  if(!tk)return ctx.toast('Descreva o chamado.');
  run('Avalie a resolução que o Arthur escreveu para este chamado, como uma engenheira sênior revisando o trabalho de alguém em treinamento. Seja honesta e construtiva. Responda com: **Nota: X/10** na primeira linha, depois **O que ficou bom**, **O que faltou ou está errado**, **Como um L4 responderia** (resposta curta e profissional ao usuário) e **Próximo passo de estudo**.\n\n<chamado>\n'+tk+'\n</chamado>\n\n<resolucao_do_arthur>\n'+sol+'\n</resolucao_do_arthur>',{effort:'medium'},'avaliar');
 };
}
function run(prompt,opt,kind){
 if(busy)return;busy=true;var out=document.getElementById('iares'),b=document.getElementById('iago');b.disabled=true;
 out.innerHTML='<div class="card ia-out"><div class="ia-oh">'+(window.Mascote?Mascote.svg('pensando',48):'')+'<b>A Mila está pensando…</b></div><div class="ia-ob"><span class="ia-dots"><i></i><i></i><i></i></span></div></div>';
 var body=out.querySelector('.ia-ob'),acc='';
 ask([{role:'user',content:prompt},{role:'system',content:'Contexto atual do app:\n'+ctxPage()}],opt,function(t){acc+=t;body.innerHTML=md(acc)}).then(function(m){
  body.innerHTML=md(textOf(m));out.querySelector('.ia-oh').innerHTML=(window.Mascote?Mascote.svg('feliz',48):'')+'<b>Pronto!</b>';
  if(window.Gami)Gami.addXP(kind==='avaliar'?15:5,'mila');
 }).catch(function(e){body.innerHTML='<p class="ia-err">'+esc(errMsg(e))+'</p>'}).then(function(){busy=false;b.disabled=false});
}
/* gerar prática */
var SCHEMA={type:'object',additionalProperties:false,required:['titulo','prioridade','aberto_por','chamado','pistas','transacoes','resolucao','quiz'],properties:{
 titulo:{type:'string'},prioridade:{type:'string',enum:['Baixa','Média','Alta','Crítica']},aberto_por:{type:'string'},chamado:{type:'string'},
 pistas:{type:'array',items:{type:'string'}},transacoes:{type:'array',items:{type:'string'}},resolucao:{type:'string'},
 quiz:{type:'array',items:{type:'object',additionalProperties:false,required:['pergunta','opcoes','certa','explicacao'],properties:{pergunta:{type:'string'},opcoes:{type:'array',items:{type:'string'}},certa:{type:'integer'},explicacao:{type:'string'}}}}}};
function pratica(){
 var C=window.CONTEUDO,saved=get(K.prat,[]);
 var opts='<option value="estudado">Do que eu já estudei</option>';C.course.modules.forEach(function(m){opts+='<option value="m'+m.n+'">Módulo '+m.n+' · '+esc(m.title)+'</option>'});
 var h='<div class="card"><b>Gerar um chamado novo para treinar</b><p class="muted">A Mila cria um ticket no estilo da Rimini, com pistas, resolução e 3 perguntas. Dá para resolver no simulador.</p>'+
  '<select id="iatema" class="ia-in">'+opts+'</select>'+
  '<div class="seg" id="ianiv" style="margin:8px 0"><button data-v="fácil">Fácil</button><button data-v="médio" class="on">Médio</button><button data-v="difícil">Difícil</button></div>'+
  '<button class="btn3d w" id="iago">🎲 Gerar chamado</button></div><div id="iares"></div>';
 if(saved.length){h+='<h3 class="mod">Gerados antes</h3><div class="list">';saved.slice().reverse().forEach(function(p,i){h+='<a class="li" href="#/mila/pratica/'+(saved.length-1-i)+'"><span class="n">🎫</span><span class="t"><b>'+esc(p.titulo)+'</b><small>'+esc(p.prioridade)+' · '+esc(p.tema||'')+'</small></span><span class="ch">›</span></a>'});h+='</div>'}
 shell('pratica',h);if(!key())return;
 var niv='médio';document.getElementById('ianiv').onclick=function(e){var b=e.target.closest('button');if(!b)return;niv=b.dataset.v;this.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)})};
 document.getElementById('iago').onclick=function(){
  if(busy)return;busy=true;var b=this;b.disabled=true;b.textContent='Gerando…';
  var sel=document.getElementById('iatema'),tema=sel.options[sel.selectedIndex].text,v=sel.value,base='';
  if(v==='estudado'){var d=get('tmm-done',{});base='Use os temas das aulas já concluídas: '+(Object.keys(d).join(', ')||'Módulo 1')+'.'}
  else{var m=C.course.modules.filter(function(x){return 'm'+x.n===v})[0];base='Tema: Módulo '+m.n+' ('+m.title+'), aulas: '+m.lessons.map(function(l){return l.n+'. '+l.title}).join('; ')+'.'}
  var out=document.getElementById('iares');out.innerHTML='<div class="card ia-out"><div class="ia-oh">'+(window.Mascote?Mascote.svg('pensando',48):'')+'<b>Montando um chamado…</b></div><span class="ia-dots"><i></i><i></i><i></i></span></div>';
  ask([{role:'user',content:'Crie um chamado de suporte SAP MM fictício, realista, no estilo dos tickets que o time L4 da Rimini Street recebe, nível '+niv+'. '+base+
   ' Use os dados fictícios do simulador do app (empresa 1000, centros 1100/1200, depósito 0001, material PAR-M8, fornecedor 200150, pedidos 45000004xx) e nunca dados reais. O campo "chamado" é o texto que o usuário de negócio escreveu. "pistas" são 2 a 4 dicas progressivas. "transacoes" são códigos de transação sem barra. "resolucao" explica a causa e os passos, em markdown curto. "quiz" tem exatamente 3 perguntas com 4 opções cada e "certa" é o índice (0 a 3) da opção correta.'}],
   {effort:'medium',format:{type:'json_schema',schema:SCHEMA}}).then(function(m){
    var p=JSON.parse(textOf(m));p.tema=tema;p.at=Date.now();var s=get(K.prat,[]);s.push(p);put(K.prat,s.slice(-30));
    if(window.Gami)Gami.addXP(5,'mila');location.hash='#/mila/pratica/'+(get(K.prat,[]).length-1);
   }).catch(function(e){out.innerHTML='<div class="card"><p class="ia-err">'+esc(errMsg(e))+'</p></div>'}).then(function(){busy=false;b.disabled=false;b.textContent='🎲 Gerar chamado'});
 };
}
function verPratica(i){
 var p=get(K.prat,[])[+i];if(!p)return pratica();
 ctx.header('Chamado gerado',p.tema||'',true);ctx.nav('mila');
 var h='<div class="card ia-tk"><div class="ia-tkh"><b>🎫 '+esc(p.titulo)+'</b><span class="ia-pr p'+['Baixa','Média','Alta','Crítica'].indexOf(p.prioridade)+'">'+esc(p.prioridade)+'</span></div><small class="muted">Aberto por: '+esc(p.aberto_por)+'</small><p class="ia-q">“'+esc(p.chamado)+'”</p>'+
  '<div class="fl-links">'+(p.transacoes||[]).map(function(t){t=String(t).replace(/^\/[no]/,'').toUpperCase();return TX.indexOf(t)>=0?'<button class="tx" data-tx="'+esc(t)+'">'+esc(t)+'</button>':'<code>'+esc(t)+'</code>'}).join(' ')+'</div></div>';
 (p.pistas||[]).forEach(function(x,k){h+='<details class="card ia-pista"><summary>💡 Pista '+(k+1)+'</summary><div>'+md(x)+'</div></details>'});
 h+='<details class="card ia-pista"><summary>🔎 Resolução</summary><div class="prose">'+md(p.resolucao)+'</div></details>';
 h+='<h3 class="mod">Quiz</h3>';
 (p.quiz||[]).forEach(function(q,k){h+='<div class="card ia-qz" data-k="'+k+'"><b>'+(k+1)+'. '+esc(q.pergunta)+'</b><div class="qz-ops">'+(q.opcoes||[]).map(function(o,j){return '<button class="qz-op" data-j="'+j+'"><i>'+'ABCD'[j]+'</i> '+esc(o)+'</button>'}).join('')+'</div><div class="ia-exp" hidden></div></div>'});
 h+='<p><a class="btn3d ghost w" href="#/mila/pratica">Gerar outro</a></p>';
 ctx.view.innerHTML=h;
 ctx.view.querySelectorAll('.ia-qz').forEach(function(c){var q=p.quiz[+c.dataset.k];c.querySelectorAll('.qz-op').forEach(function(b){b.onclick=function(){
  if(c.dataset.done)return;c.dataset.done=1;var j=+b.dataset.j,ok=j===q.certa;
  b.classList.add(ok?'good':'bad');c.querySelectorAll('.qz-op')[q.certa].classList.add('good');
  var ex=c.querySelector('.ia-exp');ex.hidden=false;ex.className='qz-fb '+(ok?'ok':'no');ex.innerHTML=(ok?'<b>Isso!</b> ':'<b>Quase.</b> ')+inl(q.explicacao);
  if(ok&&window.Gami)Gami.addXP(10,'quiz');
 }})});
}
function route(h,c){
 if(c)ctx=c;
 var sub=h[1]||'chat';
 if(sub==='erro')return erro();
 if(sub==='avaliar')return avaliar(h[2]);
 if(sub==='pratica')return h[2]!=null?verPratica(h[2]):pratica();
 return chat();
}
/* configurações › IA */
function cfgCard(){
 var k=key();
 return '<div class="card"><b>Chave da API do Claude</b><p class="muted">'+(k?'Ligada: '+esc(k.slice(0,10))+'…'+esc(k.slice(-4))+'. Fica só neste aparelho.':'Ainda não ligada.')+'</p>'+
  (k?'<button class="btn3d red w" id="iaoff">Remover chave</button>':'<a class="btn3d w" href="#/mila">Ligar a Mila</a>')+'</div>'+
  '<div class="card"><b>O que a Mila sabe sobre você</b><p class="muted">Vai junto em toda conversa. Edite à vontade (sem dados de clientes).</p><textarea id="iaperf" class="ia-in" rows="7">'+esc(perfil())+'</textarea><button class="btn3d ghost w" id="iaps">Salvar</button></div>'+
  '<div class="card"><b>Histórico</b><p class="muted">'+get(K.chat,[]).filter(function(m){return m.role==='user'}).length+' perguntas na conversa · '+get(K.prat,[]).length+' chamados gerados.</p><button class="btn3d ghost w" id="iahc">Apagar conversa</button></div>'+
  '<p class="muted">Modelo: Claude Opus 5.5 (Anthropic). As perguntas vão direto do aparelho para a API da Anthropic com a sua chave.</p>';
}
function bindCfg(){
 var o=document.getElementById('iaoff');if(o)o.onclick=function(){ctx.toast('Remover a chave deste aparelho?','Remover',function(){localStorage.removeItem(K.key);client=null;window.dispatchEvent(new HashChangeEvent('hashchange'))},6000)};
 var s=document.getElementById('iaps');if(s)s.onclick=function(){var v=document.getElementById('iaperf').value.trim();if(v&&v!==PERFIL_PADRAO)localStorage.setItem(K.perfil,v);else localStorage.removeItem(K.perfil);ctx.toast('Perfil salvo.')};
 var hc=document.getElementById('iahc');if(hc)hc.onclick=function(){put(K.chat,[]);localStorage.removeItem(K.chat+'-ctx');ctx.toast('Conversa apagada.');window.dispatchEvent(new HashChangeEvent('hashchange'))};
}
window.IA={route:route,cfgCard:cfgCard,bindCfg:function(c){ctx=c;bindCfg()},contexto:{},
 lastTx:function(t){localStorage.setItem(K.lastTx,JSON.stringify(t))},on:function(){return !!key()},md:md};
/* app.js roda a primeira rota antes deste arquivo carregar */
if(/^#\/mila/.test(location.hash))window.dispatchEvent(new HashChangeEvent('hashchange'));
var fab=document.getElementById('milafab');if(fab&&window.Mascote)fab.innerHTML=Mascote.svg('oi',54);if(fab)fab.hidden=/^#\/(mila|sim)/.test(location.hash);
})();
