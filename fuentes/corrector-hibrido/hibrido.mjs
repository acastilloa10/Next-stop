// Motor sin red ni almacenamiento. Solo las fichas revisadas pueden calificar.
// El anfitrión debe inyectar exclusivamente proveedores locales de confianza.
const clave = s => s.trim().normalize('NFC').replace(/’/g, "'").replace(/\s+/gu, ' ').replace(/(?<!\.)\.$/, '')
const duda = () => ({ estado: 'incierto', puntua: false })

export const trabajo = {
  original: 'Llevo tres años trabajando aquí.',
  validas: ['I have been working here for three years', "I've been working here for three years",
    "I've worked here for three years", 'I have worked here for three years'],
  errores: [
    ['I worked here for three years', 'significado', 'El pasado simple presenta el periodo como terminado. «Llevo» indica que sigues aquí. Usa “I have been working here for three years”.'],
    ['I have been working here since three years', 'gramatica', 'Usa “for three years” para una duración. “Since” introduce el inicio, como en “since Monday”.'],
    ['I work here since three years', 'gramatica', 'Para una acción que empezó antes y continúa, usa “I have been working here”. Añade “for three years” para indicar la duración.']
  ]
}

const cadena = x => typeof x === 'string' && !!x.trim()
const filas = (xs,n) => Array.isArray(xs) && xs.every(x => Array.isArray(x) && x.length === n && x.every(cadena))
const fichaValida = f => f && cadena(f.original) && Array.isArray(f.validas) && f.validas.length > 0 && f.validas.every(cadena) && filas(f.errores,3) && (f.mejoras === undefined || filas(f.mejoras,2))

// mejorable cuenta como acierto; incierto no se califica.
export async function evaluar(entrada, motores = {}) {
  if (!entrada || typeof entrada !== 'object' || !motores || typeof motores !== 'object') return duda()
  const { texto, original, nivel, ficha } = entrada
  const { reglas, asesorLocal, plazo = 1500 } = motores
  if (ficha != null && !fichaValida(ficha)) return duda()
  const activa = ficha && original === ficha.original && original
  const autorizada = x => !original && !ficha || (activa && ficha.validas.some(v => clave(v) === clave(x)) && !ficha.errores.some(([e]) => clave(e) === clave(x)))
  if (typeof texto !== 'string' || !texto.trim() || texto.length > 4000) return duda()
  if (ficha && original === ficha.original && original) {
    const k = clave(texto)
    const valida = ficha.validas.some(x => clave(x) === k)
    const errores = ficha.errores.filter(([x]) => clave(x) === k)
    const mejoras = (ficha.mejoras || []).filter(([x]) => clave(x) === k)
    if (Number(valida) + errores.length + mejoras.length > 1) return duda()
    if (valida) return { estado: 'correcto', puntua: true }
    if (errores.length) return { estado: 'incorrecto', puntua: true, categoria: errores[0][1], motivo: errores[0][2] }
    if (mejoras.length) return { estado: 'mejorable', puntua: true, motivo: mejoras[0][1] }
  }
  const resultado = duda()
  try {
    // CORRIGE es síncrono; no esperar proveedores asíncronos.
    const r = reglas?.(texto, { nivel })
    if (r && typeof r.then === 'function') Promise.resolve(r).catch(() => {})
    if (r?.fallos?.length && typeof r.corregido === 'string' && autorizada(r.corregido)) resultado.indicios = r
  } catch { /* La ausencia de reglas nunca acredita un acierto. */ }
  if (!asesorLocal || original || ficha) return resultado
  const control = new AbortController()
  let timer
  try {
    const limite = new Promise(resolve => {
      timer = setTimeout(() => { resolve(null); control.abort() }, plazo)
    })
    const consejo = await Promise.race([asesorLocal({ texto, original, nivel, signal: control.signal }), limite])
    // Solo sugerencia, para presentar con textContent. Nunca modifica la nota.
    // En traducciones no mostrar texto libre no verificado como recomendación.
    if (!original && !ficha && typeof consejo === 'string' && consejo.trim() && consejo.length <= 500) resultado.sugerencia = consejo
  } catch { /* Se mantienen los indicios locales. */ }
  finally { clearTimeout(timer) }
  return resultado
}
