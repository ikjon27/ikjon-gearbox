/* Joined drills: real recordings (sprint, stop, shot, pass) put together with short written parts.
   Everything runs at 30 frames a second. A new part starts where the last one ended, and the pose difference fades out. */
import * as THREE from "three";
import { solve, fk, BI } from "./coach3d.js";
import { MADE, K, F, A, G, T, R, toe, roll, place, laps } from "./skills.js";
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), I=new THREE.Quaternion(), UP=V(0,1,0), rad=Math.PI/180, sm=k=>k*k*(3-2*k), FPS=30;
const unpack=r=>{const q=[];for(let k=3;k<r.length;k+=4)q.push(new THREE.Quaternion(r[k],r[k+1],r[k+2],r[k+3]).normalize());return{pel:V(r[0],r[1],r[2]),q}};
const mixF=(a,b,k)=>({pel:a.pel.clone().lerp(b.pel,k),q:a.q.map((v,i)=>v.clone().slerp(b.q[i],k))});
const far=(a,b)=>a.q.reduce((s,v,i)=>s+v.angleTo(b[i])*(i<5?.5:1),0);
class Join {
  constructor(clips){this.c=Object.fromEntries(Object.entries(clips).map(([k,m])=>[k,m.f.map(unpack)]));this.fr=[];this.head=0}
  get n(){return this.fr.length} get last(){return this.fr[this.n-1]}
  /* local frames → world, joined to the end; returns {from, w(x,z)} */
  add(list,blend=7){const h=this.head*rad,Q=new THREE.Quaternion().setFromAxisAngle(UP,h),s=list[0].pel,o=this.n?this.last.pel.clone():V(s.x,0,s.z),O=V(o.x,0,o.z).sub(V(s.x,0,s.z).applyQuaternion(Q)),from=this.n,L=this.last;
    const W=list.map(f=>({pel:f.pel.clone().applyQuaternion(Q).add(O),q:f.q.map(q=>Q.clone().multiply(q))}));
    if(L){const dq=L.q.map((q,i)=>q.clone().multiply(W[0].q[i].clone().invert())),dy=L.pel.y-W[0].pel.y;W.forEach((f,i)=>{const k=1-sm(Math.min(1,i/blend));if(!k)return;f.pel.y+=dy*k;f.q=f.q.map((q,j)=>I.clone().slerp(dq[j],k).multiply(q))});W.shift()}
    this.fr.push(...W);return{from,w:(x,z)=>{const p=V(x,0,z).applyQuaternion(Q).add(O);return[p.x,p.z]},Q}}
  clip(k,a=0,b=1e9,{rate=1,blend}={}){const c=this.c[k],out=[];b=Math.min(b,c.length-1);for(let x=a;x<=b;){const i=Math.min(c.length-2,Math.floor(x));out.push(mixF(c[i],c[i+1],x-i));const p=(x-a)/(b-a);x+=typeof rate==="number"?rate:rate(p)}return this.add(out,blend)}
  /* running: step rate grows from r0 to r1, so the feet never slide; the body leans while speeding up */
  run(dist,{k="sprint",r0=1,r1=1,lean=0,end,blend=8}={}){const c=this.c[k],n=c.length-1,adv=c[n].pel.z-c[0].pel.z,at=x=>{const l=Math.floor(x/n),u=x-l*n,i=Math.min(n-1,Math.floor(u)),f=mixF(c[i],c[i+1],u-i);f.pel.z+=l*adv;return f};
    let x=0;if(this.n){const q=this.last.q.map(v=>new THREE.Quaternion().setFromAxisAngle(UP,-this.head*rad).multiply(v));let b=9e9;for(let i=0;i<n;i++){const d=far(c[i],q);if(d<b){b=d;x=i}}}
    const z0=at(x).pel.z,out=[];let stop=null;if(end){let b=9e9;for(let i=0;i<n;i++){const d=far(c[i],end.q);if(d<b){b=d;stop=i}}}
    for(;;){const f=at(x),p=Math.min(1,(f.pel.z-z0)/dist),l=lean*(1-p)*Math.min(1,out.length/6);if(l){const P=new THREE.Quaternion().setFromAxisAngle(V(1,0,0),l*rad);f.q=f.q.map((q,i)=>[0,1,2,3,5,6,7,12,13,14].includes(i)?P.clone().slerp(I,i===0?.6:i===3?.5:0).multiply(q):q)}out.push(f);
      if(p>=1&&(stop===null||Math.abs(((x-stop)%n+n)%n)<1.01))break;if(out.length>400)break;x+=r0+(r1-r0)*sm(Math.min(1,p*1.3))}
    return this.add(out,blend)}
  made(f,sec,blend=6){const n=Math.round(sec*FPS),out=[];for(let i=0;i<=n;i++)out.push(solve(f(Math.min(i/n,.99999))));return this.add(out,blend)}
  hold(s){for(let i=0;i<s*FPS;i++)this.fr.push({pel:this.last.pel.clone(),q:this.last.q.map(q=>q.clone())})}
  /* ease the last frames into the first pose, so the drill loops */
  close(m=9){const Q=new THREE.Quaternion().setFromAxisAngle(UP,this.head*rad),a=this.fr[0],L=this.last,dq=a.q.map((q,i)=>Q.clone().multiply(q).multiply(L.q[i].clone().invert())),dy=a.pel.y-L.pel.y;for(let i=0;i<m;i++){const f=this.fr[this.n-1-i],k=sm(1-i/m);f.pel.y+=dy*k;f.q=f.q.map((q,j)=>I.clone().slerp(dq[j],k).multiply(q))}}
  feet(i){const j=fk(this.fr[i].pel,this.fr[i].q);return{L:j[BI.Ltoe],R:j[BI.Rtoe],La:j[BI.Lfoot],Ra:j[BI.Rfoot]}}
  /* frames where a foot is furthest in front of the hips: the moments to touch the ball */
  strides(a,b,only){const d=[],out=[];for(let i=a;i<=b;i++){const f=this.feet(i),z=this.fr[i].pel.z;d.push([only!=="L"?f.R.z-z:-9,only!=="R"?f.L.z-z:-9,f])}for(let i=2;i<d.length-2;i++)for(const s of[0,1])if(d[i][s]>.28&&d[i][s]>=d[i-1][s]&&d[i][s]>d[i+1][s])out.push({i:a+i,S:"RL"[s],p:d[i][2]["RL"[s]]});return out}
}
/* ball from points [frame, x, z, y?]; speed is steady between points, "s" = slowing down */
const path=pts=>i=>{if(i<=pts[0][0])return V(pts[0][1],pts[0][3]??R,pts[0][2]);for(let n=1;n<pts.length;n++)if(i<=pts[n][0]){const a=pts[n-1],b=pts[n];let k=(i-a[0])/(b[0]-a[0]);if(b[4]==="s")k=1-(1-k)**1.7;return V(a[1]+(b[1]-a[1])*k,(a[3]??R)+((b[3]??R)-(a[3]??R))*k,a[2]+(b[2]-a[2])*k)}const e=pts[pts.length-1];return V(e[1],e[3]??R,e[2])};
/* flight after a kick: position, speed, sideways curl */
const fly=(o,v,curl=0)=>t=>{let y=R+v[1]*t-4.9*t*t;if(y<R)y=R+Math.abs(Math.sin((t-v[1]/4.9)*7))*.12*Math.exp(-(t-v[1]/4.9)*3);return V(o[0]+v[0]*t+curl*t*t,y,o[1]+v[2]*t)};
const finish=(S,o)=>{const n=S.n-1;S.fr.forEach((f,i)=>{const b=o.ball?.(i);f.ball=b||null;f.fade=o.fade?o.fade(i,n):1});return{n,cyc:n/FPS,frames:S.fr,hits:(o.hits||[]).map(h=>[h[0]/n,h[1]]),caps:o.caps.map(c=>[c[0]/n,c[1]])}};
const ends=(i,n)=>Math.min(1,(n-i)/4,(i+1)/4);

