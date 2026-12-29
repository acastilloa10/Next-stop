const idea1=u=>u.d.map((x,i)=>`<p class="${i?"":"big1"}">${Tx(x)}</p>`).join(""), fig1=u=>u.v?`<div class="vz">${u.v()}</div>`:"";
const steps1=(u,all)=>`<div class="bld" data-n="${all?1:0}"><p class="bes">${Tx(u.p[0])}</p><ol>${u.p.slice(1).map(([t,w])=>`<li ${all?"":"hidden"}><p>${M(t)}</p><span>${Tx(w)}</span></li>`).join("")}</ol></div>`;
const why1=u=>u.y.map(([t,x])=>`<div class="yq"><h3 aria-level="2">${Tx(t)}</h3><p>${Tx(x)}</p></div>`).join(""), bad1=u=>u.x.map(([a,b,w])=>`<div class="err"><p class="bad0">${Tx(a)}</p><p class="good0">${Tx(b)}</p><i>${Tx(w)}</i></div>`).join("");
