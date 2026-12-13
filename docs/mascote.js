/* Mila, a engenheira de MM: mascote original do Treino MM (chibi, desenhada em SVG).
   Mascote.svg(humor, tamanho) -> string SVG. Humores: oi, feliz, festa, pensando, triste, dormindo, foco. */
(function(){
'use strict';
var SK='#f3c9a4', SKD='#e2ad85', HR='#3a2420', HRL='#5a382f', JK='#14a38b', JKD='#0e7f6c', PT='#2c3b57', BX='#d9a066', BXD='#b98142';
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
 if(m==='festa'||m==='oi')return '<path d="M89 121q11 14 22 0z" fill="#9c3b3b"/><path d="M93 126q7 4 14 0" stroke="#ef8a8a" stroke-width="3" fill="none" stroke-linecap="round"/>';
 if(m==='triste')return '<path d="M91 127q9-7 18 0" stroke="#7a2f2f" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
 if(m==='dormindo')return '<ellipse cx="100" cy="124" rx="4" ry="3" fill="#9c3b3b"/>';
 if(m==='pensando')return '<path d="M93 124q8 2 14-2" stroke="#7a2f2f" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
 return '<path d="M90 121q10 10 20 0" stroke="#7a2f2f" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
}
function arms(m){
 var up='<path d="M64 168q-22-18-20-44" stroke="'+JK+'" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="44" cy="120" r="9" fill="'+SK+'"/>';
 var upR='<path d="M136 168q22-18 20-44" stroke="'+JK+'" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="156" cy="120" r="9" fill="'+SK+'"/>';
 var box='<g><path d="M68 172q-4 10 14 14M132 172q4 10-14 14" stroke="'+JK+'" stroke-width="14" fill="none" stroke-linecap="round"/>'+
  '<rect x="78" y="168" width="44" height="34" rx="4" fill="'+BX+'"/><rect x="78" y="168" width="44" height="7" fill="'+BXD+'"/><rect x="96" y="168" width="8" height="16" fill="#f1dcb6"/>'+
  '<g stroke="#5b3d1e" stroke-width="1.6"><path d="M85 186v10M88 186v10M90 186v10M94 186v10M97 186v10M99 186v10M103 186v10M106 186v10M108 186v10M112 186v10"/></g>'+
  '<circle cx="80" cy="186" r="7" fill="'+SK+'"/><circle cx="120" cy="186" r="7" fill="'+SK+'"/></g>';
 if(m==='festa')return up+upR;
 if(m==='oi')return '<path d="M66 172q-6 12 14 16" stroke="'+JK+'" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="82" cy="188" r="7" fill="'+SK+'"/>'+upR+'<path d="M166 108l8-6M168 120l9 0M164 96l5-8" stroke="#f5b800" stroke-width="3" stroke-linecap="round"/>';
 if(m==='pensando')return '<path d="M66 172q-6 12 14 16" stroke="'+JK+'" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="82" cy="188" r="7" fill="'+SK+'"/><path d="M134 170q14-8 2-30" stroke="'+JK+'" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="130" cy="138" r="8" fill="'+SK+'"/>'+
  '<g font-family="Nunito,system-ui,sans-serif" font-weight="900" fill="#1f9cf0"><text x="150" y="70" font-size="30">?</text><text x="168" y="48" font-size="18">?</text></g>';
 return box;
}
function svg(mood,size){
 mood=mood||'feliz';size=size||120;
 var extra='';
 if(mood==='festa')extra='<g><path d="M30 60l6 6M36 60l-6 6" stroke="#f5b800" stroke-width="3"/><circle cx="170" cy="70" r="4" fill="#ff6b9a"/><circle cx="26" cy="150" r="3.5" fill="#1f9cf0"/><path d="M168 160l5-9 5 9z" fill="#14a38b"/><rect x="40" y="30" width="7" height="7" rx="1" fill="#1f9cf0" transform="rotate(20 43 33)"/><path d="M150 28q4 6 0 12" stroke="#ff6b9a" stroke-width="3" fill="none"/></g>';
 if(mood==='dormindo')extra='<g font-family="Nunito,system-ui,sans-serif" font-weight="900" fill="#7c8ea6"><text x="150" y="60" font-size="22">z</text><text x="166" y="40" font-size="16">z</text></g>';
 return '<svg class="mila" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="'+size+'" height="'+(size*1.2)+'" role="img" aria-label="Mila, a engenheira de MM">'+
 '<ellipse cx="100" cy="232" rx="48" ry="7" fill="#000" opacity=".12"/>'+
 // cabelo de trás
 '<path d="M42 96q-2-58 58-60q60 2 58 60q2 30-10 44l-96 0q-12-14-10-44z" fill="'+HR+'"/>'+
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
 '<ellipse cx="44" cy="104" rx="8" ry="11" fill="'+SKD+'"/><ellipse cx="156" cy="104" rx="8" ry="11" fill="'+SKD+'"/>'+
 // franja
 '<path d="M44 92q4-52 56-54q52 2 56 54q-16-4-26-20q-6 14-30 18q8-8 6-20q-14 18-46 22q-8 0-16 0z" fill="'+HR+'"/>'+
 '<path d="M70 52q20-12 48-6" stroke="'+HRL+'" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>'+
 // presilha de engrenagem
 '<g transform="translate(140 64)"><circle r="10" fill="#f5b800"/><g fill="#f5b800"><rect x="-3" y="-14" width="6" height="6" rx="1"/><rect x="-3" y="8" width="6" height="6" rx="1"/><rect x="-14" y="-3" width="6" height="6" rx="1"/><rect x="8" y="-3" width="6" height="6" rx="1"/></g><circle r="4" fill="#c98f00"/></g>'+
 eyes(mood)+
 '<ellipse cx="70" cy="117" rx="8" ry="5" fill="#ff8f8f" opacity=".45"/><ellipse cx="130" cy="117" rx="8" ry="5" fill="#ff8f8f" opacity=".45"/>'+
 mouth(mood)+extra+'</svg>';
}
window.Mascote={svg:svg,nome:'Mila'};
})();
