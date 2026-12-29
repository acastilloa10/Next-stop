// Comprueba que el temario de matemáticas funciona sin pantalla: node nucleo.js CARPETA_CONSTRUIDA
// Recorta la página por marcas de texto y la ejecuta sin document ni window. Se sustituirá al separar matemáticas (T7), como ya se ha hecho con inglés (fuentes/prueba-nucleo.mjs).
const fs = require("fs"), vm = require("vm"), path = require("path"), assert = require("assert");
const pag = id => fs.readFileSync(path.join(process.argv[2], "paginas", id + ".html"), "utf8").split("\n");
const busca = (L, f) => { const i = L.findIndex(f); assert(i >= 0, "no encuentro una marca"); return i };
const corre = (src, fin) => JSON.parse(vm.runInContext(`JSON.stringify((()=>{${src}\n;return ${fin}})())`, vm.createContext({})));

const ma = pag("ma"), b = busca(ma, l => l.startsWith("// ---- Fórmulas")), y = busca(ma, l => l === "{");
const m = corre(ma.slice(b, y).join("\n"), "({unidades:UNITS.length,porNivel:LV.map(l=>UNITS.filter(u=>u.l===l).length)})");
assert.deepStrictEqual(m, { unidades: 96, porNivel: [12, 14, 22, 22, 14, 12] });
console.log("ok    matemáticas sin pantalla:", JSON.stringify(m));
