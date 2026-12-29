// node fuentes/prueba.mjs SALIDA — abre NextStop.js con su propio descompresor de JavaScript, como en el iPhone, y lo compara con las páginas sueltas
import fs from 'node:fs';
const D = process.argv[2], js = fs.readFileSync(`${D}/NextStop.js`, 'utf8'), lee = f => fs.readFileSync(`${D}/${f}.html`, 'utf8');
const lista = n => { const a = js.indexOf(`const ${n} = [`); return [...js.slice(a, js.indexOf('].join("");', a)).matchAll(/"([^"]*)"/g)].map(m => m[1]).join('') };
const datos = lista('DATA'), u = Buffer.from(datos, 'base64'), i = js.indexOf('function un(d,N)');
const un = new Function(js.slice(i, js.indexOf('\nsetTimeout(', i)) + ';return un')();
const P = JSON.parse(new TextDecoder().decode(un(u.subarray(8, 8 + u.readUInt32LE(0)), u.readUInt32LE(4))));
const pruebas = {
  'la página de inglés es la misma': P.en === lee('ingles'),
  'la página de matemáticas es la misma': P.ma === lee('mates'),
  'la portada es la misma': Buffer.from(lista('HUB'), 'base64').toString() === lee('portada'),
  'el control de pegado incompleto cuadra': +/const PARTS = (\d+);/.exec(js)[1] === datos.length,
  'el script es JavaScript válido': (() => { new (Object.getPrototypeOf(async function () {}).constructor)(js); return true })(),
};
let mal = 0; for (const [n, ok] of Object.entries(pruebas)) { console.log(ok ? 'bien ' : 'MAL  ', n); mal += !ok }
process.exit(mal ? 1 : 0);
