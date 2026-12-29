const SG={"+":"Afirmativa","−":"Negativa","?":"Pregunta"};
const forms1=u=>`<dl class="fm${u.f.some(x=>!x[2])?" sm":""}">${u.f.map(([s,f,en,es])=>`<div><dt>${esc(SG[s]||s)}</dt><dd>${gl(md(f))}</dd>${en?`<dd class="fe"><b lang="en">${esc(en)}</b>${es?` <i>${esc(es)}</i>`:""}</dd>`:""}</div>`).join("")}</dl>`;
const uses1=u=>`<ul class="us">${u.use.map(([t,en,es])=>`<li><p>${gl(md(t))}</p>${exm(en,es)}</li>`).join("")}</ul>`;
const exm=(en,es)=>`<div class="exm">${/…|\/|·/.test(en)?"":spk(en)}<span><b lang="en">${esc(en)}</b><i>${esc(es)}</i></span></div>`;
// La frase que se monta pieza a pieza
const steps1=(u,all)=>`<div class="bld" data-n="${all?u.steps.length:0}"><p class="bes">${esc(u.p[0])}</p><ol>${u.steps.map(([en,x],i)=>{const pv=i?u.steps[i-1][0]:"",nw=en.startsWith(pv)?en.slice(pv.length):en;return `<li ${all?"":"hidden"}><p lang="en">${en.startsWith(pv)?esc(pv):""}${/^ /.test(nw)?" ":""}<mark>${esc(nw.trim())}</mark></p><span>${gl(md(x))}</span></li>`}).join("")}</ol><div class="bok" ${all?"":"hidden"}>${spk(u.p[1])}<b lang="en">${esc(u.p[1])}</b></div></div>`;
const why1=u=>u.y.map(([t,x])=>`<div class="yq"><h3 aria-level="2">${esc(t)}</h3><p>${gl(md(x))}</p></div>`).join("");
const capW=w=>w.replace(/^(spanish|english|french|italian|german|american|british|irish|portuguese|chinese|london|madrid|spain|england|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|june|july|august|september|october|november|december)\b/,x=>x[0].toUpperCase()+x.slice(1));
const words1=u=>`<ul class="wds">${u.words.map(w=>`<li>${spk(w)}<span><b lang="en">${esc(capW(w))}</b><i>${esc(DICT[w])}</i></span></li>`).join("")}</ul>`;
const idea1=u=>u.d.map((x,i)=>`<p class="${i?"":"big1"}">${gl(md(x))}</p>`).join("");
const solved=(x,k)=>`<div class="slv"><small>Ejemplo resuelto</small><p lang="en" class="sen">${esc(x.en).replace(/\[\s*(.*?)\]/g,'<mark>$1</mark>')}</p><i>${esc(x.es)}</i><p class="sx">${md(x.x)}</p></div>`;
const vs1=u=>u.not?`<div class="vs"><div><small>${esc(u.title)}</small><b lang="en">${esc(u.not.self[0])}</b><i>${esc(u.not.self[1])}</i></div><div><small>${esc(u.not[0])}</small><b lang="en">${esc(u.not[1])}</b><i>${esc(u.not[2])}</i></div></div><p>${md(u.not[3])}</p>`:"";
UNITS.forEach(u=>{if(u.not)u.not.self=u.f[0][0]==="+"?[u.f[0][2],u.f[0][3]]:[u.use[0][1],u.use[0][2]]});
const bad1=u=>u.bad.map(([x,y,n])=>`<div class="err"><s>${esc(x)}</s><b>${esc(y)}</b><i>${md(n)}</i></div>`).join("");
const eq1=u=>`<div class="eqs"><span>En español es</span><b>${esc(u.eq)}</b></div>`;
const kw1=u=>u.k.split(" · ").map(g=>{const [t,w]=g.includes(": ")?g.split(": "):["",g];return `${t?`<p class="kn" style="margin:12px 0 6px!important">${esc(t[0].toUpperCase()+t.slice(1))}</p>`:""}<div class="kw">${w.split(", ").map(x=>`<span lang="en">${esc(x)}</span>`).join("")}</div>`}).join("");
const tip=t=>t?`<div class="tip"><b>Truco</b><p>${md(t)}</p></div>`:"";
