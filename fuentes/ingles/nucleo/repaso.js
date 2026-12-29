// Repaso espaciado. La partida (S) llega siempre como argumento. S.srs[clave]={b: escalón, d: día en que vuelve, t: cuándo se apuntó}
// La clave dice qué es: «u:» una lección, «x:» un ejercicio fallado, «w:» una palabra. Los escalones son 1, 1, 3, 7, 21, 60 y 120 días
const GAP=[1,1,3,7,21,60,120];
// Los fallos del mismo tipo (misma lección y mismo apartado) cuentan como uno: se repasan juntos
const xg=k=>k.replace(/\d+$/,"");
const repToca=S=>{const V=new Set();return Object.keys(S.srs).filter(k=>S.srs[k].d<=dayNo()&&(k[0]==="u"?NODE[k.slice(2)]?.ex:k[0]==="x"?exByKey(k.slice(2))&&!V.has(xg(k))&&V.add(xg(k)):WORD[k]))};
// Un ejercicio acertado que nunca se falló no entra, y uno fallado sale (día 99999) al llegar al escalón 3
const repApunta=(S,key,ok)=>{const o=S.srs[key];if(key.startsWith("x:")&&!o&&ok)return;const b=ok?Math.min(6,(o?.b??0)+1):0;S.srs[key]={b,d:key[0]==="x"&&b>=3?99999:dayNo()+GAP[b],t:Date.now()}};
const repGrupo=(S,k,ok)=>Object.keys(S.srs).filter(z=>z===k||z[0]==="x"&&xg(z)===xg(k)&&S.srs[z].d<=dayNo()).forEach(z=>repApunta(S,z,ok));
// Una lección repasada con p de aciertos (0 a 1): a medias baja un escalón, sin volver al principio
const repLeccion=(S,k,p)=>{if(p===1)repApunta(S,k,true);else if(p){const b=Math.max(1,(S.srs[k].b||1)-1);S.srs[k]={b,d:dayNo()+GAP[b],t:Date.now()}}else repApunta(S,k,false)};
// Palabras recién vistas que aún no estaban: las n primeras vuelven mañana y el resto, pasado
const repNuevas=(S,claves,n)=>claves.forEach((k,j)=>{if(!S.srs[k])S.srs[k]={b:1,d:dayNo()+1+(j>=n?1:0),t:Date.now()}});
// Lo que entra en una sesión, primero lo que más espera: hasta 4 lecciones y, entre fallos y palabras, lo que quepa
const repElige=S=>{const D=repToca(S).sort((a,b)=>S.srs[a].d-S.srs[b].d), U=D.filter(k=>k[0]==="u").slice(0,4), w=D.filter(k=>k[0]==="w"), X=D.filter(k=>k[0]==="x").slice(0,Math.max(5,14-U.length*2-w.length));return{U,X,W:w.slice(0,Math.max(4,16-U.length*2-X.length))}};
// Las lecciones también vuelven. Las de una partida antigua se reparten, tres por día, para no soltarlas de golpe. Dice si ha cambiado algo
const repReparte=S=>{const L=UNITS.filter(u=>(S.g[u.id]?.st||0)>=2&&!S.srs["u:"+u.id]);L.forEach((u,i)=>{S.srs["u:"+u.id]={b:1,d:dayNo()+1+(i/3|0),t:Date.now()}});return L.length>0};
