// Simulación determinista del service worker real; no sustituye navegador/iPhone.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('./puente/sw.js',import.meta.url),'utf8');
const bridge=readFileSync(new URL('./puente/puente.js',import.meta.url),'utf8');
const voiceCache=bridge.match(/\bconst\s+VOCES\s*=\s*['"]([^'"]+)['"]/u)?.[1];
assert.ok(voiceCache,'No se encontró el nombre real de la caché de voces');
const stores=new Map([[voiceCache,new Map([['voice','saved']])]]);
let served='A', offline=false, claims=0;
const caches={
 async keys(){return [...stores.keys()]},
 async delete(k){return stores.delete(k)},
 async open(k){
  if(!stores.has(k)) stores.set(k,new Map());
  const m=stores.get(k);
  return {async addAll(rs){if(offline) throw Error('offline');for(const r of rs)m.set(r.url,served)},
   async match(r){return m.get(r.url)}};
 }
};
class Request {constructor(url){this.url=new URL(url,'https://example.test/Next-stop/').href;this.method='GET'}}
function worker(version){
 const handlers={};
 const self={addEventListener:(k,f)=>handlers[k]=f,clients:{claim:async()=>{claims++}},skipWaiting(){}};
 vm.runInNewContext(source.replace('__HUELLA__',version).replace('["__RUTAS__"]','["./","index.html"]'),
 {self,caches,Request,URL,location:{origin:'https://example.test'},fetch:async()=>{if(offline)throw Error('offline');return served}});
 return {async event(k){let promise;handlers[k]({waitUntil:p=>{promise=p}});await promise},
 async read(){let promise;handlers.fetch({request:new Request('index.html'),respondWith:p=>{promise=p}});return await promise}};
}
for(const version of ['A','B','A']){
 served=version;offline=false;
 const w=worker(version);
 await w.event('install');await w.event('activate');
 offline=true;
 assert.equal(await w.read(),version);
 assert.deepEqual((await caches.keys()).filter(k=>k.startsWith('ns-base-')),['ns-base-'+version]);
 assert.equal(stores.get(voiceCache)?.get('voice'),'saved','Se perdió la caché de voces en '+version);
}
assert.equal(claims,3);
console.log('Rollback simulado A→B→A: caché base, lectura offline y conservación de voces OK');
