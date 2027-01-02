const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=path.join(__dirname,'../ingles/data');
const f=new Function(['diccionario.js','lexico.js','gramatica.js','tablas.js','corrector.js'].map(p=>fs.readFileSync(path.join(dir,p),'utf8')).join('\n')+'\nreturn CORRIGE')();
const cases=[
  ...["because I was curious","when I got home","although I was tired","until the phone rang"].map(x=>["I listened a moment or two of the news "+x+".","I listened to a moment or two of the news "+x+"."]),
  ...["the debate","the recordings","a lecture","the discussion","music","her story"].map(x=>["I listened a moment or two of "+x+".","I listened to a moment or two of "+x+"."]),
  ...["I had to listen a moment or two of the teachers would leave.", "I listened a little or two of them would complain."].map(x=>[x,x]),
  ["I listened a moment or two of the news.","I listened to a moment or two of the news."],
  ...["I had to listen a little or two of my friends would be offended.","We listened a moment or one of them would complain."].map(x=>[x,x]),
  ["I listened a little and two of my friends spoke.","I listened a little and two of my friends spoke."],
  ["We listened a moment and one of them laughed.","We listened a moment and one of them laughed."],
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
cases.push(...[["I listened a moment or two of the recording.","I listened to a moment or two of the recording."],["She listened a bit or two of the podcast.","She listened to a bit or two of the podcast."],["I listened a moment or two.","I listened a moment or two."],["I listened a bit and then left.","I listened a bit and then left."]]);
for(const [input,expected] of cases){const result=f(input);assert.equal(result.corregido,expected,input);if(input===expected)assert.equal(result.fallos.length,0,input);else assert.ok(result.fallos.length,input);}
