import sys; sys.path.insert(0,'/home/claude/hub'); from retarget import *
def ry(a): c,s=np.cos(a),np.sin(a); return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def qmul(a,b): x1,y1,z1,w1=a;x2,y2,z2,w2=b;return np.array([w1*x2+x1*w2+y1*z2-z1*y2,w1*y2-x1*z2+y1*w2+z1*x2,w1*z2+x1*y2-y1*x2+z1*w2,w1*w2-x1*x2-y1*y2-z1*z2])
def joints(c): return [fk(p,q)[0] for p,q in c]
def pack(c,ang,off,**k):
    R=ry(ang);qr=np.array([0,np.sin(ang/2),0,np.cos(ang/2)])
    f=[[*[round(float(v),4) for v in R@(p-off)],*[round(float(v),4) for q in qs for v in qmul(qr,q)]] for p,qs in c]
    return dict(fps=30,f=f,**k)
O={}
def kick(key,fn,name,pre,post,**kw):
    c,_=clip(fn); j=joints(c); rt=np.array([(x['Rtoe']+x['Rfoot'])/2 for x in j]); v=np.linalg.norm(np.diff(rt,axis=0),axis=1)*30
    h=int(v.argmax()); g=min(min(x['Ltoe'][1],x['Rtoe'][1]) for x in j[max(0,h-pre):h+1])
    d=rt[h+1]-rt[h-1]; d[1]=0; d/=np.linalg.norm(d); ang=-np.arctan2(d[0],d[2]); ball=rt[h]+d*(.11+.045)
    print(key,'hit',h,'speed %.1f'%v[h],'foot y %.2f'%rt[h][1],'low',round(g,3)); a=max(0,h-pre); b=min(len(c),h+post)
    O[key]=pack(c[a:b],ang,np.array([ball[0],max(0,g-.026),ball[2]]),name=name,hit=h-a,view='side',goal=9,**kw)
kick('shot_a','10_05','Instep Power Shot',40,34,dir=[.9,4.2,17])
kick('shot_b','11_01','Instep Power Shot',42,36,dir=[-1,4.8,18])
kick('shot_c','10_06','Instep Power Shot',44,36,dir=[.6,2.2,17])
def go(key,fn,name,a,b,**kw):
    c,_=clip(fn); j=joints(c); b=b or len(c); p0,p1=c[a][0],c[min(a+12,b-1)][0]; d=p1-p0; ang=-np.arctan2(d[0],d[2]); g=np.percentile([min(x['Ltoe'][1],x['Rtoe'][1]) for x in j],8)
    O[key]=pack(c[a:b],ang,np.array([p0[0],g-.026,p0[2]]),name=name,**kw); print(key,b-a,'dist %.2f'%np.linalg.norm(c[b-1][0]-p0))
def loop(key,fn,name,**kw):
    c,_=clip(fn); best=None; V_=lambda i:np.concatenate([c[i][1][k] for k in range(len(c[i][1]))])
    for a in range(4,len(c)-16):
        for L in range(15,30):
            if a+L+3<len(c):
                e=sum(min(np.linalg.norm(x-y),np.linalg.norm(x+y)) for k in(0,2) for x,y in zip(c[a+k][1],c[a+L+k][1]))+abs(c[a][0][1]-c[a+L][0][1])*10
                if best is None or e<best[0]: best=(e,a,L)
    e,a,L=best; m=c[a:a+L+1]; d=m[-1][0]-m[0][0]; out=[]
    for i,(p,q) in enumerate(m):      # close the small gap between last and first pose
        k=i/L; qq=[]
        for x,y,z in zip(q,m[0][1],m[-1][1]):
            z=z if z@y>=0 else -z; r=x+(y-z)*k*(1 if x@z>=0 else -1); qq.append(r/np.linalg.norm(r))
        pp=p.copy(); pp[1]+=(m[0][0][1]-m[-1][0][1])*k; out.append((pp,qq))
    ang=-np.arctan2(d[0],d[2]); j=joints(out); g=min(min(x['Ltoe'][1],x['Rtoe'][1]) for x in j)
    O[key]=pack(out,ang,np.array([m[0][0][0],g-.026,m[0][0][2]]),name=name,adv=round(float(np.hypot(d[0],d[2])),4),loop=1,**kw); print(key,'err %.2f'%e,'len',L,'stride %.2f m, %.1f m/s'%(np.hypot(d[0],d[2]),np.hypot(d[0],d[2])*30/L))
loop('sprint','09_01','Running Technique',view='side'); loop('jog','16_35','Jog',view='side')
go('stop','16_57','Sudden Stop (Deceleration)',0,None,view='side'); go('turn','16_51','Run and Cut 90°',0,None,view='front')
json.dump(O,open('/home/claude/hub/site/moves.json','w'),separators=(',',':'))
