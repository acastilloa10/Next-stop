// node fuentes/prueba-nucleo.mjs — prueba cada módulo del núcleo de inglés por separado, sin pantalla.
// node fuentes/prueba-nucleo.mjs --claves — apunta las lecciones y claves de hoy en claves.json (solo al añadir ejercicios al final de una sección)
import fs from 'node:fs';
import assert from 'node:assert';
import { MODULOS, nucleo } from './ingles/nucleo.mjs';
const J = x => JSON.parse(JSON.stringify(x)), igual = (a, b, m) => assert.deepStrictEqual(J(a), J(b), m), si = assert.ok;
const CLAVES = new URL('./claves.json', import.meta.url);
const claves = UNITS => Object.fromEntries(UNITS.map(u => { const n = {}; for (const e of u.ex) { const [, s, i] = /:([A-Z])(\d+)$/.exec(e.key); si(+i === (n[s] || 0), `${e.key} no sigue el orden`); n[s] = +i + 1 } return [u.id, n] }));
if (process.argv[2] === '--claves') { const T = claves(nucleo('curso').UNITS); fs.writeFileSync(CLAVES, '{\n' + Object.entries(T).map(([k, v]) => ` "${k}": ${JSON.stringify(v)}`).join(',\n') + '\n}\n'); process.exit() }
const mapa = P => { const o = new Map(); for (const [k, v] of Object.entries(P)) o.set(k, v); return o };

// Un ejercicio listo para salir en pantalla: tiene clave y su propia solución se da por buena
function sano(e, same) {
  si(e.key, 'ejercicio sin clave: ' + JSON.stringify(e).slice(0, 150));
  const K = `${e.key} (${e.k})`;
  if (e.k === 'c') si(e.o.includes(e.a) && new Set(e.o).size === e.o.length, `${K}: opciones ${e.o} y solución ${e.a}`);
  else if (e.k === 'g') si(String(e.q).split('___').length - 1 === e.a.length, `${K}: huecos y soluciones no cuadran`);
  else if (['o', 't', 'e', 'd'].includes(e.k)) si(e.a.length && e.a.every(a => same(a, [a])), `${K}: no acepta su propia solución`);
  else if (e.k === 'm') si(e.p.length >= 2 && new Set(e.p.map(p => p[1])).size === e.p.length, `${K}: parejas repetidas`);
  else si(['card', 'new', 'dlg', 'yo'].includes(e.k), `${K}: tipo desconocido`);
}

