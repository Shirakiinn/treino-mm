/* Troca os emojis do sistema por ícones 3D (Fluent Emoji 3D, Microsoft, licença MIT) em web/fe3d/.
   Assim o app tem o mesmo visual em qualquer celular. Funciona sozinho: observa o que é desenhado na tela. */
(function(){
'use strict';
var M={"🪪": "identification_card", "🤝": "handshake", "👥": "busts_in_silhouette", "🙌": "raising_hands", "📈": "chart_increasing", "🥉": "3rd_place_medal", "🥈": "2nd_place_medal", "💎": "gem_stone", "🚚": "delivery_truck", "💼": "briefcase", "🦊": "fox", "🐼": "panda", "🐯": "tiger_face", "🦉": "owl", "🐧": "penguin", "🐙": "octopus", "🐱": "cat_face", "🐶": "dog_face", "🎧": "headphone", "☕": "hot_beverage", "🌵": "cactus", "🌻": "sunflower", "🎮": "video_game", "⚽": "soccer_ball", "🍕": "pizza", "👉": "backhand_index_pointing_right", "⏳": "hourglass_not_done", "🦁": "lion", "🇺🇸": "flag_us", "🇧🇷": "flag_br", "🎸": "guitar", "💄": "lipstick", "⛓": "chains", "🤘": "sign_of_the_horns", "💈": "barber_pole", "🪙": "coin", "👕": "t_shirt", "🛍": "shopping_bags", "🪜": "ladder", "🔥": "fire", "🧠": "brain", "🎯": "bullseye", "🧊": "ice", "🖥": "desktop_computer", "⚡": "high_voltage", "📖": "open_book", "✅": "check_mark_button", "🎓": "graduation_cap", "🔍": "magnifying_glass_tilted_left", "📕": "closed_book", "🎉": "party_popper", "⚙": "gear", "📊": "bar_chart", "🗂": "card_index_dividers", "📱": "mobile_phone", "✨": "sparkles", "💡": "light_bulb", "🔗": "link", "🧪": "test_tube", "✍": "writing_hand", "⚠": "warning", "📑": "bookmark_tabs", "🗺": "world_map", "🏅": "sports_medal", "🎨": "artist_palette", "🔄": "counterclockwise_arrows_button", "☀": "sun", "🌙": "crescent_moon", "⚫": "black_circle", "📚": "books", "🏆": "trophy", "🧩": "puzzle_piece", "🌋": "volcano", "💯": "hundred_points", "🥇": "1st_place_medal", "💪": "flexed_biceps", "👀": "eyes", "🔁": "repeat_button", "🎫": "ticket", "🔎": "magnifying_glass_tilted_right", "📝": "memo", "🧾": "receipt", "📦": "package", "🏭": "factory", "💰": "money_bag", "📒": "ledger", "🏦": "bank", "🛠": "hammer_and_wrench", "🏠": "house", "👤": "bust_in_silhouette", "🚨": "police_car_light", "🎲": "game_die", "⏱": "stopwatch", "📋": "clipboard", "🗓": "spiral_calendar", "📅": "calendar", "⭐": "star", "🎁": "wrapped_gift", "🚀": "rocket", "👋": "waving_hand", "😴": "sleeping_face", "💬": "speech_balloon", "📌": "pushpin", "🔒": "locked", "🔔": "bell", "🌱": "seedling", "🏁": "chequered_flag", "👑": "crown", "❓": "red_question_mark", "🔊": "speaker_high_volume", "🔇": "muted_speaker", "⬇": "down_arrow", "🃏": "joker", "📘": "blue_book", "🧱": "brick", "🛒": "shopping_cart", "💔": "broken_heart", "❤": "red_heart", "🤍": "white_heart", "⏭": "next_track_button", "💫": "dizzy", "🌟": "glowing_star", "❌": "cross_mark"};
var keys=Object.keys(M).sort(function(a,b){return b.length-a.length});
var RE=new RegExp('('+keys.map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|')+')\uFE0F?','g');
var TEST=new RegExp(RE.source);
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,OPTION:1,SELECT:1,CODE:1,IFRAME:1,TITLE:1};
function swap(t){
 var s=t.nodeValue;if(!TEST.test(s))return;
 var p=t.parentNode;if(!p||SKIP[p.nodeName]||(p.closest&&p.closest('[data-noico]')))return;
 var f=document.createDocumentFragment(),i=0,m;RE.lastIndex=0;
 while((m=RE.exec(s))){
  if(m.index>i)f.appendChild(document.createTextNode(s.slice(i,m.index)));
  var im=document.createElement('img');im.className='fe';im.alt=m[1];im.draggable=false;im.src='fe3d/'+M[m[1]]+'.webp';im.decoding='async';f.appendChild(im);
  i=m.index+m[0].length;
 }
 if(i<s.length)f.appendChild(document.createTextNode(s.slice(i)));
 p.replaceChild(f,t);
}
function walk(n){
 if(n.nodeType===3)return swap(n);
 if(n.nodeType!==1||SKIP[n.nodeName])return;
 var w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT,null),L=[],x;while((x=w.nextNode()))L.push(x);
 L.forEach(swap);
}
var q=[],sched=false;
function flush(){sched=false;var l=q;q=[];l.forEach(function(n){if(n.isConnected)walk(n)})}
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){q.push(n)})});if(!sched){sched=true;(window.queueMicrotask||setTimeout)(flush)}})
 .observe(document.body,{childList:true,subtree:true});
walk(document.body);
window.Ico={walk:walk};
})();
