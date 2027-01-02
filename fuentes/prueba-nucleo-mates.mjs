// node fuentes/prueba-nucleo-mates.mjs — prueba cada módulo del núcleo de matemáticas por separado, sin pantalla.
// node fuentes/prueba-nucleo-mates.mjs --claves — apunta los apartados y sus generadores de hoy en claves-mates.json (solo al añadir generadores al final de un apartado)
import fs from 'node:fs';
import assert from 'node:assert';
import { MODULOS, nucleo } from './mates/nucleo.mjs';
const J = x => JSON.parse(JSON.stringify(x)), igual = (a, b, m) => assert.deepStrictEqual(J(a), J(b), m), si = assert.ok;
const CLAVES = new URL('./claves-mates.json', import.meta.url), VUELTAS = 25, ROTO = /undefined|NaN|\[object|Infinity/;
// Clave de un ejercicio: 0-1:A#2-semilla. El 2 es el generador: si se quita o se cambia de sitio, la clave guardada da otro ejercicio
const claves = ({ UNITS, VIDA }) => Object.fromEntries([...UNITS.map(u => [u.id, u.sec.map(s => s.g.length)]), ...VIDA.map(t => [t.id, [t.g.length]])]);
if (process.argv[2] === '--claves') { const T = claves(nucleo('temario')); fs.writeFileSync(CLAVES, '{\n' + Object.entries(T).map(([k, v]) => ` "${k}": ${JSON.stringify(v)}`).join(',\n') + '\n}\n'); process.exit() }
const todas = function* ({ UNITS, VIDA }, n = VUELTAS) {
  for (const u of UNITS) for (const [k, s] of u.sec.entries()) for (let g = 0; g < s.g.length; g++) for (let i = 0; i < n; i++) yield `${u.id}:${'ABC'[k]}#${g}-t${i}`;
  for (const t of VIDA) for (let g = 0; g < t.g.length; g++) for (let i = 0; i < n; i++) yield `${t.id}:A#${g}-t${i}`;
};
const sin = (h, m) => si(!ROTO.test(h), `${m}: hueco en el texto: …${String(h).slice(Math.max(0, String(h).search(ROTO) - 60)).slice(0, 140)}`);

// Un ejercicio listo para salir en pantalla: su propia solución se da por buena y cada error previsto tiene su explicación.
// Con algunos números el error previsto coincide con la solución: entonces se da por bueno, que es lo correcto
function sano(e, { check, N, M, Tx }) {
  const K = `${e.key} (${e.k})`, txt = a => typeof a === 'number' ? N(a) : a;
  si(e.ask && e.a.length && e.s.length, `${K}: falta enunciado, solución o pasos`);
  si(check(e, e.a.map(txt)).ok, `${K}: no acepta su propia solución ${JSON.stringify(e.a)}`);
  if (e.k === 'c') si(e.o.includes(e.a[0]) && new Set(e.o).size === e.o.length && e.o.length > 1, `${K}: opciones ${e.o} y solución ${e.a}`);
  if (e.k === 'f') si(e.lines[+e.a[0]] !== undefined, `${K}: la línea del fallo no existe`);
  sin([Tx(e.ask), e.q ? M(e.q) : '', typeof e.v === 'string' ? e.v : '', ...e.s.map(([t, w]) => (t ? M(t) : '') + Tx(w)), ...(e.o || []).map(o => Tx(o))].join(' '), K);
  if (Array.isArray(e.w) && e.a.length === 1) for (const [g, t] of e.w) { const r = check(e, [txt(g)]); si(r.ok || (t && r.t), `${K}: error previsto ${g} sin explicar`); if (!r.ok) sin(Tx(r.t), K) }
}

const PRUEBAS = {
  formulas({ M, Tx, SAY, EV, val, near, same, esc }) {
    igual([EV('2+3·4'), EV('(1+2)^2'), val('1/2'), val(3), EV('1,5·2'), EV('x+1', { x: 2 })], [14, 9, .5, 3, 3, 3]);
    si(near(.1 + .2, .3) && !near(1, 1.001) && same('2(x+1)', '2x+2') && !same('2x+1', '2x+2') && !same('', 'x') && same('x^2+3', 'x^2', ['x'], true));
    igual([SAY('1/2').trim(), esc('<b>&"')], ['1 partido por 2', '&lt;b&gt;&amp;&quot;']);
    si(/class="fr_"/.test(M('1/2')) && /^a <b>b<\/b> <span class="m_/.test(Tx('a **b** $x^2$')));
  },
  temario(T) {
    const { UNITS, LV, VIDA, UNIT, FAM, CODE, ex, pickEx, check, sig } = T;
    igual([UNITS.length, LV.map(l => UNITS.filter(u => u.l === l).length), VIDA.length], [96, [12, 14, 22, 22, 14, 12], 6]);
    si(UNITS.every(u => UNIT[u.id] === u && FAM[u.fam] && u.sec.length === 3));
    // Las claves guardadas en el progreso siguen dando un ejercicio del mismo generador
    const hoy = claves(T); for (const [u, S] of Object.entries(JSON.parse(fs.readFileSync(CLAVES, 'utf8')))) S.forEach((n, k) => si(hoy[u]?.[k] >= n, `se pierden generadores en ${u}:${'ABC'[k]}`));
    let n = 0, v = 0; const mal = [];
    for (const k of todas(T)) {
      const e = ex(k); n++; igual(e, ex(k), `${k}: la misma clave da dos ejercicios distintos`); igual(e.key, k);
      try { sano(e, T) } catch (x) { mal.push(x.message) }
      if (/^v-/.test(k)) si(e.en && e.kw.length, `${k}: falta el inglés`);
      else for (const t of 'pl') { const w = ex(`${k}~${t}`); if (!w) continue; v++; try { igual(w.key, `${k}~${t}`); sano(w, T) } catch (x) { mal.push(x.message) } }
    }
    si(!mal.length, `${mal.length} de ${n + v} ejercicios:\n        ${mal.slice(0, 40).join('\n        ')}`); si(v > 1000, `solo ${v} variantes`);
    igual([ex('9-99:A#0-x'), ex('hola'), ex('v-99:A#0-x')], [null, null, null]);
    const P = pickEx('2-9', 0, 5, 's'); igual([P.length, new Set(P.map(sig)).size], [5, 5]);
    const e = ex('0-1:A#0-abc'), r = check(e, [String(e.w[0][0])]); si(!r.ok && r.t && CODE[r.c]);
  },
  pasos({ PS }, { UNIT, RNG }) {
    for (const [id, K] of Object.entries(PS.LEC)) {
      si(UNIT[id], `${id} no existe`);
      for (let niv = 0; niv < 3; niv++) for (let i = 0; i < 40; i++) {
        const q = PS.gen(id, niv, RNG(`${id}${niv}${i}`)); si(q, `${id}: enunciado vacío`);
        // Seguir las líneas que propone el propio motor tiene que llegar al final sin ningún fallo
        const L = []; let r, p = q; for (let j = 0; j < 14 && !r?.fin; j++) { p = PS.sig(K, p)[0]; L.push(p); r = PS.rev(K, q, L); si(!r.mal, `${id} ${q}: rechaza su propia línea ${p} (${JSON.stringify(r.L.at(-1))})`) }
        si(r.fin, `${id} ${q}: no termina: ${L.join(' | ')}`);
      }
    }
    igual([PS.rev('e', '2x+3=7', ['2x=4', 'x=2']).mal, PS.rev('e', '2x+3=7', ['2x=10']).L[0].st, PS.rev('q', '2+3·4', ['5·4']).L[0].st], [false, 'mal', 'mal']);
  },
  dibujos({ PICS, scene, nex, tram }) { for (const l of ['L0', 'L1', 'L2', 'L3', 'L4', 'L5']) { const s = scene(l); si(/^<svg[^]*<\/svg>$/.test(s)); sin(s, l) } for (const m of ['hi', 'ok', 'no', 'think']) sin(nex(m), m); sin(tram(0, 0, 1), 'tram'); si(Object.keys(PICS).length > 10 && PICS.heart) },
  otra({ OTRA, OTRAF }, { UNITS, CODE }) { igual(Object.keys(OTRA).sort(), UNITS.map(u => u.id).sort()); igual(Object.keys(OTRAF).sort(), Object.keys(CODE).sort()) },
  iconos({ IC, ic, pic }) { for (const n in IC) sin(ic(n), n); si(/ d="M/.test(pic('heart')) && / d=""/.test(pic('noexiste'))) },
  util({ shuf, pl, dayStr }) { const L = [1, 2, 3, 4, 5]; igual(shuf(L).sort(), L); igual(L, [1, 2, 3, 4, 5]); igual([pl(1, 'día', 'días'), pl(2, 'día', 'días'), dayStr(new Date(2026, 0, 5))], ['1 día', '2 días', '2026-01-05']) },
  partida({ blank }) { const a = blank(); a.g.x = 1; igual([blank().g, blank().xp, blank().goal], [{}, 0, 20]) },
  unir({ merge }) {
    const a = { xp: 100, g: { x: { st: 3, s: 1 } }, days: { '2026-01-01': 5 }, rec: { '×': 9 }, log: [{ t: 1, k: 'a' }], srs: { x: { b: 1, t: 5 } }, sec: { xA: { t: 1 } } };
    const b = { xp: 80, g: { x: { st: 2, s: 3 }, y: { st: 1, s: 0 } }, days: { '2026-01-01': 9, '2026-01-02': 1 }, rec: { '×': 12 }, log: [{ t: 1, k: 'a' }, { t: 2, k: 'b' }], srs: { x: { b: 2, t: 9 } } };
    const o = merge(J(a), J(b)), C = o => [o.xp, o.g, o.days, o.rec, o.log, o.srs, o.sec];
    igual(C(o), [100, { x: { st: 3, s: 3 }, y: { st: 1, s: 0 } }, { '2026-01-01': 9, '2026-01-02': 1 }, { '×': 12 }, b.log, b.srs, a.sec]);
    igual(merge(J(o), J(b)), o, 'unir dos veces lo mismo cambia la partida'); igual(C(merge(J(b), J(a))), C(o));
    igual(merge(J(a), { ...J(b), ep: 1 }).g, b.g, 'empezar de cero (ep) manda');
  },
  recorrido({ NODES, NODE, PLACE, SCH, num1 }, { LV }) { igual([NODES.length, num1('L0'), Object.keys(PLACE), Object.keys(SCH)], [102, 1, LV, LV]); si(NODES.every((n, i) => n.ix === i && NODE[n.id] === n)); igual(LV.map(l => NODES.filter(n => n.l === l).at(-1).id), LV.map(l => 'boss-' + l)) },
  avance({ viaG, viaHecha, viaActual, viaAbierta, viaNivel, viaPon, viaElige, viaCuenta, viaRacha, viaRango }) {
    const { NODES, dayStr } = nucleo('recorrido', 'util'), S = { g: {}, days: {} }, dia = n => { const d = new Date(); d.setDate(d.getDate() - n); return dayStr(d) }, N = NODES.filter(n => n.l === 'L3');
    igual([viaActual(S).id, viaNivel(S), viaG(S, 'nada')], [NODES[0].id, 'L0', { st: 0, s: 0 }]); viaElige(S, 'L3'); igual([viaActual(S).id, viaNivel(S), S.pick === S.lt || S.pick - S.lt < 50], [N[0].id, 'L3', true]);
    si(viaAbierta(S, NODES[0]) && viaAbierta(S, N[0]) && !viaAbierta(S, N[1]), 'abiertas: hasta la que toca');
    viaPon(S, N[0].id, 2, 1); si(!viaHecha(S, N[0])); viaPon(S, N[0].id, 3, 3); viaPon(S, N[0].id, 1); igual(viaG(S, N[0].id), { st: 3, s: 3 }, 'no se pierden fases ni estrellas'); igual(viaActual(S).id, N[1].id);
    viaPon(S, N[3].id, 3); si(viaAbierta(S, N[3]) && !viaAbierta(S, N[2]), 'una completa sigue abierta'); NODES.forEach(n => viaPon(S, n.id, 3, 1)); igual(viaActual(S).id, NODES.at(-1).id, 'todo hecho: se queda en la última');
    igual([viaRacha(S), S.best], [0, undefined]); S.days = { [dia(1)]: 4, [dia(2)]: 1, [dia(4)]: 9 }; igual([viaRacha(S), S.best], [2, 2], 'hoy sin hacer nada no rompe la racha');
    viaCuenta(S); viaCuenta(S, 4); igual([S.days[dia(0)], viaRacha(S), viaRacha(S, { [dia(3)]: 1 }), viaRacha(S), S.best], [5, 3, 5, 3, 5], 'suma los días de la otra asignatura y guarda la mejor');
    igual([0, 119, 120, 480, 1e6].map(xp => viaRango({ xp }).n), [1, 1, 2, 3, 92]); igual([viaRango({}).t, viaRango({ xp: 1e6 }).t, viaRango({ xp: 480 }).to], ['Turista', 'Leyenda', 1080]);
  },
  diario({ diaNota, diaStats, diaPendientes }) {
    const S = { log: [] }, D = 864e5, hoy = Date.now(), pon = (d, k, ok, c = 'signo') => ({ t: hoy - d * D, k, ok, ...(ok ? {} : { a: ['1'], c }) });
    diaNota(S, {}, true, []); igual(S, { log: [] }, 'sin clave no se apunta'); diaNota(S, { key: '0-1:a', u: '0-1', en: 'Two plus two' }, true, []); diaNota(S, { key: '0-1:b', u: '0-1', en: 'x' }, false, ['9'.repeat(80), 2, 3, 4, 5], 'signo'); diaNota(S, { key: '0-1:c' }, false, []);
    igual(S.log.map(({ t, ...x }) => x), [{ k: '0-1:a', ok: 1 }, { k: '0-1:b', ok: 0, a: ['9'.repeat(60), '2', '3', '4'], c: 'signo' }, { k: '0-1:c', ok: 0, a: [], c: 'blank' }]); diaNota(S, { key: '0-1:d', u: '0-1' }, true, []); igual(S.vok, { '0-1': 1 }, 'aciertos con el enunciado en inglés');
    for (let i = 0; i < 950; i++) diaNota(S, { key: 'n' + i }, true, []); igual([S.log.length, S.log[0].k, S.log.at(-1).k], [900, 'n50', 'n949'], 'guarda las 900 últimas');
    const s = diaStats({ log: [pon(30, '0-2:a', 0), ...Array.from({ length: 10 }, () => pon(9, '0-1:a', 0)), ...Array.from({ length: 20 }, () => pon(1, '0-1:a', 1)), pon(0, '0-2:b', 0), pon(0, '0-2:c', 0, 'blank'), pon(0, 'v-x', 0), pon(0, 'zz:1', 1)] });
    igual([s.L.length, s.a, s.b], [33, { n: 22, ok: 20 }, { n: 10, ok: 0 }], 'esta semana y la anterior, solo de lecciones'); igual(s.U.map(x => [x.u.id, x.n, x.p]), [['0-2', 3, 0], ['0-1', 20, 100]], 'por lección cuentan las 20 últimas, primero la peor'); igual(s.R.map(x => [x.c, x.n]), [['signo', 11]], 'fallos repetidos en tres semanas');
    igual(diaStats({ log: [pon(0, '0-1:a', 1), pon(0, '0-1:b', 1)] }).F.every(f => f.p === null), true, 'con menos de 3 respuestas una familia no tiene nota');
    const P = diaPendientes({ log: [pon(5, '0-1:a', 0), pon(4, '0-1:b', 0), pon(3, '0-1:a', 1), pon(2, 'v-x', 0), pon(1, '0-1:b', 0), pon(1, 'zz:1', 0)] }); igual([P.L.map(x => x.k), P.n], [['v-x', '0-1:b'], 1], 'lo acertado después no está pendiente, y lo repetido sale una vez');
  },
  repaso({ repToca, repApunta, repElige, repReparte }, { UNITS }) {
    const hoy = Math.round(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 864e5), S = { g: {}, srs: {} }, ve = u => [S.srs[u].b, S.srs[u].d - hoy], A = '0-1';
    igual(Array.from({ length: 7 }, () => { repApunta(S, A, 70); return ve(A) }), [[0, 1], [1, 3], [2, 7], [3, 21], [4, 60], [5, 120], [5, 120]]);
    repApunta(S, A, 50, 1); igual(ve(A), [4, 60], 'a medias en un repaso baja un escalón'); repApunta(S, A, 49, 1); igual(ve(A), [0, 1]); repApunta(S, A, 80); repApunta(S, A, 60); igual(ve(A), [0, 1], 'a medias fuera de un repaso vuelve al principio');
    const U = UNITS.map(u => u.id), P = { g: {}, srs: { '9-99': { b: 0, d: 1 }, [U[9]]: { b: 0, d: hoy + 1 } } }; U.slice(0, 8).forEach((u, i) => P.srs[u] = { b: 0, d: hoy - i });
    igual([repToca(P).sort(), repElige(P)], [U.slice(0, 8).sort(), U.slice(2, 8).reverse()], 'toca lo de hoy y antes, y entran las 6 que más esperan');
    const R = { g: Object.fromEntries(U.slice(0, 6).map((u, i) => [u, { st: i ? 2 : 1, s: 0 }])), srs: { [U[1]]: { b: 3, d: 5 } } };
    igual([repReparte(R), U.slice(0, 6).map(u => R.srs[u] && R.srs[u].d - hoy), repReparte(R)], [true, [null, 5 - hoy, 1, 1, 1, 2], false]);
  },
  solucion({ stepsH, ansH }, T) { for (const k of todas(T, 2)) { const e = T.ex(k); sin(stepsH(e) + ansH(e, e.a), k) } const e = T.ex('0-1:A#0-abc'); igual(stepsH({ ...e, s: [['', 'a'], ['', 'b']] }, 1).match(/<li>/g).length, 1); si(/…/.test(ansH({ ...e, a: [1, 2] }, ['', '2']))) },
  avisos({ avisos }) {
    const vistos = new Set(); for (let i = 0; i < 300; i++) { const L = avisos(); igual(L.length, 7); for (const [t, x] of L) { sin(t + x, t); vistos.add(x.replace(/\d+/g, '#'));
      const m = /: (\d+) ([×+]) (\d+)$/.exec(t); if (m) { const v = m[2] === '+' ? +m[1] + +m[3] : m[1] * m[3]; si(new RegExp(`\\b${v}\\.$`).test(x), `${t}: ${x}`) } } } igual(vistos.size, 8);
  },
  fallo({ miss }, T) { for (const k of todas(T, 1)) for (const c of [k, k + '~p', k + '~l']) { const e = T.ex(c); if (e) { sin(miss(e, null), c); sin(miss(e, ['1'].concat(e.a.slice(1)).map(String).map((x, i) => e.k === 'c' ? e.o[0] : e.k === 'f' ? '0' : x), 'x'), c) } } },
  ciudad({ LUZ }, { UNITS, LV }) { for (const l of LV) { igual(LUZ[l].length, UNITS.filter(u => u.l === l).length, `luces de ${l}`); si(LUZ[l].every(([x, y, t]) => x >= 0 && x <= 400 && y >= 0 && y <= 260 && 'vfsbcg'.includes(t))) } },
  luz({ luzG }) { for (const t of 'vfsbcg') for (const on of [0, 1]) sin(luzG([10, 20, t], on, on, on), t); si(/lznew/.test(luzG([1, 2, 'v'], 1, 0, 1)) && !/lznew|lzrep/.test(luzG([1, 2, 'v'], 1, 0, 0))) },
  explicacion({ idea1, fig1, steps1, why1, bad1 }, { UNITS }) { for (const u of UNITS) sin([idea1(u), fig1(u), steps1(u), why1(u), bad1(u)].join(''), u.id); si(/<li hidden>/.test(steps1(UNITS[0])) && !/hidden/.test(steps1(UNITS[0], 1))) },
  montar({ pickU, oneOf, C, STG, bossItems }, T) {
    const { UNITS, LV, sig } = T; igual([STG.length, C('a', 'b', { btn: 'c' })], [3, { k: 'card', html: '<h2>a</h2>b', btn: 'c' }]);
    for (const u of UNITS) { const P = pickU(u, [3, 0, 2]); igual(P.map(e => e.key.split('#')[0]), [...Array(3).fill(u.id + ':A'), ...Array(2).fill(u.id + ':C')]); for (let i = 0; i < 6; i++) { const e = oneOf(u, i % 3); si(e.key.startsWith(`${u.id}:${'ABC'[i % 3]}#`)); sano(e, T) } }
    for (const l of LV) { const B = bossItems(l); igual([B.length, new Set(B.map(e => e.u)).size], [12, 12]); si(B.every(e => e.l === l && /:[BC]#/.test(e.key))) }
  },
  familias({ stems, rival, akin }, { UNIT, UNITS }) { si(akin('Sumar fracciones', 'Restar fracciones') && !akin('Matrices', 'Derivadas') && stems('Raíces').has('raice')); si(!rival(UNIT['2-1'], UNIT['2-2'])); for (const u of UNITS) if (u.id !== '0-12') si(UNITS.filter(x => rival(u, x)).length >= 3, `${u.id}: sin bastantes opciones falsas`) },
  fallos({ falGen, falVale, falDe, falFirma, falCuatro, falRepetido, falCierra, falAntes, falResistia }, { dayNo, ex, UNITS }) {
    const D = 864e5, hoy = Date.now(), pon = (d, k, ok = 0, c = 'signo') => ({ t: hoy - d * D, k, ok, ...(ok ? {} : { a: ['1'], c }) }), g = L => L.map(e => falGen(e.key));
    igual(['0-1:A#0-abc', '0-1:A#0-abc~p', '0-1:A#0-9n~l'].map(falGen), Array(3).fill('0-1:A#0')); const X = [...todas({ UNITS, VIDA: [] }, 1)].find(k => ex(k + '~p') && ex(k + '~l')); igual(['0-1:A#0-abc', X + '~p', X + '~l', '0-1:A#0-abc~x', 'v-x', '9-99:A#0-a'].map(falVale), [true, true, true, false, false, false]);
    const F = { log: [pon(22, '0-2:A#0-a'), pon(20, '0-1:A#0-a'), pon(5, '0-1:B#0-b'), pon(4, '0-1:A#0-c', 1), pon(3, '0-1:C#0-d', 0, 'otro'), pon(1, 'v-x')] };
    igual(falDe(F, 'signo').map(x => x.k), ['0-1:A#0-a', '0-1:B#0-b'], 'tres semanas y solo de lecciones'); igual([falDe({ log: [] }, 'signo'), falCuatro({ log: [] }, 'signo')], [[], []]);
    for (let i = 0; i < 30; i++) { const C = falCuatro(F, 'signo'), G = g(C); si(C.length > 1 && C.length <= 4 && G[0] === '0-1:B#0' && G.every(x => x === '0-1:A#0' || x === '0-1:B#0') && G.includes('0-1:A#0'), `de los mismos generadores, primero el último: ${G}`); igual(new Set(C.map(e => e.ask + '|' + e.q)).size, C.length, 'sin repetir'); si(C.every(e => !F.log.some(x => x.k === e.key)), 'con números nuevos') }
    for (let i = 0; i < 10; i++) si(falCuatro({ log: [pon(1, '3-12:C#0-a')] }, 'signo').length <= 2, 'ese generador solo tiene dos preguntas: no se repiten');
    // Mismo enunciado y distinto dibujo, o con la pregunta en las opciones: son ejercicios distintos y se ofrece arreglar el fallo
    for (const k of ['1-3:A#0', '1-5:A#0', '1-5:B#0', '1-9:A#0', '2-1:A#0', '2-16:B#1', '2-17:A#0', '2-19:A#0', '2-19:B#0', '3-10:A#0']) {
      const log = ['a', 'b', 'c'].map(s => pon(1, `${k}-${s}`)); igual([falCuatro({ log }, 'signo').length, falRepetido({ log }, 0)], [4, 'signo'], k) }
    // Y al revés: la misma pregunta con otras opciones de relleno no es otra
    for (let i = 0; i < 100; i++) { const C = falCuatro({ log: [pon(1, '3-1:C#0-a')] }, 'signo'); igual(new Set(C.map(e => e.ask)).size, C.length, 'misma pregunta con otras opciones') }
    const f = (x = {}) => falFirma({ ask: 'A', q: '', a: ['1'], v: 'V', o: ['1', '2'], ...x }); igual([{ o: ['1', '3'] }, { v: 'W' }, { a: ['2'] }, { lines: ['x'] }, { ask: 'B' }, { q: '1' }].map(x => f(x) === f()), [true, false, false, false, false, false]); igual(f({ q: '1', a: ['2'] }), f({ q: '1' }), 'con cuenta, la respuesta escrita de otra forma no cuenta');
    const tres = (d = 1, c = 'signo') => ['a', 'b', 'c'].map((s, i) => pon(d + i / 10, '0-1:A#0-' + s, 0, c)), R = (x, from = 0) => falRepetido({ log: tres(), ...x }, from);
    igual([R(), R({ log: tres().slice(1) }), R({ log: ['', '~p', '~l'].map(x => pon(1, X + x)) }), R({ log: tres(7) }), R({ log: tres(1, 'blank') }), R({}, hoy - D / 2), R({ clD: dayNo() }), R({ clD: dayNo() - 1 }), falRepetido({}, 0)], ['signo', null, null, null, null, null, null, 'signo', null], 'tres ejercicios distintos en una semana, y una vez al día');
    const o = Object.keys(nucleo('otra').OTRAF).find(c => c !== 'signo'); igual(R({ log: [...tres(1, o), ...tres(2), pon(2, '0-1:A#0-d')] }), 'signo', 'primero el que más se repite'); igual(R({ log: [...tres(2), ...tres(1, o)] }), o, 'a igualdad, el más reciente');
    const S = { log: tres(), cl: { [o]: { t: 1, r: 2 } } }; falCierra(S, 'signo', 3); igual([S.cl[o], S.cl.signo.r - dayNo(), hoy <= S.cl.signo.t, falRepetido(S, 0)], [{ t: 1, r: 2 }, 3, true, null]);
    igual([R({ cl: { signo: { t: hoy - 5 * D, r: dayNo() + 1 } } }), R({ cl: { signo: { t: hoy - 5 * D, r: dayNo() } } }), R({ cl: { signo: { t: hoy - D / 2, r: dayNo() } } })], [null, 'signo', null], 'descansa hasta su día y luego solo cuentan los fallos nuevos');
    const e = { key: '0-1:A#0-z' }, u = pon(0, e.key); igual([[pon(13, '0-1:A#1-a'), u], [u], [pon(15, '0-1:A#0-a'), u], [pon(1, '0-1:A#0-a', 1), u], [pon(1, '0-1:A#0-a', 0, 'blank'), u], [pon(1, '0-1:B#0-a'), u]].map(log => falAntes({ log }, e)), [true, false, false, false, false, false], 'dos semanas, mismo apartado y sin contar la respuesta de ahora');
    igual([[pon(2, '0-1:A#0-a', 1), pon(1, '0-1:A#0-b~p')], [pon(2, '0-1:A#0-a'), pon(1, '0-1:A#0-b', 1)], [pon(1, '0-1:A#1-a')], []].map(log => falResistia({ log }, e)).concat(falResistia({ log: [u] }, {})), [true, false, false, false, false], 'cuenta solo la última vez del mismo generador');
  },
  mezcla({ topic, spread }) {
    const G = ['a', 'a', 'b', 'b', 'c', 'c'].map((u, i) => ({ u, it: [u + i] })); for (let i = 0; i < 50; i++) igual(spread(G).sort(), ['a0', 'a1', 'b2', 'b3', 'c4', 'c5']); igual(G.length, 6);
    const t = topic('<p>1</p>', 'Sí', ['No', 'Tampoco'], 'porque'); igual([t.k, t.html.match(/data-q="1"/g).length, t.html.match(/data-q="0"/g).length], ['card', 1, 2]); si(/data-q="1">Sí</.test(t.html));
  },
};
// Lo que una prueba necesita además del módulo
const MAS = Object.fromEntries(Object.keys(MODULOS).map(m => [m, ['temario', 'formulas', ...(m === 'fallos' ? ['util'] : [])].filter(x => x !== m)]));

let mal = 0;
for (const m of Object.keys(MODULOS)) {
  try { si(PRUEBAS[m], 'no tiene prueba'); const N = nucleo(m); for (const x of MODULOS[m].da.split(' ')) si(N[x] !== undefined, `no da ${x}`); const T = nucleo(m, ...MAS[m]); PRUEBAS[m](m === 'formulas' ? N : T, T); console.log('bien ', m) }
  catch (e) { mal++; console.log('MAL  ', m.padEnd(12), String(e.message).slice(0, 6000)) }
}
console.log(mal ? `${mal} módulos fallan` : `bien  los ${Object.keys(MODULOS).length} módulos del núcleo de matemáticas funcionan sin pantalla`);
process.exit(mal ? 1 : 0);
