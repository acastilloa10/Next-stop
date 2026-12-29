# Auditoría técnica de Next Stop V29

**Agente: Claude** · 29-12-2026 · Issue #1
Fuente: `main`, `NextStop.js`, blob `7db89e28eaf386323bbd24e3fd3c62123673c828`.
Cada afirmación lleva su origen: **[ejecutado]** lo he comprobado en esta auditoría, **[leído]** lo he visto en el código, **[fuente]** viene de un enlace y **[sin comprobar]** queda pendiente.

## Conclusión

La V29 se puede llevar a una PWA **sin reescribirla**. Scriptable solo aporta a las páginas un puñado de funciones (guardar, voces, dictado, avisos y actualización). He construido un puente que ofrece las principales en el navegador y las páginas de inglés y matemáticas funcionan sin cambiarles ni una letra: 15 pantallas salen iguales, en texto e imagen, a las de la V29 en Chromium **[ejecutado]**.

Tres cosas cambian para el alumno: el aviso diario y el dictado no tienen equivalente directo en una PWA de iPhone, y hay que traer el progreso a mano una vez. Falta lo decisivo: **probarlo en un iPhone real**.

## Qué hay dentro

| Pieza | Tamaño | Contenido |
|---|---:|---|
| `NextStop.js` | 1,68 MB | Script de Scriptable con todo comprimido (LZMA y Base64) |
| Página de inglés | 2,84 M caracteres | 74 lecciones y 1241 ejercicios, 12 unidades A0, 5 exámenes, 153 mazos, 1626 palabras, novela de 30 capítulos, 115 fichas de teoría, 90 temas de escritura, 70 conectores |
| Página de matemáticas | 0,74 M caracteres | 96 lecciones en 6 niveles (12, 14, 22, 22, 14 y 12), con ejercicios generados |
| Portada | 25 K caracteres | Elegir asignatura y ver la versión |
| Letras | 81 KB | 4 archivos woff2: Gabarito y tres para fórmulas |
| Voces | 57,6 MB en texto, 41,8 MB en binario | 11.409 frases, 5,1 horas, Opus a 48 kHz, 15 archivos |

Recuentos **[ejecutado]**. Las páginas no cargan nada de internet al abrirse **[leído]**.

Reparto aproximado de la página de inglés, por líneas del HTML extraído:

| Bloque | Miles de caracteres |
|---|---:|
| Corrector de redacciones, léxico y gramática | 898 |
| Historias, novela, teoría, páginas de libro, mazos y temas | 841 |
| Interfaz, sesión, audio y juegos (incluye 117 del descodificador Opus) | 413 |
| Explicaciones (`GUIA`, `WO`, `OTRA`) | 266 |
| Lecciones (`LIB`) | 172 |
| Estilos y cabecera | 102 |
| Exámenes, dibujos y diccionario | 139 |

## Dependencias de Scriptable

| Función | Cómo lo hace la V29 | En la PWA |
|---|---|---|
| Guardar | Lee `nsSave` cada 4 s y al cerrar, y escribe 4 JSON | IndexedDB en cuanto cambia. **Hecho en el puente** |
| Cambiar de página | `nsOpen` con `document.write` | Igual. **Hecho** |
| Voces | Un archivo por frase; la página pregunta cada 220 ms | Un trozo de un binario en caché. **Hecho** |
| Actualizarse | Descarga `NextStop.js` de `main` y se sustituye a sí mismo | Service worker. **Hecho, falta probar el cambio de versión** |
| Dictado | `Dictation.start` | Sin equivalente fiable (ver abajo) |
| Aviso diario | 14 notificaciones locales programadas | Sin equivalente sin servidor (ver abajo) |
| Elegir archivo | `DocumentPicker` | `<input type="file">`. Falta la pantalla |

Otras dependencias: `opus-decoder` (de wasm-audio-decoders, WebAssembly, incluido en la página) y Phosphor Icons (MIT, según el propio código). La conversación con Claude (`#hablar`) ya no funciona en Scriptable: el código avisa de que no está disponible **[leído]**.

## Código reutilizable

| Pieza | Veredicto | Prueba |
|---|---|---|
| Lecciones, explicaciones, exámenes y motor de inglés | Se reutiliza tal cual | Funciona sin pantalla en `nucleo.js` **[ejecutado]** |
| Corrector de redacciones (`CORRIGE`) | Se reutiliza tal cual | «She go to school yesterday. I have 30 years.» → «She went to school yesterday. I am 30 years old.» **[ejecutado]** |
| Motor y lecciones de matemáticas | Se reutiliza tal cual | 96 lecciones cargadas sin pantalla **[ejecutado]** |
| Mazos, novela, teoría y temas | Se reutiliza | Cargan con un documento vacío; dependen de una función de pantalla mal colocada **[ejecutado]** |
| Unión de partidas (`merge`) | Se reutiliza con un arreglo | La de matemáticas no la llama nadie y olvida datos (riesgo 2) **[ejecutado]** |
| Clave de voz, lectura en voz alta y descodificador | Se reutiliza | Una grabación suena sin red en Chromium **[ejecutado]** |
| Estilos, dibujos, letras y pantallas | Se reutiliza y se separa después | 15 pantallas idénticas **[ejecutado]** |
| Script de Scriptable (unas 130 líneas) | No se reutiliza | Lo sustituye el puente |

