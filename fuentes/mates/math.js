// ---- Fórmulas: de texto sencillo a dibujo ("(2x+1)/3 = sqrt(5)")
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const GR={pi:"π",alpha:"α",beta:"β",theta:"θ",lambda:"λ",sigma:"σ",mu:"μ",eps:"ε",delta:"δ",Delta:"Δ",phi:"φ",omega:"ω",rho:"ρ",nabla:"∇",oo:"∞"};
const FNS=["sen","cos","tan","lna","ln","log","arctan","dim","rg","ker","Im","mcd","mcm","mod"], CMD=["sqrt","root","vec","hat","bar","mat","det","sys","col","abs","int","iint","sum","lim"];
const WORDS=[...Object.keys(GR),...FNS,...CMD].sort((a,b)=>b.length-a.length);
const ALIAS={"<=":"≤",">=":"≥","!=":"≠","->":"→","=>":"⇒","*":"·","-":"−"};
function lex(s){ const T=[]; for(const t of String(s).match(/"[^"]*"|\d+(?:,\d+)?|[A-Za-z]+|<=|>=|!=|->|=>|\S/gu)||[]){
  if(/^[A-Za-z]+$/.test(t)){let w=t;while(w){const k=WORDS.find(x=>w.startsWith(x));T.push(k||w[0]);w=w.slice((k||" ").length)}} else T.push(ALIAS[t]||t)} return T }
