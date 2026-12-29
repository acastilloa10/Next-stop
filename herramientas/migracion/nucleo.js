// Comprueba que el temario y los correctores funcionan sin pantalla: node nucleo.js CARPETA_CONSTRUIDA
// Es la prueba de que se pueden separar en módulos. Recorta las páginas por marcas de texto y las ejecuta sin document ni window.
const fs = require("fs"), vm = require("vm"), path = require("path"), assert = require("assert");
const pag = id => fs.readFileSync(path.join(process.argv[2], "paginas", id + ".html"), "utf8").split("\n");
const busca = (L, f) => { const i = L.findIndex(f); assert(i >= 0, "no encuentro una marca"); return i };
const corre = (src, fin) => JSON.parse(vm.runInContext(`JSON.stringify((()=>{${src}\n;return ${fin}})())`, vm.createContext({})));

const en = pag("en"), a = busca(en, l => l.startsWith("const LV =")), z = busca(en, l => l.startsWith("const $ =")) - 1;   // la línea de antes abre el bloque de pantalla
const e = corre(en.slice(a, z).join("\n"), `({unidades:UNITS.length,ejercicios:UNITS.flatMap(u=>u.ex).length,examenes:Object.keys(EXAMS),igual:same("I'm tired",["I am tired."]),distinto:same("I am tall",["I am tired."]),redaccion:CORRIGE("She go to school yesterday. I have 30 years.").corregido})`);
assert.deepStrictEqual(e, { unidades: 74, ejercicios: 1241, examenes: ["A1", "A2", "B1", "B2", "C1"], igual: true, distinto: false, redaccion: "She went to school yesterday. I am 30 years old." });
console.log("ok    inglés sin pantalla:", JSON.stringify(e));

const ma = pag("ma"), b = busca(ma, l => l.startsWith("// ---- Fórmulas")), y = busca(ma, l => l === "{");
const m = corre(ma.slice(b, y).join("\n"), "({unidades:UNITS.length,porNivel:LV.map(l=>UNITS.filter(u=>u.l===l).length)})");
assert.deepStrictEqual(m, { unidades: 96, porNivel: [12, 14, 22, 22, 14, 12] });
console.log("ok    matemáticas sin pantalla:", JSON.stringify(m));
