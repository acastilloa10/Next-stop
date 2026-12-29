import json,os,re,sys
from kd import TK
O=json.load(open('frases.json')); A=json.load(open('asr.json')); FIX=json.load(open('fix.json')); C=json.load(open('phc.json')) if os.path.exists('phc.json') else {}
def L(t): return re.sub(r"\s+",' ',re.sub(r"[^a-z0-9'£ ]",' ',t.lower().replace('’',"'").replace('…',' ').replace('to-day','today').replace('to-morrow','tomorrow'))).strip()
def F(t):
    t=L(t)
    if t not in C: C[t]=re.sub(r"[ˈˌː ,.!?]",'',TK.phonemize(t,'en-gb')) if t else ''
    return C[t]
def D(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        q=[i]
        for j,y in enumerate(b,1): q.append(min(p[j]+1,q[-1]+1,p[j-1]+(x!=y)))
        p=q
    return p[-1]
def nota(t,y):
    if L(t)==L(y): return 0
    a,b=F(t),F(y); return D(a,b)/max(1,len(a))
if __name__=='__main__':
    R=[]
    for k,t,v,g in O:
        if k in A: R.append((nota(t,A[k][0]),t,A[k][0],k,g))
    json.dump(C,open('phc.json','w')); R.sort(reverse=True); n=len(R)
    print(n,'oídas; iguales',sum(r[0]==0 for r in R),'; casi',sum(0<r[0]<=.15 for r in R),'; dudosas',sum(.15<r[0]<=.3 for r in R),'; malas',sum(r[0]>.3 for r in R)); json.dump(R,open('juez.json','w'))
