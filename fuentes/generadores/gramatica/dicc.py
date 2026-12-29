import os,re
O=[];Y=set('ya whats isnt wasnt doin lookin talkin gettin nothin goin thats dont im cant didnt wont ive youre thru wee mins def lil hon stat amp ole fuck shit hooker fucking bastard def prep ta em ye og ma da la le el de en un es se'.split());mal=0
for i in ('_extra','_out1','_out2','_out3'):
    f=f'/tmp/dic{i}.txt'
    if not os.path.exists(f): continue
    for l in open(f,encoding='utf-8'):
        l=l.strip()
        if '=' not in l: mal+=bool(l); continue
        w,t=l.split('=',1); w=w.strip().lower(); t=re.sub(r'\s+',' ',t.strip()).replace('|','/').replace('`',"'").replace('\\','')
        if re.match(r'^-(?!r[ií]a)',t) and len(t)>1: t=t[1:].strip()
        if t in('-','') or w in Y or not re.fullmatch(r"[a-z' -]+",w): continue
        Y.add(w); O.append(w+'='+t)
open('/home/claude/w10/english/data/diccionario.js','w').write('const DICC=`'+'|'.join(O)+'`;\n'); print(len(O),'mal',mal)
