import sys; sys.path[:0]=['/home/claude/hub','/home/claude/hub/chk']; from ana import *
import os
OUT='/home/claude/hub/site/m/'; os.makedirs(OUT,exist_ok=True); G=9.81; REP=[]
def ry(a): c,s=np.cos(a),np.sin(a); return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def qm(a,b): x1,y1,z1,w1=a;x2,y2,z2,w2=b;return np.array([w1*x2+x1*w2+y1*z2-z1*y2,w1*y2-x1*z2+y1*w2+z1*x2,w1*z2+x1*y2-y1*x2+z1*w2,w1*w2-x1*x2-y1*y2-z1*z2])
def save(key,n,a,b,ang,org,ball=None,hits=(),**kw):
    """frames a..b of clip n, turned by ang about org; ball: function(frame)->(xyz) in clip space; hits: [(frame, side)]"""
    c=raw(n); R=ry(ang); qr=np.array([0,np.sin(ang/2),0,np.cos(ang/2)]); org=np.array([org[0],0,org[1]]); f=[];bb=[]
    for i in range(a,b,2):
        p,q=c[i]; f.append([*[round(float(v),4) for v in R@(p-org)],*[round(float(v),4) for x in q for v in qm(qr,x)]])
        if ball: bb.append([round(float(v),4) for v in R@(np.array(ball(i))-org)])
    d=dict(fps=30,f=f,hits=[[round((h-a)/2/(len(f)-1),4),s] for h,s in hits],**kw)
    if ball: d['b']=bb
    json.dump(d,open(OUT+key+'.json','w'),separators=(',',':')); REP.append((key,len(f)/30,os.path.getsize(OUT+key+'.json')//1024))
def yaw(n,i): q=raw(n)[i][1][0]; return 2*np.arctan2(q[1],q[3])
# --- juggling: real free flight between touches
def juggle(key,n,T,tail=24,**kw):
    j=J3(raw(n)); C=[]
    for i,s in T: a,t=j[s+'foot'][i],j[s+'toe'][i]; fw=(t-a)*[1,0,1]; fw/=np.linalg.norm(fw); C.append(a*.42+t*.58+[0,.142,0]+fw*.035)
    pre=26; a=T[0][0]-pre; b=T[-1][0]+tail
    def ball(i):
        if i<=T[0][0]: t=(i-a)/60; return C[0]+[0,.5*G*((pre/60)**2-t*t),0]
        for k in range(len(T)-1):
            if i<=T[k+1][0]:
                D=(T[k+1][0]-T[k][0])/60;t=(i-T[k][0])/60; p=C[k]+(C[k+1]-C[k])*t/D; p[1]=C[k][1]+((C[k+1][1]-C[k][1])/D+.5*G*D)*t-.5*G*t*t; return p
        t=(i-T[-1][0])/60; return C[-1]+[0,.5*G*.72*t-.5*G*t*t,0]
    m=np.mean(C,axis=0); print(key,'apex above foot',[round(G*((T[k+1][0]-T[k][0])/60)**2/8,2) for k in range(len(T)-1)])
    save(key,n,a,b,-yaw(n,T[0][0]),(j['pelvis'][T[0][0]][0],j['pelvis'][T[0][0]][2]),ball,T,view='side',foot=1,**kw)
juggle('jug_a',4,[(278,'R'),(324,'R'),(372,'R'),(409,'R'),(450,'L'),(499,'L'),(541,'L'),(586,'L')])
juggle('jug_b',6,[(600,'L'),(644,'L'),(685,'L'),(721,'R'),(758,'R'),(798,'R')])
juggle('jug_c',6,[(151,'L'),(198,'L'),(245,'L'),(277,'R'),(319,'R'),(355,'R'),(402,'R')])
# --- kicks: the ball waits, then leaves in the direction of the foot
def kick(key,n,s,h,a,b,v,up,**kw):
    j=J3(raw(n)); m=(j[s+'toe']+j[s+'foot'])/2; d=(m[h+2]-m[h-2])*[1,0,1]; d/=np.linalg.norm(d); B=m[h]+d*.155; B[1]=.11
    def ball(i):
        t=max(0,(i-h)/60); p=B+d*(v*t if up else v*t-.5*.9*t*t); p[1]=max(.11,.11+up*t-.5*G*t*t); return p
    save(key,n,a,b,-np.arctan2(d[0],d[2]),(B[0],B[2]),ball,[(h,s)],side=s,**kw)
kick('shot_d',9,'L',154,70,246,17,4.3,view='side',goal=9)
kick('pen_a',10,'R',393,285,500,17.5,3.4,view='back',goal=11); kick('pen_b',11,'R',294,180,410,17.5,4.6,view='back',goal=11)
kick('pass_r',8,'R',82,24,190,6.4,0,view='side',gate=5)
# --- stepovers: the ball rolls on inside both circles, then the outside of the right foot takes it away
K3=[(36,-.055,.37),(63,-.06,.385),(76,-.1,.55),(106,-.205,1.0),(130,-.315,1.47),(146,-.56,1.83),(163,-.77,2.12),(181,-.93,2.35),(203,-1.3,2.86)]
def b3(i):
    for (a,x,z),(b,X,Z) in zip(K3,K3[1:]):
        if i<=b: k=(i-a)/(b-a); return [x+(X-x)*k,.11,z+(Z-z)*k]
    return [K3[-1][1],.11,K3[-1][2]]
save('step_r',3,38,203,np.arctan2(.36,.93),(-.0,.1),b3,[(64,'R'),(131,'R'),(181,'R')],view='front')
# --- throw-in: ball between the hands until release
def throw():
    n=7; j=J3(raw(n)); c=raw(n); rel=394; H=lambda i:(j['Lhand'][i]+j['Rhand'][i])/2+[0,.07,0]+np.array([np.sin(yaw(n,i)),0,np.cos(yaw(n,i))])*.015
    v=np.array([0.,2.4,9.5]); y=yaw(n,rel); v=np.array([np.sin(y)*9.5,2.4,np.cos(y)*9.5]); P=H(rel)
    def ball(i):
        if i<=rel: return H(i)
        t=(i-rel)/60; p=P+v*t; p[1]=max(.11,p[1]-.5*G*t*t); return p
    save('throw',n,334,462,-y,(c[rel][0][0],c[rel][0][2]),ball,[(rel,'H')],view='side')
throw()
# --- goalkeeper: the ball arrives at the hands
def keeper(key,n,T,a,b,frm,after,**kw):
    j=J3(raw(n)); c=raw(n); H=lambda i:(j['Lhand'][i]+j['Rhand'][i])/2; f0=np.array(frm,float); P=H(T)+[0,0,.1]; D=34/60
    def ball(i):
        t=(i-T)/60
        if t<-D: return f0
        if t<=0:
            k=(t+D)/D; p=f0+(P-f0)*k; hgt=.5*G*D*D*k*(1-k); p[1]=max(.11,f0[1]+(P[1]-f0[1])*k+hgt); return p
        if after=='hold': return H(i)+[0,.02,.06]
        p=P+np.array(after)*t; p[1]-=.5*G*t*t; p[1]=max(.11,p[1]); return p
    save(key,n,a,b,0,(0,0),ball,[(T,'H')],view='front',gk=1,**kw)
keeper('gk_high',15,316,236,396,(-.6,.11,9),(2.4,3.6,-3.4)); keeper('gk_low',17,428,330,500,(.7,.11,9),'hold')
save('def_a',18,70,366,-yaw(18,90),(0,0),view='front'); save('def_b',19,60,496,-yaw(19,90),(0,0),view='front')
for k,n,e in(('cel_a',12,206),('cel_b',13,208),('cel_c',14,188)): c=raw(n); save(k,n,4,e,-yaw(n,e//2)+np.pi*0,(c[e//2][0][0],c[e//2][0][2]),view='front')
for k,s,z in REP: print(k,'%.1f s'%s,z,'KB')
d=json.load(open('/home/claude/hub/site/moves.json'))
for k,v in d.items(): json.dump(v,open(OUT+k+'.json','w'),separators=(',',':'))
