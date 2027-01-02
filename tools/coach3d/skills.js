/* Football skills for the 3D coach. Two kinds:
   - choreographed: feet, hips and ball are placed by key frames, written from coaching steps
   - recorded: real players from the CMU motion library (moves.json), the ball is added by us */
import * as THREE from "three";
import { solve, fk, BI } from "./coach3d.js";
const mix=(a,b,k)=>typeof a==="number"?a+(b-a)*k:a.map((v,i)=>v+(b[i]-v)*k), ease=k=>k*k*(3-2*k);
/* key frames [[time, value, "l"?], …] from 0 to 1 ("l" = steady speed into this key) */
const K=(t,ks)=>{if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<=ks[i][0]){const a=ks[i-1],b=ks[i],k=(t-a[0])/(b[0]-a[0]||1);return mix(a[1],b[1],b[2]?k:ease(k))}return ks[ks.length-1][1]};
const R=.11, rad=Math.PI/180;
/* foot given by the ball of the foot; 0.026 = flat on the ground, 0.246 = sole on top of the ball */
const toe=(p,yaw=0,pitch=0)=>{const c=Math.cos(pitch*rad),s=Math.sin(pitch*rad),y=-.059*c-.127*s,z=-.059*s+.127*c,cy=Math.cos(yaw*rad),sy=Math.sin(yaw*rad);return{a:[p[0]-z*sy,p[1]-y,p[2]-z*cy],yaw,pitch}};
const F=(t,ks)=>{const v=K(t,ks);return toe(v.slice(0,3),v[3],v[4])};           /* [x,y,z,yaw,pitch] */
const A=(t,ks)=>{const v=K(t,ks);return{a:v.slice(0,3),yaw:v[3],pitch:v[4],knee:v[5]||0}};
const mir=(s,dz=0)=>{const f=x=>({a:[-x.a[0],x.a[1],x.a[2]+dz],yaw:-x.yaw,pitch:x.pitch,knee:x.knee});return{...s,p:[-s.p[0],s.p[1],s.p[2]+dz],yaw:-(s.yaw||0),tilt:-(s.tilt||0),twist:-(s.twist||0),side:-(s.side||0),look:s.look&&[-s.look[0],s.look[1]],L:f(s.R),R:f(s.L),la:s.ra,ra:s.la,ball:[-s.ball[0],s.ball[1],s.ball[2]+dz]}};
const halves=(f,dz=0)=>t=>t<.5?f(t*2):mir(f(t*2-1),dz);
const G=.026,T=.246;