const REL=/^[=≤≥≠<>≈→⇒⇔∈≡↔]$/, BIN=/^[+−±·×÷∪∩∧∨]$/;
// «∂f/∂x» y «dy/dx» son una sola fracción
const DF=s=>String(s).replace(/(∂|(?<![a-zñ])d|Δ)([A-Za-z]?)\/(∂|Δ|d)([a-z])(?![a-zñ(])/g,(m,a,b,c,d)=>`(${a}${b})/(${c}${d})`);
// Lo que lee VoiceOver: la fórmula dicha con palabras
const SAY=src=>{ let s=" "+DF(src).replace(/[#{}]/g,"").replace(/"/g," ")+" "; const cel=x=>x.split(";").map((f,i)=>`fila ${i+1}: ${f.split("&").join(", ")}`).join("; ");
  s=s.replace(/\(∂([A-Za-z]?)\)\/\(∂([a-z])\)/g,(m,f,x)=>` derivada parcial ${f?"de "+f:""} respecto de ${x} `).replace(/\(d([A-Za-z]?)\)\/\(d([a-z])\)/g,(m,f,x)=>` derivada ${f?"de "+f:""} respecto de ${x} `).replace(/\b(sqrt|sen|cos|tan|ln|log|f|g|f'|g')\((-?[\dA-Za-z]+)\)/g,(m,f,x)=>f==="sqrt"?` raíz de ${x} `:` ${f} de ${x} `).replace(/\bdet\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,(m,x)=>x.includes("&")?` determinante, ${cel(x)}, `:` determinante de ${x} `).replace(/\bmat\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,(m,x)=>` matriz, ${cel(x)}, `).replace(/\bsys\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,(m,x)=>` sistema: ${x.split(";").join(", y ")}, `).replace(/\bcol\(([^()]*)\)/g,(m,x)=>` columna ${x.split(";").join(", ")} `)
   .replace(/\bi?int_(\([^)]*\)|[^\s^]+)\^(\([^)]*\)|[^\s(]+)/g," integral de $1 a $2 de ").replace(/\b(i?int)\b/g," integral de ").replace(/\blim_\(([^()]*)\)/g," límite cuando $1 de ").replace(/\bsum\b/g," suma ").replace(/\b(?:sqrt|√)\s*\(/g," raíz de (").replace(/√/g," raíz de ").replace(/\broot\((\d)\)/g," raíz $1 de ").replace(/\bvec\(([^)]*)\)/g," vector $1 ").replace(/\babs\(/g," valor absoluto de (").replace(/\boo\b/g," infinito ").replace(/\bnabla\b/g," gradiente de ").replace(/∂/g," derivada parcial ").replace(/\bsen\b/g," seno ").replace(/\bcos\b/g," coseno ").replace(/\btan\b/g," tangente ").replace(/\bln\b/g," logaritmo neperiano ").replace(/\blog\b/g," logaritmo ")
   .replace(/\^2(?!\d)/g," al cuadrado").replace(/\^3(?!\d)/g," al cubo").replace(/\^/g," elevado a ").replace(/_/g," sub ").replace(/''/g," segunda ").replace(/'/g," prima ").replace(/\//g," partido por ").replace(/[·×]/g," por ").replace(/÷/g," entre ").replace(/\+/g," más ").replace(/->|→/g," tiende a ").replace(/[-−]/g," menos ").replace(/<=|≤/g," menor o igual que ").replace(/>=|≥/g," mayor o igual que ").replace(/=/g," igual a ").replace(/</g," menor que ").replace(/>/g," mayor que ").replace(/≈/g," más o menos ").replace(/⇒/g," entonces ").replace(/≠/g," distinto de ").replace(/\(/g,", abre paréntesis, ").replace(/\)/g,", cierra paréntesis, ").replace(/□/g," hueco ");
  return s.replace(/(,\s*)+/g,", ").replace(/\s+/g," ").replace(/ ,/g,",").replace(/^[\s,]+|[\s,]+$/g,"") };
function M(src,cls=""){ src=DF(src); const T=lex(src); let i=0;
  const raw=()=>{ let d=0,o=[]; if(T[i]!=="(")return ""; i++; while(i<T.length){if(T[i]==="(")d++;if(T[i]===")"){if(!d){i++;break}d--}o.push(T[i++])} return o };
  const sub=ts=>{const T0=ts.slice(), keep=[T.slice(),i]; T.length=0;T.push(...T0);i=0;const r=seq(null);T.length=0;T.push(...keep[0]);i=keep[1];return r.h};
  const cells=o=>{const R=[[[]]];let d=0;for(const t of o){if(/^[({]$/.test(t))d++;if(/^[)}]$/.test(t))d--;if(!d&&t===";")R.push([[]]);else if(!d&&t==="&")R.at(-1).push([]);else R.at(-1).at(-1).push(t)}return R.map(r=>r.map(sub))};
  const wrapP=(h,tall,a="(",b=")")=>tall?`<span class="pg_${a==="|"?" ba_":""}">${h}</span>`:`<span class="pn_">${a}</span>${h}<span class="pn_">${b}</span>`;
  function atom(){ const t=T[i++]; if(t===undefined)return{h:""};
    if(t[0]==='"')return{h:`<span class="tx_">${esc(t.slice(1,-1))}</span>`,tx:1};
    if(/^\d/.test(t)){const [a,b]=t.split(",");return{h:`<span class="n_">${a.length>4?a.replace(/\B(?=(\d{3})+$)/g,"&#8239;"):a}${b!==undefined?","+b:""}</span>`}}
    if(t==="("){const r=seq(")");return{h:wrapP(r.h,r.tall),inn:r.h,tall:r.tall}}
    if(t==="{"){const r=seq("}");return{h:r.h,inn:r.h,tall:r.tall}}
    if(t==="#"){const r=seq("#");return{h:`<mark>${r.h}</mark>`,tall:r.tall}}
    if(t==="√"||t==="sqrt"){ const r=T[i]==="("?(i++,seq(")")):atom(); return{h:root(r.h),tall:r.tall} }
    if(t==="root"){i++;const n=seq(")");i++;const r=seq(")");return{h:root(r.h,n.h),tall:r.tall}}
    if(t==="abs"){i++;const r=seq(")");return{h:wrapP(r.h,r.tall,"|","|"),tall:r.tall}}
    if(t==="vec"||t==="hat"||t==="bar"){i++;const r=seq(")");return{h:`<span class="ov_ ${t}_">${r.h}</span>`}}
    if(t==="det"&&T[i]!=="(")return{h:'<span class="fn_">det</span>',op:1};
    if(t==="mat"||t==="det"||t==="col"){const R=cells(raw()),n=Math.max(...R.map(r=>r.length));return{h:`<span class="mx_ ${t}_" style="grid-template-columns:repeat(${n},auto)">${R.map(r=>r.map(c=>`<span>${c}</span>`).join("")).join("")}</span>`,tall:1}}
    if(t==="sys"){const R=cells(raw());return{h:`<span class="mx_ sys_"><svg viewBox="0 0 10 100" preserveAspectRatio="none"><path d="M9 1C3 1 6 48 1 50C6 52 3 99 9 99"/></svg>${R.map(r=>`<span>${r.join("")}</span>`).join("")}</span>`,tall:1}}
    if(t==="int"||t==="iint")return{h:`<span class="bi_">${t==="int"?"∫":"∬"}</span>`,big:2,op:1}; if(t==="sum")return{h:`<span class="bs_">∑</span>`,big:1,op:1}; if(t==="lim")return{h:'<span class="fn_">lím</span>',big:1,op:1};
    if(GR[t])return{h:`<i class="${/oo|nabla|Delta/.test(t)?"r_":""}">${GR[t]}</i>`}; if(FNS.includes(t))return{h:`<span class="fn_">${t}</span>`,op:T[i]!=="(",fnm:1};
    if(/^[A-Za-zθπ]$/.test(t))return{h:`<i>${t}</i>`,fnm:/[fgFGPEVC]/.test(t)&&T[i]==="("}; if(t==="'")return{h:"<sup>′</sup>"};
    return{h:`<span class="s_">${esc(t)}</span>`,sym:t} }
  const root=(h,n)=>`<span class="sq_">${n?`<small>${n}</small>`:""}<svg viewBox="0 0 12 24" preserveAspectRatio="none"><path d="M.5 14.500L3.500 13L7 23L11.500 1"/></svg><span>${h}</span></span>`;
  const arg=()=>{ if(T[i]==="−"){i++;return "−"+(a=>a.inn??a.h)(atom())} const a=atom(); return a.inn??a.h };
  function item(){ let a=atom(), lo,hi; const fm=a.fnm; while(T[i]==="_"||T[i]==="^"){const k=T[i++];if(k==="_")lo=arg();else hi=arg()} 
    if(T[i]==="!"&&a.h&&!a.big){i++;a={h:a.h+"!",tall:a.tall}}
    while(T[i]==="'"){i++;hi=(hi||"")+"′"}
    if(lo!==undefined||hi!==undefined){ if(a.big===1)a={h:`<span class="lm_">${hi!==undefined?`<small>${hi}</small>`:""}${a.h}${lo!==undefined?`<small>${lo}</small>`:""}</span>`,op:1,tall:1}; else if(a.big===2)a={h:`<span class="il_">${a.h}<span><small>${hi||""}</small><small>${lo||""}</small></span></span>`,op:1,tall:1};
      else a={h:`${a.h}${lo!==undefined&&hi!==undefined?`<span class="ss2_"><small>${hi}</small><small>${lo}</small></span>`:lo!==undefined?`<sub>${lo}</sub>`:`<sup class="${a.tall?"hi_":""}">${hi}</sup>`}`,tall:a.tall} }
    if(fm&&T[i]==="("){const b=atom();a={h:a.h+b.h,tall:a.tall||b.tall}}
    return a }
  function seq(end){ let h="",tall=false,prev=null,top=[""],run=null; const add=x=>{h+=x;top[top.length-1]+=x};
    while(i<T.length&&T[i]!==end){ const t=T[i];
      if(REL.test(t)){i++;h+=`<span class="re_">${esc(t)}</span>`;top.push(`<span class="re_">${esc(t)}</span>`);prev="op";continue}
      if(BIN.test(t)){i++;if(end===null&&prev==="x"&&/^[+−·]$/.test(t))top.push("\u0001");add(prev===null||prev==="op"?`<span class="s_">${t}</span>`:`<span class="bo_">${t}</span>`);prev="op";continue}
      if(t===","||t===";"||t===":"){i++;add(`<span class="co_">${t}</span>`);prev=null;continue}
      let a=item(); if(prev!=="x")run=null; while(T[i]==="/"){i++;const b=item();let num=a.inn??a.h;if(run&&!a.fr){const k=run.h.length;h=h.slice(0,h.length-k);top[top.length-1]=top.at(-1).slice(0,top.at(-1).length-k);num=run.h+a.h;run=null}a={h:`<span class="fr_"><span>${num}</span><span>${b.inn??b.h}</span></span>`,tall:1,fr:1}}
      if(a.tall)tall=true; {const z=a.h+(a.op?'<span class="th_"></span>':"");add(z);run=a.op||a.fr||a.big||a.tall&&/mx_/.test(a.h)||a.sym||a.tx?null:{h:(run?run.h:"")+z}} prev="x" }
    if(i<T.length)i++; return{h,tall,top} }
  const r=seq(null); return `<span class="m_ ${cls}${src.length>18?"":" nb0"}" role="math" aria-label="${esc(SAY(src))}">${r.top.map((x,i)=>`${i?x[0]==="\u0001"?src.length>18?"<wbr>":"":" ":""}<span class="nw_">${x.replace("\u0001","")}</span>`).join("")}</span>`; }
// Texto con **negrita** y $fórmulas$
const Tx=s=>String(s).split(/(\$[^$]+\$)/).map((p,i)=>i%2?M(p.slice(1,-1)):esc(p).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\n/g,"<br>")).join("");
// ---- Cuentas: valor numérico de lo que se escribe
function EV(src,env={}){ src=String(src).replace(/(^|[^\d]),(?=\d)/g,"$10,").replace(/(\d),(?!\d)/g,"$1"); const T=lex(src); let i=0; const bad=()=>{throw 0};
  const starts=t=>t!==undefined&&(/^[\dA-Za-z(√π]/.test(t));
  const F={sen:Math.sin,cos:Math.cos,tan:Math.tan,ln:Math.log,lna:x=>Math.log(Math.abs(x)),log:Math.log10,arctan:Math.atan,sqrt:Math.sqrt,abs:Math.abs};
  function sum(){ let v=prod(); while(T[i]==="+"||T[i]==="−"){const o=T[i++],w=prod();v=o==="+"?v+w:v-w} return v }
  function prod(){ let v=un(); for(;;){ if(/^[·×]$/.test(T[i]||"")){i++;v*=un()}else if(T[i]==="÷"){i++;v/=un()}else if(starts(T[i]))v*=frac();else return v } }
  function frac(){ let v=pow(); while(T[i]==="/"){i++;let s=1;while(T[i]==="−"){i++;s=-s}v/=s*pow()} return v }
  function un(){ if(T[i]==="−"){i++;return -un()} if(T[i]==="+"){i++;return un()} return frac() }
  function pow(){ const t=T[i]; if(F[t]&&T[i+1]==="^"){i+=2;const e=ex(),b=F[t](at());return b**e} const b=at(); if(T[i]==="^"){i++;const e=ex();if(b<0&&!Number.isInteger(e)){const q=1/e;if(Math.abs(q-Math.round(q))<1e-9&&Math.round(q)%2)return -((-b)**e)}return b**e} return b }
  function ex(){ if(T[i]==="−"){i++;return -ex()} return pow() }
  function at(){ const t=T[i++]; if(t===undefined)bad(); if(/^\d/.test(t))return parseFloat(t.replace(",","."));
    if(t==="("||t==="{"){const v=sum();if(T[i]!==(t==="("?")":"}")&&i<T.length)bad();i++;return v}
    if(t==="√")return Math.sqrt(T[i]==="("?at():pow()); if(F[t])return F[t](T[i]==="("?at():pow()); if(t==="root"){const n=at(),v=at();return v<0&&n%2?-((-v)**(1/n)):v**(1/n)}
    if(t==="pi"||t==="π")return Math.PI; if(t in env)return env[t]; if(t==="e")return Math.E; if(t==="oo"||t==="∞")return Infinity; bad() }
  try{ if(!T.length)return NaN; const v=sum(); return i<T.length?NaN:v }catch{return NaN} }
const val=a=>typeof a==="number"?a:EV(a);
const near=(a,b,t=1e-9)=>a===b||Math.abs(a-b)<=Math.max(t,t*Math.max(Math.abs(a),Math.abs(b)));
// ¿Dos expresiones valen lo mismo? Se prueban en muchos puntos
const PTS=[.37,1.3,2.17,-.71,.83,3.4,-1.9,.12,1.73,-2.6];
const PTS2=[...PTS,4.6,6.3,9.1,12.7,-5.2,-8.4];
function same(a,b,vars=["x"],C=false){ let n=0,d0=null; if(C&&/ln/.test(b)){const f=s=>String(s).replace(/\bln\b/g,"lna");a=f(a);b=f(b)} for(let k=0;k<PTS2.length;k++){if(k>=PTS.length&&n>=3)break;const L=k<PTS.length?PTS:PTS2,env={};vars.forEach((v,j)=>env[v]=L[(k*(j+1)+3*j)%L.length]*(j?1.13:1));const p=EV(a,env),q=EV(b,env);if(!Number.isFinite(q))continue;if(!Number.isFinite(p))return false;if(C){d0??=p-q;if(Math.abs(p-q-d0)>1e-7*Math.max(1,Math.abs(p),Math.abs(q)))return false}else if(!near(p,q,1e-7))return false;n++} return n>=3 }
if(typeof module!=="undefined")Object.assign(globalThis,{M,Tx,EV,val,near,same,esc,lex});
