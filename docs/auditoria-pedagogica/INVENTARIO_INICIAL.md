# Auditoría pedagógica V29 — evidencia inicial
Fuente: main, NextStop.js, blob 7db89e28eaf386323bbd24e3fd3c62123673c828. 10.253 líneas, 1.680.143 caracteres.
Se extrajo DATA mediante JSON del array, base64 y decodificador LZMA equivalente al incluido en el script. Cabecera: 1.106.409 bytes comprimidos, 3.682.144 bytes descomprimidos. JSON resultante: en y ma. Se inspeccionaron declaraciones del HTML inglés; no se ejecutó la aplicación. La visualización inicial de bytes no interpretó UTF-8 correctamente, por lo que no se evalúa ortografía del corpus en esta pasada.
## Hallazgos comprobados
- Línea 343 del HTML extraído: const LV = ["A1","A2","B1","B2","C1"], UNITS = [], UNIT = {}; C2 no figura en esta lista de niveles. No implica ausencia absoluta de contenido avanzado, pero sí una brecha explícita de estructura.
- course (347), TEST (385), DECKS (413), VERBS (1035), TEXTS (1037), HIST (1051), PISTAS_T (1649), PAGINAS (2058), PAGINAS1 (2645), TEMAS (3322), CONECT (3844), LIBRES (4052), TEORIA (4714), NOVELA (5844), DICC (7066): componentes de contenido identificados, sin recuento ni validación todavía.
- norm, forms, same, near (368–382): normalización, variantes y comparación; GRAM (7074+) contiene reglas lingüísticas, léxico y heurísticas. No se puede inferir precisión semántica a partir de su existencia.
- Persistencia de progreso en NextStop-partida.json y copia; debe conservarse durante migración.
## Criterios de aceptación propuestos
Cada actividad debe declarar ID estable, nivel, descriptor MCER, competencia, objetivo, estímulo, respuesta/rúbrica, explicación, fuente/licencia y versión. Separar práctica de evaluación inédita. Medir recepción, producción, interacción y mediación por separado. C2 exige diseño y validación específica, no solo etiqueta.
Corrector: corpus independiente con variantes válidas, errores de significado, gramática, registro y ambigüedad; medir falsos rechazos y falsas aceptaciones por nivel. Permitir resultado incierto. Evaluación oral requiere evidencia real y rúbricas, no solo transcripción.
## Próximos pasos
Extraer HTML con UTF-8 correcto de forma reproducible, inventariar unidades y actividades por nivel, revisar muestras estratificadas y probar corrector con banco independiente. Pendientes: recuentos, ejecución, revisión experta y validación iPhone. No se declara auditoría completa ni nivel acreditado.
