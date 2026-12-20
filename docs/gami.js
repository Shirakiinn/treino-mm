/* Gamificação do Treino MM: XP, ofensiva (dias seguidos), proteção de ofensiva, meta diária,
   níveis e conquistas. Estado em localStorage 'tmm-gami' (sincronizado; junta por dia).
   API: Gami.addXP(pontos, motivo, extra) · Gami.stats() · Gami.on(fn) · Gami.celebrate(opts)
   Evento window 'tmm-xp' {detail:{xp, motivo, stats}}. No app Android manda os números para o widget e o lembrete. */
(function(){
'use strict';
var KEY='tmm-gami', A=window.AndroidApp||null;
function day(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function addDays(k,n){var p=k.split('-');var d=new Date(+p[0],+p[1]-1,+p[2]+n);return day(d)}
function load(){var s;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}s=s||{};
 s.xp=s.xp||{};s.xpm=s.xpm||{};s.frz=s.frz||[];s.ach=s.ach||{};s.cnt=s.cnt||{};if(s.goal==null)s.goal=50;if(s.freezes==null)s.freezes=1;if(s.best==null)s.best=0;
 if(!s.log){s.log=s.frz.map(function(d){return {t:'frz',d:d}})} /* histórico começa com as proteções já usadas */
 return s}
var S=load();
function save(){localStorage.setItem(KEY,JSON.stringify(S))}
function active(k){return (S.xp[k]||0)>0||S.frz.indexOf(k)>=0}
function total(){var t=0;for(var k in S.xp)t+=S.xp[k];return t}

/* Proteção: se ficou dias sem estudo, cada proteção cobre um dia perdido (até acabar).
   Tudo fica registrado em S.log (histórico da ofensiva) e S.note (aviso para mostrar ao abrir o app). */
function streakAt(k){var n=0;while(active(k)){if((S.xp[k]||0)>0)n++;k=addDays(k,-1)}return n}
function logEv(e){S.log=(S.log||[]).filter(function(x){return !(x.t===e.t&&x.d===e.d)});S.log.push(e);S.log.sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0});if(S.log.length>40)S.log=S.log.slice(-40)}
function applyFreezes(){
 var today=day(),y=addDays(today,-1),last=null;
 Object.keys(S.xp).concat(S.frz).forEach(function(k){if(k<today&&(!last||k>last))last=k});
 if(!last||active(y))return;
 var miss=[],k=addDays(last,1);while(k<=y){miss.push(k);k=addDays(k,1)}
 var prev=streakAt(last);
 if(miss.length&&miss.length<=S.freezes){
  S.freezes-=miss.length;S.frzT=Date.now();S.frz=S.frz.concat(miss);S.usedFrz=miss;
  miss.forEach(function(d){logEv({t:'frz',d:d,n:prev})});
  S.note={t:'frz',days:miss,n:prev,left:S.freezes,on:today};save();
 } else if(prev>0&&S.lostLast!==last){
  S.lostLast=last;logEv({t:'lost',d:today,n:prev,miss:miss.length,frz:S.freezes});
  S.note={t:'lost',n:prev,miss:miss.length,frz:S.freezes,on:today};save();
 }
}
function streak(){
 var k=day(),n=0;if(!active(k))k=addDays(k,-1);
 while(active(k)){if((S.xp[k]||0)>0)n++;k=addDays(k,-1)}return n; /* dia protegido mantém a ofensiva, mas não soma */
}
var LV=[0,100,250,500,900,1400,2000,2800,3800,5000,6500,8500,11000,14000,18000];
function level(t){var i=0;while(i<LV.length-1&&t>=LV[i+1])i++;var nx=LV[i+1]||LV[i]+5000;return {n:i+1,from:LV[i],to:nx,pct:Math.round((t-LV[i])*100/(nx-LV[i]))}}
function week(){var o=[],k=day();for(var i=6;i>=0;i--){var d=addDays(k,-i);o.push({d:d,xp:S.xp[d]||0,frz:S.frz.indexOf(d)>=0})}return o}

