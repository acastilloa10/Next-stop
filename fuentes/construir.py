#!/usr/bin/env python3
"""Construye Next Stop desde sus archivos. Solo usa Python, sin dependencias.

  python3 fuentes/construir.py SALIDA                 páginas sueltas (ingles.html, mates.html, portada.html) y NextStop.js
  python3 fuentes/construir.py SALIDA --igual V29.js  además, comprueba que las páginas son idénticas a las de ese NextStop.js
"""
import base64, json, lzma, re, struct, sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
VERSION = 29
LETRAS = ["gabarito-latin-wght-normal.woff2", "km.woff2", "ki.woff2", "k2.woff2"]


def lee(p):
    return (AQUI / p).read_bytes().decode("utf-8")


def escapa(js):
    return js.replace("</script", "<\\/script")


def codigo(archivo):
    """Un archivo de código, con cada línea «// @nucleo X» cambiada por nucleo/X.js de su misma carpeta."""
    carpeta = archivo.rsplit("/", 1)[0]
    return re.sub(r"^// @nucleo (\w+)$", lambda m: lee(f"{carpeta}/nucleo/{m[1]}.js").removesuffix("\n"), lee(archivo), flags=re.M)


def pagina(carpeta):
    """Mete todos los <script src> de index.html en uno solo, dentro de una función para que las dos asignaturas no choquen."""
    s = lee(f"{carpeta}/index.html")
    archivos = re.findall(r'<script src="([^"]+)"></script>', s)
    js = "(function(){\n" + "\n".join(codigo(f"{carpeta}/{f}") for f in archivos) + "\n})();"
    i = s.index("<script src=")
    j = s.index("</script>", s.rindex("<script src=")) + len("</script>")
    return s[:i] + "<script>" + escapa(js) + "</script>" + s[j:]


def portada():
    js = lee("ingles/data/scenes.js") + "\n" + lee("mates/data/paisajes.js")
    s = lee("portada/index.html").replace("__JS__\n<script>(()=>{", "<script>(()=>{" + escapa(js) + "\n")
    return s.replace("</body>", '<script>window.nsOK=!!document.querySelector(".sj")</script></body>')


def trozos(b64, n=160):
    return ",\n".join(f'"{b64[i:i + n]}"' for i in range(0, len(b64), n))


def paquete(en, ma, hub):
    blob = json.dumps({"en": en, "ma": ma}, ensure_ascii=False).encode()
    lz = min((lzma.compress(blob, format=lzma.FORMAT_ALONE, filters=[{"id": lzma.FILTER_LZMA1, "preset": 9 | lzma.PRESET_EXTREME, "dict_size": 1 << 23, "lc": lc, "lp": 0, "pb": pb}])
              for lc in (3, 4) for pb in (0, 2)), key=len)
    letras = b"".join(struct.pack("<I", len(x)) + x for x in ((AQUI / "letras" / f).read_bytes() for f in LETRAS))
    datos = base64.b64encode(struct.pack("<II", len(lz), len(blob)) + lz + letras).decode()
    s = lee("scriptable/plantilla.js").replace("__VERSION__", str(VERSION), 1).replace("__PARTES__", str(len(datos)))
    return s.replace("__PORTADA__", trozos(base64.b64encode(hub.encode()).decode())).replace("__DATOS__", trozos(datos))


def abre(js):
    """Saca las tres páginas y el código propio de Scriptable de un NextStop.js."""
    def lista(nombre):
        a = js.index(f"const {nombre} = [\n") + len(f"const {nombre} = [\n")
        return a, js.index('\n].join("");', a)
    a, b = lista("DATA"); d = base64.b64decode("".join(re.findall(r'"([^"]*)"', js[a:b])))
    z, n = struct.unpack("<II", d[:8]); t = lzma.decompress(d[8:8 + z]); assert len(t) == n
    c, e = lista("HUB"); hub = base64.b64decode("".join(re.findall(r'"([^"]*)"', js[c:e]))).decode()
    return {**json.loads(t), "hub": hub, "letras": d[8 + z:], "nativo": re.sub(r"const PARTS = \d+;", "", js[:a] + js[b:c] + js[e:])}


def main():
    salida = Path(sys.argv[1]); salida.mkdir(parents=True, exist_ok=True)
    en, ma, hub = pagina("ingles"), pagina("mates"), portada()
    js = paquete(en, ma, hub)
    for n, t in (("ingles.html", en), ("mates.html", ma), ("portada.html", hub), ("NextStop.js", js)):
        (salida / n).write_bytes(t.encode())
        print(f"{n}: {len(t.encode()):,} bytes")
    if "--igual" in sys.argv:
        ref = Path(sys.argv[sys.argv.index("--igual") + 1]).read_bytes().decode()
        x, y = abre(js), abre(ref); mal = [k for k in y if x[k] != y[k]]
        print("Páginas, letras y código de Scriptable:", "IDÉNTICOS" if not mal else f"DISTINTOS en {mal}")
        print("NextStop.js byte por byte:", "IDÉNTICO" if js == ref else "distinto" if mal else "distinto: el contenido es el mismo y solo cambia cómo se ha comprimido")
        return 1 if mal else 0
    return 0


if __name__ == "__main__":
    sys.exit(main())
