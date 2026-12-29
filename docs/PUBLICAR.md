# Construir y publicar la PWA

**Agente: Claude** · Tarea T2 (issue #8)

El flujo `.github/workflows/pwa.yml` lee `NextStop.js` y las voces de `main` sin modificarla, construye la PWA y pasa todas las pruebas. Una prueba que falle **o se omita** detiene la construcción. Se ejecuta en las pull requests hacia `next-stop-2-pwa` y al integrar en ella, si cambian `herramientas/migracion/` o el propio flujo.

## La publicación está apagada

Encenderla es decisión del propietario. No lo hace ningún agente. En GitHub, desde el navegador:

1. **Settings → Pages → Source: GitHub Actions.**
2. **Settings → Environments → `github-pages`**: permitir la rama `next-stop-2-pwa` (de serie solo suele dejar publicar a la rama principal).
3. **Settings → Secrets and variables → Actions → Variables**: crear `PUBLICAR_PWA` con el valor `si`.
4. **Actions → PWA**: repetir la última ejecución de `next-stop-2-pwa` (*Re-run all jobs*).

La dirección será `https://acastilloa10.github.io/Next-stop/`. Se publica exactamente la carpeta que ha pasado las pruebas. Para apagarla, borrar la variable: lo ya publicado sigue en línea hasta retirarlo en Settings → Pages.

## Límites

- Una versión nueva en `main` no lanza el flujo por sí sola: GitHub solo atiende a los cambios de `main` si el flujo está en `main`, y ahí no se toca nada. Hay que repetir la última ejecución o integrar un cambio. Por lo mismo, el botón *Run workflow* no aparece mientras el archivo no esté en `main`.
- Las pruebas usan Chromium. El iPhone real es la tarea T4.

## Lo mismo en un ordenador

```
cd herramientas/migracion && npm ci && npx playwright install chromium
./comprueba.sh CARPETA_CON_NextStop.js_Y_VOCES /tmp/dist /tmp/capturas
```

Si cambia `puente/icono.svg`, ejecutar `node iconos.js` para rehacer los PNG.
