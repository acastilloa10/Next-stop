const stems=t=>new Set((t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").match(/[a-zñ]{4,}/g)||[]).map(w=>w.slice(0,5)).filter(w=>!/^(decir|como|para|donde|cuand|algo|esta|este|cosa|quier|antes|entre)/.test(w)));
// Áreas que se pisan (una sucesión también es un límite, un área sale de una integral…): nunca salen juntas como opciones
const PISA={ana:"ana log fun edo geo lin est",log:"log ana est",fun:"fun geo ana alg",geo:"geo lin fun ana",lin:"lin alg geo ana",alg:"alg lin fun cal",est:"est fra ana log",fra:"fra est",cal:"alg",edo:"edo ana"};
const PAR=[["0-2","0-3"],["0-4","0-5"],["0-6","0-7","0-8"],["0-9","0-10"],["2-1","2-2","2-3"],["2-4","2-6","2-7"]];
const rival=(u,x)=>u.id!=="0-12"&&x.id!=="0-12"&&!PISA[u.fam]?.split(" ").includes(x.fam)&&!(x.l==="L0"&&u.l!=="L0")&&!PAR.some(p=>p.includes(u.id)&&p.includes(x.id));
const akin=(a,b)=>{const B=stems(b);return[...stems(a)].some(w=>B.has(w))};
