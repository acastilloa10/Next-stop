// Public diagnostic cases, not reserved evaluation.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const data = path.join(__dirname, '../ingles/data');
const read = n => fs.readFileSync(path.join(data,n),'utf8');
const correct = new Function(['diccionario','lexico','gramatica','tablas','corrector'].map(n=>read(n+'.js')).join('\n')+'\nreturn CORRIGE')();
const errors = [
  ...["politics","climate change","a new plan","the same problem","the right to vote","the usual subjects","the expected results","travel","education","how to get there","what to do next","whether to go"].map(x=>["We discussed about "+x+".","We discussed "+x+"."]),
  ["We discussed about her.","We discussed her."],
  ["They discuss about her.","They discuss her."],
  ["I am discussing about her.","I am discussing her."],
  [
    "I discussed about the problem.",
    "I discussed the problem."
  ],
  [
    "We discuss about our plans.",
    "We discuss our plans."
  ],
  [
    "She discusses about the issue.",
    "She discusses the issue."
  ],
  [
    "They are discussing about this proposal.",
    "They are discussing this proposal."
  ],
  [
    "We will discuss about it tomorrow.",
    "We will discuss it tomorrow."
  ]
];
const clean = [
  "We discussed about twenty-five ideas.",
  "We discussed about a third of the book.",
  "We discussed her.",
  "We talked about her.",
  "We discussed the problem.",
  "We talked about the problem.",
  "We discussed about ten proposals.",
  "They discussed about a dozen options.",
  "We discussed about a hundred cases.",
  "We discussed the proposal with them.",
  "We are about to discuss the issue.",
  "We discussed what to do about the problem.",
  "We discussed about half of the cases.",
  "We discussed about some twenty proposals.",
  "We discussed about the same number of proposals."
];
let detection=0, exact=0, falseAlarms=0;
for(const [input,expected] of errors){const r=correct(input); detection+=Number(r.fallos.length>0); exact+=Number(r.corregido===expected);}
for(const input of clean){const r=correct(input); falseAlarms+=Number(r.fallos.length>0); assert.equal(r.corregido,input);}
console.log({detection,exact,falseAlarms,errors:errors.length,clean:clean.length});
assert.equal(detection,errors.length);assert.equal(exact,errors.length);assert.equal(falseAlarms,0);
