// node limites.mjs [CARPETA_DE_FUENTES] — comprueba leyendo el código que cada módulo del núcleo de inglés y del de matemáticas:
//   no toca la pantalla, el almacenamiento ni la red · usa solo nombres suyos o de los módulos que declara · no declara de más
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as acorn from 'acorn';
import { analyze } from 'eslint-scope';
const FUENTES = path.resolve(process.argv[2] || new URL('../../fuentes', import.meta.url).pathname);
const JS = new Set('Array Boolean Error Infinity Intl JSON Map Math NaN Number Object Promise RegExp Set String Symbol Date console isFinite isNaN parseFloat parseInt undefined'.split(' '));
// Solo se miran con typeof o existen también sin pantalla: calentar el corrector poco a poco, probar los datos desde Node
const PERMITIDO = { ingles: { corrector: 'window setTimeout module LEXICO PAS'.split(' '), otra: ['module', 'globalThis'] }, mates: { formulas: ['module', 'globalThis'], temario: ['module', 'globalThis'], pasos: ['module'], otra: ['module', 'globalThis'], dibujos: ['innerWidth'] } };
// Deuda conocida: explicar un fallo le pasa a diag.js la lección y la frase por variables compartidas, no como argumentos
const COMPARTE = { ingles: { diagnostico: 'kind2 CU CTX'.split(' ') }, mates: {} };
const nombres = src => { const g = analyze(acorn.parse(src, { ecmaVersion: 2024, ranges: true }), { ecmaVersion: 2022 }).globalScope; return { suyos: [...g.set.keys()], fuera: [...new Set(g.through.map(r => r.identifier.name))], escribe: g.through.filter(r => r.isWrite()).map(r => r.identifier.name) } };
let total = 0;
for (const asig of ['ingles', 'mates']) {
  const D = path.join(FUENTES, asig), { MODULOS, codigo, orden } = await import(pathToFileURL(path.join(D, 'nucleo.mjs'))), mal = [], mira = {};
  const pon = (m, src, donde) => { const n = nombres(src); for (const x of n.suyos) donde.set(x, m); (mira[m] ??= []).push(n) };
  const datos = new Map(), nucleo = new Map(), vistos = new Set();
  for (const [m, { datos: F = [] }] of Object.entries(MODULOS)) {
    for (const f of F) { if (vistos.has(f)) mal.push(`${f} está en dos módulos`); vistos.add(f); if (!orden.datos.includes(f)) mal.push(`${m}: index.html no carga ${f}`); pon(m, fs.readFileSync(path.join(D, f), 'utf8'), datos) }
    const c = codigo(m); if (c) pon(m, c, nucleo); if (!c && !F.length) mal.push(`${m}: no tiene archivos`);
    if (!!c !== orden.nucleo.includes(m)) mal.push(`${m}: ${c ? 'app.js no lo incluye' : 'app.js lo incluye y no existe'}`);
  }
  for (const f of fs.readdirSync(path.join(D, 'nucleo'))) if (!MODULOS[f.replace(/\.js$/, '')]) mal.push(`nucleo/${f} no está en MODULOS`);
  for (const m of orden.nucleo) if (!MODULOS[m]) mal.push(`app.js incluye ${m}, que no está en MODULOS`);
  for (const [m, { usa = [], da }] of Object.entries(MODULOS)) {
    const usados = new Set();
    for (const n of mira[m] || []) {
      for (const x of n.fuera) {
        const de = nucleo.get(x) || datos.get(x);      // el bloque de app.js tapa a los datos
        if (de) { if (de !== m) { usados.add(de); if (!usa.includes(de)) mal.push(`${m}: usa «${x}» de ${de} sin declararlo`) } }
        else if (!JS.has(x) && !PERMITIDO[asig][m]?.includes(x)) mal.push(`${m}: «${x}» no es del núcleo`);
      }
      for (const x of n.escribe) if ((nucleo.get(x) || datos.get(x) || m) !== m && !COMPARTE[asig][m]?.includes(x)) mal.push(`${m}: cambia «${x}», que es de otro módulo`);
    }
    for (const u of usa) if (!usados.has(u)) mal.push(`${m}: declara ${u} y no lo usa`);
    for (const x of da.split(' ')) if ((nucleo.get(x) || datos.get(x)) !== m) mal.push(`${m}: ofrece «${x}» y no es suyo`);
  }
  for (const x of mal) console.log('MAL  ', asig, x);
  console.log(mal.length ? `${mal.length} fallos en los límites de ${asig}` : `bien  límites del núcleo de ${asig}: ${Object.keys(MODULOS).length} módulos, ninguno toca la pantalla`);
  total += mal.length;
}
process.exit(total ? 1 : 0);
