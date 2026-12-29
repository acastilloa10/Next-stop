const zcard=(t,b,x="")=>({k:"card",key:"card",html:`<h2>${t}</h2><p class="big1">${b}</p>${x}`});
// Para quien empieza: traducir y corregir con fichas en vez de teclado
function soft(e){ if(e.vt||e.l!=="A1"||!["t","e"].includes(e.k))return e; const has=e.a[0].toLowerCase().split(/\W+/); return{...e,k:"o",wrong:e.k==="e",ask:e.k==="e"?"Esta frase tiene **un error**. Escríbela bien con las fichas (sobra alguna)":e.ask,name:e.k==="e"?"Escríbela bien":"Traduce con fichas",x:fixed(["is","are","do","does","the","not","am","to"].filter(w=>!has.includes(w)),e.key).slice(0,2)} }
function build(n,st,k=0){
  if(n.boss){ const l=n.l; if(l==="A0"){const w=ZERO.flatMap(z=>z.w),f=ZERO.flatMap(z=>z.f.map(x=>zo(x,z.id)));return shuf([...pickN(w,8).map((x,i)=>zc(x,["es","en","au"][i%3])),...pickN(f,5)])} return pickN(UNITS.filter(u=>u.l===l),12).map(u=>soft(pickN(u.ex.filter(e=>e.k!=="d"),1)[0])) }
  if(n.l==="A0"){ const w=n.w;
    if(st===0){ const out=[zcard("La idea",md(n.i))]; w.forEach((x,j)=>{out.push({k:"new",w:x,key:"n"+x.key});if(j%2||j===w.length-1)out.push(zc(x,j%4===1?"en":"es",w.slice(0,Math.max(3,j+1))))}); out.push({...zcard("Ahora, en frases","Mira cómo se juntan las palabras que acabas de aprender.",n.f.map(f=>`<div class="exm">${spk(f.en)}<span><b lang="en">${esc(f.en)}</b><i>${esc(f.es)} · suena «${esc(f.pr)}»</i></span></div>`).join(""))},zo(n.f[0],n.id),zcard("Truco",md(n.t))); return out }
    if(st===1) return [zm(apart(shuf(w),4),n.id),...shuf([...pickN(w,2).map(x=>zc(x,"en")),...pickN(w,2).map(x=>zc(x,"es")),...pickN(w,2).map(x=>zc(x,"au"))]),...n.f.map(f=>zo(f,n.id))];
    return shuf([...pickN(w,2).map(x=>zc(x,"au")),...pickN(w,3).map(x=>zc(x,"es")),zc(pickN(w,1)[0],"en"),...pickN(n.f,2).map(f=>zo(f,n.id))]); }
  const C=(t,b,x={})=>({k:"card",key:"card",html:`<div class="th"><h2>${t}</h2>${b}</div>`,...x});
  if(st===0){ const g=n.ex.filter(e=>e.sc===0&&e.k==="c").slice(0,2); return [
    C("La idea, desde cero",`${idea1(n)}${eq1(n)}${tline(n.tl)}`),
    ...(n.words.length>2?[C("Palabras que vas a necesitar",`<p class="mut">Tócalas para oírlas.</p>${words1(n)}`)]:[]),
    C("Paso a paso",`<p class="mut">Vamos a montar una frase juntos.</p>${steps1(n)}`),
    C("Cómo se forma",forms1(n)),
    C("Cuándo se usa",uses1(n)+(n.k?`<h3 aria-level="2">Palabras que te dan la pista</h3>${kw1(n)}`:"")),
    C("¿Por qué es así?",why1(n)+tip(n.t)),
    ...(n.not?[C("No lo confundas",vs1(n))]:[]),
    C("Errores típicos",bad1(n),{btn:"Probar"}), ...g.map(e=>({...e}))] }
  const it=n.ex.filter(e=>e.k!=="d");
  if(st===1){ const s=n.sec[k]; return [C(`Ejercicio ${s.k}: ${esc(s.t)}`,s.x?`<p class="big1">${md(s.r)}</p>`:`<p class="big1">${gl(md(s.r))}</p>${solved(s.x0)}`,{btn:"Empezar"}),...mix(n.ex.filter(e=>e.sc===k),k).map(soft)] }
  return mixReto(shuf([0,1,2].flatMap(j=>pickN(it.filter(e=>e.sc===j),j<2?3:2)))).map(soft);
}
