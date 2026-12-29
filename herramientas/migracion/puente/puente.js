// Puente: ofrece en el navegador las mismas funciones que Scriptable daba a las páginas (nsSave, nsOpen, nsVoz…).
// Así las páginas de inglés y matemáticas funcionan sin tocarlas mientras se migran por partes.
(() => {
  const VOCES = "ns-voces-1", MAX = 14, ANTES = 6, fallos = window.nsErr = [];
  const pide = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) });

  // ---- Partidas: IndexedDB. «partida» tiene la de ahora; «copia», una por día y asignatura
  const abre = () => { const r = indexedDB.open("nextstop", 1); r.onupgradeneeded = () => { r.result.createObjectStore("partida"); r.result.createObjectStore("copia") }; return pide(r) };
  let bd; const base = () => bd ??= abre();
  const lee = async (t, k) => pide((await base()).transaction(t).objectStore(t).get(k));
  const vale = t => { try { const o = JSON.parse(t); return o && typeof o === "object" && !Array.isArray(o) } catch { return false } };
  const dia = () => new Date().toLocaleDateString("sv");
  // La partida anterior pasa a la copia en la misma transacción: o se guardan las dos cosas o ninguna
  // `nuevas` es { en: texto, ma: texto }: las dos asignaturas entran en la misma transacción. Un texto vacío quita la partida.
  // Con `motivo` guarda siempre copia de lo que había, también si no había nada (""), y devuelve cómo se llama cada copia
  async function guarda(nuevas, motivo) {
    const K = Object.keys(nuevas), copias = {};
    for (const k of K) if (!(motivo && nuevas[k] === "") && !vale(nuevas[k])) throw Error("La partida no es válida");
    const t = (await base()).transaction(["partida", "copia"], "readwrite"), P = t.objectStore("partida"), C = t.objectStore("copia");
    const fin = new Promise((ok, no) => { t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error || Error("No se ha podido guardar")) });
    const pido = !mando; let cuenta = null;
    try { const v = await pide(P.get("ventana"));
      // Sin el mando se pide aquí. Si ya se había leído la partida, solo vale si nadie la ha tocado desde entonces
      if (mando ? v !== YO : leida && (v !== leida.ventana || await pide(P.get("en")) !== leida.en || await pide(P.get("ma")) !== leida.ma)) throw deOtra();
      if (pido) P.put(YO, "ventana");
      if (motivo?.startsWith(VOLVER)) { cuenta = { ...await pide(P.get("vueltas")) }; for (const k of K) cuenta[k] = (cuenta[k] || 0) + 1; P.put(cuenta, "vueltas") }
      for (const k of K) {
      const antes = await pide(P.get(k)) || "", id = `${k}|${motivo || dia()}`;
      if (antes !== nuevas[k] && (motivo || antes && !(await pide(C.getKey(id))))) { C.put(antes, id); if (motivo) copias[k] = id }
      const todas = (await pide(C.getAllKeys())).filter(x => x.startsWith(k + "|")), hora = x => x.slice(-24);
      todas.filter(x => /^..\|\d{4}-/.test(x)).sort().slice(0, -MAX).forEach(x => C.delete(x));
      todas.filter(x => /^..\|antes de /.test(x)).sort((x, y) => hora(x) < hora(y) ? -1 : 1).slice(0, -ANTES).forEach(x => C.delete(x));
      if (nuevas[k]) P.put(nuevas[k], k); else P.delete(k);
    } } catch (e) { fin.catch(() => {}); try { t.abort() } catch {} throw e }   // sin esto quedaría guardada solo una asignatura
    await fin; if (cuenta) { vueltas = cuenta; sello = `${YO}.${++sellos}` } firma(); if (pido && !mando) { mando = true; canal?.postMessage({ manda: YO }) } return copias;
  }
  const partida = { en: null, ma: null }, cola = {}, sin = new Set();   // sin: asignaturas cuyo último cambio no se ha podido guardar
  let ultimo = Promise.resolve(), quieta = 0;   // 1: tras traer una partida, la página que se acaba de cerrar ya no puede pisarla. 2: hay un cambio grande a medias
  let tarde = {};                                   // lo que llega con un cambio a medias: se descarta si sale bien y se guarda si falla
  // Lo que no se puede guardar queda también en sessionStorage, que tiene su propio espacio y aguanta una recarga. Al abrir se suma a la partida
  // Va con el número de veces que se ha vuelto a una copia: si al sumarlo ese número ya es otro, es de antes de la copia y se descarta,
  // aunque la ventana estuviera dormida o el mensaje ya viniera de camino
  const VOLVER = "antes de volver"; let vueltas = {};
  const SIN = "ns-sin-", aparta = k => { sin.add(k); try { sessionStorage.setItem(SIN + k, `${vueltas[k] || 0}|${partida[k]}`) } catch {} }, hecho = k => { sin.delete(k); try { sessionStorage.removeItem(SIN + k) } catch {} acusa() };
  const deOtra = () => Object.assign(Error("Next Stop está abierto en otra ventana"), { ajena: true });
  const apunta = k => { if (cola[k]) return; cola[k] = 1; ultimo = ultimo.then(() => { cola[k] = 0; if (ajena) throw deOtra(); return partida[k] && guarda({ [k]: partida[k] }) }).then(() => { hecho(k); avisaSin() }, e => { aparta(k); if (e?.ajena) return cede(); fallos.push("guardar " + k + ": " + e); avisaSin() }) };
  window.nsSave = {};
  for (const k of ["en", "ma"]) Object.defineProperty(window.nsSave, k, { enumerable: true, get: () => partida[k], set: v => { if (typeof v !== "string" || !v || v === partida[k] || ajena) return; if (quieta) { if (quieta === 2) tarde[k] = v; return } partida[k] = v; apunta(k) } });
  window.nsState = () => JSON.stringify(window.nsSave);

  // ---- Dos ventanas: cada una tiene la partida entera en memoria, así que la que guardara la última borraría lo de la otra.
  // Manda la última que se abre. Su nombre queda en la base y `guarda` lo mira en la misma transacción: la anterior ya no puede escribir
  // aunque no se haya enterado. Por el canal, la anterior se entera, pasa lo que tuviera sin guardar y pone el cartel
  const YO = Date.now().toString(36) + Math.random().toString(36).slice(2), canal = window.BroadcastChannel ? new BroadcastChannel("nextstop") : null;
  let ajena = false, mando = false, leida = null, llega = null, debe = [], abre1; const abierta = new Promise(ok => { abre1 = ok });
  // Las páginas escriben además en localStorage por su cuenta, y al abrirse suman lo que haya ahí. La que manda deja su firma al lado:
  // si la firma es de otra, esa escritura se descarta, aunque esta ventana aún no se haya enterado. Sin el mando (no hay espacio)
  // se puede escribir mientras la firma siga siendo la que había al abrir. Volver a una copia estrena firma: lo que tengan las demás ya no vale
  const LOCAL = { en: "nextstop", ma: "nsmates" }, FIRMA = "ns-ventana", pon = Storage.prototype.setItem, firmada = () => { try { return localStorage.getItem(FIRMA) } catch { return null } };
  let sello = YO, sellos = 0; const firma = () => { if (firmada() !== sello) try { pon.call(localStorage, FIRMA, sello) } catch { try { localStorage.removeItem(FIRMA) } catch {} } };
  let deAntes = firmada();
  const mia = () => { const f = firmada(); return !ajena && (!f || f === sello || !mando && f === deAntes) };
  Storage.prototype.setItem = function (k, v) { if (this === localStorage && Object.values(LOCAL).includes(k) && !mia()) return; return pon.call(this, k, v) };
  if (canal) canal.onmessage = async ({ data: m }) => {
    if (m?.lista === YO) { if (llega) llega(m);
      // Ya se había abierto con la partida antigua: se queda con lo recibido, sin contar con que la otra siga ahí, y se vuelve a abrir
      else { await fila; await calma(); if (ajena) return; if (suma(m.sin, m.vueltas, m.de)) { quieta = 1; await calma(); location.reload() } else acusa() } }
    if (m?.tengo?.includes(YO)) { for (const k of [...sin]) hecho(k); cede() }                       // lo pendiente ya está en la otra
    if (m?.vuelve && ajena) { for (const k of m.vuelve) hecho(k); cede() }                          // se ha elegido una copia: lo pendiente de antes ya no vale
    // Dos ventanas que se abren a la vez se cruzan los avisos: solo se para la que ya no figura en la base,
    // y se mira cuando esta ha terminado de pedir el mando: antes, las dos podrían darse por relevadas.
    // Lo pendiente va a la que manda ahora, no a la del aviso, y se repite con cada relevo hasta que alguna confirme que lo tiene
    if (m?.manda && m.manda !== YO) { await abierta; await fila; await calma(); const v = await lee("partida", "ventana").catch(() => null) || m.manda; if (v === YO) return; ajena = true; canal.postMessage({ lista: v, de: YO, sin: Object.fromEntries([...sin].map(k => [k, partida[k]])), vueltas }); cede() }
  };
  const calma = async () => { for (let u; u !== ultimo;) { u = ultimo; await u } };
  // Suma lo que otra ventana no pudo guardar y dice si ha cambiado algo. `debe` son las ventanas que esperan la confirmación:
  // borran su respaldo al recibirla, así que solo se manda cuando ya no queda nada por guardar
  const suma = (s, de1, de) => { let cambia = false, bien = true;
    for (const k in s) try { if ((de1?.[k] || 0) !== (vueltas[k] || 0)) { if (!sin.has(k) && !cola[k]) hecho(k); continue } const hay = partida[k] ? JSON.parse(partida[k]) : null, o = une(k, hay, JSON.parse(s[k])); if (hay && igual(hay, o)) { if (!sin.has(k) && !cola[k]) hecho(k); continue } partida[k] = JSON.stringify(o); aparta(k); apunta(k); cambia = true } catch (e) { bien = false; fallos.push("sumar lo pendiente: " + e) }
    if (de && bien) debe.push(de); return cambia };
  const acusa = () => { if (debe.length && !sin.size) { canal.postMessage({ tengo: debe }); debe = [] } };
  // Toma el mando y lee la partida. Si no se puede escribir, la app se abre igual, avisa y lo vuelve a intentar con cada guardado;
  // la otra ventana, si la hay, no se entera y sigue mandando
  async function empieza() {
    let otras = 0; const suman = []; try { otras = (await navigator.locks.query()).held.filter(l => l.name === "ns-ventana").length; navigator.locks.request("ns-ventana", { mode: "shared" }, () => new Promise(() => {})) } catch {}
    const fin = new Promise(ok => { llega = m => { suman.push(m); if (new Set(suman.map(x => x.de)).size >= otras) ok() } });
    try { await guarda({}).finally(abre1); if (canal && otras) await Promise.race([fin, new Promise(ok => setTimeout(ok, 700))]) } catch (e) { fallos.push("tomar el mando: " + e) }   // una ventana dormida no contesta: no se la espera más
    // Se siguen apartando los mensajes hasta tener leídos la partida y `vueltas`. De ahí a sumarlos no puede haber ninguna espera:
    // con `vueltas` vacío, lo pendiente parecería anterior a una copia, se descartaría y se confirmaría
    const P = (await base()).transaction("partida").objectStore("partida"), [v, en, ma, vu] = await Promise.all(["ventana", "en", "ma", "vueltas"].map(k => pide(P.get(k))));
    llega = null; if (!mando) leida = { ventana: v, en, ma }; partida.en = en || null; partida.ma = ma || null; vueltas = vu || {};
    const mio = {}, suyas = {}; for (const k of ["en", "ma"]) try { const t = /^(\d+)\|(.+)$/s.exec(sessionStorage.getItem(SIN + k)); if (t) { suyas[k] = +t[1]; mio[k] = t[2] } } catch {}
    suma(mio, suyas); for (const m of suman) suma(m.sin, m.vueltas, m.de); acusa();
  }
  const BOTON = "font:700 18px/1.2 Gabarito,system-ui,sans-serif;min-height:54px;padding:13px 22px;border:0;border-radius:18px;background:#ffb81c;color:#17202e;box-shadow:0 5px 0 #b98500;cursor:pointer;touch-action:manipulation";
  function cede() {
    ajena = true; const estado = sin.size ? "Lo último que has hecho aquí está sin guardar. Si sigues en esta, se sumará a tu progreso." : "Lo que llevabas está guardado.";
    const ya = document.getElementById("nsotra"); if (ya) { ya.querySelector("span").textContent = estado; return } const d = document.createElement("dialog"); d.id = "nsotra"; d.setAttribute("aria-labelledby", "nsotrat");
    d.style.cssText = "position:fixed;inset:0;box-sizing:border-box;width:100%;max-width:none;height:100dvh;max-height:none;margin:0;border:0;padding:calc(env(safe-area-inset-top,0px) + 70px) 24px 32px;background:#12162e;color:#fff;font:400 18px/1.4 Gabarito,system-ui,sans-serif;text-align:center";
    d.innerHTML = `<h2 id="nsotrat" style="font-size:31px;font-weight:900;line-height:1.05;margin:0 0 12px">Next Stop está abierto en otra ventana</h2><p style="max-width:34em;margin:0 auto 24px;color:#c9cee6">Aquí está en pausa para que una ventana no borre lo de la otra. <span>${estado}</span></p><button type="button" style="${BOTON}">Seguir en esta</button>`;
    d.oncancel = e => e.preventDefault(); d.querySelector("button").onclick = () => location.reload(); (document.body || document.documentElement).append(d); d.showModal();
  }
  // Al volver a una ventana dormida puede que ya mande otra
  const mira = async () => { if (document.visibilityState === "visible" && !ajena) { const v = await lee("partida", "ventana").catch(() => mando ? YO : leida?.ventana); if (v !== (mando ? YO : leida?.ventana)) return cede(); reintenta() } };

  // Si no se puede guardar (casi siempre, por falta de espacio) se dice y se puede reintentar. La respuesta sigue en memoria
  const reintenta = () => { if (sin.size) for (const k of sin) apunta(k); else if (!mando) ultimo = ultimo.then(() => mando || guarda({})).then(avisaSin, e => e?.ajena ? cede() : avisaSin()) };
  const avisaSin = () => barra("nssin", (sin.size || !mando) && { titulo: "No se ha podido guardar", texto: "Puede que falte espacio en el dispositivo. Libera un poco y reintenta antes de cerrar la app.", boton: "Reintentar", toca: reintenta, urge: true });
  // Avisos fijos arriba, uno debajo de otro. Se guardan para volver a ponerlos al cambiar de página
  const barras = {};
  function barra(id, b) {
    if (b) barras[id] = b; else delete barras[id];
    if (!document.body) return; let z = document.getElementById("nsbarras"); const L = Object.entries(barras); if (!L.length) return z?.remove();
    if (!z) { z = document.createElement("div"); z.id = "nsbarras"; z.style.cssText = "position:fixed;z-index:60;top:0;left:0;right:0;padding-top:env(safe-area-inset-top,0px);background:#12162e"; document.body.append(z) }
    for (const x of [...z.children]) if (!barras[x.id]) x.remove();
    for (const [id, b] of L) { let a = document.getElementById(id);
      if (!a) { a = document.createElement("div"); a.id = id; a.setAttribute("role", b.urge ? "alert" : "status"); z.append(a) }
      if (a.b === b) continue; a.b = b; a.style.cssText = `padding:12px 20px 14px;font:400 17px/1.35 Gabarito,system-ui,sans-serif;${b.urge ? "background:#ffb81c;color:#17202e" : "background:#2a3052;color:#fff"}`;
      a.innerHTML = `<b style="display:block;font-size:18px"></b><span></span>${b.parte === undefined ? "" : `<div aria-hidden="true" style="height:8px;margin-top:10px;border-radius:4px;background:#12162e;overflow:hidden"><div style="height:100%;width:${Math.round(b.parte * 100)}%;background:#ffb81c"></div></div>`}<div style="display:flex;gap:10px;margin-top:10px">${[b.boton, b.boton !== "Cerrar" && "Ocultar"].filter(Boolean).map((t, i) => `<button type="button" ${t === "Ocultar" ? "data-oculta" : "data-toca"} style="${BOTON};min-height:44px;padding:9px 18px;box-shadow:none;${t === "Ocultar" ? "background:none;color:inherit;border:2px solid" : b.urge ? "background:#12162e;color:#fff" : ""}">${t}</button>`).join("")}</div>`;
      a.querySelector("b").textContent = b.titulo; a.querySelector("span").textContent = b.texto || ""; const t = a.querySelector("[data-toca]"), o = a.querySelector("[data-oculta]"); if (t) t.onclick = b.toca; if (o) o.onclick = () => { barra(id); b.oculta?.() } }
  }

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
  const clon = o => JSON.parse(JSON.stringify(o)), llena = o => !!o && !!(o.lvl || o.xp || Object.keys(o.g || {}).length);
  const une = (k, a, b) => { const A = nsPartidas[k]; b = clon(b); return a ? A.merge({ ...A.blank(), ...clon(a) }, b) : { ...A.blank(), ...(A.up ? A.up(b) : b) } };
  const resume = o => o && { lvl: o.lvl || "", xp: o.xp || 0, lecciones: Object.values(o.g || {}).filter(x => x.st >= 3).length, dias: Object.values(o.days || {}).filter(Boolean).length, ep: o.ep || 0 };
  // Lee varios textos sin guardar nada. Devuelve, por asignatura, lo de aquí, lo que se trae y cómo quedará, y los que no valen con su motivo
  function prepara(textos) {
    const malos = [], L = { en: [], ma: [] }, planes = [];
    for (const { nombre, texto, error } of textos) try { if (error) throw Error(error); const { k, o } = lectura(texto); L[k].push(o) } catch (e) { malos.push({ nombre, motivo: e.message }) }
    for (const k of ["en", "ma"]) if (L[k].length) {
      const trae = L[k].reduce((a, b) => une(k, a, b), null), hay = partida[k] ? JSON.parse(partida[k]) : null, queda = une(k, hay, trae), eps = L[k].map(o => o.ep || 0);
      planes.push({ k, trae, aqui: resume(hay), viene: resume(trae), queda: resume(queda), ep: llena(hay) ? Math.sign((trae.ep || 0) - (hay.ep || 0)) : 0, epArchivos: new Set(eps).size > 1, antes: partida[k] });
    }
    return { planes, malos };
  }
  // Mismos datos, sin mirar el orden de las claves ni las listas vacías que añade la unión
  const limpia = v => { if (!v || typeof v !== "object") return v; if (Array.isArray(v)) return v.length ? v.map(x => limpia(x) ?? null) : undefined; const o = {}; for (const k of Object.keys(v).sort()) { const x = limpia(v[k]); if (x !== undefined) o[k] = x } return Object.keys(o).length ? o : undefined };
  const igual = (a, b) => JSON.stringify(limpia(a)) === JSON.stringify(limpia(b));
  // Un cambio grande va solo: espera a que acaben los guardados pendientes, congela la partida y comprueba que sigue siendo
  // la que se enseñó en el resumen (`antes`). Si no lo es, no guarda nada y lo dice (`cambio`) para volver a preguntar
  let fila = Promise.resolve();
  const aparte = (...a) => { const p = fila.then(() => aSolas(...a)); fila = p.catch(() => {}); return p };
  async function aSolas(antes, motivo, calcula) {
    if (ajena) throw Error("Next Stop está abierto en otra ventana");
    for (let u; u !== ultimo;) { u = ultimo; await u }
    const estaba = quieta; quieta = estaba || 2; tarde = {};
    try {
      for (const k in antes) if (antes[k] !== partida[k]) throw Object.assign(Error("Tu progreso ha cambiado mientras mirabas el resumen"), { cambio: true });
      const nuevas = await calcula(); if (!Object.keys(nuevas).length) { suelta(estaba); return {} }
      const copias = await guarda(nuevas, `${motivo} ${new Date().toISOString()}`);
      for (const k in nuevas) partida[k] = nuevas[k] || null;
      for (const k in nuevas) { local(k); hecho(k) } avisaSin(); if (motivo === VOLVER) canal?.postMessage({ vuelve: Object.keys(nuevas) });      // lo pendiente de antes ya no cuenta: volvería a sumarse al abrir
      for (const k in nuevas) delete tarde[k];                        // la otra asignatura no ha cambiado: lo suyo sí se guarda
      for (const k in tarde) { partida[k] = tarde[k]; apunta(k) } tarde = {}; quieta = 1;
      return copias;
    } catch (e) { suelta(estaba); if (e?.ajena) cede(); throw e }
  }
  const suelta = estaba => { quieta = estaba; const T = tarde; tarde = {}; for (const k in T) window.nsSave[k] = T[k] };
  const local = k => { try { partida[k] ? localStorage.setItem(LOCAL[k], partida[k]) : localStorage.removeItem(LOCAL[k]) } catch { try { localStorage.removeItem(LOCAL[k]) } catch {} } };
  const acepta = planes => aparte(Object.fromEntries(planes.map(p => [p.k, p.antes])), "antes de traer", () => { const nuevas = {};
    for (const { k, trae } of planes) { const hay = partida[k] ? JSON.parse(partida[k]) : null, o = une(k, hay, trae); if (!hay || !igual(hay, o)) nuevas[k] = JSON.stringify(o) }
    return nuevas });
  // Sin pantalla no hay a quien preguntar: si la partida cambia a mitad, se vuelve a unir con la nueva
  async function trae(texto) { for (let i = 0; ; i++) { const { planes, malos } = prepara([{ texto }]); if (malos.length) throw Error(malos[0].motivo); try { await acepta(planes); return planes[0].k } catch (e) { if (!e.cambio || i > 4) throw e } } }
  // Copias que se pueden recuperar, la más nueva primero
  async function copias() {
    const C = (await base()).transaction("copia").objectStore("copia"), [K, V] = await Promise.all([pide(C.getAllKeys()), pide(C.getAll())]);
    return K.map((id, i) => { const m = /^(en|ma)\|(antes de \w+ )?(.+)$/.exec(id); try { return m && { id, k: m[1], motivo: (m[2] || "").trim(), cuando: m[3], hay: V[i] ? resume(JSON.parse(V[i])) : null } } catch { return null } }).filter(Boolean).sort((a, b) => a.cuando < b.cuando ? 1 : -1);
  }
  const vuelve = (ids, antes = {}) => aparte(antes, VOLVER, async () => { const nuevas = {};
    for (const id of ids) { const t = await lee("copia", id); if (typeof t !== "string") throw Error("Esa copia ya no está"); nuevas[id.slice(0, 2)] = t }
    return nuevas });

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
    const I = await r.clone().json(); let n = 0, falta = 0; for (const a of I.archivos) if (!(await c.match("voces/" + a.f))) falta += a.bytes;
    const E = await navigator.storage?.estimate?.().catch(() => null); if (E?.quota && E.quota - E.usage < falta) throw Object.assign(Error("no caben las voces"), { lleno: falta });
    avisa?.(n, I.archivos.length);
    for (const a of I.archivos) {                              // lo ya descargado no se repite si se corta
      const u = "voces/" + a.f;
      if (!(await c.match(u))) { const x = await fetch(u); if (!x.ok) throw Error(a.f + " " + x.status); const b = await x.blob(); if (b.size !== a.bytes) throw Error(a.f + " incompleto"); await c.put(u, new Response(b)) }
      avisa?.(++n, I.archivos.length);
    }
    await c.put("voces/indice.json", r);
    for (const q of await c.keys()) { const f = new URL(q.url).pathname.split("/").pop(); if (f.endsWith(".bin") && !I.archivos.some(a => a.f === f)) await c.delete(q) }
    return window.nsVN = await voces();
  })().finally(() => bajando = null);
  // Lo mismo, contando en pantalla cómo va
  const mega = b => Math.ceil(b / 1e6) + " MB";
  async function ponVoces() {
    if (bajando) return; let calla = false; const oculta = () => { calla = true }, di = (titulo, texto, m) => calla && m.parte !== undefined || barra("nsvoces", { titulo, texto, ...m }), cierra = { boton: "Cerrar", toca: () => barra("nsvoces") }, otra = { boton: "Reintentar", toca: ponVoces };
    di("Bajando las voces", "Puedes seguir practicando. No cierres la app.", { parte: 0, oculta });
    setTimeout(() => document.getElementById("toast")?.setAttribute("hidden", ""));   // la página da aquí las instrucciones de Scriptable, que no valen
    try {
      await baja((n, de) => di("Bajando las voces", `${n} de ${de}. Puedes seguir practicando. No cierres la app.`, { parte: n / de, oculta }));
      const b = document.querySelector("[data-act=voz]"); if (b) { b.disabled = true; b.className = "alt"; b.textContent = "Voz natural: puesta" }
      di("Voces puestas", "Ya suenan también sin conexión.", cierra);
    } catch (e) {
      const lleno = e?.lleno || e?.name === "QuotaExceededError"; if (!lleno && navigator.onLine) fallos.push("voces: " + e);
      if (lleno) di("No caben las voces", `${e.lleno ? `Hacen falta unos ${mega(e.lleno)} libres. ` : ""}Libera espacio en el dispositivo y reintenta. Mientras, se usa la voz del sistema.`, otra);
      else di("Se ha cortado la descarga", "Lo que ya ha bajado se conserva. Comprueba la conexión y reintenta.", otra);
    }
  }
  // Si se han publicado grabaciones después de bajar las voces, se ofrecen: solo se baja lo que falta
  async function nuevas() {
    const r = await fetch("voces/indice.json", { cache: "no-cache" }); if (!r.ok) return;
    const F = (await r.json()).archivos.filter(a => !indice.archivos.some(b => b.f === a.f)); if (!F.length || bajando) return;
    barra("nsvoces", { titulo: "Hay voces nuevas", texto: `Ocupan ${mega(F.reduce((s, a) => s + a.bytes, 0))}. Las que ya tienes se quedan.`, boton: "Bajar", toca: ponVoces });
  }
  const b64 = u => { let s = ""; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s) };
  window.nsVoz = async K => {
    if (!window.nsVN || !indice) return null;
    const o = {}; await Promise.all(K.slice(0, 80).map(async k => { const x = Object.hasOwn(indice.claves, k) && indice.claves[k]; if (!x) return;
      try { const f = indice.archivos[x[0]].f, b = await (trozos[f] ??= caja().then(c => c.match("voces/" + f)).then(r => r.blob())); o[k] = b64(new Uint8Array(await b.slice(x[1], x[1] + x[2]).arrayBuffer())) } catch (e) { fallos.push("voz " + k + ": " + e) } }));
    return o;
  };

  // ---- Lo que las páginas piden con nsAsk: poner las voces o buscar versión. El dictado no se ofrece: la página pasa sola a escribir
  let ask = null;
  Object.defineProperty(window, "nsAsk", { get: () => ask, set: a => { ask = null; if (a?.voz) ponVoces(); else if (a?.busca) busca() } });
  window.nsCancel = window.nsPlanB = () => {};
  const busca = async () => { let e = 0; try { const r = await navigator.serviceWorker?.getRegistration(); if (r) { await r.update(); if (r.installing || r.waiting) e = window.nsV + 1 } } catch { e = -1 } window.nsEst = e; window.nsPinta?.() };

  // Una versión nueva se instala entera al lado de la que se usa y solo entra al abrir la app, antes de cargar nada: nunca se mezclan archivos de dos versiones
  // Si otra ventana estrena versión, esta sigue con su código antiguo: al cambiar de página se vuelve a abrir, para no mezclar las dos
  let vieja = false; if (navigator.serviceWorker?.controller) navigator.serviceWorker.addEventListener("controllerchange", () => { vieja = true });
  async function estrena() {
    const r = await navigator.serviceWorker?.getRegistration().catch(() => null); if (!r?.waiting || !navigator.serviceWorker.controller) return false;
    const cambia = new Promise(ok => { navigator.serviceWorker.oncontrollerchange = () => ok(true); setTimeout(() => ok(false), 4000) }); r.waiting.postMessage("entra"); return cambia;
  }

  // ---- Cambiar de página: igual que en Scriptable, se retiran los oyentes de la anterior
  let oyentes = []; const paginas = {};
  for (const t of [window, document]) { const a = t.addEventListener; t.addEventListener = function (n, f, o) { oyentes.push([t, n, f, o]); return a.call(t, n, f, o) } }
  const pagina = id => paginas[id] ??= fetch(`paginas/${id}.html`).then(r => { if (!r.ok) throw Error(id + " " + r.status); return r.text() }).catch(e => { paginas[id] = null; throw e });
  // document.open borra la cabecera de index.html: sin esto, Safari no ve ni el icono ni el manifiesto al añadir la app a la pantalla de inicio
  const cabecera = [...document.head.querySelectorAll("link,meta[name^=apple-]")].map(x => x.outerHTML).join("");
  let letras = [];
  window.nsOpen = async id => {
    if (vieja && !ajena) { await calma(); return location.reload() }
    const h = await pagina(id); if (ajena) return;
    if (id !== "hub") quieta = 0;
    window.nsStopEnglish?.(); window.nsStopEnglish = null; window.nsPinta = null;
    oyentes.forEach(([t, n, f, o]) => t.removeEventListener(n, f, o)); oyentes = [];
    try { history.replaceState(null, "", location.pathname) } catch {}
    document.open(); document.write(h.replace("<head>", () => "<head>" + cabecera)); document.close();
    letras.forEach(f => document.fonts.add(f)); scrollTo(0, 0);
    if (id === "hub") window.nsProgreso?.();
    document.addEventListener("visibilitychange", mira); for (const k in barras) barra(k, barras[k]);   // document.open quita los oyentes y vacía la página
  };

  window.nsPuente = { trae, prepara, acepta, copias, vuelve, resumen: k => resume(partida[k] ? JSON.parse(partida[k]) : null), baja, espera: () => ultimo, lee, exporta: k => partida[k], voces };
  (async () => {
    if (!(window.CSS && CSS.supports("color", "light-dark(#000,#fff)"))) throw Error("Hace falta iOS 17.5 o posterior");
    await empieza(); await ultimo; if (await estrena()) return location.reload();
    avisaSin();
    window.nsVN = await voces();
    letras = await Promise.all([["Gabarito", "400 900"], ["KM", "400"], ["KI", "400"], ["K2", "400"]].map(async ([n, w]) => new FontFace(n, await (await fetch(`letras/${n}.woff2`)).arrayBuffer(), { weight: w }).load()));
    navigator.serviceWorker?.register("sw.js"); navigator.storage?.persist?.();
    window.nsEst = 0; await window.nsOpen("hub"); if (indice) nuevas().catch(() => {});   // sin conexión no se dice nada
  })().catch(e => { fallos.push(String(e)); const d = document.getElementById("ns"); if (d) d.textContent = "No se ha podido abrir. Motivo: " + (e?.message || e) });
})();
