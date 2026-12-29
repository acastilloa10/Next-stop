import json,re,os,sys
from kokoro_onnx.tokenizer import Tokenizer
sys.path.insert(0,'.'); tk=Tokenizer(); O=json.load(open('frases.json')); F={}
def texto(t):
    t=t.replace('’',"'").replace('/',', ').replace('=',' ').replace('→',', ').replace('+',' ').strip(); t=re.sub(r'^[.,;:!?\s]+(?=\S)','',t)
    if t.endswith('…'): return re.sub(r'[.,;:!?…\s]+$','',t)+','
    return t if re.search(r'[.!?]$',t) else t+'.'
U='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); D='twenty thirty forty fifty sixty seventy eighty ninety'.split()
dos=lambda n:U[n] if n<20 else D[n//10-2]+(' '+U[n%10] if n%10 else '')
anio=lambda a,b:(dos(int(a))+' hundred' if b=='00' else dos(int(a))+' oh '+U[int(b)] if b[0]=='0' else dos(int(a))+' '+dos(int(b)))
see=[]
for key,t0,v,g in O:
    t=texto(t0); u=re.sub(r'\b5 May\b','the fifth of May',t); u=re.sub(r'£(\d+)',r'\1 pounds',u); u=re.sub(r'\bCV\b','C V',u); u=re.sub(r'\b(1[5-9]|20)(\d\d)\b',lambda m:anio(m[1],m[2]),u)
    ph=q=tk.phonemize(u,'en-gb')
    if re.search(r'\bused to\b',t,re.I) and not re.search(r'\b(is|are|was|were) used to (make|cut|open|clean|build|store|measure|carry|describe)\b',t,re.I): q=re.sub(r'jˈuːzd (?=t)','jˈuːst ',q)
    if re.search(r'\buse to\b',t,re.I): q=re.sub(r'jˈuːz (?=t)','jˈuːs ',q)
    if re.search(r'\bused…$',t0,re.I) : q=q.replace('jˈuːzd','jˈuːst')
    if re.search(r'\blives\b',t) and not re.search(r'\b(our|their|people\'s|save|many|human|daily) lives\b',t): q=q.replace('lˈaɪvz','lˈɪvz')
    if re.search(r'\blive\b',t,re.I) and not re.search(r'live (music|concert|show|match|band|album)|\b(watch|perform|broadcast|play)\w* live',t,re.I): q=re.sub(r'lˈaɪv(?!z)','lˈɪv',q)
    if re.search(r'\bclose\b',t,re.I) and not re.search(r'close (to|friend|family|relationship|by)|(very|so|too|really|is|are|was|get) close',t,re.I): q=q.replace('klˈəʊs','klˈəʊz')
    if re.search(r'waiting, I read|(yesterday|last \w+).*\bread\b|\bread\b.*(yesterday|last (night|week|year)|ago)|(have|has|had|\'ve|been|be|was|were|is) (never |already |just |ever )?read\b',t): q=q.replace('ɹˈiːd','ɹˈɛd')
    if re.search(r'^use (your|a|the|my)|^use\.$|\bto use\b|^Use ',t): q=q.replace('jˈuːs ','jˈuːz ').replace('jˈuːs.','jˈuːz.')
    if q!=ph: F[key]={'ph':q}; see.append((t0,q))
    elif u!=t0 and (u!=t or re.match(r'[.,;:!?]',t0)): F[key]={'t':u}; see.append((t0,u))
json.dump(F,open('fix.json','w'),ensure_ascii=False); print(len(F))
import random
for a,b in see[:14]+see[-24:]: print(a[:52],'→',b[:66])
for t in ("I was born in 1995.","It's from 1950.","in 2010.","in 2020","I'm 20.","It costs 200 euros.","We never watch TV.","He's a DJ."): print(t,tk.phonemize(t,'en-gb'))
