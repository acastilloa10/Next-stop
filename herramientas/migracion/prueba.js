// Prueba del puente en Chromium (tamaño de iPhone): node prueba.js NextStop.js CARPETA_CONSTRUIDA [CARPETA_CAPTURAS]
// No sustituye a la prueba en un iPhone real: Chromium no es Safari.
const fs = require("fs"), http = require("http"), path = require("path"), assert = require("assert"), { chromium } = require("playwright");
const [, , JS, DIST, FOTOS] = process.argv, SUB = "/Next-stop/", js = fs.readFileSync(JS, "utf8");
const TIPO = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2" };
let corta = 0, pedidos = [], raiz = DIST, rota = "";
const srv = http.createServer((q, r) => {
  const p = decodeURIComponent(q.url.split("?")[0]); pedidos.push(p);
  if (!p.startsWith(SUB)) { r.writeHead(404); return r.end() }
  const f = path.join(raiz, p.slice(SUB.length) || "index.html");
  if (!path.resolve(f).startsWith(path.resolve(raiz)) || rota && f.endsWith(rota) || !fs.existsSync(f) || corta && f.endsWith(".bin") && pedidos.filter(x => x.endsWith(".bin")).length > corta) { r.writeHead(404); return r.end() }
  r.writeHead(200, { "content-type": TIPO[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
});
const hoy = Date.now(), DIA = 864e5, dia = n => new Date(hoy - n * DIA).toLocaleDateString("sv"), nDia = Math.floor(hoy / DIA);
const EN = { v5: true, pick: hoy, ep: 0, mig: true, xp: 420, snd: true, lvl: "A1", lt: hoy - 9 * DIA, place: null, goal: 20, gt: 5, t: {}, fuera: {}, pag: {}, read: {},
  g: { "a1-1": { st: 3, s: 3 }, "a1-2": { st: 3, s: 2 } }, u: { "a1-1": { r: { "a1-1:A0": 1, "a1-1:A1": 0 }, t: hoy - DIA } }, srs: { "u:a1-1": { b: 2, d: nDia + 3, t: hoy - DIA } },
  log: [{ t: hoy - 2 * DIA, k: "a1-1:A1", ok: 0, a: "are" }, { t: hoy - DIA, k: "a1-1:A0", ok: 1 }], days: { [dia(1)]: 12, [dia(2)]: 7 }, exam: { "L:a1-1": 80 }, campoFuturo: { x: 1 } };
const MA = { pick: hoy, ep: 0, xp: 150, snd: true, lvl: "L0", lt: hoy - 9 * DIA, place: null, goal: 20, gt: 5, g: {}, sec: {}, srs: {}, log: [], days: { [dia(1)]: 9 }, exam: {}, rec: {}, vok: { "l0-1": 2 }, best: 4 };
// Un caso que no se puede ejecutar se cuenta como omitido, nunca como correcto
class Omite extends Error {} const VOCES = process.env.VOCES, INDICE = JSON.parse(fs.readFileSync(path.join(DIST, "voces/indice.json"), "utf8")), HAYVOZ = Object.keys(INDICE.claves).length, NVOZ = INDICE.archivos.length, MBVOZ = Math.ceil(INDICE.archivos.reduce((s, a) => s + a.bytes, 0) / 1e6), omite = (si, m) => { if (si) throw new Omite(m) };
const casos = []; const caso = async (n, f) => { const t = Date.now(); try { const d = await f(); casos.push([1, n]); console.log("ok   ", n, d === undefined ? "" : "· " + d, `(${Date.now() - t} ms)`) } catch (e) { if (e instanceof Omite) { casos.push([2, n]); return console.log("OMITIDA", n, "·", e.message) } casos.push([0, n]); console.log("FALLA", n, "·", String(e.message).slice(0, 700)) } };

(async () => {
  await new Promise(r => srv.listen(0, r)); const URL0 = `http://localhost:${srv.address().port}${SUB}`;
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] }), OP = { viewport: { width: 390, height: 844 }, reducedMotion: "reduce", locale: "es-ES", timezoneId: "Europe/Madrid" };
  const c = await b.newContext(OP), p = await c.newPage(), err = []; p.on("pageerror", e => err.push(e.message));
  const lista = async sel => p.waitForSelector(sel, { timeout: 20000 });
  // La portada no enseña matemáticas (nsSinMates), pero su página y su partida siguen: aquí se abre con nsOpen para seguir probándolas
  const portada = async () => { await p.goto(URL0); await lista(".sj") }, abre = (v, id) => id === "ma" ? v.evaluate(() => nsOpen("ma")) : v.click(`.sj[data-id=${id}]`), entra = async id => { await abre(p, id); await lista("#app h1, #app .sb, #app button") };
  const guardado = k => p.evaluate(async k => { await nsPuente.espera(); return JSON.parse(await nsPuente.lee("partida", k) || "null") }, k);

  await caso("Abre la portada en la subruta de GitHub Pages", portada);
  await caso("El service worker guarda la app base", () => p.evaluate(async () => { await navigator.serviceWorker.ready; const k = (await caches.keys()).find(x => x.startsWith("ns-base-")); return (await (await caches.open(k)).keys()).length + " archivos" }));
  await caso("Iconos PNG: existen, miden lo que dicen, son opacos y son el mismo dibujo que icono.svg", () => p.evaluate(async () => {
    const pinta = async (src, n) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d"); x.drawImage(i, 0, 0, n, n); return [i, x.getImageData(0, 0, n, n).data] };
    const M = await (await fetch(document.querySelector("link[rel=manifest]").href)).json(), a = document.querySelector("link[rel=apple-touch-icon]"), L = [{ src: a.getAttribute("href"), sizes: a.sizes.value }, ...M.icons.filter(x => x.type === "image/png")];
    if (L[0].sizes !== "180x180" || !["192x192", "512x512"].every(s => L.some(x => x.sizes === s))) throw Error("faltan tamaños");
    for (const { src, sizes } of L) { const n = parseInt(sizes), [i, d] = await pinta(src, n), [, s] = await pinta("icono.svg", n); let dif = 0; if (i.naturalWidth !== n || i.naturalHeight !== n) throw Error(src + " no mide " + sizes);
      for (let k = 0; k < d.length; k += 4) { if (d[k + 3] !== 255) throw Error(src + " tiene transparencia"); if (Math.max(...[0, 1, 2].map(j => Math.abs(d[k + j] - s[k + j]))) > 40) dif++ } if (dif > n * n / 1000) throw Error(`${src} no es icono.svg: ${dif} puntos distintos`) }
    return L.map(x => x.src).join(", ");
  }));
  await caso("La cabecera para instalar en el iPhone sigue puesta en la portada, inglés y matemáticas", async () => {
    const cab = () => p.evaluate(() => ["link[rel=manifest]", "link[rel=apple-touch-icon]", "meta[name=apple-mobile-web-app-capable]", "meta[name=apple-mobile-web-app-title]", "meta[name=apple-mobile-web-app-status-bar-style]"].map(s => document.head.querySelectorAll(s).length));
    await portada(); assert.deepStrictEqual(await cab(), [1, 1, 1, 1, 1], "portada"); for (const id of ["en", "ma"]) { await portada(); await entra(id); assert.deepStrictEqual(await cab(), [1, 1, 1, 1, 1], id) } await portada();
  });
  await caso("Sin partida, inglés y matemáticas arrancan", async () => { for (const id of ["en", "ma"]) { await portada(); await entra(id) } });

  await caso("Matemáticas no se ofrece en ninguna pantalla, y vuelve con solo quitar nsSinMates", async () => {
    const n = await b.newContext(OP), v = await n.newPage(), dice = async (donde, sel = "body") => { const t = await v.locator(sel).innerText(); assert(t.length > 40, donde + " vacía"); assert.doesNotMatch(t, /matem|\bmates\b|asignatura/i, donde) }; v.on("pageerror", e => err.push(e.message));
    await v.goto(URL0); await v.waitForSelector(".sj"); assert.deepStrictEqual(await v.locator(".sj").evaluateAll(L => L.map(x => x.dataset.id)), ["en"]); await dice("portada sin partida"); if (FOTOS) { fs.mkdirSync(FOTOS, { recursive: true }); await v.screenshot({ path: path.join(FOTOS, "portada-sin-mates-nueva.png") }) }
    await v.click(".sj"); await v.waitForSelector("[data-act=hub]"); await dice("elegir nivel"); await v.click("[data-act=hub]"); await v.waitForSelector(".sj");
    await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.evaluate(() => nsOpen("hub")); await v.waitForSelector(".trg2"); await dice("portada con inglés"); if (FOTOS) await v.screenshot({ path: path.join(FOTOS, "portada-sin-mates.png") });
    await v.click(".sj"); await v.waitForSelector("#app h1"); for (const h of ["#menu", "#jugar", "#progreso", "#ajustes", "#nivel"]) { await v.evaluate(h => { location.hash = h }, h); await v.waitForTimeout(300); await dice(h) }
    await v.evaluate(() => { location.hash = "#progreso" }); const s = v.locator("[data-act=hub]", { hasText: "Ir a la portada" }); await s.waitFor({ state: "attached" }); await s.evaluate(x => x.click()); await v.waitForSelector(".sj");
    await v.evaluate(() => { nsSinMates = false; return nsOpen("hub") }); await v.waitForSelector(".sj[data-id=ma]"); assert.equal(await v.locator(".sj").count(), 2); await n.close();
  });
  await caso("Con matemáticas oculta, su partida se trae, se conserva al usar inglés y se exporta igual", async () => {
    const n = await b.newContext({ ...OP, acceptDownloads: true }), v = await n.newPage(); await v.goto(URL0); await v.waitForSelector(".sj"); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(MA)); const a = await v.evaluate(() => nsPuente.lee("partida", "ma"));
    await v.reload(); await v.waitForSelector(".sj"); assert.equal(await v.locator(".sj").count(), 1); await v.click(".sj"); await v.waitForSelector("#app h1"); await v.waitForTimeout(1500); await v.reload(); await v.waitForSelector(".trg2"); assert.equal(await v.evaluate(() => nsPuente.lee("partida", "ma")), a);
    await v.click(".trg2"); const [x] = await Promise.all([v.waitForEvent("download"), v.click("[data-ex=ma]")]); assert.equal(x.suggestedFilename(), "NextStop-mates.json"); const t = fs.readFileSync(await x.path(), "utf8"); assert.equal(t, a); for (const k in MA) assert.deepStrictEqual(JSON.parse(t)[k], MA[k], k); await n.close();
  });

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
    for (const [g, cual] of [[p, "con partida"], [v, "sin partida"]]) { const a = await todo(g); assert.equal(/"xp\\*"/.test(a), g === p);   // entre comillas: el identificador aleatorio de la ventana también puede contener «xp»
      for (const x of malas) { const r = await g.evaluate(x => nsPuente.trae(x).then(() => "aceptado", e => e.message), JSON.stringify(x)); assert(/no es válido|no existe|No es una partida/.test(r), `${cual}: ${r}: ${JSON.stringify(x).slice(-90)}`) } assert.equal(await todo(g), a, cual) }
    await n.close(); return `${malas.length} partidas erróneas, dos veces`;
  });
  await caso("Conserva los campos futuros y acepta datos vacíos (null)", async () => { const n = await b.newContext(OP), v = await n.newPage(); await v.goto(URL0); await v.waitForSelector(".sj");
    for (const [O, k] of [[EN, "en"], [MA, "ma"]]) for (const vez of [1, 2]) { await v.evaluate(x => nsPuente.trae(x), JSON.stringify({ ...O, futuro: { lista: [1, "a"], n: null }, place: null, best: null })); const z = await v.evaluate(k => JSON.parse(nsSave[k]), k); assert.deepStrictEqual(z.futuro, { lista: [1, "a"], n: null }, k + vez); assert.equal(z.xp, O.xp) } await n.close() });
  await caso("Queda copia de la partida anterior a cada traída", async () => assert((await p.evaluate(async () => { const d = await new Promise(r => { const q = indexedDB.open("nextstop"); q.onsuccess = () => r(q.result) }); return new Promise(r => { const q = d.transaction("copia").objectStore("copia").getAllKeys(); q.onsuccess = () => r(q.result) }) })).some(x => x.startsWith("en|antes de traer"))));

  // ---- Pantalla «Mi progreso»: se maneja como lo haría el alumno, con archivos y botones
  const nueva = async (op = {}, antes) => { const n = await b.newContext({ ...OP, ...op }); if (antes) await n.addInitScript(antes); const v = await n.newPage(); v.on("pageerror", e => err.push(e.message)); await v.goto(URL0); await v.waitForSelector(".sj"); return v };
  const pantalla = v => v.click(".trg,.trg2"), fich = (name, o) => ({ name, mimeType: "application/json", buffer: Buffer.from(typeof o === "string" ? o : JSON.stringify(o)) });
  const elige = async (v, ...F) => { await v.setInputFiles("#pgf", F); await v.waitForFunction(() => /Sumamos/.test(pgt.textContent) || document.querySelector("#pga")?.textContent) };
  const acepta = async v => { await v.click("#pgs"); await v.waitForSelector("#pgx") }, titulo = v => v.locator("#pgt").innerText(), celdas = (v, k) => v.locator(`[data-as=${k}] tbody tr`).evaluateAll(T => T.map(t => [...t.children].slice(1).map(x => x.textContent)));
  const ahora = (v, k) => v.evaluate(async k => { await nsPuente.espera(); return JSON.parse(await nsPuente.lee("partida", k) || "null") }, k), foto = async (v, n) => { if (FOTOS) { fs.mkdirSync(FOTOS, { recursive: true }); await v.screenshot({ path: path.join(FOTOS, n + ".png"), animations: "disabled" }) } };
  const huella = v => v.evaluate(async () => { await nsPuente.espera(); const o = [nsSave.en, nsSave.ma, localStorage.getItem("nextstop"), localStorage.getItem("nsmates"), await nsPuente.lee("partida", "en"), await nsPuente.lee("partida", "ma"), await nsPuente.copias()]; return JSON.stringify(o) });

  await caso("Pantalla: une las dos asignaturas desde archivos y no guarda nada hasta aceptar", async () => {
    const v = await nueva(); await foto(v, "progreso-0-portada"); const a = await huella(v); await pantalla(v); await foto(v, "progreso-1-inicio");
    await elige(v, fich("NextStop-partida.json", EN), fich("NextStop-copia.json", { ...EN, xp: 390 }), fich("NextStop-mates.json", MA)); await foto(v, "progreso-2-resumen");
    assert.equal(await huella(v), a, "ha guardado antes de aceptar"); assert.deepStrictEqual(await celdas(v, "en"), [["–", "A1", "A1"], ["0", "420", "420"], ["0", "2", "2"], ["0", "2", "2"]]); assert.deepStrictEqual((await celdas(v, "ma"))[0], ["–", "1", "1"]);
    await acepta(v); await foto(v, "progreso-3-hecho"); assert.equal((await ahora(v, "en")).xp, 420); assert.equal((await ahora(v, "ma")).xp, 150);
    await v.click("#pgx"); await v.waitForFunction(() => !document.querySelector("dialog[open]") && /Nivel A1/.test(document.querySelector(".sj[data-id=en]")?.textContent)); await foto(v, "progreso-4-portada"); await v.context().close();
  });
  await caso("Pantalla: deshacer la primera traída deja la app vacía, también al abrir inglés y recargar", async () => {
    const v = await nueva(); await pantalla(v); await elige(v, fich("a.json", EN), fich("b.json", MA)); await acepta(v); await v.click("#pgu"); await v.waitForFunction(() => /deshecho/.test(pgt.textContent));
    assert.equal(await ahora(v, "en"), null); assert.equal(await ahora(v, "ma"), null); await v.click("#pgx"); await v.reload(); await v.waitForSelector(".sj"); await v.click(".sj[data-id=en]"); await v.waitForTimeout(1500); assert(!(await ahora(v, "en"))?.xp); await v.context().close();
  });
  await caso("Pantalla: avisa si «Empezar de cero» no coincide y enseña lo que quedará de verdad", async () => {
    const v = await nueva(), G = { "a1-5": { st: 3, s: 1 } }; await pantalla(v); await elige(v, fich("a.json", EN)); assert.equal(await v.locator("[data-ep]").count(), 0, "aviso de más"); await acepta(v); await v.click("#pgx"); await v.waitForSelector("dialog:not([open])", { state: "attached" });
    await pantalla(v); await elige(v, fich("b.json", { ...EN, ep: 1, g: G, lt: hoy })); assert.match(await v.locator("[data-ep]").innerText(), /se cerrarán las 2/i); await foto(v, "progreso-5-ep"); assert.deepStrictEqual((await celdas(v, "en"))[2], ["2", "1", "1"]); await acepta(v); assert.deepStrictEqual((await ahora(v, "en")).g, G); await v.click("#pgx"); await v.waitForSelector("dialog:not([open])", { state: "attached" });
    await pantalla(v); await elige(v, fich("c.json", { ...EN, xp: 999 })); assert.match(await v.locator("[data-ep]").innerText(), /mandan las lecciones de aquí/); assert.deepStrictEqual((await celdas(v, "en"))[2], ["1", "2", "1"]); await acepta(v); const z = await ahora(v, "en"); assert.deepStrictEqual(z.g, G); assert.equal(z.xp, 999); await v.context().close();
  });
  await caso("Pantalla: los archivos dañados no tocan nada y no impiden traer los buenos", async () => {
    const v = await nueva(); await pantalla(v); await elige(v, fich("a.json", EN)); await acepta(v); await v.click("#pgx"); await v.waitForSelector("dialog:not([open])", { state: "attached" }); await pantalla(v); const a = await huella(v), roto = JSON.stringify(EN).slice(0, -20);
    await elige(v, fich("roto.json", roto), fich("<img src=x>.json", { a: 1 }), fich("tipos.json", { ...EN, xp: "9" })); const t = await v.locator("#pga").innerText(); assert(/roto\.json: El archivo está dañado/.test(t) && /<img src=x>\.json: No es una partida/.test(t) && /tipos\.json: .*xp/.test(t), t); await foto(v, "progreso-6-error"); assert.equal(await huella(v), a);
    await v.fill("#pgc", "NS1.@@@"); await v.click("#pgi"); await v.waitForFunction(() => /dañado/.test(document.querySelector("#pga")?.textContent)); await v.click("#pgi"); assert.match(await v.locator("#pga").innerText(), /Falta el código/); assert.equal(await huella(v), a);
    await elige(v, fich("roto.json", roto), fich("m.json", MA)); assert.match(await v.locator(".av").first().innerText(), /Un archivo no vale/); await acepta(v); assert.equal((await ahora(v, "ma")).xp, 150); assert.equal((await ahora(v, "en")).xp, 420); await v.context().close();
  });
  await caso("Pantalla: carga el código que da la propia app en «Pasar mi partida»", async () => {
    const v = await nueva(); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.evaluate(() => nsOpen("en")); await v.waitForSelector("#app h1", { state: "attached" }); let cod = ""; for (const h of ["#progreso", "#ajustes"]) { await v.evaluate(h => { location.hash = h }, h); await v.waitForTimeout(500); if (await v.locator("#cp").count()) { await v.evaluate(() => document.querySelector("#cp").click()); await v.waitForFunction(() => document.querySelector("#mv").value.startsWith("NS1.")); cod = await v.inputValue("#mv"); break } } assert(cod, "no encuentro el botón del código");
    const w = await nueva(); await pantalla(w); await w.fill("#pgc", cod); await w.click("#pgi"); await w.waitForSelector("#pgs"); await acepta(w); assert.equal((await ahora(w, "en")).xp, 420); await v.context().close(); await w.context().close();
  });
  await caso("Pantalla: volver a una copia baja de verdad los puntos y sigue así al abrir inglés y recargar", async () => {
    const v = await nueva(); for (const xp of [420, 700]) await v.evaluate(t => nsPuente.trae(t), JSON.stringify({ ...EN, xp })); await pantalla(v); const L = v.locator("[data-cp]"); await L.first().waitFor(); assert.match(await L.first().innerText(), /Inglés[\s\S]*420 puntos/); await foto(v, "progreso-7-copias");
    await L.first().click(); assert.deepStrictEqual((await celdas(v, "x")), []); await foto(v, "progreso-8-volver"); await acepta(v); assert.equal((await ahora(v, "en")).xp, 420); await v.click("#pgx"); await v.reload(); await v.waitForSelector(".sj"); await v.click(".sj[data-id=en]"); await v.waitForTimeout(1500); assert.equal((await ahora(v, "en")).xp, 420);
    await v.reload(); await v.waitForSelector(".sj"); await pantalla(v); await v.locator("[data-cp]").first().waitFor(); assert.match(await v.locator("#pgl").innerText(), /700 puntos/, "la partida sustituida no tiene copia"); await v.context().close();
  });
  await caso("Pantalla: exporta con el nombre y el formato de Scriptable, y se puede volver a traer", async () => {
    const v = await nueva({ acceptDownloads: true }); await v.evaluate(async t => { for (const x of t) await nsPuente.trae(x) }, [JSON.stringify(EN), JSON.stringify(MA)]); await pantalla(v);
    for (const [k, nom] of [["en", "NextStop-partida.json"], ["ma", "NextStop-mates.json"]]) { const [x] = await Promise.all([v.waitForEvent("download"), v.click(`[data-ex=${k}]`)]); assert.equal(x.suggestedFilename(), nom); const t = fs.readFileSync(await x.path(), "utf8"); assert.equal(t, await v.evaluate(k => nsSave[k], k)); const w = await nueva(); await w.evaluate(t => nsPuente.trae(t), t); assert.deepStrictEqual(await ahora(w, k), JSON.parse(t)); await w.context().close() }
    await v.evaluate(() => { window.__c = []; navigator.canShare = () => true; navigator.share = async d => { __c.push(d.files[0].name); throw new DOMException("", "AbortError") } }); await v.click("[data-ex=en]"); assert.deepStrictEqual(await v.evaluate(() => __c), ["NextStop-partida.json"]); await v.context().close();
  });
  await caso("Pantalla: traer lo mismo otra vez dice que ya estaba y no hace otra copia", async () => { const v = await nueva(); for (const i of [1, 2]) { await pantalla(v); await elige(v, fich("a.json", EN), fich("b.json", MA)); await acepta(v); if (i === 2) assert.equal(await titulo(v), "Ya lo tenías todo"); await v.click("#pgx"); await v.waitForSelector("dialog:not([open])", { state: "attached" }) } assert.equal((await v.evaluate(() => nsPuente.copias())).length, 2); await v.context().close() });
  await caso("Pantalla: si falla el guardado no cambia ninguna de las dos asignaturas", async () => {
    const v = await nueva(); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await pantalla(v); const a = await huella(v); await elige(v, fich("a.json", { ...EN, xp: 999 }), fich("b.json", MA));
    await v.evaluate(() => { const o = IDBObjectStore.prototype.put; window.__o = o; IDBObjectStore.prototype.put = function (x, k) { if (k === "ma") throw new DOMException("sin espacio", "QuotaExceededError"); return o.call(this, x, k) } }); await v.click("#pgs"); await v.waitForFunction(() => /No se ha podido guardar/.test(document.querySelector("#pga")?.textContent)); await v.evaluate(() => { IDBObjectStore.prototype.put = __o }); assert.equal(await huella(v), a); await v.context().close();
  });
  await caso("Un guardado tardío de la página que se cierra no pisa lo recién traído", async () => { const v = await nueva(); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); const viejo = await v.evaluate(() => nsSave.en); await v.evaluate(t => nsPuente.trae(t), JSON.stringify({ ...EN, xp: 900 })); await v.evaluate(t => { nsSave.en = t }, viejo); assert.equal((await ahora(v, "en")).xp, 900); await v.evaluate(() => nsOpen("ma")); await v.evaluate(() => { const x = JSON.parse(nsSave.en); x.xp = 901; nsSave.en = JSON.stringify(x) }); assert.equal((await ahora(v, "en")).xp, 901); await v.context().close() });
  await caso("Si la partida cambia entre el resumen y el sí, no guarda nada, rehace la cuenta y vuelve a preguntar", async () => {
    const v = await nueva(); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.evaluate(() => nsOpen("ma")); await v.evaluate(() => nsOpen("hub")); await v.waitForSelector(".trg2"); await pantalla(v);
    await elige(v, fich("a.json", { ...EN, xp: 500, g: { "a1-3": { st: 3, s: 1 } } })); assert.equal(await v.locator("[data-ep]").count(), 0);
    const otra = JSON.stringify({ ...EN, ep: 5, xp: 700, g: { "a1-7": { st: 3, s: 1 } } }); await v.evaluate(t => { nsSave.en = t }, otra); await v.click("#pgs"); await v.waitForSelector("[data-otra]"); await foto(v, "progreso-10-cambio");
    assert.deepStrictEqual(await ahora(v, "en"), JSON.parse(otra), "ha guardado sin volver a preguntar"); assert.match(await v.locator("[data-ep]").innerText(), /mandan las lecciones de aquí/); assert.deepStrictEqual((await celdas(v, "en"))[1], ["700", "500", "700"]);
    await acepta(v); const z = await ahora(v, "en"); assert.equal(z.ep, 5); assert(z.g["a1-7"] && !z.g["a1-3"]); await v.click("#pgx"); await v.context().close();
  });
  await caso("Al volver a una copia también avisa si la partida ha cambiado", async () => {
    const v = await nueva(); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.evaluate(t => nsPuente.trae(t), JSON.stringify({ ...EN, xp: 900 })); await v.evaluate(() => nsOpen("ma")); await v.evaluate(() => nsOpen("hub")); await v.waitForSelector(".trg2"); await pantalla(v); await v.locator("[data-cp]").first().click();
    await v.evaluate(() => { const x = JSON.parse(nsSave.en); x.xp = 950; nsSave.en = JSON.stringify(x) }); await v.click("#pgs"); await v.waitForSelector("[data-otra]"); assert.equal((await ahora(v, "en")).xp, 950); await acepta(v); assert.equal((await ahora(v, "en")).xp, 420); await v.context().close();
  });
  await caso("Un guardado que llega durante la transacción no pisa lo traído, y no se pierde si la traída falla", async () => {
    // Se mete el guardado justo cuando la transacción escribe la partida, no antes ni después
    const mete = (v, t, falla) => v.evaluate(([t, falla]) => { const o = IDBObjectStore.prototype.put; window.__n = 0; IDBObjectStore.prototype.put = function (x, k) { if (this.name === "partida" && !window.__n++) { nsSave.en = t; if (falla) { IDBObjectStore.prototype.put = o; throw new DOMException("sin espacio", "QuotaExceededError") } } return o.call(this, x, k) } }, [t, falla]);
    const listo = async () => { const v = await nueva(); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.evaluate(() => nsOpen("ma")); return v }, viejo = JSON.stringify({ ...EN, xp: 430 });
    let v = await listo(); await mete(v, viejo, false); await v.evaluate(t => nsPuente.trae(t), JSON.stringify({ ...EN, xp: 900 })); assert(await v.evaluate(() => window.__n > 0)); assert.equal((await ahora(v, "en")).xp, 900); assert.equal(JSON.parse(await v.evaluate(() => nsSave.en)).xp, 900); await v.context().close();
    v = await listo(); await mete(v, viejo, false); await v.evaluate(t => nsPuente.trae(t), JSON.stringify({ ...MA, xp: 777 })); assert.equal((await ahora(v, "en")).xp, 430, "traer matemáticas ha tirado un guardado de inglés"); assert.equal((await ahora(v, "ma")).xp, 777); await v.context().close();
    v = await listo(); await mete(v, viejo, true); assert.equal(await v.evaluate(t => nsPuente.trae(t).then(() => "bien", () => "fallo"), JSON.stringify({ ...EN, xp: 900 })), "fallo"); assert.equal((await ahora(v, "en")).xp, 430, "el guardado se ha perdido"); await v.context().close();
  });
  await caso("Dos traídas a la vez no se pisan", async () => { const v = await nueva(); await v.evaluate(T => Promise.all(T.map(t => nsPuente.trae(t))), [{ xp: 10, days: { "2026-01-01": 1 } }, { xp: 20, days: { "2026-01-02": 2 } }].map(o => JSON.stringify({ u: {}, srs: {}, v5: true, ...o }))); const z = await ahora(v, "en"); assert.equal(z.xp, 20); assert.deepStrictEqual(z.days, { "2026-01-01": 1, "2026-01-02": 2 }); await v.context().close() });
  await caso("Traer: partidas antiguas, nivel sin fecha, tarjeta de la portada y tope de copias", async () => {
    let v = await nueva(); const T = o => v.evaluate(t => nsPuente.trae(t), JSON.stringify({ u: {}, srs: {}, ...o })); await T({ xp: 50, lvl: "A1", g: { "a1-2": { st: 3, s: 2 } } }); assert.deepStrictEqual((await ahora(v, "en")).g["a1-2b"], { st: 3, s: 2 }); await v.context().close();
    v = await nueva(); await T({ v5: true }); await T({ v5: true, lvl: "B1" }); assert.equal((await ahora(v, "en")).lvl, "B1"); await v.context().close();
    v = await nueva(); const H = (l, d) => ({ v5: true, pick: 1, lvl: l, lt: d, g: {}, hub: { l, t: l, d, n: 20 } }); await T(H("A1", 1)); await T(H("B2", 9)); assert.equal((await ahora(v, "en")).hub.l, "B2"); for (let i = 0; i < 12; i++) await T({ xp: 100 + i }); const L = await v.evaluate(() => nsPuente.copias()); assert.equal(L.length, 6); assert.equal(L[0].hay.xp, 110); await v.context().close();
  });
  await caso("Traer una partida empezada de cero en el mismo nivel: la portada no enseña el resumen de la anterior", async () => {
    for (const [k, l, id, base] of [["en", "A1", "a1-1", { v5: true, u: {}, srs: {} }], ["ma", "L0", "0-1", { sec: {}, srs: {} }]]) {
      const v = await nueva(), T = o => v.evaluate(t => nsPuente.trae(t), JSON.stringify({ ...base, pick: 1, lvl: l, ...o })), hub = d => ({ l, t: "Resumen " + d, d, n: 9 });
      await T({ lt: 1, g: { [id]: { st: 3, s: 3 } }, hub: hub(1) }); assert.equal((await ahora(v, k)).hub.d, 1); await T({ lt: 2, ep: 1, g: {} }); const z = await ahora(v, k); assert.deepStrictEqual([z.ep, z.g, z.hub], [1, {}, undefined], k);
      await T({ lt: 3, ep: 2, g: {}, hub: hub(0) }); assert.equal((await ahora(v, k)).hub.d, 0, k); await v.context().close();
    }
  });
  await caso("Pantalla: cabe en 320 px, botones de 44 px, foco en el título y Escape cierra", async () => {
    const v = await nueva({ viewport: { width: 320, height: 568 } }); const mide = async () => assert.deepStrictEqual(await v.evaluate(() => { const d = document.querySelector("dialog"), m = [...d.querySelectorAll("button,label.bt")].filter(x => { const r = x.getBoundingClientRect(); return r.height < 44 || r.right > innerWidth + 1 || r.left < 0 }).map(x => x.textContent); return [d.scrollWidth <= d.clientWidth && [...d.querySelectorAll("table")].every(t => t.getBoundingClientRect().right <= t.parentNode.getBoundingClientRect().right - 10), document.activeElement.id, m] }), [true, "pgt", []]);
    await pantalla(v); await mide(); await elige(v, fich("un-nombre-larguisimo-sin-espacios-que-podria-no-caber-en-pantalla.json", "x"), fich("a.json", { ...EN, xp: 1234567 }), fich("b.json", MA)); await mide(); await foto(v, "progreso-9-320"); await acepta(v); await mide(); await v.keyboard.press("Escape"); await v.waitForFunction(() => !document.querySelector("dialog[open]") && /Nivel A1/.test(document.querySelector(".sj")?.textContent)); await v.context().close();
  });

  // ---- Dos ventanas y falta de espacio
  const otra = async v => { const w = await v.context().newPage(); w.on("pageerror", e => err.push(e.message)); await w.goto(URL0); await w.waitForSelector(".sj"); return w }, cartel = v => v.waitForSelector("#nsotra[open]"), sube = async (v, xp) => { await asienta(v); await v.evaluate(xp => { nsSave.en = JSON.stringify({ ...JSON.parse(nsSave.en), xp }) }, xp) },
    // La página repite su último guardado a los 1,2 s: si la prueba cambia la partida antes, ese guardado la pisa con lo antiguo
    asienta = async v => { if (await v.locator("#app").count()) await v.waitForTimeout(1300) };
  await caso("Dos ventanas: la primera se para, no pisa a la segunda y puede volver a mandar", async () => {
    const v = await nueva(); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.click(".sj[data-id=en]"); await v.waitForSelector("#app h1, #app button");
    await sube(v, 430); const w = await otra(v); assert.equal(await w.evaluate(() => JSON.parse(nsSave.en).xp), 430, "la segunda no ha leído lo último"); await cartel(v); await foto(v, "dos-ventanas");
    await w.click(".sj[data-id=en]"); await w.waitForSelector("#app h1, #app button"); await sube(w, 500); await sube(v, 440); await v.evaluate(() => nsPuente.espera()); assert.equal((await ahora(w, "en")).xp, 500);
    await v.keyboard.press("Escape"); await cartel(v); await v.evaluate(() => nsOpen("hub")); await cartel(v); assert(/otra ventana/.test(await v.evaluate(t => nsPuente.trae(t).catch(e => e.message), JSON.stringify(EN))));
    await v.click("#nsotra button"); await v.waitForSelector(".sj"); assert.equal(await v.evaluate(() => JSON.parse(nsSave.en).xp), 500); await cartel(w); await v.context().close();
  });
  await caso("Dos ventanas: aunque la primera no se entere, su guardado no entra", async () => {
    const v = await nueva({}, () => { delete window.BroadcastChannel }); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.click(".sj[data-id=en]"); await v.waitForSelector("#app h1, #app button"); const w = await otra(v); await sube(w, 500); await w.evaluate(() => nsPuente.espera());
    assert.equal(await v.locator("#nsotra").count(), 0); await sube(v, 440); await cartel(v); assert(/está sin guardar/.test(await v.locator("#nsotra").innerText())); assert.equal((await ahora(w, "en")).xp, 500); assert.deepStrictEqual(await v.evaluate(() => nsErr), []);
    await w.reload(); await w.waitForSelector(".sj"); assert.equal((await ahora(w, "en")).xp, 500); await v.context().close();
  });
  await caso("Dos ventanas: al volver a una que dormía, sale el cartel sin tocar nada", async () => {
    const v = await nueva({}, () => { delete window.BroadcastChannel }); await abre(v, "ma"); await v.waitForSelector("#app h1, #app button"); await otra(v); await v.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); await cartel(v); await v.context().close();
  });
  await caso("Dos ventanas a la vez: un aviso atrasado no para a la que manda", async () => {
    const v = await nueva(); await v.evaluate(() => new BroadcastChannel("nextstop").postMessage({ manda: "atrasada" })); await v.waitForTimeout(300); assert.equal(await v.locator("#nsotra").count(), 0, "se ha parado la que manda"); await v.context().close();
    for (let i = 0; i < 8; i++) { const n = await b.newContext(OP), L = await Promise.all([n.newPage(), n.newPage()]); await Promise.all(L.map(x => x.goto(URL0))); await Promise.all(L.map(x => x.waitForSelector(".sj, #nsotra[open]"))); await L[0].waitForTimeout(500); const q = await Promise.all(L.map(x => x.locator("#nsotra").count())); assert.equal(q[0] + q[1], 1, `vuelta ${i}: carteles ${q}`); await n.close() }
  });
  for (const [k, O] of [["en", EN], ["ma", MA]]) for (const sabe of [true, false]) await caso(`Dos ventanas: la que ya no manda no resucita lo descartado al volver a una copia · ${k}${sabe ? "" : ", sin enterarse"}`, async () => {
    const v = await nueva({}, sabe ? undefined : () => { delete window.BroadcastChannel }); await v.clock.install(); await v.reload(); await v.waitForSelector(".sj");
    for (const xp of [O.xp, 900]) await v.evaluate(t => nsPuente.trae(t), JSON.stringify({ ...O, xp })); await abre(v, k); await v.waitForSelector("#app h1, #app button"); await v.evaluate(() => nsPuente.espera());
    const w = await otra(v), local = () => w.evaluate(k => JSON.parse(localStorage.getItem({ en: "nextstop", ma: "nsmates" }[k])).xp, k); if (sabe) await cartel(v);
    await w.evaluate(async ([k, xp]) => { const c = (await nsPuente.copias()).find(c => c.id.startsWith(k + "|") && c.hay?.xp === xp); await nsPuente.vuelve([c.id]) }, [k, O.xp]); assert.equal(await local(), O.xp);
    await v.clock.runFor(62000); assert.equal(await local(), O.xp, "la otra ventana ha vuelto a escribir lo descartado"); await abre(w, k); await w.waitForSelector("#app h1, #app button"); await w.waitForTimeout(1500); assert.equal((await ahora(w, k)).xp, O.xp); await v.context().close();
  });
  await caso("Sin espacio: avisa, no pierde la respuesta y al reintentar la guarda", async () => {
    const v = await nueva(); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.click(".sj[data-id=en]"); await v.waitForSelector("#app h1, #app button"); await v.evaluate(() => { const P = IDBObjectStore.prototype, o = P.put; window.__lleno = 1; P.put = function (...a) { if (window.__lleno && this.name === "partida") throw new DOMException("lleno", "QuotaExceededError"); return o.apply(this, a) } });
    await sube(v, 450); await v.waitForSelector("#nssin"); await foto(v, "sin-espacio"); assert.equal((await ahora(v, "en")).xp, 420); await v.evaluate(() => nsOpen("en")); await v.waitForSelector("#nssin");
    await v.click("#nssin [data-oculta]"); assert.equal(await v.locator("#nssin").count(), 0); await sube(v, 451); await v.waitForSelector("#nssin"); await v.click("#nssin [data-toca]"); await v.evaluate(() => nsPuente.espera()); assert.equal(await v.locator("#nssin").count(), 1); await v.evaluate(() => { window.__lleno = 0 }); await v.click("#nssin [data-toca]"); await v.waitForSelector("#nssin", { state: "detached" }); assert.equal((await ahora(v, "en")).xp, 451); await v.context().close();
  });

  // Con "todo" falla cualquier escritura de la partida; con "partida" cabe tomar el mando, pero no guardar
  const LLENO = (v, que = "todo") => v.evaluate(q => localStorage.setItem("__lleno", q), que), CABE = v => v.evaluate(() => localStorage.removeItem("__lleno")), PONLLENO = () => { const P = IDBObjectStore.prototype, o = P.put; P.put = function (...a) { const q = localStorage.getItem("__lleno"); if (this.name === "partida" && q && (q === "todo" || a[1] !== "ventana")) throw new DOMException("lleno", "QuotaExceededError"); return o.apply(this, a) } };
  const enIngles = async v => { await v.click(".sj[data-id=en]"); await v.waitForSelector("#app h1, #app button") }, xpDe = v => v.evaluate(() => JSON.parse(nsSave.en).xp);
  await caso("Sin espacio y otra ventana: lo que no se pudo guardar pasa a la nueva", async () => {
    const v = await nueva({}, PONLLENO); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await enIngles(v); await LLENO(v); await sube(v, 450); await v.waitForSelector("#nssin"); await CABE(v);
    const w = await otra(v); await cartel(v); assert.equal(await xpDe(w), 450); assert.equal((await ahora(w, "en")).xp, 450); await v.waitForFunction(() => /está guardado/.test(document.querySelector("#nsotra").textContent)); assert.equal(await v.evaluate(() => sessionStorage.getItem("ns-sin-en")), null); await v.context().close();
  });
  await caso("Sin espacio y una ventana que no se entera: lo pendiente se suma al seguir en ella, sin borrar lo de la otra", async () => {
    const v = await nueva({}, `delete window.BroadcastChannel;(${PONLLENO})()`); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await enIngles(v); await LLENO(v); await asienta(v); await v.evaluate(() => { const o = JSON.parse(nsSave.en); o.days["2026-01-05"] = 4; nsSave.en = JSON.stringify(o) }); await v.waitForSelector("#nssin"); await CABE(v);
    const w = await otra(v); await sube(w, 500); await w.evaluate(() => nsPuente.espera()); await v.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); await cartel(v); assert(/está sin guardar/.test(await v.locator("#nsotra").innerText()));
    await v.click("#nsotra button"); await v.waitForSelector(".sj"); const z = await ahora(v, "en"); assert.equal(z.xp, 500); assert.equal(z.days["2026-01-05"], 4); await v.context().close();
  });
  await caso("Sin espacio al abrir: se abre con el progreso, avisa y guarda en cuanto puede", async () => {
    const v = await nueva({}, PONLLENO); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await LLENO(v); await v.reload(); await v.waitForSelector(".sj"); await v.waitForSelector("#nssin"); assert.equal(await xpDe(v), 420); await enIngles(v); await sube(v, 450); await v.evaluate(() => nsPuente.espera());
    await v.reload(); await v.waitForSelector(".sj"); assert.equal(await xpDe(v), 450, "la recarga pierde lo pendiente"); await CABE(v); await v.click("#nssin [data-toca]"); await v.waitForSelector("#nssin", { state: "detached" }); assert.equal((await ahora(v, "en")).xp, 450); await v.context().close();
  });
  await caso("Sin espacio al abrir una segunda ventana: la primera sigue mandando y la segunda no la pisa", async () => {
    const v = await nueva({}, PONLLENO); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await enIngles(v); await LLENO(v); const w = await otra(v); await w.waitForSelector("#nssin"); assert.equal(await v.locator("#nsotra").count(), 0); await CABE(v);
    await sube(v, 430); await v.evaluate(() => nsPuente.espera()); await enIngles(w); await sube(w, 425); await cartel(w); assert.equal((await ahora(v, "en")).xp, 430); assert.equal(await v.locator("#nsotra").count(), 0); await v.context().close();
  });
  await caso("Sin espacio en las dos ventanas: al reintentar en la segunda, recibe lo pendiente de la primera", async () => {
    const v = await nueva({}, PONLLENO); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await enIngles(v); await LLENO(v); await sube(v, 450); await v.waitForSelector("#nssin");
    const w = await otra(v); await w.waitForSelector("#nssin"); assert.equal(await xpDe(w), 420); await CABE(v); await w.evaluate(() => { window.__antes = 1 }); await w.click("#nssin [data-toca]"); await cartel(v); await w.waitForFunction(() => !window.__antes && document.querySelector(".sj")); assert.equal(await xpDe(w), 450);
    assert.equal((await ahora(w, "en")).xp, 450); await v.waitForFunction(() => /está guardado/.test(document.querySelector("#nsotra").textContent)); assert.equal(await w.locator("#nssin").count(), 0); await v.context().close();
  });
  await caso("Sin espacio y otra ventana que tampoco puede guardar: la primera conserva su respaldo hasta que esté guardado", async () => {
    const respaldo = v => v.evaluate(() => sessionStorage.getItem("ns-sin-en")), dice = (v, t) => v.waitForFunction(t => document.querySelector("#nsotra")?.textContent.includes(t), t);
    const v = await nueva({}, PONLLENO); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await enIngles(v); await LLENO(v, "partida"); await sube(v, 450); await v.waitForSelector("#nssin");
    const w = await otra(v); await cartel(v); await w.waitForSelector("#nssin"); assert.equal(await xpDe(w), 450); assert.equal((await ahora(w, "en")).xp, 420); await v.waitForTimeout(300); await dice(v, "está sin guardar"); assert(await respaldo(v), "ha borrado el respaldo antes de tiempo");
    await w.close(); await CABE(v); await v.click("#nsotra button"); await v.waitForSelector(".sj"); await v.evaluate(() => nsPuente.espera()); assert.equal((await ahora(v, "en")).xp, 450, "se ha perdido lo pendiente");
    await enIngles(v); await LLENO(v, "partida"); await sube(v, 460); await v.waitForSelector("#nssin"); const z = await otra(v); await z.waitForSelector("#nssin"); await dice(v, "está sin guardar"); await CABE(z); await z.click("#nssin [data-toca]"); await dice(v, "está guardado"); assert.equal(await respaldo(v), null); assert.equal((await ahora(z, "en")).xp, 460); await v.context().close();
  });
  await caso("Lo pendiente que llega tarde se conserva aunque la primera ventana ya no conteste", async () => {
    const v = await nueva({}, PONLLENO); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await enIngles(v); await LLENO(v); await sube(v, 450); await v.waitForSelector("#nssin"); const w = await otra(v); await w.waitForSelector("#nssin");
    await v.evaluate(() => { const P = BroadcastChannel.prototype, o = P.postMessage; let n = 0; P.postMessage = function (m) { if (m.lista && n++) return; return o.call(this, m) } });
    await LLENO(w, "partida"); await w.evaluate(() => { window.__antes = 1 }); await w.click("#nssin [data-toca]"); await w.waitForFunction(() => !window.__antes && document.querySelector(".sj") && document.querySelector("#nssin")); assert.equal(await xpDe(w), 450);
    await v.close(); await CABE(w); await w.click("#nssin [data-toca]"); await w.waitForSelector("#nssin", { state: "detached" }); assert.equal((await ahora(w, "en")).xp, 450); await w.context().close();
  });
  const pendiente = async () => { const v = await nueva({}, PONLLENO); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.evaluate(t => nsPuente.trae(t), JSON.stringify({ ...EN, xp: 430 })); await enIngles(v); await LLENO(v); await sube(v, 550); await v.waitForSelector("#nssin"); await CABE(v); return v }, da = (w, xp) => w.waitForFunction(xp => { try { return !window.__antes && JSON.parse(nsSave.en).xp === xp } catch { return false } }, xp);
  await caso("Lo pendiente que llega mientras la ventana lee la partida no se descarta ni se confirma antes de tiempo", async () => {
    const v = await nueva({}, PONLLENO); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.evaluate(t => nsPuente.trae(t), JSON.stringify({ ...EN, xp: 430 })); await v.evaluate(async () => { const c = (await nsPuente.copias()).find(c => c.hay?.xp === 420); await nsPuente.vuelve([c.id]) });   // ya se ha vuelto a una copia una vez
    await enIngles(v); await LLENO(v); await sube(v, 550); await v.waitForSelector("#nssin"); await CABE(v); await v.evaluate(() => { const o = BroadcastChannel.prototype.postMessage; BroadcastChannel.prototype.postMessage = function (m) { if (m.lista) window.__suelta = () => o.call(this, m); else o.call(this, m) } });
    const w = await v.context().newPage(); w.on("pageerror", e => err.push(e.message)); await w.addInitScript(() => { const P = IDBObjectStore.prototype, o = P.get, d = Object.getOwnPropertyDescriptor(IDBRequest.prototype, "onsuccess");
      P.get = function (k) { const r = o.call(this, k); if (k === "vueltas" && this.transaction.mode === "readonly") Object.defineProperty(r, "onsuccess", { set(f) { d.set.call(this, () => { window.__leyendo = 1; setTimeout(f, 800) }) } }); return r } });
    await w.goto(URL0); await w.waitForFunction(() => window.__leyendo); await v.evaluate(() => __suelta()); await w.waitForSelector(".sj"); await w.evaluate(() => nsPuente.espera()); assert.equal(await xpDe(w), 550); assert.equal((await ahora(w, "en")).xp, 550);
    await v.waitForFunction(() => /está guardado/.test(document.querySelector("#nsotra").textContent)); assert.equal(await v.evaluate(() => sessionStorage.getItem("ns-sin-en")), null); await v.context().close();
  });
  await caso("Tres ventanas: con un aviso atrasado, lo pendiente llega a la que manda y no a la del aviso", async () => {
    const v = await pendiente(), w = await v.context().newPage(); await w.addInitScript(() => { const o = BroadcastChannel.prototype.postMessage; BroadcastChannel.prototype.postMessage = function (m) { if (!m.manda) o.call(this, m) } });   // el aviso de esta aún no ha llegado
    await w.goto(URL0); await w.waitForSelector(".sj"); assert.equal(await xpDe(w), 430); await w.evaluate(() => { window.__antes = 1 }); const x = await v.context().newPage(); await x.goto(URL0 + "app.webmanifest"); await x.evaluate(() => new BroadcastChannel("nextstop").postMessage({ manda: "relevada" }));
    await cartel(v); await da(w, 550); assert.equal((await ahora(w, "en")).xp, 550); await v.waitForFunction(() => /está guardado/.test(document.querySelector("#nsotra").textContent)); await v.context().close();
  });
  await caso("Tres ventanas: una en pausa con algo pendiente lo pasa a la siguiente que se abra", async () => {
    const v = await pendiente(), w = await v.context().newPage(); await w.addInitScript(() => { delete window.BroadcastChannel }); await w.goto(URL0); await w.waitForSelector(".sj"); await v.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); await cartel(v); await w.close();
    const x = await otra(v); await da(x, 550); assert.equal((await ahora(x, "en")).xp, 550); await v.context().close();
  });
  await caso("Tres ventanas: si se vuelve a una copia, lo pendiente de otra en pausa no la deshace", async () => {
    const v = await pendiente(); await v.evaluate(() => { window.__calla = 1; const o = BroadcastChannel.prototype.postMessage; BroadcastChannel.prototype.postMessage = function (m) { if (!(window.__calla && m.lista)) o.call(this, m) } }); const w = await otra(v); await cartel(v); assert.equal(await xpDe(w), 430);
    await w.evaluate(async () => { const c = (await nsPuente.copias()).find(c => c.hay?.xp === 420); await nsPuente.vuelve([c.id]) }); await v.evaluate(() => { window.__calla = 0 }); const x = await otra(v); await x.waitForTimeout(500); assert.equal(await xpDe(x), 420); assert.equal((await ahora(x, "en")).xp, 420); await v.context().close();
  });
  await caso("Volver a una copia: no la deshace lo que ya venía de camino de otra ventana", async () => {
    const v = await pendiente(); await v.evaluate(() => { const o = BroadcastChannel.prototype.postMessage; BroadcastChannel.prototype.postMessage = function (m) { if (m.lista) { window.__suelta = () => o.call(this, m) } else o.call(this, m) } }); const w = await otra(v); await cartel(v);
    // el mensaje llega con la vuelta a la copia a medias: se retrasa su final para que esté esperando
    await w.evaluate(async () => { const c = (await nsPuente.copias()).find(c => c.hay?.xp === 420), P = IDBObjectStore.prototype, o = P.get; let n = 0; P.get = function (...a) { const r = o.apply(this, a); if (this.name === "copia" && !n++) window.__leida = 1; return r };
      const g = IDBTransaction.prototype, com = Object.getOwnPropertyDescriptor(g, "oncomplete"); Object.defineProperty(g, "oncomplete", { configurable: true, set(f) { com.set.call(this, () => setTimeout(f, window.__leida ? 600 : 0)) } }); window.__v = nsPuente.vuelve([c.id]) }); await v.evaluate(() => __suelta());
    await w.waitForTimeout(2500); await w.waitForSelector(".sj"); assert.equal(await xpDe(w), 420); assert.equal((await ahora(w, "en")).xp, 420); await v.context().close();
  });
  await caso("Volver a una copia: tampoco la deshace una ventana dormida que se abre de nuevo después", async () => {
    const v = await pendiente(), w = await v.context().newPage(); await w.addInitScript(() => { delete window.BroadcastChannel }); await w.goto(URL0); await w.waitForSelector(".sj");
    await w.evaluate(async () => { const c = (await nsPuente.copias()).find(c => c.hay?.xp === 420); await nsPuente.vuelve([c.id]) }); await v.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); await cartel(v); await v.click("#nsotra button"); await v.waitForSelector(".sj"); assert.equal(await xpDe(v), 420); assert.equal((await ahora(v, "en")).xp, 420); await v.context().close();
  });
  await caso("Volver a una copia: tampoco la deshace una ventana que no pudo tomar el mando y escribe por su cuenta", async () => {
    const v = await nueva({}, PONLLENO); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.evaluate(t => nsPuente.trae(t), JSON.stringify({ ...EN, xp: 900 })); await LLENO(v); const w = await otra(v); await w.waitForSelector("#nssin"); await enIngles(w); assert.equal(await xpDe(w), 900); await CABE(v);
    const escribe = xp => w.evaluate(xp => localStorage.setItem("nextstop", JSON.stringify({ ...JSON.parse(nsSave.en), xp })), xp), local = () => v.evaluate(() => JSON.parse(localStorage.getItem("nextstop")).xp);
    await escribe(901); assert.equal(await local(), 901, "sin el mando también debe poder escribir mientras nadie cambie nada"); await v.evaluate(async () => { const c = (await nsPuente.copias()).find(c => c.hay?.xp === 420); await nsPuente.vuelve([c.id]) }); await escribe(902); assert.equal(await local(), 420, "la otra ventana ha pisado la copia");
    await enIngles(v); await v.evaluate(() => nsPuente.espera()); assert.equal(await xpDe(v), 420); assert.equal((await ahora(v, "en")).xp, 420); await sube(w, 903); await cartel(w); assert.equal((await ahora(v, "en")).xp, 420); await v.context().close();
  });
  await caso("Volver a una copia después de un guardado fallido: lo sustituido no vuelve al abrir de nuevo", async () => {
    const v = await nueva({}, PONLLENO); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.evaluate(t => nsPuente.trae(t), JSON.stringify({ ...EN, xp: 430 })); await enIngles(v); await LLENO(v); await sube(v, 550); await v.waitForSelector("#nssin"); await CABE(v);
    await v.evaluate(async () => { const c = (await nsPuente.copias()).find(c => c.hay?.xp === 420); await nsPuente.vuelve([c.id]) }); assert.equal(await v.locator("#nssin").count(), 0); await v.reload(); await v.waitForSelector(".sj"); assert.equal(await xpDe(v), 420); assert.equal((await ahora(v, "en")).xp, 420); await v.context().close();
  });
  await caso("Versión nueva: no cambia nada a mitad, entra al volver a abrir y conserva la partida y las voces", async () => {
    const D2 = fs.mkdtempSync(path.join(require("os").tmpdir(), "ns-v2-")); fs.cpSync(DIST, D2, { recursive: true }); const toca = (f, a, z) => { const t = fs.readFileSync(path.join(D2, f), "utf8"); assert(t.includes(a), f); fs.writeFileSync(path.join(D2, f), t.replace(a, z)) };
    toca("sw.js", "ns-base-", "ns-base-v2-"); for (const id of ["hub", "en"]) toca(`paginas/${id}.html`, "</body>", "<i id=v2></i></body>");
    const v = await nueva(), v2 = () => v.locator("#v2").count(), bases = () => v.evaluate(async () => (await caches.keys()).filter(k => k.startsWith("ns-base-")).map(k => k.startsWith("ns-base-v2-") ? 2 : 1).join()), pide = () => v.evaluate(() => new Promise(ok => { window.nsPinta = ok; nsAsk = { busca: 1 } }).then(() => nsEst));
    try {
      await v.evaluate(async () => { await navigator.serviceWorker.ready; await (await caches.open("ns-voces-1")).put("voces/prueba", new Response("x")) }); await v.reload(); await v.waitForSelector(".sj"); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN));
      // waitForFunction no repite una condición asíncrona que da falso: se repite dentro de la página
      const instalada = (g, f) => g.evaluate(async f => { for (let i = 0; i < 300; i++) { const r = await navigator.serviceWorker.getRegistration(); if (f ? r.waiting : !r.waiting && !r.installing) return; await new Promise(ok => setTimeout(ok, 50)) } throw Error("la versión nueva no termina de instalarse") }, f), espera = f => instalada(v, f);
      raiz = D2; rota = "en.html"; await pide(); await espera(false); await v.reload(); await v.waitForSelector(".sj"); assert.equal(await v2(), 0, "ha entrado una versión a medias"); assert.equal((await ahora(v, "en")).xp, 420);
      rota = ""; assert((await pide()) > 0, "no dice que hay versión nueva"); await espera(true); await v.click(".sj[data-id=en]"); await v.waitForSelector("#app h1, #app button"); assert.equal(await v2(), 0, "mezcla dos versiones");
      await v.reload().catch(() => {}); await v.waitForSelector("#v2", { state: "attached" }); assert.equal(await bases(), "2"); assert.equal((await ahora(v, "en")).xp, 420); assert(await v.evaluate(async () => !!(await (await caches.open("ns-voces-1")).match("voces/prueba")))); await v.click(".sj[data-id=en]"); await v.waitForSelector("#app h1, #app button"); assert.equal(await v2(), 1);
      // Una ventana que no se entera del relevo no puede enseñar páginas nuevas con su código antiguo
      raiz = DIST; const a = await nueva({}, () => { delete window.BroadcastChannel }); await a.evaluate(() => navigator.serviceWorker.ready.then(() => {})); await a.reload(); await a.waitForSelector(".sj"); await a.evaluate(() => { window.__antigua = 1 });
      raiz = D2; await a.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update())); await instalada(a, true); const w = await a.context().newPage(); await w.goto(URL0).catch(() => {}); await w.waitForSelector("#v2", { state: "attached" });
      await a.click(".sj[data-id=en]").catch(() => {}); await a.waitForSelector("#v2", { state: "attached" }); assert.equal(await a.evaluate(() => window.__antigua), undefined, "la ventana antigua mezcla dos versiones"); await a.context().close();
    } finally { raiz = DIST; rota = ""; fs.rmSync(D2, { recursive: true, force: true }); await v.context().close() }
  });
  await caso("Voces: se ve cómo van, si se corta se puede reintentar y si no caben lo dice antes de bajar", async () => { omite(!HAYVOZ, "construida sin voces");
    const v = await nueva(), dice = t => v.waitForFunction(t => document.querySelector("#nsvoces")?.textContent.includes(t), t); await v.evaluate(t => nsPuente.trae(t), JSON.stringify(EN)); await v.click(".sj[data-id=en]"); await v.waitForSelector("#app h1, #app button");
    await v.evaluate(() => { window.__e = navigator.storage.estimate; navigator.storage.estimate = async () => ({ quota: 5e7, usage: 4e7 }); nsAsk = { voz: 1 } }); pedidos = []; await dice(`Hacen falta unos ${MBVOZ} MB`); assert.equal(pedidos.filter(x => x.endsWith(".bin")).length, 0); await foto(v, "voces-no-caben");
    await v.evaluate(() => { navigator.storage.estimate = async () => ({ quota: 1e9, usage: 0 }) }); await v.evaluate(() => { location.hash = "#ajustes" }); pedidos = []; corta = 4; await v.click("#nsvoces [data-toca]"); await dice("Se ha cortado"); await v.evaluate(() => nsOpen("en")); await dice("Se ha cortado"); assert.equal(await v.evaluate(() => nsVN), 0);
    await v.evaluate(() => { window.__p = []; new MutationObserver(() => window.__p.push(document.querySelector("#nsvoces span")?.textContent)).observe(document.querySelector("#nsvoces"), { childList: true, subtree: true }) }); corta = 0; await v.click("#nsvoces [data-toca]"); await dice("Voces puestas"); assert(await v.evaluate(n => __p.some(x => x?.startsWith(`${n} de ${n}.`)), NVOZ)); assert.equal(await v.evaluate(() => nsVN), HAYVOZ);
    await v.click("#nsvoces button"); assert.equal(await v.locator("#nsbarras").count(), 0); await v.evaluate(() => { nsErr.length = 0 }); await v.context().close();
  });
  await caso("Voces nuevas: a quien ya tenía las anteriores se le ofrecen y solo baja las que faltan", async () => { omite(!HAYVOZ, "construida sin voces");
    const D2 = fs.mkdtempSync(path.join(require("os").tmpdir(), "ns-vz-")); fs.cpSync(DIST, D2, { recursive: true }); const f = path.join(D2, "voces/indice.json"), I = JSON.parse(fs.readFileSync(f, "utf8")), u = I.archivos.length - 1, falta = Object.keys(I.claves).find(k => I.claves[k][0] === u), otraV = Object.keys(I.claves).find(k => !I.claves[k][0]);
    I.archivos.pop(); for (const k in I.claves) if (I.claves[k][0] === u) delete I.claves[k]; fs.writeFileSync(f, JSON.stringify(I)); const bins = () => pedidos.filter(x => x.endsWith(".bin")).length, suena = (v, k) => v.evaluate(async k => !!(await nsVoz([k]))[k], k);
    try { raiz = D2; const v = await nueva(); await v.evaluate(() => nsPuente.baja()); await v.reload(); await v.waitForSelector(".sj"); await v.waitForTimeout(500); assert.equal(await v.locator("#nsvoces").count(), 0, "ofrece voces sin que haya nuevas");
      raiz = DIST; await v.reload(); await v.waitForFunction(() => /Hay voces nuevas/.test(document.querySelector("#nsvoces")?.textContent)); await foto(v, "voces-nuevas"); assert.equal(await v.evaluate(() => nsVN), Object.keys(I.claves).length); assert(await suena(v, otraV)); assert(!await suena(v, falta));
      pedidos = []; await v.click("#nsvoces [data-toca]"); await v.waitForFunction(() => /Voces puestas/.test(document.querySelector("#nsvoces").textContent)); assert.equal(bins(), 1); assert.equal(await v.evaluate(() => nsVN), HAYVOZ); assert(await suena(v, otraV) && await suena(v, falta));
      await v.reload(); await v.waitForSelector(".sj"); await v.waitForTimeout(500); assert.equal(await v.locator("#nsvoces").count(), 0); await v.context().close();
    } finally { raiz = DIST; fs.rmSync(D2, { recursive: true, force: true }) }
  });
  await caso("Si se corta la descarga de voces, no se dan por puestas y luego sigue donde iba", async () => { omite(!HAYVOZ, "construida sin voces");
    await portada(); pedidos = []; corta = 4; assert.equal(await p.evaluate(() => nsPuente.baja().then(() => "bien", () => "cortada")), "cortada"); assert.equal(await p.evaluate(() => nsPuente.voces()), 0);
    corta = 0; pedidos = []; const n = await p.evaluate(() => nsPuente.baja()); assert.equal(n, HAYVOZ); return `${n} frases; en el segundo intento pidió ${pedidos.filter(x => x.endsWith(".bin")).length} de ${NVOZ} archivos`;
  });
  await c.setOffline(true); srv.close(); srv.closeAllConnections();
  await caso("Con el servidor apagado y sin red abre todo y conserva la partida", async () => { for (const id of ["en", "ma"]) { await portada(); await entra(id); assert.equal((await guardado(id)).lvl, id === "en" ? "A1" : "L0") } });
  await caso("Licencias: están todas, se leen sin red y corresponden a las piezas que lleva la app", async () => {
    // Si cambia una letra o el descodificador, hay que revisar su licencia en fuentes/licencias/ y poner aquí la huella nueva
    const sha = x => require("crypto").createHash("sha256").update(x).digest("hex").slice(0, 16), en = fs.readFileSync(path.join(DIST, "paginas/en.html"), "utf8");
    assert.deepStrictEqual(["Gabarito", "KM", "KI", "K2"].map(k => sha(fs.readFileSync(path.join(DIST, `letras/${k}.woff2`)))), ["3f68614d6f0567cf", "c2342cd8b869e017", "7af58c5ec8f132a2", "d04c54219f9eaec6"], "una letra ha cambiado");
    assert.equal(sha(Buffer.from(en.match(/r=\{dec:"([^"]+)"/)[1], "base64")), "68a08546a23df78b", "el descodificador ha cambiado");
    const v = await c.newPage(); v.on("pageerror", e => err.push(e.message)); await v.goto(URL0); await v.waitForSelector(".sj"); await pantalla(v); await v.click("#pgw"); await v.waitForSelector(".pgd details");
    const T = await v.locator(".pgd details").evaluateAll(D => D.map(d => [d.querySelector("summary").textContent, d.querySelector("pre").textContent]));
    for (const [t, ...frases] of [["Gabarito", "The Gabarito Project Authors", "SIL OPEN FONT LICENSE Version 1.1", "TERMINATION"], ["KaTeX", "Design Science, Inc.", "Reserved Font Names KaTeX_Main, KaTeX_Math, KaTeX_Size2", "TERMINATION", "Khan Academy and other contributors"], ["Phosphor", "Copyright (c) 2023 Phosphor Icons", "Permission is hereby granted"],
      ["opus-decoder", "2021-2026 Ethan Halsall", "Permission is hereby granted", "simple-yenc"], ["libopus", "Xiph.Org", "Redistributions in binary form", "EVEN IF ADVISED"], ["SCOWL", "2000-2016 by Kevin Atkinson", "WordNet 1.6 Copyright 1997", "J Ross Beresford", "Geoff Kuenning"],
      ["TextBlob", "Copyright Steven Loria", "Copyright 1993 by the Massachusetts Institute of Technology", "Attribution 3.0", "Permission is hereby granted"], ["LemmInflect", "2019 Brad Jascob", "National Library of Medicine", "Permission is hereby granted"]]) {
      const x = T.find(x => x[0].startsWith(t)); assert(x, "falta " + t); for (const f of frases) assert(x[1].includes(f), `${t}: falta «${f}»`) }
    await v.setViewportSize({ width: 320, height: 568 }); await foto(v, "licencias-1-320"); await v.locator(".pgd summary").nth(1).click();
    assert.deepStrictEqual(await v.evaluate(() => { const d = document.querySelector("dialog"); return [d.scrollWidth <= d.clientWidth, document.activeElement.tagName, [...d.querySelectorAll("button,summary")].filter(x => x.getBoundingClientRect().height < 44).length] }), [true, "SUMMARY", 0]);
    await foto(v, "licencias-2-320"); await v.click("#pgn"); await v.waitForSelector("#pgw"); await v.setViewportSize({ width: 390, height: 844 }); await v.locator("#pgw").scrollIntoViewIfNeeded(); await foto(v, "licencias-3-entrada"); await v.close(); return T.length + " textos";
  });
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
  // Si la página sale de fuentes/ (y no del NextStop.js publicado), se prueba también cómo lee: comprueba.sh ya asegura que son la misma
  const F = path.join(__dirname, "../../fuentes"), pag = path.join(DIST, "paginas/en.html"), lee = fs.readFileSync(path.join(F, "ingles/app.js"), "utf8").match(/^async function say\([\s\S]*?^\}$/m)[0], deFuentes = fs.readFileSync(pag, "utf8").includes(lee);
  if (deFuentes && HAYVOZ && VOCES) await caso("Lecturas: las historias tienen todas sus grabaciones y ninguna se da por buena si falta audio", async () => {
    const r = await new Promise(f => require("child_process").execFile(process.execPath, [path.join(F, "prueba-voz.mjs")], { timeout: 180000, env: { ...process.env, MODULOS: __dirname, PAGINA: pag, INDICE: path.join(DIST, "voces/indice.json") } }, (e, out, er) => f({ e, out: out + er })));
    assert(!r.e, r.out.split("\n").filter(x => !x.startsWith("bien")).join("\n") || String(r.e)); return r.out.split("\n").filter(x => x.startsWith("bien")).length + " comprobaciones";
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
    const w = await c.newPage(); await w.addInitScript(fijo); await w.goto(URL0); await w.waitForSelector(".sj"); await w.evaluate(() => nsPuente.espera()); await w.evaluate(() => { nsSinMates = false });   // con matemáticas a la vista, como en Scriptable
    const dif = [], RUTAS = { en: ["#jugar", "#indice", "#u-a1-1", "#examenes", "#progreso", "#palabras", "#leer", "#escribir", "#hablar", "#arcade"], ma: ["#jugar", "#indice", "#examenes", "#practicar", "#progreso"] }; let n = 0;
    for (const id of ["en", "ma"]) { for (const g of [q, w]) { await g.evaluate(id => nsOpen(id), id); await g.waitForSelector("#app h1", { state: "attached" }) }
      for (const h of RUTAS[id]) { const F = []; for (const g of [q, w]) { await g.evaluate(h => { location.hash = h }, h); await g.waitForTimeout(500); await g.evaluate(() => { document.querySelector("#toast")?.setAttribute("hidden", ""); scrollTo(0, 0) }); await g.evaluate(() => document.fonts.ready); F.push([await g.locator("#app").innerText(), await g.screenshot({ animations: "disabled" })]) }
        n++; if (F[0][0] !== F[1][0]) dif.push(`${id}${h}: texto`); if (!F[0][1].equals(F[1][1])) dif.push(`${id}${h}: imagen`); if (FOTOS) { fs.mkdirSync(FOTOS, { recursive: true }); F.forEach((x, k) => fs.writeFileSync(path.join(FOTOS, `${id}-${h.slice(1)}-${k ? "puente" : "scriptable"}.png`), x[1])) } } }
    assert.deepStrictEqual(dif, []); return n + " pantallas iguales en texto e imagen";
  });
  await caso("Sin errores de JavaScript", async () => { assert.deepStrictEqual(err, []); assert.deepStrictEqual(await p.evaluate(() => nsErr), []) });
  await b.close(); const [mal, bien, om] = [0, 1, 2].map(k => casos.filter(x => x[0] === k).length); console.log(`\n${bien} correctas, ${mal} con fallo y ${om} omitidas, de ${casos.length}`); process.exit(mal || om && process.env.SIN_OMITIR ? 1 : 0);
})();
