import numpy as np
SORDA=set('ptkfθsʃhʧ'); 
def cuadros(a,sr=24000,h=120,w=480):
    n=max(1,(min(len(a),int(.42*sr))-w)//h); W=np.hanning(w); f=np.fft.rfftfreq(w,1/sr); E=[];V=[]
    for i in range(n):
        x=a[i*h:i*h+w]; E.append(np.sqrt((x**2).mean())+1e-9); S=np.abs(np.fft.rfft(x*W))**2; T=S.sum()+1e-12; V.append(S[f<900].sum()/T>.55 and S[f>2500].sum()/T<.25)
    return np.array(E),np.array(V)
def inicio(a,ph,sr=24000,h=120):
    """muestra donde empieza de verdad la frase: quita el «uh» que el modelo mete antes de la primera palabra"""
    E,V=cuadros(a,sr,h); p=ph.lstrip('ˈˌ "\'')[:1]; M=np.percentile(E,90); n=len(E)
    if p in SORDA:
        # primer tramo sonoro corto seguido de sordo o silencio -> fuera
        i=0
        while i<n and not (V[i] and E[i]>.06*M): i+=1
        j=i
        while j<n and V[j] and E[j]>.05*M: j+=1
        if i<16 and j<n-6 and (j-i)*h/sr<.15:
            k=j; sordo=sum((not V[x]) or E[x]<.05*M for x in range(j,min(n,j+6)))
            if sordo>=4: return max(0,k*h+120)
        return 0
    # sonoras: un bulto pequeño, un valle claro y luego la palabra
    for j in range(3,min(n-8,38)):
        ant=E[:j].max(); val=E[j]; des=E[j:j+30].max()
        if val<=E[max(0,j-2):j+3].min()+1e-9 and ant>.05*M and val<.45*ant and ant<.6*des: return j*h+240
    return 0
def corta(a,ph,sr=24000):
    c=inicio(a,ph,sr)
    if c:
        a=a[c:].copy(); m=int(.012*sr); a[:m]*=np.linspace(0,1,m)
    return a,c
