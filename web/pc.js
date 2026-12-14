/* ===== Versão para computador =====
   Em tela larga (navegador do PC) liga html.pc: barra lateral à esquerda no lugar das abas de baixo,
   coluna lateral na Trilha (dica da Mila + Hoje) e atalhos de teclado. No celular nada muda. */
(function(){
var de=document.documentElement,A=window.AndroidApp||null,nav=document.getElementById('nav'),view=document.getElementById('view');
function wide(){return !A&&window.innerWidth>=980}
function apply(){de.classList.toggle('pc',wide());rail()}
// logo no topo da barra lateral
var lg=document.createElement('a');lg.className='pc-logo';lg.href='#/curso';
lg.innerHTML='<img src="icon.png" alt=""><span>Treino MM</span>';nav.insertBefore(lg,nav.firstChild);
var ft=document.createElement('div');ft.className='pc-ft';ft.innerHTML='Atalhos: <kbd>1</kbd>–<kbd>5</kbd> abas · <kbd>/</kbd> busca';nav.appendChild(ft);
// coluna da direita na Trilha
function rail(){
 var hi=view.querySelector(':scope>.hi'),td=view.querySelector(':scope>.today'),r=view.querySelector(':scope>.pc-rail');
 if(!de.classList.contains('pc')){if(r){if(hi)view.insertBefore(hi,r);var t=r.querySelector('.today');if(t)view.insertBefore(t,r);r.remove()}return}
 if(!document.body.classList.contains('home'))return;
 var rhi=r&&r.querySelector('.hi'),rtd=r&&r.querySelector('.today');
 if(!hi&&!td)return;
 if(!r){r=document.createElement('aside');r.className='pc-rail';view.insertBefore(r,view.firstChild)}
 if(hi){if(rhi)rhi.remove();r.insertBefore(hi,r.firstChild)}
 if(td){if(rtd)rtd.remove();r.appendChild(td)}
}
new MutationObserver(function(){if(de.classList.contains('pc'))rail()}).observe(view,{childList:true});
addEventListener('resize',apply);apply();
// atalhos
var tabs=['curso','revisar','sim','provas','mais'];
document.addEventListener('keydown',function(e){
 if(!de.classList.contains('pc')||e.ctrlKey||e.metaKey||e.altKey||document.body.classList.contains('insim'))return;
 var t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;
 var n=+e.key;if(n>=1&&n<=5){location.hash='#/'+tabs[n-1];e.preventDefault();return}
 if(e.key==='/'){location.hash='#/consulta';e.preventDefault()}
});
})();
