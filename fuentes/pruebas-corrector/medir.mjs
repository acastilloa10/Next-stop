// node medir.mjs            mide el corrector con todos los bancos y falla si algo empeora respecto a minimos.json
// node medir.mjs --guardar  apunta los resultados de hoy como nuevos mínimos
// DD=carpeta                mide otra versión del corrector (sin comparar)
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const aqui = new URL('.', import.meta.url).pathname, D = process.env.DD || aqui + '../ingles/data';
const C = new Function(['diccionario', 'lexico', 'gramatica', 'tablas', 'corrector'].map(f => fs.readFileSync(`${D}/${f}.js`, 'utf8')).join('\n') + ';return CORRIGE')();
const J = f => JSON.parse(fs.readFileSync(`${aqui}frases/${f}.json`, 'utf8')), firmes = r => r.fallos.filter(f => f.tipo !== 'aviso');
const limpia = x => x.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim(), R = {};
for (const n of [1, 2, 3, 4, 5]) {
  const M = J(`${n}-mal`).flatMap(x => x.p ? x.p.filter(p => p.f).map(p => ({ ...p, n: x.n })) : [x]);
  let detecta = 0, exactas = 0; for (const x of M) { const r = C(x.m, { nivel: x.n }); detecta += firmes(r).length > 0; exactas += limpia(r.corregido) === limpia(x.b) }
  R[`frases ${n}`] = { total: M.length, detecta, exactas };
  if (n < 5) { const B = J(`${n}-bien`).map(b => typeof b === 'string' ? b : b.b || b.m); R[`frases correctas ${n}`] = { total: B.length, falsas: B.filter(b => firmes(C(b, { nivel: 'B1' })).length).length } }
}
for (const t of ['a', 'b', 'c', 'd', 'limpios-1', 'limpios-2']) {
  const s = execFileSync(process.execPath, [aqui + 'textos.mjs', `${aqui}textos/${t}.json`], { encoding: 'utf8', env: { ...process.env, DD: D } }), k = s.match(/necesarios (\d+), detectados (\d+).*referencia (\d+).*sobran (\d+)/).slice(1).map(Number);
  R[`textos ${t}`] = k[0] ? { total: k[0], detecta: k[1], exactas: k[2], falsas: k[3] } : { falsas: k[3] };
}
const F = aqui + 'minimos.json'; if (process.argv[2] === '--guardar') fs.writeFileSync(F, JSON.stringify(R, null, 1) + '\n');
const V = process.env.DD || !fs.existsSync(F) ? {} : JSON.parse(fs.readFileSync(F, 'utf8')); let mal = 0;
for (const [k, x] of Object.entries(R)) { const v = V[k] || x, peor = x.detecta < v.detecta || x.exactas < v.exactas || x.falsas > v.falsas; mal += peor; console.log(peor ? 'PEOR ' : 'bien ', k.padEnd(20), Object.entries(x).map(([a, b]) => `${a} ${b}`).join(' · ')) }
process.exit(mal ? 1 : 0);
