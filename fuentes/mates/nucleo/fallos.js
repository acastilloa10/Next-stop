// Qué fallos se practican, con qué ejercicios y cuándo se ofrece. La partida (S) llega siempre como argumento
// S.cl[tipo]: {t: cuándo se cerró, r: día desde el que puede volver a salir} · S.clD: último día en que se ofreció (una vez al día como mucho)
// falGen: el generador del que salió un ejercicio, sin la semilla (0-1:A#2) · falVale: la clave es de una lección y aún se puede generar
const falGen=k=>k.replace(/-\w+(~[pl])?$/,""), falVale=k=>{try{return !!UNIT[k.split(":")[0]]&&!!ex(k)}catch{return false}};
// Los fallos de un tipo en tres semanas
const falDe=(S,c)=>S.log.filter(x=>!x.ok&&x.c===c&&Date.now()-x.t<21*864e5&&falVale(x.k));
// Dos ejercicios preguntan lo mismo si coinciden el enunciado y el dibujo. Sin cuenta (q), lo que se pregunta puede ir en las opciones («¿Cuál es mayor?»): entonces cuenta también la respuesta.
// No sirve sig, la firma de las lecciones: con otras opciones de relleno daría por nueva la misma pregunta
const falFirma=e=>JSON.stringify([e.ask,e.q,e.lines,e.v,e.q?0:e.a]);
// Cuatro ejercicios para arreglarlo: de los mismos generadores, empezando por el último fallado, con números nuevos
const falCuatro=(S,c)=>{const B=[...new Set(falDe(S,c).map(x=>falGen(x.k)))].reverse(), o=[];for(let i=0;B.length&&o.length<4&&i<12;i++){const e=ex(B[i%B.length]+"-"+Math.floor(Math.random()*36**6).toString(36)+"n");if(e&&!o.some(z=>falFirma(z)===falFirma(e)))o.push(e)}return o};
// El tipo que toca ofrecer: tres ejercicios distintos fallados en una semana, el último desde «from», y sin estar descansando
const falRepetido=(S,from)=>{ if(S.clD===dayNo())return null; const now=Date.now(),B={}; (S.log||[]).forEach(x=>{const c=S.cl?.[x.c]; if(x.ok||!OTRAF[x.c]||now-x.t>7*864e5||c&&(x.t<=c.t||dayNo()<c.r)||!falVale(x.k))return; (B[x.c]??={k:new Set(),t:0}).k.add(x.k.replace(/~[pl]$/,"")); B[x.c].t=Math.max(B[x.c].t,x.t)});
  return Object.entries(B).filter(([c,o])=>o.k.size>=3&&o.t>=from&&falCuatro(S,c).length>1).sort((a,b)=>b[1].k.size-a[1].k.size||b[1].t-a[1].t)[0]?.[0]||null };
const falCierra=(S,c,d)=>{S.cl={...S.cl,[c]:{t:Date.now(),r:dayNo()+d}}};
// ¿Ya había fallado en este apartado en dos semanas? Se mira con la respuesta de ahora ya apuntada, por eso no cuenta la última
const falAntes=(S,e)=>S.log.slice(0,-1).some(x=>!x.ok&&x.c!=="blank"&&Date.now()-x.t<14*864e5&&x.k.split("#")[0]===(e.key||"").split("#")[0]);
// ¿La última vez falló este tipo de cuenta? Se mira antes de apuntar la respuesta de ahora
const falResistia=(S,e)=>{const x=e.key&&S.log.findLast(z=>falGen(z.k)===falGen(e.key));return !!x&&!x.ok};
