// ---- Mazos
const DK=[]; for(const c of DECKS.split(/^@ /m).slice(1)){const L=c.trim().split("\n"),[l,id,t]=split(L[0],"|");DK.push({l,id,t,w:L.slice(1).map(r=>{const [en,es,ex="",pr="",exs="",...tr]=r.split(/\s=(?=\s|$)/).map(x=>x.trim());return{en,es,ex,pr,exs,tr:tr.join(" = "),key:`w:${id}:${en}`}})})}
DK.unshift(...ZERO.map(z=>({l:"A0",id:z.id,t:z.title,w:z.w})));
// Acepciones de una traducción, para no dar como opción falsa algo que también valdría
const senses=es=>String(es).toLowerCase().replace(/\([^)]*\)/g,"").split(/\s*[,;\/]\s*|\s+o\s+/).map(x=>x.trim()).filter(Boolean), twin=(a,b)=>a.en===b.en||a.es===b.es||senses(a.es).some(x=>senses(b.es).includes(x));
const apart=(a,n,have=[])=>{const o=[];for(const w of a){if(o.length>=n)break;if(![...have,...o].some(x=>twin(x,w)))o.push(w)}return o};
// Página de libro de cada lección (data/paginas.js)
const PAG={}, igual=s=>s.split(/\s=\s/).map(x=>x.trim()), barra=s=>s.split(/\s\|\s/).map(x=>x.trim());
for(const c of ((typeof PAGINAS==="string"?PAGINAS:"")+"\n"+(typeof PAGINAS1==="string"?PAGINAS1:"")).split(/^@ /m).slice(1)){ const L=c.trim().split("\n"),[id,t,tema]=barra(L[0]), P=PAG[id]={id,t,tema,w:[],d:[],q:[],h:[]}, ya=DK.flatMap(d=>d.w), nw=[];
  for(const l of L.slice(1)){ const k=l[0], x=l.slice(2);
    if(k==="w"){const [en,es,pr,ex,exs]=igual(x), old=ya.find(o=>o.en.toLowerCase()===en.toLowerCase()&&senses(o.es).some(a=>senses(es).includes(a))), w={en,es,pr,ex,exs,tr:"",key:old?old.key:`w:p-${id}:${en}`};P.w.push(w);if(!old)nw.push(w)}
    else if(k==="F"||k==="M"){const m=x.match(/^(\S+): (.*?) = (.*)$/);P.d.push({who:m[1],en:m[2],es:m[3],v:k==="M"})}
    else if(k==="g"||k==="q"){const [q,a,b,c1,n]=barra(x),[en,es]=igual(q);(k==="g"?P.g=[]:P.q).push({en,es,o:[a,b,c1],n:n?+n-1:-1})}
    else if(k==="h"){const [q,a,es,why,ask]=barra(x);P.h.push({q,a:a.split(/\s\/\s/),es,why,ask})}
    else if(k==="o"){const [en,es,...m]=barra(x);P.o={en,es,alt:m.filter(y=>y[0]!==">"),why:(m.find(y=>y[0]===">")||"").slice(2)}}
    else if(k==="t"){const [es,a,why]=barra(x);P.t2={es,a:a.split(/\s\/\s/),why}}
    else if(k==="y"){const [q,m]=barra(x);P.y={q:igual(q),m:igual(m)}} }
  if(nw.length)DK.push({l:id.slice(0,2).toUpperCase(),id:"p-"+id,t:`Libro: ${t}`,w:nw}) }