export const MADE={
 toetaps:{name:"Fast Toe Taps",cyc:1.15,view:"feet",caps:[[0,"Soft touch with the sole, then swap"]],hits:[[0,"R"],[.5,"L"]],
  f:t=>{const foot=(u,s)=>{u=(u+1)%1;return F(u,[[0,[s*.04,T,.255,0,2]],[.1,[s*.045,T+.03,.245,0,6]],[.26,[s*.09,.17,.14,s*4,16]],[.4,[s*.115,G,.085,s*6,0]],[.62,[s*.115,G,.085,s*6,0]],[.76,[s*.1,.12,.11,s*4,22]],[.9,[s*.05,T+.045,.23,0,6]],[1,[s*.04,T,.255,0,2]]])};
   const b=Math.cos(t*4*Math.PI),sw=Math.cos(t*2*Math.PI);return{p:[.028*sw,.9+.018*-b,-.01],lean:13,tilt:-1.5*sw,look:[0,24],L:foot(t-.5,1),R:foot(t,-1),la:[8-26*sw,24,58],ra:[8+26*sw,24,58],ball:[0,R,.25]}}},
 inside:{name:"Inside-Inside Touches",cyc:.95,view:"feet",caps:[[0,"Small touches, inside to inside. Knees soft"]],hits:[[0,"R"],[.5,"L"]],
  f:t=>{const c=Math.cos(t*2*Math.PI),foot=(u,s)=>{u=(u+1)%1;return F(u,[[0,[s*.212,.05,.13,s*16,0]],[.1,[s*.19,.045,.135,s*14,0]],[.3,[s*.205,G,.12,s*8,0]],[.62,[s*.205,G,.12,s*8,0]],[.8,[s*.262,.085,.11,s*18,6]],[1,[s*.212,.05,.13,s*16,0]]])};
   return{p:[.045*c,.885+.014*Math.abs(Math.sin(t*2*Math.PI)),.0],lean:13,tilt:-2*c,look:[0,25],L:foot(t-.5,1),R:foot(t,-1),la:[-18*c,30,62],ra:[18*c,30,62],ball:[-.056*c,R,.135]}}},
 sole:{name:"Sole Rolls",cyc:2.7,view:"feet",caps:[[0,"Roll the ball across with the sole"],[.36,"Stop it with the inside"],[.5,"Roll it back with the other foot"],[.86,"Stop it with the inside"]],hits:[[.05,"R"],[.33,"L"],[.55,"L"],[.83,"R"]],
  f:halves(t=>{const bx=K(t,[[0,-.17],[.1,-.17],[.64,.17],[1,.17]]),on=K(t,[[.08,-.04],[.62,.03]]);
   const r=t>.07&&t<.6?toe([bx+on,T-Math.max(0,Math.abs(on)-.03)*.4,.235],-4,3):F(t,t<=.07?[[0,[-.325,G,.15,-12,0]],[.01,[-.325,G,.15,-12,0]],[.07,[-.215,T,.235,-4,3]]]:[[.6,[.2,T,.235,-4,3]],[.72,[.02,.2,.2,-6,10]],[.9,[-.325,G,.15,-12,0]],[1,[-.325,G,.15,-12,0]]]);
   return{p:[K(t,[[0,-.05],[.12,.11],[.6,.13],[1,.05]]),.89,-.01],lean:13,tilt:K(t,[[0,0],[.3,-3],[.7,-2],[1,0]]),look:[bx*50,25],L:toe([.325,G,.15],12),R:r,la:[K(t,[[0,20],[.5,-20],[1,-20]]),32,50],ra:[K(t,[[0,-20],[.5,22],[1,20]]),32,50],ball:[bx,R,.235]}})},
 vcut:{name:"V-Cuts",cyc:2.5,view:"front",caps:[[0,"Pull the ball back with the sole"],[.2,"Push it out with the inside"],[.5,"Pull back with the other foot"],[.7,"Push it out"]],hits:[[.02,"R"],[.25,"R"],[.52,"L"],[.75,"L"]],
  f:halves(t=>{const b=K(t,[[0,[-.17,.43]],[.06,[-.17,.43]],[.36,[-.07,.17]],[.48,[-.06,.155]],[.84,[.17,.43]],[1,[.17,.43]]]);
   const top=t<.36?toe([b[0]+.005,T,b[1]+K(t,[[0,.02],[.36,-.03]])],-6,K(t,[[0,10],[.36,0]])):null;
   const r=top||F(t,[[.36,[-.065,T,.14,-6,0]],[.43,[-.2,.13,.1,-42,8]],[.49,[-.215,.06,.075,-50,0]],[.64,[-.12,.07,.185,-48,0]],[.76,[-.12,.08,.13,-22,4]],[.87,[-.14,G,.07,-8,0]],[1,[-.14,G,.07,-8,0]]]);
   const l=F(t,[[0,[.14,G,.07,8,0]],[.84,[.14,G,.07,8,0]],[.92,[.16,.16,.22,7,18]],[1,[.17,T,.45,6,10]]]);
   return{p:[K(t,[[0,.03],[.3,.07],[.8,.0],[1,-.03]]),K(t,[[0,.885],[.45,.865],[1,.885]]),K(t,[[0,0],[.5,-.02],[1,0]])],lean:14,twist:K(t,[[0,-4],[.45,-10],[.66,10],[1,4]]),look:[b[0]*45,22],L:l,R:r,la:[K(t,[[0,24],[.5,-10],[.7,-26],[1,-10]]),32,45],ra:[K(t,[[0,-10],[.5,18],[1,24]]),32,45],ball:[b[0],R,b[1]]}})},
 stepover:{name:"Stepovers",cyc:3,view:"front",adv:2.4,caps:[[0,"Circle the ball, drop the shoulder"],[.26,"Push off and go the other way"],[.5,"Circle with the other foot"],[.76,"Push off and go"]],hits:[[.285,"L"],[.785,"R"]],
  f:halves(t=>{const b=K(t,[[0,[-.2,.42],1],[.57,[-.19,.8],1],[.72,[.0,1.2],1],[1,[.2,1.62],1]]);
   const r=F(t,[[0,[-.34,G,-.03,-6,0]],[.05,[-.34,G,-.03,-6,4]],[.17,[-.06,.2,.5,-4,10]],[.27,[-.2,.27,.86,-8,4]],[.36,[-.46,.16,.8,-16,0]],[.44,[-.56,G,.68,-22,0]],[.64,[-.56,G,.68,-22,8]],[.76,[-.28,.13,.9,-10,30]],[.9,[.07,.08,1.26,0,4]],[.97,[.1,G,1.32,4,0]],[1,[.1,G,1.32,4,0]]]);
   const l=F(t,[[0,[-.1,G,.12,-4,0]],[.26,[-.1,G,.12,-4,0]],[.43,[-.1,G+.008,.13,-10,42]],[.5,[-.17,.11,.36,-20,30]],[.57,[-.22,.06,.62,-30,14]],[.68,[-.02,.1,.92,-16,8]],[.82,[.34,G,1.17,6,0]],[1,[.34,G,1.17,6,0]]]);
   return{p:[K(t,[[0,-.2],[.4,-.34],[.52,-.35],[.76,.02],[1,.2]]),K(t,[[0,.885],[.3,.88],[.47,.83],[.72,.88],[1,.885]]),K(t,[[0,.0],[.25,.24],[.47,.5],[.75,.9],[1,1.2]])],lean:K(t,[[0,13],[.45,17],[1,13]]),tilt:K(t,[[0,0],[.42,7],[.62,-5],[1,0]]),side:K(t,[[0,0],[.4,15],[.64,-10],[1,0]]),twist:K(t,[[0,0],[.3,-14],[.6,8],[1,0]]),look:[0,16],L:l,R:r,la:[K(t,[[0,10],[.3,34],[.6,-24],[1,-10]]),36,55],ra:[K(t,[[0,-10],[.3,-30],[.6,28],[1,10]]),36,55],ball:[b[0],R,b[1]]}},1.2)},
 pass:{name:"Wall Pass (inside of the foot)",cyc:2.6,view:"side",wall:3.3,caps:[[0,"Cushion the ball"],[.16,"Standing foot next to the ball"],[.44,"Ankle locked, hit the middle"],[.58,"Follow through to the target"],[.8,"Get ready for the return"]],hits:[[0,"R"],[.5,"R"]],
  f:t=>{const bz=K(t,[[0,.32],[.07,.25],[.3,.4],[.5,.4],[.73,3.19,1],[1,.32,1]]);
   return{p:[K(t,[[0,.05],[.5,.06],[1,.05]]),K(t,[[0,.89],[.46,.875],[.56,.9],[1,.89]]),K(t,[[0,0],[.22,0],[.42,.19],[.56,.29],[.68,.24],[.86,0],[1,0]])],lean:K(t,[[0,8],[.4,10],[.56,6],[1,8]]),twist:K(t,[[0,0],[.38,-20],[.58,14],[.8,0],[1,0]]),look:[0,K(t,[[0,26],[.5,26],[.66,4],[.9,16],[1,26]])],
    L:A(t,[[0,[.12,.085,.02,4,0,4]],[.28,[.12,.085,.02,4,0,4]],[.34,[.125,.17,.16,2,14,4]],[.41,[.125,.085,.355,0,0,4]],[.68,[.125,.085,.355,0,0,4]],[.75,[.12,.14,.18,2,10,4]],[.83,[.12,.085,.02,4,0,4]],[1,[.12,.085,.02,4,0,4]]]),
    R:A(t,[[0,[-.06,.105,.15,-80,0,38]],[.07,[-.06,.105,.08,-80,0,38]],[.2,[-.13,.085,.01,-16,0,6]],[.28,[-.13,.085,.01,-16,6,6]],[.4,[-.13,.33,-.24,-48,34,18]],[.5,[-.055,.105,.235,-84,0,40]],[.6,[-.03,.2,.62,-76,-6,34]],[.72,[-.1,.16,.34,-30,4,14]],[.83,[-.13,.085,.0,-14,0,6]],[.9,[-.13,.085,.0,-14,0,6]],[1,[-.06,.105,.15,-80,0,38]]]),
    la:[K(t,[[0,5],[.4,38],[.58,-26],[.85,5],[1,5]]),K(t,[[0,22],[.42,48],[.7,26],[1,22]]),30],ra:[K(t,[[0,5],[.4,-34],[.58,30],[.85,5],[1,5]]),26,34],ball:[-.1,R,bz]}}},
 onetouch:{name:"One-Touch Passing",cyc:1.7,view:"side",wall:3.3,caps:[[0,"Small steps while the ball comes"],[.36,"One touch: inside of the foot, ankle locked"],[.55,"Back on your toes straight away"]],hits:[[.42,"R"]],
  f:t=>{const bz=t<.42?K(t,[[0,2.02],[.42,.4,1]]):K(t,[[.42,.4],[.73,3.19,1],[1,2.02,1]]);
   return{p:[.055,K(t,[[0,.885],[.14,.9],[.28,.88],[.42,.885],[.7,.9],[1,.885]]),K(t,[[0,.02],[.3,.17],[.44,.27],[.56,.22],[.8,.02],[1,.02]])],lean:K(t,[[0,11],[.42,8],[1,11]]),twist:K(t,[[0,0],[.28,-16],[.5,12],[.75,0],[1,0]]),look:[0,K(t,[[0,10],[.36,27],[.6,6],[1,10]])],
    L:A(t,[[0,[.13,.085,.03,4,0,6]],[.14,[.13,.085,.03,4,0,6]],[.22,[.13,.17,.2,2,14,6]],[.31,[.125,.085,.355,0,0,4]],[.58,[.125,.085,.355,0,0,4]],[.68,[.13,.15,.18,2,10,6]],[.8,[.13,.085,.03,4,0,6]],[1,[.13,.085,.03,4,0,6]]]),
    R:A(t,[[0,[-.14,.085,-.02,-12,0,8]],[.18,[-.14,.085,-.02,-14,8,8]],[.31,[-.13,.26,-.16,-50,26,20]],[.42,[-.055,.105,.235,-84,0,40]],[.52,[-.03,.19,.56,-76,-6,34]],[.66,[-.11,.14,.24,-26,4,12]],[.78,[-.14,.085,-.02,-12,0,8]],[1,[-.14,.085,-.02,-12,0,8]]]),
    la:[K(t,[[0,0],[.31,34],[.5,-24],[.8,0],[1,0]]),K(t,[[0,28],[.34,46],[.7,28],[1,28]]),42],ra:[K(t,[[0,0],[.31,-30],[.5,26],[.8,0],[1,0]]),30,42],ball:[-.1,R,bz]}}},
 air:{name:"First Touch Out of the Air",cyc:2.5,view:"side",caps:[[0,"Move early, eyes on the ball"],[.2,"Lift the foot to meet it"],[.34,"Give way with the foot: take the speed off"],[.55,"Ball down and ready to play"]],hits:[[.34,"R"]],
  f:t=>{let y,z;if(t<.34){const u=t/.34;y=2.7-(2.7-.5)*u*u;z=1.25-.83*u}else if(t<.52){const u=(t-.34)/.18;y=.5-.35*ease(u);z=.42-.02*u}else if(t<.57){y=.15-.04*(t-.52)/.05;z=.4}else{y=R;z=K(t,[[.57,.4],[.75,.46],[1,.46]])}
   const fy=y-.11-.03;return{p:[K(t,[[0,0],[.24,.07],[.56,.07],[.7,0],[1,0]]),K(t,[[0,.9],[.3,.885],[.5,.86],[.7,.89],[1,.9]]),0],lean:K(t,[[0,4],[.33,0],[.52,10],[1,4]]),look:[0,K(t,[[0,-22],[.18,-8],[.34,24],[.7,26],[1,-22]])],L:toe([.11,G,.07],8),
    R:t<.34?A(t,[[0,[-.11,.085,-.03,-8,0,4]],[.14,[-.11,.085,-.03,-8,4,4]],[.34,[-.1,.395,.3,-4,8,4]]]):t<.52?{a:[-.1,Math.max(.085,fy+.035),K(t,[[.34,.3],[.52,.28]])],yaw:-4,pitch:8,knee:4}:A(t,[[.52,[-.1,.085,.27,-4,4,4]],[.6,[-.11,.1,.16,-6,4,4]],[.72,[-.11,.085,-.03,-8,0,4]],[1,[-.11,.085,-.03,-8,0,4]]]),
    la:[K(t,[[0,8],[.33,-14],[.6,6],[1,8]]),K(t,[[0,28],[.33,54],[.6,32],[1,28]]),30],ra:[K(t,[[0,8],[.33,-18],[.6,6],[1,8]]),K(t,[[0,28],[.33,50],[.6,32],[1,28]]),30],ball:[-.1,Math.max(R,y),z],fade:t>.94?(1-t)/.06:t<.05?t/.05:1}}},
 thigh:{name:"Thigh Control",cyc:2.7,view:"side",caps:[[0,"Watch the ball drop"],[.28,"Lift the thigh, then give way"],[.44,"Let it fall in front of you"],[.68,"Sole on the ball: ready to play"]],hits:[[.34,"Rt"],[.72,"R"]],
  f:t=>{const par=(a,b,u,h)=>a+(b-a)*u+h*4*u*(1-u);let y,z;if(t<.34){const u=t/.34;y=2.7-(2.7-1.03)*u*u;z=1.15-.83*u}else if(t<.39){y=1.03-.05*((t-.34)/.05);z=.32+.01*((t-.34)/.05)}else if(t<.66){const u=(t-.39)/.27;y=.98+.95*u-1.82*u*u;z=.33+.1*u}else{y=R;z=.43}
   return{p:[K(t,[[0,.0],[.25,.06],[.45,.06],[.62,0],[1,0]]),K(t,[[0,.9],[.3,.89],[.38,.885],[1,.9]]),0],lean:K(t,[[0,4],[.33,-5],[.5,7],[.75,11],[1,4]]),look:[0,K(t,[[0,-22],[.18,-10],[.34,22],[.7,28],[1,-22]])],L:toe([.11,G,.1],8),
    R:A(t,[[0,[-.11,.085,-.03,-8,0,4]],[.17,[-.11,.085,-.03,-8,4,4]],[.33,[-.1,.58,.27,-4,24,4]],[.4,[-.1,.52,.24,-4,24,4]],[.54,[-.11,.14,.08,-6,8,4]],[.64,[-.1,.34,.12,-4,0,4]],[.73,[-.09,.305,.305,-2,2,4]],[.88,[-.09,.305,.305,-2,2,4]],[1,[-.11,.085,-.03,-8,0,4]]]),
    la:[K(t,[[0,10],[.33,-16],[.6,6],[1,10]]),K(t,[[0,30],[.33,58],[.6,34],[1,30]]),30],ra:[K(t,[[0,10],[.33,-22],[.6,6],[1,10]]),K(t,[[0,30],[.33,54],[.6,34],[1,30]]),30],ball:[-.1,Math.max(R,y),z],fade:t>.94?(1-t)/.06:t<.05?t/.05:1}}}
};
/* turn any skill into frames: bones, ball position and true rolling */
export function bake(sk,fps=60){
 if(sk.frames)return sk;const n=Math.round(sk.cyc*fps),out=[];
 for(let i=0;i<=n;i++){const s=sk.f(i/n===1&&!sk.adv?0:Math.min(i/n,.99999));const r=solve(s);out.push({pel:r.pel,q:r.q,ball:new THREE.Vector3(...s.ball),fade:s.fade??1})}
 return roll({...sk,fps,n,frames:out})}
