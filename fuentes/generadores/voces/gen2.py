import json,os,re,sys,time,soundfile as sf
from kd import *
O=json.load(open('frases.json')); FIX=json.load(open('fix.json'))
P={'pregunta':0,'audio':1,'dictado':1,'palabra':2,'historia':3,'correccion':4,'palabra-ej':5,'texto':6,'examen':6,'teoria':7,'otras':7}; LV={'a0':0,'a1':0,'a2':1,'b1':2,'b2':3,'c1':4}
PRI={'pag1':-2,'pag':-1,'a2:correccion':3.2,'a1:teoria':3.3,'a2:teoria':3.4,'historia':3.5,'palabra-ej':3.6,'texto':20,'examen':20}
def pr(x):
    if x[3] in PRI: return PRI[x[3]]
    return pr0(x)
def pr0(x):
    g=x[3]; a,b=(g.split(':')+[None])[:2] if ':' in g else (None,g); return (LV.get(a,1)*2+P[b] if a else P[b]+1)
O.sort(key=pr)
def texto(t):
    t=t.replace('’',"'").replace('/',', ').replace('=',' ').replace('→',', ').replace('+',' ').strip(); t=re.sub(r'^[.,;:!?\s]+(?=\S)','',t)
    if t.endswith('…'): return re.sub(r'[.,;:!?…\s]+$','',t)+','
    return t if re.search(r'[.!?]$',t) else t+'.'
def fon(k,t):
    f=FIX.get(k,{}); return f['ph'] if 'ph' in f else TK.phonemize(texto(f.get('t',t)),'en-gb')
def hacer(k,t,v,sp=None,mas=0,voz=None):
    ph=fon(k,t); n=len(t.split()); a,_,c=syn(ph,voz or ('bm_george' if v else 'bf_emma'),sp or (.86 if n<=2 else .9),ini=-6,pun=-9,fin=-3,sty=len([x for x in ph if x in VO])+mas); return recorta(a)
if __name__=='__main__':
    A,B=map(int,os.environ.get('P','0/1').split('/')); t0=time.time(); s=m=0
    for k,t,v,g in O[A::B]:
        if os.path.exists(f'wav/{k}.wav'): continue
        try: a=hacer(k,t,v); sf.write(f'wav/{k}.tmp.wav',a,24000,subtype='PCM_16'); os.rename(f'wav/{k}.tmp.wav',f'wav/{k}.wav'); s+=len(a)/24000
        except Exception as e: open('mal.txt','a').write(f'{k}|{t}|{e}\n')
        m+=1
        if m%25==0: open(f'prog{A}.txt','w').write(f'{m} {s:.0f}s audio {time.time()-t0:.0f}s reloj ')
    open(f'prog{A}.txt','a').write('FIN')
