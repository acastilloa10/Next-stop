# Tipos de palabra y verbos irregulares del corrector (POSDAT e IRRDAT de ingles/data/gramatica.js). Reescribe esas dos líneas.
#   python3 pos.py CARPETA_DE_wordlist-english
# Hacen falta lemminflect 0.2.4, textblob 0.20.1 y el paquete de npm wordlist-english 1.2.1 descomprimido.
# Qué palabras entran lo deciden SCOWL y los textos de la app, no una lista de frecuencias de terceros:
#   - niveles 10 y 20 de SCOWL
#   - del nivel 35, las de los textos de la app, los verbos irregulares y las que el corrector no adivina por su terminación
#     (más arriba se cuelan palabras españolas que están en los textos: «coste», «mayo»)
#   - de los niveles 40 y 50, solo nombres que engañan por la terminación: «arthritis» es singular, «policemen» es plural
#   - las que se ponen a mano en `fix`
import re,json,collections,os,sys,glob
import lemminflect as L, textblob
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','ingles','data',''); S=sys.argv[1]
lv={}      # palabra -> primer nivel de SCOWL en que sale
for l in (10,20,35,40,50):
    for d in ('english','british','american'):
        for w in json.load(open(os.path.join(S,f'{d}-words-{l}.json'))): lv.setdefault(w.lower(),l)
cnt=collections.Counter()      # veces que sale en los textos de la app: ordena las de un mismo nivel
for f in sorted(glob.glob(D+'*.js')):
    if os.path.basename(f) not in ('gramatica.js','lexico.js','diccionario.js','corrector.js','tablas.js','pics.js','scenes.js'):
        cnt.update(re.findall(r"[a-z]+",open(f,encoding='utf-8').read().lower()))
def irregular(v):
    x=L.getAllInflections(v,upos='VERB').get('VBD'); return bool(x) and x[0] not in (v+('d' if v[-1]=='e' else 'ed'),v[:-1]+'ied')
W=sorted((w for w in lv if re.fullmatch('[a-z]{2,}',w)),key=lambda w:(lv[w],-cnt[w],w))
lx={}
for l in open(os.path.join(os.path.dirname(textblob.__file__),'en','en-lexicon.txt'),encoding='utf-8'):
    p=l.split()
    if len(p)==2 and not l.startswith(';'): lx[p[0]]=p[1]
C={'NN':'n','NNS':'N','JJ':'j','JJR':'c','JJS':'s','VB':'v','VBP':'v','VBZ':'z','VBD':'d','VBG':'g','VBN':'p','RB':'r','RBR':'r','RBS':'r'}
out={}
for w in W:
    t=set()
    for up,ls in L.getAllLemmas(w).items():
        for lm in ls:
            for tag,fs in L.getAllInflections(lm,upos=up).items():
                if w in fs and tag in C: t.add(C[tag])
    p=C.get(lx.get(w,''),'')
    if p: t.add(p)
    s=p+''.join(x for x in 'nNjcsvzdgpr' if x in t and x!=p)
    # lo que supone el corrector si no conoce la palabra (`clases` en gramatica.js)
    supone='r' if w.endswith('ly') else 'N' if re.search('[^s]s$',w) else 'g' if w.endswith('ing') else 'd' if w.endswith('ed') else 'n'
    engana=supone=='N' and 'n' in s or s[:1]=='N' and supone!='N'
    if s and (lv[w]<=20 or lv[w]<=35 and (cnt[w] or irregular(w) or s[0]!=supone) or engana): out[w]=s
# verbos: pasado, participio, -ing y -s, solo cuando no siguen la regla
def s3(v): return v+'es' if re.search(r'(s|sh|ch|x|o|z)$',v) else v[:-1]+'ies' if re.search(r'[^aeiou]y$',v) else v+'s'
def ing(v): return v[:-2]+'ying' if v.endswith('ie') else v[:-1]+'ing' if re.search(r'[^eoy]e$',v) else v+'ing'
def pa(v): return v+'d' if v.endswith('e') else v[:-1]+'ied' if re.search(r'[^aeiou]y$',v) else v+'ed'
I={}
for v in [w for w,s in out.items() if 'v' in s]:
    f=L.getAllInflections(v,upos='VERB')
    if not f: continue
    g=lambda t: list(f.get(t,()))
    r=[]
    for t,fn in (('VBD',pa),('VBN',pa),('VBG',ing),('VBZ',s3)):
        x=g(t); y=fn(v); r.append('' if (y in x or not x) else x[0])
    if any(r): I[v]=r
