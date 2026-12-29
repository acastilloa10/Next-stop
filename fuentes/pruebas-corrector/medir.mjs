// node medir.mjs            mide el corrector con todos los bancos y falla si algo empeora respecto a minimos.json
// node medir.mjs --guardar  apunta los resultados de hoy como nuevos mínimos
// DD=carpeta                mide otra versión del corrector (sin comparar)
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { cambios, parejas, tk } from './textos.mjs';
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
  const s = execFileSync(process.execPath, [aqui + 'textos.mjs', `${aqui}textos/${t}.json`], { encoding: 'utf8', env: { ...process.env, DD: D } }), k = s.match(/necesarios (\d+), detectados (\d+).*referencia (\d+).*sobran (\d+).*alarma (\d+) de (\d+)/).slice(1).map(Number);
  R[`textos ${t}`] = k[0] ? { total: k[0], detecta: k[1], exactas: k[2], falsas: k[3] } : { textos: k[5], falsas: k[3], 'con alarma': k[4] };
}
/* regresiones: cada una falla por separado, sin mínimos. «igual» no puede llevar correcciones firmes; «cambia» debe quedar exactamente así */
const Z = J('regresiones'), rotas = [];
for (const m of Z.igual) { const r = C(m, { nivel: 'B2' }); if (r.corregido !== m || firmes(r).length) rotas.push(`${m} → ${r.corregido}`) }
for (const [m, b] of Z.cambia) { const r = C(m, { nivel: 'B2' }); if (r.corregido !== b) rotas.push(`${m} → ${r.corregido} (se espera ${b})`) }
for (const m of Z.aviso) { const r = C(m, { nivel: 'B2' }); if (r.corregido !== m || !r.fallos.some(f => f.tipo === 'aviso')) rotas.push(`${m} (se espera un aviso sin cambiar el texto)`) }
/* el propio medidor: parejas uno a uno y límites */
const par = (a, b, c) => { const x = tk(a), r = cambios(x, tk(b)), m = cambios(x, tk(c)), q = parejas(r, m); return [r.length, q.de.filter(j => j >= 0).length, q.exactas, q.a.filter(i => i < 0).length].join() };
for (const [q, a, b, c, v] of [
  ['idéntico', 'He go home', 'He goes home', 'He goes home', '1,1,1,0'],
  ['un cambio ancho no vale por dos', 'a x b y c', 'a X b Y c', 'a Z c', '2,1,0,0'],
  ['un cambio pegado al de referencia sobra', 'a x y c', 'a X y c', 'a x Y c', '1,0,0,1'],
  ['una inserción pegada a otro cambio no lo detecta', 'a x c', 'a X c', 'a x q c', '1,0,0,1'],
  ['dos inserciones en el mismo punto', 'a c', 'a the c', 'a an c', '1,1,0,0'],
  ['inserción que también está en el cambio ancho', 'by car', 'by the car', 'by the cars', '1,1,0,0'],
  ['texto limpio tocado', 'a b c', 'a b c', 'a X c', '0,0,0,1'],
]) { const s = par(a, b, c); if (s !== v) rotas.push(`medidor, ${q}: ${s} (se espera ${v})`) }
const F = aqui + 'minimos.json'; if (process.argv[2] === '--guardar') fs.writeFileSync(F, JSON.stringify(R, null, 1) + '\n');
const V = process.env.DD || !fs.existsSync(F) ? {} : JSON.parse(fs.readFileSync(F, 'utf8')); let mal = 0;
for (const [k, x] of Object.entries(R)) { const v = V[k] || x, peor = x.detecta < v.detecta || x.exactas < v.exactas || x.falsas > v.falsas || x['con alarma'] > v['con alarma']; mal += peor; console.log(peor ? 'PEOR ' : 'bien ', k.padEnd(20), Object.entries(x).map(([a, b]) => `${a} ${b}`).join(' · ')) }
const nz = Z.igual.length + Z.cambia.length + Z.aviso.length; console.log(rotas.length ? 'PEOR ' : 'bien ', 'regresiones'.padEnd(20), `${nz} frases y 7 casos del medidor · rotas ${rotas.length}`); for (const x of rotas) console.log('   ', x);
process.exit(mal || rotas.length ? 1 : 0);
