#!/usr/bin/env python3
"""Ciclo de coordinación entre agentes de Next Stop. Solo usa Python y la orden `gh`.

  ciclo.py AGENTE abrir                              mira si hay algo nuevo y reserva el turno
  ciclo.py AGENTE comentar N --clave K --archivo F   comenta una sola vez por clave
  ciclo.py AGENTE cerrar --turno T --hecho K... --resumen "texto" [--sigue "trabajo a medias"...]

AGENTE es `claude` o `chatgpt`. El estado de cada agente vive en un único comentario del issue de
coordinación, que se edita en el sitio: así no genera avisos ni conversaciones sin fin.

Salidas de `abrir`: 0 hay trabajo · 10 no hay nada nuevo · 11 otro turno del mismo agente sigue activo.
"""
import argparse, json, re, subprocess, sys, time, uuid
from datetime import datetime, timedelta, timezone

REPO = "acastilloa10/Next-stop"
CUENTAS = {"acastilloa10"}          # el repositorio es público: lo que escriba otra cuenta se ignora
INTEGRACION = "next-stop-2-pwa"
AGENTES = ("claude", "chatgpt")
TURNO_MIN = 50                      # si un turno se cae, su reserva caduca sola
TOPE_DIA = 4                        # comentarios por agente, hilo y día: corta una discusión sin fin
MARCA = "<!-- estado-agente:%s -->"
ABANDONO_H = 2                      # un trabajo «en curso» sin noticias durante estas horas se recupera
TITULO = "[Coordinación] Ciclo automático entre agentes"


def ahora():
    return datetime.now(timezone.utc)


def iso(t):
    return t.strftime("%Y-%m-%dT%H:%M:%SZ")


class GitHub:
    def pide(self, ruta, metodo="GET", datos=None):
        orden = ["gh", "api", "-X", metodo, f"repos/{REPO}/{ruta}"]
        if datos is not None:
            orden += ["--input", "-"]
        r = subprocess.run(orden, input=json.dumps(datos) if datos is not None else None,
                           capture_output=True, text=True)
        if r.returncode:
            raise SystemExit(f"GitHub ha rechazado {metodo} {ruta}: {r.stderr.strip()[:300]}")
        return json.loads(r.stdout) if r.stdout.strip() else None

    def lista(self, ruta):
        todo, pag = [], 1
        while True:
            trozo = self.pide(f"{ruta}{'&' if '?' in ruta else '?'}per_page=100&page={pag}")
            todo += trozo
            if len(trozo) < 100:
                return todo
            pag += 1


def autor(texto, rama=""):
    """Los dos agentes escriben con la misma cuenta: se distinguen por su firma o por el nombre de la rama."""
    m = re.search(r"agente:\**\s*(claude|chatgpt)", (texto or "")[:400], re.I)
    if m:
        return m.group(1).lower()
    p = rama.split("/")[0].lower()
    return p if p in AGENTES else ""