// Vocabulario por tema: tres pasos por tema (fácil, medio y alto)
const TEM=[], TNV={A2:"Fácil",B1:"Medio",B2:"Alto"}, TMAS={viajes:["viajes","hotel"],casa:["casa","tareas"],comida:["super","restaurante"],trabajo:["trabajo","negocio","reuniones"],salud:["salud","habitos"],dinero:["dinero"],compras:["ropa","tiendas"],familia:["gente","relaciones"],caracter:["mente"],tecnologia:["tecnologia","cambio"],estudios:["estudios","ciencia"],ocio:["ocio"],deporte:["deporte"],naturaleza:["ambiente"],clima:["tiempo"],ciudad:["ciudad"],noticias:["noticias","ideas"]};
for(const c of (typeof TEMAS==="string"?TEMAS:"").split(/^@ /m).slice(1)){ const L=c.trim().split("\n"),[id,t]=split(L[0],"|"), D0={}; for(const x of L.slice(1)){const m=x.match(/^w (A2|B1|B2) \| (.*)$/);if(!m)continue;const [en,es,pr,ex,exs]=m[2].split(/\s=\s/).map(y=>y.trim());(D0[m[1]]??=[]).push({en,es,ex,pr,exs,tr:"",key:`w:t-${id}:${en}`})} const ds=[]; for(const l in D0){const d={l,id:`t-${id}-${l}`,t:`${t}: ${TNV[l].toLowerCase()}`,w:D0[l],tem:id};DK.push(d);ds.push(d)} TEM.push({id,t,ds}) }
TEM.forEach(t=>t.ds=[...(TMAS[t.id]||[]).map(i=>DK.find(d=>d.id===i)).filter(Boolean),...t.ds]); for(let i=TEM.length;i--;)if(!TEM[i].ds.length)TEM.splice(i,1);
// Conectores por familias
const CON=[];
for(const c of (typeof CONECT==="string"?CONECT:"").split(/^@ /m).slice(1)){ const L=c.trim().split("\n"),[id,t,p]=split(L[0],"|"), F={id,t,p,i:"",c:[],q:[],tr:[]}; for(const l of L.slice(1)){const k=l[0],x=l.slice(2);if(k==="i")F.i=x;else if(k==="c"){const [nv,w,don,ojo]=x.split(" | "),[en,es,pr,ex,exs]=w.split(/\s=\s/).map(y=>y.trim());F.c.push({l:nv.trim(),en,es,pr,ex,exs,don,ojo,tr:ojo,key:`w:c-${id}:${en}`})}else if(k==="q"){const [q,a,b,d,es,why]=x.split(" | ").map(y=>y.trim());F.q.push({q,o:[a,b,d],es,why})}else if(k==="t"){const [es,a,why]=x.split(" | ");F.tr.push({es:es.trim(),a:a.split(" / ").map(y=>y.trim()),why})}} CON.push(F); DK.push({l:"B1",id:"c-"+id,t:`Conectores: ${t.toLowerCase()}`,w:F.c,con:1}) }
// Teoría: fichas para consultar, con buscador
const TEO=[], TEG=[["tiempos","Tiempos verbales","am, was, have been, will…"],["modales","Can, would, should…","Poder, deber, querer"],["ayudantes","Do, does, did, have","Los ayudantes de la frase"],["preposiciones","In, on, at, to, for…","Dónde, cuándo y para qué"],["cantidad","A, the, some, much…","Artículos y cantidades"],["pronombres","I, me, my, who, it…","Personas y cosas"],["construir","Montar la frase","Orden, preguntas, si…, comparar"],["confusas","Palabras que se confunden","say o tell, make o do…"]], TVOZ=1;
for(const c of (typeof TEORIA==="string"?TEORIA:"").split(/^@ /m).slice(1)){ const L=c.trim().split("\n"), sp=x=>x.split("|").map(y=>y.trim()), [id,t,g,l,k,u]=sp(L[0]), F={id,t,g,l,k:(k||"").toLowerCase().split(",").map(x=>x.trim()).filter(Boolean),u:u||"",m:"",us:[],f:[],x:[],c:[],tr:""}; for(const y of L.slice(1)){const q=y[0],v=y.slice(2).trim();if(q==="m")F.m=v;else if(q==="t")F.tr=v;else if(q==="u")F.us.push(sp(v));else if(q==="f")F.f.push(sp(v));else if(q==="x")F.x.push(sp(v));else if(q==="c")F.c.push(sp(v))} TEO.push(F) }
// Leer: una novela por capítulos que sube de A1 a C1
const NOV=[], NVT={A1:"Muy fácil",A2:"Fácil",B1:"Medio",B2:"Alto",C1:"Muy alto"};
for(const c of (typeof NOVELA==="string"?NOVELA:"").split(/^@ /m).slice(1)){ const L=c.trim().split("\n"), sp=x=>x.split("|").map(y=>y.trim()), [id,l,t,es,ant]=sp(L[0]), C={id,l,t,es,ant:(ant||"").replace(/^Hasta ahora:\s*/,""),g:[],p:[],x:[],q:[],e:null,n:NOV.length+1}; for(const y of L.slice(1)){ const k=y[0], v=y.slice(2).trim(); if(k==="p"&&!v)C.p.push([]); else if(k==="g")C.g.push(v.split(/\s=\s/)); else if(k==="s"||k==="d"){ const [a,b]=sp(v); let en=a,w="",m=0; if(k==="d"){const z=a.match(/^([fm]) (Mr Holt|\S+) (.*)$/);m=z[1]==="m"?1:0;w=z[2];en=z[3]} if(!C.p.length)C.p.push([]); C.p.at(-1).push(C.x.length); C.x.push({en,es:b,w,v:m}) } else if(k==="q"){const [q,a,b,d,n,w]=sp(v);C.q.push({q,o:[a,b,d],n:+n-1,w})} else if(k==="e")C.e=sp(v) } C.p=C.p.filter(x=>x.length); C.w=C.x.reduce((a,x)=>a+x.en.split(" ").length,0); NOV.push(C); }
// Temas para escribir sin límite: cada uno trae preguntas para seguir y frases para arrancar
const LBR={}; for(const c of (typeof LIBRES==="string"?LIBRES:"").trim().split(/^t /m).slice(1)){ const L=c.trim().split("\n"),[id,l,t,d,tem,ti]=L[0].split("|").map(x=>x.trim()), par=k=>L.filter(x=>x.startsWith(k+" ")).map(x=>x.slice(2).split("|").map(y=>y.trim())); (LBR[l]??=[]).push({id,l,t,d,tem,ti:ti||"",q:par("q"),f:par("f")}) }
NOV.forEach(c=>{if(c.e)(LBR[c.l]??=[]).push({id:"lee"+c.id,l:c.l,t:"Tu opinión: "+c.t,d:c.e[1],tem:"",ti:"",lee:1,q:[c.e],f:[]})});
const WORD={}; DK.forEach(d=>d.w.forEach(w=>WORD[w.key]={...w,l:d.l}));
