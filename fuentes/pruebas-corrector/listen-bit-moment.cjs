const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=path.join(__dirname,'../ingles/data');
const f=new Function(['lexico.js','corrector.js','gramatica.js'].map(p=>fs.readFileSync(path.join(dir,p),'utf8')).join('\n')+'\nreturn CORRIGE')();
const cases=[
  [
    "I listened a bit.",
    "I listened a bit."
  ],
  [
    "She listened a moment.",
    "She listened a moment."
  ],
  [
    "We listened a bit longer.",
    "We listened a bit longer."
  ],
  [
    "They listened a moment before leaving.",
    "They listened a moment before leaving."
  ],
  [
    "I listened a bit more.",
    "I listened a bit more."
  ],
  [
    "Listen a bit and then answer.",
    "Listen a bit and then answer."
  ],
  [
    "I listened a bit of music.",
    "I listened to a bit of music."
  ],
  [
    "She listened a bit more music.",
    "She listened to a bit more music."
  ],
  [
    "I listened a moment of silence.",
    "I listened to a moment of silence."
  ],
  [
    "I listened a little song.",
    "I listened to a little song."
  ],
  [
    "I listened to a bit of music.",
    "I listened to a bit of music."
  ]
];
for(const [input,expected] of cases){const result=f(input);assert.equal(result.corregido,expected,input);if(input===expected)assert.equal(result.fallos.length,0,input);else assert.ok(result.fallos.length,input);}
