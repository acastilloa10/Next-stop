#!/usr/bin/env python3
"""Convierte Next Stop (Scriptable) en archivos sueltos para la PWA, sin cambiar ni una letra de las páginas.

  construir.py NextStop.js CARPETA_DE_VOCES SALIDA

Saca de NextStop.js las tres páginas (portada, inglés y matemáticas), las letras y las funciones que unen partidas,
y pasa las voces de texto a binario. Solo usa la biblioteca estándar de Python. No escribe nada fuera de SALIDA.
"""
import base64, hashlib, json, lzma, pathlib, re, struct, sys

PUENTE = pathlib.Path(__file__).parent / "puente"
LICENCIAS = pathlib.Path(__file__).parents[2] / "fuentes" / "licencias"
LETRAS = ["Gabarito", "KM", "KI", "K2"]


def tramo(js, nombre):
    """Une las cadenas de `const NOMBRE = [ "…", … ].join("")`."""
    i = js.index(f"const {nombre} = [")
    return "".join(re.findall(r'"([A-Za-z0-9+/=]*)"', js[i:js.index("].join", i)]))


def extraer(js):
    datos = tramo(js, "DATA")
    if len(datos) != int(re.search(r"const PARTS = (\d+);", js).group(1)):
        raise SystemExit("DATA no tiene la longitud que dice PARTS")
    d = base64.b64decode(datos)
    z, n = struct.unpack("<II", d[:8])
    o = lzma.decompress(d[8:8 + z])
    if len(o) != n:
        raise SystemExit("El paquete no tiene la longitud que dice la cabecera")
    p, letras, f = json.loads(o.decode("utf-8")), {}, 8 + z
    for k in LETRAS:
        l, = struct.unpack("<I", d[f:f + 4])
        letras[k] = d[f + 4:f + 4 + l]
        f += 4 + l
    if f != len(d):
        raise SystemExit("Sobran o faltan bytes detrás de las letras")
    p["hub"] = base64.b64decode(tramo(js, "HUB")).decode("utf-8")
    return p, letras


def linea(html, empieza):
    c = [l for l in html.split("\n") if l.startswith(empieza)]
    if len(c) != 1:
        raise SystemExit(f"Esperaba una línea que empiece por «{empieza}» y hay {len(c)}")
    return c[0]


def partidas(p):
    """Las funciones que unen partidas, tal y como están en cada página, en un módulo sin interfaz."""
    par = {}
    lib = p["en"][p["en"].index("const LIB=[]"):p["en"].index("const DX=")]
    for m in re.finditer(r"^@ (.+)$", lib, re.M):
        c = [x.strip() for x in m.group(1).split("|")]
        if len(c) > 5 and c[5]:
            par[c[0]] = c[5]

    def union(h):
        i = h.index("function merge(a,b){")
        m = re.search(r"\}\n(?=function save\(|if\(window\.nsSave)", h[i:])
        return h[i:i + m.end()]

    en = f"const UNITS={json.dumps([{'id': k, 'par': v} for k, v in par.items()])};\n" + "\n".join(
        [linea(p["en"], "const blank="), linea(p["en"], "const up="), union(p["en"])])
    ma = "\n".join([linea(p["ma"], "const blank="), union(p["ma"])])
    return ("// Generado por construir.py a partir de NextStop.js: no se edita a mano\n"
            f"const en=(()=>{{{en}\nreturn{{blank,merge,up}}}})();\nconst ma=(()=>{{{ma}\nreturn{{blank,merge}}}})();\n"
            # La unión de matemáticas de la V29 existe pero nadie la llama, y olvida las claves que solo están en b (vok, best, av…)
            "const completa=f=>(a,b)=>{const o=f(a,b);for(const k in b)if(a[k]===undefined&&o[k]===undefined)o[k]=b[k];"
            "if(a.best||b.best)o.best=Math.max(a.best||0,b.best||0);"
            "if(a.vok&&b.vok){o.vok={...a.vok};for(const i in b.vok)o.vok[i]=Math.max(o.vok[i]||0,b.vok[i])}"
            # Sin fecha de nivel, la V29 dejaría sin nivel a quien aún no lo ha elegido aquí
            "if(!o.lvl&&b.lvl&&(b.ep||0)===(a.ep||0)){o.lvl=b.lvl;o.place=b.place}"
            # hub es el resumen que pinta la portada: solo vale si describe la partida unida; si no, se quita y la página lo rehace al abrirse
            "const tal=x=>x.lvl===o.lvl&&Object.keys({...x.g,...o.g}).every(i=>x.g?.[i]?.st===o.g[i]?.st);"
            "const h=tal(a)&&a.hub||tal(b)&&b.hub;if(h)o.hub=h;else delete o.hub;return o};\n"
            "globalThis.nsPartidas={en:{...en,merge:completa(en.merge)},ma:{...ma,merge:completa(ma.merge)}};\n")


