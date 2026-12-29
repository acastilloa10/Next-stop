# Elige y ordena las palabras de ingles/data/diccionario.js sin usar listas de frecuencias de terceros. Reescribe ese archivo.
#   python3 diccionario.py CARPETA_DE_wordlist-english
# Hace falta el paquete de npm wordlist-english 1.2.1 (SCOWL) descomprimido. No necesita nada más, y repetirlo da el mismo archivo.
#   - El principio son temas y expresiones escritos para la app («mother-in-law», «get dressed»): se queda como está.
#     Cuántas son lo dice nucleo/diccionario.js, que las marca.
#   - Las demás entran si están en SCOWL hasta el nivel 35, si salen en los textos de la app o si se ponen a mano en `MANO`.
#   - El orden es: nivel de SCOWL, las de `COLA` después, veces que salen en los textos de la app y alfabeto.
# Para añadir una palabra se escribe «inglés=español» al final del archivo y se ejecuta esto, que la pone en su sitio.
import re,json,collections,os,sys,glob
A=os.path.dirname(os.path.abspath(__file__)); I=os.path.join(A,'..','..','ingles',''); D=I+'data/'; S=sys.argv[1]
# corrientes hoy y ausentes de SCOWL 35, que es una lista de los años noventa
MANO=set('''alright anymore anytime autism avatar backup backyard barracks billionaire broadband browser cannabis demo developmental entrepreneur
footballer fundraising gotta grandma hometown inspirational jeep logistics longtime mafia meme messaging mindset millennium outreach pandemic pixel
prostate residency riverside scam songwriter stainless startup sustainability tech thanksgiving themed township upcoming vegan vibe wireless arabic arctic soviet
activism advocacy cardiovascular catalyst congrats demographic deploy deployment efficacy ethnicity governance setup shortcut stats regulatory certification promotional receptor
activation apocalypse genome systemic valuation'''.split())
# corrientes como palabra, pero no con el sentido que traen aquí: van al final de su nivel para que el corrector proponga antes otras
COLA=set('re copper ken ace fare bust stellar rep blob feeble bogus mundane enlightenment'.split())
lv={}      # palabra -> primer nivel de SCOWL en que sale
for l in (10,20,35):
    for d in ('english','british','american'):
        for w in json.load(open(os.path.join(S,f'{d}-words-{l}.json'))): lv.setdefault(w.lower(),l)
cnt=collections.Counter()
for f in sorted(glob.glob(D+'*.js')):
    if os.path.basename(f) not in ('gramatica.js','lexico.js','diccionario.js','corrector.js','tablas.js','pics.js','scenes.js'):
        cnt.update(re.findall(r"[a-z]+",open(f,encoding='utf-8').read().lower()))
FIJAS=int(re.search(r'j<(\d+)\?\{v:1\}',open(I+'nucleo/diccionario.js',encoding='utf-8').read()).group(1))
t=open(D+'diccionario.js',encoding='utf-8').read(); m=re.fullmatch(r'const DICC=`([^`\\$]*)`;?\s*',t); assert m,'formato inesperado'
E=[x.split('=',1) for x in re.split(r'[|\n]',m.group(1)) if x.strip()]; assert all(len(x)==2 and x[0] and x[1] for x in E)
ya=set(); U=[]
for w,es in E:
    if w not in ya: ya.add(w); U.append((w,es))
cabeza,resto=U[:FIJAS],U[FIJAS:]
entra=lambda w:w in lv or cnt[w]>0 or w in MANO or not re.fullmatch('[a-z]+',w)
fuera=[w for w,_ in resto if not entra(w)]
resto=sorted((x for x in resto if entra(x[0])),key=lambda x:(lv.get(x[0],99),x[0] in COLA,-cnt[x[0]],x[0]))
open(D+'diccionario.js','w',encoding='utf-8').write('const DICC=`'+'|'.join(w+'='+es for w,es in cabeza+resto)+'`;\n')
print(len(cabeza)+len(resto),'palabras; fuera',len(fuera),' '.join(fuera))
