import numpy as np, json, sys, base64
def parse(fn):
    L=open(fn).read().split('\n'); J=[];st=[];i=0;cur=None
    while True:
        t=L[i].split(); i+=1
        if not t: continue
        if t[0] in('ROOT','JOINT'): J.append(dict(n=t[1],p=st[-1] if st else -1,ch=[])); cur=len(J)-1
        elif t[0]=='End': J.append(dict(n='End',p=st[-1],ch=[])); cur=len(J)-1
        elif t[0]=='{': st.append(cur)
        elif t[0]=='}': st.pop()
        elif t[0]=='OFFSET': J[cur]['o']=np.array(list(map(float,t[1:])))
        elif t[0]=='CHANNELS': J[cur]['ch']=t[2:]
        elif t[0]=='Frames:': n=int(t[1])
        elif t[0]=='Frame': break
    return J,np.array([list(map(float,l.split())) for l in L[i:i+n] if l.strip()])
def rot(ax,d):
    c,s=np.cos(np.radians(d)),np.sin(np.radians(d)); return np.array({'X':[[1,0,0],[0,c,-s],[0,s,c]],'Y':[[c,0,s],[0,1,0],[-s,0,c]],'Z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax])
def run(J,f):
    R=[];P=[];k=0
    for j in J:
        r=np.eye(3);off=j['o'].copy()
        if j['ch'] and 'position' in j['ch'][0]: off=off+f[k:k+3]
        for c in j['ch']:
            if 'rotation' in c: r=r@rot(c[0],f[k])
            k+=1
        if j['p']<0: R.append(r);P.append(off)
        else: R.append(R[j['p']]@r);P.append(P[j['p']]+R[j['p']]@off)
    return R,P
