// La frase entera con la parte del alumno (o la buena) señalada
function sent(e,v,right,T){ const m=x=>x?`<${T}>${esc(x)}</${T}>`:`<${T} class="nil">…</${T}>`;
  if(e.vt==="s")return `${esc(e.en)} <i lang="es">«${esc(e.a)}»</i>`;
  if(e.k==="g")return fixs(noh(e.q).split("___").map((p,i,A)=>esc(p)+(i<A.length-1?m(v[i]):"")).join(""));
  if(e.k==="c")return e.q.includes("___")?fixs(esc(noh(e.q)).replace("___",m(v[0]))):m(v[0]);
  const w=v[0].split(/\s+/).filter(Boolean), o=right[0].split(/\s+/).filter(Boolean), A=align(w.map(norm),o.map(norm)).filter(x=>x[0]!=="+"); return A.map((x,i)=>x[0]==="-"?m(w[i]):esc(w[i])).join(" "); }
const WMEAN=x=>DK.flatMap(d=>d.w).find(w=>w.en===x||w.es===x);
function diagOf(e,v){ if(e.k==="m")return{c:"vocab",t:""};
  if(e.vt==="s")return{c:"read",right:[e.a],t:e.msg[v[0]]||""};
  if(e.vt==="z"&&e.sel!=null&&!e.pos.includes(e.sel)){const p=e.pos[0];return{c:diag(e.q,e.a[0]).c,right:[closest(v[0]||"",e.a)],t:`*${cut(e.words[e.sel])}* está bien. El fallo está ${p<e.sel?"antes":"después"}, en *${cut(e.words[p])}*.`}}
  if(trapped(e,v[0])){const U=w=>`*${cap(w)}* ${USO[w]}.`;return{c:/^(a|an)$/.test(e.trap)?"art":/^th/.test(e.trap)?"pron":"aux",right:[closest(v[0],e.a)],t:`Has puesto *${e.trap}*. ${U(e.trap)} ${U(e.pairw)}`}} const right=e.k==="g"?e.a.map((l,i)=>closest(v[i]||"",l)):e.k==="c"?[e.a]:[closest(v[0]||"",e.a)];
  if(e.sk||e.big){const w=WMEAN(v[0]);return{c:"vocab",right,t:w&&v[0]!==e.a?`Has elegido «${w.es}», que se dice *${w.en}*.`:v[0]?`Has puesto *${v[0]}*.`:""}}
  if(e.k==="e"&&norm(v[0]||"")===norm(e.q)){const P=x=>String(x).replace(/\s+/g," ").replace(/[.\s]+$/,"").trim().toLowerCase();kind2=P(v[0])===P(e.q)?"":"sig";return{right,...diag(v[0],right[0],"same")}};
  if(e.k==="c"&&!e.q.includes("___"))return{c:"read",right,t:""};
  const i=e.k==="g"?e.a.findIndex((l,j)=>!same(v[j],l)):0; let n=0; CU=e.u||""; locU(); CTX=toks(e.k==="g"||e.k==="c"?e.q.replace(/___/g,()=>right[n++]||""):right[0]);
  const d=diag(v[i]||"",right[i]); if(/^(Has puesto|Casi|Se parecen)/.test(d.t)&&(e.k==="c"||(e.k==="g"||e.vt==="z")&&/^Has puesto/.test(d.t))){ const z0=e.vt==="z", g0=z0?zfix(e,v[0]):e.k==="g"?v[i]||"":v[0], r0=z0?zfix(e,right[0]):right[i]; d.t=(e.k==="c"&&WO[e.key+">"+g0])||cmpT(g0,r0)||TO(g0,r0)||(e.k==="c"?"":d.t) } return{right,...d}; }
// Otras formas correctas: unir con «although» en una sola frase, o escribir solo la contestación de un diálogo
const RAW={"b2-10:A3":/^\s*(i like (the|my) job,? (although|but|though) the pay is low|(although|though) i like (the|my) job,? the pay is low)\s*\.?\s*$/i};
const also=(e,x)=>!!RAW[e.key]?.test(x||"")||/^«.+» «.+»$/.test(e.a[0])&&same(x,e.a.map(a=>a.match(/«[^»]+»$/)?.[0]||a));
const ruleBox=e=>{const u=UNIT[e.u],s=u?.sec[e.sc];return s?.x0?`<details class="rl"><summary><span>Repasar: ${md(s.f||s.t)}</span></summary><div><p>${gl(md(s.r))}</p>${solved(s.x0)}</div></details>`:""};
// Lo que ha escrito en lugar de la palabra tocada
const zfix=(e,t)=>{const n=e.words.length-1-e.sel,W=t.split(" ");return W.slice(e.sel,W.length-n).join(" ").replace(/[.?!,]+$/,"")||"…"};
