const pickU=(u,plan)=>{const salt=Date.now().toString(36).slice(-5)+Math.floor(Math.random()*36**2).toString(36),seen=new Set();return plan.flatMap((n,k)=>n?pickEx(u.id,k,n,salt+k,seen):[])};
const oneOf=(u,k=Math.random()*3|0)=>{const g=u.sec[k].g.length;return ex(`${u.id}:${"ABC"[k]}#${Math.random()*g|0}-${Math.floor(Math.random()*36**6).toString(36)}r`)};
const C=(t,b,x={})=>({k:"card",html:`<h2>${t}</h2>${b}`,...x});
const STG=[["Explicación","graduation-cap"],["Ejercicios","puzzle-piece"],["Reto","flag-checkered"]];
function bossItems(l){return shuf(UNITS.filter(u=>u.l===l)).slice(0,12).map(u=>oneOf(u,1+(Math.random()*2|0)))}
