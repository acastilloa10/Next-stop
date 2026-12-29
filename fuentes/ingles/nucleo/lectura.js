// ---- Lectura automática: con el altavoz encendido se lee SOLO la frase en inglés de la pregunta. Ni enunciado, ni español, ni la respuesta
const esTxt=t=>/[áéíóúñ¿¡«]/i.test(t)||(t.match(/\b(el|la|los|las|un|una|de|que|en|es|con|para|mi|tu|su|se|está|son|y|al|del|por)\b/gi)||[]).length>(t.match(/\b(the|is|are|a|an|to|of|in|you|he|she|it|i|my|your|and|was|were|do|does|did|have|has|we|they)\b/gi)||[]).length;
// El hueco no se dice: se deja una pausa
const gapL=(t,full)=>{const c=String(t).replace(/<[^>]+>|\([^)]*\)|[«»*]/g," ").replace(/\s+/g," ").trim(); if(!c||esTxt(c.replace(/café/gi,"")))return[]; const x=c.replace(/\s*_{2,}\s*/g," … ").replace(/^ … /,"").replace(/(?: …)+ ([.,!?;:])/g," …$1").replace(/\s+/g," ").trim(); return /[a-z0-9]/i.test(x)?[{text:x,v:vSex(full||x)}]:[]};
// Lo que hay en inglés en la pregunta de un ejercicio. Las frases con un error a propósito no se leen
const lleno=e=>e.k==="g"?String(e.q).split("___").map((p,i)=>p+(e.a[i]?[].concat(e.a[i])[0]:"")).join(""):e.k==="c"?String(e.q).replace("___",e.a):e.q;
const enQ=e=>{ if(/^[emdtow]$/.test(e.k)||e.aud||e.vt==="z"||e.wrong||e.qes)return[]; if(e.vt==="s")return[{text:e.en,v:vSex(e.en)}]; return gapL((e.pre&&e.k==="g"?e.pre+" ":"")+(e.q||""),(e.pre||"")+" "+lleno(e)) };