function roll(sk){let q=new THREE.Quaternion();const a=new THREE.Vector3(),d=new THREE.Vector3();sk.frames.forEach((f,i)=>{if(i&&f.ball){d.copy(f.ball).sub(sk.frames[i-1].ball);const l=Math.hypot(d.x,d.z);if(l>1e-5)q=new THREE.Quaternion().setFromAxisAngle(a.set(d.z/l,0,-d.x/l),Math.min(l,.06)/R).multiply(q)}f.bq=q});return sk}
/* the same recording can show more than one drill: [clip, changes] */
export const VARIANT={long:["shot_a",{goal:0,gate:0,dir:[.5,3.1,15]}],first:["shot_c",{feed:[3.4,0,-1.2]}],dribble:["jog",{carry:.2}],carry:["sprint",{carry:.55}]};
/* running with the ball: one touch per stride, when the right foot is furthest in front */
function carry(m,fr){const n=fr.length-1,z=[],x=[];fr.forEach((f,i)=>{const j=fk(f.pel,f.q)[BI.Rtoe];z.push(j.z);x.push(j.x);f.toe=j});let h=0,best=-9;for(let i=0;i<n;i++){const d=z[i]-fr[i].pel.z;if(d>best){best=d;h=i}}
 h=Math.max(0,h-1);const z0=z[h]+.15,bx=x[h]*.8;fr.forEach((f,i)=>{let u=(i-h)/n,lap=0;if(u<0){u+=1;lap=-1}f.ball=new THREE.Vector3(bx,R,z0+m.adv*(u+lap)+m.carry*4*u*(1-u))});m.hits=[[h/n,"R"]]}
