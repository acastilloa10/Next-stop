// Public regression: run with node this file.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=path.join(__dirname,'../ingles/data');
const f=new Function(['lexico.js','corrector.js','gramatica.js'].map(p=>fs.readFileSync(path.join(dir,p),'utf8')).join('\n')+'\nreturn CORRIGE')();
const cases=[
  [
    "I listened a little.",
    "I listened a little."
  ],
  [
    "I listened a while.",
    "I listened a while."
  ],
  [
    "I listened a little longer.",
    "I listened a little longer."
  ],
  [
    "I listened a while before leaving.",
    "I listened a while before leaving."
  ],
  [
    "She listened a little more.",
    "She listened a little more."
  ],
  [
    "I listened a while and then left.",
    "I listened a while and then left."
  ],
  [
    "I listened the entire evening.",
    "I listened the entire evening."
  ],
  [
    "I listened to music.",
    "I listened to music."
  ],
  [
    "I listened a little music.",
    "I listened to a little music."
  ],
  [
    "I listened a little song.",
    "I listened to a little song."
  ],
  [
    "I listened a little more music.",
    "I listened to a little more music."
  ],
  [
    "I listened the radio.",
    "I listened to the radio."
  ],
  [
    "I listened the entire evening news.",
    "I listened to the entire evening news."
  ]
];
for(const [input,expected] of cases){const result=f(input);assert.equal(result.corregido,expected,input);if(input===expected)assert.equal(result.fallos.length,0,input);else assert.ok(result.fallos.length,input);}