P=out
# —— a mano ——
I['wake']=['woke','woken','waking','']; I['travel']=['travelled','travelled','travelling','']; I['burn']=['burnt','burnt','','']; I['learn']=['learnt','learnt','','']
for v in ('cancel','label','model','quarrel','signal','dial','control'): I[v]=[v+'led',v+'led',v+'ling','']
for v in ('refer','prefer','occur','admit','commit','permit','regret','begin','forget','upset','submit','omit'): 
    d=v+v[-1]; I.setdefault(v,['' if v in('begin','forget','upset') else d+'ed','' if v in('begin','forget','upset') else d+'ed',d+'ing',''])
fix={'tidy':'jv','better':'cr','best':'sr','fun':'nj','sick':'j','ill':'jr','jeans':'N','clothes':'N','news':'n','woke':'d','breakfast':'n','lunch':'n','dinner':'n','own':'jv','very':'r','too':'r','also':'r','home':'nr','tennis':'n','football':'n','then':'r','there':'r','here':'r','now':'r','people':'N','police':'N','trousers':'N','glasses':'N','scissors':'N','octopus':'n','bus':'n','gas':'n','class':'n','boss':'n','dress':'nv','address':'nv','business':'n','kiss':'nv','glass':'n','grass':'n','cross':'nv','princess':'n','waitress':'n','illness':'n','happiness':'n','politics':'n','maths':'n','physics':'n','gymnastics':'n','ourselves':'','man':'n','woman':'n','well':'rj','lot':'n','thing':'n','kind':'nj','sort':'n','time':'n','way':'n','back':'rn','out':'','up':'','down':'','off':'','like':'v','live':'vj','lives':'zN','rain':'nv','snow':'nv','sleep':'vn','open':'vj','close':'vj','clean':'vj','dry':'jv','warm':'jv','cool':'jv','free':'j','busy':'j','empty':'jv','slow':'jv','calm':'jv','correct':'jv','perfect':'j','english':'nj','spanish':'nj','french':'nj','german':'nj','italian':'nj','hope':'vn','need':'vn','want':'v','love':'vn','hate':'vn','help':'vn','start':'vn','stop':'vn','think':'v','know':'v','say':'v','get':'v','take':'v','make':'v','find':'v','found':'dp','left':'dpj','felt':'dp','lost':'dpj','can':'','will':'','may':'','might':'','must':'','should':'','would':'','could':'','shall':'','use':'vn','used':'dp','mean':'v','means':'zN','bored':'j','boring':'j','interested':'j','interesting':'j','tired':'j','tiring':'j','worried':'j','excited':'j','exciting':'j','surprised':'j','surprising':'j','frightened':'j','relaxed':'j','relaxing':'j','married':'jp','closed':'jdp','broken':'jp','amazing':'j','annoying':'j','depressed':'j','confused':'j','confusing':'j','disappointed':'j','pleased':'j','scared':'j','retired':'j','delicious':'j','born':'p','been':'p','being':'g','done':'p','gone':'p','seen':'p','one':'','two':'','day':'n','days':'N','year':'n','week':'n','month':'n','hour':'n','night':'n','morning':'n','evening':'n','building':'n','meeting':'n','wedding':'n','feeling':'n','parking':'n','painting':'ng','swimming':'gn','shopping':'gn','cooking':'gn','running':'g','walking':'g','sweet':'jn','cold':'jn','hot':'j','light':'nj','dark':'jn','right':'jn','wrong':'j','past':'nj','present':'nj','future':'nj','fish':'n','sheep':'nN','chicken':'n','fruit':'n','water':'n','park':'nv','visit':'vn','train':'nv','bike':'n','drive':'vn','ride':'vn','walk':'vn','travel':'vn','work':'vn','study':'vn','play':'vn','cook':'vn','watch':'vn','talk':'vn','call':'vn','phone':'nv','text':'nv','email':'nv','dream':'nv','smoke':'vn','drink':'vn','rest':'nv','move':'vn','change':'vn','look':'vn','try':'v','stay':'vn','answer':'nv','ask':'v','show':'vn','cry':'v','hear':'v','teach':'v','learn':'v','leave':'v','lend':'v','borrow':'v','speak':'v','write':'v','read':'vdp','put':'vdp','cut':'vdp','cost':'vndp','hit':'vdp','let':'vdp','set':'vdpn','hurt':'vdp','shut':'vdp','quit':'vdp','come':'vp','become':'vp','run':'vpn','great':'j','good':'j','bad':'j','new':'j','old':'j','young':'j','big':'j','small':'j','long':'jr','short':'j','high':'j','low':'j','early':'jr','late':'jr','fast':'jr','hard':'jr','next':'j','last':'jv','first':'jr','other':'j','same':'j','whole':'j','many':'','much':'','more':'','most':'','less':'','few':'','little':'j','just':'r','still':'r','only':'r','even':'r','so':'r','quite':'r','really':'r','before':'','after':'','during':'','until':'','since':'','between':'','behind':'','above':'','under':'','over':'','through':'','across':'','without':'','near':'','inside':'','outside':'','around':'','along':'','against':'','towards':'','for':'','from':'','about':'','into':'','onto':'','upstairs':'r','downstairs':'r','online':'r','abroad':'r','everyone':'','anyone':'','someone':'','nobody':'','everybody':'','thanks':'N','mum':'n','dad':'n','grandad':'n','granddad':'n','granny':'n','neighbour':'n','neighbours':'N','colour':'n','colours':'N','favourite':'j','centre':'n','theatre':'n','programme':'n','programmes':'N','flat':'nj','flatmate':'n','flatmates':'N','landlord':'n','colleague':'n','colleagues':'N','couple':'n','staff':'n','team':'n','family':'n','company':'n','group':'n','government':'n','sun':'n','weekend':'n','weekends':'N','holiday':'n','holidays':'N','croquettes':'N','tortilla':'n','paella':'n','lorry':'n','lorries':'N','motorbike':'n','fridge':'n','sofa':'n','wardrobe':'n','cupboard':'n','aunt':'n','uncle':'n','niece':'n','nephew':'n','cousin':'n','cousins':'N','grandmother':'n','grandfather':'n','grandparents':'N','penalty':'n','ever':'r','never':'r','always':'r','usually':'r','often':'r','sometimes':'r','already':'r','yet':'r','again':'r','please':'r','maybe':'r','perhaps':'r','however':'r','together':'r','suddenly':'r','finally':'r','later':'r','soon':'r','ago':'r','away':'r','today':'r','tomorrow':'r','yesterday':'r','tonight':'r','grandchildren':'N','mechanic':'n','plumber':'n','baker':'n','electrician':'n','hairdresser':'n','cashier':'n','receptionist':'n','waiter':'n','builder':'n','chef':'n','vet':'n','lawyer':'n','accountant':'n','firefighter':'n','dentist':'n','nurse':'nv','doctor':'n','engineer':'n','teacher':'n','driver':'n','gardener':'n','cleaner':'nc','cook':'vn','secretary':'n','umbrella':'n','headache':'n','toothache':'n','stomachache':'n','wash':'vn','wear':'v','climb':'vn','shout':'vn','bake':'v','iron':'nv','grow':'v','weather':'n','cinema':'n','supermarket':'n','lovely':'j','friendly':'j','lonely':'j','ugly':'j','silly':'j','elderly':'j'}
for w,s in fix.items():
    if s: P[w]=s
    else: P.pop(w,None)
