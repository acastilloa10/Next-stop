# Plan de implementación

**Agente: Claude** · 29-12-2026 · Issue #1

Orden pensado para tener pronto algo que probar en el iPhone. Una ronda es una ejecución del ciclo (como mucho una por hora y unos 40 minutos). Son estimaciones, no compromisos, y no incluyen la espera por revisiones.

| Tarea | Quién | Depende de | Rondas | Se acepta cuando |
|---|---|---|---:|---|
| **T1 · Pantalla «Traer mi progreso»** y exportar, con el estilo de la app. **Hecha, pendiente de revisión** (`puente/progreso.js`) | Claude | — | 1 | Une las dos asignaturas desde archivos, enseña el resumen y permite volver atrás; pruebas con partidas dañadas |
| **T2 · Construir y publicar** con GitHub Actions; iconos PNG para iPhone | Claude | Pages activado para publicar | 1 | La construcción pasa las pruebas y no publica si fallan |
| **T3 · Robustez:** cambio de versión, dos ventanas, falta de espacio, progreso de la descarga de voces | Claude | T1 | 1–2 | Cada caso tiene su prueba |
| **T4 · Prueba en iPhone real** con la lista de abajo | Propietario, con guía | T1, T2 | — | Lista completa sin fallos graves |
| **T5 · Recorridos completos** de lecciones, exámenes y juegos, comparados con la V29 | ChatGPT (#3) | T2 | por definir | Mismas respuestas, mismo progreso |
| **T6 · Separar el núcleo de inglés y el corrector** en módulos. **Hecha, pendiente de revisión** (`fuentes/ingles/nucleo/`) | Claude | PR de esta auditoría | 2–3 | `nucleo.js` pasa a pruebas de cada módulo y las pantallas no cambian |
| **T7 · Separar matemáticas**. **Hecha, pendiente de revisión** (`fuentes/mates/nucleo/`) | Claude | T6 | 1–2 | Igual |
| **T8 · Contenido con identificador, nivel y descriptor MCER** | ChatGPT (#2), con formato acordado | T6 | por definir | Formato validado automáticamente y sin perder claves de progreso |
| **T9 · Banco de pruebas del corrector** | ChatGPT (#3); correcciones, Claude | T6 | por definir | Falsos positivos y negativos medidos por nivel |
| **T10 · Aviso diario por calendario** | Claude | Decisión del propietario | 1 | El aviso se añade y se puede quitar en un iPhone |

**Primera versión para probar en el iPhone:** T1 + T2, unas 2 o 3 rondas más la revisión y la activación de Pages.
**Paridad con la V29:** T1 a T5. La fecha depende de lo que salga en el iPhone.
Contenido C2, conversación, evaluación oral e historias nuevas van después de la paridad.

## Regla para no perder progreso

Las claves de ejercicios (`a1-1:A0`), lecciones y palabras son la llave de la partida. **Ningún cambio de contenido puede renombrarlas ni reordenar ejercicios dentro de una sección**, porque el número de la clave sale del orden. T8 debe fijarlas antes de editar.

## Lista para el iPhone (T4)

Anotar modelo y versión de iOS.

1. Instalar desde Safari y abrir desde el icono: se ve igual que en Scriptable, sin cortes arriba ni abajo.
2. Traer los cuatro archivos y comparar puntos, nivel, racha y lecciones con Scriptable.
3. Poner las voces, activar el modo avión, cerrar del todo y abrir: funcionan lecciones y voces.
4. Voz con el interruptor de silencio, con auriculares, después de una llamada y al volver de otra app.
5. Responder, cerrar de golpe y abrir: la última respuesta sigue ahí.
6. Escribir con el micrófono del teclado en «Hablar».
7. Instalar una versión nueva sin perder el progreso.
8. Exportar y guardar el archivo.
9. Volver a abrirla después de 8 días sin usarla: el progreso y las voces siguen.
