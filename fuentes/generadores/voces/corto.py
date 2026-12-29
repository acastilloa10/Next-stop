import json,re,sys,random,numpy as np
from gen2 import *
from oye2 import oyec
from prueba2 import oye
from juez import nota
FR=600
def corta(a,d,i0,i1,ant=.03,des=.07):
    c=np.concatenate([[0],np.cumsum(d)]); s=max(0,int(c[i0]*FR-ant*24000)); e=min(len(a),int(c[i1]*FR+des*24000)); x=a[s:e].copy(); m=np.abs(x).max(); x*=.89/m
    n0=int(.012*24000); x[:n0]*=np.linspace(0,1,n0); n1=int(min(des,.06)*24000); x[-n1:]*=np.linspace(1,0,n1)**1.5; return x
def tok(ph): return [x for x in ph if x in VO]
def B(ph,v,sp):
    a,d,c=syn(ph,v,sp,ini=-6,pun=-4,fin=0); n=len(c); k=n-1 if c[-1] in '.,!?' else n
    return corta(a,d,1,1+k)
def C(ph,v,sp,pre='ðə nˈɛkst wˌʌn ɪz, ',post=''):
    p=tok(pre); w=tok(ph); fin=w[-1] in '.,!?'; a,d,c=syn(pre+ph+post,v,sp,ini=0,pun=-4 if not post else 0,fin=0); i=1+len(p); return corta(a,d,i,i+len(w)-(1 if fin else 0))
if __name__=='__main__':
    X=[x for x in O if len(x[1].split())<=2 and x[0] in json.load(open('asr.json'))]; random.seed(1); X=random.sample(X,min(70,len(X))); print(len(X))
    import soundfile as sf
    M={'A':lambda ph,v,sp,k:sf.read(f'wav/{k}.wav',dtype='float32')[0],'B':lambda ph,v,sp,k:B(ph,v,sp),'C':lambda ph,v,sp,k:C(ph,v,sp),'Cpost':lambda ph,v,sp,k:C(ph,v,sp,post=' ænd ðˈɛn.')}
    for m,f in M.items():
        ok=0; bad=[]
        for k,t,v,g in X:
            vo='bm_george' if v else 'bf_emma'; a=f(fon(k,t),vo,.86,k); y1=oyec(a,vo); s=nota(t,y1)
            if s>.1: y2=oye(a); s=min(s,nota(t,y2)); y1+=' / '+y2
            ok+=s<=.1
            if s>.1: bad.append(f'{t}→{y1}')
        print(m,ok,' | '.join(bad)[:900])
