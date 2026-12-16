/* Camada do app sobre o simulador: teclas F no rodapé, zoom, roteiro lateral e comandos vindos do curso. */
(function(){
 var inApp = window.parent !== window || /[?&]app=1/.test(location.search);
 if(!inApp) return;
 document.documentElement.classList.add('in-app');
 var ws=document.querySelector('.ws'), win=document.getElementById('win'), guide=document.getElementById('guide');
 var KB=44, LS='tmm-sim-zoom';
 var factor=parseFloat(localStorage.getItem(LS)||'1')||1;
 var MK='tmm-sim-mode';
 function phone(){return Math.min(screen.width,screen.height)<700&&('ontouchstart' in window||navigator.maxTouchPoints>0)}
 var mode=localStorage.getItem(MK)||(phone()?'mob':'classic');
 document.documentElement.classList.toggle('mob',mode==='mob');
 function layout(){
  var vw=window.innerWidth, vh=window.innerHeight-KB;
  if(mode==='mob'){var zm=Math.max(0.7,Math.min(1.6,factor));ws.style.zoom=zm;ws.style.width=(vw/zm)+'px';ws.style.height=(vh/zm)+'px';win.style.width=(vw/zm)+'px';win.style.height=(vh/zm)+'px';return}
  var base=Math.min(1, vw/1000);
  var portrait=vh>vw;
  if(portrait) base=Math.max(base,0.62);
  var z=Math.max(0.35,Math.min(2,base*factor));
  var w=Math.max(1000, vw/z);
  ws.style.zoom=z;
  ws.style.width=(vw/z)+'px'; ws.style.height=(vh/z)+'px';
  win.style.width=Math.max(1000,(vw/z))+'px';
  win.style.height=Math.max(420,(vh/z))+'px';
 }
 window.addEventListener('resize',layout);
 function key(k,shift){
  var t=document.activeElement&&document.activeElement!==document.body?document.activeElement:win;
  t.dispatchEvent(new KeyboardEvent('keydown',{key:k,shiftKey:!!shift,bubbles:true,cancelable:true}));
 }
 var kb=document.createElement('div'); kb.id='appkb';
 var keys=[['X','‹ Sair'],['P','Passos'],['Enter','Enter'],['F1','F1'],['F3','F3 Voltar'],['F4','F4'],['F8','F8 Exec.'],['F12','F12'],['S','Gravar'],['G','Roteiro'],['M','modo'],['-','A−'],['+','A+'],['R','⟳']];
 keys.forEach(function(k){
  if(k[0]==='S')kb.appendChild(Object.assign(document.createElement('span'),{className:'gap'}));
  var b=document.createElement('button'); b.textContent=k[1]; b.dataset.k=k[0];
  b.addEventListener('pointerdown',function(e){e.preventDefault()});
  b.addEventListener('mousedown',function(e){e.preventDefault()});
  b.addEventListener('click',function(){
   var c=k[0];
   if(c==='X'||c==='P'||c==='R'){parent.postMessage({app:c},'*');return}
   if(c==='M'){setMode(mode==='mob'?'classic':'mob');return}
   if(c==='G'){guide.classList.toggle('open');b.classList.toggle('on',guide.classList.contains('open'));return}
   if(c==='+'||c==='-'){factor=Math.max(0.5,Math.min(2.5,factor*(c==='+'?1.15:1/1.15)));localStorage.setItem(LS,factor);layout();return}
   if(c==='S'){var s=document.getElementById('i-save');if(s)s.click();return}
   if(c==='Enter'){var a=document.activeElement;if(a&&a.id==='cmd'){key('Enter');return}var o=document.getElementById('okb');if(o){o.click();return}}
   key(c);
  });
  kb.appendChild(b);
 });
 document.body.appendChild(kb);
 function setMode(m){mode=m;localStorage.setItem(MK,m);document.documentElement.classList.toggle('mob',m==='mob');kb.querySelector('[data-k=M]').textContent=m==='mob'?'🖥 Clássico':'📱 Celular';label();layout();try{parent.postMessage({app:'mode',mode:m},'*')}catch(e){}}
 kb.querySelector('[data-k=M]').textContent=mode==='mob'?'🖥 Clássico':'📱 Celular';
 /* rótulos das colunas nos cartões das grades */
 function label(){
  if(mode!=='mob')return;
  document.querySelectorAll('table.g').forEach(function(t){
   var hs=[].map.call(t.querySelectorAll('thead th'),function(th){return th.textContent.replace(/[▲▼]/g,'').trim()});
   t.querySelectorAll('tbody tr, tfoot tr').forEach(function(tr){[].forEach.call(tr.children,function(td,i){if(hs[i]&&!td.dataset.l)td.dataset.l=hs[i]})});
  });
 }
 new MutationObserver(function(){label()}).observe(win,{childList:true,subtree:true});
 label();
 /* mensagem da barra de status: botão × e some sozinha (erro fica mais tempo) */
 (function(){
  var m=document.getElementById('msg'), x=document.createElement('button'), t=null;
  x.id='msgx'; x.type='button'; x.textContent='×'; x.title='Fechar mensagem'; x.hidden=true;
  x.addEventListener('mousedown',function(e){e.preventDefault()});
  m.parentNode.insertBefore(x,m.nextSibling);
  function clear(){clearTimeout(t);m.className='';m.innerHTML='';x.hidden=true;try{window.__ev('curMsg=null')}catch(e){}}
  x.addEventListener('click',function(e){e.stopPropagation();clear()});
  new MutationObserver(function(){
   var on=!!m.textContent.trim(); x.hidden=!on; clearTimeout(t);
   if(on) t=setTimeout(clear, m.classList.contains('E')?15000:7000);
  }).observe(m,{childList:true,subtree:true,characterData:true});
 })();
 kb.querySelector('[data-k=S]').title='Gravar (Ctrl+S): salva o documento da transação aberta, como o disquete do SAP. No menu inicial não há nada para gravar.';
 kb.querySelector('[data-k=G]').title='Mostra ou esconde o roteiro de exercícios';
 /* no celular um toque na mensagem abre o texto explicativo (no GUI é duplo clique) */
 /* menus do cabeçalho no celular (ver sim-app.css): posição logo abaixo da barra e submenus por toque */
 var mb=document.getElementById('mb');
 if(mb)mb.addEventListener('click',function(e){
  if(mode!=='mob')return;
  var smb=e.target.closest('.smb');
  if(smb){var sm=smb.parentElement,o=sm.classList.contains('op');[].forEach.call(sm.parentElement.children,function(x){x.classList&&x.classList.remove('op')});if(!o)sm.classList.add('op');return}
  var zm=parseFloat(ws.style.zoom)||1;
  win.style.setProperty('--mbb',(mb.getBoundingClientRect().bottom/zm)+'px');
  mb.querySelectorAll('.sm.op').forEach(function(x){x.classList.remove('op')});
 });
 document.getElementById('msg').addEventListener('click',function(){if(mode==='mob'&&this.ondblclick)this.ondblclick()});
 guide.addEventListener('click',function(e){if(e.target.closest('[data-g]')){guide.classList.remove('open');kb.querySelector('[data-k=G]').classList.remove('on')}});
 window.addEventListener('message',function(e){
  var d=e.data||{};
  try{
   if(d.cmd==='go'&&/^[A-Z0-9_]+$/.test(d.tx)){window.__ev('closePop();clean();go('+JSON.stringify(d.tx)+')');}
   else if(d.cmd==='theme'){var b=document.querySelector('.top .th [data-th="'+d.t+'"]');if(b)b.click();}
   else if(d.cmd==='guide'){guide.classList.add('open')}
   else if(d.cmd==='layout'){layout()}
   else if(d.cmd==='mode'){setMode(d.mode)}
   else if(d.cmd==='appbar'){var pb=kb.querySelector('[data-k=P]');pb.hidden=!d.steps;if(d.steps)pb.textContent=d.steps}
  }catch(err){console.error(err)}
 });
 window.appBack=function(){if(guide.classList.contains('open')){guide.classList.remove('open');return true}var o=document.getElementById('ovl');if(o&&!o.hidden){key('F12');return true}return false};
 layout(); setTimeout(layout,300);
 try{parent.postMessage({sim:'ready'},'*')}catch(e){}
})();
