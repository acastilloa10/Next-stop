// Convierte el texto de data/*.js en unidades con teoría y ejercicios
const LV = ["A1","A2","B1","B2","C1"], UNITS = [], UNIT = {};
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\*(.+?)\*/g,'<i class="en" lang="en">$1</i>').replace(/(^|[\s(>«])(-[a-z]{1,5})(?![\w-])/g,'$1<span class="nb0">$2</span>');
const split = (s,d) => s.split(d).map(x=>x.trim());
function course(level, src){
  for(const chunk of src.split(/^@ /m).slice(1)){
    const [top, body] = chunk.split(/^\?$/m), lines = top.trim().split("\n");
    const [id,title,sub] = split(lines.shift(),"|");
    const u = {id,title,sub,l:level,th:lines,ex:[],say:[]};
    body.trim().split("\n").forEach((r,i)=>{
      const p = split(r,"|"), k = p[0], e = {k,q:p[1],key:id+":"+i,l:level,u:id};
      if(k==="g"){ e.a = split(p[2],";").map(x=>split(x,"~")); e.n = p[3]; }
      else if(k==="c"){ e.o = split(p[2],";"); e.a = e.o[0]; e.n = p[3]; }
      else if(k==="o"){ e.a = split(p[1],"~"); e.q = p[2]; }
      else { e.a = split(p[2],"~"); e.n = p[3]; }
      u.ex.push(e);
    });
    // El dictado sale de los ejemplos de la teoría
    lines.filter(x=>x.startsWith("> ")).slice(0,2).forEach((x,i)=>{
      const [en,es] = split(x.slice(2)," = "); u.ex.push({k:"d",q:es,a:[en.replace(/\*/g,"")],n:es,key:id+":d"+i,l:level,u:id});
    });
    UNITS.push(u); UNIT[id]=u;
  }
}
// ---- Corrección: ignora mayúsculas y puntuación, y acepta contracciones o formas completas
function norm(s){ return s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?¿¡;:"“”«»()]/g," ").replace(/-/g," ").replace(/\s+/g," ").trim(); }
const NUM=["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
// En el móvil es normal escribir «dont»: se da por bueno y se avisa
const apos=s=>s.replace(/\b(is|are|was|were|do|does|did|have|has|had|ca|wo|would|could|should|must|need)nt\b/gi,"$1n't").replace(/\blets\b/gi,"let's").replace(/\b(i)(m|ve)\b/gi,"$1'$2");
const US=s=>s.replace(/\b(apolog|real|organ|recogn|critic|emphas|summar|special|memor|minim|maxim)iz(e|es|ed|ing|ation)\b/g,"$1is$2").replace(/\b(col|fav|neighb|behavi|flav|lab|hon|hum)or(s|ed|ful|ite|hood)?\b/g,"$1our$2").replace(/\b(cent|theat|met)er(s?)\b/g,"$1re$2").replace(/\b(travel|cancel)(ed|ing|er|ers)\b/g,"$1l$2").replace(/\bgray\b/g,"grey").replace(/\bmom\b/g,"mum");
function forms(s){
  s=US(apos(norm(s))).replace(/\b([1-9]|1[0-2])\b/g,n=>NUM[n]).replace(/\banna\b/g,"ana").replace(/\bcan't\b|\bcannot\b/g,"can not").replace(/\bwon't\b/g,"will not").replace(/n't\b/g," not").replace(/'m\b/g," am").replace(/'re\b/g," are").replace(/'ve\b/g," have").replace(/'ll\b/g," will").replace(/\blet's\b/g,"let us");
  const pp=w=>(VF[w]||[]).some(f=>f.t==="pp"), base=w=>(VF[w]||[]).some(f=>f.t==="base");
  let out=[""]; const W=s.split(" "); W.forEach((w,i)=>{ const m=/^(.+)'(s|d)$/.exec(w); let op=[w];
    if(m){ const n=W.slice(i+1).find(x=>!/^(not|never|already|just|ever|always)$/.test(x))||"";
      if(m[2]==="d")op=[m[1]+(n==="better"||pp(n)&&!base(n)?" had":" would")];
      else if(/^(he|she|it|that|there|what|where|who|how|when|here|this)$/.test(m[1]))op=pp(n)||n==="got"||n==="been"?[m[1]+" is",m[1]+" has"]:[m[1]+" is"]; }
    out=out.flatMap(o=>op.map(p=>(o+" "+p).trim())) }); return out }
function same(given, list){ if(!norm(given)) return false; const g=forms(given); return list.some(a=>forms(a).some(f=>g.includes(f))); }
function near(a,b){ a=norm(a);b=norm(b); if(Math.abs(a.length-b.length)>2) return false; let p=[...Array(b.length+1).keys()]; for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c} return p[b.length]<=2; }
