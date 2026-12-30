// Pantalla «Mi progreso» de la portada: traer partidas de Scriptable, guardarlas en un archivo y volver a una copia.
// Se añade sobre la portada de la V29 sin tocarla, con sus mismos colores, letra y botones. Los datos los lleva nsPuente.
(() => {
  const NOMBRE = { en: "Inglés", ma: "Matemáticas" }, ARCHIVO = { en: "NextStop-partida.json", ma: "NextStop-mates.json" }, COLOR = { en: "#d6380f", ma: "#1d4ed8" }, TOPE = 2e7;
  const E = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const n = x => Number(x).toLocaleString("es-ES"), nivel = l => l ? String(l).replace(/^L(\d)$/, (_, d) => +d + 1) : "sin elegir", pl = (x, a, b) => `${n(x)} ${x === 1 ? a : b}`;
  const CSS = `
.trg{font:700 17px/1.2 Gabarito,system-ui,sans-serif;display:block;margin:0 auto;width:calc(100% - 40px);max-width:720px;min-height:54px;padding:13px 22px;border:0;border-radius:18px;background:var(--amb);color:#17202e;box-shadow:0 5px 0 #b98500;cursor:pointer;margin-bottom:22px;touch-action:manipulation}
.pgd{all:unset;position:fixed;inset:0;z-index:30;box-sizing:border-box;width:100%;height:100dvh;overflow-y:auto;overscroll-behavior:contain;background:var(--bg);color:#fff;font:400 18px/1.4 Gabarito,system-ui,sans-serif}.pgd:not([open]){display:none}
.pgd .in{max-width:640px;margin:0 auto;padding:calc(var(--st) + 54px) 20px calc(var(--sb) + 32px)}.pgd header{padding:0 0 8px;max-width:none}.pgd h2{font-size:clamp(31px,8.6vw,42px);font-weight:900;line-height:1.02;letter-spacing:-.02em;text-wrap:balance;outline:0}.pgd h3{font-size:24px;font-weight:900;line-height:1.1;margin:32px 0 6px}.pgd p{color:#c9cee6;text-wrap:pretty}.pgd p+p{margin-top:8px}.pgd b{color:#fff}
.pgd .bt{font:700 18px/1.2 Gabarito,system-ui,sans-serif;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;width:100%;min-height:54px;padding:13px 22px;margin-top:14px;border:0;border-radius:18px;background:#fff;color:#12162e;box-shadow:0 5px 0 #ffffff5c;cursor:pointer;touch-action:manipulation;transition:transform .12s,box-shadow .12s}.pgd .bt:active{transform:translateY(5px);box-shadow:0 0 0 #0000}.pgd .bt.a{background:var(--amb);color:#17202e;box-shadow:0 5px 0 #b98500}.pgd .bt.o{background:#2a3052;color:#fff;box-shadow:0 5px 0 #1c2140}.pgd .bt:disabled{opacity:.5;cursor:default}
.pgd .bt:focus-visible,.trg:focus-visible,.pgd input:focus-visible+.bt,.pgd textarea:focus-visible,.pgd .cp button:focus-visible,.pgd .lc:focus-visible,.pgd summary:focus-visible{outline:4px solid var(--amb);outline-offset:3px}.pgd .bt.a:focus-visible,.trg:focus-visible,.pgd input:focus-visible+.bt.a{outline-color:#fff}
.pgd input[type=file]{position:absolute;width:1px;height:1px;opacity:0}.pgd textarea{box-sizing:border-box;width:100%;margin-top:12px;padding:12px 14px;border:2px solid #4a5280;border-radius:14px;background:#1b2040;color:#fff;font:400 17px/1.4 Gabarito,system-ui,sans-serif;resize:vertical}.pgd textarea::placeholder{color:#a9b0d0}
.pgd .dos{display:flex;flex-wrap:wrap;gap:0 12px}.pgd .dos .bt{flex:1 1 150px}
.pgd .as{margin-top:18px;border-radius:20px;background:var(--c);padding:16px 18px 18px}.pgd .as h3{margin:0 0 8px;font-size:28px}.pgd table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.pgd th,.pgd td{text-align:right;padding:7px 0 7px 8px;font-weight:400;font-size:16px;white-space:nowrap}.pgd tr>:first-child{text-align:left;padding-left:0;white-space:normal}.pgd thead th{font-size:15px;font-weight:700}.pgd tbody tr{border-top:1px solid #ffffff4d}.pgd td:last-child{font-weight:900;font-size:18px}@media(max-width:360px){.pgd .as{padding-inline:14px}.pgd th,.pgd td,.pgd td:last-child{font-size:14px;padding-left:6px}.pgd thead th{font-size:13px}}
.pgd .av{margin-top:14px;padding:12px 16px;border-radius:16px;background:var(--amb);color:#17202e;font-size:17px;line-height:1.35}.pgd .av b{display:block;color:inherit;font-size:18px}.pgd .as .av{margin-top:12px}.pgd .av span{overflow-wrap:anywhere}.pgd .av:empty{display:none}
.pgd .lc{all:unset;box-sizing:border-box;display:block;width:100%;min-height:48px;margin-top:18px;text-align:center;color:#c9cee6;font-size:17px;text-decoration:underline;text-underline-offset:4px;cursor:pointer}.pgd details{border-top:1px solid #ffffff2e}.pgd summary{padding:14px 0;min-height:48px;box-sizing:border-box;font-weight:700;cursor:pointer}.pgd pre{margin:0 0 18px;white-space:pre-wrap;overflow-wrap:anywhere;font:400 15px/1.45 Gabarito,system-ui,sans-serif;color:#c9cee6}
.pgd .cp{list-style:none;margin:10px 0 0;padding:0}.pgd .cp button{all:unset;box-sizing:border-box;display:block;width:100%;padding:12px 0;min-height:54px;border-top:1px solid #ffffff2e;cursor:pointer}.pgd .cp b{display:block}.pgd .cp span{color:#c9cee6;font-size:16px}`;
  let d, cambio, vez = 0;
  const vacia = () => !nsPuente.resumen("en") && !nsPuente.resumen("ma");
  const q = s => d.querySelector(s);
  const pinta = (titulo, html) => { vez++; d.querySelector(".in").innerHTML = `<header><div><h2 id="pgt" tabindex="-1">${titulo}</h2></div></header>${html}`; d.scrollTop = 0; q("h2").focus({ preventScroll: true }) };
  const avisa = (sel, titulo, texto) => { const a = q(sel); if (a) a.innerHTML = `<b>${E(titulo)}</b><span>${E(texto)}</span>` };
  const tabla = (cab, filas) => `<table><thead><tr><th><span hidden>Dato</span></th>${cab.map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${[["Nivel", r => r?.lvl ? nivel(r.lvl) : "–"], ["Puntos", r => n(r?.xp || 0)], ["Lecciones", r => n(r?.lecciones || 0)], ["Días de práctica", r => n(r?.dias || 0)]].map(([t, f]) => `<tr><th scope="row">${t}</th>${filas.map(r => `<td>${E(f(r))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const fecha = c => { const x = /T/.test(c.cuando) ? new Date(c.cuando) : new Date(c.cuando + "T12:00"); return x.toLocaleDateString("es-ES", { day: "numeric", month: "long" }) + (/T/.test(c.cuando) ? ", " + x.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }) : "") };
  const PORQUE = { "antes de traer": "Antes de traer progreso", "antes de volver": "Antes de volver a una copia", "": "Copia del día" };

  async function inicio(mensaje) {
    const hay = ["en", "ma"].filter(k => nsPuente.resumen(k));
    pinta("Mi progreso", `<p>Trae lo que llevas en Scriptable y se suma a lo que tengas aquí. En Scriptable no se borra nada.</p>
<div class="av" role="alert" id="pga"></div>
<h3>Traer desde Scriptable</h3><p>En la app Archivos, abre la carpeta Scriptable y elige <b>${ARCHIVO.en}</b>${window.nsSinMates ? `. Si también tienes <b>${ARCHIVO.ma}</b>, puedes marcar los dos a la vez: esta versión no abre Matemáticas, pero guarda su progreso` : ` y <b>${ARCHIVO.ma}</b>. Puedes marcar los dos a la vez`}.</p>
<input type="file" id="pgf" multiple accept=".json,.txt,application/json,text/plain"><label class="bt a" for="pgf">Elegir archivos</label>
<p style="margin-top:22px"><label for="pgc">Para inglés también vale el código de «Pasar mi partida», en Ajustes.</label></p><textarea id="pgc" rows="3" placeholder="Pega aquí el código" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false"></textarea><button type="button" class="bt o" id="pgi">Cargar código</button>
<h3>Guardar en un archivo</h3><p>${hay.length ? "Son iguales que los de Scriptable, así que sirven para volver allí o como copia de seguridad." : "Cuando tengas progreso, aquí podrás guardarlo en un archivo."}</p>${hay.length ? `<div class="dos">${hay.map(k => `<button type="button" class="bt o" data-ex="${k}">${NOMBRE[k]}</button>`).join("")}</div>` : ""}
<div id="pgl"></div><button type="button" class="bt" id="pgx">Cerrar</button><button type="button" class="lc" id="pgw">Licencias</button>`);
    if (mensaje) avisa("#pga", ...mensaje);
    q("#pgf").onchange = async ev => { const F = [...ev.target.files]; if (F.length) lee(await Promise.all(F.map(async f => { if (f.size > TOPE) return { nombre: f.name, error: "Es demasiado grande para ser una partida" }; try { return { nombre: f.name, texto: await f.text() } } catch { return { nombre: f.name, error: "No se ha podido leer. Si está en iCloud, descárgalo antes" } } }))) };
    q("#pgi").onclick = () => { const t = q("#pgc").value.trim(); t ? lee([{ nombre: "Código", texto: t }]) : avisa("#pga", "Falta el código", "Pégalo en el recuadro y vuelve a tocar «Cargar código».") };
    d.querySelectorAll("[data-ex]").forEach(b => b.onclick = () => exporta(b.dataset.ex)); q("#pgx").onclick = cierra; q("#pgw").onclick = licencias;
    const esta = vez, L = await nsPuente.copias().catch(() => []); if (esta !== vez || !L.length) return;
    q("#pgl").innerHTML = `<h3>Volver a una copia</h3><p>La app guarda una copia al día y otra antes de cada cambio grande.</p><ul class="cp">${L.map((c, i) => `<li><button type="button" data-cp="${i}"><b>${NOMBRE[c.k]} · ${E(fecha(c))}</b><span>${PORQUE[c.motivo] ?? "Copia"}. ${c.hay ? `Nivel ${E(nivel(c.hay.lvl))}, ${pl(c.hay.xp, "punto", "puntos")}` : "Sin progreso"}</span></button></li>`).join("")}</ul>`;
    d.querySelectorAll("[data-cp]").forEach(b => b.onclick = () => confirma(L[+b.dataset.cp]));
  }

  // Resumen antes de aceptar: hasta aquí no se ha guardado nada
  function lee(textos, otra) {
    const { planes, malos } = nsPuente.prepara(textos), mal = malos.map(m => `${m.nombre}: ${m.motivo}.`).join(" ");
    if (!planes.length) return inicio([malos.length === 1 ? "No se ha traído nada" : "No se ha traído ningún archivo", mal + " Tu progreso sigue igual."]);
    pinta("¿Sumamos esto?", `<p>Todavía no se ha cambiado nada. Mira cómo quedará.</p>${otra ? `<div class="av" role="alert" data-otra><b>Tu progreso ha cambiado</b><span>Hemos vuelto a hacer la cuenta y no se ha guardado nada. Revísala antes de seguir.</span></div>` : ""}${malos.length ? `<div class="av" role="alert"><b>${malos.length === 1 ? "Un archivo no vale" : `${malos.length} archivos no valen`}</b><span>${E(mal)}</span></div>` : ""}
${planes.map(p => `<section class="as" style="--c:${COLOR[p.k]}" data-as="${p.k}"><h3>${NOMBRE[p.k]}</h3>${tabla(["Aquí", "Se trae", "Quedará"], [p.aqui, p.viene, p.queda])}${epoca(p)}</section>`).join("")}
<button type="button" class="bt a" id="pgs">Sumar a mi progreso</button><button type="button" class="bt o" id="pgn">Cancelar</button>`);
    q("#pgn").onclick = () => inicio();
    q("#pgs").onclick = () => hace(() => nsPuente.acepta(planes), "Progreso traído", planes.map(p => p.k), () => lee(textos, true));
  }
  // «Empezar de cero» sube un contador: las lecciones superadas las pone solo la partida con el contador más alto
  const epoca = p => { const T = [];
    if (p.ep > 0) T.push(`En el progreso que traes has usado «Empezar de cero» más veces que aquí, así que mandan sus lecciones. ${p.aqui.lecciones ? `Se ${p.aqui.lecciones === 1 ? "cerrará la lección superada" : `cerrarán las ${n(p.aqui.lecciones)} lecciones superadas`} de aquí si no ${p.aqui.lecciones === 1 ? "está" : "están"} también allí.` : ""}`);
    if (p.ep < 0) T.push("Aquí has usado «Empezar de cero» más veces, así que mandan las lecciones de aquí. Las que traes no se suman; los puntos y los días, sí.");
    if (p.epArchivos) T.push("Entre los archivos elegidos hay uno de antes de «Empezar de cero». Sus lecciones superadas no se suman.");
    return T.length ? `<div class="av" data-ep><b>Hay un «Empezar de cero» por medio</b><span>${T.join(" ")}</span></div>` : "" };

  async function hace(f, titulo, K, otra) {
    d.querySelectorAll("button").forEach(b => b.disabled = true); d.dataset.ocupada = 1; let copias;
    try { copias = await f() } catch (e) { delete d.dataset.ocupada; if (e?.cambio && otra) return otra(); return inicio(["No se ha podido guardar", `${e?.message || e}. Tu progreso sigue igual.`]) }
    delete d.dataset.ocupada; const ids = Object.values(copias); if (ids.length) cambio = true;
    pinta(ids.length ? titulo : "Ya lo tenías todo", `<p>${ids.length ? "Ya está guardado en este dispositivo." : "No había nada nuevo que sumar."}</p>${K.map(k => { const r = nsPuente.resumen(k); return `<section class="as" style="--c:${COLOR[k]}"><h3>${NOMBRE[k]}</h3><p style="color:#fff">${r ? `Nivel ${E(nivel(r.lvl))}, ${pl(r.xp, "punto", "puntos")} y ${pl(r.lecciones, "lección superada", "lecciones superadas")}.` : "Sin progreso."}</p></section>` }).join("")}
<button type="button" class="bt a" id="pgx">Listo</button>${ids.length ? `<button type="button" class="bt o" id="pgu">Deshacer</button>` : ""}`);
    q("#pgx").onclick = cierra; if (ids.length) { const antes = foto(K); q("#pgu").onclick = () => hace(() => nsPuente.vuelve(ids, antes), "Cambio deshecho", K) }
  }

  // Avisos de las piezas de otros que lleva la app. Están en la app base, así que se leen también sin conexión
  async function licencias() {
    pinta("Licencias", `<p>Next Stop usa estas piezas hechas por otras personas. Los textos originales están en inglés.</p><div class="av" role="alert" id="pga"></div><div id="pgli" style="margin-top:16px"></div><button type="button" class="bt" id="pgn">Volver</button>`);
    q("#pgn").onclick = () => inicio(); const esta = vez;
    const t = await fetch("licencias.txt").then(r => r.ok ? r.text() : Promise.reject()).catch(() => ""); if (esta !== vez) return;
    if (!t) return avisa("#pga", "No se han podido abrir", "Inténtalo otra vez cuando tengas conexión.");
    q("#pgli").innerHTML = t.split(/^=+\n/m).map(x => { const i = x.indexOf("\n"); return `<details><summary>${E(x.slice(0, i))}</summary><pre>${E(x.slice(i + 1).trim())}</pre></details>` }).join("");
  }

  const foto = K => Object.fromEntries(K.map(k => [k, nsPuente.exporta(k)]));
  function confirma(c, otra) { const antes = foto([c.k]);
    pinta("¿Volver a esta copia?", `<p>${NOMBRE[c.k]}, ${E(fecha(c))}. Sustituye a lo que tienes ahora. Antes se guarda otra copia, por si cambias de idea.</p>${otra ? `<div class="av" role="alert" data-otra><b>Tu progreso ha cambiado</b><span>No se ha guardado nada. Mira cómo está ahora antes de seguir.</span></div>` : ""}<section class="as" style="--c:${COLOR[c.k]}"><h3>${NOMBRE[c.k]}</h3>${tabla(["Ahora", "Quedará"], [nsPuente.resumen(c.k), c.hay])}</section>
<button type="button" class="bt a" id="pgs">Volver a esta copia</button><button type="button" class="bt o" id="pgn">Cancelar</button>`);
    q("#pgn").onclick = () => inicio(); q("#pgs").onclick = () => hace(() => nsPuente.vuelve([c.id], antes), "Copia recuperada", [c.k], () => confirma(c, true));
  }

  // En el iPhone abre el menú de compartir («Guardar en Archivos»). Si no se puede compartir un archivo, lo descarga
  async function exporta(k) {
    const f = new File([nsPuente.exporta(k)], ARCHIVO[k], { type: "application/json" });
    if (navigator.canShare?.({ files: [f] })) try { return await navigator.share({ files: [f] }) } catch (e) { if (e?.name === "AbortError") return }
    const a = document.createElement("a"), u = URL.createObjectURL(f); a.href = u; a.download = ARCHIVO[k]; a.click(); setTimeout(() => URL.revokeObjectURL(u), 6e4);
  }

  function cierra() { if (d.dataset.ocupada) return; d.close(); if (cambio) { cambio = false; return window.nsOpen("hub") } document.querySelector(".trg,.trg2")?.focus({ preventScroll: true }) }
  const abre = () => { d.showModal(); inicio() };

  window.nsProgreso = () => {
    const s = document.createElement("style"); s.textContent = CSS; document.head.append(s); cambio = false;
    d = document.createElement("dialog"); d.className = "pgd"; d.setAttribute("aria-labelledby", "pgt"); d.innerHTML = `<div class="in"></div>`; d.addEventListener("cancel", e => { e.preventDefault(); cierra() }); document.body.append(d);
    const b = document.createElement("button"); b.type = "button"; b.className = "trg"; b.onclick = abre;
    // Sin progreso, el botón va arriba, a la vista. Después pasa al pie, junto a la versión
    if (vacia()) { b.textContent = "Traer mi progreso de Scriptable"; document.getElementById("h").after(b) }
    else { b.textContent = "Mi progreso"; const v = document.querySelector(".ver"); if (v) { b.className = "trg2"; v.append(b) } else document.body.append(b) }
  };
})();
