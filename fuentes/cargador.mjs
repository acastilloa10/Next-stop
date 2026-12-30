// Carga módulos del núcleo de una asignatura sin pantalla (sin document, window ni localStorage). Lo usan ingles/nucleo.mjs y mates/nucleo.mjs.
// Cada módulo carga solo lo que declara en «usa». Las páginas llevan estos mismos archivos (construir.py), en el orden de index.html y app.js.
import fs from 'node:fs';
import vm from 'node:vm';

// MODULOS: { nombre: { datos: archivos suyos que carga index.html, usa: módulos que necesita, da: lo que ofrece a los demás y a las pantallas } }
// despues: { módulo: código que app.js ejecuta al empezar y ese módulo necesita }
export function cargador(url, MODULOS, despues = {}) {
  const D = new URL('.', url).pathname, lee = f => fs.readFileSync(D + f, 'utf8');
  const codigo = m => fs.existsSync(`${D}nucleo/${m}.js`) ? lee(`nucleo/${m}.js`) : '';
  const orden = { datos: [...lee('index.html').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'app.js'), nucleo: [...lee('app.js').matchAll(/^\/\/ @nucleo (\w+)$/gm)].map(m => m[1]) };
  function cierre(nombres) {
    const S = new Set(), mete = m => { if (!MODULOS[m]) throw Error(`No existe el módulo «${m}»`); if (S.has(m)) return; S.add(m); (MODULOS[m].usa || []).forEach(mete) };
    nombres.forEach(mete); return S;
  }
  // Une los archivos como en la página: los datos fuera y el resto dentro de un bloque, para que los nombres repetidos se tapen igual
  function fuente(nombres, da) {
    const S = cierre(nombres), datos = new Set([...S].flatMap(m => MODULOS[m].datos || []));
    return `(function(){\n${orden.datos.filter(f => datos.has(f)).map(lee).join('\n')}\n{\n${orden.nucleo.filter(m => S.has(m)).map(codigo).join('\n')}\n${[...S].map(m => despues[m] ? despues[m] + '\n' : '').join('')}return {${da}};\n}\n})()`;
  }
  const nucleo = (...nombres) => vm.runInNewContext(fuente(nombres, nombres.flatMap(m => MODULOS[m].da.split(' '))), {}, { filename: `nucleo(${nombres})` });
  return { codigo, orden, cierre, fuente, nucleo };
}
