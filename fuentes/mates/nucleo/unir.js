function merge(a,b){ const o={...blank(),...a}, ea=a.ep||0, eb=b.ep||0; o.xp=Math.max(a.xp||0,b.xp||0);
  if(eb>ea){o.ep=eb;o.g=b.g||{}}else if(eb===ea){o.g={...a.g};for(const i in b.g||{}){const p=o.g[i]||{st:0,s:0},q=b.g[i];o.g[i]={st:Math.max(p.st,q.st),s:Math.max(p.s,q.s)}}}
  if(eb>ea||(eb===ea&&(b.lt||0)>(a.lt||0))){o.lvl=b.lvl;o.lt=b.lt;o.place=b.place} if((b.gt||0)>(a.gt||0)){o.goal=b.goal;o.gt=b.gt}
  for(const k of["sec","srs"])for(const i in b[k]||{})if(!o[k][i]||(b[k][i].t||0)>(o[k][i].t||0))o[k][i]=b[k][i];
  {const L=new Map();[...(a.log||[]),...(b.log||[])].forEach(x=>L.set(x.t+x.k,x));o.log=[...L.values()].sort((x,y)=>x.t-y.t).slice(-900)} o.pick=Math.max(a.pick||0,b.pick||0);
  o.vf={...b.vf,...a.vf};
  for(const k of["days","exam","rec"])for(const i in b[k]||{})o[k][i]=Math.max(o[k][i]||0,b[k][i]); return o }
