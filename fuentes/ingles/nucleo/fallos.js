// Qué fallos se practican, con qué ejercicios y cuándo se ofrece. La partida (S) llega siempre como argumento
// S.cl[tipo]: {t: cuándo se cerró, r: día desde el que puede volver a salir} · S.clD: último día en que se ofreció (una vez al día como mucho)
// En qué puesto del diario salió cada ejercicio por última vez, y los n que hace más que no se ven (los de elegir, algo más tarde)
const falVistos=S=>{const m={};(S.log||[]).forEach((l,i)=>{m[bk(l.k)]=i});return m};
const falAntiguos=(S,L,n)=>{const m=falVistos(S);return L.map(e=>[(m[e.key]??-1)+(e.k==="c"?30:0)+Math.random()*10,e]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1])};
// Los fallos de un tipo en tres semanas, uno por ejercicio y sin los dictados
const falDe=(S,c)=>[...new Map((S.log||[]).filter(x=>!x.ok&&x.c===c&&Date.now()-x.t<21*864e5&&exByKey(x.k)&&exByKey(x.k).k!=="d").map(x=>[bk(x.k),x])).values()];
// Cuatro ejercicios para arreglarlo: de los apartados donde se falló y, si no llegan, de la lección que lo explica. No repite los tres fallos que se enseñan antes
const falCuatro=(S,c)=>{ const L=falDe(S,c), ya=new Set(L.slice(-3).map(x=>bk(x.k))), m=falVistos(S), S0=new Set(L.map(x=>{const e=exByKey(x.k);return e.u+":"+e.sc})), out=[];
  const de=(u,sc)=>shuf((UNIT[u]?.ex||[]).filter(e=>(sc===undefined||e.sc===sc)&&e.k!=="d"&&!ya.has(e.key)&&!out.includes(e))).sort((a,b)=>(m[a.key]??-1)-(m[b.key]??-1));
  const G=[...S0].reverse().map(k=>de(k.split(":")[0],+k.split(":")[1])); for(let i=0;out.length<4&&i<8;i++)G.forEach(g=>{if(g[i]&&out.length<4)out.push(g[i])}); const u=ERR[c][2]; if(out.length<4&&u&&(S.g?.[u]?.st||0)>=1)out.push(...de(u).slice(0,4-out.length)); return out.map(soft) };
// El tipo que toca ofrecer: tres ejercicios distintos fallados en una semana, el último desde «from», y sin estar descansando
const falRepetido=(S,from)=>{ if(S.clD===dayNo())return null; const now=Date.now(),B={}; (S.log||[]).forEach(x=>{const c=S.cl?.[x.c]; if(x.ok||!OTRAF[x.c]||now-x.t>7*864e5||c&&(x.t<=c.t||dayNo()<c.r)||!exByKey(x.k))return; (B[x.c]??={k:new Set(),t:0}).k.add(bk(x.k)); B[x.c].t=Math.max(B[x.c].t,x.t)});
  return Object.entries(B).filter(([c,o])=>o.k.size>=3&&o.t>=from&&falCuatro(S,c).length>1).sort((a,b)=>b[1].k.size-a[1].k.size||b[1].t-a[1].t)[0]?.[0]||null };
const falCierra=(S,c,d)=>{S.cl={...S.cl,[c]:{t:Date.now(),r:dayNo()+d}}};
// ¿Ya había fallado en este apartado en dos semanas? · ¿La última vez falló este ejercicio? (se mira antes de apuntar la respuesta de ahora)
const falAntes=(S,e)=>(S.log||[]).some(x=>{if(x.ok||x.c==="blank"||Date.now()-x.t>14*864e5)return false;const o=exByKey(x.k);return !!o&&o.u===e.u&&o.sc===e.sc});
const falResistia=(S,e)=>[...(S.log||[])].reverse().find(x=>bk(x.k)===bk(e.key))?.ok===0;