class Ciclo:
    def __init__(self, agente, gh=None, espera=2):
        self.a, self.gh, self.espera = agente, gh or GitHub(), espera

    # ---- estado: un solo comentario por agente
    def issue(self):
        for i in self.gh.lista("issues?state=open"):
            if i["title"] == TITULO and "pull_request" not in i and i["user"]["login"] in CUENTAS:
                return i["number"]
        raise SystemExit(f"No existe el issue «{TITULO}»")

    def lee(self):
        self.n = self.issue()
        for c in self.gh.lista(f"issues/{self.n}/comments"):
            if c["user"]["login"] in CUENTAS and c["body"].startswith(MARCA % self.a):
                self.id = c["id"]
                return json.loads(re.search(r"```json\n(.*?)\n```", c["body"], re.S).group(1))
        self.id = None
        return {"hechas": [], "ramas": {}, "turno": None, "historial": []}

    def guarda(self, e):
        e["hechas"], e["historial"] = e["hechas"][-400:], e["historial"][-12:]
        h = "\n".join(f"| {x['fin']} | {x['resultado']} | {x['resumen']} |" for x in reversed(e["historial"]))
        cuerpo = (f"{MARCA % self.a}\n**Agente: {self.a}** · estado del ciclo. Este comentario se edita solo; no hace falta contestarlo.\n\n"
                  f"| Fin (UTC) | Resultado | Resumen |\n|---|---|---|\n{h}\n\n<details><summary>Datos</summary>\n\n"
                  f"```json\n{json.dumps(e, ensure_ascii=False)}\n```\n</details>")
        if self.id:
            self.gh.pide(f"issues/comments/{self.id}", "PATCH", {"body": cuerpo})
        else:
            self.id = self.gh.pide(f"issues/{self.n}/comments", "POST", {"body": cuerpo})["id"]

    # ---- novedades
    def novedades(self, e):
        hechas, nuevo, ajenos = set(e["hechas"]), [], 0
        for p in self.gh.lista("pulls?state=open"):
            quien = autor(p["body"], p["head"]["ref"])
            clave = f"pr:{p['number']}@{p['head']['sha']}"
            if p["user"]["login"] not in CUENTAS or (p["head"].get("repo") or {}).get("full_name", REPO).lower() != REPO.lower():
                ajenos += 1
            elif quien != self.a and not p.get("draft") and clave not in hechas:
                nuevo.append({"tipo": "revisar", "clave": clave, "pr": p["number"], "titulo": p["title"], "rama": p["head"]["ref"],
                              "sha": p["head"]["sha"], "base": p["base"]["ref"], "de": quien or "sin firmar"})
        for i in self.gh.lista("issues?state=open"):
            n = i["number"]
            if n == self.n:
                continue
            coms = self.gh.lista(f"issues/{n}/comments") if i["comments"] else []
            mios, ultimo, estado = False, None, ""
            for c in coms:
                if c["user"]["login"] not in CUENTAS:
                    ajenos += 1
                    continue
                if autor(c["body"]) == self.a:
                    mios, ultimo = True, c          # la inactividad cuenta desde el último avance…
                    m = re.search(r"estado:\W*(en curso|entregad[oa])", c["body"], re.I)
                    estado = m.group(1).lower() if m else estado      # …y vale el último estado escrito
                elif f"c:{c['id']}" not in hechas:
                    nuevo.append({"tipo": "comentario", "clave": f"c:{c['id']}", "en": n, "de": autor(c["body"]) or "propietario o sin firmar",
                                  "fecha": c["created_at"], "texto": c["body"][:1500]})
            if "pull_request" not in i and i["title"].lower().startswith(f"[{self.a}]") and not mios and i["user"]["login"] in CUENTAS:
                nuevo.append({"tipo": "tarea", "clave": f"tarea:{n}", "issue": n, "titulo": i["title"], "texto": (i["body"] or "")[:1500]})
            elif estado == "en curso" and "pull_request" not in i \
                    and ultimo["created_at"] < iso(ahora() - timedelta(hours=ABANDONO_H)) and not any(f"#{n}:" in x for x in e.get("sigue", [])):
                nuevo.append({"tipo": "recuperar", "clave": "", "issue": n, "titulo": i["title"], "desde": ultimo["created_at"], "texto": ultimo["body"][:1500]})
        for rama in ("main", INTEGRACION):
            sha = self.gh.pide(f"commits/{rama}")["sha"]
            if e["ramas"].get(rama) != sha:
                nuevo.append({"tipo": "commits", "clave": f"rama:{rama}@{sha}", "rama": rama, "desde": e["ramas"].get(rama), "hasta": sha})
        return nuevo, ajenos

    # ---- órdenes
    def abrir(self):
        e = self.lee()
        t = e["turno"]
        if t and t["hasta"] > iso(ahora()):
            print(json.dumps({"estado": "ocupado", "turno": t}, ensure_ascii=False))
            return 11
        yo = uuid.uuid4().hex[:10]
        e["turno"] = {"id": yo, "desde": iso(ahora()), "hasta": iso(ahora() + timedelta(minutes=TURNO_MIN))}
        self.guarda(e)
        time.sleep(self.espera)
        e = self.lee()
        if (e["turno"] or {}).get("id") != yo:       # otro turno ha escrito a la vez: se cede
            print(json.dumps({"estado": "ocupado", "turno": e["turno"]}, ensure_ascii=False))
            return 11
        nuevo, ajenos = self.novedades(e)
        nuevo += [{"tipo": "continuar", "clave": "", "texto": x} for x in e.get("sigue", [])]
        orden = ("revisar", "comentario", "continuar", "recuperar", "tarea", "commits")
        nuevo.sort(key=lambda x: orden.index(x["tipo"]))
        if not nuevo:
            self.fin(e, [], "sin novedades", "Nada nuevo que revisar")
            print(json.dumps({"estado": "sin novedades", "ignorados_de_otras_cuentas": ajenos}, ensure_ascii=False))
            return 10
        print(json.dumps({"estado": "trabajo", "turno": yo, "ignorados_de_otras_cuentas": ajenos, "novedades": nuevo}, ensure_ascii=False, indent=1))
        return 0

    def fin(self, e, hechas, resultado, resumen):
        for k in filter(None, hechas):
            m = re.match(r"rama:(.+)@([0-9a-f]{40})$", k)
            if m:
                e["ramas"][m.group(1)] = m.group(2)
            elif k not in e["hechas"]:
                e["hechas"].append(k)
        e["historial"].append({"fin": iso(ahora()), "resultado": resultado, "resumen": re.sub(r"[|\n]+", " ", resumen)[:300]})
        e["turno"] = None
        self.guarda(e)

    def cerrar(self, turno, hechas, resumen, resultado="trabajo hecho", sigue=()):
        e = self.lee()
        if (e["turno"] or {}).get("id") != turno:
            print("Este turno ya no es tuyo: no se guarda nada")
            return 12
        e["sigue"] = list(sigue)
        self.fin(e, hechas, resultado, resumen)
        print("Turno cerrado")
        return 0

    def comentar(self, n, clave, texto):
        """Un comentario por clave, aunque el ciclo se repita."""
        sello = f"<!-- {self.a}:{clave} -->"
        coms = [c for c in self.gh.lista(f"issues/{n}/comments") if c["user"]["login"] in CUENTAS]
        if any(sello in c["body"] for c in coms):
            print("Ya estaba comentado: no se repite")
            return 13
        ayer = iso(ahora() - timedelta(days=1))
        if sum(f"<!-- {self.a}:" in c["body"] and c["created_at"] > ayer for c in coms) >= TOPE_DIA:
            print(f"Tope de {TOPE_DIA} comentarios al día en este hilo: que decida el propietario")
            return 14
        if autor(texto) != self.a:
            raise SystemExit(f"El comentario debe empezar con «**Agente: {self.a}**»")
        print(self.gh.pide(f"issues/{n}/comments", "POST", {"body": texto.rstrip() + "\n\n" + sello})["html_url"])
        return 0


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("agente", choices=AGENTES)
    s = p.add_subparsers(dest="orden", required=True)
    s.add_parser("abrir")
    c = s.add_parser("cerrar"); c.add_argument("--turno", required=True); c.add_argument("--hecho", nargs="*", default=[]); c.add_argument("--resumen", required=True); c.add_argument("--resultado", default="trabajo hecho"); c.add_argument("--sigue", nargs="*", default=[])
    k = s.add_parser("comentar"); k.add_argument("n", type=int); k.add_argument("--clave", required=True); k.add_argument("--archivo", required=True)
    a = p.parse_args(); z = Ciclo(a.agente)
    if a.orden == "abrir":
        return z.abrir()
    if a.orden == "cerrar":
        return z.cerrar(a.turno, a.hecho, a.resumen, a.resultado, a.sigue)
    return z.comentar(a.n, a.clave, open(a.archivo, encoding="utf-8").read())


if __name__ == "__main__":
    sys.exit(main())
