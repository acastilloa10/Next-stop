// Punto de entrada del núcleo de inglés: lo carga sin pantalla (sin document, window ni localStorage).
//   import { nucleo } from './nucleo.mjs';  const { CORRIGE } = nucleo('corrector');  const { merge, judge } = nucleo('unir', 'habla');
import { cargador } from '../cargador.mjs';
const d = s => s.split(' ').map(x => `data/${x}.js`);

// datos: archivos de data/ (y course.js) que son suyos · usa: módulos que necesita · da: lo que ofrece a los demás y a las pantallas
export const MODULOS = {
  curso: { datos: ['course.js', ...d('extra dict dict2 dict3 zero l1 l2 g1 g2 g3 g4 libro exams porque diag')], da: 'LV UNITS UNIT ERR EXAMS esc md split norm apos forms same near diag closest align toks' },
  corrector: { datos: d('diccionario lexico gramatica tablas corrector'), da: 'CORRIGE GRAM DICC' },
  util: { da: 'shuf hash fixed dayStr dayNo' },
  limpiar: { da: 'fixs noh' },
  iconos: { usa: ['curso'], da: 'IC ic spk' },
  glosario: { datos: d('easy'), da: 'gl' },
  contenido: { datos: d('paginas paginas1 temas conectores libres teoria novela'), usa: ['curso'], da: 'DK PAG TEM CON TEO TEG TVOZ NOV NVT LBR WORD senses twin apart' },
  recorrido: { usa: ['curso'], da: 'LN NODES NODE' },
  avance: { usa: ['util', 'recorrido'], da: 'viaG viaHecha viaActual viaAbierta viaNivel viaPon viaElige viaCuenta viaRacha viaRango viaEstrellas' },
  partida: { usa: ['curso'], da: 'blank up' },
  unir: { usa: ['partida'], da: 'merge' },
  ejercicios: { usa: ['curso', 'util', 'limpiar', 'iconos'], da: 'EXK exByKey bk cut pair variant trapped mix mixReto' },
  diario: { usa: ['curso', 'ejercicios'], da: 'diaNota diaStats diaPendientes' },
  repaso: { usa: ['curso', 'util', 'contenido', 'recorrido', 'ejercicios'], da: 'repToca repApunta repGrupo repLeccion repNuevas repElige repReparte' },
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
  otra: { datos: d('otra'), da: 'OTRA OTRAF' },
  fallos: { usa: ['curso', 'util', 'ejercicios', 'montar', 'otra'], da: 'falVistos falAntiguos falDe falCuatro falRepetido falCierra falAntes falResistia' },
  libro: { usa: ['curso', 'util', 'contenido', 'cero', 'montar'], da: 'pagItems' },
  conectores: { usa: ['util', 'recorrido', 'montar'], da: 'conItems' },
  teoria: { usa: ['curso', 'contenido'], da: 'nT busT' },
  diccionario: { usa: ['curso', 'corrector', 'contenido', 'glosas', 'lectura', 'teoria'], da: 'DICX busD' },
};
export const { codigo, orden, cierre, fuente, nucleo } = cargador(import.meta.url, MODULOS, { curso: 'verbForms();' });