var ACH=[
 {id:'aula1',ic:'🎓',t:'Primeira aula',d:'Concluir uma aula'},
 {id:'aula10',ic:'📚',t:'Dez aulas',d:'Concluir 10 aulas'},
 {id:'curso',ic:'🏆',t:'Curso completo',d:'Concluir todas as aulas',mod:'mm'},
 {id:'mod',ic:'🧩',t:'Módulo fechado',d:'Concluir um módulo inteiro',mod:'mm'},
 {id:'of3',ic:'🔥',t:'Esquentando',d:'Ofensiva de 3 dias'},
 {id:'of7',ic:'🔥',t:'Uma semana',d:'Ofensiva de 7 dias'},
 {id:'of30',ic:'🌋',t:'Imparável',d:'Ofensiva de 30 dias'},
 {id:'xp500',ic:'⚡',t:'500 XP',d:'Somar 500 XP'},
 {id:'xp2000',ic:'⚡',t:'2.000 XP',d:'Somar 2.000 XP'},
 {id:'rev50',ic:'🧠',t:'Memória afiada',d:'Revisar 50 cartões'},
 {id:'rev300',ic:'🧠',t:'Memória de elefante',d:'Revisar 300 cartões'},
 {id:'quiz100',ic:'💯',t:'Gabaritou',d:'Acertar tudo no quiz de uma aula'},
 {id:'simu',ic:'🎯',t:'Primeiro simulado',d:'Entregar um simulado da C_TS452',mod:'mm'},
 {id:'simu70',ic:'🥇',t:'Aprovado',d:'Passar da nota de corte (76%) num simulado',mod:'mm'},
 {id:'meta7',ic:'✅',t:'Meta firme',d:'Bater a meta diária 7 vezes'},
 {id:'sdmod',ic:'🧩',t:'Módulo de vendas fechado',d:'Concluir um módulo inteiro do SD',mod:'sd'},
 {id:'sdcurso',ic:'🏆',t:'Curso de SD completo',d:'Concluir as 30 aulas de SD',mod:'sd'},
 {id:'sdsimu',ic:'🎯',t:'Primeiro simulado de SD',d:'Entregar um simulado da C_TS462',mod:'sd'},
 {id:'sdsimu82',ic:'🥇',t:'Aprovado em SD',d:'Passar da nota de corte (82%) num simulado da C_TS462',mod:'sd'}
];
var listeners=[];
function emit(x){listeners.forEach(function(f){try{f(x)}catch(e){}})}
function unlock(id){if(S.ach[id])return null;S.ach[id]=Date.now();var a=ACH.filter(function(x){return x.id===id})[0];return a}

function stats(){
 var k=day(),t=total(),st=streak();
 var nd=0,dn={};try{dn=JSON.parse(localStorage.getItem('tmm-done'))||{}}catch(e){}nd=Object.keys(dn).length;
 return {today:S.xp[k]||0,goal:S.goal,total:t,streak:st,best:Math.max(S.best,st),freezes:S.freezes,doneToday:(S.xp[k]||0)>=S.goal,
  studiedToday:(S.xp[k]||0)>0,level:level(t),week:week(),lessons:nd,ach:S.ach,cnt:S.cnt,due:window.Flash?Flash.dueCount():0};
}
function push(){
 if(!A||!A.setStats)return;
 var s=stats();var nx=window.__nextLesson?window.__nextLesson():null;
 try{A.setStats(JSON.stringify({day:day(),today:s.today,goal:s.goal,streak:s.streak,lastDay:lastActive(),freezes:s.freezes,total:s.total,level:s.level.n,due:s.due,next:nx?('Aula '+nx.n+': '+nx.title):'',nextN:nx?String(nx.n):'',wk:s.week.map(function(w){return w.frz?-1:w.xp}),best:s.best,plus:window.Plus?Plus.widget():null,mila:window.MilaX&&MilaX.widget?MilaX.widget():null}))}catch(e){}
}
function lastActive(){var l='';Object.keys(S.xp).forEach(function(k){if(S.xp[k]>0&&k>l)l=k});S.frz.forEach(function(k){if(k>l)l=k});return l}