# palabras corrientes que SCOWL no trae o deja para niveles más raros
for s,ws in {'n':'tv app wifi cafe commerce laptop fridge swimsuit doorbell painkiller tourism stepmother snowman tiredness grandpa dorm gearbox milkshake jeep','nv':'download','N':'pyjamas leftovers','j':'sporty','jr':'online','g':'sightseeing'}.items():
    for w in ws.split(): P[w]=s
P['tart']='n'      # como adjetivo daba la vuelta a «a lemon tart»
for w in ('coerce','coerces'): P.pop(w,None)      # «commerces» se corregía como «coerces»
I['overshoot']=['overshot','overshot','','']      # lemminflect da «over»
I={v:f for v,f in ((v,[x if re.fullmatch('[a-z]*',x) else '' for x in f]) for v,f in I.items()) if any(f)}
# los pasados regulares los deduce el corrector, que además sabe que valen de participio
P={w:s for w,s in P.items() if not (s=='d' and w.endswith('ed') and (w[:-1] in P or w[:-2] in P))}
G=collections.defaultdict(list)
for w,s in P.items(): G[s].append(w)
d='|'.join(s+':'+' '.join(ws) for s,ws in G.items()); i=' '.join(v+':'+':'.join(f) for v,f in I.items())
t=open(D+'gramatica.js',encoding='utf-8').read()
t,a=re.subn(r'POSDAT="[^"]*"',lambda m:f'POSDAT="{d}"',t); t,b=re.subn(r'IRRDAT="[^"]*"',lambda m:f'IRRDAT="{i}"',t); assert a==b==1
open(D+'gramatica.js','w',encoding='utf-8').write(t); print(len(P),'palabras y',len(I),'verbos')
