/* Foto de perfil: escolher, ajustar (arrastar, zoom, girar), conferir conteúdo e compactar.
   Foto.editar(cb) abre o editor; cb(ft,big): ft = WebP/JPEG 192x192 (< 45 mil caracteres, vai no perfil); big = 640x640 (< 180 mil, para ver a foto grande).
   Moderação no próprio aparelho com NSFWJS (MobileNetV2). A biblioteca e o modelo (~3,8 MB) ficam no
   GitHub Pages (pasta nsfw/, fora do pacote do app) e só são baixados quando alguém escolhe uma foto. */
(function(){
var OUT=192,MAXLEN=45000,BIG=640,MAXBIG=180000;
function $(s,r){return (r||document).querySelector(s)}
function base(){
 if(window.__nsfwBase)return window.__nsfwBase;
 var h=location.hostname;
 if(/github\.io$/.test(h)||location.protocol==='http:')return 'nsfw/';
 return 'https://shirakiinn.github.io/treino-mm/nsfw/';
}
var modelP=null;
function loadScript(src){return new Promise(function(ok,no){var s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=function(){no(new Error('rede'))};document.head.appendChild(s)})}
function model(){
 if(modelP)return modelP;
 var b=base();
 modelP=(window.NSFW?Promise.resolve():loadScript(b+'nsfw.js')).then(function(){
  return NSFW.load(b+'model.json',{size:224});
 });
 modelP.catch(function(){modelP=null});
 return modelP;
}
/* true = pode usar */
function conferir(canvas){
 return model().then(function(m){return m.classify(canvas,5)}).then(function(r){
  var p={};r.forEach(function(x){p[x.className]=x.probability});
  window.__nsfwLast=p;
  return !((p.Porn||0)>0.35||(p.Hentai||0)>0.35||(p.Sexy||0)>0.6);
 });
}

var css=document.createElement('style');css.textContent=
 '.ft-ov{position:fixed;inset:0;z-index:9000;background:rgba(10,14,20,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;font-family:var(--fun,inherit);color:#fff;touch-action:none}'+
 '.ft-ov{opacity:0;transition:opacity .2s}.ft-ov.in{opacity:1}.ft-ov>*{transform:scale(.96);transition:transform .22s cubic-bezier(.2,.9,.3,1)}.ft-ov.in>*{transform:none}html.noanim .ft-ov,html.noanim .ft-ov>*{transition:none}.ft-ov h3{margin:0;font-weight:900;font-size:18px}'+
 '.ft-vp{position:relative;width:min(78vw,320px);aspect-ratio:1;border-radius:18px;overflow:hidden;background:#000;cursor:grab;touch-action:none}'+
 '.ft-vp canvas{width:100%;height:100%;display:block}'+
 '.ft-vp i{position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 999px rgba(0,0,0,.55);pointer-events:none;outline:2px solid rgba(255,255,255,.8);outline-offset:-2px}'+
 '.ft-row{display:flex;align-items:center;gap:10px;width:min(86vw,340px)}.ft-row span{font-size:13px;font-weight:800;min-width:46px;opacity:.85}.ft-row input{flex:1;accent-color:#14a38b}'+
 '.ft-bt{display:flex;gap:10px;width:min(86vw,340px)}.ft-bt button{flex:1;border:0;border-radius:14px;padding:12px 8px;font:800 15px var(--fun,inherit);cursor:pointer;background:#2a323d;color:#fff;box-shadow:0 4px 0 #161b22}'+
 '.ft-bt button.ok{background:#14a38b;box-shadow:0 4px 0 #0b6d5c}.ft-bt button:disabled{opacity:.55}.ft-bt button:active{transform:translateY(3px);box-shadow:0 1px 0 #161b22}'+
 '.ft-msg{min-height:20px;font-size:14px;font-weight:700;text-align:center;max-width:340px}.ft-msg.err{color:#ff8a8a}'+
 '.ft-pk .pk-o{font-family:var(--fun);font-weight:800}.ft-pk .pk-o span{display:flex;align-items:center;gap:12px}.ft-pk .ft-ic{font-size:20px;font-weight:400}'+
 '.ft-ver img{width:min(92vw,560px);aspect-ratio:1;object-fit:cover;border-radius:20px;background:#222;box-shadow:0 10px 40px rgba(0,0,0,.5)}.ft-ver button{position:absolute;top:calc(14px + env(safe-area-inset-top));right:14px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:20px;cursor:pointer}';
document.head.appendChild(css);

function shell(){try{return JSON.parse(AndroidApp.info()).shell||0}catch(e){return 0}}
function editar(cb){
 if(window.AndroidApp&&shell()<5){
  var APK='https://github.com/Shirakiinn/treino-mm/raw/main/dist/treino-mm.apk';
  if(window.App&&App.toast)App.toast('Para escolher foto, instale a versão nova do app.','Baixar',function(){AndroidApp.open(APK)},8000);
  else menu([['⬇️','Baixar app novo para escolher foto',function(){AndroidApp.open(APK)}]]);
  return;
 }
 var inp=document.createElement('input');inp.type='file';inp.accept='image/*';
 inp.onchange=function(){var f=inp.files&&inp.files[0];if(f)abrir(f,cb)};
 inp.click();
}
function abrir(file,cb){
 var url=URL.createObjectURL(file),img=new Image();
 img.onload=function(){montar(img,cb);setTimeout(function(){URL.revokeObjectURL(url)},1000)};
 img.onerror=function(){URL.revokeObjectURL(url);if(window.App&&App.toast)App.toast('Não consegui abrir essa imagem.');else alertLike('Não consegui abrir essa imagem.')};
 img.src=url;
}
function alertLike(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2500)}
function montar(img,cb){
 // reduz imagens enormes para economizar memória
 var W=img.naturalWidth,H=img.naturalHeight,k=Math.min(1,1600/Math.max(W,H)),src=img;
 if(k<1){src=document.createElement('canvas');src.width=Math.round(W*k);src.height=Math.round(H*k);src.getContext('2d').drawImage(img,0,0,src.width,src.height);W=src.width;H=src.height}
 var ov=document.createElement('div');ov.className='ft-ov';
 ov.innerHTML='<h3>Ajustar foto</h3><div class="ft-vp"><canvas></canvas><i></i></div>'+
  '<div class="ft-row"><span>Zoom</span><input type="range" id="ftz" min="1" max="4" step="0.01" value="1"></div>'+
  '<div class="ft-row"><span>Girar</span><input type="range" id="ftr" min="-45" max="45" step="1" value="0"></div>'+
  '<div class="ft-bt"><button id="ftl" aria-label="Girar para a esquerda">⟲ 90°</button><button id="ftrr" aria-label="Girar para a direita">⟳ 90°</button><button id="ftx">Centralizar</button></div>'+
  '<div class="ft-msg" id="ftm">Arraste para posicionar. Use dois dedos ou o controle para dar zoom.</div>'+
  '<div class="ft-bt"><button id="ftc">Cancelar</button><button class="ok" id="fto">Usar foto</button></div>';
 document.body.appendChild(ov);
 var vp=$('.ft-vp',ov),cv=$('canvas',ov),ctx=cv.getContext('2d');
 var S={z:1,q:0,a:0,x:0,y:0},V=0;
 function rad(){return (S.q*90+S.a)*Math.PI/180}
 function dims(){return S.q%2?[H,W]:[W,H]}
 function minS(){var d=dims(),a=Math.abs(S.a)*Math.PI/180;return V*(Math.cos(a)+Math.sin(a))/Math.min(d[0],d[1])}
 function clamp(){
  var s=minS()*S.z,d=dims(),mx=Math.max(0,(d[0]*s-V)/2),my=Math.max(0,(d[1]*s-V)/2);
  S.x=Math.max(-mx,Math.min(mx,S.x));S.y=Math.max(-my,Math.min(my,S.y));
 }
 function paint(c,size){
  var g=c.getContext('2d'),f=size/V,s=minS()*S.z*f;
  g.fillStyle='#fff';g.fillRect(0,0,size,size);
  g.save();g.translate(size/2+S.x*f,size/2+S.y*f);g.rotate(rad());g.scale(s,s);
  g.imageSmoothingQuality='high';g.drawImage(src,-W/2,-H/2);g.restore();
 }
 function draw(){
  V=vp.clientWidth||300;var dpr=Math.min(2,window.devicePixelRatio||1);
  if(cv.width!==Math.round(V*dpr)){cv.width=cv.height=Math.round(V*dpr)}
  clamp();
  var f=cv.width/V,s=minS()*S.z*f;
  ctx.fillStyle='#000';ctx.fillRect(0,0,cv.width,cv.height);
  ctx.save();ctx.translate(cv.width/2+S.x*f,cv.height/2+S.y*f);ctx.rotate(rad());ctx.scale(s,s);ctx.drawImage(src,-W/2,-H/2);ctx.restore();
 }
 // gestos: arrastar com um dedo, pinça com dois, roda do mouse
 var pts={},pinch=null;
 vp.addEventListener('pointerdown',function(e){vp.setPointerCapture(e.pointerId);pts[e.pointerId]={x:e.clientX,y:e.clientY};var k=Object.keys(pts);if(k.length===2){var a=pts[k[0]],b=pts[k[1]];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:S.z}}});
 vp.addEventListener('pointermove',function(e){
  var p=pts[e.pointerId];if(!p)return;
  var k=Object.keys(pts);
  if(k.length===1){S.x+=e.clientX-p.x;S.y+=e.clientY-p.y}
  p.x=e.clientX;p.y=e.clientY;
  if(k.length===2&&pinch){var a=pts[k[0]],b=pts[k[1]];S.z=Math.max(1,Math.min(4,pinch.z*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d));$('#ftz',ov).value=S.z}
  draw();
 });
 function up(e){delete pts[e.pointerId];pinch=null}
 vp.addEventListener('pointerup',up);vp.addEventListener('pointercancel',up);
 vp.addEventListener('wheel',function(e){e.preventDefault();S.z=Math.max(1,Math.min(4,S.z*(e.deltaY<0?1.08:1/1.08)));$('#ftz',ov).value=S.z;draw()},{passive:false});
 $('#ftz',ov).oninput=function(){S.z=+this.value;draw()};
 $('#ftr',ov).oninput=function(){S.a=+this.value;draw()};
 $('#ftl',ov).onclick=function(){S.q=(S.q+3)%4;S.x=S.y=0;draw()};
 $('#ftrr',ov).onclick=function(){S.q=(S.q+1)%4;S.x=S.y=0;draw()};
 $('#ftx',ov).onclick=function(){S.x=S.y=0;S.z=1;S.a=0;$('#ftz',ov).value=1;$('#ftr',ov).value=0;draw()};
 function fechar(){window.removeEventListener('resize',draw);window.removeEventListener('hashchange',fechar);ov.classList.remove('in');setTimeout(function(){ov.remove()},200)}
 ov.__close=fechar;anim(ov);
 $('#ftc',ov).onclick=fechar;
 window.addEventListener('resize',draw);window.addEventListener('hashchange',fechar);
 function comprime(size,max){
  var out=document.createElement('canvas');out.width=out.height=size;paint(out,size);
  var url='',q=0.8;
  for(var i=0;i<6;i++){url=out.toDataURL('image/webp',q);if(url.indexOf('data:image/webp')!==0)url=out.toDataURL('image/jpeg',q);if(url.length<max)return url;q-=0.12}
  return null;
 }
 $('#fto',ov).onclick=function(){
  var b=this,m=$('#ftm',ov);b.disabled=true;m.className='ft-msg';m.textContent='Conferindo a foto…';
  var chk=document.createElement('canvas');chk.width=chk.height=224;paint(chk,224);
  conferir(chk).then(function(ok){
   if(!ok){b.disabled=false;m.className='ft-msg err';m.textContent='Essa foto não pode ser usada no perfil. Escolha outra, por favor.';return}
   var url=comprime(OUT,MAXLEN),big=comprime(BIG,MAXBIG);
   if(!url){b.disabled=false;m.className='ft-msg err';m.textContent='Não consegui deixar a foto leve o suficiente. Tente outra.';return}
   fechar();cb(url,big);
  },function(){b.disabled=false;m.className='ft-msg err';m.textContent='Não consegui conferir a foto agora. Confira a internet e tente de novo.'});
 };
 requestAnimationFrame(draw);
 // já começa a baixar o verificador enquanto a pessoa ajusta
 model().catch(function(){});
}
function valida(u,big){return typeof u==='string'&&u.length<(big?MAXBIG:MAXLEN)+5000&&/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+\/=]+$/.test(u)}
function ver(pequena,grande){
 var ov=document.createElement('div');ov.className='ft-ov ft-ver';
 ov.innerHTML='<img alt="Foto de perfil" src="'+pequena+'"><button aria-label="Fechar">✕</button>';
 document.body.appendChild(ov);
 function fechar(){window.removeEventListener('hashchange',fechar);ov.classList.remove('in');setTimeout(function(){ov.remove()},200)}
 ov.__close=fechar;anim(ov);
 ov.onclick=fechar;window.addEventListener('hashchange',fechar);
 if(grande)Promise.resolve(grande).then(function(u){if(u&&valida(u,1)&&ov.isConnected)$('img',ov).src=u}).catch(function(){});
}
function menu(items){
 var old=document.querySelector('.pk');if(old)old.remove();
 var o=document.createElement('div');o.className='pk ft-pk';
 o.innerHTML='<div class="pk-bg"></div><div class="pk-s"><div class="pk-h"><i></i></div><div class="pk-l">'+items.map(function(it,i){return '<button class="pk-o" data-i="'+i+'"><span><b class="ft-ic">'+it[0]+'</b>'+it[1]+'</span><em></em></button>'}).join('')+'</div></div>';
 document.body.appendChild(o);
 requestAnimationFrame(function(){requestAnimationFrame(function(){o.classList.add('in')})});
 function close(){if(!o.isConnected)return;o.classList.remove('in');setTimeout(function(){o.remove()},230)}
 o.__close=close;
 o.querySelector('.pk-bg').onclick=close;
 o.querySelectorAll('.pk-o').forEach(function(b){b.onclick=function(){close();items[+b.dataset.i][2]()}});
}
/* gesto/botão voltar do Android fecha o que estiver aberto por cima */
function hookBack(){var prev=window.appBack;window.appBack=function(){
 var pk=document.querySelector('.pk');if(pk){if(pk.__close)pk.__close();else{var bg=pk.querySelector('.pk-bg');if(bg)bg.click();else pk.remove()}return true}
 var ov=document.querySelector('.ft-ov');if(ov){if(ov.__close)ov.__close();else ov.remove();return true}
 return prev?prev():false;
}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hookBack);else setTimeout(hookBack,0);
function anim(ov){requestAnimationFrame(function(){requestAnimationFrame(function(){ov.classList.add('in')})})}
window.Foto={editar:editar,menu:menu,ver:ver,valida:valida,conferir:conferir,_abrir:abrir};
})();
