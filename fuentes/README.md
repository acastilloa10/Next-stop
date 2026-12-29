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
| `ingles/` | `index.html` (estilos y orden de carga), `app.js` (pantallas, sesión, audio), `data/` (contenido y corrector) |
| `mates/` | `math.js`, `kit.js`, `pasos.js` y `app.js` (motor y pantallas), `data/` (contenido) |
| `portada/` | Elegir asignatura |
| `scriptable/plantilla.js` | Guardado, avisos, voces y actualización en el iPhone |
| `letras/` | Tipografías |
| `voces/` | Grabaciones que aún no están en `main`. `herramientas/migracion/construir.py` las añade solas a la PWA |
| `generadores/` | Programas con los que se hicieron las voces y los datos del corrector. Se guardan como constancia: usan rutas de otro equipo y no se han vuelto a ejecutar aquí |

En `ingles/data/`: lecciones en `l1`, `l2` y `g1` a `g4`; historias en `extra`; novela en `novela`; teoría en `teoria`; corrector en `lexico`, `gramatica`, `tablas` y `corrector`; diccionario en `dict`, `dict2`, `dict3` y `diccionario`; páginas de libro en `paginas1` (A1) y `paginas` (A2).

## Cuidado al editar

- El número de cada ejercicio sale de su orden. Reordenar o borrar ejercicios rompe el progreso guardado.
- La clave de cada grabación sale del texto y de la voz. Cambiar una coma de una frase la deja sin grabación.

## Procedencia

| Qué | De dónde sale | Licencia |
|---|---|---|
| Voces | Kokoro v1.0, ejecutado en local. Voces `bf_emma` y `bm_george` (`generadores/voces/gen.py`) | Pesos con [Apache 2.0](https://huggingface.co/hexgrad/Kokoro-82M) |
| Letra Gabarito | [naipefoundry/gabarito](https://github.com/naipefoundry/gabarito) | SIL OFL 1.1 (`letras/LICENSE`) |
| Letras de fórmulas `km`, `ki`, `k2` | KaTeX | **Falta añadir su aviso de licencia** |
| Iconos | Phosphor Icons | MIT, según el propio código. **Falta añadir su aviso** |
| Descodificador de audio | wasm-audio-decoders, dentro de `voces1.json` y `app.js` | **Falta comprobar y añadir su aviso** |
| `data/lexico.js` | SCOWL, a través de `wordlist-english` | Uso libre con aviso, incluido en el archivo |
| Tipos de palabra de `data/gramatica.js` | Calculados con `wordfreq`, `lemminflect` y `textblob` (`generadores/gramatica/pos.py`) | **Por resolver.** Los datos de `wordfreq` son [CC BY-SA 4.0](https://pypi.org/project/wordfreq/), que obliga a citar y a compartir igual. Hay que decidir si se cita o se sustituye antes de difundir la PWA |
| Lecciones, historias, teoría y traducciones | Escritas para esta app con ayuda de IA | Sin revisión humana experta |
