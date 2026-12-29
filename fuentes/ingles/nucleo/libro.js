function pagItems(u){ const P=PAG[u.id], T=(h2,b)=>({k:"card",key:"card",html:`<h2>${h2}</h2>${b}`}), mez=(o,k)=>fixed(o,k), W12=P.w;
  const blq=(a,b)=>W12.slice(a,b).flatMap((w,j)=>[{k:"new",w,key:"n"+w.key},...(j%2?[{...zc(w,j%4===1?"en":"es",W12.slice(0,Math.max(4,a+j+1))),l:u.l,key:`pg:${P.id}:w${a+j}`}]:[])]);
  const par=(a,n)=>({...zm(W12.slice(a,a+4),P.id),l:u.l,key:`pg:${P.id}:m${n}`}), ver=`<details class="dgv"><summary>Volver a leer el diálogo</summary>${dlgH(P,true)}</details>`;
  const preg=(q,k,ask,why,pre="")=>({k:"c",l:u.l,key:`pg:${P.id}:${k}`,q:q.en,es:q.es,o:mez(q.o,P.id+k),a:q.o[0],ask,why,pre,name:"Diálogo"});
  const T2={k:"t",l:u.l,key:`pg:${P.id}:t`,q:P.t2.es,a:P.t2.a.map(a=>a+(P.t2.es[0]==="¿"?"?":".")),why:P.t2.why,ask:"Escribe esta frase **en inglés**"};
  return [
    ...blq(0,6),par(0,1),...blq(6,12),par(6,2),T("Ya tienes las 12 palabras",`<p class="big1">Ahora el diálogo: <b>${esc(P.t)}</b>.</p><p class="mut" style="margin-top:14px">Primero lo escuchas, luego lo lees y al final hablas de ti. Si prefieres parar, sal con la ✕: seguirás justo aquí.</p>`),{k:"dlg",key:"card",P,modo:"oir"},preg(P.g[0],"g","Contesta según lo que has oído",`Es la idea general del diálogo: ${P.g[0].o[0]}.`),{k:"dlg",key:"card",P,modo:"leer"},
    ...P.q.map((q,j)=>preg(q,"q"+j,"Contesta según el diálogo",`Lo dice aquí ${P.d[q.n].who}: «${P.d[q.n].en}» (${P.d[q.n].es})`,ver)),
    ...P.h.map((g,j)=>({k:"g",l:u.l,key:`pg:${P.id}:h${j}`,q:g.q,a:[g.a],es:g.es,why:g.why,ask:g.ask||"Escribe la palabra que falta"})),
    {k:"o",l:u.l,key:`pg:${P.id}:o`,q:P.o.es,a:[P.o.en,...P.o.alt].map(a=>a+(P.o.es[0]==="¿"?"?":".")),why:P.o.why||`Se dice así: *${P.o.en}*.`},u.l==="A1"?soft({...T2,ask:"Toca las palabras para decir esta frase **en inglés**. Sobra alguna"}):T2,{k:"yo",key:"card",P}] }
