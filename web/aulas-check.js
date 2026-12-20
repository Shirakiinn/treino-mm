/* Chamado da aula dentro do simulador: mostra o chamado da aula ativa e o fecha sozinho
   quando o estado do simulador mostra que o caso foi resolvido. Também abre transações com parâmetros (mapa). */
(function(){
'use strict';
var inApp = window.parent !== window || /[?&]app=1/.test(location.search);
if(!inApp) return;
function ev(c){return window.__ev(c)}
var Z=null;
function seedKeys(){if(Z)return Z;var z=ev('seed()');Z={};['po','md','iv','pr','vbak','likp','vbrk'].forEach(function(k){Z[k]=Object.keys(z[k]||{})});return Z}
function St(){return ev('S')}
function D(k){return !!St().done[k]}
function news(kind){var S=St(),sk=seedKeys()[kind]||[],o=S[kind]||{};return Object.keys(o).filter(function(n){return sk.indexOf(n)<0}).map(function(n){return [n,o[n]]})}
function md(f){return news('md').some(function(e){return (e[1].items||[]).some(function(x){return f(x,e[0])})})}
function po(f){return news('po').some(function(e){return f(e[1],e[0])})}
function iv(f){return news('iv').some(function(e){return f(e[1],e[0])})}
function pr(){return news('pr').length>0}
function mv(m){return md(function(x){return x.mov===m})}
/* o que fecha cada chamado; sem entrada = fechar na aula ("Marcar como resolvido") */
var CHECK={
 P1:function(){return D('fb03')},
 P2:function(){return D('fb03')},
 P3:function(){return D('mm03')},
 P5:function(){return D('j1b3n')},
 1:function(){return D('me23n')&&D('mmbe')},
 2:function(){return D('mmbe')&&D('me23n')},
 3:function(){return pr()&&po(function(d,n){return md(function(x){return x.po===n&&x.mov==='101'})&&iv(function(f){return f.po===n})})},
 4:function(){return D('mm01')&&D('mm02')},
 5:function(){return D('xk03')&&(D('bp')||D('xk01')||D('xk02'))},
 6:function(){return D('me13')&&(D('me11')||D('me12'))},
 7:function(){return D('me51n')&&D('me52n')},
 8:function(){return D('me21n')&&D('me22n')},
 '8B':function(){return D('cfg_V_T162')&&D('pricing')},
 '8C':function(){return D('mn04s')&&D('sostok')&&D('memasspo')},
 9:function(){return D('me33k')&&D('me21n')},
 10:function(){return D('me59n')},
 11:function(){return D('me29n')},
 '11B':function(){return D('rel_multi')},
 12:function(){return D('mrko')},
 13:function(){return D('mrp')&&D('md04')},
 '13B':function(){return D('mm02_mrp')&&D('md14')},
 14:function(){return D('m102')},
 15:function(){return D('mb21')&&D('m201')},
 16:function(){return D('m303')&&D('m305')},
 17:function(){return D('mi07')},
 18:function(){return D('mb5b')},
 19:function(){return D('mrbr')},
 20:function(){return D('mrrl')},
 21:function(){return D('mr21')&&D('ckm3')},
 '21B':function(){return Object.keys(St().done).some(function(k){return /^sv_|^miro_sv$/.test(k)})},
 22:function(){return D('j1b3n')&&D('j1btax')},
 '22B':function(){return D('nfigr')&&D('nfiev')},
 23:function(){return D('j1b3n')},
 '23B':function(){return D('j1btax')&&D('slg1')},
 '23C':function(){return ev('tlrOK()')&&Object.keys(St().nf).some(function(k){var n=St().nf[k];return k!=='4520'&&k!=='4521'&&!n.cbs0&&(n.items||[]).some(function(x){return x.mat==='CHP-AC2'})})},
 25:function(){return D('se16n')&&D('se11')},
 26:function(){return D('sm13')},
 27:function(){return D('se91')},
 28:function(){return D('stmsimp')},
 29:function(){return D('mr11')},
 30:function(){return ev("TICKETS.filter(function(t){return t.ok?t.ok():S.done['tk'+t.id]}).length")>=5},
 /* SD */
 S1:function(){return D('sdflow')},
 S2:function(){return D('se16_sd')},
 S3:function(){var S=St();return news('vbrk').some(function(e){var l=S.likp[e[1].ref];return l&&l.wbstk==='C'&&!e[1].canc})},
 S4:function(){return D('bpcus')||D('s4bpcus')||D('xd03')||D('vd03')},
 S5:function(){return D('se16_sd')},
 S6:function(){return D('vk11')},
 S7:function(){return D('sdref_ag')},
 S8:function(){return D('va02')},
 S9:function(){return D('vov8')},
 S10:function(){return D('sdinclog')&&D('v02')},
 S11:function(){return D('mmbe')&&news('vbak').length>0},
 S12:function(){return D('vk13')&&D('va03')},
 S13:function(){var S=St();return Object.keys(S.vbrk||{}).some(function(k){var b=S.vbrk[k];return b.ref==='80000502'&&!b.canc})},
 S14:function(){return D('vk11')},
 S15:function(){return D('vl01n')},
 S16:function(){return D('sdpgi')},
 S17:function(){return D('vl09')},
 S18:function(){var S=St();return Object.keys(S.likp||{}).some(function(k){return S.likp[k].vgbel==='10000116'})},
 S19:function(){return D('vofa')&&D('vf01')},
 S20:function(){var S=St();return Object.keys(S.vbrk||{}).some(function(k){var b=S.vbrk[k];return b.ref==='80000506'&&!b.canc})},
 S21:function(){var b=(St().vbrk||{})['90000702'];return !!b&&b.rfbsk==='C'},
 S22:function(){return D('sdg2')},
 S23:function(){return D('sdre')},
 S24:function(){var S=St();return news('vbrk').some(function(e){var d=S.vbak[e[1].so];return d&&d.auart==='KE'})},
 S25:function(){return D('sdtas')},
 S26:function(){return D('j1b3n')},
 S27:function(){return D('sdibsok')},
 S28:function(){return D('se16_sd')},
 S29:function(){return D('va05')&&D('sdflow')},
 S30:function(){return ev("TICKETS.filter(function(t){return /^INC00420/.test(t.id)&&t.ok&&t.ok()}).length")>=7}
};
window.__aulaCheck=CHECK;
var tk=null, chip=null, box=null, timer=null;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ensure(){
 if(chip)return;
 chip=document.createElement('button');chip.id='aulatk';chip.type='button';
 chip.addEventListener('click',function(){box.hidden=!box.hidden;draw()});
 box=document.createElement('div');box.id='aulatkb';box.hidden=true;
 document.body.appendChild(chip);document.body.appendChild(box);
}
function draw(){
 if(!tk){if(chip){chip.hidden=true;box.hidden=true}return}
 ensure();chip.hidden=false;
 var auto=!!CHECK[tk.n];
 chip.className=tk.ok?'ok':'';
 chip.textContent=(tk.ok?'✓ ':'🎫 ')+tk.id;
 box.innerHTML='<div class="h"><b>Chamado '+esc(tk.id)+'</b><span>'+(tk.ok?'resolvido':'aberto')+'</span><button type="button" aria-label="Fechar">✕</button></div>'+
  '<p class="w">Prioridade '+tk.prio+' · '+esc(tk.who)+'</p><p class="t">"'+esc(tk.txt)+'"</p>'+
  '<p class="w">'+(tk.ok?'Caso resolvido. Volte à aula para ver a resolução e fazer o quiz.':auto?'Resolva aqui no simulador: o chamado fecha sozinho quando o sistema mostrar o caso resolvido. Os passos estão em "Passos".':'Este chamado se resolve com a sua resposta: veja a resolução e marque como resolvido na aula.')+'</p>'+
  (parent!==window?'<button type="button" class="lv">🚪 Sair da missão e usar o simulador livre</button>':'');
 box.querySelector('button').onclick=function(){box.hidden=true};
 var lv=box.querySelector('.lv');if(lv)lv.onclick=function(){box.hidden=true;parent.postMessage({app:'livre'},'*')};
}
function test(){
 if(!tk||tk.ok||!CHECK[tk.n])return;
 var r=false;try{r=CHECK[tk.n]()}catch(e){}
 if(r){tk.ok=true;draw();box.hidden=false;
  try{ev("msg('S','Chamado "+tk.id+" resolvido')")}catch(e){}
  parent.postMessage({app:'tk',n:tk.n,id:tk.id},'*');}
}
window.addEventListener('message',function(e){
 var d=e.data||{};
 try{
  if(d.cmd==='aulatk'){tk=d.n==null?null:{n:d.n,id:d.id,prio:d.prio,who:d.who,txt:d.txt,ok:!!d.ok};draw();clearInterval(timer);if(tk&&!tk.ok&&CHECK[tk.n])timer=setInterval(test,1500);test()}
  else if(d.cmd==='go2'&&/^[A-Z0-9_]+$/.test(d.tx)){ev('closePop();clean();go('+JSON.stringify(d.tx)+','+JSON.stringify(d.o||{})+')')}
 }catch(err){console.error(err)}
});
var css=document.createElement('style');css.textContent=
 '#aulatk{position:fixed;right:8px;bottom:84px;z-index:60;border:0;border-radius:18px;padding:7px 12px;font:600 13px system-ui,sans-serif;background:#e9730c;color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25)}'+
 '#aulatk.ok{background:#2b7c2b}'+
 '#aulatkb{position:fixed;right:8px;bottom:124px;z-index:61;width:min(340px,calc(100vw - 16px));background:#fff;color:#222;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.3);padding:10px 12px;font:14px/1.4 system-ui,sans-serif}'+
 '#aulatkb .h{display:flex;gap:8px;align-items:center}#aulatkb .h span{font-size:12px;color:#666;flex:1}#aulatkb .h button{border:0;background:none;font-size:16px}'+
 '#aulatkb .lv{display:block;width:100%;margin-top:4px;border:1px solid #c9d3dd;background:#f3f6f9;color:#1d2d3e;border-radius:10px;padding:8px;font:600 13px system-ui,sans-serif}'+
 '#aulatkb .w{color:#555;font-size:12.5px;margin:6px 0}#aulatkb .t{margin:6px 0;font-style:italic}';
document.head.appendChild(css);
})();