## Riesgos encontrados

1. **Alto · La V29 puede perder el progreso.** Si al abrir falla la lectura de la partida y de su copia (por ejemplo, porque iCloud no las ha descargado), `read` devuelve vacío sin avisar. La app empieza de cero, sustituye la partida en cuanto se usa y, en la sesión siguiente, sustituye también la copia. Reproducido con las líneas reales y un sistema de archivos simulado en `fallo_v29.js` **[ejecutado]**. No sé si ha ocurrido alguna vez en el iPhone. Está en `main`, así que no lo he tocado. **Mientras tanto conviene guardar una copia de los cuatro archivos en otra carpeta.**
2. **Alto · Matemáticas no tiene forma de sacar el progreso** desde la app. Inglés tiene «Pasar mi partida» (código `NS1`); matemáticas no **[leído]**. Además, su función para unir partidas olvida `vok`, `best`, `av` y otras claves **[ejecutado]**. El puente ya lo corrige.
3. **Medio · Se pueden perder hasta unos 4 segundos** de trabajo si iOS cierra Scriptable de golpe **[leído]**.
4. **Medio · La actualización ejecuta lo que haya en `main`.** Solo comprueba la versión, la longitud y cómo acaba el archivo, no su autoría. Quien pueda escribir en `main` puede ejecutar código en el iPhone **[leído]**.
5. **Medio · Procedencia de las voces.** El repositorio no dice con qué se generaron ni con qué licencia. Hay que saberlo antes de difundir la PWA.
6. **Bajo · Mantenimiento.** Todo está en líneas muy largas con nombres cortos y sin pruebas en el repositorio.

## Evaluación para iPhone

| Tema | Resultado |
|---|---|
| Versión mínima | iOS 17.5, igual que ahora: los colores usan `light-dark()` **[leído]** |
| Sin conexión | Con el servidor apagado abren portada, inglés y matemáticas, con voces y progreso, en Chromium **[ejecutado]** |
| Espacio | 46 MB con todo descargado en Chromium **[ejecutado]**. WebKit permite por origen hasta el 60 % del disco en el navegador, y lo mismo a una app de la pantalla de inicio ([WebKit](https://webkit.org/?p=14403)) |
| Conservación | La app de la pantalla de inicio lleva su propia cuenta de días de uso, y WebKit no espera que se borren sus datos ([WebKit](https://webkit.org/?p=10218)). iOS aún puede borrar datos si falta espacio; `persist()` reduce ese riesgo. Por eso hace falta poder exportar |
| Audio | Mismo camino que la V29: descodificador propio y Web Audio. Faltan por probar el interruptor de silencio, las llamadas y el altavoz **[sin comprobar]** |
| Voz del sistema | Queda como reserva si falta una grabación |
| Dictado | WebKit dijo en 2021 que el reconocimiento de voz no está disponible en apps de la pantalla de inicio, y el aviso se cerró sin solución ([225298](https://bugs.webkit.org/show_bug.cgi?id=225298)). Hay otro fallo abierto en iOS 26 y 27 ([321436](https://bugs.webkit.org/show_bug.cgi?id=321436)). **No se debe contar con ello.** La página ya ofrece escribir, y ahí sirve el micrófono del teclado |
| Aviso diario | Las notificaciones exigen instalar la app e iOS 16.4 o posterior, y llegan por un servicio push ([referencia](https://openpwa.net/reference/notifications/ios-safari-push/)). No he encontrado una forma de programarlas dentro del iPhone sin servidor |
| Grabarse la voz | La V29 no graba audio **[leído]**. Es una función nueva, no paridad |

## Cómo repetir las pruebas

```
git show origin/main:NextStop.js > /tmp/NextStop.js
mkdir -p /tmp/voces && for f in $(git ls-tree --name-only origin/main | grep '^voces'); do git show origin/main:$f > /tmp/voces/$f; done
cd herramientas/migracion
python3 construir.py /tmp/NextStop.js /tmp/voces /tmp/dist
node ../../fuentes/prueba-nucleo.mjs && node ../../fuentes/prueba-nucleo-mates.mjs      # sustituyen a nucleo.js desde T6 y T7
node fallo_v29.js /tmp/NextStop.js
VOCES=/tmp/voces node prueba.js /tmp/NextStop.js /tmp/dist /tmp/capturas     # necesita Playwright con Chromium
```

Sin voces, las tres pruebas de audio salen como **omitidas**, no como correctas.

**Ejecutado:** 20 de 20 comprobaciones del puente, 2 de 2 del núcleo y la reproducción del riesgo 1.
**No ejecutado:** nada en Safari ni en un iPhone real; ninguna partida real del propietario (las de prueba son inventadas); lecciones completas tocando la pantalla; cambio de versión del service worker; accesibilidad con VoiceOver; corrección del contenido (#2).
