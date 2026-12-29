# oye cada grabación (dos oyentes: suelta y con contexto) y regraba las que no se entienden; guarda oido.json
import json,os,sys,soundfile as sf
from corto import *
from juez import C as PHC
S=set(sys.argv[1].split(',')); A,B_=map(int,sys.argv[2].split('/')); LIM=.12
D={}; fn=f'oido{A}.json'
if os.path.exists(fn): D=json.load(open(fn))
L=[x for x in O if x[3] in S][A::B_]; n=0
def oir(a,t,vo):
    y=oye(a); s=nota(t,y)
    if s>LIM: y2=oyec(a,vo); s2=nota(t,y2); (s,y)=(s2,y2) if s2<s else (s,y)
    return s,y
for k,t,v,g in L:
    f=f'wav/{k}.wav'
    if k in D or not os.path.exists(f): continue
    vo='bm_george' if v else 'bf_emma'; a,_=sf.read(f,dtype='float32'); s,y=oir(a,t,vo); s0=s; m='A'
    if s>LIM:
        ph=fon(k,t); nw=len(t.split()); op=[('C',lambda:C(ph,vo,.86)),('Cp',lambda:C(ph,vo,.86,post=' ænd ðˈɛn.'))] if nw<=3 else []
        op+=[('m4',lambda:hacer(k,t,v,.86,4)),('l',lambda:hacer(k,t,v,.8)),('m12',lambda:hacer(k,t,v,.88,12))]
        for nom,fu in op:
            try: b=fu()
            except Exception: continue
            s1,y1=oir(b,t,vo)
            if s1<s-.02: s,y,m=s1,y1,nom; sf.write(f+'.n.wav',b,24000,subtype='PCM_16'); os.rename(f+'.n.wav',f)
            if s<=LIM: break
    D[k]=[round(s0,2),round(s,2),m,t,y]; n+=1
    if n%40==0: json.dump(D,open(fn,'w'),ensure_ascii=False)
json.dump(D,open(fn,'w'),ensure_ascii=False); open(f'rep{A}.fin','w').write(str(n))
