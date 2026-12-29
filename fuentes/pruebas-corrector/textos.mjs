// node textos.mjs BANCO.json [v] : corrige textos enteros y los compara con la corrección de referencia.
// Cuenta también puntos, comas y mayúsculas, que es donde fallan los textos escritos deprisa.
// DD=carpeta para medir otra versión del corrector (por defecto, ../ingles/data)
import fs from 'node:fs';
const D = process.env.DD || new URL('../ingles/data/', import.meta.url).pathname;
const CORRIGE = new Function(['diccionario', 'lexico', 'gramatica', 'tablas', 'corrector'].map(f => fs.readFileSync(`${D}/${f}.js`, 'utf8')).join('\n') + ';return CORRIGE')();
const J = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), V = process.argv[3];
const tk = s => s.replace(/[’]/g, "'").replace(/([.,;:!?"()])/g, ' $1 ').trim().split(/\s+/);
function cambios(a, b) { // tramos distintos entre a y b: [desde, hasta, texto nuevo]
  const n = a.length, m = b.length, d = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const E = []; let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { i++; j++; continue }
    const i0 = i, j0 = j; while ((i < n || j < m) && !(i < n && j < m && a[i] === b[j])) { if (j < m && (i === n || d[i][j + 1] >= d[i + 1][j])) j++; else i++ }
    E.push([i0, i, b.slice(j0, j).join(' ')]);
  } return E;
}
let G = 0, H = 0, X = 0, S = 0, P = 0, palabras = 0;
for (const t of J) {
  const R = CORRIGE(t.mal, { nivel: t.n }), a = tk(t.mal), ref = cambios(a, tk(t.bien)), mio = cambios(a, tk(R.corregido)), falta = [], sobra = [];
  palabras += a.length;
  for (const e of ref) { G++; const c = mio.find(x => x[0] <= e[1] && x[1] >= e[0] && (x[0] < e[1] || x[1] > e[0] || x[0] === e[0])); if (c) { H++; if (mio.some(x => x[0] === e[0] && x[1] === e[1] && x[2] === e[2])) X++; else falta.push(`~ ${a.slice(e[0], e[1]).join(' ') || '∅'} → ${e[2] || '∅'}`) } else falta.push(`✗ ${a.slice(Math.max(0, e[0] - 2), e[0]).join(' ')} [${a.slice(e[0], e[1]).join(' ')}→${e[2] || '∅'}] ${a.slice(e[1], e[1] + 2).join(' ')}`) }
  for (const x of mio) if (!ref.some(e => x[0] <= e[1] && x[1] >= e[0])) { S++; sobra.push(`[${a.slice(x[0], x[1]).join(' ')}→${x[2] || '∅'}] tras «${a.slice(Math.max(0, x[0] - 2), x[0]).join(' ')}»`) }
  if (!falta.length && !sobra.length) P++;
  if (V) console.log(`\n## ${t.id}\nMAL  ${t.mal}\nBIEN ${t.bien}\nSALE ${R.corregido}\n  ${falta.join('\n  ')}\n  SOBRA ${sobra.join(' | ')}`);
}
console.log(`${J.length} textos, ${palabras} palabras: arreglos necesarios ${G}, detectados ${H} (${Math.round(H / G * 100)} %), iguales a la referencia ${X} (${Math.round(X / G * 100)} %), cambios que sobran ${S}, textos perfectos ${P}`);
