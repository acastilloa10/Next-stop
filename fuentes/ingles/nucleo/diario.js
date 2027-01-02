// Diario de respuestas y lo que se saca de él: el progreso real y los puntos de mejora. La partida (S) llega siempre como argumento
// S.log: las 900 últimas, en orden. {t: cuándo, k: ejercicio, ok: 1 o 0} y, si falla, a: lo que se respondió · c: tipo de fallo
const diaNota=(S,e,ok,given,c)=>{ S.log=[...(S.log||[]),{t:Date.now(),k:e.key,ok:ok?1:0,...(ok?{}:{a:String(given||"").slice(0,90),c:c||"blank"})}].slice(-900) };
// Aciertos de esta semana (a) y la anterior (b), por lección (U, de peor a mejor), por familia (F) y fallos repetidos en tres semanas (R)
const diaStats=S=>{ const L=(S.log||[]), T={}, E={}, now=Date.now(), W=7*864e5, a={n:0,ok:0}, b={n:0,ok:0};
  for(const x of L){ const w=now-x.t<W?a:now-x.t<2*W?b:null; if(w){w.n++;w.ok+=x.ok} const u=exByKey(x.k)?.u; if(u)(T[u]??=[]).push(x); if(!x.ok&&x.c&&!["blank","same","read","other"].includes(x.c)&&ERR[x.c])(E[x.c]??=[]).push(x); }
  // Cuenta lo último que has hecho de cada lección (hasta 15 respuestas): si mejoras, se nota
  const U=Object.entries(T).map(([id,x])=>{const l=x.slice(-15),ok=l.filter(y=>y.ok).length;return{u:UNIT[id],n:l.length,ok,p:Math.round(100*ok/l.length),bad:l.filter(y=>!y.ok)}}).sort((x,y)=>x.p-y.p||y.n-x.n);
  const F=Object.entries(FAM).map(([f,t])=>{const x=U.filter(y=>y.u.fam===f),n=x.reduce((s,y)=>s+y.n,0),ok=x.reduce((s,y)=>s+y.ok,0);return{f,t,n,p:n?Math.round(100*ok/n):null}});
  const R=Object.entries(E).map(([c,x])=>({c,n:x.filter(y=>now-y.t<21*864e5).length,x})).filter(y=>y.n>=2).sort((x,y)=>y.n-x.n);
  return{L,a,b,U,F,R} };
// Los últimos fallos que aún no se han acertado después, del más reciente al más antiguo. Las variantes de un ejercicio cuentan como él
const diaPendientes=S=>{const L=S.log||[],okAt={}; L.forEach(x=>{if(x.ok)okAt[bk(x.k)]=x.t}); return [...new Map(L.filter(x=>!x.ok&&exByKey(x.k)&&!(okAt[bk(x.k)]>=x.t)).map(x=>[bk(x.k),x])).values()].slice(-8).reverse()};
