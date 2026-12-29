// node textos.mjs BANCO.json [v] : corrige textos enteros y los compara con la corrección de referencia.
// Cuenta también puntos, comas y mayúsculas, que es donde fallan los textos escritos deprisa.
// DD=carpeta para medir otra versión del corrector (por defecto, ../ingles/data)
import fs from 'node:fs';
const D = process.env.DD || new URL('../ingles/data', import.meta.url).pathname;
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
/* ¿hablan del mismo sitio? Dos tramos, si comparten alguna palabra; dos inserciones, si van en el mismo punto;
   una inserción junto a un tramo, solo si cae dentro o si el tramo también añade alguna de esas palabras */
const mismo = (x, e) => {
  const vx = x[0] === x[1], ve = e[0] === e[1];
  if (vx && ve) return x[0] === e[0];
  if (!vx && !ve) return x[0] < e[1] && x[1] > e[0];
  const [p, t] = vx ? [x, e] : [e, x]; if (p[0] > t[0] && p[0] < t[1]) return true;
  const w = t[2].toLowerCase().split(' '); return p[0] >= t[0] && p[0] <= t[1] && p[2].toLowerCase().split(' ').some(k => w.includes(k));
};
/* parejas uno a uno: cada cambio del corrector cuenta como mucho para un arreglo de la referencia. Primero los idénticos y después el mayor número posible */
export function parejas(ref, mio) {
  const de = ref.map(() => -1), a = mio.map(() => -1), igual = (x, e) => x[0] === e[0] && x[1] === e[1] && x[2] === e[2];
  ref.forEach((e, i) => { const j = mio.findIndex((x, k) => a[k] < 0 && igual(x, e)); if (j >= 0) { de[i] = j; a[j] = i } });
  const exactas = de.filter(j => j >= 0).length, busca = (i, visto) => mio.some((x, j) => { if (visto.has(j) || !mismo(x, ref[i])) return false; visto.add(j); if (a[j] >= 0 && (igual(x, ref[a[j]]) || !busca(a[j], visto))) return false; de[i] = j; a[j] = i; return true });
  ref.forEach((e, i) => { if (de[i] < 0) busca(i, new Set()) });
  return { de, a, exactas };
}
export { cambios, tk };
if (process.argv[2] && process.argv[1] === new URL(import.meta.url).pathname) {
const CORRIGE = new Function(['diccionario', 'lexico', 'gramatica', 'tablas', 'corrector'].map(f => fs.readFileSync(`${D}/${f}.js`, 'utf8')).join('\n') + ';return CORRIGE')();
const J = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), V = process.argv[3];
let G = 0, H = 0, X = 0, S = 0, P = 0, palabras = 0, limpios = 0, alarma = 0;
for (const t of J) {
  const R = CORRIGE(t.mal, { nivel: t.n }), a = tk(t.mal), ref = cambios(a, tk(t.bien)), mio = cambios(a, tk(R.corregido)), falta = [], sobra = [], Q = parejas(ref, mio);
  palabras += a.length; G += ref.length; X += Q.exactas;
  if (!ref.length) { limpios++; alarma += R.fallos.some(f => f.tipo !== 'aviso') }
  ref.forEach((e, i) => { const x = mio[Q.de[i]]; if (x) { H++; if (x[0] !== e[0] || x[1] !== e[1] || x[2] !== e[2]) falta.push(`~ ${a.slice(e[0], e[1]).join(' ') || '∅'} → ${e[2] || '∅'}`) } else falta.push(`✗ ${a.slice(Math.max(0, e[0] - 2), e[0]).join(' ')} [${a.slice(e[0], e[1]).join(' ')}→${e[2] || '∅'}] ${a.slice(e[1], e[1] + 2).join(' ')}`) });
  mio.forEach((x, j) => { if (Q.a[j] < 0) { S++; sobra.push(`[${a.slice(x[0], x[1]).join(' ')}→${x[2] || '∅'}] tras «${a.slice(Math.max(0, x[0] - 2), x[0]).join(' ')}»`) } });
  if (!falta.length && !sobra.length) P++;
  if (V) console.log(`\n## ${t.id}\nMAL  ${t.mal}\nBIEN ${t.bien}\nSALE ${R.corregido}\n  ${falta.join('\n  ')}\n  SOBRA ${sobra.join(' | ')}`);
}
const pc = x => G ? ` (${Math.round(x / G * 100)} %)` : '';
console.log(`${J.length} textos, ${palabras} palabras: arreglos necesarios ${G}, detectados ${H}${pc(H)}, iguales a la referencia ${X}${pc(X)}, cambios que sobran ${S}, textos perfectos ${P}, textos sin fallos con falsa alarma ${alarma} de ${limpios}`);
}
