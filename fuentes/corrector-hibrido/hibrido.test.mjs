import test from 'node:test'
import assert from 'node:assert/strict'
import { evaluar, trabajo } from './hibrido.mjs'
const probar = (texto, motores, ficha = trabajo) => evaluar({texto, original: trabajo.original, nivel:'B2', ficha}, motores)
for (const [texto, estado] of [
  ['I’ve worked here for three years.', 'correcto'],
  ['I have been working here for three years.', 'correcto'],
  ['I worked here for three years.', 'incorrecto'],
  ['I work here since three years.', 'incorrecto'],
  ['I have been working here since three years.', 'incorrecto'],
  ['I have not worked here for three years.', 'incierto'],
  ['I have worked here for three years?', 'incierto'],
  ['   ', 'incierto']
]) test(texto || 'vacío', async () => assert.equal((await probar(texto)).estado, estado))
test('no aplica la ficha a otro original', async () =>
  assert.equal((await evaluar({texto:trabajo.errores[0][0], original:'Trabajé aquí tres años.', ficha:trabajo})).puntua,false))
test('contradicción en ficha', async () =>
  assert.equal((await probar(trabajo.validas[0], {}, {...trabajo, errores:[[trabajo.validas[0],'x','x']]})).puntua,false))
test('estilo sin penalización', async () =>
  assert.equal((await probar('X', {}, {...trabajo, mejoras:[['X','Y']]})).estado,'mejorable'))
test('asesor simulado no cambia la nota', async () => {
  const r = await probar('X',{asesorLocal: async () => 'Correcto'})
  assert.equal(r.sugerencia,undefined)
  assert.equal(r.puntua,false)
})
test('fallo de ambos motores', async () => {
  const falla = () => { throw Error() }
  assert.equal((await probar('X',{reglas:falla, asesorLocal:falla})).puntua,false)
})
test('timeout conserva indicios', async () => {
  const r = await evaluar({texto:'X'},{reglas:()=>({fallos:[{}],corregido:'Y'}), asesorLocal:()=>new Promise(()=>{}),plazo:5})
  assert.equal(r.indicios.corregido,'Y')
  assert.equal(r.puntua,false)
})

test('no recomendar traducción conocida como incorrecta', async () => {
  const r = await probar('I worked here since three years.', {reglas:()=>({fallos:[{}],corregido:'I worked here for three years.'})})
  assert.equal(r.indicios,undefined)
  assert.equal(r.puntua,false)
})
test('fichas inválidas y motores nulos se abstienen', async () => {
  for (const f of [{original:trabajo.original}, {...trabajo,validas:[null]}, {...trabajo,errores:[['x']]}, {...trabajo,mejoras:null}])
    assert.equal((await probar('X',{},f)).estado,'incierto')
  assert.equal((await probar('X',null)).estado,'incierto')
})
test('rechazo asíncrono de reglas se captura', async () => {
  assert.equal((await probar('X',{reglas:async()=>{throw Error()}})).estado,'incierto')
})
test('asesor libre solo sin original', async () => {
  const r=await evaluar({texto:'X'},{asesorLocal:async()=> 'Consejo'})
  assert.equal(r.sugerencia,'Consejo')
  assert.equal(r.puntua,false)
})

test('variantes de corrección no acreditadas no se muestran', async () => {
  for (const corregido of ['I worked here for three years!', 'I worked here for 3 years.', 'Well, I worked here for three years.'])
    assert.equal((await probar('X',{reglas:()=>({fallos:[{}],corregido})})).indicios,undefined)
  assert.equal((await probar('X',{reglas:()=>({fallos:[{}],corregido:trabajo.validas[0]})})).indicios.corregido,trabajo.validas[0])
})
test('reglas asíncronas no bloquean', async () => {
  const r = await probar('X',{reglas:()=>new Promise(()=>{})})
  assert.equal(r.estado,'incierto')
})
test('ficha sin original no muestra consejo', async () => {
  const r = await evaluar({texto:'X',ficha:trabajo},{asesorLocal:async()=> 'Consejo'})
  assert.equal(r.sugerencia,undefined)
})
