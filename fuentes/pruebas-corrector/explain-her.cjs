// Public diagnostic cases, not reserved evaluation.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const correct=new Function(['diccionario','lexico','gramatica','tablas','corrector'].map(n=>fs.readFileSync(path.join(__dirname,'../ingles/data',n+'.js'),'utf8')).join('\n')+'\nreturn CORRIGE')();
const errors=[
  [
    "They explained her the situation.",
    "They explained the situation to her."
  ],
  [
    "He explains her the rules.",
    "He explains the rules to her."
  ],
  [
    "She explained her the problem.",
    "She explained the problem to her."
  ],
  [
    "She explained her why she left.",
    "She explained to her why she left."
  ],
  [
    "She explained her how to use it.",
    "She explained to her how to use it."
  ],
  [
    "She explained me the problem.",
    "She explained the problem to me."
  ]
];
const clean=[
  "She explained her decision.",
  "She explained her reasons.",
  "She explained her own decision.",
  "She explained her role.",
  "She explained her work.",
  "He explained to her the rules.",
  "She explained the problem to her.",
  "She explained her new plan.",
  "They explained her behaviour.",
  "She explained her behavior."
];
let detection=0,exact=0,falseAlarms=0;
for(const [a,b] of errors){const r=correct(a);detection+=Number(r.fallos.length>0);exact+=Number(r.corregido===b);}
for(const a of clean){const r=correct(a);falseAlarms+=Number(r.fallos.length>0||r.corregido!==a);}
console.log({detection,exact,falseAlarms,errors:errors.length,clean:clean.length});
assert.equal(detection,errors.length);assert.equal(exact,errors.length);assert.equal(falseAlarms,0);
