// Dibuja los iconos PNG a partir de puente/icono.svg: node iconos.js. Solo hace falta repetirlo si cambia el SVG (prueba.js avisa).
// iPhone no usa SVG para la pantalla de inicio: necesita un PNG de 180 opaco. 192 y 512 son para el manifiesto.
const fs = require("fs"), path = require("path"), { chromium } = require("playwright"), dir = path.join(__dirname, "puente");
(async () => {
  const b = await chromium.launch(), svg = "data:image/svg+xml;base64," + fs.readFileSync(path.join(dir, "icono.svg")).toString("base64");
  for (const n of [180, 192, 512]) {
    const p = await b.newPage({ viewport: { width: n, height: n } });
    await p.setContent(`<style>body{margin:0;background:#12162e}img{display:block;width:100vw}</style><img src="${svg}">`);
    await p.locator("img").evaluate(i => i.decode()); await p.screenshot({ path: path.join(dir, `icono-${n}.png`) });
  }
  await b.close();
})();
