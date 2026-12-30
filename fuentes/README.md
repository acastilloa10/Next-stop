# Código fuente de Next Stop

Es el código de la V29 separado en archivos. Hasta ahora el repositorio solo tenía el paquete comprimido (`NextStop.js`).

Las versiones 1 a 26 se hicieron con estos archivos. Las 27 a 29 las hizo ChatGPT sobre el paquete, y sus cambios se han devuelto a su archivo: `app.js`, `data/extra.js`, `data/gramatica.js`, `data/corrector.js`, `data/dict3.js` (nuevo) y los estilos de `index.html`.

## Construir y comprobar

```
git show origin/main:NextStop.js > /tmp/V29.js
python3 fuentes/construir.py /tmp/salida --igual /tmp/V29.js
node fuentes/prueba.mjs /tmp/salida
```

La comparación da **idénticas**, byte por byte, las tres páginas, las letras y el código propio de Scriptable. El `NextStop.js` completo no sale igual byte por byte porque la V29 se comprimió con otros ajustes.

## Qué hay

| Carpeta | Contenido |
|---|---|
| `licencias/` | Avisos de las piezas de terceros |
| `ingles/` | `index.html` (estilos y orden de carga), `app.js` (pantallas, sesión, audio), `nucleo/` (lo que funciona sin pantalla), `data/` (contenido y corrector) |
| `mates/` | `math.js`, `kit.js` y `pasos.js` (motor), `app.js` (pantallas y sesión), `nucleo/` (lo que funciona sin pantalla), `data/` (contenido) |
| `portada/` | Elegir asignatura |
| `scriptable/plantilla.js` | Guardado, avisos, voces y actualización en el iPhone |
| `letras/` | Tipografías |
| `voces/` | Grabaciones que aún no están en `main`. `herramientas/migracion/construir.py` las añade solas a la PWA |
| `generadores/` | Programas con los que se hicieron las voces y los datos del corrector. `gramatica/pos.py` y `gramatica/diccionario.py` se pueden volver a ejecutar; los demás se guardan como constancia: usan rutas de otro equipo |

En `ingles/data/`: lecciones en `l1`, `l2` y `g1` a `g4`; historias en `extra`; novela en `novela`; teoría en `teoria`; corrector en `lexico`, `gramatica`, `tablas` y `corrector`; diccionario en `dict`, `dict2`, `dict3` y `diccionario`; páginas de libro en `paginas1` (A1) y `paginas` (A2).

## Núcleo sin pantalla

`ingles/nucleo/` y `mates/nucleo/` tienen los módulos que no usan `document`, `window` ni el almacenamiento: unir partidas, montar lecciones, explicar fallos, comparar lo que se dice, buscar… En `app.js`, cada línea `// @nucleo X` marca dónde pone `construir.py` el archivo `nucleo/X.js`. El `nucleo.mjs` de cada asignatura dice qué necesita y qué ofrece cada uno, y los carga sin pantalla:

```
import { nucleo } from './fuentes/ingles/nucleo.mjs';
const { CORRIGE } = nucleo('corrector');
// en ./fuentes/mates/nucleo.mjs: const { ex, check } = nucleo('temario');
```

```
node fuentes/prueba-nucleo.mjs              una prueba por módulo de inglés
node fuentes/prueba-nucleo-mates.mjs        una prueba por módulo de matemáticas, con miles de ejercicios generados
node herramientas/migracion/limites.mjs     cada módulo usa solo lo que declara (necesita npm ci en herramientas/migracion)
```

`claves.json` cuenta los ejercicios de cada sección. La prueba falla si desaparece alguno, porque su clave es la del progreso guardado. Al añadir ejercicios al final de una sección, se actualiza con `prueba-nucleo.mjs --claves`.

En matemáticas la clave guarda el número del generador (`0-1:C#1-semilla`). `claves-mates.json` cuenta los generadores de cada apartado: se pueden añadir al final, pero no quitar ni reordenar. La prueba nota los que faltan, no los que cambian de sitio.

## Cuidado al editar

- El número de cada ejercicio sale de su orden. Reordenar o borrar ejercicios rompe el progreso guardado.
- Para añadir palabras a `data/diccionario.js`, escríbelas al final como `inglés=español` y ejecuta `generadores/gramatica/diccionario.py`, que las coloca. El orden importa: decide qué propone antes el corrector y qué sale primero en el buscador.
- La clave de cada grabación sale del texto y de la voz. Cambiar una coma de una frase la deja sin grabación.

## Procedencia

| Qué | De dónde sale | Licencia |
|---|---|---|
| Voces | Kokoro v1.0, ejecutado en local. Voces `bf_emma` y `bm_george` (`generadores/voces/gen.py`) | Pesos con [Apache 2.0](https://huggingface.co/hexgrad/Kokoro-82M) |
| Letra Gabarito | [naipefoundry/gabarito](https://github.com/naipefoundry/gabarito) | SIL OFL 1.1 |
| Letras de fórmulas `km`, `ki`, `k2` | KaTeX: `KaTeX_Main-Regular`, `KaTeX_Math-Italic` y `KaTeX_Size2-Regular`, idénticas a las del paquete `katex` 0.19.4 | SIL OFL 1.1, según el aviso que llevan dentro; el paquete es MIT. **No recortarlas ni modificarlas sin cambiarles el nombre:** la OFL lo exige porque sus nombres están reservados |
| Dibujos de `data/pics.js` | Phosphor Icons: los 68 de inglés y los 63 de matemáticas están en `@phosphor-icons/core` 2.1.1 | MIT |
| Descodificador de audio | `opus-decoder` 0.7.12 (wasm-audio-decoders), idéntico en `app.js` y en `voces1.json` | MIT. Lleva dentro `simple-yenc` (MIT) y `libopus` (BSD de 3 cláusulas) |
| `data/lexico.js` | SCOWL, a través de `wordlist-english` | Uso libre con aviso |
| Tipos de palabra de `data/gramatica.js` | Los calcula `generadores/gramatica/pos.py` con las palabras de SCOWL, `lemminflect` 0.2.4 (datos del SPECIALIST Lexicon) y el léxico de Brill que trae `textblob` 0.20.1, más lo puesto a mano. Hasta la V29 las palabras se elegían con `wordfreq` (CC BY-SA 4.0); ya no se usa | MIT, con aviso. Una parte pequeña del léxico de Brill es CC BY 3.0 |
| Palabras de `data/diccionario.js` | Las traducciones se escribieron para esta app, con ayuda de IA. Las 569 primeras son temas y expresiones de la app. Las demás las elige y ordena `generadores/gramatica/diccionario.py` con SCOWL, los textos de la app y una lista corta puesta a mano. Hasta la V29 estaban en el orden de la lista de frecuencias de `wordfreq` (CC BY-SA 4.0); ya no se usa. Parte de las traducciones se escribieron entonces para palabras que salieron de esa lista | SCOWL: uso libre con aviso |
| Lecciones, historias, teoría y traducciones | Escritas para esta app con ayuda de IA | Sin revisión humana experta |

Los textos completos están en `licencias/`: en cada archivo, la primera línea dice qué es y la segunda de dónde sale. La PWA los lleva todos en `licencias.txt` y los enseña en «Mi progreso → Licencias», también sin conexión. Al añadir algo de terceros se añade ahí su archivo. La prueba de la PWA falla si falta uno de los actuales o si cambia una letra o el descodificador. El `NextStop.js` de Scriptable no incluye estos textos.
