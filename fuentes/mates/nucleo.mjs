// Punto de entrada del núcleo de matemáticas: lo carga sin pantalla (sin document, window ni localStorage).
//   import { nucleo } from './nucleo.mjs';  const { ex, check } = nucleo('temario');  const { PS } = nucleo('pasos');
import { cargador } from '../cargador.mjs';

// datos: archivos que carga index.html y son suyos · usa: módulos que necesita · da: lo que ofrece a los demás y a las pantallas
export const MODULOS = {
  formulas: { datos: ['math.js'], da: 'M Tx SAY EV val near same esc lex' },
  temario: { datos: ['kit.js', ...[0, 1, 2, 3, 4, 5].map(n => `data/n${n}.js`)], usa: ['formulas'], da: 'LV UNITS UNIT FAM VIDA CODE ex pickEx check eqA shA sig RNG N' },
  pasos: { datos: ['pasos.js'], da: 'PS' },
  dibujos: { datos: ['data/pics.js', 'scenes.js', 'data/paisajes.js'], da: 'PICS scene nex tram' },
  otra: { datos: ['data/otra.js'], da: 'OTRA OTRAF' },
  iconos: { usa: ['dibujos'], da: 'IC ic pic' },
  util: { da: 'shuf pl dayStr dayNo' },
  partida: { da: 'blank' },
  unir: { usa: ['partida'], da: 'merge' },
  recorrido: { usa: ['temario'], da: 'PLACE SCH num1 NODES NODE' },
  avance: { usa: ['util', 'recorrido'], da: 'viaG viaHecha viaActual viaAbierta viaNivel viaPon viaElige viaCuenta viaRacha viaRango' },
  diario: { usa: ['temario'], da: 'diaNota diaStats diaPendientes' },
  repaso: { usa: ['temario', 'util'], da: 'repToca repApunta repElige repReparte' },
  solucion: { usa: ['formulas', 'temario'], da: 'stepsH ansH' },
  avisos: { usa: ['util'], da: 'avisos' },
  fallo: { usa: ['formulas', 'solucion'], da: 'miss' },
  ciudad: { da: 'LUZ' },
  luz: { da: 'luzG' },
  explicacion: { usa: ['formulas'], da: 'idea1 fig1 steps1 why1 bad1' },
  montar: { usa: ['temario', 'util'], da: 'pickU oneOf C STG bossItems' },
  familias: { da: 'stems rival akin' },
  fallos: { usa: ['temario', 'util', 'otra'], da: 'falGen falVale falDe falFirma falCuatro falRepetido falCierra falAntes falResistia' },
  mezcla: { usa: ['util'], da: 'topic spread' },
};
export const { codigo, orden, cierre, fuente, nucleo } = cargador(import.meta.url, MODULOS);
