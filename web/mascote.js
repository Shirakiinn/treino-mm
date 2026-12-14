/* Mila, a engenheira de MM: mascote original do Treino MM (chibi, desenhada em SVG).
   Mascote.svg(humor, tamanho) -> string SVG. Humores: oi, feliz, festa, pensando, triste, dormindo, foco. */
(function(){
'use strict';
var SK='#f6d3b8', SKD='#e6b393', HR='#c4511f', HRL='#ee8a45', LIP='#c2183c', JK0='#14a38b', JKD0='#0e7f6c', JK=JK0, JKD=JKD0, PT='#2c3b57', BX='#d9a066', BXD='#b98142';
function eyes(m){
 if(m==='feliz'||m==='festa')return '<path d="M71 101q9-11 18 0M111 101q9-11 18 0" stroke="#2a1a16" stroke-width="5" fill="none" stroke-linecap="round"/>';
 if(m==='dormindo')return '<path d="M71 100q9 8 18 0M111 100q9 8 18 0" stroke="#2a1a16" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
 var dy=m==='pensando'?-4:0, dx=m==='pensando'?3:0;
 var e=function(x){return '<ellipse cx="'+x+'" cy="'+(101)+'" rx="10" ry="12.5" fill="#2a1a16"/><circle cx="'+(x+dx-3)+'" cy="'+(96+dy)+'" r="4" fill="#fff"/><circle cx="'+(x+dx+3.5)+'" cy="'+(105+dy)+'" r="1.8" fill="#fff"/>'};
 var s=e(80)+e(120);
 if(m==='triste')s+='<path d="M68 84l20 6M132 84l-20 6" stroke="'+HR+'" stroke-width="4" stroke-linecap="round"/>';
 if(m==='foco')s+='<path d="M69 86l19-3M131 86l-19-3" stroke="'+HR+'" stroke-width="4" stroke-linecap="round"/>';
 return s;
}
function mouth(m){
 if(m==='festa'||m==='oi')return '<path d="M89 121q11 14 22 0z" fill="'+LIP+'"/><path d="M93 126q7 4 14 0" stroke="#ef8a8a" stroke-width="3" fill="none" stroke-linecap="round"/>';
 if(m==='triste')return '<path d="M91 127q9-7 18 0" stroke="'+LIP+'" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
 if(m==='dormindo')return '<ellipse cx="100" cy="124" rx="4" ry="3" fill="'+LIP+'"/>';
 if(m==='pensando')return '<path d="M93 124q8 2 14-2" stroke="'+LIP+'" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
 return '<path d="M89 120q11 12 22 0q-11 4-22 0z" fill="'+LIP+'" stroke="'+LIP+'" stroke-width="2.5" stroke-linejoin="round"/>';
}
function arms(m){
 var up='<path d="M64 168q-22-18-20-44" stroke="'+JK+'" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="44" cy="120" r="9" fill="'+SK+'"/>';
 var upR='<path d="M136 168q22-18 20-44" stroke="'+JK+'" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="156" cy="120" r="9" fill="'+SK+'"/>';
 var box='<g><path d="M68 172q-4 10 14 14M132 172q4 10-14 14" stroke="'+JK+'" stroke-width="14" fill="none" stroke-linecap="round"/>'+
  '<rect x="78" y="168" width="44" height="34" rx="4" fill="'+BX+'"/><rect x="78" y="168" width="44" height="7" fill="'+BXD+'"/><rect x="96" y="168" width="8" height="16" fill="#f1dcb6"/>'+
  '<g stroke="#5b3d1e" stroke-width="1.6"><path d="M85 186v10M88 186v10M90 186v10M94 186v10M97 186v10M99 186v10M103 186v10M106 186v10M108 186v10M112 186v10"/></g>'+
  '<circle cx="80" cy="186" r="7" fill="'+SK+'"/><circle cx="120" cy="186" r="7" fill="'+SK+'"/></g>';
 if(m==='festa')return up+upR;
 var hi=hand(LOOK_CUR.hand);if(hi)box=hi;
 if(m==='oi')return '<path d="M66 172q-6 12 14 16" stroke="'+JK+'" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="82" cy="188" r="7" fill="'+SK+'"/>'+upR+'<path d="M166 108l8-6M168 120l9 0M164 96l5-8" stroke="#f5b800" stroke-width="3" stroke-linecap="round"/>';
 if(m==='pensando')return '<path d="M66 172q-6 12 14 16" stroke="'+JK+'" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="82" cy="188" r="7" fill="'+SK+'"/><path d="M134 170q14-8 2-30" stroke="'+JK+'" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="130" cy="138" r="8" fill="'+SK+'"/>'+
  '<g font-family="Nunito,system-ui,sans-serif" font-weight="900" fill="#1f9cf0"><text x="150" y="70" font-size="30">?</text><text x="168" y="48" font-size="18">?</text></g>';
 return box;
}

/* ---------- visual (loja): jaqueta, cabeça, rosto, mãos e fundo ---------- */
var LOOK={},LOOK_CUR={};
var JKS={verde:[JK0,JKD0],azul:['#1f6fd1','#16529c'],roxa:['#8e5cf7','#6a3fd0'],rosa:['#e84a7f','#b8325f'],amarela:['#f5b800','#c98f00'],laranja:['#ff7a2f','#d65a14'],preta:['#2b2d31','#16171a'],jaleco:['#eef2f6','#b9c3cf']};
function hand(h){
 var hands='<circle cx="80" cy="186" r="7" fill="'+SK+'"/><circle cx="120" cy="186" r="7" fill="'+SK+'"/>';
 var arm='<path d="M68 172q-4 10 14 14M132 172q4 10-14 14" stroke="'+JK+'" stroke-width="14" fill="none" stroke-linecap="round"/>';
 if(h==='prancheta')return '<g>'+arm+'<rect x="76" y="160" width="48" height="44" rx="4" fill="#8d5a2b"/><rect x="81" y="167" width="38" height="33" rx="2" fill="#fff"/><rect x="91" y="156" width="18" height="9" rx="3" fill="#9aa4b1"/><g stroke="#9fb3c8" stroke-width="2.4" stroke-linecap="round"><path d="M86 176h28M86 183h22M86 190h26"/></g><path d="M86 176l3 3 5-6" stroke="#14a38b" stroke-width="2.6" fill="none"/>'+hands+'</g>';
 if(h==='cafe')return '<g>'+arm+'<path d="M112 176q12 0 12 9t-12 9" stroke="#fff" stroke-width="5" fill="none"/><rect x="86" y="170" width="28" height="30" rx="5" fill="#fff"/><rect x="86" y="178" width="28" height="9" fill="#e84a7f"/><text x="100" y="185.5" font-family="Nunito,system-ui,sans-serif" font-size="7" font-weight="900" text-anchor="middle" fill="#fff">SAP?</text><path d="M94 164q-4-5 0-10M104 164q-4-5 0-10" stroke="#b7c2cf" stroke-width="2.4" fill="none" stroke-linecap="round"/>'+hands+'</g>';
 if(h==='notebook')return '<g>'+arm+'<rect x="70" y="160" width="60" height="38" rx="4" fill="#3a4a66"/><rect x="74" y="164" width="52" height="30" rx="2" fill="#bfe3ff"/><rect x="78" y="168" width="22" height="4" fill="#1f6fd1"/><g fill="#8fb6d8"><rect x="78" y="176" width="44" height="3"/><rect x="78" y="182" width="36" height="3"/><rect x="78" y="188" width="40" height="3"/></g><rect x="64" y="197" width="72" height="6" rx="3" fill="#9aa4b1"/>'+hands+'</g>';
 if(h==='tablet')return '<g>'+arm+'<rect x="78" y="158" width="44" height="46" rx="6" fill="#1b2333"/><rect x="82" y="162" width="36" height="38" rx="3" fill="#ffe000"/><text x="100" y="186" font-family="Nunito,system-ui,sans-serif" font-size="11" font-weight="900" text-anchor="middle" fill="#1b2333">MM</text>'+hands+'</g>';
 return '';
}
function head(h){
 if(h==='capacete')return '<g><path d="M40 76q0-58 60-58q60 0 60 58z" fill="#f5b800"/><path d="M92 20h16v56H92z" fill="#ffd23f"/><rect x="28" y="70" width="144" height="11" rx="5.5" fill="#e0a400"/><path d="M58 40q14-14 30-16" stroke="#fff3bf" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g>';
 if(h==='bone')return '<g><path d="M44 74q0-52 56-52q56 0 56 52z" fill="#1f6fd1"/><path d="M100 70q52-8 82 6q-30 10-82 2z" fill="#16529c"/><circle cx="100" cy="24" r="5" fill="#16529c"/><text x="100" y="58" font-family="Nunito,system-ui,sans-serif" font-size="16" font-weight="900" text-anchor="middle" fill="#fff">MM</text></g>';
 if(h==='coroa')return '<g><path d="M60 50l8-34 18 20 14-28 14 28 18-20 8 34z" fill="#f5b800" stroke="#c98f00" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="38" r="5" fill="#e84a7f"/><circle cx="76" cy="42" r="4" fill="#1f9cf0"/><circle cx="124" cy="42" r="4" fill="#14a38b"/></g>';
 if(h==='headset')return '<g><path d="M40 102q0-80 60-80q60 0 60 80" stroke="#2c3b57" stroke-width="8" fill="none"/><rect x="30" y="88" width="16" height="30" rx="7" fill="#2c3b57"/><rect x="154" y="88" width="16" height="30" rx="7" fill="#2c3b57"/><path d="M40 116q4 26 40 24" stroke="#2c3b57" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="82" cy="140" r="5" fill="#e84a7f"/></g>';
 if(h==='laco')return '<g transform="translate(58 50) rotate(-18)"><path d="M0 0l-22-12v24zM0 0l22-12v24z" fill="#e84a7f"/><circle r="6" fill="#c2185b"/></g>';
 if(h==='flor')return '<g transform="translate(60 52)"><g fill="#ffd23f"><circle cx="0" cy="-9" r="7"/><circle cx="9" cy="0" r="7"/><circle cx="0" cy="9" r="7"/><circle cx="-9" cy="0" r="7"/></g><circle r="5.5" fill="#ff7a2f"/></g>';
 return '';
}
function face(f){
 if(f==='oculos')return '<g fill="rgba(255,255,255,.18)" stroke="#2a1a16" stroke-width="3.5"><circle cx="80" cy="101" r="16"/><circle cx="120" cy="101" r="16"/><path d="M96 99q4-4 8 0" fill="none"/></g>';
 if(f==='sol')return '<g stroke="#111" stroke-width="3"><path d="M62 92h36q0 22-18 22t-18-22zM102 92h36q0 22-18 22t-18-22z" fill="#1b1b1b"/><path d="M98 95h4"/></g><path d="M70 97l8-2M110 97l8-2" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>';
 if(f==='estrela')return '<g fill="#f5b800"><path d="M66 120l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z"/></g>';
 return '';
}
function bg(b){
 if(b==='sol')return '<circle cx="100" cy="122" r="96" fill="#ffd9a8"/><circle cx="100" cy="122" r="70" fill="#ffb46b" opacity=".55"/>';
 if(b==='estrelas')return '<circle cx="100" cy="122" r="96" fill="#2a2e5c"/><g fill="#fff"><circle cx="40" cy="70" r="2"/><circle cx="160" cy="60" r="2.5"/><circle cx="170" cy="150" r="1.6"/><circle cx="28" cy="160" r="1.8"/><circle cx="60" cy="40" r="1.4"/><circle cx="140" cy="34" r="1.6"/></g>';
 if(b==='almox')return '<circle cx="100" cy="122" r="96" fill="#dfe8f1"/><g fill="#b98142"><rect x="14" y="80" width="30" height="20" rx="2"/><rect x="156" y="80" width="30" height="20" rx="2"/><rect x="18" y="130" width="26" height="22" rx="2"/><rect x="156" y="130" width="28" height="22" rx="2"/></g><g fill="#7a8899"><rect x="8" y="100" width="40" height="5"/><rect x="152" y="100" width="40" height="5"/><rect x="8" y="152" width="40" height="5"/><rect x="152" y="152" width="40" height="5"/></g>';
 if(b==='rimini')return '<circle cx="100" cy="122" r="96" fill="#1b1b1b"/><circle cx="100" cy="122" r="88" fill="none" stroke="#ffe000" stroke-width="6"/>';
 if(b==='verde')return '<circle cx="100" cy="122" r="96" fill="#c9f2e7"/>';
 return '';
}
function svg(mood,size,look){
 var L=look||LOOK;LOOK_CUR=L;var jc=JKS[L.jk]||JKS.verde;JK=jc[0];JKD=jc[1];
 mood=mood||'feliz';size=size||120;
 var extra='';
 if(mood==='festa')extra='<g><path d="M30 60l6 6M36 60l-6 6" stroke="#f5b800" stroke-width="3"/><circle cx="170" cy="70" r="4" fill="#ff6b9a"/><circle cx="26" cy="150" r="3.5" fill="#1f9cf0"/><path d="M168 160l5-9 5 9z" fill="#14a38b"/><rect x="40" y="30" width="7" height="7" rx="1" fill="#1f9cf0" transform="rotate(20 43 33)"/><path d="M150 28q4 6 0 12" stroke="#ff6b9a" stroke-width="3" fill="none"/></g>';
 if(mood==='dormindo')extra='<g font-family="Nunito,system-ui,sans-serif" font-weight="900" fill="#7c8ea6"><text x="150" y="60" font-size="22">z</text><text x="166" y="40" font-size="16">z</text></g>';
 return '<svg class="mila" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="'+size+'" height="'+(size*1.2)+'" role="img" aria-label="Mila, a engenheira de MM">'+
 bg(L.bg)+'<ellipse cx="100" cy="232" rx="48" ry="7" fill="#000" opacity=".12"/>'+
 // cabelo de trás
 '<path d="M38 98q-2-64 62-66q64 2 62 66q2 22 8 40q-6 10 0 22q4 14-6 24q-8-6-16-2q-6-14-14-20l-68 0q-8 6-14 20q-8-4-16 2q-10-10-6-24q6-12 0-22q6-18 8-40z" fill="'+HR+'"/>'+
 '<path d="M46 130q-4 16 2 30M154 130q4 16-2 30" stroke="'+HRL+'" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>'+
 // pernas
 '<rect x="80" y="196" width="16" height="30" rx="7" fill="'+PT+'"/><rect x="104" y="196" width="16" height="30" rx="7" fill="'+PT+'"/>'+
 '<ellipse cx="86" cy="227" rx="12" ry="6" fill="#1b2333"/><ellipse cx="114" cy="227" rx="12" ry="6" fill="#1b2333"/>'+
 // corpo (jaqueta)
 '<path d="M60 206q-4-44 40-52q44 8 40 52z" fill="'+JK+'"/><path d="M100 154v52" stroke="'+JKD+'" stroke-width="3"/>'+
 '<path d="M86 156l14 14 14-14" fill="#fff"/><rect x="108" y="176" width="20" height="13" rx="3" fill="#fff"/><text x="118" y="186" font-family="Nunito,system-ui,sans-serif" font-size="9" font-weight="900" text-anchor="middle" fill="'+JKD+'">MM</text>'+
 arms(mood)+
 // cabeça
 '<rect x="91" y="140" width="18" height="16" rx="6" fill="'+SKD+'"/>'+
 '<circle cx="100" cy="98" r="56" fill="'+SK+'"/>'+
 '<path d="M86 153.5q14 4 28 0" stroke="#2a1a1a" stroke-width="3" fill="none" stroke-linecap="round"/>'+
 '<ellipse cx="44" cy="104" rx="8" ry="11" fill="'+SKD+'"/><ellipse cx="156" cy="104" rx="8" ry="11" fill="'+SKD+'"/>'+
 // franja
 '<path d="M44 96q-2-58 56-60q60 2 58 62q-14-8-20-26q-18-14-44-12q-20 14-34 30z" fill="'+HR+'"/>'+
 '<path d="M46 86q-8 28-2 50q-4 12 4 22q6-12 3-26q4-22-5-46zM154 86q8 28 2 50q4 12-4 22q-6-12-3-26q-4-22 5-46z" fill="'+HR+'"/>'+
 '<path d="M64 54q22-16 58-8M126 50q16 6 22 22" stroke="'+HRL+'" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/>'+
 // presilha de engrenagem
 '<g transform="translate(140 64)"><circle r="10" fill="#f5b800"/><g fill="#f5b800"><rect x="-3" y="-14" width="6" height="6" rx="1"/><rect x="-3" y="8" width="6" height="6" rx="1"/><rect x="-14" y="-3" width="6" height="6" rx="1"/><rect x="8" y="-3" width="6" height="6" rx="1"/></g><circle r="4" fill="#c98f00"/></g>'+
 '<g class="eyes">'+eyes(mood)+'</g>'+face(L.face)+
 '<ellipse cx="70" cy="117" rx="8" ry="5" fill="#ff8f8f" opacity=".45"/><ellipse cx="130" cy="117" rx="8" ry="5" fill="#ff8f8f" opacity=".45"/>'+
 '<g fill="#c98466" opacity=".55"><circle cx="64" cy="112" r="1.3"/><circle cx="70" cy="109" r="1.3"/><circle cx="75" cy="113" r="1.3"/><circle cx="125" cy="113" r="1.3"/><circle cx="130" cy="109" r="1.3"/><circle cx="136" cy="112" r="1.3"/></g>'+
 mouth(mood)+head(L.head)+extra+'</svg>';
}
window.Mascote={svg:svg,nome:'Mila',setLook:function(l){LOOK=l||{}},jackets:JKS};
})();