/* half turn on the spot to the left, low hips */
const pivot=t=>({p:[K(t,[[0,0],[.5,.14],[1,.25]]),K(t,[[0,.86],[.45,.8],[1,.84]]),K(t,[[0,0],[.5,-.03],[1,-.06]])],yaw:K(t,[[0,0],[.15,14],[.85,172],[1,180]]),lean:K(t,[[0,10],[.5,20],[1,20]]),twist:K(t,[[0,0],[.3,16],[1,0]]),look:[K(t,[[0,0],[.25,40],[.7,10],[1,0]]),6],
 L:F(t,[[0,[.12,G,.0,10,0]],[.15,[.12,G,.0,20,8]],[.6,[.12,G,.0,130,12]],[.85,[.12,G,-.02,180,0]],[1,[.12,G,-.02,180,0]]]),R:F(t,[[0,[-.14,G,.04,-8,0]],[.14,[-.14,G,.04,0,20]],[.38,[.02,.13,.3,74,14]],[.62,[.36,G,.14,150,0]],[1,[.38,G,.14,176,16]]]),la:[K(t,[[0,0],[.5,-30],[1,20]]),30,70],ra:[K(t,[[0,0],[.5,34],[1,-24]]),26,70]});
/* back to goal, open up on the far foot and turn with the ball (to the right) */
const openTurn=t=>({p:[K(t,[[0,0],[.3,.05],[.52,.08],[.8,.15],[1,.15]]),K(t,[[0,.89],[.4,.86],[.52,.85],[1,.88]]),K(t,[[0,0],[.3,-.02],[.55,.02],[1,.1]])],yaw:K(t,[[0,180],[.16,172],[.38,100],[.54,74],[.8,0],[1,0]]),lean:K(t,[[0,8],[.5,12],[1,12]]),twist:K(t,[[0,0],[.1,30],[.22,0],[.6,-10],[1,0]]),look:[K(t,[[0,0],[.08,64],[.14,64],[.26,0],[.5,10],[1,0]]),K(t,[[0,8],[.12,0],[.3,18],[.52,26],[1,16]])],
 L:F(t,[[0,[-.13,G,-.02,188,0]],[.2,[-.13,G,-.02,184,10]],[.28,[-.06,.1,-.1,140,8]],[.36,[.0,G,-.16,98,0]],[.62,[.0,G,-.16,70,18]],[.74,[.17,.12,-.06,24,12]],[.84,[.28,G,.1,6,0]],[1,[.28,G,.1,6,0]]]),
 R:F(t,[[0,[.13,G,-.02,172,0]],[.26,[.13,G,-.02,150,12]],[.4,[.3,.1,.16,92,0]],[.5,[.33,.05,.11,86,0]],[.6,[.3,.06,.26,60,0]],[.7,[.08,G,.24,8,0]],[1,[.02,G,.24,-4,0]]]),
 la:[K(t,[[0,0],[.5,20],[1,-10]]),K(t,[[0,34],[.5,50],[1,34]]),45],ra:[K(t,[[0,0],[.5,-20],[1,10]]),K(t,[[0,34],[.5,50],[1,34]]),45]});
