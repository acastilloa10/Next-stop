// Puente: ofrece en el navegador las mismas funciones que Scriptable daba a las páginas (nsSave, nsOpen, nsVoz…).
// Así las páginas de inglés y matemáticas funcionan sin tocarlas mientras se migran por partes.
(() => {
  const VOCES = "ns-voces-1", MAX = 14, fallos = window.nsErr = [];
  const pide = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) });

  // ---- Partidas: IndexedDB. «partida» tiene la de ahora; «copia», una por día y asignatura
  const abre = () => { const r = indexedDB.open("nextstop", 1); r.onupgradeneeded = () => { r.result.createObjectStore("partida"); r.result.createObjectStore("copia") }; return pide(r) };
  let bd; const base = () => bd ??= abre();
  const lee = async (t, k) => pide((await base()).transaction(t).objectStore(t).get(k));
  const vale = t => { try { const o = JSON.parse(t); return o && typeof o === "object" && !Array.isArray(o) } catch { return false } };
  const dia = () => new Date().toLocaleDateString("sv");
  // La partida anterior pasa a la copia en la misma transacción: o se guardan las dos cosas o ninguna
  async function guarda(k, texto, motivo) {
    if (!vale(texto)) throw Error("La partida no es válida");
    const t = (await base()).transaction(["partida", "copia"], "readwrite"), P = t.objectStore("partida"), C = t.objectStore("copia");
    const fin = new Promise((ok, no) => { t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error || Error("No se ha podido guardar")) });
    const antes = await pide(P.get(k)), id = `${k}|${motivo || dia()}`;
    if (antes && antes !== texto && (motivo || !(await pide(C.getKey(id))))) C.put(antes, id);
    const viejas = (await pide(C.getAllKeys())).filter(x => x.startsWith(k + "|") && /^..\|\d{4}-/.test(x)).sort().slice(0, -MAX);
    viejas.forEach(x => C.delete(x));
    P.put(texto, k); return fin;
  }
  const partida = { en: null, ma: null }, cola = {};
  let ultimo = Promise.resolve();
  const apunta = k => { if (cola[k]) return; cola[k] = 1; ultimo = ultimo.then(() => { cola[k] = 0; return guarda(k, partida[k]) }).catch(e => fallos.push("guardar " + k + ": " + e)) };
  window.nsSave = {};
  for (const k of ["en", "ma"]) Object.defineProperty(window.nsSave, k, { enumerable: true, get: () => partida[k], set: v => { if (typeof v === "string" && v && v !== partida[k]) { partida[k] = v; apunta(k) } } });
  window.nsState = () => JSON.stringify(window.nsSave);

  // ---- Traer partidas: acepta los archivos de Scriptable y el código NS1. No sustituye: une con lo que haya
  const asignatura = o => o && typeof o === "object" && !Array.isArray(o) ? (o.sec && !o.u ? "ma" : o.u && o.srs ? "en" : null) : null;
  // Forma de cada dato conocido. Se comprueba entera antes de unir o guardar: un solo tipo malo rechaza el archivo.
  // null vale como «sin dato» (JSON convierte así un NaN) y las claves que no conocemos se conservan sin tocarlas
  const num = v => v === null || typeof v === "number" && Number.isFinite(v), txt = v => typeof v === "string", bool = v => [true, false, 0, 1].includes(v);
  const obj = v => !!v && typeof v === "object" && !Array.isArray(v), lista = f => v => Array.isArray(v) && v.every(f), mapa = f => v => obj(v) && Object.values(v).every(f);
  const con = (f, falta = []) => v => obj(v) && falta.every(k => k in v) && Object.keys(f).every(k => v[k] === undefined || f[k](v[k]));
  const NIV = { en: ["", "A0", "A1", "A2", "B1", "B2", "C1"], ma: ["", "L0", "L1", "L2", "L3", "L4", "L5"] }, fecha = con({ t: num }), par = v => Array.isArray(v) && v.length === 2 && v.every(num);
  const COMUN = { xp: num, ep: num, lt: num, gt: num, goal: num, pick: num, best: num, snd: bool, place: obj, av: con({ on: bool, h: num, m: num, t: num }), vf: obj, cl: mapa(con({ t: num, r: num })), rt: mapa(num), pend: obj,
    g: mapa(con({ st: num, s: num }, ["st"])), srs: mapa(con({ b: num, d: num, t: num }, ["b", "d"])), days: mapa(num), exam: mapa(num), log: lista(con({ t: num, k: txt, ok: bool }, ["t", "k"])) };
  const FORMA = {
    en: { ...COMUN, u: mapa(con({ r: mapa(num), t: num })), read: mapa(num), t: mapa(num), fuera: mapa(num), tp: mapa(num), pag: mapa(fecha), esc: mapa(fecha), red: mapa(fecha), lee: mapa(fecha), con: mapa(fecha), hsv: mapa(fecha),
      hist: mapa(con({ f: Array.isArray, b: num }, ["f"])), voz: con({ k: mapa(par) }), attempts27: lista(fecha), rounds27: Array.isArray, stars27: Array.isArray },
    ma: { ...COMUN, sec: mapa(con({ p: num, t: num })), rec: mapa(num), vok: mapa(num), ps: mapa(num) } };
  function revisa(k, o) {
    for (const c in FORMA[k]) if (o[c] === null && c !== "place") delete o[c];
    for (const c in FORMA[k]) if (o[c] !== undefined && o[c] !== null && !FORMA[k][c](o[c])) throw Error(`La partida tiene un dato que no es válido (${c})`);
    if (o.lvl === null) delete o.lvl;
    if (o.lvl !== undefined && !NIV[k].includes(o.lvl)) throw Error("La partida tiene un nivel que no existe");
  }
  function lectura(texto) {
    texto = String(texto).trim();
    let o; try {
      if (texto.startsWith("NS1.")) texto = new TextDecoder().decode(Uint8Array.from(atob(texto.slice(4).replace(/\s+/g, "")), c => c.charCodeAt(0)));
      o = JSON.parse(texto);
    } catch { throw Error("El archivo está dañado o incompleto") }
    const k = asignatura(o); if (!k) throw Error("No es una partida de Next Stop"); revisa(k, o); return { k, o };
  }
  async function trae(texto) {
    const { k, o } = lectura(texto), A = nsPartidas[k]; await ultimo;
    const hay = partida[k] && JSON.parse(partida[k]), nueva = JSON.stringify(hay ? A.merge({ ...A.blank(), ...hay }, o) : { ...A.blank(), ...o });
    await guarda(k, nueva, "antes de traer " + new Date().toISOString()); partida[k] = nueva;
    try { localStorage.setItem(k === "en" ? "nextstop" : "nsmates", nueva) } catch {}
    return k;
  }

  // ---- Voces: archivos binarios en caché. Se lee solo el trozo de cada frase
  let indice, bajando; const trozos = {};
  const caja = () => caches.open(VOCES);
  async function voces() {
    const c = await caja(), r = await c.match("voces/indice.json"); if (!r) return 0;
    const I = await r.json(); for (const a of I.archivos) if (!(await c.match("voces/" + a.f))) return 0;
    indice = I; return Object.keys(I.claves).length;
  }
  const baja = avisa => bajando ??= (async () => {
    const c = await caja(), r = await fetch("voces/indice.json", { cache: "no-cache" }); if (!r.ok) throw Error("voces " + r.status);
    const I = await r.clone().json(); let n = 0;
    for (const a of I.archivos) {                              // lo ya descargado no se repite si se corta
      const u = "voces/" + a.f;
      if (!(await c.match(u))) { const x = await fetch(u); if (!x.ok) throw Error(a.f + " " + x.status); const b = await x.blob(); if (b.size !== a.bytes) throw Error(a.f + " incompleto"); await c.put(u, new Response(b)) }
      avisa?.(++n, I.archivos.length);
    }
    await c.put("voces/indice.json", r);
    for (const q of await c.keys()) { const f = new URL(q.url).pathname.split("/").pop(); if (f.endsWith(".bin") && !I.archivos.some(a => a.f === f)) await c.delete(q) }
    return window.nsVN = await voces();
  })().finally(() => bajando = null);
  const b64 = u => { let s = ""; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s) };
  window.nsVoz = async K => {
    if (!window.nsVN || !indice) return null;
    const o = {}; await Promise.all(K.slice(0, 80).map(async k => { const x = Object.hasOwn(indice.claves, k) && indice.claves[k]; if (!x) return;
      try { const f = indice.archivos[x[0]].f, b = await (trozos[f] ??= caja().then(c => c.match("voces/" + f)).then(r => r.blob())); o[k] = b64(new Uint8Array(await b.slice(x[1], x[1] + x[2]).arrayBuffer())) } catch (e) { fallos.push("voz " + k + ": " + e) } }));
    return o;
  };

  // ---- Lo que las páginas piden con nsAsk: poner las voces o buscar versión. El dictado no se ofrece: la página pasa sola a escribir
  let ask = null;
  Object.defineProperty(window, "nsAsk", { get: () => ask, set: a => { ask = null; if (a?.voz) baja().catch(e => fallos.push(String(e))); else if (a?.busca) busca() } });
  window.nsCancel = window.nsPlanB = () => {};
  const busca = async () => { let e = 0; try { const r = await navigator.serviceWorker?.getRegistration(); if (r) { await r.update(); if (r.installing || r.waiting) e = window.nsV + 1 } } catch { e = -1 } window.nsEst = e; window.nsPinta?.() };

  // ---- Cambiar de página: igual que en Scriptable, se retiran los oyentes de la anterior
  let oyentes = []; const paginas = {};
  for (const t of [window, document]) { const a = t.addEventListener; t.addEventListener = function (n, f, o) { oyentes.push([t, n, f, o]); return a.call(t, n, f, o) } }
  const pagina = id => paginas[id] ??= fetch(`paginas/${id}.html`).then(r => { if (!r.ok) throw Error(id + " " + r.status); return r.text() }).catch(e => { paginas[id] = null; throw e });
  let letras = [];
  window.nsOpen = async id => {
    const h = await pagina(id);
    window.nsStopEnglish?.(); window.nsStopEnglish = null; window.nsPinta = null;
    oyentes.forEach(([t, n, f, o]) => t.removeEventListener(n, f, o)); oyentes = [];
    try { history.replaceState(null, "", location.pathname) } catch {}
    document.open(); document.write(h); document.close();
    letras.forEach(f => document.fonts.add(f)); scrollTo(0, 0);
  };

  window.nsPuente = { trae, baja, espera: () => ultimo, lee, exporta: k => partida[k], voces };
  (async () => {
    if (!(window.CSS && CSS.supports("color", "light-dark(#000,#fff)"))) throw Error("Hace falta iOS 17.5 o posterior");
    for (const k of ["en", "ma"]) partida[k] = (await lee("partida", k)) || null;
    window.nsVN = await voces();
    letras = await Promise.all([["Gabarito", "400 900"], ["KM", "400"], ["KI", "400"], ["K2", "400"]].map(async ([n, w]) => new FontFace(n, await (await fetch(`letras/${n}.woff2`)).arrayBuffer(), { weight: w }).load()));
    navigator.serviceWorker?.register("sw.js"); navigator.storage?.persist?.();
    window.nsEst = 0; await window.nsOpen("hub");
  })().catch(e => { fallos.push(String(e)); const d = document.getElementById("ns"); if (d) d.textContent = "No se ha podido abrir. Motivo: " + (e?.message || e) });
})();
