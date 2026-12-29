import json,os,re,sys,time,numpy as np,soundfile as sf,onnxruntime as ort
from kokoro_onnx import Kokoro
os.makedirs('wav',exist_ok=True)
O=json.load(open('frases.json')); FIX=json.load(open('fix.json')) if os.path.exists('fix.json') else {}
P={'pregunta':0,'audio':1,'dictado':1,'palabra':2,'historia':3,'correccion':4,'palabra-ej':5,'texto':6,'examen':6,'teoria':7,'otras':7}
LV={'a0':0,'a1':0,'a2':1,'b1':2,'b2':3,'c1':4}
def pr(x):
    g=x[3]; a,b=(g.split(':')+[None])[:2] if ':' in g else (None,g); return (LV.get(a,1)*2+P[b] if a else P[b]+1)
O.sort(key=pr)
so=ort.SessionOptions(); so.intra_op_num_threads=int(os.environ.get('H','2'))
k=Kokoro.from_session(ort.InferenceSession('kokoro-v1.0.onnx',so,providers=['CPUExecutionProvider']),'voices-v1.0.bin')
def texto(t):
    t=t.replace('’',"'").replace('/',', ').replace('=',' ').replace('→',', ').replace('+',' ').strip()
    if t.endswith('…'): return re.sub(r'[.,;:!?…\s]+$','',t)+','
    return t if re.search(r'[.!?]$',t) else t+'.'
def hacer(key,t,v):
    f=FIX.get(key,{}); tt=f.get('t',texto(t)); n=len(tt.split()); voz=f.get('v','bm_george' if v else 'bf_emma'); sp=f.get('s',.84 if n<=2 else .9)
    if f.get('ph'): a,sr=k.create(f['ph'],voice=voz,speed=sp,lang='en-gb',is_phonemes=True)
    else: a,sr=k.create(tt,voice=voz,speed=sp,lang='en-gb')
    e=np.abs(a); th=e.max()*.02; i=np.where(e>th)[0]; a=a[max(0,i[0]-int(.04*sr)):min(len(a),i[-1]+int(.12*sr))]; a=a/np.abs(a).max()*.89
    n0=int(.008*sr); a[:n0]*=np.linspace(0,1,n0); n1=int(.05*sr); a[-n1:]*=np.linspace(1,0,n1); sf.write(f'wav/{key}.wav',a,sr,subtype='PCM_16'); return len(a)/sr
if __name__=='__main__':
    t0=time.time(); s=0; m=0
    A,B=map(int,os.environ.get('P','0/1').split('/'))
    for key,t,v,g in O[A::B]:
        if os.path.exists(f'wav/{key}.wav'): continue
        try: s+=hacer(key,t,v)
        except Exception as e: open('mal.txt','a').write(f'{key}|{t}|{e}\n')
        m+=1
        if m%25==0: open(f'prog{A}.txt','w').write(f'{m} {s:.0f}s audio {time.time()-t0:.0f}s reloj')
    open(f'prog{A}.txt','a').write(' FIN')