const ready=t=>({p:[0,.79,.02],lean:30+2*Math.sin(t*6),look:[0,-10],L:toe([.1,G,.24],2),R:toe([-.1,G+.01,-.24],-4,34),la:[-48,14,70],ra:[52,10,76]});

export const JOIN={
 sss:{name:"Sprint, stop, sprint",need:["stop","sprint"],view:"side",make(S){S.clip("stop",0,50);const s=S.n;S.run(4.4,{r0:.5,r1:1.05,lean:16,end:S.fr[0],blend:7});S.close();return{...finish(S,{caps:[[0,"Sprint in"],[12,"Short steps, hips low"],[34,"Stop balanced"],[s,"Go again at once: lean and push"]]}),adv:S.last.pel.z-S.fr[0].pel.z}}},
 first:{name:"First steps",need:["sprint"],view:"side",make(S){S.made(ready,1);const s=S.n;S.run(5.2,{r0:.55,r1:1.1,lean:24,blend:6});return finish(S,{caps:[[0,"Front foot loaded, body low"],[s,"Push hard, stay low"],[s+22,"Short fast steps, punch the arms"]]})}},
 half:{name:"Half turn",need:["stop","sprint"],view:"side",make(S){S.clip("stop",0,32);const a=S.n;S.made(pivot,.62,9);S.head=180;const b=S.n;S.run(2.6,{r0:.6,r1:1,lean:14,end:S.fr[0],blend:7});S.close();const o=finish(S,{caps:[[0,"Run in"],[10,"Short steps, hips low"],[a,"Plant and turn tight"],[b,"Push out of the turn"]]}),A0=S.fr[0].pel,E=S.last.pel;
   return laps({...o,next:{deg:180,to:[E.x+A0.x,E.z+A0.z],reps:2}},FPS,o.n,S.fr.map(f=>({...f,ball:null})))}},
 stopgo:{name:"Stop and go",need:["jog","sprint"],view:"side",make(S){const J=S.run(4.2,{k:"jog"}),a=S.n,stopF=t=>({p:[K(t,[[0,.02],[.3,.07],[.7,.05],[1,0]]),K(t,[[0,.9],[.25,.85],[.6,.86],[1,.89]]),K(t,[[0,0],[.25,.3],[.5,.33],[.75,.42],[1,.62]])],lean:K(t,[[0,4],[.25,-4],[.5,8],[1,18]]),look:[0,K(t,[[0,10],[.3,26],[.7,20],[1,6]])],
    L:F(t,[[0,[.12,G,.1,4,0]],[.12,[.12,.05,.25,4,-8]],[.22,[.14,G,.38,6,0]],[.82,[.14,G,.38,6,0]],[1,[.14,G+.02,.38,6,34]]]),R:F(t,[[0,[-.1,.12,.0,-4,20]],[.18,[-.1,.29,.45,-4,0]],[.27,[-.08,T,.63,-4,2]],[.52,[-.08,T,.63,-4,4]],[.62,[-.1,.3,.36,-2,20]],[.72,[-.08,.09,.42,0,26]],[.8,[-.07,.09,.6,0,22]],[1,[-.1,G,.86,-2,0]]]),
    la:[K(t,[[0,20],[.3,-20],[.6,20],[.8,-24],[1,30]]),34,60],ra:[K(t,[[0,-20],[.3,-20],[.6,-10],[.8,28],[1,-34]]),34,60]});
   const M=S.made(stopF,1.15,7),b=S.n,dur=b-a,st=Math.round(a+dur*.27),go=Math.round(a+dur*.75),P=M.w(-.07,.63);S.run(4.6,{r0:.6,r1:1,lean:12,end:S.fr[0],blend:7});S.close();
   const adv=S.last.pel.z-S.fr[0].pel.z,t1=S.strides(0,a-6),t2=S.strides(go+8,S.n-3),pts=[];const w=t1[0];for(const t of t1)pts.push([t.i,t.p.x*.6,t.p.z+.16]);pts.push([st,P[0],P[1],R,"s"],[go,P[0],P[1]]);for(const t of t2)pts.push([t.i,t.p.x*.6,t.p.z+.17]);const e=t2[t2.length-1]||{i:go};pts.push([w.i+S.n-1,w.p.x*.6,w.p.z+.16+adv]);const q0=pts[pts.length-1],q1=pts[pts.length-2],g=(0-(q1[0]-(S.n-1)))/(q0[0]-q1[0]);pts.unshift([0,q1[1]+(q0[1]-q1[1])*g,q1[2]-adv+(q0[2]-q1[2])*g]);
   return{...finish(S,{ball:path(pts),hits:[...t1.map(t=>[t.i,t.S]),[st,"R"],[go,"R"],...t2.map(t=>[t.i,t.S])],caps:[[0,"Dribble at a steady pace"],[a,"Sole on the ball: stop dead"],[go-3,"Push it out with the laces"],[b,"Sprint after it"]]}),adv}}},
 finesse:{name:"Finesse shot",need:["pass_r"],view:"back",goal:11,side:"R",make(S){const c=S.clip("pass_r",0,82,{rate:p=>p<.42?1.25:1}),h=Math.round(29/1.25),f=fly(c.w(0,0),[-1.9,5.3,13.5],4.6);return finish(S,{ball:i=>i<=h?path([[0,...c.w(0,0)]])(i):f((i-h)/FPS),fade:ends,hits:[[h,"R"]],caps:[[0,"Open the body, plant beside the ball"],[h-5,"Inside of the foot, outside half of the ball"],[h+4,"Wrap the foot round it: it curls in"]]})}},
 posts:{name:"Near and far post",need:["shot_a","pass_r"],view:"back",goal:9,goalX:1.9,behind:-2.98,side:"R",make(S){const c=S.clip("shot_a",8,66),h=32,f=fly(c.w(0,0),[-.4,1.3,17]),n1=S.n,S2=new Join({});S2.c=S.c;const d=S2.clip("pass_r",0,76,{rate:p=>p<.4?1.2:1}),h2=Math.round(29/1.2),g=fly(d.w(0,0),[5.5,1.6,13]);S.fr.push(...S2.fr);
   return finish(S,{ball:i=>i<n1?(i<=h?path([[0,...c.w(0,0)]])(i):f((i-h)/FPS)):(i-n1<=h2?path([[0,...d.w(0,0)]])(0):g((i-n1-h2)/FPS)),fade:(i,n)=>i<n1?ends(i,n1-1):ends(i-n1,n-n1),hits:[[h,"R"],[n1+h2,"R"]],caps:[[0,"Near post"],[h-6,"Laces: hard and low"],[n1,"Far post"],[n1+h2-6,"Side-foot it across the keeper"]]})}},
 turnshot:{name:"Turn and shoot",need:["shot_a"],view:"side",goal:9,side:"R",make(S){const M=S.made(openTurn,1.7),a=S.n,h0=Math.round(.5*1.7*FPS),c=S.clip("shot_a",17,70,{rate:p=>1.15-.15*p,blend:9}),h=S.n-1-(70-41),o=c.w(0,0),f=fly(o,[.8,3.9,17]),p=path([[0,...M.w(.55,-3.6)],[h0,...M.w(.33,-.05)],[h,...o,R,"s"]]);
   return finish(S,{ball:i=>i<=h?p(i):f((i-h)/FPS),fade:ends,hits:[[h0,"R"],[h,"R"]],caps:[[0,"Look over your shoulder"],[14,"Open up, far foot to the ball"],[h0-3,"First touch turns you to goal"],[h-10,"Second touch: shoot"]]})}},
 turnpass:{name:"Control, turn, pass",need:["pass_r"],view:"side",gate:5.5,side:"R",make(S){const M=S.made(openTurn,1.7),h0=Math.round(.5*1.7*FPS),a=S.n,c=S.clip("pass_r",4,70,{rate:p=>p<.4?1.15:1,blend:9}),h=a-1+Math.round(25/1.15),o=c.w(0,0),p=path([[0,...M.w(.55,-3.6)],[h0,...M.w(.33,-.05)],[h,...o,R,"s"],[h+30,o[0],o[1]+10]]);
   return finish(S,{ball:p,fade:ends,hits:[[h0,"R"],[h,"R"]],caps:[[0,"Look over your shoulder"],[14,"Open up, far foot to the ball"],[h0-3,"Turn with the first touch"],[h-8,"Pass through the gate"]]})}},
 scanpass:{name:"Receive, scan, pass",need:["pass_r"],view:"side",gate:5.5,side:"R",make(S){const sec=1.95,M=S.made(t=>MADE.receive.f(t*.67),sec),h0=Math.round(.42/.67*sec*FPS),a=S.n,c=S.clip("pass_r",4,70,{rate:p=>p<.4?1.15:1,blend:9}),h=a-1+Math.round(25/1.15),o=c.w(0,0),p=path([[0,...M.w(2.6,.42)],[h0,...M.w(-.1,.3)],[h,...o,R,"s"],[h+30,o[0],o[1]+10]]);
   return finish(S,{ball:p,fade:ends,hits:[[h0,"R"],[h,"R"]],caps:[[0,"Scan: look over your shoulder"],[18,"Body open to the field"],[h0-4,"Back foot, forward touch"],[h-8,"Play forward into the space"]]})}},
 runshot:{name:"Sprint, receive, finish",need:["sprint","shot_a"],view:"side",goal:9,side:"R",make(S){S.run(5,{r0:.8,r1:1,lean:8});const a=S.n,c=S.clip("shot_a",22,70,{rate:p=>p<.35?1.5-p:1.1,blend:10}),o=c.w(0,0);let h=a,b=9;for(let i=a;i<S.n;i++){const f=S.feet(i),d=Math.abs(f.R.z-o[1]);if(d<b&&i>a+8){b=d;h=i;if(f.R.z>o[1]-.05)break}}const t=S.strides(8,a).filter(x=>x.S==="R").pop()||S.strides(4,a).pop(),f=fly(o,[1,2.2,17]),p=path([[0,t.p.x-3.4,t.p.z+1.6],[t.i,t.p.x*.7,t.p.z+.17],[h,...o,R,"s"]]);
   return finish(S,{ball:i=>i<=h?p(i):f((i-h)/FPS),fade:ends,hits:[[t.i,t.S],[h,"R"]],caps:[[0,"Sprint into the channel"],[t.i-5,"Take the ball in your stride"],[h-7,"Finish low across goal"]]})}}
};
export const NEED=k=>JOIN[k].need;
export function joined(k,clips){const{make,need,...o}=JOIN[k];return roll({fps:FPS,...o,...make(new Join(clips))})}
