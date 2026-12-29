// ---- Historias con decisiones
const enEs=s=>{const i=s.indexOf(" = ");return i<0?{en:s.trim(),es:""}:{en:s.slice(0,i).trim(),es:s.slice(i+3).trim()}};
const said=s=>{const m=s.match(/^([A-Z][A-Za-z ]{0,20}): (.*)$/);return{who:m?m[1]:"",...enEs(m?m[2]:s)}};
const STO=HIST.split(/^@ /m).slice(1).map(c=>{const L=c.trim().split("\n").map(x=>x.trim()).filter(Boolean),[l,id,t,d]=split(L[0],"|"),o={l,id,t,d,s:[],f:{}};let q=null,nq=0;
  for(const r of L.slice(1)){const k=r[0],x=r.slice(2);
    if(k==="n")o.s.push({k,...enEs(x)});else if(k==="p")o.s.push({k,...said(x)});else if(k==="?"){q={k:"q",q:x,n:nq++,o:[]};o.s.push(q)}
    else if("+~-".includes(k)){const [a,why,re]=x.split(" || ");q.o.push({v:k,...enEs(a),why,re:re?said(re):null})}
    else if(k==="F")o.f[r[1]]=said(r.slice(3))}
  o.nq=nq;return o});
const FIN=[["+","como en casa",'<path d="M12 2.6l2.8 5.8 6.3.8-4.6 4.4 1.2 6.3-5.7-3.1-5.7 3.1 1.2-6.3L2.9 9.200l6.3-.8z" fill="currentColor"/>'],["~","casi, casi",'<circle cx="12" cy="12" r="8.500" fill="none" stroke="currentColor" stroke-width="2.600"/><path d="M12 3.500a8.500 8.500 0 0 1 0 17z" fill="currentColor"/>'],["-","menudo lío",'<path d="M13.500 2L5 13.500h5.500L9.500 22 19 10h-5.800z" fill="currentColor"/>']];
