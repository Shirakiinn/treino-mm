/* Telas da conta: #/conta (entrar, criar conta, conta conectada) e #/entrar-app
   (página no navegador que faz o login do Google para o app Android e devolve pelo link treinomm://login). */
(function(){
'use strict';
var C=window.Conta,S=window.Sync;if(!C)return;
function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var GLOGO='<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
var css=document.createElement('style');css.textContent=
 '.acc-in{width:100%;margin:0 0 10px;padding:13px 12px;border:2px solid var(--line);border-radius:12px;font:16px inherit;font-family:inherit;background:var(--card);color:var(--ink);box-sizing:border-box}'+
 '.acc-in:focus{outline:none;border-color:var(--pri,#1f9cf0)}'+
 '.acc-g{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:13px;border:2px solid var(--line);border-bottom-width:4px;border-radius:14px;background:var(--card);color:var(--ink);font:700 16px inherit;font-family:inherit;cursor:pointer}'+
 '.acc-g:active{transform:translateY(2px);border-bottom-width:2px}'+
 '.acc-or{display:flex;align-items:center;gap:10px;margin:16px 0 12px;color:var(--mut,#888);font-size:13px}.acc-or:before,.acc-or:after{content:"";flex:1;height:1px;background:var(--line)}'+
 '.acc-hd{text-align:center;margin:4px 0 14px}.acc-hd h2{margin:6px 0 4px;font-size:21px}.acc-hd p{margin:0}'+
 '.acc-me{display:flex;align-items:center;gap:12px}.acc-av{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font:800 21px inherit;font-family:inherit;color:#fff;background:linear-gradient(135deg,#1f9cf0,#8e5cf7);flex:none}'+
 '.acc-me b{display:block}.acc-me small{color:var(--mut,#888);word-break:break-all}'+
 '.acc-link{background:none;border:0;color:var(--pri,#1f9cf0);font:600 14px inherit;font-family:inherit;padding:8px 0;cursor:pointer}'+
 '.acc-row{display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit}.acc-row .acc-av{width:40px;height:40px;font-size:17px}'+
 '.acc-err{color:#e5484d;font-size:14px;margin:-4px 0 10px;min-height:0}';
document.head.appendChild(css);

function mila(m,s){return window.Mascote&&Mascote.svg?Mascote.svg(m,s):''}
function provName(p){return p==='google'?'Google':'e-mail e senha'}
function initial(a){return esc(((a.name||a.email||'?').trim()[0]||'?').toUpperCase())}
function hhmm(t){var d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+(new Date().toDateString()===d.toDateString()?'':' de '+d.toLocaleDateString('pt-BR'))}

/* depois de entrar: primeira sincronização e recarrega para todas as telas lerem o progresso da conta */
function after(ctx,a){
 ctx.toast('Entrou como '+(a.name||a.email)+'. Buscando seu progresso…');
 S.start();
 S.now().then(function(r){
  localStorage.removeItem('tmm-acc-skip');
  if(!r){ctx.toast('Entrou, mas não consegui falar com o servidor agora. Seu progresso sobe quando a internet voltar.',null,null,6000);setTimeout(function(){location.hash='#/curso';location.reload()},2500);return}
  location.hash='#/curso';location.reload();
 });
}

function signedOut(ctx,welcome){
 var mode=ctx.mode||'entrar';
 var h='<div class="acc-hd">'+mila(welcome?'oi':'feliz',96)+'<h2>'+(welcome?'Bem-vindo ao Treino SAP!':'Sua conta')+'</h2><p class="muted">Entre para salvar seu progresso e continuar de onde parou no celular e no computador.</p></div>';
 if(mode==='reset'||mode==='enviado'){
  var em=esc(ctx.resetEmail||'');
  if(mode==='enviado')return '<div class="acc-hd">'+mila('feliz',96)+'<h2>Confira seu e-mail</h2><p class="muted">Se existir uma conta com <b>'+em+'</b>, mandamos um link para criar uma senha nova. Olhe também a caixa de spam.</p></div>'+
   '<div class="card"><button class="btn3d w" id="accback">Voltar para entrar</button><button class="acc-link" id="accagain" style="display:block;margin:8px auto 0">Não chegou? Enviar de novo</button></div>';
  return '<div class="acc-hd">'+mila('pensando',96)+'<h2>Esqueceu a senha?</h2><p class="muted">Digite o e-mail da sua conta. Vamos mandar um link para você criar uma senha nova.</p></div>'+
   '<div class="card"><form id="accrf"><input class="acc-in" id="accre" type="email" placeholder="E-mail" autocomplete="email" autocapitalize="off" spellcheck="false" value="'+em+'" required>'+
   '<div class="acc-err" id="accx"></div><button class="btn3d w" id="accrs" type="submit">Enviar link</button></form>'+
   '<button class="acc-link" id="accback" style="display:block;margin:8px auto 0">‹ Voltar para entrar</button></div>';
 }
 if(!C.configured())return h+'<div class="card"><b>Login em configuração</b><p class="muted">O login com Google e e-mail ainda está sendo ligado. Por enquanto o progresso fica salvo neste aparelho.</p></div>';
 h+='<div class="card"><button class="acc-g" id="accg">'+GLOGO+'Continuar com Google</button>'+
  '<div class="acc-or">ou com e-mail</div>'+
  '<div class="seg" id="accm" style="margin-bottom:12px"><button data-v="entrar"'+(mode==='entrar'?' class="on"':'')+'>Entrar</button><button data-v="criar"'+(mode==='criar'?' class="on"':'')+'>Criar conta</button></div>'+
  '<form id="accf" autocomplete="on">'+
  (mode==='criar'?'<input class="acc-in" id="accn" name="name" placeholder="Seu nome" autocomplete="name" required>':'')+
  '<input class="acc-in" id="acce" name="email" type="email" placeholder="E-mail" autocomplete="email" autocapitalize="off" spellcheck="false" required>'+
  '<input class="acc-in" id="accp" name="password" type="password" placeholder="Senha'+(mode==='criar'?' (6 ou mais caracteres)':'')+'" autocomplete="'+(mode==='criar'?'new-password':'current-password')+'" minlength="6" required>'+
  '<div class="acc-err" id="accx"></div>'+
  '<button class="btn3d w" id="accs" type="submit">'+(mode==='criar'?'Criar conta':'Entrar')+'</button></form>'+
  (mode==='entrar'?'<button class="acc-link" id="accr">Esqueci a senha</button>':'')+'</div>'+
  '<p class="muted" style="font-size:13px;text-align:center">Cada pessoa tem a própria conta. Ao entrar, o que você já fez neste aparelho vai junto para a conta.</p>'+
  (welcome?'<button class="btn3d ghost w" id="accskip">Agora não</button>':'');
 return h;
}
function signedIn(){
 var a=C.user(),l=S.last();
 return '<div class="card"><div class="acc-me"><span class="acc-av">'+initial(a)+'</span><span><b>'+esc(a.name||'Sem nome')+'</b><small>'+esc(a.email)+' · '+provName(a.prov)+'</small></span></div></div>'+
  '<div class="card"><b>Progresso salvo na conta</b><p class="muted">Aulas, XP, ofensiva, revisão, simulados e o que você fez no simulador. Funciona sem internet: guarda aqui e sobe quando a conexão voltar.</p>'+
  '<div class="kv"><span>Última sincronização</span><b id="slast">'+(l?hhmm(l.at):'ainda não')+'</b></div>'+
  '<button class="btn3d w" id="snow" style="margin-top:10px">Sincronizar agora</button></div>'+
  '<div class="card"><b>Sair da conta</b><p class="muted">O progresso continua salvo na conta e este aparelho fica limpo para outra pessoa.</p><button class="btn3d red w" id="accout">Sair</button></div>';
}
function bind(ctx,welcome,rerender){
 var x=$('#accx');function err(m){if(x)x.textContent=m}
 var g=$('#accg');if(g)g.onclick=function(){
  if(C.isApp()&&C.appShell()<4)return ctx.toast('Para entrar com Google, atualize o app (Configurações › Atualizações). Com e-mail já funciona.',null,null,7000);
  g.disabled=true;
  C.google().then(function(a){
   g.disabled=false;
   if(a==='fora')return ctx.toast('Continue no navegador. Depois de escolher a conta, toque em "Voltar para o app".',null,null,8000);
   after(ctx,a);
  }).catch(function(e){g.disabled=false;if(/popup-closed|cancelled-popup/.test(e.code||e.message))return;ctx.toast(/popup-blocked/.test(e.code||'')?'O navegador bloqueou a janela do Google. Libere pop-ups para este site.':C.msg(e),null,null,6000)});
 };
 var m=$('#accm');if(m)m.onclick=function(ev){var b=ev.target.closest('button');if(b){ctx.mode=b.dataset.v;rerender()}};
 var f=$('#accf');if(f)f.onsubmit=function(ev){
  ev.preventDefault();err('');
  var e=$('#acce').value,p=$('#accp').value,n=$('#accn')&&$('#accn').value,b=$('#accs');
  if(ctx.mode==='criar'&&!(n||'').trim())return err('Digite seu nome.');
  b.disabled=true;b.textContent=ctx.mode==='criar'?'Criando…':'Entrando…';
  (ctx.mode==='criar'?C.signUp(n,e,p):C.signIn(e,p)).then(function(a){after(ctx,a)},function(e2){b.disabled=false;b.textContent=ctx.mode==='criar'?'Criar conta':'Entrar';err(C.msg(e2))});
 };
 var r=$('#accr');if(r)r.onclick=function(){ctx.resetEmail=$('#acce').value.trim();ctx.mode='reset';rerender();var i=$('#accre');if(i)i.focus()};
 var bk=$('#accback');if(bk)bk.onclick=function(){ctx.mode='entrar';rerender();var i=$('#acce');if(i&&ctx.resetEmail)i.value=ctx.resetEmail};
 var ag=$('#accagain');if(ag)ag.onclick=function(){ctx.mode='reset';rerender()};
 var rf=$('#accrf');if(rf){var ri=$('#accre');if(ri&&!ri.value)setTimeout(function(){ri.focus()},50);rf.onsubmit=function(ev){
  ev.preventDefault();err('');var e=$('#accre').value.trim(),b=$('#accrs');if(!e)return err('Digite seu e-mail.');
  b.disabled=true;b.textContent='Enviando…';
  C.reset(e).then(function(){ctx.resetEmail=e;ctx.mode='enviado';rerender()},function(e2){b.disabled=false;b.textContent='Enviar link';err(/EMAIL_NOT_FOUND/.test(e2.message)?'Não achei conta com esse e-mail. Confira ou crie uma conta.':C.msg(e2))});
 }}
 var sk=$('#accskip');if(sk)sk.onclick=function(){localStorage.setItem('tmm-acc-skip','1');location.hash='#/curso'};
 var n2=$('#snow');if(n2)n2.onclick=function(){n2.textContent='Sincronizando…';S.now().then(function(r){n2.textContent='Sincronizar agora';ctx.toast(r?'Sincronizado.':'Não consegui sincronizar agora. Tento de novo sozinho.')})};
 var o=$('#accout');if(o)o.onclick=function(){
  ctx.toast('Sair da conta? O progresso fica salvo nela.','Sair',function(){
   ctx.toast('Salvando antes de sair…');
   var go=function(){C.signOut(true);location.hash='#/conta';location.reload()};
   (navigator.onLine?S.now():Promise.resolve(null)).then(function(r){
    if(r||!S.dirty())go();
    else ctx.toast('Ainda há progresso que não subiu (sem internet). Saindo agora ele se perde.','Sair mesmo',go,0);
   });
  },6000);
 };
}
function page(h,ctx){
 var welcome=h[1]==='bemvindo';
 ctx.header(welcome?'Treino SAP':'Conta','',!welcome);ctx.nav('mais');
 var render=function(){
  ctx.view.innerHTML=(C.signedIn()?signedIn():signedOut(ctx,welcome))+
   (!C.signedIn()&&ctx.legacy&&(S.viaGist()||!C.configured())?'<h3 class="mod">Pelo GitHub (jeito antigo)</h3>'+ctx.legacy.html():'');
  bind(ctx,welcome,render);if(ctx.legacy)ctx.legacy.bind();
 };
 render();
}

/* página no navegador (GitHub Pages) que o app abre para o login do Google */
function appLogin(ctx){
 ctx.header('Entrar no app','',false);
 var v=ctx.view;
 v.innerHTML='<div class="acc-hd">'+mila('oi',96)+'<h2>Entrar no app com Google</h2><p class="muted">Escolha a sua conta Google. Depois volte para o app Treino SAP.</p></div>'+
  '<div class="card" id="aab"><button class="acc-g" id="accg">'+GLOGO+'Continuar com Google</button></div>';
 var nv=document.getElementById('nav');if(nv)nv.hidden=true;
 $('#accg').onclick=function(){
  var b=this;b.disabled=true;
  C.googlePopup().then(function(r){
   var url='intent://login?rt='+encodeURIComponent(r.refreshToken)+'#Intent;scheme=treinomm;package=br.estudo.treinomm;end';
   $('#aab').innerHTML='<p style="margin-top:0">Tudo certo, <b>'+esc(r.name||r.email)+'</b>.</p><a class="btn3d w" id="aback" href="'+url+'">Voltar para o app</a><p class="muted" style="font-size:13px">Se nada acontecer, abra o app Treino SAP e tente de novo.</p>';
   setTimeout(function(){location.href=url},300);
  }).catch(function(e){b.disabled=false;if(/popup-closed|cancelled-popup/.test(e.code||e.message))return;ctx.toast(C.msg(e),null,null,6000)});
 };
}
/* linha no topo do Perfil */
function perfilRow(){
 if(!C.configured())return '';
 var sc=window.Social&&Social.perfilCard();if(sc)return sc;
 if(!C.signedIn())return '<a class="card acc-row" href="#/conta"><span class="acc-av">?</span><span style="flex:1"><b>Entre na sua conta</b><br><small class="muted">Para salvar o progresso e usar no PC e no celular</small></span><span class="ch">›</span></a>';
 var a=C.user();
 return '<a class="card acc-row" href="#/conta"><span class="acc-av">'+initial(a)+'</span><span style="flex:1;min-width:0"><b>'+esc(a.name||a.email)+'</b><br><small class="muted">Progresso salvo na conta</small></span><span class="ch">›</span></a>';
}
/* primeira abertura: oferece entrar (uma vez) */
function welcome(){
 return C.configured()&&!C.signedIn()&&!localStorage.getItem('tmm-acc-skip')&&!(S&&S.viaGist())&&!/^#\/(entrar-app|conta)/.test(location.hash);
}
/* volta do navegador para o app com o login do Google */
window.onAppLogin=function(rt){
 if(!rt)return;
 var t=window.__toast||function(){};
 t('Entrando…');
 C.fromRefresh(rt,'google').then(function(a){after({toast:t},a)},function(e){t(C.msg(e),null,null,6000)});
};
C.on(function(ev){if(ev==='expirou'){var a=C.user();if(a){localStorage.removeItem('tmm-acc')}if(window.__toast)__toast('Sua sessão expirou. Entre de novo para continuar salvando na conta.','Entrar',function(){location.hash='#/conta'},0)}});
window.ContaUI={route:function(h,ctx){if(h[0]==='entrar-app')appLogin(ctx);else page(h,ctx)},perfilRow:perfilRow,welcome:welcome};
})();
