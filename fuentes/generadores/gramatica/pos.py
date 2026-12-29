import re,json,collections
from wordfreq import top_n_list
import lemminflect as L, textblob,os
lx={}
for l in open(os.path.join(os.path.dirname(textblob.__file__),'en','en-lexicon.txt'),encoding='utf-8'):
    p=l.split()
    if len(p)==2 and not l.startswith(';'): lx[p[0]]=p[1]
W=[w for w in top_n_list('en',16000) if re.fullmatch(r"[a-z]{2,}",w)]
C={'NN':'n','NNS':'N','JJ':'j','JJR':'c','JJS':'s','VB':'v','VBP':'v','VBZ':'z','VBD':'d','VBG':'g','VBN':'p','RB':'r','RBR':'r','RBS':'r'}
out={}
for w in W:
    t=set(); al=L.getAllLemmas(w)
    for up,ls in al.items():
        for lm in ls:
            inf=L.getAllInflections(lm,upos=up)
            for tag,fs in inf.items():
                if w in fs and tag in C: t.add(C[tag])
    p=C.get(lx.get(w,''),'')
    if not t and not p: continue
    if p and p not in t: t.add(p)
    s=(p if p in t else '')+''.join(x for x in 'nNjcsvzdgpr' if x in t and x!=p)
    out[w]=s
json.dump(out,open('/tmp/pos.json','w'))
print(len(W),len(out)); print({w:out.get(w) for w in 'cook walk house beautiful quickly went eaten children news like work play friend friends better best tidy open close light engineer chemist wake woke broken left sheep information hotel fast early'.split()})
c=collections.Counter(out.values()); print(len(c),c.most_common(40))
# irregulares
V=[w for w,s in out.items() if 'v' in s]
def s3(v): return v+'es' if re.search(r'(s|sh|ch|x|o|z)$',v) else v[:-1]+'ies' if re.search(r'[^aeiou]y$',v) else v+'s'
def ing(v): return v[:-2]+'ying' if v.endswith('ie') else v[:-1]+'ing' if re.search(r'[^eoy]e$',v) else v+'ing'
def pa(v): return v+'d' if v.endswith('e') else v[:-1]+'ied' if re.search(r'[^aeiou]y$',v) else v+'ed'
I={}
for v in V:
    f=L.getAllInflections(v,upos='VERB')
    if not f: continue
    g=lambda t: list(f.get(t,()))
    r=[]
    for t,fn in (('VBD',pa),('VBN',pa),('VBG',ing),('VBZ',s3)):
        x=g(t); y=fn(v); r.append('' if (y in x or not x) else x[0])
    if any(r): I[v]=r
json.dump(I,open('/tmp/irr.json','w')); print(len(V),len(I)); print({v:I.get(v) for v in 'go stop run travel wake put die see write plan visit refer drop hit lead'.split()})
