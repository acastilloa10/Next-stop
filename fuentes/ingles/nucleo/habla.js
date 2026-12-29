// ---- Hablar: motor que compara lo oído con la frase, ficha «Dilo tú», sesión y sonidos
const VNUM="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "), VTEN="_ _ twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const vNum=n=>n<20?VNUM[n]:n<100?VTEN[n/10|0]+(n%10?" "+VNUM[n%10]:""):n<1000?VNUM[n/100|0]+" hundred"+(n%100?" "+vNum(n%100):""):n<1e6?vNum(n/1000|0)+" thousand"+(n%1000?" "+vNum(n%1000):""):String(n).split("").map(d=>VNUM[d]).join(" ");
const VORD={one:"first",two:"second",three:"third",five:"fifth",eight:"eighth",nine:"ninth",twelve:"twelfth"};
const vOrd=n=>vNum(n).replace(/\w+$/,w=>VORD[w]||(w.endsWith("y")?w.slice(0,-1)+"ieth":w+"th"));
const vYear=n=>(n>=1100&&n<2000)||(n>=2010&&n<2100)?vNum(n/100|0)+" "+(n%100===0?"hundred":n%100<10?"oh "+VNUM[n%100]:vNum(n%100)):vNum(n);
// Cifras, horas y dinero a letra, igual en los dos lados
const vPre=s=>String(s).toLowerCase().replace(/[’‘`´]/g,"'").replace(/\b([ap])\.\s?m\b\.?/g,"$1m").replace(/(\d),(?=\d{3}\b)/g,"$1")
  .replace(/([£$€])\s?(\d+)(?:\.(\d\d))?/g,(m,c,a,b)=>`${a} ${{"£":"pound","$":"dollar","€":"euro"}[c]}${a==="1"?"":"s"}${b&&+b?" "+b:""}`)
  .replace(/\b(\d{1,2})[:.](\d\d)\b/g,(m,a,b)=>a+" "+(b==="00"?"o'clock":b[0]==="0"?"oh "+b[1]:b)).replace(/%/g," percent ").replace(/\bper cent\b/g,"percent")
  .replace(/\b(\d+)(st|nd|rd|th)\b/g,(m,n)=>vOrd(+n)).replace(/\d+/g,n=>" "+(n.length===4?vYear(+n):n[0]==="0"&&n.length>1?n.split("").map(d=>VNUM[d]).join(" "):vNum(+n))+" ")
  .replace(/\ba (?=(hundred|thousand|million)\b)/g,"one ").replace(/\b(hundred|thousand) and /g,"$1 ")
  .replace(/&/g," and ").replace(/[^a-zà-ÿ' ]+/g," ").replace(/(^| )'+|'+(?= |$)/g,"$1").trim();
// Grafía americana y palabras que suenan igual: misma clave
const VUS={color:"colour",colors:"colours",favorite:"favourite",neighbor:"neighbour",neighbors:"neighbours",neighborhood:"neighbourhood",center:"centre",theater:"theatre",meter:"metre",meters:"metres",liter:"litre",liters:"litres",kilometer:"kilometre",kilometers:"kilometres",traveling:"travelling",traveled:"travelled",traveler:"traveller",gray:"grey",mom:"mum",program:"programme",tire:"tyre",pajamas:"pyjamas",learnt:"learned",dreamt:"dreamed",spelt:"spelled",humor:"humour",flavor:"flavour",honor:"honour",labor:"labour",harbor:"harbour",behavior:"behaviour",jewelry:"jewellery",catalog:"catalogue",dialog:"dialogue",defense:"defence",practise:"practice",license:"licence",ok:"okay",mister:"mr",doctor:"dr",oh:"zero"};
const VHOM={}; ["to too two","there their","hear here","know no","right write","buy by bye","meet meat","week weak","see sea","son sun","one won","for four","eight ate","hour our","whole hole","new knew","would wood","tea tee","weather whether"].forEach(g=>{const a=g.split(" ");a.forEach(w=>VHOM[w]=a[0])});
const vKey=w=>{w=VUS[w]||w;if(w.length>5)w=w.replace(/yz(e|ed|es|ing)$/,"ys$1").replace(/iz(e|ed|es|ing|ation|ations)$/,"is$1");return VHOM[w]||w};
// Cada palabra se abre en una lista de huecos; cada hueco admite una o varias lecturas
const VIRR=/^(been|got|gotten|better|had|done|gone|seen|eaten|taken|given|made)$/;
function vOpen(w,next,strict){ const T=(...a)=>a.map(x=>[].concat(x).map(vKey));
  const fix={"can't":["can","not"],cannot:["can","not"],"won't":["will","not"],"shan't":["shall","not"],"let's":["let","us"],gonna:["going","to"],wanna:["want","to"]}[w]; if(fix)return T(...fix);
  let m; if(m=w.match(/^(.+)n't$/))return T(m[1],"not"); if(m=w.match(/^(.+)'(m|re|ve|ll|d|s)$/)){const [,b,x]=m, part=next&&(VIRR.test(next)||/ed$/.test(next));
    const v={m:"am",re:"are",ve:"have",ll:"will"}[x]||(x==="d"?(strict&&next?(part?"had":"would"):["would","had"]):strict&&next&&!part?(/^(it|he|she|that|there|what|who|where|how|here)$/.test(b)?"is":["is","'s"]):["is","has","'s"]);
    return T(b,v)} return T(w) }
const VALT={there:[["they","are"]],their:[["they","are"]],"they're":[["there"]],your:[["you","are"]],"you're":[["your"]],its:[["it","is"]],"it's":[["its"]]};
function vWords(s,strict){ const raw=String(s).replace(/[*]/g,"").split(/\s+/).filter(Boolean), pre=raw.map(vPre), flat=pre.join(" ").split(" "); let at=0;
  return raw.map((w,i)=>{const parts=pre[i].split(" ").filter(Boolean); if(parts[0]==="and"&&/(hundred|thousand)$/.test(pre[i-1]||""))parts.shift(); if(!parts.length)return{w,skip:true};
    at=pre.slice(0,i).join(" ").split(" ").filter(Boolean).length; const seq=parts.flatMap(p=>{at++;return vOpen(p,flat.filter(Boolean)[at],strict)}); const v=[seq]; if(parts.length===1&&/[^']'s$/.test(parts[0]))v.push([[vKey(parts[0].replace("'",""))]]); (parts.length===1&&VALT[parts[0]]||[]).forEach(a=>v.push(a.map(x=>[vKey(x)])));
    return{w,v,j:parts.join("").replace(/'/g,"")}}) }
// Las horas: si la frase dice «quarter past» y el iPhone escribe 3:15, es lo mismo
const vHora=(f,o)=>{ const next=h=>h%12+1; if(/\b(quarter|half past|o'clock)\b/i.test(f))o=String(o).replace(/\b(\d{1,2})[:.](\d\d)\b/g,(x,h,m)=>m==="15"?`quarter past ${h}`:m==="30"?`half past ${h}`:m==="45"?`quarter to ${next(+h)}`:m==="00"?`${h} o'clock`:x); return[f,o].map(x=>String(x).replace(/\ba quarter\b/gi,"quarter")) };
function judge(frase,oido){ const HO=vHora(frase,oido); if(/\ba quarter\b/i.test(frase)){const g=judge(HO[0],HO[1]);const q=g.words.findIndex(w=>/^quarter/i.test(w.w));if(q>=0)g.words.splice(q,0,{w:"a",ok:g.words[q].ok,heard:""});return g} oido=HO[1];
  const E=vWords(frase,true), X=E.filter(x=>!x.skip);
  const H=[]; vWords(oido,false).filter(x=>!x.skip).forEach((x,r)=>x.v[0].forEach(t=>H.push({t,r,w:x.w,n:x.v[0].length})));
  const n=X.length,m=H.length, hit=(a,b)=>a.some(x=>b.includes(x)), D=Array.from({length:n+1},()=>Array(m+1).fill(0)), P=Array.from({length:n+1},()=>Array(m+1));
  const one=t=>t.t[0].replace(/'/g,"");
  for(let i=n;i>=0;i--)for(let j=m;j>=0;j--){ if(i===n&&j===m)continue; let best=-Infinity,p; const try_=(di,dj,got)=>{const s=D[i+di][j+dj]+got*1000-(got?0:dj&&!di?0:1);if(s>best){best=s;p=[di,dj,got]}};
    if(i<n){ for(const v of X[i].v)if(j+v.length<=m&&v.every((s,k)=>hit(s,H[j+k].t)))try_(1,v.length,1);
      if(i+1<n&&j<m&&vKey(X[i].j+X[i+1].j)===vKey(one(H[j])))try_(2,1,2);
      if(j+1<m&&vKey(X[i].j)===vKey(one(H[j])+one(H[j+1])))try_(1,2,1) }
    if(j<m)try_(0,1,0); if(i<n)try_(1,0,0); D[i][j]=best; P[i][j]=p }
  const ok=Array(n).fill(false), span=[], used=new Set(), uj=new Set(); for(let i=0,j=0;i<n||j<m;){const [di,dj,g]=P[i][j]; if(g){for(let k=0;k<di;k++){ok[i+k]=true;span[i+k]=[j,j+dj]}for(let k=0;k<dj;k++){used.add(H[j+k].r);uj.add(j+k)}} i+=di;j+=dj}
  let last=0; const words=X.map((x,i)=>{ if(ok[i]){last=span[i][1];return{w:x.w,ok:true,heard:""}} const nx=span.find((s,k)=>s&&k>i), seg=H.slice(last,nx?nx[0]:m).filter(t=>!used.has(t.r)); return{w:x.w,ok:false,heard:[...new Map(seg.map(t=>[t.r,t.w])).values()].join(" ").replace(/[.,!?]+$/,"")} });
  // Lo que sobra también cuenta: un «not» de más cambia la frase; otra palabra añadida impide el «muy bien»
  const got=ok.filter(Boolean).length, free=H.filter((t,k)=>!uj.has(k)), neg=free.find(t=>t.t.some(x=>/^(not|know|never)$/.test(x))&&/n't$|^(no|not|never|cannot)$/i.test(t.w.replace(/[.,!?]+$/,""))), more=[...new Map(free.filter(t=>!used.has(t.r)).map(t=>[t.r,t.w.replace(/[.,!?]+$/,"")])).values()], plus=more.length>n-got?more.slice(0,4).join(" "):"";
  let pct=n?Math.round(100*got/n):0; if(neg)pct=Math.min(pct,60);else if(plus)pct=Math.min(pct,84);
  return{pct,words,neg:neg?neg.w.replace(/[.,!?]+$/,""):"",plus} }
// Qué opción de una historia se parece más a lo dicho (cuentan lo que falta y lo que sobra)
function vPick(opts,oido){ const len=s=>vWords(s,false).filter(x=>!x.skip).length, m=len(oido);
  const S_=opts.map((o,j)=>{const r=judge(o,oido), n=r.words.length, got=r.words.filter(w=>w.ok).length; return{j,s:m?Math.round(100*got/Math.max(n,m)):0}}).sort((a,b)=>b.s-a.s), [a,b={s:0}]=S_;
  return a.s>=60&&(a.s-b.s>=15||a.s===100&&b.s<100)?a.j:-1 }
