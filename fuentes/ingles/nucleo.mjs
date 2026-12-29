// Punto de entrada del núcleo de inglés: lo carga sin pantalla (sin document, window ni localStorage).
//   import { nucleo } from './nucleo.mjs';  const { CORRIGE } = nucleo('corrector');  const { merge, judge } = nucleo('unir', 'habla');
// Cada módulo carga solo lo que declara en «usa». Las páginas llevan estos mismos archivos (construir.py), en el orden de index.html y app.js.
import fs from 'node:fs';
import vm from 'node:vm';
const D = new URL('.', import.meta.url).pathname, lee = f => fs.readFileSync(D + f, 'utf8'), d = s => s.split(' ').map(x => `data/${x}.js`);

// datos: archivos de data/ (y course.js) que son suyos · usa: módulos que necesita · da: lo que ofrece a los demás y a las pantallas
export const MODULOS = {
  curso: { datos: ['course.js', ...d('extra dict dict2 dict3 zero l1 l2 g1 g2 g3 g4 libro exams porque diag')], da: 'LV UNITS UNIT EXAMS esc md split norm apos forms same near diag closest align toks' },
  corrector: { datos: d('diccionario lexico gramatica tablas corrector'), da: 'CORRIGE GRAM DICC' },
  util: { da: 'shuf hash fixed dayStr dayNo' },
  limpiar: { da: 'fixs noh' },
  iconos: { usa: ['curso'], da: 'IC ic spk' },
  glosario: { datos: d('easy'), da: 'gl' },
  contenido: { datos: d('paginas paginas1 temas conectores libres teoria novela'), usa: ['curso'], da: 'DK PAG TEM CON TEO TEG TVOZ NOV NVT LBR WORD senses twin apart' },
  recorrido: { usa: ['curso'], da: 'LN NODES NODE' },
  partida: { usa: ['curso'], da: 'blank up' },
  unir: { usa: ['partida'], da: 'merge' },
  ejercicios: { usa: ['curso', 'util', 'limpiar', 'iconos'], da: 'EXK exByKey bk cut pair variant trapped mix mixReto' },
  familias: { da: 'stems FAMS BASIC rival akin' },
  glosas: { usa: ['curso'], da: 'ns27phrases ns27text' },
  voces: { da: 'vSex vNorm vk' },
  lectura: { usa: ['voces'], da: 'esTxt gapL enQ' },
  explicacion: { usa: ['curso', 'iconos', 'glosario'], da: 'forms1 uses1 steps1 why1 words1 idea1 solved vs1 bad1 eq1 kw1 tip' },
  diagnostico: { usa: ['curso', 'contenido', 'limpiar', 'ejercicios', 'glosario', 'explicacion'], da: 'sent diagOf also ruleBox zfix' },
  pistas: { usa: ['curso'], da: 'hints' },
  historias: { usa: ['curso'], da: 'STO FIN' },
  habla: { da: 'vNum vPre vWords judge vPick' },
  dibujo: { datos: d('pics'), usa: ['curso'], da: 'pic' },
  cero: { usa: ['curso', 'util', 'iconos', 'dibujo', 'contenido'], da: 'pickN zc zo zm dlgH' },
  montar: { usa: ['curso', 'util', 'iconos', 'contenido', 'ejercicios', 'explicacion', 'glosario', 'cero'], da: 'soft build' },
  libro: { usa: ['curso', 'util', 'contenido', 'cero', 'montar'], da: 'pagItems' },
  conectores: { usa: ['util', 'recorrido', 'montar'], da: 'conItems' },
  teoria: { usa: ['curso', 'contenido'], da: 'nT busT' },
  diccionario: { usa: ['curso', 'corrector', 'contenido', 'glosas', 'lectura', 'teoria'], da: 'DICX busD' },
};
export const codigo = m => fs.existsSync(`${D}nucleo/${m}.js`) ? lee(`nucleo/${m}.js`) : '';
export const orden = { datos: [...lee('index.html').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'app.js'), nucleo: [...lee('app.js').matchAll(/^\/\/ @nucleo (\w+)$/gm)].map(m => m[1]) };

export function cierre(nombres) {
  const S = new Set(), mete = m => { if (!MODULOS[m]) throw Error(`No existe el módulo «${m}»`); if (S.has(m)) return; S.add(m); (MODULOS[m].usa || []).forEach(mete) };
  nombres.forEach(mete); return S;
}
// Une los archivos como en la página: los datos fuera y el resto dentro de un bloque, para que los nombres repetidos se tapen igual
export function fuente(nombres, da) {
  const S = cierre(nombres), datos = new Set([...S].flatMap(m => MODULOS[m].datos || []));
  return `(function(){\n${orden.datos.filter(f => datos.has(f)).map(lee).join('\n')}\n{\n${orden.nucleo.filter(m => S.has(m)).map(codigo).join('\n')}\n${S.has('curso') ? 'verbForms();\n' : ''}return {${da}};\n}\n})()`;
}
export function nucleo(...nombres) {
  return vm.runInNewContext(fuente(nombres, nombres.flatMap(m => MODULOS[m].da.split(' '))), {}, { filename: `nucleo(${nombres})` });
}
