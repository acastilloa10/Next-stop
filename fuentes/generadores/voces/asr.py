import json,os,re,sys,numpy as np,wave,sherpa_onnx
d='asr/sherpa-onnx-moonshine-base-en-int8/'
R=sherpa_onnx.OfflineRecognizer.from_moonshine(preprocessor=d+'preprocess.onnx',encoder=d+'encode.int8.onnx',uncached_decoder=d+'uncached_decode.int8.onnx',cached_decoder=d+'cached_decode.int8.onnx',tokens=d+'tokens.txt',num_threads=int(os.environ.get('H','1')))
O=json.load(open('frases.json')); done=json.load(open('asr.json')) if os.path.exists('asr.json') else {}
n=0
for k,t,v,g in O:
    f=f'wav/{k}.wav'
    if not os.path.exists(f) or (k in done and done[k][1]>=os.path.getmtime(f)): continue
    w=wave.open(f); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768; sr=w.getframerate(); a=np.concatenate([np.zeros(sr//4,np.float32),a,np.zeros(sr//4,np.float32)])
    s=R.create_stream(); s.accept_waveform(sr,a); R.decode_stream(s); done[k]=[s.result.text.strip(),os.path.getmtime(f),len(a)/sr-.5]; n+=1
    if n>=int(sys.argv[1]): break
json.dump(done,open('asr.json','w')); print(n,len(done))
