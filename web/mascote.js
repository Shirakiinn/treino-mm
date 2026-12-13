/* Mila, a engenheira de MM: mascote original do Treino MM (chibi, desenhada em SVG).
   Mascote.svg(humor, tamanho) -> string SVG. Humores: oi, feliz, festa, pensando, triste, dormindo, foco. */
(function(){
'use strict';
var SK='#f6d3b8', SKD='#e6b393', HR='#c4511f', HRL='#ee8a45', LIP='#c2183c', JK='#14a38b', JKD='#0e7f6c', PT='#2c3b57', BX='#d9a066', BXD='#b98142';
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
 '<g class="eyes">'+eyes(mood)+'</g>'+
 '<ellipse cx="70" cy="117" rx="8" ry="5" fill="#ff8f8f" opacity=".45"/><ellipse cx="130" cy="117" rx="8" ry="5" fill="#ff8f8f" opacity=".45"/>'+
 '<g fill="#c98466" opacity=".55"><circle cx="64" cy="112" r="1.3"/><circle cx="70" cy="109" r="1.3"/><circle cx="75" cy="113" r="1.3"/><circle cx="125" cy="113" r="1.3"/><circle cx="130" cy="109" r="1.3"/><circle cx="136" cy="112" r="1.3"/></g>'+
 mouth(mood)+extra+'</svg>';
}
window.Mascote={svg:svg,nome:'Mila'};
})();
