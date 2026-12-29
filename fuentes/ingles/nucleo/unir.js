function merge(a,b){ up(b);
  const o={...blank(),...a}, ea=a.ep||0, eb=b.ep||0; o.xp=Math.max(a.xp||0,b.xp||0);
  if(eb>ea){o.ep=eb;o.g=b.g||{};o.mig=b.mig} else if(eb===ea){o.g={...a.g};o.mig=a.mig||b.mig;for(const i in b.g||{}){const p=o.g[i]||{st:0,s:0},q=b.g[i];o.g[i]={st:Math.max(p.st,q.st),s:Math.max(p.s,q.s)}}}
  if(eb>ea||(eb===ea&&(b.lt||0)>(a.lt||0))){o.lvl=b.lvl;o.lt=b.lt;o.place=b.place} if((b.gt||0)>(a.gt||0)){o.goal=b.goal;o.gt=b.gt}
  for(const k of["u","srs"])for(const i in b[k]||{})if(!o[k][i]||(b[k][i].t||0)>(o[k][i].t||0))o[k][i]=b[k][i];
  {const L=new Map();[...(a.log||[]),...(b.log||[])].forEach(x=>L.set(x.t+x.k,x));o.log=[...L.values()].sort((x,y)=>x.t-y.t).slice(-900)} o.pick=Math.max(a.pick||0,b.pick||0);
  for(const i in b.hist||{}){const p=a.hist?.[i],q=b.hist[i];(o.hist={...o.hist})[i]={f:[...new Set([...(p?.f||[]),...q.f])],b:Math.max(p?.b||0,q.b)}}
  for(const i in b.hsv||{})if((b.hsv[i].t||0)>(a.hsv?.[i]?.t||0)&&!(a.hist?.[i]&&!a.hsv?.[i]))(o.hsv={...o.hsv})[i]=b.hsv[i];
  if(b.vb)o.vb=1; if(b.voz){const k={...o.voz?.k};for(const i in b.voz.k||{}){const p=k[i]||[0,0],q=b.voz.k[i];k[i]=[Math.max(p[0],q[0]),Math.max(p[1],q[1])]}o.voz={...b.voz,...o.voz,k}}
  for(const k of["days","read","exam"])for(const i in b[k]||{})o[k][i]=Math.max(o[k][i]||0,b[k][i]);
  for(const k of["esc","red","pag","lee"])if(b[k]){o[k]={...b[k],...a[k]};for(const i in b[k])if((b[k][i]?.t||0)>(a[k]?.[i]?.t||0))o[k][i]=b[k][i]}
  for(const k in b)if(a[k]===undefined)o[k]=b[k];
 o.attempts27=[...new Map([...(b.attempts27||[]),...(a.attempts27||[])].map(r=>[r.t,r])).values()].sort((x,y)=>y.t-x.t).slice(0,80);
 return o;
}
