const shuf = a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const hash = s=>{let x=7;for(const c of s)x=(x*31+c.charCodeAt(0))>>>0;return x};
const fixed = (a,k)=>a.map((v,i)=>[hash(k+v+i),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const dayStr = (d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const dayNo = ()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
