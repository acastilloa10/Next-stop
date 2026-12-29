import numpy as np, onnxruntime as ort, os
from kokoro_onnx.tokenizer import Tokenizer
so=ort.SessionOptions(); so.intra_op_num_threads=int(os.environ.get('H','2'))
S=ort.InferenceSession('/tmp/tts/kd.onnx',so,providers=['CPUExecutionProvider']); TK=Tokenizer(); VO=TK.vocab; VS=np.load('/tmp/tts/voices-v1.0.bin')
E=ort.InferenceSession  # solo por claridad
def syn(ph,v,sp,ini=-6,pun=0,fin=0,sty=None):
    c=[x for x in ph if x in VO]; st=VS[v][min(509,(sty or len(c))-1)]; adj=np.zeros((1,len(c)+2),np.float32); adj[0,0]=ini; adj[0,-1]=fin; adj[0,-2]=pun
    a,d=S.run(None,{'tokens':np.array([[0]+[VO[x] for x in c]+[0]],np.int64),'style':st.reshape(1,-1).astype(np.float32),'speed':np.array([sp],np.float32),'dadj':adj if D2 else adj[0]})
    return a.flatten(),d.flatten(),c
D2=True
try: syn('hˈaɪ.','bf_emma',1.0)
except Exception: D2=False
def recorta(a,th=.015,ant=.03,des=.10):
    e=np.abs(a); i=np.where(e>e.max()*th)[0]; a=a[max(0,i[0]-int(ant*24000)):min(len(a),i[-1]+int(des*24000))].copy(); a*=.89/np.abs(a).max(); n0=int(.006*24000); a[:n0]*=np.linspace(0,1,n0); n1=int(.05*24000); a[-n1:]*=np.linspace(1,0,n1); return a
