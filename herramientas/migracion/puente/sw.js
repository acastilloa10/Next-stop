// La app base se guarda entera al instalar. Las voces van en otra caché, que sobrevive a las versiones nuevas
const BASE = "ns-base-__HUELLA__", RUTAS = ["__RUTAS__"];
self.addEventListener("install", e => e.waitUntil(caches.open(BASE).then(c => c.addAll(RUTAS.map(r => new Request(r, { cache: "reload" }))))));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("ns-base-") && k !== BASE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("message", e => { if (e.data === "entra") self.skipWaiting() });   // lo pide puente.js al abrir la app
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => (await (await caches.open(BASE)).match(e.request, { ignoreSearch: true })) || fetch(e.request))());
});
