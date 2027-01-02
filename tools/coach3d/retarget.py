import sys; sys.path.insert(0,'/home/claude/hub'); from bvh import *
import re,json
src=open('/home/claude/hub/site/coach3d.js').read()
Jt={}
blk=src[src.index('export const J = {'):src.index('};',src.index('export const J = {'))]
for k,a in re.findall(r'(\w+):\[([^\]]+)\]',blk): Jt[k]=np.array([float(x) for x in a.split(',')])
for k in "sho elb wri fin hip kne ank toe tip".split(): Jt['R'+k]=Jt['L'+k]*[-1,1,1]
B=[("pelvis","pelvis","spine","Hips"),("spine","spine","chest","Spine"),("chest","chest","neck","Spine1"),("neck","neck","head","Neck1"),("head","head","top","Head")]
for s,l in(("L","Left"),("R","Right")): B+=[(s+"uarm",s+"sho",s+"elb",l+"Arm"),(s+"farm",s+"elb",s+"wri",l+"ForeArm"),(s+"hand",s+"wri",s+"fin",l+"Hand"),(s+"thigh",s+"hip",s+"kne",l+"UpLeg"),(s+"shin",s+"kne",s+"ank",l+"Leg"),(s+"foot",s+"ank",s+"toe",l+"Foot"),(s+"toe",s+"toe",s+"tip",l+"ToeBase")]
def align(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);c=a@b
    K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+c)
def quat(m):
    t=np.trace(m)
    if t>0: s=np.sqrt(t+1)*2;q=[(m[2,1]-m[1,2])/s,(m[0,2]-m[2,0])/s,(m[1,0]-m[0,1])/s,s/4]
    else:
        i=int(np.argmax(np.diag(m)));j=(i+1)%3;k=(i+2)%3;s=np.sqrt(m[i,i]-m[j,j]-m[k,k]+1)*2;q=[0]*4;q[i]=s/4;q[j]=(m[j,i]+m[i,j])/s;q[k]=(m[k,i]+m[i,k])/s;q[3]=(m[k,j]-m[j,k])/s
    return np.array(q)
def clip(fn,a=0,b=None,step=4):
    JJ,F=parse('/home/claude/hub/dl/'+fn+'.bvh'); ix={j['n']:i for i,j in enumerate(JJ)}
    kid={j['p']:j for j in reversed(JJ)}
    C={}
    for n,s,e,bn in B:
        d=Jt[e]-Jt[s]; i=ix[bn]; ch=[j for j in JJ if j['p']==i and np.linalg.norm(j['o'])>1e-6]
        o=ch[0]['o'] if ch else d
        C[n]=np.eye(3) if n in("pelvis","spine","chest","neck","head") else align(d,o)
    ll=np.linalg.norm(JJ[ix['LeftLeg']]['o'])+np.linalg.norm(JJ[ix['LeftFoot']]['o']); S=(np.linalg.norm(Jt['Lkne']-Jt['Lhip'])+np.linalg.norm(Jt['Lank']-Jt['Lkne']))/ll
    fr=F[1::step][a:b]; out=[];prev=None
    for f in fr:
        R,P=run(JJ,f); q=[quat(R[ix[bn]]@C[n]) for n,_,_,bn in B]
        if prev is not None: q=[x if x@y>=0 else -x for x,y in zip(q,prev)]
        prev=q; hipmid=(P[ix['LeftUpLeg']]+P[ix['RightUpLeg']])/2; Rp=R[0]
        pel=hipmid*S+Rp@(Jt['pelvis']-(Jt['Lhip']+Jt['Rhip'])/2); out.append((pel,q))
    return out,B
def fk(pel,q):
    par={"spine":"pelvis","chest":"spine","neck":"chest","head":"neck"}
    def m(q): x,y,z,w=q;return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
    o={};n2={b[0]:i for i,b in enumerate(B)};st={b[0]:b[1] for b in B}
    for s in "LR": par.update({s+"uarm":"chest",s+"farm":s+"uarm",s+"hand":s+"farm",s+"thigh":"pelvis",s+"shin":s+"thigh",s+"foot":s+"shin",s+"toe":s+"foot"})
    for i,(n,a,e,_) in enumerate(B):
        o[n]=pel if n=="pelvis" else o[par[n]]+m(q[n2[par[n]]])@(Jt[a]-Jt[st[par[n]]])
    return o,m,n2
