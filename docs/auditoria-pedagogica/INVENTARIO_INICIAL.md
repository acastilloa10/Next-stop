# Auditoría pedagógica V29 — inventario parcial revisado
Fuente: NextStop.js, blob 7db89e28eaf386323bbd24e3fd3c62123673c828. 10.253 líneas, 1.680.143 caracteres.
Extracción: unir DATA, Base64, leer z,n como <II, lzma.decompress(d[8:8+z]), verificar n, JSON UTF-8, campo en. Cabecera 1.106.409 / 3.682.144 bytes. Contar cabeceras @ y filas de ejercicios tras # entre const LIB=[] y const DX. Excluye dictados y bloques externos.
## Inventario
| Nivel | Unidades LIB | Ejercicios LIB | Dictados generados | Total motor |
|---|---:|---:|---:|---:|
| A1 |20|303|35|338|
| A2 |17|255|30|285|
| B1 |14|210|23|233|
| B2 |15|225|24|249|
| C1 |8|120|16|136|
| Total |74|1113|128|1241|

A0 (etiqueta interna, no certificación MCER): ZERO, 12 unidades, 81 palabras y 27 frases, fuera de LIB. C2: sin curso ni examen C2; deck27 contiene 5 frases de muestra en juegos, juego de palabras reutiliza C1. No contar claves como a1-6:C2 como nivel. course es función sin uso; el bucle de línea 13831 construye UNITS.
## Evidencia y revisión independiente
Recuento ChatGPT: [issue #2](https://github.com/acastilloa10/Next-stop/issues/2#issuecomment-8176819921). [Revisión Claude](https://github.com/acastilloa10/Next-stop/issues/2#issuecomment-8176871553) sobre 42f498cf92241da49b4796830cbd777f14427466: informa ejecución Python y Chromium sin red, mismo recuento, 1241 claves distintas, 74 IDs distintos, sin enunciados/respuestas/explicaciones vacíos, opciones repetidas ni duplicados exactos, huecos concordantes y portada sin errores JS. Son resultados reportados por Claude, no reejecutados por ChatGPT en esta revisión.
## Explicaciones y respuestas incorrectas
En el HTML inglés V29, GUIA (11621–13825) contiene 74 cabeceras @, 240 pasos + y 1.113 filas de explicación -. WO (14293–14385) contiene 93 filas para errores concretos. Recuento de filas por marcador, sin sumarlas como ejercicios. Prioridad de revisión lingüística: contrastar GUIA con cada solución de LIB y después comprobar los diagnósticos de WO. La coincidencia de totales no demuestra correspondencia individual.
## Pendientes
TEST, EXAMS, DECKS, VERBS, TEXTS, HIST, PISTAS_T, PAGINAS, PAGINAS1, TEMAS, CONECT, LIBRES, TEORIA, NOVELA, DICC: inventariar sin sumar duplicados. norm, forms, same, near y GRAM son heurísticas, no evidencia de precisión semántica. Migración según BOX (NextStop.js, línea 10164). Preservar inglés (en) en NextStop-partida.json y NextStop-copia.json y matemáticas (ma) en NextStop-mates.json y NextStop-mates-copia.json. Probar recuperación por separado con cada archivo principal dañado y su copia válida, sin sobrescribir originales.
## Criterios de aceptación propuestos
Cada actividad: ID estable, nivel, descriptor MCER, competencia, objetivo, estímulo, respuesta/rúbrica, explicación, fuente/licencia y versión. Separar práctica de evaluación inédita. Medir recepción, producción, interacción y mediación por separado. C2 exige diseño y validación específica.
Corrector: corpus independiente con variantes válidas, errores de significado, gramática, registro y ambigüedad; medir falsos rechazos y falsas aceptaciones por nivel; permitir incertidumbre. Evaluación oral requiere evidencia real y rúbricas, no solo transcripción.
No se declara auditoría completa: faltan revisión lingüística, mapeo de descriptores, bloques complementarios, paquete ma, corrector, Scriptable y iPhone real.
