// VOCES=carpeta con los voces*.json de main · node fuentes/prueba-voz.mjs SALIDA   (SALIDA la crea construir.py; necesita playwright o playwright-core y Chrome)
// Con INDICE=dist/voces/indice.json comprueba además que las grabaciones de las historias han llegado a la PWA construida. Con PAGINA=ruta usa esa página.
import fs from 'node:fs'; import http from 'node:http'; import { createRequire } from 'node:module';
const pide = createRequire(process.env.MODULOS ? process.env.MODULOS + '/' : import.meta.url); let pw; try { pw = pide('playwright-core') } catch { pw = pide('playwright') }
const D = process.argv[2], V = new Map(), CH = process.env.CHROME || ['/usr/bin/google-chrome'].find(f => !process.env.MODULOS && fs.existsSync(f));
for (const c of [process.env.VOCES, new URL('voces', import.meta.url).pathname]) for (const f of fs.readdirSync(c).filter(f => /^voces.*json$/.test(f))) for (const l of fs.readFileSync(`${c}/${f}`, 'utf8').split('\n').slice(1)) { const i = l.indexOf('|'); if (i > 0) V.set(l.slice(0, i), l.slice(i + 1)) }
// la página no enseña sus funciones: para probarlas se añade una ventana al final del código
const html = fs.readFileSync(process.env.PAGINA || `${D}/ingles.html`, 'utf8').replace(/\}\s*\n\}\)\(\);<\/script>/, 'window.T={STO,vSex,vk,say,hush,VZ,VB,tts:x=>{TTS=x}}\n}\n})();</script>'); if (!html.includes('window.T={STO')) throw new Error('No encuentro el final de app.js');
const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(html) }).listen(0);
const b = await pw.chromium.launch({ ...(CH ? { executablePath: CH } : {}), args: ['--autoplay-policy=no-user-gesture-required'] }), g = await b.newPage();
await g.exposeFunction('pideVoz', K => Object.fromEntries(K.filter(k => V.has(k)).map(k => [k, V.get(k)])));
await g.addInitScript(() => {
  window.nsSave = {}; window.nsVN = 1; window.quita = []; window.rompe = []; window.sist = [];
  window.nsVoz = async K => { const r = await window.pideVoz(K); for (const k of window.quita) delete r[k]; for (const k of window.rompe) if (r[k]) r[k] = btoa('estropeado de verdad'); return r };
  speechSynthesis.speak = u => { window.sist.push(u.text); setTimeout(() => { u.onstart?.(); u.onend?.() }, 5) };
  // corte: a los 300 ms el teléfono deja de sonar y ya no deja volver a empezar
  const play = Audio.prototype.play, ini = AudioBufferSourceNode.prototype.start, sigue = AudioContext.prototype.resume;
  Audio.prototype.play = function () { return window.corte ? Promise.reject(Error('cortado')) : play.call(this) };
  AudioContext.prototype.resume = function () { return window.corte ? Promise.resolve() : sigue.call(this) };
  AudioBufferSourceNode.prototype.start = function (...a) { ini.apply(this, a); if (window.corte) setTimeout(() => this.context.suspend(), 300) };
});
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForTimeout(1500);
const lee = (quita, rompe, o = {}) => g.evaluate(async ([q, m, o]) => {
  const T = window.T, s = T.STO.find(x => x.id === 'hostal'), L = s.s.filter(x => x.en).slice(0, o.n || 4).map(x => ({ text: x.en.replace(/\*/g, ''), v: x.who ? T.vSex(x.who) : 0 })), K = L.map(l => T.vk(l.text, l.v)), aviso = document.querySelector('#toast');
  T.VZ.clear(); T.VB.clear(); window.quita = q.map(i => K[i]); window.rompe = m.map(i => K[i]); window.sist = []; window.corte = o.corte; aviso.hidden = true; aviso.textContent = ''; const pasos = []; let soltado = 0;
  // Un motor de voz de mentira, con la misma forma que el de Claude: empieza `o.tts` líneas y falla
  if (o.tts !== undefined) { window.nsVN = 0; let cb; T.tts({ onLine: f => { cb = f; return () => { soltado++ } }, stop() { }, speak: async () => { for (let i = 0; i < o.tts; i++) { cb({ line: i }); await new Promise(r => setTimeout(r, 20)) } if (o.falla !== 0) throw Error('se ha roto') } }) }
  const p = T.say(L, 1, i => { pasos.push(i); if (o.para === i) setTimeout(T.hush, 100) }, !!o.calla), ok = await p;
  await new Promise(r => setTimeout(r, 400)); T.tts(null); window.nsVN = 1; window.corte = 0;
  return { n: L.length, ok, sistema: window.sist.length, pasos: pasos.join(','), aviso: aviso.hidden ? '' : aviso.textContent, soltado };
}, [quita, rompe, o]);
const R = {
  todo: await lee([], []), falta: await lee([2], []), medio: await lee([], [1]), primera: await lee([], [0]), ultima: await lee([], [3]), calla: await lee([], [3], { calla: true }), dos: await lee([], [1, 2]),
  para: await lee([], [], { para: 1 }), paraRota: await lee([], [1], { para: 2 }),
  ttsBien: await lee([], [], { tts: 4, falla: 0 }), ttsNada: await lee([], [], { tts: 0 }), ttsParte: await lee([], [], { tts: 2 }), corte: await lee([], [], { n: 1, corte: 1 })
};
const falta = await g.evaluate(() => { const T = window.T, O = [], pl = s => s.replace(/\*/g, ''); for (const s of T.STO) { const vp = 1 - T.vSex(s.s.find(x => x.who)?.who || ''), p = (x, v) => x?.en && O.push(T.vk(pl(x.en), v)), bb = x => x && p(x, x.who ? T.vSex(x.who) : 0); s.s.forEach(x => { if (x.k === 'q') x.o.forEach(o => { p(o, vp); bb(o.re) }); else bb(x) }); Object.values(s.f).forEach(bb) } return O });
const claves = process.env.INDICE && JSON.parse(fs.readFileSync(process.env.INDICE, 'utf8')).claves, sin = falta.filter(k => !V.has(k)).length, fuera = claves ? falta.filter(k => !claves[k]).length : 0;
const pierde = x => x.ok === false && x.sistema === 0 && !!x.aviso && x.pasos.endsWith(',-1'), entera = x => x.ok === true && x.sistema === x.n && !x.aviso;
const P = {
  [`las ${falta.length} líneas de las historias tienen grabación`]: falta.length > 0 && !sin,
  ...(claves ? { 'y todas han llegado a la PWA construida': !fuera } : {}),
  'todo grabado: el sistema no habla': R.todo.ok === true && !R.todo.sistema && !R.todo.aviso && R.todo.pasos === '0,1,2,3,-1',
  'falta una: lo lee todo el sistema, sin mezclar': entera(R.falta),
  'la primera no llega a sonar: lo lee todo el sistema': entera(R.primera),
  'una dañada en medio: sigue la misma voz, avisa y no la da por buena': pierde(R.medio) && R.medio.pasos === '0,1,2,3,-1',
  'la última dañada: avisa y no la da por buena': pierde(R.ultima) && R.ultima.pasos === '0,1,2,3,-1',
  'en la lectura automática no hay aviso, pero tampoco se da por buena': R.calla.ok === false && !R.calla.aviso && !R.calla.sistema,
  'dos seguidas dañadas: se para y avisa': pierde(R.dos) && R.dos.pasos === '0,1,2,-1',
  'parar a mitad: se calla, sin aviso ni otra voz': !R.para.sistema && !R.para.aviso && R.para.pasos === '0,1',
  'parar después de una dañada: tampoco avisa': !R.paraRota.sistema && !R.paraRota.aviso && R.paraRota.pasos === '0,1,2',
  'voz de Claude completa: no entra otra': R.ttsBien.ok === true && !R.ttsBien.sistema && R.ttsBien.soltado === 1,
  'voz de Claude que falla sin empezar: lo lee todo el sistema': entera(R.ttsNada) && R.ttsNada.soltado === 1,
  'voz de Claude que falla a medias: se para y avisa, sin otra voz': pierde(R.ttsParte) && R.ttsParte.soltado === 1,
  'la primera se corta cuando ya sonaba: avisa, sin otra voz': pierde(R.corte)
};
let mal = 0; for (const [n, ok] of Object.entries(P)) { console.log(ok ? 'bien ' : 'MAL  ', n); mal += !ok } if (mal) console.log(R, { sin, fuera });
await b.close(); srv.close(); process.exit(mal ? 1 : 0);