# Grabaciones que aún no están en `main`: se añaden solas a las de CARPETA_DE_VOCES
VOCES_NUEVAS = pathlib.Path(__file__).resolve().parents[2] / "fuentes" / "voces"


def archivos_de_voces(*carpetas):
    por_nombre = {}
    for c in carpetas:
        for a in pathlib.Path(c).glob("voces*.json"):
            if a.read_bytes() != por_nombre.setdefault(a.name, a).read_bytes():
                raise SystemExit(f"{a.name} está en dos carpetas con contenido distinto")
    return [por_nombre[n] for n in sorted(por_nombre)]


def voces(origen, salida):
    """Cada archivo de voces pasa a un .bin con las frases seguidas; el índice dice dónde está cada una."""
    indice, archivos = {}, []
    salida.mkdir(parents=True, exist_ok=True)
    for a in archivos_de_voces(origen, VOCES_NUEVAS):
        t = a.read_text(encoding="utf-8").split("\n")
        cab, trozos, pos, n = json.loads(t[0]), [], 0, 0
        for l in t[1:]:
            k, sep, v = l.partition("|")
            if not sep:
                continue
            n += 1
            if k == "dec":            # el descodificador ya viene dentro de la página de inglés
                continue
            b = base64.b64decode(v)
            indice[k] = [len(archivos), pos, len(b)]
            trozos.append(b)
            pos += len(b)
        if n != cab["n"]:
            raise SystemExit(f"{a.name}: hay {n} frases y la cabecera dice {cab['n']}")
        todo = b"".join(trozos)
        nombre = f"{a.stem}.{hashlib.sha256(todo).hexdigest()[:8]}.bin"
        (salida / nombre).write_bytes(todo)
        archivos.append({"f": nombre, "n": len(trozos), "bytes": len(todo)})
    (salida / "indice.json").write_text(json.dumps({"archivos": archivos, "claves": indice}, separators=(",", ":")))
    return len(indice), sum(x["bytes"] for x in archivos)


def main():
    if len(sys.argv) != 4:
        raise SystemExit(__doc__)
    js = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")
    sal = pathlib.Path(sys.argv[3])
    p, letras = extraer(js)
    (sal / "paginas").mkdir(parents=True, exist_ok=True)
    (sal / "letras").mkdir(exist_ok=True)
    for k, h in p.items():
        (sal / "paginas" / f"{k}.html").write_text(h, encoding="utf-8")
    for k, b in letras.items():
        (sal / "letras" / f"{k}.woff2").write_bytes(b)
    (sal / "partidas.js").write_text(partidas(p), encoding="utf-8")
    # Los avisos de terceros van en un solo archivo, separados por una línea de «=»; la pantalla «Mi progreso» los enseña
    (sal / "licencias.txt").write_text(f"{'=' * 40}\n".join(f.read_text(encoding="utf-8") for f in sorted(LICENCIAS.glob("*.txt"))), encoding="utf-8")
    n, tam = voces(sys.argv[2], sal / "voces")
    ver = re.search(r"const NSV = (\d+);", js).group(1)
    for f in PUENTE.iterdir():
        if f.suffix in (".html", ".js", ".webmanifest", ".svg"):
            (sal / f.name).write_text(f.read_text(encoding="utf-8").replace("__NSV__", ver), encoding="utf-8")
        elif f.suffix == ".png":
            (sal / f.name).write_bytes(f.read_bytes())
    base = sorted(x for x in sal.rglob("*") if x.is_file() and x.name != "sw.js" and "voces" not in x.parts)
    rutas = ["./"] + [x.relative_to(sal).as_posix() for x in base]
    huella = hashlib.sha256(b"".join(x.read_bytes() for x in base)).hexdigest()[:10]
    sw = (sal / "sw.js").read_text(encoding="utf-8").replace("__HUELLA__", huella).replace('["__RUTAS__"]', json.dumps(rutas))
    (sal / "sw.js").write_text(sw, encoding="utf-8")
    print(json.dumps({"version": int(ver), "huella": huella, "paginas": {k: len(h) for k, h in p.items()}, "letras": {k: len(b) for k, b in letras.items()},
                      "base_bytes": sum(x.stat().st_size for x in base), "voces": n, "voces_bytes": tam}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
