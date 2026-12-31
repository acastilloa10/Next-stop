# Procedencia del runtime de audio — 31/12/2026

Base auditada: `0f30f841f6616b985756b02885c1e840021e8937`. Auditoría documental, sin cambios de runtime ni publicación.

## Evidencia upstream

- [Metadatos npm](https://www.npmjs.com/package/opus-decoder): 0.7.12, MIT.
- [package.json upstream](https://github.com/eshaz/wasm-audio-decoders/blob/main/src/opus-decoder/package.json), blob `5d5647d320f02dc39829e49f11d46f76a46b09eb`: 0.7.12, MIT, dependencia common 9.0.7.
- [Makefile upstream](https://github.com/eshaz/wasm-audio-decoders/blob/main/Makefile), blob `321d1169b459a0a2dfefa0de2b6618670b64c96b`: compila el módulo Opus mediante emcc.
- [Runtime generado](https://github.com/eshaz/wasm-audio-decoders/blob/main/src/opus-decoder/src/EmscriptenWasm.js), blob `b9257b1047feb53679d5b40643586981599fe1ec`: contiene funciones de runtime Emscripten y datos WASM. No se identificó una versión exacta del compilador en la inspección de líneas relevantes.
- [Licencia Emscripten](https://emscripten.org/docs/introducing_emscripten/emscripten_license.html): revisar avisos MIT/NCSA y componentes efectivamente distribuidos.

## Puerta de aceptación (abierta)

Las referencias a main upstream son evidencia de inspección, no prueba de identidad binaria con el paquete distribuido. Obtener tarball exacto 0.7.12 y su integridad de registro; comparar el bundle vendorizado byte a byte; localizar revisión/build y versión emsdk o solicitar confirmación upstream si no está documentada. Inventariar avisos del runtime, common y libopus; incorporar textos aplicables sin modificar audio; comprobar que el artefacto final incluye avisos. Revisión independiente antes de cerrar. No inferir cumplimiento de la licencia a partir de MIT del paquete.

## Validación

CI postmerge PWA 53028804994 success (publicación omitida); Harper 52825765743 success, aislado. No se ejecutó una nueva prueba de navegador, iPhone, rollback ni evaluación lingüística en esta auditoría documental. No se ha certificado la beta.
