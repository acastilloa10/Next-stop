// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: red; icon-glyph: subway;
// Next Stop: ingles y matematicas. Funciona sin internet.
const NSV = __VERSION__;
// Tus partidas se guardan en la carpeta de Scriptable: NextStop-partida.json (ingles) y NextStop-mates.json.
const DATA = [
__DATOS__
].join("");
const PARTS = __PARTES__;
const HUB = [
__PORTADA__
].join("");
const SHELL = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>html,body{height:100%;margin:0;background:#12162e}#esq{position:fixed;inset:0;display:flex;flex-direction:column;background:#12162e}#esq i{display:block;flex:1}#esq b{display:block;height:28px}@media(prefers-reduced-motion:no-preference){.depart27{animation:go27 1.15s ease-in-out infinite alternate}@keyframes go27{to{transform:translateX(280px)}}}#ns{position:fixed;left:24px;right:24px;top:calc(env(safe-area-inset-top,0px) + 70px);color:#fff;font:600 20px/1.45 -apple-system,sans-serif}</style></head><body><div id="esq"><u style="height:calc(env(safe-area-inset-top,0px) + 200px)"></u><i style="background:linear-gradient(#d6380f,#e8682b 55%,#7a2c1c 80%,#5a1f16)"></i><b></b><i style="background:linear-gradient(#1d4ed8,#3f73e6 45%,#5a86dd 75%,#101c4e)"></i><u style="height:calc(env(safe-area-inset-bottom,0px) + 56px)"></u></div><div id="ns"><div style="text-align:center;letter-spacing:3px">NEXT STOP</div><svg aria-hidden="true" viewBox="0 0 300 38" style="display:block;width:230px;margin:10px auto"><path d="M10 19H290" stroke="#55719c" stroke-width="5" stroke-linecap="round"/><g fill="#fff"><circle cx="10" cy="19" r="5"/><circle cx="150" cy="19" r="5"/><circle cx="290" cy="19" r="5"/></g><circle class="depart27" cx="10" cy="19" r="9" fill="#ffca44"/></svg></div><script>
window.nsErr=[];window.nsFail=function(e){var t=String(e&&e.message||e);window.nsErr.push(t);var d=document.getElementById("ns");if(d)d.textContent="No se ha podido abrir. Motivo: "+t};
window.onerror=function(m,u,l){window.nsFail(m+" ("+l+")")};
window.nsSave={en:__EN__,ma:__MA__};
window.nsState=function(){return JSON.stringify(window.nsSave)};
(function(){var L=[];[window,document].forEach(function(t){var a=t.addEventListener;t.addEventListener=function(n,f,o){L.push([t,n,f,o]);return a.call(t,n,f,o)}});
// Oido: la pagina pide dictado y el iPhone contesta. b=1: se escucha al cerrar la pagina y luego se vuelve a abrir igual
window.nsAsk=null;window.nsHR=null;
window.nsDictate=function(loc,o){return new Promise(function(r){var id=Date.now();window.nsHR={id:id,r:r};window.nsAsk={id:id,loc:loc||"en-GB",b:o&&o.b?1:0,t:id}})};
window.nsPlanB=function(){if(window.nsHR)window.nsAsk={id:window.nsHR.id,loc:"en-GB",b:1,t:Date.now()}};
window.nsCancel=function(){window.nsAsk=null;window.nsHR=null};
window.nsTake=function(b){var a=window.nsAsk;if(!a||a.b!==b)return null;window.nsAsk=null;return Date.now()-a.t<90000?JSON.stringify(a):null};
window.nsHeard=function(id,t,err){var h=window.nsHR;if(!h||h.id!==id)return 0;window.nsHR=null;h.r({t:t||"",err:err||""});return 1};
window.nsVN=__VN__;window.nsV=29;window.nsEst=__E__;
window.nsInfo=function(v,f){window.nsEst=v>0?v:f?-1:0;if(window.nsPinta)return window.nsPinta();if(v>0)window.nsBanda(v)};
window.nsBanda=function(v){var R=document.getElementById("run");if(R&&!R.hidden)return setTimeout(function(){window.nsPinta||window.nsBanda(v)},1500);var d=document.createElement("div");d.setAttribute("role","status");d.style.cssText="position:fixed;z-index:9999;left:16px;right:16px;top:calc(env(safe-area-inset-top,0px) + 56px);padding:12px 16px;border-radius:16px;background:#ffc21a;color:#17202e;font:600 16px/1.35 Gabarito,sans-serif;box-shadow:0 10px 26px #0006";d.textContent="Nueva versi\u00f3n disponible. Ya est\u00e1 descargada: se pone al cerrar y abrir la app.";d.onclick=function(){d.remove()};document.body.appendChild(d);setTimeout(function(){d.remove()},9000)};window.nsVQ=[];window.nsVR={};
window.nsVoz=function(K){return new Promise(function(r){if(!window.nsVN)return r(null);var id=Date.now()+"."+Math.random().toString(36).slice(2,7),f=0,e=function(x){if(!f){f=1;delete window.nsVR[id];r(x)}};window.nsVR[id]=e;window.nsVQ.push([id,K]);setTimeout(function(){e(null)},6000)})};
window.nsVTake=function(){return window.nsVQ.length?JSON.stringify(window.nsVQ.splice(0)):null};
window.nsVGive=function(id,o){var h=window.nsVR[id];if(h)h(o);return 1};
window.nsOpen=function(id,tapa){if(!window.nsPack[id]){window.nsEspera=[id,tapa];return}window.nsEspera=null;if(window.nsStopEnglish){window.nsStopEnglish();window.nsStopEnglish=null}window.nsCancel();window.nsPinta=null;L.forEach(function(x){x[0].removeEventListener(x[1],x[2],x[3])});L=[];try{history.replaceState(null,"",location.pathname)}catch(e){}
document.open();document.write(window.nsPack[id]);document.close();(window.nsFA||[]).forEach(function(x){try{document.fonts.add(x)}catch(e){}});try{window.scrollTo(0,0)}catch(e){}
if(tapa&&document.body){var t=document.createElement("div");t.setAttribute("aria-hidden","true");t.style.cssText="position:fixed;inset:0;z-index:99999;pointer-events:none;overflow:hidden";t.attachShadow({mode:"open"}).innerHTML="<style>"+tapa.c.split(":root").join(":host")+"*{animation:none!important;transition:none!important}<\/style>"+tapa.h;document.body.appendChild(t);requestAnimationFrame(function(){requestAnimationFrame(function(){var a=t.animate([{opacity:1},{opacity:0}],{duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:240,easing:"ease-out",fill:"forwards"}),q=function(){t.remove()};a.onfinish=q;setTimeout(q,900)})})}
window.addEventListener("error",function(e){window.nsErr.push(id+": "+e.message+" ("+e.lineno+")")})}})();
function un(d,N){var o=new Uint8Array(N),n=0,p=d[0],lc=p%9,q=(p/9)|0,lp=q%5,pb=(q/5)|0,R=4294967295,C=0,k=14,i;for(i=0;i<4;i++)C=C*256+d[k++];
function A(z){var a=new Uint16Array(z);a.fill(1024);return a}
function nz(){if(R<16777216){R*=256;C=C*256+d[k++]}}
function B(P,i){var v=P[i],b=(R>>>11)*v,r;if(C<b){R=b;P[i]=v+((2048-v)>>5);r=0}else{R-=b;C-=b;P[i]=v-(v>>5);r=1}nz();return r}
function T(P,f,z){var m=1;for(var i=0;i<z;i++)m=(m<<1)|B(P,f+m);return m-(1<<z)}
function V(P,f,z){var m=1,s=0,b;for(var i=0;i<z;i++){b=B(P,f+m);m=(m<<1)|b;s|=b<<i}return s}
function W(z){var s=0;while(z-->0){R=Math.floor(R/2);var t=C>=R?1:0;if(t)C-=R;nz();s=s*2+t}return s}
function H(){var c=A(2),lo=A(128),mi=A(128),hi=A(256);return function(s){if(!B(c,0))return T(lo,s<<3,3);if(!B(c,1))return 8+T(mi,s<<3,3);return 16+T(hi,0,8)}}
var lit=A(768<<(lc+lp)),iM=A(192),iR=A(12),g0=A(12),g1=A(12),g2=A(12),l0=A(192),ps=A(256),pd=A(128),al=A(16),ml=H(),rl=H(),st=0,r0=0,r1=0,r2=0,r3=0;
while(n<N){var s=n&((1<<pb)-1),len;if(!B(iM,(st<<4)+s)){var pv=n?o[n-1]:0,L=768*(((n&((1<<lp)-1))<<lc)+(pv>>(8-lc))),m=1;if(st>=7){var mb=o[n-r0-1];do{var t=(mb>>7)&1;mb=(mb<<1)&255;var b=B(lit,L+((1+t)<<8)+m);m=(m<<1)|b;if(t!==b)break}while(m<256)}while(m<256)m=(m<<1)|B(lit,L+m);o[n++]=m-256;st=st<4?0:st<10?st-3:st-6;continue}
if(B(iR,st)){if(!B(g0,st)){if(!B(l0,(st<<4)+s)){st=st<7?9:11;o[n]=o[n-r0-1];n++;continue}}else{var x;if(!B(g1,st))x=r1;else{if(!B(g2,st))x=r2;else{x=r3;r3=r2}r2=r1}r1=r0;r0=x}len=rl(s);st=st<7?8:11}
else{r3=r2;r2=r1;r1=r0;len=ml(s);st=st<7?7:10;var sl=T(ps,(len<4?len:3)<<6,6);if(sl<4)r0=sl;else{var z=(sl>>1)-1;r0=(2|(sl&1))*Math.pow(2,z);if(sl<14)r0+=V(pd,r0-sl,z);else r0+=W(z-4)*16+V(al,0,4)}if(r0>=n)throw new Error("El codigo no esta completo")}
for(len+=2;len>0&&n<N;len--,n++)o[n]=o[n-r0-1]}return o}
setTimeout(function(){try{if(!(window.CSS&&CSS.supports("color","light-dark(#000,#fff)")))throw new Error("Hace falta iOS 17.5 o posterior");
var b=atob("__DATA__"),u=new Uint8Array(b.length),i;for(i=0;i<b.length;i++)u[i]=b.charCodeAt(i);b=null;var D=new DataView(u.buffer),z=D.getUint32(0,true),N=D.getUint32(4,true),f=8+z,FA=[];
[["Gabarito","400 900"],["KM","400"],["KI","400"],["K2","400"]].forEach(function(k){var l=D.getUint32(f,true);f+=4;var x=new FontFace(k[0],u.slice(f,f+l),{weight:k[1]});document.fonts.add(x);FA.push(x);f+=l});window.nsFA=FA;
window.nsPack={hub:new TextDecoder().decode(Uint8Array.from(atob("__HB__"),function(c){return c.charCodeAt(0)}))};
var listo=function(t){var P=JSON.parse(t);window.nsPack.en=P.en;window.nsPack.ma=P.ma;var e=window.nsEspera;if(e)window.nsOpen(e[0],e[1])},aqui=function(){try{listo(new TextDecoder().decode(un(u.subarray(8,8+z),N)))}catch(e){window.nsErr.push("abrir: "+(e&&e.message||e))}};
var hub=function(){var q=document.getElementById("esq");window.nsOpen("hub",q&&{c:document.querySelector("style").textContent.replace("#ns{","#nada{"),h:q.outerHTML});setTimeout(function(){var h=0;try{var w=new Worker(URL.createObjectURL(new Blob([un.toString()+";onmessage=function(m){postMessage(new TextDecoder().decode(un(m.data[0],m.data[1])))}"],{type:"text/javascript"})));w.onmessage=function(m){if(h)return;h=1;w.terminate();listo(m.data)};w.onerror=function(){if(!h){h=1;aqui()}};w.postMessage([u.slice(8,8+z),N]);setTimeout(function(){if(!h){h=1;w.terminate();aqui()}},9000)}catch(e){if(!h){h=1;aqui()}}},120)};
Promise.race([FA[0].load(),new Promise(function(r){setTimeout(r,700)})]).then(hub,function(e){window.nsErr.push("letra: "+e);hub()});FA.slice(1).forEach(function(x){x.load().catch(function(){})})}catch(e){window.nsFail(e)}},0);
<\/script></body></html>`;
let fm = FileManager.local();
try { const c = FileManager.iCloud(); c.documentsDirectory(); fm = c } catch (e) {}
const dir = fm.documentsDirectory(), at = n => fm.joinPath(dir, n);
const BOX = { en: { file: at("NextStop-partida.json"), copy: at("NextStop-copia.json") }, ma: { file: at("NextStop-mates.json"), copy: at("NextStop-mates-copia.json") } };
async function read(f) { try { if (!fm.fileExists(f)) return null; if (fm.isFileDownloaded && !fm.isFileDownloaded(f)) await fm.downloadFileFromiCloud(f); const t = fm.readString(f); JSON.parse(t); return t } catch (e) { return null } }
for (const k in BOX) { const x = BOX[k]; x.saved = (await read(x.file)) || (await read(x.copy)); x.copied = false }
function write(all) { let S; try { S = JSON.parse(all) } catch (e) { return } for (const k in BOX) { const x = BOX[k], t = S && S[k]; if (typeof t !== "string" || !t || t === x.saved) continue; try { JSON.parse(t); if (!x.copied && x.saved) { fm.writeString(x.copy, x.saved); x.copied = true } fm.writeString(x.file, t); x.saved = t } catch (e) { console.warn(String(e)) } } }
// Aviso diario: catorce avisos sueltos, cada uno con una palabra o un truco. Se renuevan cada vez que se usa la app
let avSig = "";
async function remind() { try { if (typeof Notification === "undefined") return; const P = k => { try { return JSON.parse(BOX[k].saved) || {} } catch (e) { return {} } }, e = P("en"), m = P("ma");
  const av = [e.av, m.av].filter(Boolean).sort((a, b) => b.t - a.t)[0] || { on: 1, h: 8, m: 0 }, L = [e.avm, m.avm].filter(x => Array.isArray(x) && x.length), sig = JSON.stringify([av, L]);
  if (sig === avSig || (av.on && !L.length)) return; avSig = sig;
  const ids = Array.from({ length: 14 }, (_, i) => "nextstop-aviso-" + i); await Notification.removePending(ids); if (!av.on) return;
  const d = new Date(); d.setHours(av.h, av.m, 0, 0); if (d <= new Date()) d.setDate(d.getDate() + 1);
  for (let i = 0; i < 14; i++) { const q = L[i % L.length], x = q[Math.floor(i / L.length) % q.length], n = new Notification(), w = new Date(d.getTime()); w.setDate(d.getDate() + i);
    n.identifier = ids[i]; n.threadIdentifier = "nextstop"; n.title = String(x[0]); n.body = String(x[1]); n.sound = "default"; try { n.openURL = URLScheme.forRunningScript() } catch (e) {} n.setTriggerDate(w); await n.schedule() }
} catch (e) { console.warn(String(e)) } }
async function say(title, text) { const a = new Alert(); a.title = title; a.message = text; a.addAction("Copiar"); a.addCancelAction("Cerrar"); if (await a.presentAlert() === 0) Pasteboard.copyString(title + "\n" + text) }
// Voz natural: un archivo aparte, que se elige una sola vez. Cada frase se guarda suelta en este iPhone
const VF = FileManager.local(); let VD = "", vn = 0;
try { VD = VF.joinPath(VF.libraryDirectory(), "NextStopVoz"); vn = JSON.parse(VF.readString(VF.joinPath(VD, "indice.json"))).n || 0 } catch (e) {}
function meter(t) { if (!t || t.slice(0, 200).indexOf('"nsvoces"') < 0) return -1; if (!VF.fileExists(VD)) VF.createDirectory(VD, true); let i = t.indexOf("\n"), n = 0; const H = JSON.parse(t.slice(0, i));
  while (i < t.length - 1) { let j = t.indexOf("\n", i + 1); if (j < 0) j = t.length; const k = t.indexOf("|", i); if (k > 0 && k < j) { VF.writeString(VF.joinPath(VD, t.slice(i + 1, k)), t.slice(k + 1, j)); n++ } i = j }
  if (n < H.n) throw new Error("Ha llegado incompleto: " + n + " de " + H.n + ". Vuelve a copiarlo o usa el archivo."); vn = VF.listContents(VD).filter(f => !/^(indice|dec)/.test(f)).length; VF.writeString(VF.joinPath(VD, "indice.json"), JSON.stringify({ v: H.v, n: vn, total: H.total || H.n })); return n }
async function leer(p) { for (const F of [VF, fm]) { try { if (F.isFileDownloaded && F.fileExists(p) && !F.isFileDownloaded(p)) await F.downloadFileFromiCloud(p) } catch (e) {} try { const t = F.readString(p); if (t) return t } catch (e) {} } return "" }
async function aviso(title, text) { const a = new Alert(); a.title = title; a.message = text; a.addAction("Seguir"); try { await a.presentAlert() } catch (e) {} }
// Actualizar: basta con dejar el archivo nuevo en la carpeta de Scriptable. La app lo encuentra, se cambia a si misma y se vuelve a abrir
let YO = ""; try { YO = module.filename || "" } catch (e) {}
const VISTO = () => VF.joinPath(VF.libraryDirectory(), "NextStop-visto.json"), nom = p => p.split("/").pop();
function poner(t) { const m = /\nconst NSV = (\d+);/.exec(t || ""); if (!m || !/Script\.complete\(\);\s*$/.test(t)) return 0; const v = +m[1]; if (v <= NSV || !YO) return -v;
  let F = fm; try { if (!F.fileExists(YO)) F = VF } catch (e) { F = VF } let old = ""; try { old = F.readString(YO); VF.writeString(VF.joinPath(VF.libraryDirectory(), "NextStop-anterior.js"), old) } catch (e) {}
  F.writeString(YO, t); if (F.readString(YO) !== t) { if (old) F.writeString(YO, old); throw new Error("No se ha podido guardar la versión nueva. Sigues con la que tenias.") } return v }
let estreno = 0;
async function buscar() { let V = {}, v = 0; try { V = JSON.parse(VF.readString(VISTO())) || {} } catch (e) {} const S0 = JSON.stringify(V); if (V._v !== NSV) { if (BOX.en.saved || BOX.ma.saved) estreno = 1; V._v = NSV }
  for (const F of fm === VF ? [VF] : [fm, VF]) { let D = "", L = []; try { D = F.documentsDirectory(); L = F.listContents(D) } catch (e) {}
    for (const f0 of L) { const f = f0.replace(/^\.(.+)\.icloud$/, "$1"), js = /^Next Stop.*\.js$/i.test(f), vz = /^Next Stop voces.*\.json$/i.test(f); if (!js && !vz) continue; const p = F.joinPath(D, f); if (js && YO && nom(p) === nom(YO)) continue;
      try { if (F.isFileDownloaded && !F.isFileDownloaded(p)) await F.downloadFileFromiCloud(p); let sg = ""; try { sg = F.fileSize(p) + "|" + (+F.modificationDate(p) || 0) } catch (e) {} if (sg && V[p] === sg) continue; const t = F.readString(p);
        if (js) { const x = poner(t); if (x > 0) { v = Math.max(v, x); try { F.remove(p) } catch (e) {} continue } } else meter(t); V[p] = sg } catch (e) { console.warn(String(e)) } } }
  if (JSON.stringify(V) !== S0) try { VF.writeString(VISTO(), JSON.stringify(V)) } catch (e) {} return v }
// Por internet: mira si hay version nueva sin hacer esperar. Se descarga por detras y se estrena al abrir la app la vez siguiente
const WEB = "https://raw.githubusercontent.com/acastilloa10/Next-stop/main/"; let VOZW = 0;
async function traer(f, seg) { const q = new Request(WEB + f + "?t=" + Date.now()); q.timeoutInterval = seg; const t = await q.loadString(); if (q.response && q.response.statusCode !== 200) throw new Error("web " + q.response.statusCode); return t }
let MIRA = 0, fallo = 0, yaV = 0;
function mirar() { return MIRA || (MIRA = mira().then(v => { MIRA = 0; if (v > 0) yaV = v; return yaV })) }
async function mira() { if (!WEB) return 0; fallo = 0; try { const j = JSON.parse(await traer("version.json", 8)); let V = {}; try { V = JSON.parse(VF.readString(VISTO())) || {} } catch (e) {}
    let v = 0; if (j.v > Math.max(NSV, yaV)) { const t = await traer("NextStop.js", 90); if (!j.n || t.length === j.n) v = Math.max(0, poner(t)) }
    for (const z of j.voces || []) try { if (VD && (!(V._z || {})[z.f + z.v] || !vn)) { const t = await traer(z.f, 180); if (meter(t) > 0) { try { V = JSON.parse(VF.readString(VISTO())) || {} } catch (e) {} V._z = Object.assign({}, V._z, { [z.f + z.v]: 1 }); VF.writeString(VISTO(), JSON.stringify(V)); VOZW = 1 } } } catch (e) { fallo = v ? 0 : 1; console.warn(String(e)) }
    return v } catch (e) { fallo = 1; console.warn(String(e)); return 0 } }
async function otra(v) { await aviso("Next Stop se ha actualizado", "Ya tienes la versión " + v + ". Tu progreso sigue igual. Al tocar Seguir se abre de nuevo.\n\nSi no se abre sola, tócala otra vez."); try { Safari.open(URLScheme.forRunningScript()) } catch (e) {} }
async function actualizar() { let v = await buscar(); if (v > 0) return v; if (typeof DocumentPicker === "undefined") return 0;
  try { const p = await DocumentPicker.openFile(); if (!p) return 0; const t = await leer(p); v = poner(t); if (v > 0) return v; if (v < 0) await aviso("Ya la tienes", -v === NSV ? "Ese archivo es la versión " + NSV + ", la que ya usas." : "Ese archivo es la versión " + (-v) + ", mas antigua que la tuya (" + NSV + ")."); else if (meter(t) > 0) await aviso("Voz natural puesta", vn + " frases guardadas en este iPhone."); else await aviso("Ese archivo no es", "Elige el archivo «Next Stop.js» que te ha llegado por el chat.") } catch (e) { const m = String(e && e.message || e); if (!/cancel/i.test(m)) await aviso("No se ha podido actualizar", m) } return 0 }
async function voces(pedida) { try { if (!VD || ((vn || WEB) && !pedida)) return;
    if (typeof DocumentPicker === "undefined") return; const af = VF.joinPath(VF.libraryDirectory(), "NextStopVoz-aviso.json"); let q = 0; try { q = JSON.parse(VF.readString(af)).q } catch (e) {} if (!pedida && q >= 3) return;
    for (;;) { const a = new Alert(); a.title = "Voz natural"; a.message = "Solo se hace una vez, tarda menos de un minuto y luego funciona sin internet.\n\nElige el archivo «Next Stop voces» que te ha llegado por el chat. También puedes pegarlas: en la página «Código de Next Stop» pulsa «Copiar voces» y vuelve aquí."; a.addAction("Elegir el archivo"); a.addAction("Pegar las voces"); a.addCancelAction("Ahora no");
      const r = await a.presentAlert(); if (r !== 0 && r !== 1) { try { VF.writeString(af, JSON.stringify({ q: q + 1 })) } catch (e) {} return }
      let t = "", ok = -1; try { if (r === 1) t = Pasteboard.pasteString ? Pasteboard.pasteString() : Pasteboard.paste(); else { const p = await DocumentPicker.openFile(); if (p) t = await leer(p) } ok = meter(t || "") } catch (e) { const m = String(e && e.message || e); if (!/cancel/i.test(m)) await aviso("No se ha podido poner la voz", m); continue }
      if (ok < 0) { await aviso("Eso no son las voces", r === 1 ? "Lo que hay copiado no son las voces. Pulsa antes «Copiar voces» en la página." : "Ese no es el archivo de voces."); continue }
      await aviso("Voz natural puesta", vn + " frases guardadas en este iPhone."); return }
  } catch (e) { console.warn(String(e)) } }
const NUEVA = await buscar();
if (NUEVA > 0) await otra(NUEVA);
else if (DATA.length !== PARTS) await say("El codigo esta incompleto", "Se ha pegado " + DATA.length + " de " + PARTS + ". Vuelve a copiarlo o abre el archivo Next Stop.js con Scriptable.");
else {
  const lit = t => t ? JSON.stringify(t).split("<").join("\\u003c") : "null";
  await voces(false);
  const view = new WebView();
  await view.loadHTML(SHELL.split("__EN__").join(lit(BOX.en.saved)).split("__MA__").join(lit(BOX.ma.saved)).split("__VN__").join(String(vn)).split("__E__").join(WEB ? "undefined" : "0").split("__DATA__").join(DATA).split("__HB__").join(HUB), "https://nextstop.invalid/");
  let busy = false, v2 = 0;
  mirar().then(async v => { try { await view.evaluateJavaScript("window.nsVN=" + vn + ";window.nsInfo&&window.nsInfo(" + v + "," + fallo + ");1") } catch (e) {} });
  const timer = Timer.schedule(4000, true, async () => { if (busy) return; busy = true; try { write(await view.evaluateJavaScript("window.nsState ? window.nsState() : null")); await remind() } catch (e) {} busy = false });
  const hear = async q => { let t = "", err = ""; try { t = await Dictation.start(q.loc); if (!t) err = "cancel" } catch (e) { err = "fail" } return [q.id, String(t || ""), err] };
  const tell = a => view.evaluateJavaScript("window.nsHeard ? window.nsHeard(" + a.map(x => JSON.stringify(x)).join(",") + ") : 0");
  let hearing = false;
  const ear = Timer.schedule(350, true, async () => { if (hearing) return; hearing = true; try { const q = await view.evaluateJavaScript("window.nsTake ? window.nsTake(0) : null"); if (q) { const j = JSON.parse(q); if (j.busca) { const v = await mirar(); await view.evaluateJavaScript("window.nsVN=" + vn + ";window.nsInfo(" + v + "," + fallo + ");1"); } else await tell(await hear(j)) } } catch (e) {} hearing = false });
  let dando = false;
  const voz = Timer.schedule(220, true, async () => { if (dando || !vn) return; dando = true; try { const q = await view.evaluateJavaScript("window.nsVTake ? window.nsVTake() : null");
    if (q) for (const [id, K] of JSON.parse(q)) { const o = {}; for (const k of K.slice(0, 80)) if (/^[a-z0-9]{3,16}$/.test(k)) { const f = VF.joinPath(VD, k); try { if (VF.fileExists(f)) o[k] = VF.readString(f) } catch (e) { console.warn("Voz no disponible: "+k) } } await view.evaluateJavaScript("window.nsVGive(" + JSON.stringify(id) + "," + JSON.stringify(o) + ")") } } catch (e) {} dando = false });
  for (;;) {
    await view.present(true);
    let q = null;
    try { q = await view.evaluateJavaScript("window.nsTake ? window.nsTake(1) : null") } catch (e) {}
    if (!q) break;
    try { write(await view.evaluateJavaScript("window.nsState ? window.nsState() : null")); const j = JSON.parse(q); if (j.act) { v2 = await actualizar(); if (v2 > 0) break; await view.evaluateJavaScript("window.nsVN=" + vn + ";1") } else if (j.voz) { await voces(true); await view.evaluateJavaScript("window.nsVN=" + vn + ";1") } else await tell(await hear(j)) } catch (e) {}
  }
  timer.invalidate(); ear.invalidate(); voz.invalidate();
  let ok = false, why = "";
  try { write(await view.evaluateJavaScript("window.nsState ? window.nsState() : null")); ok = await view.evaluateJavaScript("window.nsOK === true"); why = await view.evaluateJavaScript("(window.nsErr || []).join('\\n')") } catch (e) { why = String(e) }
  await remind();
  if (v2 > 0) await otra(v2);
  else if (!ok) await say("Next Stop no ha llegado a abrirse", (why || "La pagina se ha quedado en blanco.") + "\niOS " + Device.systemVersion());
}
Script.complete();
