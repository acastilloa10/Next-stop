// VOCES=carpeta con los voces*.json de main · node fuentes/prueba-voz.mjs SALIDA   (SALIDA la crea construir.py; necesita playwright-core y Chrome)
import fs from 'node:fs'; import http from 'node:http'; import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.MODULOS ? process.env.MODULOS + '/' : import.meta.url)('playwright-core');
const D = process.argv[2], V = new Map(); let dec = '';
for (const c of [process.env.VOCES, new URL('voces', import.meta.url).pathname]) for (const f of fs.readdirSync(c).filter(f => /^voces.*json$/.test(f))) for (const l of fs.readFileSync(`${c}/${f}`, 'utf8').split('\n').slice(1)) { const i = l.indexOf('|'); if (i > 0) V.set(l.slice(0, i), l.slice(i + 1)) }
// la página no enseña sus funciones: para probarlas se añade una ventana al final del código
const html = fs.readFileSync(`${D}/ingles.html`, 'utf8').replace(/\}\s*\n\}\)\(\);<\/script>/, 'window.T={STO,vSex,vk,say,VZ,VB}\n}\n})();</script>'); if (!html.includes('window.T={STO')) throw new Error('No encuentro el final de app.js');
const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(html) }).listen(0);
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--autoplay-policy=no-user-gesture-required'] }), g = await b.newPage();
await g.exposeFunction('pideVoz', K => Object.fromEntries(K.filter(k => V.has(k)).map(k => [k, V.get(k)])));
await g.addInitScript(() => {
  window.nsSave = {}; window.nsVN = 1; window.quita = []; window.rompe = []; window.sist = [];
  window.nsVoz = async K => { const r = await window.pideVoz(K); for (const k of window.quita) delete r[k]; for (const k of window.rompe) if (r[k]) r[k] = btoa('estropeado de verdad'); return r };
  speechSynthesis.speak = u => { window.sist.push(u.text); setTimeout(() => { u.onstart?.(); u.onend?.() }, 5) };
});
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForTimeout(1500);
const lee = (quita, rompe) => g.evaluate(async ([q, m]) => {
  const T = window.T, s = T.STO.find(x => x.id === 'hostal'), L = s.s.filter(x => x.en).slice(0, 4).map(x => ({ text: x.en.replace(/\*/g, ''), v: x.who ? T.vSex(x.who) : 0 })), K = L.map(l => T.vk(l.text, l.v));
  T.VZ.clear(); T.VB.clear(); window.quita = q.map(i => K[i]); window.rompe = m.map(i => K[i]); window.sist = []; const pasos = []; const ok = await T.say(L, 1, i => pasos.push(i), true); return { n: L.length, ok, sistema: window.sist.length, pasos: pasos.join(',') }
}, [quita, rompe]);
const A = await lee([], []), B = await lee([2], []), C = await lee([], [1]), E = await lee([], [0]);
const falta = await g.evaluate(() => { const T = window.T, O = [], pl = s => s.replace(/\*/g, ''); for (const s of T.STO) { const vp = 1 - T.vSex(s.s.find(x => x.who)?.who || ''), p = (x, v) => x?.en && O.push(T.vk(pl(x.en), v)), bb = x => x && p(x, x.who ? T.vSex(x.who) : 0); s.s.forEach(x => { if (x.k === 'q') x.o.forEach(o => { p(o, vp); bb(o.re) }); else bb(x) }); Object.values(s.f).forEach(bb) } return O });
const sin = falta.filter(k => !V.has(k)).length;
const P = { [`las ${falta.length} líneas de las historias tienen grabación`]: !sin, 'todo grabado: el sistema no habla': A.ok && A.sistema === 0 && A.pasos === [...Array(A.n).keys(), -1].join(','), 'falta una: lo lee todo el sistema, sin mezclar': B.sistema === B.n, 'una dañada en medio: sigue la voz grabada': C.ok && C.sistema === 0, 'la primera no suena: lo lee todo el sistema': E.sistema === E.n };
let mal = 0; for (const [n, ok] of Object.entries(P)) { console.log(ok ? 'bien ' : 'MAL  ', n); mal += !ok } if (mal) console.log({ A, B, C, E, sin });
await b.close(); srv.close(); process.exit(mal ? 1 : 0);
