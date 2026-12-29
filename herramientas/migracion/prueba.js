// Prueba del puente en Chromium (tamaño de iPhone): node prueba.js NextStop.js CARPETA_CONSTRUIDA [CARPETA_CAPTURAS]
// No sustituye a la prueba en un iPhone real: Chromium no es Safari.
const fs = require("fs"), http = require("http"), path = require("path"), assert = require("assert"), { chromium } = require("playwright");
const [, , JS, DIST, FOTOS] = process.argv, SUB = "/Next-stop/", js = fs.readFileSync(JS, "utf8");
const TIPO = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
let corta = 0, pedidos = [];
const srv = http.createServer((q, r) => {
  const p = decodeURIComponent(q.url.split("?")[0]); pedidos.push(p);
  if (!p.startsWith(SUB)) { r.writeHead(404); return r.end() }
  const f = path.join(DIST, p.slice(SUB.length) || "index.html");
  if (!f.startsWith(path.resolve(DIST)) && !path.resolve(f).startsWith(path.resolve(DIST)) || !fs.existsSync(f) || corta && f.endsWith(".bin") && pedidos.filter(x => x.endsWith(".bin")).length > corta) { r.writeHead(404); return r.end() }
  r.writeHead(200, { "content-type": TIPO[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
});
const hoy = Date.now(), DIA = 864e5, dia = n => new Date(hoy - n * DIA).toLocaleDateString("sv"), nDia = Math.floor(hoy / DIA);
const EN = { v5: true, pick: hoy, ep: 0, mig: true, xp: 420, snd: true, lvl: "A1", lt: hoy - 9 * DIA, place: null, goal: 20, gt: 5, t: {}, fuera: {}, pag: {}, read: {},
  g: { "a1-1": { st: 3, s: 3 }, "a1-2": { st: 3, s: 2 } }, u: { "a1-1": { r: { "a1-1:A0": 1, "a1-1:A1": 0 }, t: hoy - DIA } }, srs: { "u:a1-1": { b: 2, d: nDia + 3, t: hoy - DIA } },
  log: [{ t: hoy - 2 * DIA, k: "a1-1:A1", ok: 0, a: "are" }, { t: hoy - DIA, k: "a1-1:A0", ok: 1 }], days: { [dia(1)]: 12, [dia(2)]: 7 }, exam: { "L:a1-1": 80 }, campoFuturo: { x: 1 } };
const MA = { pick: hoy, ep: 0, xp: 150, snd: true, lvl: "L0", lt: hoy - 9 * DIA, place: null, goal: 20, gt: 5, g: {}, sec: {}, srs: {}, log: [], days: { [dia(1)]: 9 }, exam: {}, rec: {}, vok: { "l0-1": 2 }, best: 4 };
// Un caso que no se puede ejecutar se cuenta como omitido, nunca como correcto
class Omite extends Error {} const VOCES = process.env.VOCES, HAYVOZ = Object.keys(JSON.parse(fs.readFileSync(path.join(DIST, "voces/indice.json"), "utf8")).claves).length, omite = (si, m) => { if (si) throw new Omite(m) };
const casos = []; const caso = async (n, f) => { const t = Date.now(); try { const d = await f(); casos.push([1, n]); console.log("ok   ", n, d === undefined ? "" : "· " + d, `(${Date.now() - t} ms)`) } catch (e) { if (e instanceof Omite) { casos.push([2, n]); return console.log("OMITIDA", n, "·", e.message) } casos.push([0, n]); console.log("FALLA", n, "·", String(e.message).slice(0, 700)) } };

(async () => {
  await new Promise(r => srv.listen(0, r)); const URL0 = `http://localhost:${srv.address().port}${SUB}`;
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] }), OP = { viewport: { width: 390, height: 844 }, reducedMotion: "reduce", locale: "es-ES", timezoneId: "Europe/Madrid" };
  const c = await b.newContext(OP), p = await c.newPage(), err = []; p.on("pageerror", e => err.push(e.message));
  const lista = async sel => p.waitForSelector(sel, { timeout: 20000 });
  const portada = async () => { await p.goto(URL0); await lista(".sj") }, entra = async id => { await p.click(`.sj[data-id=${id}]`); await lista("#app h1, #app .sb, #app button") };
  const guardado = k => p.evaluate(async k => { await nsPuente.espera(); return JSON.parse(await nsPuente.lee("partida", k) || "null") }, k);

  await caso("Abre la portada en la subruta de GitHub Pages", portada);
  await caso("El service worker guarda la app base", () => p.evaluate(async () => { await navigator.serviceWorker.ready; const k = (await caches.keys()).find(x => x.startsWith("ns-base-")); return (await (await caches.open(k)).keys()).length + " archivos" }));
  await caso("Sin partida, inglés y matemáticas arrancan", async () => { for (const id of ["en", "ma"]) { await portada(); await entra(id) } });

  await caso("Trae las dos partidas de Scriptable y las guarda enteras", async () => {
    await portada();
    assert.deepStrictEqual(await p.evaluate(async t => [await nsPuente.trae(t[0]), await nsPuente.trae(t[1])], [JSON.stringify(EN), JSON.stringify(MA)]), ["en", "ma"]);
    const e = await guardado("en"), m = await guardado("ma"); for (const k in EN) assert.deepStrictEqual(e[k], EN[k], k); for (const k in MA) assert.deepStrictEqual(m[k], MA[k], k);
  });
  await caso("Al abrir las páginas no se pierde ningún dato traído", async () => {
    for (const [id, O] of [["en", EN], ["ma", MA]]) {
      await portada(); await entra(id); await p.waitForTimeout(1500); const s = await guardado(id);
      assert.equal(s.xp, O.xp); assert.equal(s.lvl, O.lvl); assert.deepStrictEqual(s.days, O.days); assert.deepStrictEqual(s.log, O.log); assert.deepStrictEqual(s.exam, O.exam); for (const k in O.g) assert(s.g[k].st >= O.g[k].st && s.g[k].s >= O.g[k].s, k); if (id === "en") assert.deepStrictEqual(s.campoFuturo, O.campoFuturo);
    }
  });
  await caso("Traer dos veces lo mismo no cambia nada", async () => { await portada(); const a = await guardado("en"); await p.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); const z = await guardado("en"); for (const k of ["xp", "g", "days", "log", "exam", "srs", "u"]) assert.deepStrictEqual(z[k], a[k], k) });
  await caso("Unir dos partidas suma lo de ambas y no baja nada", async () => {
    const O = { ...EN, xp: 100, g: { "a1-2": { st: 1, s: 0 }, "a1-3": { st: 3, s: 1 } }, days: { [dia(1)]: 3, [dia(3)]: 5 }, log: [{ t: hoy - 3 * DIA, k: "a1-1:A2", ok: 1 }] };
    await p.evaluate(t => nsPuente.trae(t), JSON.stringify(O)); const z = await guardado("en");
    assert.equal(z.xp, 420); assert.deepStrictEqual(z.g["a1-2"], { st: 3, s: 2 }); assert.equal(z.g["a1-3"].st, 3); assert.equal(z.days[dia(1)], 12); assert.equal(z.days[dia(3)], 5); assert.equal(z.log.length, 3);
    const m = { ...MA, xp: 10, days: { [dia(4)]: 2 }, vok: { "l0-1": 1, "l0-2": 5 }, best: 7, av: { on: 1, h: 9, m: 0, t: 1 } }; await p.evaluate(t => nsPuente.trae(t), JSON.stringify(m)); const y = await guardado("ma"); assert.equal(y.xp, 150); assert.equal(y.days[dia(1)], 9); assert.equal(y.days[dia(4)], 2); assert.deepStrictEqual(y.vok, { "l0-1": 2, "l0-2": 5 }); assert.equal(y.best, 7); assert.equal(y.av.h, 9);
  });
  await caso("Acepta el código NS1 de «Pasar mi partida»", () => p.evaluate(t => { let s = ""; for (const x of new TextEncoder().encode(t)) s += String.fromCharCode(x); return nsPuente.trae("NS1." + btoa(s)) }, JSON.stringify(EN)));
  await caso("Rechaza archivos dañados o ajenos sin tocar la partida", async () => {
    const a = JSON.stringify(await guardado("en")), t = JSON.stringify(EN);
    for (const x of [t.slice(0, -20), "", "null", "[]", '{"a":1}', "NS1.@@@"]) assert.equal(await p.evaluate(x => nsPuente.trae(x).then(() => "aceptado", () => "no"), x), "no", x.slice(0, 20));
    assert.equal(JSON.stringify(await guardado("en")), a);
  });
  await caso("Rechaza tipos y estructuras erróneas, con y sin partida previa, sin tocar partida ni copia", async () => {
    const malas = [{ u: true, srs: true, xp: "mal" }, { sec: "mal" }], pon = (O, L) => L.forEach(([k, v]) => malas.push({ ...O, [k]: v }));
    pon(EN, [["u", []], ["u", { "a1-1": { r: { x: "1" } } }], ["srs", { a: { b: "2", d: 1 } }], ["srs", { a: {} }], ["xp", "9"], ["xp", {}], ["ep", "1"], ["lt", []], ["g", { "a1-1": 3 }], ["g", { "a1-1": { st: "3", s: 1 } }], ["g", []], ["log", {}], ["log", [null]], ["log", [{ t: 1 }]], ["days", { "2026-01-01": "7" }], ["exam", 5], ["hist", { a: { f: 1 } }], ["voz", { k: { a: 3 } }], ["voz", { k: 3 }], ["attempts27", {}], ["lvl", "Z9"], ["lvl", 3], ["pag", { a: 1 }], ["best", "9"], ["av", 1]]);
    pon(MA, [["sec", []], ["sec", { a: 1 }], ["srs", 1], ["rec", { a: "x" }], ["vok", [1]], ["vok", { a: "2" }], ["log", "x"], ["g", 7], ["days", []], ["lvl", "A1"]]);
    const todo = g => g.evaluate(async () => { await nsPuente.espera(); const d = await new Promise(r => { const q = indexedDB.open("nextstop"); q.onsuccess = () => r(q.result) }), T = d.transaction(["partida", "copia"]), o = {}; for (const s of ["partida", "copia"]) for (const m of ["getAllKeys", "getAll"]) o[s + m] = await new Promise(r => { const q = T.objectStore(s)[m](); q.onsuccess = () => r(q.result) }); return JSON.stringify([o, nsSave.en, nsSave.ma, localStorage.getItem("nextstop"), localStorage.getItem("nsmates")]) });
    const n = await b.newContext(OP), v = await n.newPage(); await v.goto(URL0); await v.waitForSelector(".sj"); await portada();
    for (const [g, cual] of [[p, "con partida"], [v, "sin partida"]]) { const a = await todo(g); assert.equal(a.includes("xp"), g === p);
      for (const x of malas) { const r = await g.evaluate(x => nsPuente.trae(x).then(() => "aceptado", e => e.message), JSON.stringify(x)); assert(/no es válido|no existe|No es una partida/.test(r), `${cual}: ${r}: ${JSON.stringify(x).slice(-90)}`) } assert.equal(await todo(g), a, cual) }
    await n.close(); return `${malas.length} partidas erróneas, dos veces`;
  });
  await caso("Conserva los campos futuros y acepta datos vacíos (null)", async () => { const n = await b.newContext(OP), v = await n.newPage(); await v.goto(URL0); await v.waitForSelector(".sj");
    for (const [O, k] of [[EN, "en"], [MA, "ma"]]) for (const vez of [1, 2]) { await v.evaluate(x => nsPuente.trae(x), JSON.stringify({ ...O, futuro: { lista: [1, "a"], n: null }, place: null, best: null })); const z = await v.evaluate(k => JSON.parse(nsSave[k]), k); assert.deepStrictEqual(z.futuro, { lista: [1, "a"], n: null }, k + vez); assert.equal(z.xp, O.xp) } await n.close() });
  await caso("Queda copia de la partida anterior a cada traída", async () => assert((await p.evaluate(async () => { const d = await new Promise(r => { const q = indexedDB.open("nextstop"); q.onsuccess = () => r(q.result) }); return new Promise(r => { const q = d.transaction("copia").objectStore("copia").getAllKeys(); q.onsuccess = () => r(q.result) }) })).some(x => x.startsWith("en|antes de traer"))));

  await caso("Si se corta la descarga de voces, no se dan por puestas y luego sigue donde iba", async () => { omite(!HAYVOZ, "construida sin voces");
    await portada(); pedidos = []; corta = 4; assert.equal(await p.evaluate(() => nsPuente.baja().then(() => "bien", () => "cortada")), "cortada"); assert.equal(await p.evaluate(() => nsPuente.voces()), 0);
    corta = 0; pedidos = []; const n = await p.evaluate(() => nsPuente.baja()); assert.equal(n, HAYVOZ); return `${n} frases; en el segundo intento pidió ${pedidos.filter(x => x.endsWith(".bin")).length} de 15 archivos`;
  });
  await c.setOffline(true); srv.close(); srv.closeAllConnections();
  await caso("Con el servidor apagado y sin red abre todo y conserva la partida", async () => { for (const id of ["en", "ma"]) { await portada(); await entra(id); assert.equal((await guardado(id)).lvl, id === "en" ? "A1" : "L0") } });
  await caso("Las grabaciones salen idénticas a las de Scriptable", async () => {
    const dir = VOCES; omite(!dir, "falta la variable VOCES"); omite(!HAYVOZ, "construida sin voces"); await portada(); let n = 0;
    for (const f of fs.readdirSync(dir).filter(x => /^voces.*json$/.test(x))) { const L = fs.readFileSync(path.join(dir, f), "utf8").split("\n").slice(1).filter(x => x && !x.startsWith("dec|")), M = L.filter((_, i) => i % 7 === 0).map(x => x.split("|"));
      for (let i = 0; i < M.length; i += 80) { const T = M.slice(i, i + 80), o = await p.evaluate(K => nsVoz(K), T.map(x => x[0])); for (const [k, v] of T) { assert.equal(o[k], v, k); n++ } } } return n + " comparadas";
  });
  await caso("Sin red, un altavoz del curso reproduce la grabación", async () => { omite(!HAYVOZ, "construida sin voces");
    await portada(); await entra("en");
    await p.evaluate(() => { window.__s = []; const A = AudioContext.prototype, o = A.createBuffer; A.createBuffer = function (c, n, r) { if (r === 48000 && n > 9600) window.__s.push(n / r); return o.call(this, c, n, r) }; window.__t = 0; if (window.speechSynthesis) speechSynthesis.speak = () => { window.__t++ } });
    await p.evaluate(() => location.hash = "#u-a1-1"); await p.waitForTimeout(800); await p.locator("[data-say]:visible").first().click(); await p.waitForFunction(() => window.__s.length > 0, null, { timeout: 8000 });
    const r = await p.evaluate(() => [window.__s, window.__t]); assert.equal(r[1], 0, "ha usado la voz del sistema"); return r[0].map(x => x.toFixed(2) + " s").join(", ");
  });
  await caso("Un cambio en la partida de matemáticas sigue ahí al recargar", async () => {
    await portada(); await entra("ma"); const a = await guardado("ma"); await p.evaluate(() => { const x = JSON.parse(nsSave.ma); x.xp += 5; nsSave.ma = JSON.stringify(x) }); await p.evaluate(() => nsPuente.espera()); await p.reload(); await lista(".sj"); assert.equal((await guardado("ma")).xp, a.xp + 5); return "escrito con nsSave, sin tocar la pantalla";
  });
  await caso("Espacio usado", () => p.evaluate(async () => { const e = await navigator.storage.estimate(); return (e.usage / 1e6).toFixed(1) + " MB" }));

  // ---- Mismo aspecto: la página de Scriptable y la del puente, con la misma partida, el mismo reloj y el mismo azar
  await caso("Las pantallas son iguales que en la versión 29 de Scriptable", async () => {
    const corte = (n, q) => { const i = js.indexOf(`const ${n} = [`); return [...js.slice(i, js.indexOf("].join", i)).matchAll(/"([A-Za-z0-9+/=]*)"/g)].map(x => x[1]).join("") }, i = js.indexOf("const SHELL = `") + 15, lit = o => JSON.stringify(JSON.stringify(o)).split("<").join("\\u003c");
    let sh = eval("`" + js.slice(i, js.indexOf("</script></body></html>`;".replace("</", "<\\/"), i)) + "<\\/script></body></html>`");
    const e = await guardado("en"), m = await guardado("ma");
    for (const [a, z] of [["__EN__", lit(e)], ["__MA__", lit(m)], ["__VN__", String(HAYVOZ)], ["__E__", "0"], ["__DATA__", corte("DATA")], ["__HB__", corte("HUB")]]) sh = sh.split(a).join(z);
    const fijo = `(()=>{let s=7;Math.random=()=>(s=s*16807%2147483647)/2147483647;const D=Date,t0=${hoy};window.Date=class extends D{constructor(...a){a.length?super(...a):super(t0)}static now(){return t0}}})()`;
    const o = await b.newContext(OP), q = await o.newPage(); await q.addInitScript(fijo); await q.route("**/*", r => r.fulfill({ contentType: "text/html", body: sh })); await q.goto("http://scriptable.invalid/"); await q.waitForSelector(".sj", { timeout: 30000 }); await q.waitForFunction(() => window.nsPack && nsPack.ma, null, { timeout: 60000 });
    const w = await c.newPage(); await w.addInitScript(fijo); await w.goto(URL0); await w.waitForSelector(".sj"); await w.evaluate(() => nsPuente.espera());
    const dif = [], RUTAS = { en: ["#jugar", "#indice", "#u-a1-1", "#examenes", "#progreso", "#palabras", "#leer", "#escribir", "#hablar", "#arcade"], ma: ["#jugar", "#indice", "#examenes", "#practicar", "#progreso"] }; let n = 0;
    for (const id of ["en", "ma"]) { for (const g of [q, w]) { await g.evaluate(id => nsOpen(id), id); await g.waitForSelector("#app h1", { state: "attached" }) }
      for (const h of RUTAS[id]) { const F = []; for (const g of [q, w]) { await g.evaluate(h => { location.hash = h }, h); await g.waitForTimeout(500); await g.evaluate(() => { document.querySelector("#toast")?.setAttribute("hidden", ""); scrollTo(0, 0) }); await g.evaluate(() => document.fonts.ready); F.push([await g.locator("#app").innerText(), await g.screenshot({ animations: "disabled" })]) }
        n++; if (F[0][0] !== F[1][0]) dif.push(`${id}${h}: texto`); if (!F[0][1].equals(F[1][1])) dif.push(`${id}${h}: imagen`); if (FOTOS) { fs.mkdirSync(FOTOS, { recursive: true }); F.forEach((x, k) => fs.writeFileSync(path.join(FOTOS, `${id}-${h.slice(1)}-${k ? "puente" : "scriptable"}.png`), x[1])) } } }
    assert.deepStrictEqual(dif, []); return n + " pantallas iguales en texto e imagen";
  });
  await caso("Sin errores de JavaScript", async () => { assert.deepStrictEqual(err, []); assert.deepStrictEqual(await p.evaluate(() => nsErr), []) });
  await b.close(); const [mal, bien, om] = [0, 1, 2].map(k => casos.filter(x => x[0] === k).length); console.log(`\n${bien} correctas, ${mal} con fallo y ${om} omitidas, de ${casos.length}`); process.exit(mal ? 1 : 0);
})();
