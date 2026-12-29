import json,os,subprocess,struct,base64,sys,wave
from concurrent.futures import ThreadPoolExecutor
O=json.load(open('frases.json')); os.makedirs('opus',exist_ok=True); BR=sys.argv[2] if len(sys.argv)>2 else '18k'
def ogg(b):
    P=[];i=0;cur=b''
    while i<len(b):
        assert b[i:i+4]==b'OggS'; n=b[i+26]; seg=b[i+27:i+27+n]; q=i+27+n
        for s in seg:
            cur+=b[q:q+s]; q+=s
            if s<255: P.append(cur); cur=b''
        i=q
    return P
def uno(k):
    f=f'opus/{k}.b'
    if os.path.exists(f) and os.path.getmtime(f)>os.path.getmtime(f'wav/{k}.wav'): return open(f,'rb').read()
    r=subprocess.run(['ffmpeg','-v','error','-i',f'wav/{k}.wav','-c:a','libopus','-b:a',BR,'-vbr','on','-frame_duration','60','-application','voip','-ac','1','-f','ogg','-'],capture_output=True).stdout
    P=ogg(r); pre=struct.unpack('<H',P[0][10:12])[0]; n=wave.open(f'wav/{k}.wav').getnframes()*2
    out=struct.pack('<IH',n,pre)+b''.join(struct.pack('<H',len(p))+p for p in P[2:]); open(f,'wb').write(out); return out
OI=set().union(*[set(json.load(open(f'oido{i}.json'))) for i in (0,1)]); K=[x[0] for x in O if x[0] in OI]
with ThreadPoolExecutor(2) as ex: B=list(ex.map(uno,K))
dec=base64.b64encode(open('/tmp/od/node_modules/opus-decoder/dist/opus-decoder.min.js','rb').read()).decode()
NP=int(sys.argv[3]) if len(sys.argv)>3 else 1; T=len(K); tot=0
for p in range(NP):
    a,b=T*p//NP,T*(p+1)//NP; f=sys.argv[1] if NP==1 else sys.argv[1].replace('.json',f'{p+1}.json')
    with open(f,'w') as h:
        h.write(json.dumps({"tipo":"nsvoces","v":1,"n":b-a+1,"total":T,"p":p+1,"de":NP})+'\n'+'dec|'+dec+'\n')
        for k,x in zip(K[a:b],B[a:b]): h.write(k+'|'+base64.b64encode(x).decode()+'\n')
    tot+=os.path.getsize(f); print(f,b-a,round(os.path.getsize(f)/1e6,2),'MB')
print(T,'frases',round(tot/1e6,1),'MB')
