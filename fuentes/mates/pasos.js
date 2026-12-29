// «Corrige mis pasos»: comprueba una resolución línea a línea con fracciones exactas y, si puede, dice qué ha fallado.
// Motor sin pantalla: PS.rev(kind,enunciado,líneas) -> [{st:"ok"|"mal"|"media",key,m}] y PS.gen(uid,nivel,r)
const PS=(()=>{
  const gc=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
  const R=(n,d=1)=>{if(!d)throw"cero";if(d<0){n=-n;d=-d}const k=gc(n,d);n=n/k||0;d=d/k;if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d))throw"media";return[n,d]};
  const ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), ng=a=>[-a[0]||0,a[1]], mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]), dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]), eq=(a,b)=>a[0]===b[0]&&a[1]===b[1], O=[0,1], I=[1,1];
  const n=(a,d=1)=>({t:"n",v:R(a,d)}), X={t:"x"}, par=e=>({t:"(",e}), sum=a=>a.length===1&&a[0].s>0?a[0].e:{t:"+",a}, mul=a=>a.length===1?a[0]:{t:"*",a};
  // ---- Leer una línea
  function parse(src){ const s=String(src).replace(/\s/g,"").replace(/−/g,"-"); if(!s)throw"media"; const T=s.match(/\d+(?:,\d+)?|[^\d]/g); let i=0; const bad=()=>{throw"media"};
    const go=t=>t!==undefined&&(/^\d/.test(t)||t==="x"||t==="(");
    function S(){ const a=[]; let g=1; if(T[i]==="-"){g=-1;i++}else if(T[i]==="+")i++; a.push({s:g,e:P()}); while(T[i]==="+"||T[i]==="-"){g=T[i++]==="+"?1:-1;if(T[i]==="-"){i++;a.push({s:g,e:{t:"-",e:P()}})}else a.push({s:g,e:P()})} return sum(a) }
    function P(){ const a=[F()]; for(;;){ if(T[i]==="·"){i++;a.push(T[i]==="-"?(i++,{t:"-",e:F()}):F())} else if(T[i]==="÷"){i++;const b=F();a.push({t:"/",a:n(1),b})} else if(go(T[i]))a.push(F()); else return mul(a) } }
    function F(){ let v=W(); while(T[i]==="/"){i++;const m=T[i]==="-";if(m)i++;const b=W();v={t:"/",a:v,b:m?{t:"-",e:b}:b}} return v }
    function W(){ const b=A(); if(T[i]==="^"){i++;const e=A();if(e.t!=="n"||e.v[1]!==1||e.v[0]<0||e.v[0]>9)bad();return{t:"^",b,e:e.v[0]}} return b }
    function A(){ const t=T[i++]; if(t===undefined)bad(); if(/^\d/.test(t)){const[p,q]=t.split(",");return{t:"n",v:R(+(p+(q||"")),10**(q||"").length),dec:!!q}} if(t==="x")return X; if(t==="("){const e=S();if(T[i++]!==")")bad();return par(e)} bad() }
    const r=S(); if(i<T.length)bad(); return r }
  // ---- Valor: [suelto, el que acompaña a la x]
  function ev(e){ switch(e.t){ case"n":return[e.v,O]; case"x":return[O,I]; case"(":return ev(e.e); case"-":return ev(e.e).map(ng);
    case"+":return e.a.reduce((q,t)=>{const v=ev(t.e);return[0,1].map(j=>ad(q[j],t.s>0?v[j]:ng(v[j])))},[O,O]);
    case"*":return e.a.map(ev).reduce((p,q)=>{if(p[1][0]&&q[1][0])throw"xx";return[mu(p[0],q[0]),ad(mu(p[0],q[1]),mu(p[1],q[0]))]},[I,O]);
    case"/":{const a=ev(e.a),b=ev(e.b);if(b[1][0])throw"xd";if(!b[0][0])throw"cero";return a.map(z=>dv(z,b[0]))}
    case"^":{let q=[I,O];const b=ev(e.b);if(b[1][0]&&e.e>1)throw"xx";for(let j=0;j<e.e;j++)q=[mu(q[0],b[0]),ad(mu(q[0],b[1]),mu(q[1],b[0]))];return q}
    default:throw"media"} }
  const num=e=>e.t==="n"?e.v:null, frN=e=>e.t==="/"&&e.a.t==="n"&&e.b.t==="n"?[e.a.v[0],e.b.v[0]]:null, isI=v=>v&&v[1]===1;
  const T_=e=>e.t==="+"?e.a:[{s:1,e}];
  // ---- Escribir
  const nv=v=>(v[0]<0?"-":"")+Math.abs(v[0])+(v[1]===1?"":"/"+v[1]);
  const tx=e=>{ switch(e.t){ case"n":return e.dec?String(e.v[0]/e.v[1]).replace(".",","):e.v[0]<0?`(${nv(e.v)})`:nv(e.v); case"x":return"x"; case"?":return"?"; case"(":return`(${tx(e.e)})`; case"-":return`(-${tx(e.e)})`; case"+":return e.a.map((t,i)=>(t.s<0?"-":i?"+":"")+tx(t.e)).join(""); case"/":return`${tx(e.a)}/${tx(e.b)}`; case"^":return`${tx(e.b)}^${e.e}`;
    case"*":return e.a.map((f,i)=>{const s=f.t==="+"?`(${tx(f)})`:tx(f);return i&&!/^[(x]/.test(s)?"·"+s:s}).join("")} };
  const lin=([c,k])=>{const K=!k[0]?"":(k[1]===1?(Math.abs(k[0])===1?(k[0]<0?"-":""):k[0])+"x":(k[0]<0?"-":"")+(Math.abs(k[0])===1?"":Math.abs(k[0]))+"x/"+k[1]);return K?K+(c[0]?(c[0]<0?"-":"+")+nv([Math.abs(c[0]),c[1]]):""):nv(c)};
  // ---- Forma canónica: mismos sumandos y factores, en cualquier orden, sin hacer cuentas
  function terms(e,s=1){ if(e.t==="+")return e.a.flatMap(t=>terms(t.e,s*t.s)); if(e.t==="(")return terms(e.e,s); if(e.t==="-")return terms(e.e,-s); if(e.t==="n"&&e.v[0]<0)return[[-s,nv(ng(e.v))]];
    if(e.t==="*"){let g=s;const f=[];const w=x=>{if(x.t==="("&&x.e.t!=="+")return w(x.e);if(x.t==="-"){g=-g;return w(x.e)}if(x.t==="*")return x.a.forEach(w);const t=terms(x);if(t.length===1){g*=t[0][0];f.push(t[0][1])}else f.push("("+cs(t)+")")};e.a.forEach(w);return[[g,f.sort().join("*")]]}
    if(e.t==="/"){const a=terms(e.a),b=terms(e.b);const q=t=>t.length===1?[t[0][0],t[0][1]]:[1,"("+cs(t)+")"];const A=q(a),B=q(b);return[[s*A[0]*B[0],A[1]+"/"+B[1]]]}
    return[[s,e.t==="^"?cs(terms(e.b))+"^"+e.e:e.t==="n"?nv(e.v):e.t]] }
  const cs=t=>t.map(([s,x])=>(s<0?"-":"+")+x).sort().join(" "), can=e=>cs(terms(e));
  // ---- Los fallos de siempre, hechos a propósito sobre la línea anterior: [clave, línea mala, datos]
  const rep=(a,i,k,...x)=>[...a.slice(0,i),...x,...a.slice(i+k)];
  const lcm=(a,b)=>Math.abs(a*b)/gc(a,b);
  function* mut(e){
    if(e.t==="+"){ const a=e.a;
      for(let i=0;i<a.length;i++){ const {s,e:t}=a[i], u=t.t==="("?t.e:null;
        if(u&&u.t==="+"&&u.a.length===1&&u.a[0].s<0||t.t==="-"||t.t==="n"&&t.v[0]<0){const z=u?u.a[0].e:t.t==="-"?t.e:{t:"n",v:ng(t.v)};if(i||s<0)yield s<0?["dos-menos",sum(rep(a,i,1,{s:-1,e:z})),{a:tx(z)}]:["mas-menos",sum(rep(a,i,1,{s:1,e:z})),{a:tx(z)}]}
        if(u&&u.t==="+"&&u.a.length>1&&s<0)yield["menos-par",sum(rep(a,i,1,...u.a.map((q,j)=>({s:j?q.s:-q.s,e:q.e}))))];
        if(t.t==="*"&&t.a.length===2){const[k,p]=t.a[0].t==="n"?t.a:[t.a[1],t.a[0]];const q=p.t==="("?p.e:p;if(k.t==="n"&&q.t==="+"&&q.a.length>1){
          yield["solo-uno",sum(rep(a,i,1,...q.a.map((z,j)=>({s:s*z.s,e:j?z.e:mul([k,z.e])})))),{k:tx(k)}];
          if(s<0){yield["menos-par",sum(rep(a,i,1,...q.a.map((z,j)=>({s:j?z.s:-z.s,e:mul([k,z.e])}))))];yield["solo-uno",sum(rep(a,i,1,...q.a.map((z,j)=>({s:j?z.s:-z.s,e:j?z.e:mul([k,z.e])})))),{k:tx(k)}]}}}
        // juntar antes de tiempo con el vecino de la izquierda o de la derecha
        const f=t.t==="*"?t.a:null; if(f){ const L=f[0],D=f.at(-1),rx=ev(mul(f.slice(1)))[1][0], bare=f.length===2&&f[1].t==="x";
          for(const [j,g] of [[i-1,L],[i+1,bare?L:D]]){ const w=a[j]; if(!w||w.e.t!=="n"||g.t!=="n")continue; const izq=j<i, v=ad(w.e.v,(izq?a[i].s*w.s:w.s*s)>0?g.v:ng(g.v)), v2=izq?v:ad(g.v,w.s*s>0?w.e.v:ng(w.e.v)), sg=izq?w.s:s, val=izq?v:v2; if(!val[0])continue;
            const nf=izq||bare?[{t:"n",v:val},...f.slice(1)]:[...f.slice(0,-1),{t:"n",v:val}]; const o=(izq?s*w.s:w.s*s)>0?"+":"−";
            yield bare?["mezcla",sum(rep(a,Math.min(i,j),2,{s:sg,e:mul(nf)})),{a:tx(t),b:tx(w.e)}]:["antes-tiempo",sum(rep(a,Math.min(i,j),2,{s:sg,e:mul(nf)})),izq?{a:tx(w.e),op:o,b:tx(g)}:{a:tx(g),op:o,b:tx(w.e)}] } }
        if(t.t==="x")for(const j of [i-1,i+1]){const w=a[j];if(!w||w.e.t!=="n")continue;const k=ad(s>0?I:ng(I),w.s>0?w.e.v:ng(w.e.v));if(k[0])yield["mezcla",sum(rep(a,Math.min(i,j),2,{s:k[0]<0?-1:1,e:mul([{t:"n",v:[Math.abs(k[0]),k[1]]},X])})),{a:"x",b:tx(w.e)}]}
        // fracciones vecinas
        if(i<a.length-1){ const A=frN(t)||(num(t)&&isI(t.v)?[t.v[0],1]:null), B=frN(a[i+1].e)||(num(a[i+1].e)&&isI(a[i+1].e.v)?[a[i+1].e.v[0],1]:null), s2=a[i+1].s; if(A&&B&&(A[1]>1||B[1]>1)){ const g=s*s2, [p,q]=A,[r,z]=B, fr=(x,y)=>({t:"/",a:n(x),b:n(y)}), put=(...x)=>sum(rep(a,i,2,...x));
          const nu=p+g*r, de=g>0?q+z:q-z; if(nu&&de)yield["suma-abajo",put({s:s*Math.sign(nu)*Math.sign(de),e:fr(Math.abs(nu),Math.abs(de))})]; if(g<0&&nu)yield["suma-abajo",put({s:s*Math.sign(nu),e:fr(Math.abs(nu),q+z)})];
          if(q!==z)for(const M of new Set([lcm(q,z),q*z])){ if(M%q||M%z)continue; const c1=p*M/q,c2=r*M/z; for(const [x,y] of [[p,r],[p,c2],[c1,r]])if((x!==c1||y!==c2)&&!(x===c1&&y===c2)){yield["sin-igualar",put({s,e:fr(x,M)},{s:s2,e:fr(y,M)})]} } } }
      }
      if(a.length===2&&a.every(t=>num(t.e))){ const[p,q]=a; if(p.s<0&&q.s<0)yield["neg-neg",sum([p,{s:1,e:q.e}])]; if(p.s<0&&q.s>0)yield["neg-mas",sum([p,{s:-1,e:q.e}])]; yield["signo",sum(a.map(t=>({s:-t.s,e:t.e})))] }
      for(let i=0;i<a.length;i++)for(const [k,m,d] of mut(a[i].e))yield[k,sum(rep(a,i,1,{s:a[i].s,e:m})),d];
    }
    else if(e.t==="*"){ if(e.a.length===2){const[k,p]=e.a[0].t==="n"?e.a:[e.a[1],e.a[0]];const q=p.t==="("?p.e:p;if(k.t==="n"&&q.t==="+"&&q.a.length>1)yield["solo-uno",par(sum(q.a.map((z,j)=>({s:z.s,e:j?z.e:mul([k,z.e])})))),{k:tx(k)}]}
      for(let i=0;i<e.a.length;i++)for(const [k,m,d] of mut(e.a[i]))yield[k,mul(rep(e.a,i,1,m)),d]; }
    else if(e.t==="(")for(const [k,m,d] of mut(e.e))yield[k,par(m),d];
    else if(e.t==="/")for(const [k,m,d] of mut(e.a))yield[k,{t:"/",a:m,b:e.b},d];
  }
  const dens=e=>e.t==="/"?(e.b.t==="n"&&isI(e.b.v)?[e.b.v[0]]:[]).concat(dens(e.a)):e.t==="+"?e.a.flatMap(t=>dens(t.e)):e.t==="*"?e.a.flatMap(dens):e.t==="("||e.t==="-"?dens(e.e):[];
  const ZR=[{s:1,e:n(0)}], S1=a=>sum(a.length?a:ZR);
  function* mutEq(l,r){ for(const [k,m,d] of mut(l))yield[k,m,r,d]; for(const [k,m,d] of mut(r))yield[k,l,m,d];
    for(const [A,B,f] of [[l,r,0],[r,l,1]]){ const a=T_(A),b=T_(B), out=(x,y)=>f?[y,x]:[x,y]; for(let i=0;i<a.length;i++){ const t=a[i],v=ev(t.e); if(!v[0][0]&&!v[1][0])continue; const rest=S1(rep(a,i,1)), nm=(t.s<0?"-":"")+tx(t.e).replace(/^\((.*)\)$/,"$1");
        yield["cambio-lado",...out(rest,sum([...b,t])),{t:nm}]; if(a.length>1)yield["un-lado",...out(rest,B)] } }
    const D=[...dens(l),...dens(r)]; if(D.length){ const m=D.reduce(lcm,1), all=[...T_(l),...T_(r)], tiene=t=>dens(t.e).length>0, por=(T,g)=>S1(T.map(t=>g(t)?{s:t.s,e:mul([n(m),t.e])}:t)); if(all.some(t=>!tiene(t)&&(ev(t.e)[0][0]||ev(t.e)[1][0]))){yield["denom-medias",por(T_(l),tiene),por(T_(r),tiene)]}
      yield["un-lado",mul([n(m),par(l)]),r]; yield["un-lado",l,mul([n(m),par(r)])]; const q=e=>e.t==="/"?e.a:e.t==="*"?mul(e.a.map(q)):e.t==="("?par(q(e.e)):e.t==="+"?sum(e.a.map(t=>({s:t.s,e:q(t.e)}))):e; yield["quita-den",q(l),q(r)] }
    const L=ev(l),Q=ev(r); for(const [a,b] of [[L,Q],[Q,L]])if(a[1][0]&&!a[0][0]&&!b[1][0]){ const k=a[1],c=b[0], es=v=>[X,{t:"n",v}]; if(k[1]===1&&Math.abs(k[0])!==1){ yield["un-lado",...es(c)]; yield["resta-coef",...es(ad(c,ng(k))),{k:nv(k)}]; if(c[0])yield["div-reves",...es(dv(k,c))]; if(k[0]<0&&c[0])yield["signo-div",...es(ng(dv(c,k))),{k:nv(k)}] } else if(k[0]===-1&&k[1]===1&&c[0])yield["signo-x",...es(c)]; else if(k[0]===1&&k[1]>1){yield["un-lado",...es(c)];yield["div-otra",...es(dv(c,[k[1],1])),{k:k[1]}]} } }
  // ---- Mismo planteamiento con un solo número cambiado
  const nodes=function*(e,f=x=>x){ if(e.t==="n")yield[e,f]; else if(e.t==="+")for(let i=0;i<e.a.length;i++)yield*nodes(e.a[i].e,x=>f(sum(rep(e.a,i,1,{s:e.a[i].s,e:x})))); else if(e.t==="*")for(let i=0;i<e.a.length;i++)yield*nodes(e.a[i],x=>f(mul(rep(e.a,i,1,x)))); else if(e.t==="("||e.t==="-")yield*nodes(e.e,x=>f({t:e.t,e:x})); else if(e.t==="/"){yield*nodes(e.a,x=>f({t:"/",a:x,b:e.b}));yield*nodes(e.b,x=>f({t:"/",a:e.a,b:x}))} };
  const Q={t:"?"};
  const ok1=e=>{try{const v=ev(e);return v[1][0]?null:v[0]}catch{return null}};
  // Pasos correctos de una sola cuenta, con el resultado tapado: [línea con hueco (con su signo), número que iba ahí]
  function* huecos(e){ const H=(v,f)=>[f({s:v[0]<0?-1:1,e:Q}),[Math.abs(v[0]),v[1]]], sv=(t,x)=>t.s>0?x:ng(x);
    if(e.t==="+"){ for(let i=0;i<e.a.length-1;i++){const p=e.a[i],q=e.a[i+1];if(num(p.e)&&num(q.e))yield H(ad(sv(p,p.e.v),sv(q,q.e.v)),t=>sum(rep(e.a,i,2,t)));
        const A=frN(p.e),B=frN(q.e);if(A&&B&&A[1]===B[1])yield H([p.s*A[0]+q.s*B[0],1],t=>sum(rep(e.a,i,2,{s:t.s,e:{t:"/",a:Q,b:n(A[1])}}))); if(A&&B&&A[1]!==B[1])for(const M of new Set([lcm(A[1],B[1]),A[1]*B[1]])){const x=A[0]*M/A[1],y=B[0]*M/B[1];yield[sum(rep(e.a,i,2,{s:p.s,e:{t:"/",a:Q,b:n(M)}},{s:q.s,e:{t:"/",a:n(y),b:n(M)}})),[x,1]];yield[sum(rep(e.a,i,2,{s:p.s,e:{t:"/",a:n(x),b:n(M)}},{s:q.s,e:{t:"/",a:Q,b:n(M)}})),[y,1]]} }
      const F3=e.a.map(t=>frN(t.e)); if(F3.length>2&&F3.every(Boolean)){const M=F3.map(f=>f[1]).reduce(lcm),same0=F3.every(f=>f[1]===M);if(same0)yield H([F3.reduce((t,f,i)=>t+e.a[i].s*f[0],0),1],t=>({t:"+",a:[{s:t.s,e:{t:"/",a:Q,b:n(M)}}]}));else for(let i=0;i<F3.length;i++)yield[sum(F3.map((f,k)=>({s:e.a[k].s,e:{t:"/",a:k===i?Q:n(f[0]*M/f[1]),b:n(M)}}))),[F3[i][0]*M/F3[i][1],1]]}
      for(let i=0;i<e.a.length;i++)for(const [m,v] of huecos(e.a[i].e))yield[sum(e.a.map((t,j)=>j===i?{s:t.s,e:m}:t)),v];
      const red=e.a.map(t=>t.e.t==="*"&&ok1(t.e)?{s:t.s,e:{t:"n",v:ok1(t.e)}}:t); if(red.some((t,i)=>t!==e.a[i])){for(let i=0;i<red.length;i++)if(red[i]!==e.a[i])yield H(sv(red[i],red[i].e.v),t=>sum(rep(red,i,1,t)))} }
    else if(e.t==="*"){ if(e.a.length===2&&e.a.every(f=>num(f)||f.t==="("&&num(f.e)))yield H(ok1(e),t=>t.s>0?Q:{t:"-",e:Q}); for(let i=0;i<e.a.length;i++)for(const [m,v] of huecos(e.a[i]))yield[mul(rep(e.a,i,1,m)),v] }
    else if(e.t==="("){ if(e.e.t==="+"&&e.e.a.length===2&&e.e.a.every(t=>num(t.e)))yield H(ok1(e),t=>t.s>0?Q:{t:"-",e:Q}); else for(const [m,v] of huecos(e.e))yield[par(m),v] } }
  const alt=t=>t.replace(/(^| )([+-])([^ ]*\?[^ ]*)/,(m,a,g,x)=>a+(g==="+"?"-":"+")+x).split(" ").sort().join(" ");
  const ops=e=>e.t==="+"?e.a.length-1+e.a.reduce((s,t)=>s+ops(t.e),0):e.t==="*"?e.a.length-1+e.a.reduce((s,t)=>s+ops(t),0):e.t==="("||e.t==="-"?ops(e.e):e.t==="/"?(frN(e)?0:1+ops(e.a)+ops(e.b)):0;
  // ---- Mensajes
  const MS={"cambio-lado":d=>`Has pasado el $${d.t}$ al otro lado con el mismo signo. Para quitarlo hay que hacer lo contrario en los dos lados.`,"un-lado":()=>"Has tocado un solo lado. Lo que haces a un lado, hazlo en el otro.","solo-uno":d=>`El $${d.k}$ multiplica a **todo** lo del paréntesis. Solo ha multiplicado al primero.`,"menos-par":()=>"El menos de delante cambia **todos** los signos del paréntesis.","dos-menos":d=>`Dos menos seguidos hacen un más. Mira $-(-${d.a})$.`,"mas-menos":d=>`Un más y un menos seguidos hacen un menos. Mira $+(-${d.a})$.`,
    "suma-abajo":()=>"Has operado también los números de abajo. Dicen el tamaño del trozo: no se suman ni se restan.","sin-igualar":()=>"Has cambiado el de abajo, pero arriba sigue igual. Si partes en más trozos, coges más trozos.","antes-tiempo":d=>`Has hecho $${d.a}${d.op}${d.b}$ antes de tiempo. Primero va la multiplicación.`,"mezcla":d=>`Has juntado $${d.a}$ con $${d.b}$. Lo que lleva x y lo que no la lleva no se mezclan.`,
    "denom-medias":()=>"Para quitar las fracciones hay que multiplicar **todos** los trozos. Alguno se ha quedado sin multiplicar.","quita-den":()=>"Los números de abajo no se pueden borrar sin más. Se quitan multiplicando todo.","resta-coef":d=>`El $${d.k}$ está multiplicando a la x. Se quita dividiendo, no restando.`,"div-reves":()=>"Has dividido al revés. El número que acompaña a la x va abajo.","signo-div":d=>`Al dividir entre $${d.k}$, el menos también cuenta. Revisa el signo.`,"signo-x":()=>"Tienes $-x$, no x. Para dejar la x sola, cambia el signo de los dos lados.","div-otra":d=>`La x está dividida entre $${d.k}$. Eso se quita multiplicando, no dividiendo.`,
    "neg-neg":()=>"Los dos números son negativos: te alejas todavía más del cero. Se suman y queda negativo.","neg-mas":()=>"Un número es negativo y el otro positivo. Se restan, y manda el signo del más grande.","signo":()=>"El número está bien, pero el signo es el contrario.",
    cuenta:d=>`El planteamiento está bien. Rehaz la cuenta donde has escrito $${d.n}$.`,pasa:d=>`Revisa el $${d.n}$. Puede que hayas pasado el $${d.t}$ al otro lado con el mismo signo.`,"signo-n":d=>`El número está bien. Revisa el signo que va delante del $${d.n}$.`,trozo:()=>"Aquí falta un trozo de la cuenta. En cada línea va la cuenta entera, también lo que aún no has tocado.",cadena:()=>"El signo igual dice que los dos lados valen lo mismo, y aquí no. Escribe la cuenta entera en cada línea.",redondeo:()=>"Has redondeado. Déjalo como fracción.",nada:()=>"Esta línea ya no vale lo mismo que la anterior. No sé qué ha pasado. Repásala despacio.",nadaE:()=>"Con esta línea la x ya no sale igual que en la anterior. No sé qué ha pasado. Repásala despacio."};
  const MD={media:"está sin terminar.",cero:"divide entre cero, y eso no se puede hacer.",igual:"necesita un solo signo igual."};
  const sol=(l,r)=>{const a=ev(l),b=ev(r),k=ad(a[1],ng(b[1])),c=ad(a[0],ng(b[0]));if(!k[0])throw"ida";return dv(ng(c),k)};
  const hint=(E,strong)=>{ // E: lista de [clave,mensaje,fuerza]. Uno solo -> se dice; varios distintos -> nada
    for(const f of strong?[3,2]:[1]){const K=new Map(E.filter(x=>x[2]===f).map(x=>[x[1],x[0]]));if(K.size===1){const[[m,k]]=K;return{key:k,m:f>1?m:"Puede ser esto: "+m[0].toLowerCase()+m.slice(1).replace(/^l /,"l ")}}if(K.size>1)return null} return null };
  const HECHO=/^(signo|neg-neg|neg-mas)$/, unico=C=>{const p0=C.filter(x=>x[0]==="pasa");if(p0.length)C=p0;const K=new Map(C.map(x=>[x.join("|"),x]));if(K.size>1&&C.every(x=>x[0]==="signo-n"))return{key:"signos",m:"Los números están bien. Revisa los signos de esta línea."};if(K.size!==1)return null;const[[k,n0,t]]=[...K.values()];return{key:k,m:MS[k]({n:n0,t})}};
  function malQ(p,w){ const V=ev(w)[0], C=can(w), P0=ev(p)[0], E=[]; if(JSON.stringify(w).includes('"dec":true')&&Math.abs(V[0]/V[1]-P0[0]/P0[1])<=.0051*Math.max(1,Math.abs(P0[0]/P0[1])))return{key:"redondeo",m:MS.redondeo()};
    for(const [k,m,d] of mut(p)){let v;try{v=ev(m)[0]}catch{continue}if(eq(v,P0))continue;if(can(m)===C)E.push([k,MS[k](d),3]);else if(eq(v,V)&&!/^(suma-abajo|sin-igualar)$/.test(k))E.push([k,MS[k](d),HECHO.test(k)&&ops(w)===0?2:1])}
    const h=hint(E,1); if(h)return h; const H=[...huecos(p)].map(([m,v])=>[can(m),v]), D=[]; for(const [z,f] of nodes(w)){const c=can(f(Q)),t=tx(z).replace(/[()]/g,"");for(const [m,v] of H)if(c===m&&!eq(z.v,v))D.push(["cuenta",t]);else if(eq(z.v,v)&&c!==m&&c===alt(m))D.push(["signo-n",(T_(w).map(q=>q.e).find(q=>q.t==="*"&&[...nodes(q)].some(([y])=>y===z))||0).a?tx(T_(w).map(q=>q.e).find(q=>q.t==="*"&&[...nodes(q)].some(([y])=>y===z))):t])}
    return unico(D)||(ops(w)===0?hint(E):null)||{key:"nada",m:MS.nada()+(ops(p)-ops(w)>1?" Si pones un paso en medio, afino más.":"")} }
  function malE([pl,pr],[l,r],solo){ const s0=sol(pl,pr), a=ev(l),b=ev(r), s1=solo?null:dv(ad(b[0],ng(a[0])),ad(a[1],ng(b[1]))), E=[], PL=[], ig=(p,q)=>eq(p[0],q[0])&&eq(p[1],q[1]);
    for(const [k,m,z,d] of mutEq(pl,pr)){let A,B,s=null;try{A=ev(m);B=ev(z)}catch{continue}try{s=sol(m,z)}catch{}if(s&&eq(s,s0))continue;if(ig(A,a)&&ig(B,b)||ig(A,b)&&ig(B,a))E.push([k,MS[k](d),3]);else if(s&&s1&&eq(s,s1))E.push([k,MS[k](d),1]); if(s1&&k==="cambio-lado"){const K=ad(A[1],ng(B[1])),c=ad(B[0],ng(A[0]));for(const [p,q] of [[[O,K],[c,O]],[[c,O],[O,K]],[[O,ng(K)],[ng(c),O]],[[ng(c),O],[O,ng(K)]]])if(ig(p,a)&&ig(q,b))PL.push(d.t)}}
    const h=hint(E,1); if(h||solo)return h; const uno=e=>e.t==="x"||ops(e)===0&&!ev(e)[1][0]; if(uno(l)&&uno(r)){if(s1&&s0[0]&&eq(s1,ng(s0)))return{key:"signo",m:MS.signo()};const w1=hint(E)||hint(E.filter(x=>x[0]!=="un-lado")); if(w1)return w1}
    // la línea buena más parecida: las mismas x y los mismos números, menos uno
    const A=ev(pl),B=ev(pr),k=ad(A[1],ng(B[1])),c=ad(B[0],ng(A[0])), m=[...dens(pl),...dens(pr)].reduce(lcm,1), X_=(f,z)=>f.map(v=>v.map(y=>mu(y,z))), BU=[[A,B],[[O,k],[c,O]],[[O,ng(k)],[ng(c),O]],[[O,I],[dv(c,k),O]]]; if(m>1)BU.push(X_([A,B],[m,1]),X_([[O,k],[c,O]],[m,1]));
    const D=[], W=[a,b], lits=[...nodes(l),...nodes(r)].map(([z])=>z); for(const [L,Q0] of BU)for(const [p,q] of [[L,Q0],[Q0,L]]){const G=[p,q],F=[];for(const i of [0,1])for(const j of [0,1])if(!eq(W[i][j],G[i][j]))F.push([i,j]);if(F.length!==1)continue;const[i,j]=F[0],v=W[i][j],g=G[i][j],av=[Math.abs(v[0]),v[1]];if(!v[0]||!g[0]||!lits.some(z=>eq(z.v,av)))continue;const t=tx(lits.find(z=>eq(z.v,av)))+(j?"x":""),mv=new Set(PL.filter(z=>/x/.test(z)===!!j));if(mv.size===1&&!eq(v,ng(g)))D.push(["pasa",t,[...mv][0]]);else D.push([eq(v,ng(g))?"signo-n":"cuenta",t])}
    return unico(D)||{key:"nada",m:MS.nadaE()+(ops(pl)+ops(pr)-ops(l)-ops(r)>2?" Si pones un paso en medio, afino más.":"")} }
  // ---- ¿Está acabado?
  const cortoN=e=>{ if(e.t==="-"||e.t==="(")return cortoN(e.e); if(e.t==="+"&&e.a.length===1)return cortoN(e.a[0].e); if(e.t==="n")return 2; const f=frN(e); if(f)return f[1]===1||gc(f[0],f[1])>1?1:2; return 0 };
  const finE=(l,r)=>l.t==="x"?cortoN(r):r.t==="x"?cortoN(l):0;
  function rev(kind,q,lines){ const out=[]; const trozos=s=>s.split("="); let prev=kind==="e"?trozos(q).map(parse):parse(q), fin=0, mal=false;
    for(const s0 of lines){ const s=String(s0||"").trim(); if(!s){out.push({st:"vacia"});continue} if(mal){out.push({st:"gris"});continue}
      try{ if(kind==="e"){ const t=trozos(s); if(t.length!==2)throw"igual"; const L=t.map(parse), S0=sol(...prev); let S1; try{S1=sol(...L)}catch(x){if(x==="ida"){mal=true;out.push({st:"mal",...(malE(prev,L,1)||{key:"ida",m:"La x se ha ido de la ecuación. Revisa esta línea."})});continue}throw x}
          if(eq(S0,S1)){out.push({st:"ok"});prev=L;fin=finE(...L)}else{mal=true;out.push({st:"mal",...malE(prev,L)})} }
        else{ const t=trozos(s).filter((x,i,a)=>x||a.length===1||i); const p0=prev; let bad=null; for(const z of t){const w=parse(z);if(ev(w)[1][0])throw"media";if(!eq(ev(w)[0],ev(prev)[0])){bad=malQ(prev,w);break}prev=w;fin=cortoN(w)} if(bad){ mal=true; try{ const u=t.map(parse), V=u.map(x=>ev(x)[0]), sub=x=>{const A=terms(x).map(String),B=terms(p0).map(String);return ops(x)>0&&A.length<B.length&&A.every(z=>{const i=B.indexOf(z);if(i>=0)B.splice(i,1);return i>=0})}; if(u.length>1&&V.some(v=>!eq(v,V[0])))bad={key:"cadena",m:MS.cadena()};else if(sub(u[0]))bad={key:"trozo",m:MS.trozo()} }catch{} out.push({st:"mal",...bad}) }else out.push({st:"ok"}) }
      }catch(x){ if(x==="xx"||x==="xd"){mal=true;out.push({st:"mal",key:"xx",m:x==="xx"?"Aquí ha salido x por x, y en esta ecuación no toca.":"Aquí la x ha quedado dividiendo, y en esta ecuación no toca."})}else if(MD[x]){mal=true;out.push({st:"media",key:x,m:MD[x]})}else throw x } }
    const hechas=out.filter(o=>o.st==="ok").length; return{L:out,mal,fin:mal||!hechas?0:fin,n:hechas} }
  // ---- La línea siguiente, bien hecha, para «Enséñame esa línea»
  const prodN=e=>e.t==="*"&&ops(e)>0&&ok1(e);
  function sig(kind,s){ if(kind==="e"){ const [l,r]=s.split("=").map(parse),L=ev(l),Q0=ev(r), P_=[l,r].some(e=>/\(/.test(tx(e))), D=[...dens(l),...dens(r)]; const plano=e=>lin(ev(e));
      if(P_&&!D.length)return[plano(l)+"="+plano(r),"Quita los paréntesis: el número de fuera multiplica a todo lo de dentro. Después junta lo que sea igual."]; if(D.length&&!(L[1][1]===1&&Q0[1][1]===1&&!L[0][0]&&L[1][0]===1&&!Q0[1][0])){const m=[...D,L[0][1],L[1][1],Q0[0][1],Q0[1][1]].reduce(lcm,1),k=v=>v.map(z=>mu(z,[m,1]));return[lin(k(L))+"="+lin(k(Q0)),`Multiplica todos los trozos por ${m} y desaparecen los números de abajo.`]}
      const junta=T_(l).filter(t=>ev(t.e)[1][0]).length>1||T_(l).filter(t=>ev(t.e)[0][0]).length>1||T_(r).filter(t=>ev(t.e)[1][0]).length>1||T_(r).filter(t=>ev(t.e)[0][0]).length>1; if(junta)return[lin(L)+"="+lin(Q0),"Junta las x con las x y los números sueltos con los números sueltos."];
      let k=ad(L[1],ng(Q0[1])),c=ad(Q0[0],ng(L[0])); if(L[0][0]||Q0[1][0]){if(k[0]<0&&L[1][0]===0){k=ng(k);c=ng(c)}return[lin([O,k])+"="+nv(c),"Las x a un lado y los números al otro. Lo que cambia de lado, cambia de signo."]} return["x="+nv(dv(c,k)),`Divide los dos lados entre ${nv(k)}.`] }
    let e=parse(s); const lim=t=>t.map(({s:g,e:z})=>{let u=z;while(u.t==="(")u=u.e;if(u.t==="+"&&u.a.length===1){g*=u.a[0].s;u=u.a[0].e}if(u.t==="-"){g=-g;u=u.e}if(u.t==="n"&&u.v[0]<0){g=-g;u={t:"n",v:ng(u.v)}}return u.t==="+"?{s:g,e:par(u)}:{s:g,e:u}});
    const inP=z=>{ // paréntesis con cuenta dentro
      if(z.t==="("&&z.e.t==="+"&&z.e.a.length>1)return[{t:"n",v:ev(z)[0]},1]; if(z.t==="*"){for(let i=0;i<z.a.length;i++){const q=inP(z.a[i]);if(q)return[mul(rep(z.a,i,1,q[0])),1]}} if(z.t==="+"){for(let i=0;i<z.a.length;i++){const q=inP(z.a[i].e);if(q)return[sum(rep(z.a,i,1,{s:z.a[i].s,e:q[0]})),1]}} return null };
    const q=inP(e); if(q)return[tx(q[0]),"Primero, lo que hay dentro del paréntesis."]; let t=T_(e); const t2=lim(t); if(tx(sum(t2))!==tx(e)&&ops(e)>0&&t.length>1)return[tx(sum(t2)),"Quita los paréntesis mirando los signos: dos menos seguidos hacen un más."]; t=t2;
    if(t.some(z=>prodN(z.e)))return[tx(sum(t.map(z=>prodN(z.e)?{s:z.s,e:{t:"n",v:ok1(z.e)}}:z))),"Primero van las multiplicaciones y las divisiones."];
    const fr=t.map(z=>frN(z.e)||(isI(num(z.e))?[num(z.e)[0],1]:null)); if(t.length>1&&fr.every(Boolean)&&fr.some(f=>f[1]>1)){const M=fr.map(f=>f[1]).reduce(lcm,1);if(fr.some(f=>f[1]!==M))return[tx(sum(t.map((z,i)=>({s:z.s,e:{t:"/",a:n(fr[i][0]*M/fr[i][1]),b:n(M)}})))),`Pon todas las fracciones con ${M} abajo y multiplica también arriba.`];const N0=t.reduce((s1,z,i)=>s1+z.s*fr[i][0],0);return[`${N0}/${M}`,"Ahora que son trozos iguales, opera solo los de arriba."]}
    const v=ev(e)[0]; return[nv(v),cortoN(e)===1?"Divide arriba y abajo entre el mismo número.":"Ahora suma y resta de izquierda a derecha."] }
  // ---- Ejercicios: r es un RNG
  const LEC={"0-11":"q","2-2":"q","1-6":"q","2-9":"e","2-10":"e"};
  function gen(uid,niv,r){ const i=(a,b)=>r.i(a,b), z=x=>x<0?`-${-x}`:`+${x}`; let q; for(let t=0;t<400;t++){
      if(uid==="0-11"){const a=i(2,9),b=i(2,9),c=i(2,9),d=i(2,9);q=[()=>`${a}+${b}·${c}`+(t%2?`-${d}`:""),()=>`${a}·${b}+${c}·${d}`,()=>r.p([`${a}·(${b}+${c})-${d}`,`${a}+${b}·(${c}+${d})`,`${a+9}-${b}·${c}+${d}`])][niv]();if(ev(parse(q))[0][0]<0)continue}
      else if(uid==="2-2"){const a=i(2,12),b=i(2,9),c=i(2,9);q=[()=>`${a}-(-${b})`+`+(-${c})`,()=>`-${a}-(-${b})-${c}`,()=>`-${a}+(-${b})-(-${c})+${i(2,9)}`][niv]()}
      else if(uid==="1-6"){const D=[2,3,4,5,6,8,10],b=r.p(D),d=r.p(D),a=i(1,b),c=i(1,d);if(b===d||gc(a,b)>1||gc(c,d)>1||lcm(b,d)>40)continue;q=[()=>`${a}/${b}+${c}/${d}`,()=>a/b>c/d?`${a}/${b}-${c}/${d}`:"",()=>{const e=r.p(D),f=i(1,e);return gc(f,e)>1||e===b||e===d||[b,d,e].reduce(lcm)>30?"":`${a}/${b}+${c}/${d}-${f}/${e}`}][niv]();if(!q||ev(parse(q))[0][0]<=0)continue}
      else if(uid==="2-9"){const x=i(-6,10),a=i(2,8),b=i(1,12)*(r.f()<.4?-1:1),c=i(2,7);if(!x||x===1)continue;q=[()=>`${a}x${z(b)}=${a*x+b}`,()=>a>c?`${a}x${z(b)}=${c}x${z(a*x+b-c*x)}`:"",()=>`${b+20}-${a}x=${b+20-a*x}`][niv]();if(!q||/[+-]0$/.test(q))continue}
      else{const x=i(-4,9),a=i(2,6),b=i(1,6)*(r.f()<.5?-1:1),c=i(2,9);if(!x||x===1)continue;q=[()=>`${a}(x${z(b)})=${a*(x+b)}`,()=>`${c+a*4}-${a}(x${z(b)})=${c+a*4-a*(x+b)}`,()=>{const m=r.p([[2,3],[2,4],[3,4],[2,5],[3,6]]),k=lcm(...m),X0=k*i(1,3),p=i(1,6);return`x/${m[0]}+${p}=x/${m[1]}${z(X0/m[0]+p-X0/m[1])}`}][niv]();if(/[+-]0$|=0$/.test(q)&&niv<2&&r.f()<.8)continue}
      return q } return q }
  const fin1=(kind,q,f)=>{ if(kind!=="e")return""; const s=sol(...q.split("=").map(parse)), v=nv(s), su=q.replace(/(\d|\))?x/g,(m,k)=>(k?k+"·":"")+(s[0]<0||s[1]>1?`(${v})`:v)), [a]=ev(parse(su.split("=")[0])); return{su,v:nv(a)} };
  return{parse,ev,rev,sig,gen,LEC,ops,tx,fin1,mut,can,opsL:(k,q)=>k==="e"?q.split("=").reduce((s,t)=>s+ops(parse(t)),0):ops(parse(q))} })();
if(typeof module!=="undefined")module.exports={PS};
