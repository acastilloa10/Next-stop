// Mira qué ha contestado la persona, qué era lo correcto y dice en qué está la diferencia
// Para qué sirve cada palabra: sale cuando se confunde una con otra
const USO={};
for(const r of `am:va solo con *I* (yo)
is:va con *he, she, it*: una sola persona o cosa
are:va con *you, we, they*: tú, o varios
was:va con *I, he, she, it*, en pasado
were:va con *you, we, they*, en pasado
isn't:dice que no, con *he, she, it*
aren't:dice que no, con *you, we, they*
wasn't:dice que no en pasado, con *I, he, she, it*
weren't:dice que no en pasado, con *you, we, they*
do:es la ayuda para *I, you, we, they*, en presente
does:es la ayuda para *he, she, it*, en presente
did:es la ayuda para preguntar en pasado
don't:dice que no en presente, con *I, you, we, they*
doesn't:dice que no en presente, con *he, she, it*
didn't:dice que no en pasado
have:va con *I, you, we, they*
has:va con *he, she, it*
had:es el pasado de *have*
haven't:dice que no con *I, you, we, they* y la tercera forma
hasn't:dice que no con *he, she, it* y la tercera forma
hadn't:dice «no había»
will:es para el futuro: «haré, iré»
won't:es el futuro en negativo
would:es el «-ría» de «haría, iría»
wouldn't:es el «-ría» en negativo
can:es «poder» o «saber hacer», en presente
can't:es «no poder», o algo imposible
could:es «podía» o «podría»
must:es una obligación fuerte, o algo casi seguro
mustn't:significa «está prohibido»
should:es un consejo: «debería»
shouldn't:es «no debería»
might:es solo una posibilidad: «puede que»
a:es «un, una», delante de consonante
an:es «un, una», delante de sonido de vocal
the:es «el, la, los, las»: algo concreto que ya se conoce
this:es uno y está cerca
these:son varios y están cerca
that:es uno y está lejos
those:son varios y están lejos
i:significa «yo» y va delante del verbo
me:significa «me» o «mí» y va detrás del verbo
he:significa «él» y va delante del verbo
him:significa «lo» o «le» (a él) y va detrás del verbo
she:significa «ella» y va delante del verbo
her:es «la» (a ella), o «su» (de ella)
it:es para una cosa
we:significa «nosotros» y va delante del verbo
us:significa «nos» y va detrás del verbo
they:significa «ellos» y va delante del verbo
them:significa «los» o «les» y va detrás del verbo
my:es «mi» y necesita la cosa detrás
mine:es «mío» y va solo
your:es «tu» y necesita la cosa detrás
yours:es «tuyo» y va solo
his:es «su», cuando el dueño es un hombre
hers:es «suyo», de ella, y va solo
our:es «nuestro» y necesita la cosa detrás
ours:es «nuestro» y va solo
their:es «su», de ellos
some:va en frases normales, y al ofrecer o pedir
any:va en negativas y preguntas
much:es para lo que no se cuenta
many:es para lo que se cuenta
few:es para lo que se cuenta
little:es para lo que no se cuenta
at:va con las horas
on:va con los días
in:va con meses, años y sitios cerrados
for:va con una cantidad de tiempo, o significa «para» alguien
since:va con el momento en que empezó
who:es «quién», o «que» para personas
which:es «cuál», o «que» para cosas
where:es «dónde»
when:es «cuándo»
why:es «por qué»
what:es «qué» o «lo que»
how:es «cómo»
whose:es «de quién» o «cuyo»
while:va con la acción larga
to:va delante de un verbo, o indica dirección
than:es «que» al comparar
as:es «tan» o «como», al igualar
ago:significa «hace» y va detrás del tiempo
yet:es «todavía» o «ya», al final de la frase
already:es «ya», en medio de la frase
just:es «acabar de», en medio de la frase
ever:es «alguna vez», en preguntas
never:es «nunca», y ya dice que no
always:es «siempre»
said:va cuando no se dice a quién
told:va cuando se dice a quién
if:es «si»
unless:es «a menos que»
until:es «hasta que»
because:va con una frase entera detrás
although:va con una frase entera detrás
despite:va con una cosa detrás, sin verbo
better:compara dos
best:es el número uno de todos
worse:compara dos
worst:es el peor de todos
more:es «más», al comparar dos
most:es «el más», entre todos
been:es la tercera forma de *be*: va con *have*
being:es *be* en *-ing*
be:es el verbo «ser, estar» sin cambiar
usually:es «normalmente», una costumbre de ahora
by:es «por» alguien, o «para» una fecha límite
make:es crear algo
do_:es hacer una tarea`.split("\n")){const i=r.indexOf(":");USO[r.slice(0,i)]=r.slice(i+1)}
// Formas de los verbos: raíz y qué forma es
USO["'ll"]="es la forma corta de *will*, el futuro";USO["'d"]="es la forma corta de *would*: «haría, iría»";USO["'m"]="es la forma corta de *am*";USO["'re"]="es la forma corta de *are*";USO["'ve"]="es la forma corta de *have*: «he, hemos»";
// La misma palabra se explica según lo que se está estudiando
const USO0={...USO}, LOC={"a1-1":{do:"sirve para preguntar con los demás verbos, no con *to be*",does:"sirve para preguntar con los demás verbos, no con *to be*"},"a1-4c":{in:"es «dentro»",on:"es «encima», tocando",at:"marca un punto, sin decir si es dentro o encima",to:"acompaña a *next*: «al lado de» es *next to*",of:"cierra *in front of*, «delante de»",for:"es «para»",from:"es «de», «desde»",with:"es «con»"}};
const LOCK=[...new Set(Object.values(LOC).flatMap(Object.keys))]; const locU=()=>{for(const k of LOCK){const v=LOC[CU]?.[k]||USO0[k];if(v)USO[k]=v;else delete USO[k]}};
const PHR=[["in front of","«Delante de» son tres palabras que van siempre juntas"],["next to","«Al lado de» son dos palabras que van siempre juntas"],["instead of","«En vez de» son dos palabras que van siempre juntas"],["because of","«Por culpa de», «debido a» son dos palabras que van juntas"]];
const IRP={feet:"foot",people:"person",children:"child",teeth:"tooth",men:"man",women:"woman",mice:"mouse"};
let CTX=[],CU=""; // frase correcta y lección, para saber qué forma del verbo toca
const isPP=y=>{const i=CTX.indexOf(y);return CU==="c1-4"||i>0&&(CTX.slice(Math.max(0,i-3),i).some(w=>/^(have|has|had|haven't|hasn't|hadn't|having|'ve)$/.test(w))||CTX.slice(Math.max(0,i-2),i).some(w=>/^(is|are|was|were|be|been|being|isn't|aren't|wasn't|weren't)$/.test(w)))};
const VF={}; const vf=(w,b,t)=>{(VF[w]??=[]).some(x=>x.b===b&&x.t===t)||VF[w].push({b,t})};
const REG="work live play study call watch stop love finish cook visit phone arrive walk talk listen wait like want need close open help rain sleep_ start clean publish repair print fix offer ask move try cry use pass learn answer stay enjoy decide plan hope travel visit die bake paint wash order deliver suggest recommend insist demand sign accept realise apologise believe hate look turn smoke worry touch explain happen order jump kill sail dance park borrow seem tend smile".split(" ");
const regs=b=>{const c=/[^aeiou]y$/.test(b), e=/e$/.test(b), d=/^(stop|plan)$/.test(b);return{s:c?b.slice(0,-1)+"ies":/(s|x|ch|sh|o)$/.test(b)?b+"es":b+"s",ed:c?b.slice(0,-1)+"ied":e?b+"d":d?b+b.at(-1)+"ed":b+"ed",ing:/ie$/.test(b)?b.slice(0,-2)+"ying":e&&!/ee$|^be$/.test(b)?b.slice(0,-1)+"ing":d||/^(run|sit|swim|get|put|cut|win|let|begin|forget|shop|hit|set|quit)$/.test(b)?b+b.at(-1)+"ing":b+"ing"}};
function verbForms(){ for(const b of REG){const r=regs(b);vf(b,b,"base");vf(r.s,b,"s");vf(r.ed,b,"past");vf(r.ed,b,"pp");vf(r.ing,b,"ing")}
  for(const [b0,p,q] of VERBS){const b=b0.split(/[\/ ]/)[0],r=regs(b);if(b==="be")continue;vf(b,b,"base");vf(b==="have"?"has":r.s,b,"s");p.split("/").forEach(x=>vf(x.trim(),b,"past"));q.split("/").forEach(x=>vf(x.trim(),b,"pp"));vf(r.ing,b,"ing");VF["~"+r.ed]={b,p:p.split("/")[0],q:q.split("/")[0]}} }