const PRUEBAS = {
  curso({ UNITS, LV, EXAMS, same, near, norm, esc, md }) {
    igual([UNITS.length, UNITS.flatMap(u => u.ex).length, Object.keys(EXAMS), LV], [74, 1241, ['A1', 'A2', 'B1', 'B2', 'C1'], ['A1', 'A2', 'B1', 'B2', 'C1']]);
    si(same("I'm tired", ['I am tired.']) && same('i dont know', ["I don't know."]) && same('The colour is gray', ['The color is grey.']) && !same('I am tall', ['I am tired.']) && !same('', ['I am tired.']));
    si(same("He's gone", ['He has gone.']) && near('becuase', 'because') && !near('cat', 'elephant'));
    igual([norm(' ¿Hello,  World? '), esc('<b>&"'), md('**a** *b*')], ['hello world', '&lt;b&gt;&amp;&quot;', '<b>a</b> <i class="en" lang="en">b</i>']);
    // Las claves son la llave del progreso guardado: puede haber más, pero ninguna puede desaparecer
    const hoy = mapa(claves(UNITS)); for (const [u, S] of Object.entries(JSON.parse(fs.readFileSync(CLAVES, 'utf8')))) for (const [s, n] of Object.entries(S)) si(hoy.get(u)?.[s] >= n, `se pierden claves de progreso en ${u}:${s}`);
  },
  corrector({ CORRIGE }) {
    igual(CORRIGE('She go to school yesterday. I have 30 years.').corregido, 'She went to school yesterday. I am 30 years old.');
    igual(CORRIGE('She went to school yesterday.').fallos.filter(f => f.tipo !== 'aviso').length, 0);
  },
  util({ shuf, hash, fixed, dayStr }) {
    const L = [1, 2, 3, 4, 5]; igual(shuf(L).sort(), L); igual(L, [1, 2, 3, 4, 5]);
    igual(fixed(L, 'a'), fixed(L, 'a')); si(hash('hola') === hash('hola') && hash('hola') !== hash('hole'));
    igual(dayStr(new Date(2026, 0, 5)), '2026-01-05');
  },
  limpiar({ noh, fixs }) { igual([noh('a (b) c'), fixs("I <mark>x</mark> .")], ['a c', 'I <mark>x</mark>.']) },
  iconos({ spk }) { si(/data-say="&quot;Hi&quot;"/.test(spk('"Hi"')) && /data-v="1"/.test(spk('Hi', 1))) },
  dibujo({ pic }) { si(/background:#fff/.test(pic('#fff')) && />&lt;3</.test(pic('=<3')) && /^<svg/.test(pic('house'))) },
  glosario({ gl }) { const x = gl('El sujeto y el sujeto <b title="sujeto">'); igual(x.match(/data-gl/g).length, 1); si(x.endsWith('<b title="sujeto">')) },
  contenido({ DK, PAG, TEM, CON, TEO, NOV, LBR, WORD, senses, twin, apart }) {
    igual([DK.length, Object.keys(WORD).length, Object.keys(PAG).length, TEM.length, CON.length, TEO.length, NOV.length, Object.values(LBR).flat().length], [153, 1626, 37, 20, 8, 115, 30, 90]);
    for (const [id, P] of Object.entries(PAG)) si(P.w.length === 12 && P.d.length && P.g && P.o && P.t2 && P.y && P.q.every(q => P.d[q.n]), `página ${id} incompleta`);
    igual(senses('casa, hogar (de uno) o piso'), ['casa', 'hogar', 'piso']); si(twin({ en: 'house', es: 'casa' }, { en: 'home', es: 'casa, hogar' }));
    igual(apart([{ en: 'home', es: 'casa' }, { en: 'dog', es: 'perro' }], 2, [{ en: 'house', es: 'casa' }]).map(x => x.en), ['dog']);
  },
  recorrido({ LN, NODES, NODE }) { igual([LN, NODES.length], [['A0', 'A1', 'A2', 'B1', 'B2', 'C1'], 92]); si(NODES.every((n, i) => n.ix === i && NODE[n.id] === n)); igual(LN.map(l => NODES.filter(n => n.l === l).at(-1).id), LN.map(l => 'boss-' + l)) },
  avance({ viaG, viaHecha, viaActual, viaAbierta, viaNivel, viaPon, viaElige, viaCuenta, viaRacha, viaRango, viaEstrellas }) {
    const { NODES, dayStr } = nucleo('recorrido', 'util'), S = { g: {}, days: {} }, dia = n => { const d = new Date(); d.setDate(d.getDate() - n); return dayStr(d) }, N = NODES.filter(n => n.l === 'B1');
    igual([viaActual(S).id, viaNivel(S), viaG(S, 'nada')], [NODES[0].id, 'A0', { st: 0, s: 0 }]); viaElige(S, 'B1'); igual([viaActual(S).id, viaNivel(S), S.pick === S.lt || S.pick - S.lt < 50], [N[0].id, 'B1', true]);
    si(viaAbierta(S, NODES[0]) && viaAbierta(S, N[0]) && !viaAbierta(S, N[1]), 'abiertas: hasta la que toca');
    viaPon(S, N[0].id, 2, 1); si(!viaHecha(S, N[0])); viaPon(S, N[0].id, 3, 3); viaPon(S, N[0].id, 1); igual(viaG(S, N[0].id), { st: 3, s: 3 }, 'no se pierden fases ni estrellas'); igual(viaActual(S).id, N[1].id);
    viaPon(S, N[3].id, 3); si(viaAbierta(S, N[3]) && !viaAbierta(S, N[2]), 'una completa sigue abierta'); NODES.forEach(n => viaPon(S, n.id, 3, 1)); igual(viaActual(S).id, NODES.at(-1).id, 'todo hecho: se queda en la última');
    igual([viaRacha(S), S.best], [0, undefined]); S.days = { [dia(1)]: 4, [dia(2)]: 1, [dia(4)]: 9 }; igual([viaRacha(S), S.best], [2, 2], 'hoy sin hacer nada no rompe la racha');
    viaCuenta(S); viaCuenta(S, 4); igual([S.days[dia(0)], viaRacha(S), viaRacha(S, { [dia(3)]: 1 }), viaRacha(S), S.best], [5, 3, 5, 3, 5], 'suma los días de la otra asignatura y guarda la mejor');
    igual([0, 119, 120, 480, 1e6].map(xp => viaRango({ xp }).n), [1, 1, 2, 3, 92]); igual([viaRango({}).t, viaRango({ xp: 1e6 }).t, viaRango({ xp: 480 }).to], ['Turista', 'Leyenda', 1080]); igual(viaEstrellas({ g: { a: { st: 3, s: 2 }, b: { st: 1, s: 0 }, c: { st: 3, s: 3 } } }), 5);
  },
  partida({ blank, up }) {
    const p = up({ g: { 'a1-2': { st: 3, s: 2 }, 'a1-3': { st: 1, s: 0 } } }); igual(p.g['a1-2b'], { st: 3, s: 2 }); si(!p.g['a1-3b'] && p.v5 === true);
    igual(up({ v5: true, g: { 'a1-2': { st: 3, s: 2 } } }).g, { 'a1-2': { st: 3, s: 2 } }); si(blank().g !== blank().g);
  },
  unir({ merge }) {
    const a = { xp: 100, g: { x: { st: 3, s: 1 } }, days: { '2026-01-01': 5 }, log: [{ t: 1, k: 'a' }], u: { x: { t: 5, r: { a: 1 } } }, propia: 1, v5: true };
    const b = { xp: 80, g: { x: { st: 2, s: 3 }, y: { st: 1, s: 0 } }, days: { '2026-01-01': 9, '2026-01-02': 1 }, log: [{ t: 1, k: 'a' }, { t: 2, k: 'b' }], u: { x: { t: 9, r: { a: 0 } } }, ajena: 2, v5: true };
    const o = merge(J(a), J(b)); igual([o.xp, o.g, o.days, o.log.length, o.u.x.t, o.propia, o.ajena], [100, { x: { st: 3, s: 3 }, y: { st: 1, s: 0 } }, { '2026-01-01': 9, '2026-01-02': 1 }, 2, 9, 1, 2]);
    igual(merge(J(o), J(b)), o, 'unir dos veces lo mismo cambia la partida'); const r = merge(J(b), J(a)); igual([r.xp, r.g, r.days, r.u], [o.xp, o.g, o.days, o.u]);
    igual(merge(J(a), { ...J(b), ep: 1 }).g, b.g, 'empezar de cero (ep) manda');
  },
  ejercicios({ EXK, exByKey, variant, trapped, bk, cut, pair }, { same }) {
    let n = 0; for (const e of Object.values(EXK)) { sano(e, same); si(e.ask, `${e.key} sin enunciado`); for (const t of 'stz') { const v = variant(e, t); if (!v) continue; n++; igual([bk(v.key), exByKey(v.key).key], [e.key, v.key]); if (v.trap) si(trapped(v, v.trap) && !trapped(v, v.a[0]), `${v.key}: la trampa está en la solución`) } }
    si(n > 500, `solo ${n} variantes`); igual(cut('«Hello,»'), 'Hello'); igual(pair(EXK['a1-1:A0']), ['I am Spanish.', 'Soy español.']);
  },
  diario({ diaNota, diaStats, diaPendientes }, { UNITS, bk }) {
    const S = {}, D = 864e5, hoy = Date.now(), [A, B] = UNITS, k = (u, i) => u.ex[i].key, pon = (d, key, ok, c = 'art') => ({ t: hoy - d * D, k: key, ok, ...(ok ? {} : { a: 'x', c }) });
    diaNota(S, { key: k(A, 0) }, true, 'da igual'); diaNota(S, { key: k(A, 1) }, false, 'y'.repeat(200), 'art'); diaNota(S, { key: k(A, 2) }, false); igual(S.log.map(({ t, ...x }) => x), [{ k: k(A, 0), ok: 1 }, { k: k(A, 1), ok: 0, a: 'y'.repeat(90), c: 'art' }, { k: k(A, 2), ok: 0, a: '', c: 'blank' }]);
    for (let i = 0; i < 950; i++) diaNota(S, { key: 'n' + i }, true); igual([S.log.length, S.log[0].k, S.log.at(-1).k], [900, 'n50', 'n949'], 'guarda las 900 últimas');
    const s = diaStats({ log: [pon(30, k(B, 0), 0), ...Array.from({ length: 10 }, () => pon(9, k(A, 0), 0)), ...Array.from({ length: 15 }, () => pon(1, k(A, 0), 1)), pon(0, k(B, 1), 0), pon(0, k(B, 2), 0), pon(0, k(B, 3), 0, 'blank'), pon(0, 'ya-no-existe', 1)] });
    igual([s.a, s.b], [{ n: 19, ok: 16 }, { n: 10, ok: 0 }], 'esta semana y la anterior'); igual(s.U.map(x => [x.u.id, x.n, x.p]), [[B.id, 4, 0], [A.id, 15, 100]], 'por lección cuentan las 15 últimas, primero la peor');
    igual(s.R.map(x => [x.c, x.n]), [['art', 12]], 'en tres semanas, sin contar las respuestas vacías'); igual(s.F.find(f => f.f === A.fam).n, A.fam === B.fam ? 19 : 15); igual(diaStats({}).U, []); igual(diaPendientes({}), []);
    const P = diaPendientes({ log: [pon(5, k(A, 0), 0), pon(4, k(A, 1), 0), pon(3, k(A, 0), 1), pon(2, k(A, 2), 0), pon(1, k(A, 1), 0), pon(1, 'ya-no-existe', 0)] }); igual(P.map(x => x.k), [k(A, 2), k(A, 1)], 'lo acertado después no está pendiente, y lo repetido sale una vez');
  },
  repaso({ repToca, repApunta, repGrupo, repLeccion, repNuevas, repElige, repReparte }, { UNITS, WORD }) {
    const hoy = Math.round(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 864e5), S = { g: {}, srs: {} }, ve = k => S.srs[k] && [S.srs[k].b, S.srs[k].d - hoy], W = Object.keys(WORD), id = UNITS[0].id, x = [0, 1, 2].map(i => `x:${id}:A${i}`);
    igual(Array.from({ length: 7 }, () => { repApunta(S, W[0], true); return ve(W[0]) }), [[1, 1], [2, 3], [3, 7], [4, 21], [5, 60], [6, 120], [6, 120]]); repApunta(S, W[0], false); igual(ve(W[0]), [0, 1]);
    repApunta(S, x[0], true); si(!S.srs[x[0]], 'acertar lo que nunca se falló no entra en el repaso');
    x.forEach(k => { repApunta(S, k, false); S.srs[k].d = hoy }); igual(repToca(S), [x[0]], 'los fallos del mismo apartado salen una vez');
    repGrupo(S, x[1], true); igual(x.map(ve), [[1, 1], [1, 1], [1, 1]]); repApunta(S, x[0], true); repApunta(S, x[0], true); igual(S.srs[x[0]].d, 99999, 'un fallo superado tres veces no vuelve');
    const u = 'u:' + id; S.srs[u] = { b: 4, d: hoy }; repLeccion(S, u, .5); igual(ve(u), [3, 7]); repLeccion(S, u, 1); igual(ve(u), [4, 21]); repLeccion(S, u, 0); igual(ve(u), [0, 1]);
    const N = { srs: { [W[1]]: { b: 5, d: 9 } } }; repNuevas(N, W.slice(0, 4), 2); igual(W.slice(0, 4).map(k => [N.srs[k].b, N.srs[k].d]), [[1, hoy + 1], [5, 9], [1, hoy + 2], [1, hoy + 2]], 'una palabra ya empezada no se toca');
    // Una sesión: 4 lecciones como mucho y al menos sitio para 5 fallos y 4 palabras. Lo que ya no existe no sale
    const T = { srs: { 'u:nada': { d: 1 }, 'x:nada:A1': { d: 1 }, 'w:nada': { d: 1 } } }; UNITS.slice(0, 6).forEach((v, i) => T.srs['u:' + v.id] = { b: 1, d: hoy - i }); W.slice(0, 30).forEach(k => T.srs[k] = { b: 1, d: hoy });
    UNITS.slice(0, 9).forEach(v => T.srs['x:' + v.ex[0].key] = { b: 0, d: hoy }); const E = repElige(T); igual([E.U, E.X.length, E.W.length], [UNITS.slice(2, 6).reverse().map(v => 'u:' + v.id), 5, 4]); igual(repElige({ srs: {} }), { U: [], X: [], W: [] });
    const R = { g: Object.fromEntries(UNITS.slice(0, 5).map((v, i) => [v.id, { st: i ? 2 : 1, s: 0 }])), srs: {} }; igual([repReparte(R), UNITS.slice(0, 5).map(v => R.srs['u:' + v.id] && R.srs['u:' + v.id].d - hoy), repReparte(R)], [true, [null, 1, 1, 1, 2], false]);
  },
  familias({ stems, akin, FAMS }) { si(akin('Presente continuo', 'El presente simple') && !akin('Artículos', 'Pasado')); igual(FAMS['a1-1'], ['be', 'place']); si(stems('Presente').has('prese')) },
  glosas({ ns27text }) { const x = ns27text('I get home <b>'); si(x.includes('data-w="get home">get home<') && x.endsWith('&lt;b&gt;')); igual(ns27text('a<b', false), 'a&lt;b') },
  voces({ vSex, vk }) {
    igual(['My wife is here', 'He is tall', 'Hello'].map(vSex), [1, 1, 0]);
    // La clave une cada frase con su grabación: si cambia, la voz deja de sonar
    igual([vk('Hello there.', 0), vk('Hello there.', 1), vk('“Hello  there.”', 0)], ['1ufj8xddiql', 'wzg3kx68fq', '1ufj8xddiql']);
  },
  lectura({ enQ, esTxt }) { igual(enQ({ k: 'g', q: 'The shops ___ open.', a: [['are']] }).map(x => x.text), ['The shops … open.']); igual(enQ({ k: 'e', q: 'I has a dog.', a: ['I have a dog.'] }), []); si(esTxt('Hola, ¿qué tal?') && !esTxt('I am here')) },
  explicacion({ forms1, uses1, steps1, why1, words1, idea1, solved, vs1, bad1, eq1, kw1 }, { UNITS }) {
    for (const u of UNITS) { const h = [forms1(u), uses1(u), steps1(u), why1(u), words1(u), idea1(u), bad1(u), eq1(u), u.not ? vs1(u) : '', u.k ? kw1(u) : '', ...u.sec.filter(s => !s.x).map(s => solved(s.x0))].join(''); si(!/undefined|NaN|\[object/.test(h), `${u.id}: hueco en la explicación: …${h.slice(Math.max(0, h.search(/undefined|NaN|\[object/) - 80)).slice(0, 160)}`) }
  },
  diagnostico({ diagOf, sent, also, zfix }, { UNITS }) {
    for (const e of UNITS.flatMap(u => u.ex)) { const v = e.k === 'g' ? e.a.map(() => 'zzz') : ['zzz'], d = diagOf(e, v); si(d.c && d.right?.length && !/undefined/.test(d.t + sent(e, v, d.right, 'mark')), `${e.key}: ${JSON.stringify(d)}`) }
    const e = UNITS[0].ex.find(e => e.key === 'a1-1:A3'); igual(sent(e, ['is'], ['are'], 'mark'), 'The shops <mark>is</mark> open.'); si(!also(e, 'is')); igual(zfix({ words: ['I', 'has', 'it.'], sel: 1 }, 'I have it.'), 'have');
  },
  pistas({ hints }, { UNITS }) { for (const e of UNITS.flatMap(u => u.ex)) { const H = hints(e); si(H.length <= 2 && H.every(x => x && !/undefined/.test(x)), `${e.key}: ${H}`) } si(hints(UNITS[0].ex[3]).length === 2) },
  historias({ STO }) { igual(STO.length, 20); for (const o of STO) { const Q = o.s.filter(x => x.k === 'q'); si(Q.length === o.nq && Q.length && Q.every(q => q.o.length > 1 && q.o.some(x => x.v === '+')) && ['+', '~', '-'].every(k => o.f[k]?.en), `historia ${o.id}`) } },
  habla({ judge, vPick, vNum }) {
    igual([judge("I'm 21 years old", 'i am twenty one years old').pct, judge('I like tea', 'I like tea').pct, judge('I like tea', '').pct], [100, 100, 0]);
    const r = judge('I like tea', 'i do not like tea'); si(r.neg && r.pct <= 60); igual([vPick(['Go home', 'Stay here'], 'stay here'), vPick(['Go home', 'Stay here'], 'banana')], [1, -1]); igual(vNum(42), 'forty two');
  },
  cero({ zc, zo, zm }, { same }) { const w = i => ({ en: 'w' + i, es: 'p' + i, pr: 'x', key: `w:a0-1:w${i}` }), W = [1, 2, 3, 4].map(w); for (const m of ['en', 'es', 'au']) { const e = zc(W[0], m, W); sano(e, same); igual([e.o.length, e.key], [3, `w:a0-1:w1:${m}`]) } sano(zo({ en: 'I am Ana.', es: 'Soy Ana.', pr: 'x' }, 'a0-1'), same); sano(zm(W, 'a0-1'), same) },
  montar({ build, soft }, { NODES, same }) {
    let n = 0; for (const x of NODES) for (const [st, k] of x.boss ? [[0, 0]] : [[0, 0], ...(x.sec || [0]).map((s, i) => [1, s?.x ? 0 : i]), [2, 0]]) for (let r = 0; r < 3; r++) { const S = build(x, st, k); si(S.length > 2, `${x.id}, fase ${st}: solo ${S.length}`); for (const e of S) { sano(e, same); si(!e.html || !/undefined|NaN|\[object/.test(e.html), `${x.id}, fase ${st}: tarjeta con un hueco`); n++ } }
    si(n > 5000); const e = soft({ k: 't', l: 'A1', q: 'Soy yo', a: ["It's me."], key: 'x' }); igual([e.k, e.x.length], ['o', 2]); igual(soft({ k: 't', l: 'B1', key: 'x' }).k, 't');
  },
  otra({ OTRA, OTRAF }, { UNITS, ERR }) {
    for (const u of UNITS) for (const [k, s] of u.sec.entries()) if (!s.x || OTRA[`${u.id}:${'ABCD'[k]}`]) si(OTRA[`${u.id}:${'ABCD'[k]}`]?.length > 20, `${u.id}, apartado ${k}: sin segunda explicación`);
    si(Object.keys(OTRAF).length > 10); for (const c of Object.keys(OTRAF)) si(ERR[c]?.[0] && OTRAF[c].length > 20, `tipo de fallo ${c}`);
  },
  fallos({ falVistos, falAntiguos, falDe, falCuatro, falRepetido, falCierra, falAntes, falResistia }, { UNITS, UNIT, ERR, OTRAF, dayNo, bk }) {
    const D = 864e5, hoy = Date.now(), A = UNITS[0], B = UNITS.find(u => u.ex.some(e => e.k === 'd')), k = (i, u = A) => u.ex[i].key, pon = (d, key, ok = 0, c = 'art') => ({ t: hoy - d * D, k: key, ok, ...(ok ? {} : { a: 'x', c }) }), K = L => L.map(x => bk(x.key || x.k));
    igual(falVistos({ log: [pon(3, k(0)), pon(2, k(1)), pon(1, k(0) + '~s')] }), { [k(0)]: 2, [k(1)]: 1 }, 'las variantes cuentan como su ejercicio');
    // Los que no se han visto van antes que los vistos hace poco, aunque haya un sorteo entre los parecidos
    const E = [0, 1, 2, 3].map(i => ({ key: 'e' + i, k: i === 3 ? 'c' : 't' })), V = { log: [...Array.from({ length: 15 }, (_, i) => pon(1, 'n' + i)), pon(1, 'e0'), ...Array.from({ length: 30 }, (_, i) => pon(1, 'm' + i)), pon(1, 'e1')] };
    for (let i = 0; i < 40; i++) igual(K(falAntiguos(V, E, 4)), ['e2', 'e0', 'e3', 'e1']);
    igual(falAntiguos(V, E, 1).length, 1);
    const F = { log: [pon(22, k(3)), pon(20, k(0)), pon(5, k(1)), pon(4, k(0) + '~s'), pon(3, k(2), 1), pon(3, k(2), 0, 'past'), pon(2, B.ex.find(e => e.k === 'd').key), pon(1, 'ya-no-existe')] };
    igual(falDe(F, 'art').map(x => x.k), [k(0) + '~s', k(1)], 'tres semanas, uno por ejercicio, sin dictados ni los que ya no existen'); igual([falDe({}, 'art'), falCuatro({}, 'art')], [[], []]);
    for (let i = 0; i < 30; i++) { const C = falCuatro(F, 'art'); igual([C.length, new Set(K(C)).size], [4, 4]); si(C.every(e => e.u === A.id && e.sc === A.ex[0].sc) || A.ex.filter(e => e.sc === A.ex[0].sc && e.k !== 'd').length < 6, 'del apartado donde se falló'); si(!K(C).includes(k(0)) && !K(C).includes(k(1)) && C.every(e => e.k !== 'd'), 'no repite lo que se enseña antes') }
    const G = { log: [0, 1, 2].map(j => pon(3 - j, A.ex.find(e => e.sc === j && e.k !== 'd').key)) }; for (let i = 0; i < 20; i++) igual(falCuatro(G, 'art').map(e => e.sc), [2, 1, 0, 2], 'alterna los apartados, primero el último fallado');
    // Si el apartado no da para cuatro, completa con la lección que explica ese fallo, pero solo si ya se ha empezado
    const c = Object.keys(OTRAF).find(c => UNIT[ERR[c][2]] && ERR[c][2] !== A.id), T = { log: [pon(1, 'ya-no-existe', 0, c)] }; igual(falCuatro(T, c), []); igual(falCuatro({ ...T, g: { [ERR[c][2]]: { st: 0 } } }, c), []); igual(new Set(falCuatro({ ...T, g: { [ERR[c][2]]: { st: 1 } } }, c).map(e => e.u)), new Set([ERR[c][2]])); igual(falCuatro({ ...T, g: { [ERR[c][2]]: { st: 1 } } }, c).length, 4);
    const tres = (d = 1, c = 'art') => [0, 1, 2].map(i => pon(d + i / 10, k(i), 0, c)), R = (x, from = 0) => falRepetido({ log: tres(), ...x }, from);
    igual([R(), R({ log: tres().slice(1) }), R({ log: [pon(1, k(0)), pon(1, k(0) + '~s'), pon(1, k(1))] }), R({ log: tres(7) }), R({ log: tres(1, 'blank') }), R({}, hoy - D / 2), R({ clD: dayNo() }), R({ clD: dayNo() - 1 }), falRepetido({}, 0)], ['art', null, null, null, null, null, null, 'art', null], 'tres ejercicios distintos en una semana, y una vez al día');
    igual(R({ log: [...tres(1, 'past'), ...tres(2), pon(2, k(3))] }), 'art', 'primero el que más se repite'); igual(R({ log: [...tres(2), ...tres(1, 'past')] }), 'past', 'a igualdad, el más reciente');
    const S = { log: tres(), cl: { past: { t: 1, r: 2 } } }; falCierra(S, 'art', 3); igual([S.cl.past, S.cl.art.r - dayNo(), hoy <= S.cl.art.t, falRepetido(S, 0)], [{ t: 1, r: 2 }, 3, true, null]);
    igual([R({ cl: { art: { t: hoy - 5 * D, r: dayNo() + 1 } } }), R({ cl: { art: { t: hoy - 5 * D, r: dayNo() } } }), R({ cl: { art: { t: hoy - D / 2, r: dayNo() } } })], [null, 'art', null], 'descansa hasta su día y luego solo cuentan los fallos nuevos');
    const e = A.ex[0], otro = A.ex.find(x => x.sc !== e.sc).key; igual([[pon(13, k(1))], [pon(15, k(1))], [pon(1, k(1), 1)], [pon(1, k(1), 0, 'blank')], [pon(1, otro)], [pon(1, 'ya-no-existe')]].map(log => falAntes({ log }, e)).concat(falAntes({}, e)), [true, false, false, false, false, false, false], 'dos semanas, mismo apartado y con respuesta');
    igual([[pon(2, k(0), 1), pon(1, k(0) + '~s')], [pon(2, k(0)), pon(1, k(0), 1)], [pon(1, k(1))]].map(log => falResistia({ log }, e)).concat(falResistia({}, e)), [true, false, false, false], 'cuenta solo la última vez');
  },
  libro({ pagItems }, { NODES, PAG, same }) { const U = NODES.filter(n => PAG[n.id]); igual(U.length, 37); for (const u of U) { const I = pagItems(u); I.forEach(e => sano(e, same)); const K = I.map(e => e.key).filter(k => k !== 'card'); igual(new Set(K).size, K.length, `claves repetidas en la página ${u.id}`) } },
  conectores({ conItems }, { CON, LN, same }) { for (const f of CON) for (const l of LN) { const I = conItems(f, l); si(I.length); I.forEach(e => sano(e, same)) } },
  teoria({ busT, nT }) { igual(nT('¿Qué  és?'), 'que es'); igual(busT('como se usa since')[0].id, 'since-for'); igual(busT(''), []) },
  diccionario({ busD }) { igual(busD('went').slice(0, 2).map(x => x.w), ['went', 'go']); si(busD('casa').some(x => x.w === 'house')); igual(busD('zzzzqq'), []);
    for (const [es, en] of [['gato', 'cat'], ['profesor', 'teacher'], ['calcetín', 'sock']]) igual(busD(es)[0].w, en);
  },
};
// Lo que una prueba necesita además del módulo, y no está ya entre lo que el módulo usa
const MAS = { otra: ['curso'], fallos: ['curso', 'util', 'ejercicios', 'otra'], ejercicios: ['curso'], diario: ['curso', 'ejercicios'], repaso: ['curso', 'contenido'], explicacion: ['curso'], diagnostico: ['curso'], pistas: ['curso'], cero: ['curso'], montar: ['curso', 'recorrido'], libro: ['curso', 'contenido', 'recorrido'], conectores: ['curso', 'contenido', 'recorrido'] };

let mal = 0;
for (const m of Object.keys(MODULOS)) {
  try { si(PRUEBAS[m], 'no tiene prueba'); const N = nucleo(m); for (const x of MODULOS[m].da.split(' ')) si(N[x] !== undefined, `no da ${x}`); const T = MAS[m] ? nucleo(m, ...MAS[m]) : N; await PRUEBAS[m](T, T); console.log('bien ', m) }
  catch (e) { mal++; console.log('MAL  ', m.padEnd(12), String(e.message).slice(0, 600)) }
}
console.log(mal ? `${mal} módulos fallan` : `bien  los ${Object.keys(MODULOS).length} módulos del núcleo de inglés funcionan sin pantalla`);
process.exit(mal ? 1 : 0);
