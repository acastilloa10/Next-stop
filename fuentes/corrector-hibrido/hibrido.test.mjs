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
  assert.equal(r.sugerencia,'Correcto')
  assert.equal(r.puntua,false)
})
test('fallo de ambos motores', async () => {
  const falla = () => { throw Error() }
  assert.equal((await probar('X',{reglas:falla, asesorLocal:falla})).puntua,false)
})
test('timeout conserva indicios', async () => {
  const r = await probar('X',{reglas:()=>({fallos:[{}],corregido:'Y'}), asesorLocal:()=>new Promise(()=>{}),plazo:5})
  assert.equal(r.indicios.corregido,'Y')
  assert.equal(r.puntua,false)
})