const FN={base:"el verbo sin cambiar",s:"la forma de *he, she, it*, en presente",past:"el pasado",pp:"la tercera forma, la que va con *have*",ing:"la forma en *-ing*"};
const toks=s=>norm(s).split(" ").filter(Boolean);
// Respuesta aceptada que más se parece a lo escrito
function closest(v,list){ const a=toks(v); return list.map(x=>({x,d:align(a,toks(x)).filter(o=>o[0]!=="=").length})).sort((p,q)=>p.d-q.d)[0].x }
function align(a,b){ const n=a.length,m=b.length,L=[...Array(n+1)].map(()=>Array(m+1).fill(0)); for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const o=[];let i=0,j=0;while(i<n||j<m){if(i<n&&j<m&&a[i]===b[j]){o.push(["=",a[i]]);i++;j++}else if(j<m&&(i>=n||L[i][j+1]>=L[i+1][j])){o.push(["+",b[j]]);j++}else{o.push(["-",a[i]]);i++}} return o }
const q=w=>`*${w}*`, en1=w=>w==="i"?"I":w.replace(/^i('|$)/,"I$1");
// Devuelve {c: tipo de fallo, t: explicación de la diferencia}
let kind2="";
function diag(given,right,kind){ const g=apos(norm(given)), r=apos(norm(right)); if(!g)return{c:"blank",t:""}; const a=toks(g), b=toks(r);
  if(kind==="same")return{c:"same",t:kind2==="sig"?"Solo has cambiado los signos. El fallo está en una palabra.":"Has dejado la frase igual que estaba, y tenía un fallo."};
  if([...a].sort().join(" ")===[...b].sort().join(" ")&&g!==r){ const i=a.findIndex((w,j)=>w!==b[j]); return{c:"order",t:`Tienes todas las palabras, pero en otro orden. ${i?`Detrás de ${q(en1(a[i-1]))} va ${q(en1(b[i]))}, no ${q(en1(a[i]))}.`:`La frase empieza por ${q(en1(b[0]))}, no por ${q(en1(a[0]))}.`}`}; }
  const O=align(a,b), plus=O.filter(x=>x[0]==="+").map(x=>x[1]), minus=O.filter(x=>x[0]==="-").map(x=>x[1]);
  if(plus.length&&!minus.length)return{c:miss(plus),t:`${plus.length>1?"Faltan":"Falta"} ${plus.map(w=>q(en1(w))).join(" y ")}.${plus.length===1&&USO[plus[0]]?` ${cap(q(en1(plus[0])))} ${USO[plus[0]]}.`:""}`};
  if(minus.length&&!plus.length)return{c:"extra",t:`${minus.length>1?"Sobran":"Sobra"} ${minus.map(w=>q(en1(w))).join(" y ")}.`};
  if(plus.length===1&&minus.length===1)return word(minus[0],plus[0]);
  if(minus.length===1&&plus.length<=3){const w=word(minus[0],plus.at(-1));return{c:w.c==="other"?miss(plus.slice(0,-1)):w.c,t:`Has puesto ${q(en1(minus[0]))} y aquí van ${plus.length} palabras: ${q(plus.map(en1).join(" "))}.`}}
  if(plus.length===1&&minus.length>1)return{c:"other",t:`Has puesto ${q(minus.map(en1).join(" "))} y basta con ${q(en1(plus[0]))}.`};
  return{c:cls(minus,plus),t:minus.length>4||a.length>6&&minus.length>a.length/2?"Compara las dos frases: he marcado lo que cambia.":`Has puesto ${q(minus.map(en1).join(" "))} y va ${q(plus.map(en1).join(" "))}.`}; }
const cap=s=>s[0]==="*"?s:s[0].toUpperCase()+s.slice(1);
// Nombre sencillo de un tiempo verbal, para decir qué significa lo que se ha elegido
const TEN=[[/^(will|'ll|won't) be \w+ing$/,"lo que estará a medias en ese momento: «estaré haciendo»"],[/^(will|'ll|won't) have (\w+)$/,"lo que ya estará acabado para entonces: «habré hecho»"],[/^(would|'d|wouldn't) have \w+/,"lo que no llegó a pasar: «habría hecho»"],[/^(should|shouldn't|could|couldn't|must|might|may|can't) have \w+/,"una opinión sobre algo que ya pasó"],[/^needn't have/,"lo que hiciste y no hacía falta"],[/^would be \w+ing$/,"lo que estaría pasando ahora: «estaría haciendo»"],[/^would \w+/,"algo imaginado: «haría»"],
[/^(had|hadn't|'d) been \w+ing$/,"lo que llevaba un rato pasando antes de otra cosa"],[/^had \w+ \w+ painted|^ha\w+ .*(repaired|painted|cut)$/,"que te lo hace otra persona"],[/^(had|hadn't)( \w+)+$/,"lo de antes de otra cosa pasada: «había hecho»"],[/^(have|has|'ve|'s) been \w+ing$/,"lo que empezó antes y sigue: «llevo haciendo»"],[/^(have|has|'ve|'s|haven't|hasn't) (?!to )\w+/,"«he hecho»: ha pasado, sin decir cuándo"],[/^(was|were|wasn't|weren't) \w+ing$/,"lo que estaba a medias: «estaba haciendo»"],
[/^(am|is|are|'m|'re|'s)( not)? going to/,"un plan ya decidido, o algo que se ve venir: «voy a»"],[/^(am|is|are|'m|'re|'s|isn't|aren't)( not)? \w+ing$/,"lo que pasa ahora mismo: «estoy haciendo»"],[/^used to/,"lo que hacías antes y ya no"],[/^(don't|doesn't) have to/,"«no hace falta»: puedes, si quieres"],[/^(have|has) to/,"una obligación que viene de fuera"],[/^mustn't/,"«está prohibido»"],[/^should /,"un consejo para ahora: «debería»"],[/^must /,"una obligación, o algo casi seguro, de ahora"],[/^(will|'ll|won't)( \w+)?$/,"el futuro, o lo que decides en ese momento: «haré»"],[/^(didn't|did) \w+$/,"pasado: «hice», «no hice»"],[/^(don't|doesn't|do|does) \w+$/,"presente, lo de siempre"],[/^(was|were) \w+(ed|en|n)$/,"que se lo hacen a esa persona o cosa"]];
function tense(p){ p=p.toLowerCase().replace(/’/g,"'").trim(); for(const [r,t] of TEN)if(r.test(p))return t; const f=(VF[p]||[]).map(x=>x.t); if(!f.length)return p==="were"||p==="was"?"pasado: «era» o «estaba»":""; if(f.includes("base")&&!f.includes("past")||f.includes("s"))return "lo que pasa siempre o a menudo: «hago»"; if(f.includes("past")&&!f.includes("base"))return "algo que ya acabó: «hice»"; return "" }
const cmpT=(x,y)=>{ const a=tense(x),b=tense(y); return a&&b&&a!==b?`${cap(q(x))} es ${a}. ${cap(q(y))} es ${b}.`:"" };
const TO=(x,y)=>{ const f=p=>/^to \w+( \w+)?$/.test(p)?"to":/^\w+ing( |$)/.test(p)?"ing":""; const a=f(x),b=f(y); if(!b||a===b)return ""; return b==="to"?`${cap(q(x))} no va detrás de esa palabra: aquí pide *to* y el verbo, ${q(y)}.`:`${cap(q(x))} no vale aquí: hace falta la forma en *-ing*, ${q(y)}.` };
const AUX=/^(do|does|did|don't|doesn't|didn't|am|is|are|was|were|isn't|aren't|wasn't|weren't|have|has|had|haven't|hasn't|hadn't|will|won't|would|wouldn't|been|be|being)$/, ART=/^(a|an|the|some|any)$/, PRE=/^(at|on|in|for|since|by|to|of|from|with|about|until|as|than|off|up|out|after)$/, PRO=/^(i|me|he|him|she|her|it|we|us|they|them|you|my|mine|your|yours|his|hers|our|ours|their|theirs|this|that|these|those)$/;
const miss=w=>w.some(x=>AUX.test(x))?"aux":w.some(x=>ART.test(x))?"art":w.some(x=>x==="to")?"to":w.some(x=>PRE.test(x))?"prep":w.some(x=>PRO.test(x))?"pron":w.includes("not")?"neg":"other";
function cls(m,p){ for(const x of p)for(const y of m){const w=word(y,x);if(w.c!=="other"&&w.c!=="vocab")return w.c} return miss(p) }
function word(x,y){ const X=q(en1(x)),Y=q(en1(y)), inv=VF["~"+x], fx=VF[x]||[], pp=isPP(y), fy=[...(VF[y]||[])].sort((a,b)=>pp?(b.t==="pp")-(a.t==="pp"):0);
  if(IRP[y])return{c:"spell",t:x===IRP[y]?`${X} es uno solo. Para varios se dice ${Y}: cambia la palabra, no lleva **s**.`:`El plural de ${q(IRP[y])} es ${Y}: cambia la palabra, no lleva **s**.`};
  if(x==="am"&&y==="'m")return{c:"order",t:"Primero va el verbo y detrás *not*."};
  if(CU==="a1-7b"&&y==="don't")return{c:"neg",t:"Para decirle a alguien que **no** haga algo se pone *don't* delante del verbo."};
  if((x==="that"||y==="that")&&!/^(this|these|those)$/.test(x==="that"?y:x)&&USO[x]&&USO[y]){const U=w=>w==="that"?"es «ese» o «que»":USO[w];return{c:"word",t:`${X} ${U(x)}. ${Y} ${U(y)}.`}}
  if(inv&&(y===inv.p||y===inv.q)&&!VF[x])return{c:"irreg",t:`${X} no existe: ${q(inv.b)} es irregular. ${y===inv.p?"Su pasado":"Su tercera forma"} es ${Y}.`};
  if(y===x+"'s")return{c:"pron",t:`Falta la marca del dueño: ${X} + **'s** = ${Y}.`};
  const HH={"have>had":"*have* es «he» o «tengo», desde hoy. *had* es «había» o «tuve».","has>had":"*has* es «ha» o «tiene», desde hoy. *had* es «había» o «tuvo».","had>have":"*had* es «había» o «tuve», en pasado. Aquí va *have*.","had>has":"*had* es «había» o «tuvo», en pasado. Aquí va *has*."}[x+">"+y]; if(HH)return{c:"aux",t:HH};
  if(AUX.test(x)&&AUX.test(y)&&USO[x]&&USO[y]&&!(/n't$/.test(x)!==/n't$/.test(y)&&x.replace(/n't$/,"")===y.replace(/n't$/,"")))return{c:"aux",t:`${X} ${USO[x]}. ${Y} ${USO[y]}.`};
  const not=w=>/n't$|^not$|^never$/.test(w); if(not(x)!==not(y)&&AUX.test(x)&&AUX.test(y)&&x.replace(/n't$/,"")===y.replace(/n't$/,""))return{c:"neg",t:not(y)?`La frase dice que **no**, y ${X} dice que sí. En negativo es ${Y}.`:`La frase dice que **sí**, y ${X} dice que no.`};
  for(const p of fx)for(const s of fy)if(p.b===s.b&&p.t!==s.t&&!fx.some(z=>fy.some(w=>w.b===z.b&&w.t===z.t))){
    const c=s.t==="s"?"s3":s.t==="ing"?"ing":s.t==="pp"?"pp":s.t==="past"?"past":p.t==="s"?"s3":p.t==="past"?"past":p.t==="ing"?"ing":"form";
    const mean=DICT[p.b]&&p.t==="base"?` (${DICT[p.b].split(/[;,(]/)[0].trim()})`:"";return{c,t:`${X}${mean} es ${FN[p.t]}. Aquí hace falta ${FN[s.t]}: ${Y}.`} }
  if(PRE.test(x)&&PRE.test(y)&&(CU==="c1-8"||CU==="b1-10"))return{c:"prep",t:CU==="c1-8"?`Cada verbo lleva siempre su misma palabra detrás, y hay que aprenderla con él: aquí es ${Y}, no ${X}.`:`En estos verbos la palabrita cambia el significado. Para decir esto es ${Y}, no ${X}.`};
  if(USO[x]&&USO[y])return{c:AUX.test(x)&&AUX.test(y)?"aux":ART.test(x)&&ART.test(y)?"art":PRO.test(x)&&PRO.test(y)?"pron":PRE.test(x)&&PRE.test(y)?"prep":"word",t:`${X} ${USO[x]}. ${Y} ${USO[y]}.`};
  if(x==="not"&&/n't$/.test(y))return{c:"aux",t:`*not* solo no basta: delante va el verbo, ${q(y.slice(0,-3))}. Los dos juntos son ${Y}.`};
  if(y.startsWith(x)&&x.length>1&&y.length-x.length===1&&!VF[x]&&!DICT[x]&&!USO[x])return{c:"spell",t:`Casi: le falta la última letra. Has puesto ${X} y se escribe ${Y}.`};
  const eb=w=>w.replace(/(i?er|i?est)$/,""); if(/er$/.test(y)&&/est$/.test(x)&&eb(x)===eb(y))return{c:"word",t:`${X} es «el más…», el primero de todos. Aquí es «más…»: ${Y}, con **-er**.`}; if(/est$/.test(y)&&/er$/.test(x)&&eb(x)===eb(y))return{c:"word",t:`${X} es «más…», al comparar dos. Aquí es «el más…» de todos: ${Y}, con **-est**.`};
  if(near(x,y)&&x.length>2&&!/'/.test(x+y)&&!VF[x]&&!DICT[x])return{c:"spell",t:`Casi: es un fallo al escribirla. Has puesto ${X} y se escribe ${Y}.`};
  if(DICT[x]&&DICT[y]&&DICT[x]!==DICT[y]&&!AUX.test(y))return{c:"vocab",t:`${X} es «${DICT[x]}». Aquí va ${Y}, «${DICT[y]}».`};
  if(near(x,y)&&x.length>2)return{c:"spell",t:`Se parecen mucho, pero es ${Y}, no ${X}.`};
  return{c:"other",t:USO[y]?`Aquí va ${Y}, que ${USO[y]}.`:`Has puesto ${X} y aquí va ${Y}.`}; }
// Nombre de cada tipo de fallo para el panel de progreso
const ERR={s3:["La **s** de *he, she, it*","Con él, ella o una cosa, el verbo en presente lleva *s*. Con *do* o *did* delante, la pierde.","a1-5"],past:["Poner el verbo en pasado","Si la frase dice *yesterday, last…* o *ago*, el verbo va en pasado. Detrás de *did*, vuelve a su forma normal.","a2-1"],pp:["La tercera forma del verbo","Detrás de *have, has, had* o en la pasiva va la tercera forma: *seen, done, gone*.","a2-8"],ing:["Cuándo va *-ing*","Con *to be* delante, o detrás de *like, enjoy, stop*, el verbo lleva *-ing*.","a1-8"],form:["Dejar el verbo sin cambiar","Detrás de *can, will, should, do, did* o *to*, el verbo va tal cual.","a1-7"],irreg:["Los verbos irregulares","No llevan *-ed*: tienen su propia palabra. *Go, went; see, saw*.","a2-2"],aux:["Las palabras de ayuda (*do, is, have…*)","Fíjate en quién hace la acción y en si es presente o pasado.","a1-5b"],art:["*a, an, the, some, any*","¿Uno cualquiera o uno concreto? ¿Frase normal, negativa o pregunta?","a1-2"],prep:["Las palabras pequeñas: *at, on, in, for…*","No se traducen una por una. Mira qué viene detrás.","a1-6b"],pron:["*he, him, his…*","Delante del verbo, *he*. Detrás, *him*. De quién es, *his*.","a1-10"],order:["El orden de las palabras","Quién, verbo y el resto. Al preguntar, la ayuda va delante.","a1-9"],spell:["La ortografía","Sabes la palabra, pero se te escapa una letra.",""],neg:["Decir que no","*Not* va detrás de la primera pieza del verbo.","a1-5b"],to:["Poner o quitar *to*","*Want to go*, pero *can go*. Depende del verbo de delante.","a2-9"],extra:["Palabras de más","Suele pasar al traducir palabra por palabra del español.",""],vocab:["Confundir palabras","Se parecen o van juntas, pero significan otra cosa.",""],word:["Elegir la palabra que toca","Mira el significado de cada una antes de elegir.",""],other:["Otros fallos","Léete el porqué de cada uno, justo debajo.",""]};
// Por qué no vale cada opción que no se puede explicar con una regla general
const WO={}; for(const r of `a1-1:B0>not is|El *not* va detrás del verbo: *is not*. En español decimos «no es», al revés.
a1-1:B1>no are|«No» delante del verbo es español. En inglés va detrás: *are not*, y se acorta en *aren't*.
a1-1:B2>amn't|*amn't* no existe. *I am not* solo se acorta por delante: *I'm not*.
a1-2b:A4>citys|Has añadido la *s* sin tocar la *y*. Con consonante + y, la *y* se cambia por *ies*.
a1-2b:A4>cityes|La *y* no se queda: se cambia por *i* antes de *es*.
a1-2b:C0>blacks cats|Has puesto *s* al color. En inglés los adjetivos no tienen plural.
a1-2b:C1>goods friends|Has puesto *s* a *good*. En inglés los adjetivos no tienen plural.
a1-3b:B0>of Laura|«De Laura» no se traduce palabra por palabra. Primero va la dueña, con *'s*.
a1-3b:B1>brothers|*brothers* son varios hermanos. Falta el apóstrofo, que es lo que dice «de».
a1-4:B0>not is|El *not* va detrás del verbo: *is not*. En español es al revés, «no hay».
a1-7:A1>cans ride|*cans* no existe con este sentido: *can* es igual para todos, también con *he*.
a1-7:B0>don't can hear|*can* se niega solo, sin *don't*: se le pega el *not* y queda *can't*.
a1-7b:A1>You are|*You are quiet* cuenta cómo eres. Para pedirlo se quita *you* y va el verbo solo.
a1-7b:B1>Aren't|*Aren't* cuenta que no sois algo. Para pedir que no lo hagan va *don't* + *be*.
a1-7b:C0>We let go|*let go* significa «soltar». «Vamos» es *let's go*, con apóstrofo.
a1-8b:B1>is boiling|*is boiling* es que está hirviendo ahora, en tu cocina. Aquí se habla de algo que pasa siempre.
a1-8b:B3>are you doing|*What are you doing?* pregunta qué haces en este momento.
a2-0:B0>didn't be|*be* no usa *didn't*: se niega solo, con *not* detrás.
a2-1:B2>cryed|Has añadido *ed* sin cambiar la *y*. Con consonante + y, la *y* pasa a *i*.
a2-1:B2>crid|Has cambiado la *y* por *i*, y falta la *e* de *-ed*.
a2-1:B3>plaied|Has cambiado la *y* y no tocaba: delante hay una vocal (a).
a2-1:B3>plaid|*plaid* es un tipo de tela. Aquí solo se añade *ed*.
a2-3b:A0>read|*read* contaría que leíste y acabaste. Aquí estabas a medias cuando sonó.
a2-4:B0>much|*much* es para lo que no se cuenta, como el agua. Las preguntas se cuentan.
a2-4:B1>many|*many* es para lo que se cuenta. La leche no se cuenta.
a2-5:A1>expensiver|El *-er* es para palabras cortas. *expensive* tiene tres sílabas.
a2-5:A1>more expensiver|Has puesto dos veces «más»: *more* y *-er*. Con una basta.
a2-5:A3>more easy|*more* es para palabras largas. Las de dos sílabas que acaban en *y* llevan *-er*.
a2-5:A3>easyer|El *-er* está bien, y falta cambiar la *y* por *i*.
a2-5b:A1>expensivest|El *-est* es para palabras cortas. *expensive* tiene tres sílabas.
a2-5b:A3>the funnier|*funnier* es «más divertida que otra». Aquí es la más divertida de todas.
a2-5b:C0>the oldest|*the oldest* es «el mayor de todos». Aquí solo se compara a dos.
a2-5b:C1>older|*older* compara a dos. Aquí hay tres.
a2-6b:A3>will to rain|*will* nunca lleva *to* detrás.
a2-6b:B0>don't|*don't* va con verbos normales. Aquí el verbo es *am*, que se niega solo.
a2-7b:B0>don't should drink|*should* se niega solo, sin *don't*: *shouldn't*.
a2-7b:C3>should|*should* es solo un consejo: podrías no hacerlo.
a2-7b:C4>have to|*have to* es una obligación. Nadie te obliga a leer un libro.
a2-8:B0>don't have done|Aquí *have* es la palabra de ayuda, y se niega sola: *haven't*, sin *don't*.
b1-3:A0>will be sunny|Detrás de *if* no va *will*, aunque hables del futuro.
b1-5:C0>will be open it|Sobra *it*, porque la escuela ya está delante, y falta la tercera forma, *opened*.
b1-7:C0>used to|*used to* dice que lo hacías antes y ya no.
b1-7:C1>usually|*usually* dice que lo sigues haciendo hoy.
b1-8b:A0>did work|Dentro de otra frase ya no es pregunta: sobra *did* y el verbo va en pasado.
b1-8b:A0>do work|Dentro de otra frase ya no es pregunta: sobra *do* y el verbo va en pasado.
b1-8b:A1>was the time it|Has dejado el orden de pregunta. Aquí ya no lo es: primero *it* y luego *was*.
b1-8b:B1>can I|Has dejado el orden de pregunta, y *can* tiene que pasar a pasado.
b1-8b:B1>did can|*can* nunca lleva *did*. Tiene su propio pasado.
b1-8b:C0>that I stop|«Que dejara» no lleva «que» en inglés: con *tell* + persona va *to* y el verbo.
b1-10:A0>Take off|*Take off* es quitarse la ropa, justo lo contrario.
b2-5:C0>repair my car|*I repair my car* es que lo reparas tú.
b2-5:C1>had his house painted|*had his house painted* es que se la pintó otra persona.
b2-6:A0>In spite of|*In spite of* va con una cosa o con *-ing*, no con una frase con verbo.
b2-6:B0>although|*although* necesita detrás una frase con verbo, y aquí solo hay *the snow*.
b2-6:C1>in order to|*in order to* lleva detrás un verbo solo, sin *I*.
b2-6:C1>despite|*despite* es «a pesar de». Aquí dices para qué lo hiciste.
b2-6:C2>so that|*so that* es «para que». Aquí no hay un propósito, sino dos personas distintas.
b2-7:C0>shouldn't bring|*shouldn't bring* aconseja para el futuro. Aquí ya la trajiste.
b2-8:C1>marry|*marry* es el verbo, y detrás de *get* hace falta la forma «casado».
b2-8:C1>marriage|*marriage* es «matrimonio», una cosa. Detrás de *get* hace falta «casado».
c1-1:A0>I saw|Al empezar por *never*, la frase se da la vuelta, como en una pregunta.
c1-3:C0>in case|*in case* es «por si acaso». Aquí pones una condición.
c1-5:A0>thankful to|*thankful* se dice de un alivio («menos mal»), y no va en esta fórmula.
c1-5:A0>pleased of|*pleased* no va con *of*, y esta fórmula pide otra palabra.
c1-5:A3>faithfully|*Yours faithfully* es para cuando no sabes el nombre: «Dear Sir or Madam».
c1-5:C0>left to|*left* es el pasado, y detrás de *insist that* el verbo va sin cambiar.
c1-5:C1>is being|Detrás de *vital that* el verbo va sin cambiar, y el de *is* es *be*.
c1-6:A0>uses|*uses to* no existe en presente. *used to* solo sirve para el pasado.
c1-6:A0>seems that|*seems that* es «parece que», y no puede llevar *to* detrás.
c1-6:B2>deeply|*deeply* va con sentimientos: *deeply sorry*. No hace pareja con *unlikely*.
c1-6:B3>absolutely very|*absolutely* y *very* no van juntos, y ninguno hace pareja con *disagree*.
c1-6:C0>foot|Es una frase hecha y no se puede cambiar de parte del cuerpo.
c1-6:C0>eye|El «ojo de la cara» es español. En inglés pagas con otra parte del cuerpo.
c1-6:C1>key|*key* es «llave» o «clave». En esta frase hecha se golpea otra cosa.
a1-4c:C0>next|*next* necesita *to* y una sola cosa al lado. Aquí hay dos, una a cada lado.
b1-11:C1>So|*So* es para decir «yo también». La otra persona ha dicho que **no**.
b1-11:C1>Either|*either* va al final y con otro verbo: *I'm not either*. Al principio va *neither*.
b2-9:A2>unagree|*unagree* no existe. Cada palabra tiene su pieza, y la de *agree* es *dis-*.
b2-9:A2>inagree|*inagree* no existe. Cada palabra tiene su pieza, y la de *agree* es *dis-*.
b2-9:A3>unpatient|*unpatient* no existe. Delante de *p*, el «no» es *im-*.
b2-9:A3>dispatient|*dispatient* no existe. Delante de *p*, el «no» es *im-*.
b2-10:A0>Although|*although* une dos partes de la misma frase y no lleva coma pegada. Aquí hay un punto delante.
b2-10:A0>Because|*because* da un motivo. Que el hotel sea viejo no es el motivo de que esté limpio.
b2-10:B0>However|*however* anuncia un problema o algo que choca. Aquí sumas otra ventaja.
b2-10:B0>Although|*although* es «aunque» y no va solo entre un punto y una coma.
b2-10:B1>Moreover|*moreover* añade otra idea. Aquí lo segundo pasa por culpa de lo primero.
b2-10:B1>Although|*although* es «aunque» y no va solo entre un punto y una coma.
b2-10:C0>At first|*at first* es «al principio», cuando luego algo cambió.
b2-10:C0>First of|Falta una palabra: es *first of **all***.
c1-7:C0>most and most|*most* es «el que más». Para algo que va subiendo se repite *more*.
c1-7:C0>each time more|Es «cada vez más» traducido palabra por palabra. En inglés se repite *more*.
c1-8:C2>denied|*denied* es decir que no lo hiciste, y va con *-ing*.
c1-8:C2>admitted|*admitted* es reconocer algo, y va con *-ing*.`.split("\n")){const i=r.indexOf("|");WO[r.slice(0,i)]=r.slice(i+1)}
// Fallos típicos con su propia explicación (encontrados al probar miles de respuestas)
(()=>{
 const D0=diag, W0=word, N0=norm, S0=same, dst=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
 USO.in="va con meses, años, partes del día (*in the morning*) y sitios cerrados"; USO.on="va con días y con superficies";
 const MODAL=/^(to|will|won't|would|wouldn't|can|can't|could|couldn't|should|shouldn't|must|mustn't|might|may|needn't|not)$/;
 word=(x,y)=>{ const X=q(en1(x)),Y=q(en1(y)), i=CTX.indexOf(y), p1=CTX[i-1]||"", p2=CTX[i+1]||"";
  if(y===x.replace(/(n)(t)$/,"n't")&&x!==y||y.replace(/'/g,"")===x)return{c:"spell",t:`Falta el apóstrofo: se escribe ${Y}, no ${X}.`};
  if(y===x+"'s")return W0(x,y);
  if(/'/.test(y)&&dst(x,y)<=2&&!USO[x])return{c:"spell",t:`Casi: el apóstrofo va en el hueco de la letra que falta. Se escribe ${Y}.`};
  if(y==="have"&&MODAL.test(p1))return{c:"aux",t:`Detrás de ${q(p1)} va siempre *have*, también con *he* y *she*.${x==="had"||x==="has"?` ${X} no cabe ahí.`:""}`};
  if(y==="were"&&(/^(i|he|she|it)$/.test(p1)||p2==="i"))return{c:"aux",t:`Es algo imaginado, no real: con *if* y *wish* se dice *were* con todas las personas, también con *${en1(/^(i|he|she|it)$/.test(p1)?p1:"i")}*.`};
  if(/^(do|make)$/.test(x)&&/^(do|make)$/.test(y))return{c:"word",t:y==="do"?"*make* es crear algo que antes no existía. Para tareas, deberes y ejercicio va *do*.":"*do* es para tareas y trabajos. Aquí sale algo nuevo (una decisión, un error, una tarta): va *make*."};
  if(x==="eaten"&&y==="had")return{c:"word",t:"*eaten* también es correcto en inglés. Aquí te piden la tercera forma de *have*: *had*."};
  if(["had"].includes(y)&&isPP(y))return{c:"pp",t:`Detrás de *have* va la tercera forma. La de *have* es *had*.`};
  const r=W0(x,y); if(r.c==="spell"&&dst(x,y)/Math.max(x.length,y.length)>.5)return DICT[y]?{c:"vocab",t:`${X} no es esa palabra. Aquí va ${Y}, «${DICT[y]}».`}:{c:"other",t:`Has puesto ${X} y aquí va ${Y}.`}; return r };
 const ES=/[áéíóúñ¿¡]|(^| )(el|la|los|las|un|una|de|que|en|es|son|soy|está|esta|estan|estas|estoy|estamos|eres|somos|estar|ser|tener|hacer|muy|no se|mi|tu|su|con|por|para)( |$)/;
 const ESW=new Set(Object.values(DICT).flatMap(s=>s.split(/[;,(]/).map(z=>norm(z)))), EN=w=>DICT[w]||VF[w]||USO[w];
 diag=(given,right,kind)=>{ const a=toks(given),b=toks(right); if(!a.length||kind==="same")return D0(given,right,kind);
  if(ES.test(" "+norm(given)+" ")&&!a.some(w=>EN(w)&&!/^(no|a|me|he|son|once|sin)$/.test(w))||ESW.has(norm(given))&&!a.every(EN))return{c:"vocab",t:`Has contestado en español. En inglés es ${q(right.replace(/[.?!]$/,""))}.`};
  const O=align(a,b),plus=O.filter(x=>x[0]==="+").map(x=>x[1]),minus=O.filter(x=>x[0]==="-").map(x=>x[1]),M=minus.join(" "),P=plus.join(" "); let z; const same1=(p,s,t)=>(VF[p]||[]).some(f=>(VF[s]||[]).some(h=>h.b===f.b&&(!t||h.t===t)));
  for(const [p,t] of PHR){const w=p.split(" ");if(b.join(" ").includes(p)&&!a.join(" ").includes(p)&&[...plus,...minus].length<4&&plus.every(x=>w.includes(x))){const f=w.filter(x=>!a.includes(x));return{c:f.length?miss(f):"order",t:`${t}: ${q(p)}.${f.length?` Te falta ${f.map(q).join(" y ")}.`:" Las tienes todas, pero en otro orden."}`}}}
  const at=b.indexOf(plus[0]),pv=b[at-1];
  if(minus[0]==="more"&&/er$|^better$|^worse$/.test(plus[0]||"")||M==="more"&&/er$|^better$|^worse$/.test(b[b.indexOf(a[a.indexOf("more")+1])]||""))return{c:"extra",t:/^(better|worse)$/.test(P)?`*good* y *bad* no llevan *more*: tienen su propia palabra, *better* y *worse*.`:`Las palabras cortas no llevan *more*: se les pega **-er**${P?`, ${q(P)}`:""}.`};
  if(minus[0]==="most"&&plus.length===1)return{c:"extra",t:/^(best|worst)$/.test(P)?"*good* y *bad* no llevan *most*: son *best* y *worst*.":`Las palabras cortas no llevan *most*: se les pega **-est**, ${q(P)}.`};
  if((z=/^to (\w+)$/.exec(M))&&plus.length===1&&/ing$/.test(P)&&same1(z[1],P))return{c:"ing",t:`${pv?`Detrás de ${q(en1(pv))}`:"Aquí"} el verbo va en *-ing*: ${q(P)}, sin *to*.`};
  if((z=/^to (\w+)$/.exec(P))&&minus.length===1&&/ing$/.test(M)&&same1(M,z[1]))return{c:"to",t:`${pv?`Detrás de ${q(en1(pv))}`:"Aquí"} va *to* y el verbo sin cambiar: ${q(P)}, no ${q(M)}.`};
  if((z=/^(have|has|'ve|'s) (\w+)$/.exec(P))&&minus.length===1&&same1(M,z[2]))return{c:"pp",t:(VF[M]||[]).some(f=>f.t==="past")?`${q(M)} es para algo acabado que dice cuándo (*yesterday, in 2019*). Aquí no se dice cuándo o sigue siendo verdad: ${q(P)}.`:`${q(M)} es solo de ahora. Esto empezó antes y llega hasta hoy: ${q(P)}.`};
  if((z=/^(am|is|are|was|were|'m|'re|'s) (\w+ing)$/.exec(P))&&minus.length===1&&same1(M,z[2]))return{c:"ing",t:`Está pasando en ese momento. Hacen falta dos piezas: ${q(z[1])} y el verbo en *-ing*.`};
  if(/^(have|has) been$/.test(P)&&/^(was|were|went)$/.test(M))return{c:"pp",t:`${q(M)} necesita un cuándo (*last year, in 2019*). Aquí solo cuenta que ha pasado alguna vez: ${q(P)}.`};
  return D0(given,right,kind) };
})();
