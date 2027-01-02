const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=path.join(__dirname,'../ingles/data');
const run=new Function(['lexico.js','gramatica.js','corrector.js'].map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n')+'\nreturn CORRIGE')();
const errors=[["I listened the entire evening news.","I listened to the entire evening news."],["We listened the whole morning show.","We listened to the whole morning show."],["She listened the entire afternoon broadcast.","She listened to the entire afternoon broadcast."],["I listened the music.","I listened to the music."],["We listened the radio.","We listened to the radio."],["She listened a song.","She listened to a song."],["We listened the news.","We listened to the news."],["I listened the entire song.","I listened to the entire song."]];
const clean=["I listened the whole time.","She listened the entire evening.","We listened the whole day.","They listened the entire night.","I listened the whole time without speaking.","We listened the entire morning and then left.","I listened to the radio.","I listened to the whole song."];
for(const [x,y] of errors){const a=run(x);assert.ok(a.fallos.length,x);assert.equal(a.corregido,y,x);}
for(const x of clean){const a=run(x);assert.equal(a.fallos.length,0,x);assert.equal(a.corregido,x,x);}
