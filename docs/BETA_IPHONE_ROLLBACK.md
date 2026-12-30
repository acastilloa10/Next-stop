# Aceptación beta en iPhone y vuelta atrás

Estado: protocolo propuesto; ninguna prueba física ejecutada por este documento. Complementa PUBLICAR.md. Solo inglés. No habilitar publicación sin decisión del propietario y cierre de licencias.

## Antes de desplegar
- Registrar SHA exacto de next-stop-2-pwa, enlace del run CI exitoso, artefacto construido y fecha. No confundir CI Chromium con Safari.
- Conservar artefacto anterior aprobado, si existe, y su SHA; primera publicación no tiene versión web anterior. Comprobar disponibilidad del artefacto y permisos antes de anunciar rollback.
- Usar datos ficticios. Exportar progreso antes de actualizar; guardar copia fuera de la PWA. No publicar archivos de progreso ni claves.
- Si hace falta URL para prueba física, pedir autorización explícita de publicación de candidato (GitHub Pages es público); no presentarlo como lanzamiento estable.

## Prueba física
Registrar modelo, versión iOS, SHA servido, fecha, modo Safari o pantalla de inicio y resultado por caso (OK/fallo/no ejecutado).
1. Safari: abrir URL HTTPS bajo /Next-stop/, comprobar portada solo inglés, navegación, regreso y ausencia de pantalla en blanco.
2. Añadir a pantalla de inicio desde Compartir; abrir icono, cerrar y reabrir. Comprobar navegación y diseño sin recortes.
3. Completar lección, examen, historia y repaso con datos ficticios. Registrar progreso esperado, cerrar y reabrir; comprobar que persiste.
4. Descargar voces con Wi-Fi, seleccionar una voz y reproducir primera, intermedia y última línea de una historia; verificar escucha humana, pausas, cancelación y ausencia de mezcla involuntaria de voces.
5. Activar modo avión después de completar descarga y carga inicial. Reabrir desde icono, repetir ejercicio y audio, guardar progreso; desactivar modo avión y comprobar persistencia.
6. Exportar progreso, comprobar archivo accesible; importar una copia ficticia válida y verificar resultados. Probar archivo inválido sin perder estado. No borrar datos reales.
7. Abrir dos ventanas cuando sea posible; comprobar que cambios no se pierden y que avisos de conflicto son comprensibles. No simular falta de espacio borrando datos personales.
8. Con dos versiones candidatas autorizadas, comprobar actualización con sesión abierta y progreso pendiente; verificar voces nuevas y persistencia. Si solo existe una versión, marcar no ejecutado.
9. Probar corrector y traducción con ejemplos conocidos; no interpretar esta comprobación como certificación lingüística. Registrar errores de significado y falsas alarmas.
10. Comprobar VoiceOver básico, texto ampliado y orientación; registrar problemas.

## Decisión y rollback
Bloquear lanzamiento ante pérdida de progreso, fallo de arranque, actualización destructiva, audio crítico, exposición de datos o licencias sin resolver. Registrar evidencia y responsable.
Si aparece un fallo tras publicar: retirar PUBLICAR_PWA (no retira el sitio existente). El propietario o un operador autorizado debe revisar Actions y cancelar todas las ejecuciones PWA pendientes, en espera de aprobación o activas que puedan desplegar, incluso si ya pasaron el paso interruptor: su output conserva la decisión anterior y la concurrencia de Pages no cancela ejecuciones activas. Verificar que todas alcanzaron estado terminal, revisar el historial de despliegues de github-pages y confirmar qué SHA quedó servido; si alguna terminó publicando durante la contención, tratar ese SHA como desplegado. No considerar detenida la publicación hasta comprobar estos puntos; si faltan permisos, escalar al propietario. Si es necesario retirar acceso, el propietario debe despublicar Pages. No borrar almacenamiento del alumno ni recomendar reinstalar antes de exportar.
Si existe versión anterior aprobada, verificar compatibilidad de esquema y caché antes de restaurar; preparar reversión revisada en rama propia, sin force push ni cambios en main. Construir y probar, obtener autorización del propietario y desplegar mediante flujo aprobado. No asumir que revertir código revierte IndexedDB o service worker: verificar actualización y recuperación en iPhone con copia ficticia. Si no existe versión previa compatible, mantener publicación detenida y corregir hacia adelante.
Registrar SHA restaurado, run, comprobación real y decisión de reapertura. Este procedimiento no se ha ensayado todavía.
