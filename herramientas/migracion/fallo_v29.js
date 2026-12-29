// Reproduce una pérdida de progreso de la V29 con un sistema de archivos simulado: node fallo_v29.js NextStop.js
// Ejecuta las líneas reales de lectura y escritura (BOX, read, write). No toca ningún archivo.
const s = require("fs").readFileSync(process.argv[2], "utf8"), i = s.indexOf("const BOX = {"), z = s.indexOf("// Aviso diario", i), assert = require("assert");
const Asin = Object.getPrototypeOf(async () => {}).constructor, D = { "NextStop-partida.json": '{"xp":900}', "NextStop-copia.json": '{"xp":880}' };
const sesion = (falla, nueva) => new Asin("fm", "at", "todo", s.slice(i, z) + ";const inicio=BOX.en.saved;write(todo);return inicio")(
  { fileExists: f => f in D, readString: f => { if (falla) throw Error("iCloud no disponible"); return D[f] }, writeString: (f, t) => { D[f] = t } }, n => n, JSON.stringify({ en: nueva, ma: null }));
(async () => {
  assert.equal(await sesion(true, '{"xp":0}'), null); assert.equal(D["NextStop-partida.json"], '{"xp":0}'); console.log("1. No se puede leer ningún archivo: empieza de cero y sustituye la partida", D);
  await sesion(false, '{"xp":5}'); assert(!Object.values(D).some(x => /900|880/.test(x))); console.log("2. En la sesión siguiente se sustituye también la copia", D);
})();
