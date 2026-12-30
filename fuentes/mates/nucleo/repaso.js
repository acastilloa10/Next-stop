// Repaso espaciado. La partida (S) llega siempre como argumento. S.srs[lección]={b: escalón, d: día en que vuelve, t: cuándo se apuntó}
// Los escalones son 1, 3, 7, 21, 60 y 120 días. p es el porcentaje de aciertos; en un repaso (rv), entre 50 y 69 baja un escalón en vez de volver al primero
const GAP=[1,3,7,21,60,120];
const repApunta=(S,u,p,rv)=>{const o=S.srs[u];const b=p>=70?Math.min(5,(o?.b??-1)+1):rv&&p>=50?Math.max(0,(o?.b??0)-1):0;S.srs[u]={b,d:dayNo()+GAP[b],t:Date.now()}};
const repToca=S=>Object.keys(S.srs).filter(k=>UNIT[k]&&S.srs[k].d<=dayNo());
// Las lecciones de una sesión de repaso: las 6 que llevan más tiempo esperando
const repElige=S=>repToca(S).sort((a,b)=>S.srs[a].d-S.srs[b].d).slice(0,6);
// Toda lección practicada entra en el repaso, de tres en tres por día para no soltarlas de golpe. Dice si ha cambiado algo
const repReparte=S=>{const L=UNITS.filter(u=>(S.g[u.id]?.st||0)>=2&&!S.srs[u.id]);L.forEach((u,i)=>{S.srs[u.id]={b:0,d:dayNo()+1+(i/3|0),t:Date.now()}});return L.length>0};