/* recorded clips */
const SHOT=h=>[[0,"Run up at an angle"],[h-.14,"Plant the foot beside the ball"],[h-.01,"Laces through the middle"],[h+.1,"Follow through, land balanced"]];
const CAPS={long:[[0,"Run up at an angle"],[.4,"Plant the foot beside the ball"],[.53,"Laces, body over the ball"],[.66,"Low follow through to the target"]],first:SHOT(.55),dribble:[[0,"A small touch every stride. Ball close"]],carry:[[0,"Push it ahead with the laces, then run"]],
 sprint:[[0,"Drive the knees, swing the arms from the shoulder"]],jog:[[0,"Relaxed shoulders, light steps"]],stop:[[0,"Run in"],[.3,"Short steps, hips low"],[.6,"Stop balanced, ready to go again"]],pass_r:[[0,"Step beside the ball"],[.3,"Inside of the foot, ankle locked"],[.45,"Follow through to the target"]],shot_d:SHOT(.48),pen_a:SHOT(.5),pen_b:SHOT(.495),
 jug_a:[[0,"Ankle locked, toes slightly up"],[.45,"Change feet, same soft touch"]],jug_b:[[0,"Ankle locked, toes slightly up"],[.5,"Change feet"]],jug_c:[[0,"Ankle locked, toes slightly up"],[.5,"Change feet"]],
 step_r:[[0,"Small push to start"],[.14,"Circle with the right foot"],[.36,"Circle with the left foot"],[.54,"Go! Outside of the right foot"]],throw:[[0,"Both hands behind the ball"],[.3,"Ball goes back behind the head"],[.42,"Throw over the head, both feet down"]],
 gk_high:[[0,"Set position: hands ready"],[.3,"Push off the near foot"],[.47,"Strong hands, tip it over"]],gk_low:[[0,"Set position: hands ready"],[.25,"Small steps, stay low"],[.53,"Body behind the ball, hold it tight"]],
 def_a:[[0,"Low, side-on, on your toes"],[.68,"Ball in reach: step in"]],def_b:[[0,"Low, side-on, on your toes"],[.45,"Match every move"]],cel_a:[[0,"Knee slide"]],cel_b:[[0,"Arms to the crowd"]],cel_c:[[0,"Jump and punch the air"]],
 turn:[[0,"Run in"],[.4,"Lower the hips, push off the outside foot"],[.72,"Drive out of the turn"]]};
export function recorded(m,key){const n=m.f.length-1,frames=m.f.map((r,i)=>{const q=[];for(let k=3;k<r.length;k+=4)q.push(new THREE.Quaternion(r[k],r[k+1],r[k+2],r[k+3]).normalize());let ball=null;
  if(m.b)ball=new THREE.Vector3(...m.b[i]);else if(m.hit!=null){const t=(i-m.hit)/m.fps;ball=t<0?(m.feed?new THREE.Vector3(-m.feed[0]*t*1,R,-m.feed[2]*t):new THREE.Vector3(0,R,0)):new THREE.Vector3(m.dir[0]*t,Math.max(R,R+m.dir[1]*t-4.9*t*t),m.dir[2]*t)}
  return{pel:new THREE.Vector3(r[0],r[1],r[2]),q,ball,fade:m.b?Math.min(1,(m.f.length-1-i)/5,(i+1)/4):1}});
 if(m.carry)carry(m,frames);
 return roll({...m,f:undefined,b:undefined,n,cyc:n/m.fps,frames,hits:m.hits||(m.hit!=null?[[m.hit/n,"R"]]:[]),caps:m.hit!=null?SHOT(m.hit/n):CAPS[key]})}
