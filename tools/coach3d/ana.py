import sys,json; sys.path.insert(0,'/home/claude/hub'); from retarget import *
def raw(n):
    d=json.load(open(f'/home/claude/hub/chk/raw/{n:02d}.json')); return [(np.array(r[:3]),[np.array(r[3+4*i:7+4*i]) for i in range(19)]) for r in d]
def J3(c): 
    L=[fk(p,q)[0] for p,q in c]; return {k:np.array([x[k] for x in L]) for k in L[0]}
if __name__=='__main__':
    for n in range(1,22):
        c=raw(n); j=J3(c); lo=np.minimum(j['Ltoe'][:,1],j['Rtoe'][:,1]); v={s:np.linalg.norm(np.diff(j[s+'toe'],axis=0),axis=1)*60 for s in 'LR'}
        print(n,len(c),'low p5 %.3f'%np.percentile(lo[10:],5),*[f"{s} peak {v[s].max():.1f} at {v[s].argmax()}" for s in 'LR'])