function addXP(n,motivo,extra){
 n=Math.round(+n||0);if(n<=0&&motivo!=='check')return stats();
 var k=day(),before=stats();
 S.xp[k]=(S.xp[k]||0)+n;
 /* XP de módulo que não é MM fica marcado em xpm (o de MM é o resto; ver web/modulos.js) */
 var md=(extra&&extra.mod)||(window.Modulos?Modulos.ativo():'mm');
 if(md&&md!=='mm'){S.xpm[md]=S.xpm[md]||{};S.xpm[md][k]=(S.xpm[md][k]||0)+n}
 var after=stats(),news=[];
 if(after.streak>S.best)S.best=after.streak;
 if(!before.studiedToday&&after.studiedToday&&after.streak===1)logEv({t:'ini',d:k,n:1});
 // a cada 7 dias de ofensiva ganha uma proteção (máximo 2)
 if(after.streak>before.streak&&after.streak%7===0&&S.freezes<2){S.freezes++;S.frzT=Date.now();logEv({t:'gan',d:k,n:after.streak});news.push({ic:'🧊',t:'Proteção de ofensiva',d:'Ganhou 1 proteção: ela cobre um dia sem estudo.'})}
 if(!before.doneToday&&after.doneToday){S.cnt.meta=(S.cnt.meta||0)+1}
 if(motivo)S.cnt[motivo]=(S.cnt[motivo]||0)+1;
 var chk=function(c,id){if(c){var a=unlock(id);if(a)news.push(a)}};
 chk(after.streak>=3,'of3');chk(after.streak>=7,'of7');chk(after.streak>=30,'of30');
 chk(after.total>=500,'xp500');chk(after.total>=2000,'xp2000');
 chk((S.cnt.cartao||0)>=50,'rev50');chk((S.cnt.cartao||0)>=300,'rev300');
 chk((S.cnt.meta||0)>=7,'meta7');
 if(window.Modulos&&Modulos.ativo()==='sd'){var qsd=Modulos.questoes('sd');chk(motivo==='simulado','sdsimu');chk(motivo==='simulado'&&extra&&extra.pct>=((qsd&&qsd.prova&&qsd.prova.corte)||82),'sdsimu82')}
 if(!window.Modulos||Modulos.ativo()==='mm'){chk(motivo==='simulado','simu');chk(motivo==='simulado'&&extra&&extra.pct>=((window.QUESTOES&&QUESTOES.prova&&QUESTOES.prova.corte)||76),'simu70')}
 chk(after.lessons>=1,'aula1');chk(after.lessons>=10,'aula10');
 var pre=md==='mm'?'':md==='sd'?'sd':null;if(pre!=null){if(extra&&extra.modulo)chk(true,pre+'mod');if(extra&&extra.curso)chk(true,pre+'curso')}
 save();
 var ev={xp:n,motivo:motivo,before:before,stats:stats(),news:news,streakUp:!before.studiedToday&&after.studiedToday,goalHit:!before.doneToday&&after.doneToday};
 emit(ev);try{window.dispatchEvent(new CustomEvent('tmm-xp',{detail:ev}))}catch(e){}
 push();
 return ev;
}

/* quiz das aulas (thread de chamados/quizzes dispara 'tmm-quiz') */
window.addEventListener('tmm-quiz',function(e){var d=e.detail||{};if(d.total&&d.acertos===d.total){if(unlock('quiz100')){save()}}});

/* junção na sincronização: XP por dia fica com o maior valor; conquistas por união */
window.SyncMerge=window.SyncMerge||{};
window.SyncMerge[KEY]=function(a,b){var x={},y={};try{x=JSON.parse(a)||{}}catch(e){}try{y=JSON.parse(b)||{}}catch(e){}
 x.xp=x.xp||{};x.ach=x.ach||{};x.frz=x.frz||[];x.cnt=x.cnt||{};
 for(var k in (y.xp||{}))x.xp[k]=Math.max(x.xp[k]||0,y.xp[k]);
 x.xpm=x.xpm||{};for(var m in (y.xpm||{})){x.xpm[m]=x.xpm[m]||{};for(k in y.xpm[m])x.xpm[m][k]=Math.max(x.xpm[m][k]||0,y.xpm[m][k])}
 for(k in (y.ach||{}))if(!x.ach[k])x.ach[k]=y.ach[k];
 for(k in (y.cnt||{}))x.cnt[k]=Math.max(x.cnt[k]||0,y.cnt[k]);
 (y.frz||[]).forEach(function(d){if(x.frz.indexOf(d)<0)x.frz.push(d)});
 x.best=Math.max(x.best||0,y.best||0);
 x.log=x.log||[];(y.log||[]).forEach(function(e){if(!x.log.some(function(z){return z.t===e.t&&z.d===e.d}))x.log.push(e)});x.log.sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0});if(x.log.length>40)x.log=x.log.slice(-40);
 if(x.frzT||y.frzT){if((y.frzT||0)>(x.frzT||0)){x.freezes=y.freezes;x.frzT=y.frzT}}
 else x.freezes=Math.min(x.freezes==null?1:x.freezes,y.freezes==null?1:y.freezes);
 if(y.goal!=null&&x.goal==null)x.goal=y.goal;
 return JSON.stringify(x);
};

applyFreezes();
window.Gami={
 addXP:addXP,stats:stats,on:function(f){listeners.push(f)},day:day,ach:ACH,
 setGoal:function(g){S.goal=g;save();push()},
 reload:function(){S=load();applyFreezes();push()},
 lastActive:lastActive,
 note:function(){var n=S.note;if(n){delete S.note;delete S.usedFrz;save()}return n&&n.on===day()?n:null},
 history:function(){return (S.log||[]).slice().reverse()},
 usedFreezes:function(){var u=S.usedFrz;if(u){delete S.usedFrz;save()}return u||null},
 push:push,
 addFreeze:function(){if(S.freezes>=2)return false;S.freezes++;S.frzT=Date.now();save();push();return true}
};
setTimeout(push,1500);
})();
