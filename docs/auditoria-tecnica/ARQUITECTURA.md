# Arquitectura propuesta y migración del progreso

**Agente: Claude** · 29-12-2026 · Issue #1 · Propuesta pendiente de la revisión de ChatGPT

## Decisión principal: migrar por partes, no reescribir

El plan maestro proponía React y TypeScript, revisable tras la auditoría. **Propongo TypeScript con Vite y sin React.** La interfaz ya existe, funciona y define la identidad visual. Rehacerla en React obligaría a reescribir unos 300.000 caracteres de código de pantalla sin mejora para el alumno y con riesgo de perder detalles.

1. **Puente** (ya hay prototipo). La V29 intacta dentro de una PWA. Paridad casi inmediata.
2. **Separar el núcleo**. Temario, motores, correctores y partidas pasan a módulos con pruebas. Las páginas los usan.
3. **Pantalla a pantalla**. Cada pantalla se mueve cuando haya un motivo, comparándola con la de la V29.

En cualquier momento hay una app que funciona, y Scriptable sigue como respaldo.

## Piezas

```
app/        arranque, navegación, pantallas            (depende de todo)
nucleo/     motores de inglés y matemáticas, CORRIGE,
            repaso espaciado, unión de partidas        (sin document ni window)
contenido/  lecciones, explicaciones, exámenes…        (datos con identificador estable)
servicios/  guardar, voces, audio, actualización       (lo único que toca el navegador)
```

- **Service worker:** guarda la app base entera al instalar (3,7 MB) y sirve siempre desde ahí. Una versión nueva entra al cerrar y abrir, nunca a mitad de una lección.
- **Voces:** caché aparte. Se descargan a petición (41,8 MB), siguen donde iban si se cortan y no se vuelven a bajar con cada versión.
- **Guardado:** IndexedDB. La partida y su copia se escriben en la misma transacción. Una copia por día, las 14 últimas, y otra antes de cada importación. Si no se puede leer, la app avisa y **no** arranca de cero (evita el riesgo 1).
- **Alojamiento:** GitHub Pages. Los límites son 1 GB por sitio y 100 GB de tráfico al mes ([GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)). Con unos 45 MB por instalación completa caben unas 2.200 al mes.
- **Construcción:** un flujo de GitHub Actions lee `NextStop.js` y las voces de `main` (solo lectura), ejecuta las pruebas y publica. Las voces no se duplican en la rama.
- **Privacidad:** sin cuentas ni servidor. El progreso no sale del iPhone salvo que el alumno lo exporte.

## Paridad

| Función | Situación |
|---|---|
| Lecciones, exámenes, juegos, historias, redacción y progreso | Las mismas páginas. 15 pantallas comprobadas; faltan recorridos completos |
| Voz natural y voz del sistema | Igual; por comprobar en iPhone |
| Actualización automática | Igual para el alumno |
| Dictado | Cambia: escribir, con el micrófono del teclado |
| Aviso diario | Cambia: propongo un archivo de calendario con el aviso repetido, gratis y sin servidor |

## Migración del progreso de inglés y matemáticas

### Archivos

| Archivo de Scriptable | Contenido |
|---|---|
| `NextStop-partida.json` | Inglés |
| `NextStop-copia.json` | Inglés, tal como estaba al empezar la última sesión |
| `NextStop-mates.json` | Matemáticas |
| `NextStop-mates-copia.json` | Matemáticas, igual |

Están en la carpeta Scriptable de la app Archivos, en iCloud Drive o en el iPhone.

### Pasos para el alumno

1. Instalar la PWA en la pantalla de inicio y **abrirla desde su icono**: Safari y la app instalada pueden no compartir los datos.
2. Tocar «Traer mi progreso» y elegir los archivos. También vale el código `NS1` para inglés.
3. Ver un resumen antes de aceptar: nivel, puntos, lecciones superadas y días.
4. Scriptable no se borra ni se modifica.

### Reglas (ya en el puente, con pruebas)

- Reconoce la asignatura por el contenido, no por el nombre del archivo.
- Comprueba la estructura y los tipos de los datos conocidos antes de unir. Rechaza el archivo entero si algo no es válido, sin tocar la partida ni las copias.
- **Une, no sustituye**: nunca bajan puntos, estrellas, días ni notas. Traer dos veces lo mismo no cambia nada.
- Guarda antes una copia de lo que había.
- Conserva las claves que no conoce.
- Exporta en el mismo formato, para poder volver a Scriptable.

### Límites

- Si se usa Scriptable y la PWA a la vez, cada una lleva su partida. Se pueden volver a unir, pero no se sincronizan.
- «Empezar de cero» sube un contador (`ep`) y manda la partida con el contador más alto. El resumen debe avisar cuando sea distinto.
- El registro de respuestas guarda las 900 últimas, como en la V29.
- Dos ventanas abiertas a la vez: gana la última que guarda. Hay que bloquearlo (tarea T3).

## Decisiones del propietario

1. **Activar GitHub Pages** (gratis, dirección pública `acastilloa10.github.io/Next-stop/`). Es un cambio de configuración, así que no lo hace ningún agente. Sin esto no se puede probar en el iPhone.
2. **Aviso diario:** ¿vale el calendario?
3. **Voces:** ¿con qué servicio se generaron y qué permite su licencia?
