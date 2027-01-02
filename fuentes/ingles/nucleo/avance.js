// Avance: qué lección toca, qué está abierto, el nivel, la racha y el rango. La partida (S) llega siempre como argumento; guardarla es cosa de la página
// S.g[lección]={st: fases superadas, 3 es completa · s: estrellas} · S.lvl: nivel elegido · S.days[día]: ejercicios de ese día
const viaG=(S,id)=>S.g[id]||{st:0,s:0}, viaHecha=(S,n)=>viaG(S,n.id).st>=3;
// La que toca es la primera sin completar desde el nivel elegido. Las anteriores a ella también están abiertas
const viaPrimera=S=>Math.max(0,NODES.findIndex(n=>n.l===(S.lvl||"A0")));
const viaActual=S=>{const p=viaPrimera(S);return NODES.find(n=>n.ix>=p&&!viaHecha(S,n))||NODES.at(-1)};
const viaAbierta=(S,n)=>n.ix<=viaActual(S).ix||viaHecha(S,n);
const viaNivel=S=>S.lvl?viaActual(S).l:"A0";
// Una lección nunca pierde fases ni estrellas
const viaPon=(S,id,st,s=0)=>{const o=viaG(S,id);S.g[id]={st:Math.max(o.st,st),s:Math.max(o.s,s)}};
const viaElige=(S,l)=>{S.lvl=l;S.lt=Date.now();S.pick=Date.now()};
const viaCuenta=(S,n=1)=>{const d=dayStr();S.days[d]=(S.days[d]||0)+n};
// Días seguidos, contando también los de la otra asignatura (otros). Hoy no la rompe si aún no se ha hecho nada. Apunta la mejor en S.best
const viaRacha=(S,otros={})=>{const D=x=>S.days[x]||otros[x];let n=0,d=new Date();if(!D(dayStr(d)))d.setDate(d.getDate()-1);while(D(dayStr(d))){n++;d.setDate(d.getDate()-1)}if(n>(S.best||0))S.best=n;return n};
const viaRango=S=>{const n=Math.floor(Math.sqrt((S.xp||0)/120))+1;return{n,from:120*(n-1)**2,to:120*n**2,t:["Turista","Pasajero","Viajero","Explorador","Vecino","Guía","Maquinista","Jefe de estación","Leyenda"][Math.min(8,Math.floor((n-1)/2))]}};
const viaEstrellas=S=>Object.values(S.g).reduce((a,b)=>a+b.s,0);
