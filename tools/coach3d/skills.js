/* Football skills for the 3D coach. Two kinds:
   - choreographed: feet, hips and ball are placed by key frames, written from coaching steps
   - recorded: real players from the CMU motion library (moves.json), the ball is added by us */
import * as THREE from "three";
import { solve, fk, BI } from "./coach3d.js";
import { FLOOR, ready as readyFloor } from "./floor.js";
import "./rehab.js";
import "./gym.js";
readyFloor();
const mix=(a,b,k)=>typeof a==="number"?a+(b-a)*k:a.map((v,i)=>v+(b[i]-v)*k), ease=k=>k*k*(3-2*k);
/* key frames [[time, value, "l"?], …] from 0 to 1 ("l" = steady speed into this key) */
const K=(t,ks)=>{if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<=ks[i][0]){const a=ks[i-1],b=ks[i],k=(t-a[0])/(b[0]-a[0]||1);return mix(a[1],b[1],b[2]?k:ease(k))}return ks[ks.length-1][1]};
const R=.11, rad=Math.PI/180;
/* foot given by the ball of the foot; 0.026 = flat on the ground, 0.246 = sole on top of the ball */
const toe=(p,yaw=0,pitch=0)=>{const c=Math.cos(pitch*rad),s=Math.sin(pitch*rad),y=-.059*c-.127*s,z=-.059*s+.127*c,cy=Math.cos(yaw*rad),sy=Math.sin(yaw*rad);return{a:[p[0]-z*sy,p[1]-y,p[2]-z*cy],yaw,pitch}};
const F=(t,ks)=>{const v=K(t,ks);return toe(v.slice(0,3),v[3],v[4])};           /* [x,y,z,yaw,pitch] */
const A=(t,ks)=>{const v=K(t,ks);return{a:v.slice(0,3),yaw:v[3],pitch:v[4],knee:v[5]||0}};
const mir=(s,dz=0)=>{const f=x=>({a:[-x.a[0],x.a[1],x.a[2]+dz],yaw:-x.yaw,pitch:x.pitch,knee:x.knee});return{...s,p:[-s.p[0],s.p[1],s.p[2]+dz],yaw:-(s.yaw||0),tilt:-(s.tilt||0),twist:-(s.twist||0),side:-(s.side||0),look:s.look&&[-s.look[0],s.look[1]],L:f(s.R),R:f(s.L),la:s.ra,ra:s.la,ball:s.ball&&[-s.ball[0],s.ball[1],s.ball[2]+dz]}};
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
 feint:{name:"Body Feint",cyc:3,view:"front",adv:2.4,caps:[[0,"Step wide, drop the shoulder"],[.26,"Push off and go the other way"],[.5,"Now fake the other side"],[.76,"Push off and go"]],hits:[[.285,"L"],[.785,"R"]],
  f:halves(t=>{const b=K(t,[[0,[-.2,.42],1],[.57,[-.19,.8],1],[.72,[.0,1.2],1],[1,[.2,1.62],1]]);
   const r=F(t,[[0,[-.34,G,-.03,-6,0]],[.05,[-.34,G,-.03,-6,4]],[.17,[-.42,.13,.2,-10,10]],[.28,[-.55,.1,.52,-18,2]],[.36,[-.58,G,.64,-22,0]],[.44,[-.58,G,.64,-22,0]],[.64,[-.56,G,.68,-22,8]],[.76,[-.28,.13,.9,-10,30]],[.9,[.07,.08,1.26,0,4]],[.97,[.1,G,1.32,4,0]],[1,[.1,G,1.32,4,0]]]);
   const l=F(t,[[0,[-.1,G,.12,-4,0]],[.26,[-.1,G,.12,-4,0]],[.43,[-.1,G+.008,.13,-10,42]],[.5,[-.17,.11,.36,-20,30]],[.57,[-.22,.06,.62,-30,14]],[.68,[-.02,.1,.92,-16,8]],[.82,[.34,G,1.17,6,0]],[1,[.34,G,1.17,6,0]]]);
   return{p:[K(t,[[0,-.2],[.4,-.34],[.52,-.35],[.76,.02],[1,.2]]),K(t,[[0,.885],[.3,.88],[.47,.83],[.72,.88],[1,.885]]),K(t,[[0,.0],[.25,.24],[.47,.5],[.75,.9],[1,1.2]])],lean:K(t,[[0,13],[.45,17],[1,13]]),tilt:K(t,[[0,0],[.42,7],[.62,-5],[1,0]]),side:K(t,[[0,0],[.4,20],[.64,-10],[1,0]]),twist:K(t,[[0,0],[.3,-14],[.6,8],[1,0]]),look:[0,16],L:l,R:r,la:[K(t,[[0,10],[.3,34],[.6,-24],[1,-10]]),36,55],ra:[K(t,[[0,-10],[.3,-30],[.6,28],[1,10]]),36,55],ball:[b[0],R,b[1]]}},1.2)},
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
/* ---------- second set: home ball mastery, turns, warm-up ---------- */
const sway=(c,a=16)=>({la:[-a*c,32,55],ra:[a*c,32,55]});
/* turns that send the ball behind the standing leg; the player ends 90° to the left, .5 m on */
function behind(kind){const z=kind==="cruyff"?.1:-.12,D=[.5,z-.1],Lz=kind==="cruyff"?.46:.24,tc=kind==="drag"?.44:.48;
 const ball=t=>kind==="lturn"?K(t,[[0,[-.1,.45]],[.16,[-.1,.45]],[.36,[-.13,z+.1]],[tc,[-.13,z+.07]],[.58,[.22,z],1],[.74,[.66,z],1],[1,[.95,z]]]):kind==="drag"?K(t,[[0,[-.1,.45]],[.16,[-.1,.45]],[.34,[-.13,.06]],[tc,[.0,z],1],[.58,[.3,z],1],[.74,[.68,z],1],[1,[.95,z]]]):K(t,[[0,[-.1,.45]],[.4,[-.1,.45]],[.5,[-.06,.22],1],[.6,[.2,z+.02],1],[.76,[.66,z],1],[1,[.95,z]]]);
 return t=>{const b=ball(t);let r;const end=[[.62,[-.13,G,z+.02,48,0]],[.74,[-.13,G,z+.02,58,26]],[.84,[.16,.15,z+.03,74,24]],[.95,[.5,G,D[1]+.13,82,0]],[1,[.5,G,D[1]+.13,82,0]]];
  const up=[[0,[-.13,G,0,-8,0]],[.05,[-.13,G,0,-8,6]],[.11,[-.12,.3,.24,-6,14]],[.16,[-.1,T,.47,-4,8]]];
  if(kind==="lturn")r=t<.16?F(t,up):t<.36?toe([b[0],T,b[1]+K(t,[[.16,.02],[.36,-.03]])],-4,K(t,[[.16,8],[.36,0]])):F(t,[[.36,[-.13,T,z+.07,-4,0]],[.42,[-.3,.14,z+.06,-14,4]],[tc,[-.285,.05,z+.07,-8,0]],[.55,[-.12,.06,z+.03,6,0]],...end]);
  else if(kind==="drag")r=t<.16?F(t,up):t<tc?toe([b[0]-.01,T,b[1]+K(t,[[.16,.02],[.34,-.01],[tc,0]])],K(t,[[.16,-4],[tc,14]]),K(t,[[.16,8],[.34,0]])):F(t,[[tc,[-.01,T,z,14,0]],[.53,[-.08,.22,z-.04,26,0]],...end]);
  else r=F(t,[[0,[-.13,G,0,-8,0]],[.1,[-.13,G,0,-8,16]],[.22,[-.17,.34,-.34,-14,44]],[.31,[-.28,.22,.4,0,12]],[.36,[-.24,.17,.62,30,8]],[.4,[-.1,.09,.64,64,4]],[.5,[-.04,.07,.4,74,0]],[.57,[-.06,.08,.2,66,0]],...end]);
  const L=F(t,[[0,[.13,G,0,8,0]],[.03,[.13,G,0,8,8]],[.08,[.14,.1,Lz*.6,8,12]],[.14,[.15,G,Lz,8,0]],[.56,[.15,G,Lz,10,0]],[.63,[.17,G+.01,Lz,40,22]],[.7,[.33,.13,(Lz+D[1]-.13)/2+.05,76,18]],[.79,[.5,G,D[1]-.13,98,0]],[1,[.5,G,D[1]-.13,98,0]]]);
  return{p:[K(t,[[0,0],[.16,.07],[.45,.07],[.6,.04],[.74,.24],[.9,.46],[1,.5]]),K(t,[[0,.885],[.3,.87],[.55,.845],[.8,.865],[1,.885]]),K(t,[[0,0],[.16,Lz*.55],[.45,Lz*.5],[.6,(Lz+z)*.5],[.84,D[1]+.02],[1,D[1]]])],yaw:K(t,[[0,0],[.44,0],[.84,86],[1,90]]),lean:K(t,[[0,10],[.3,12],[.6,15],[1,10]]),twist:K(t,[[0,0],[.22,kind==="cruyff"?-20:-4],[.44,8],[.66,16],[1,0]]),look:[K(t,[[0,-6],[.5,8],[.64,20],[1,-6]]),22],L,R:r,
   la:[K(t,[[0,0],[.25,kind==="cruyff"?34:14],[.5,-16],[.8,20],[1,0]]),K(t,[[0,30],[.25,46],[.7,34],[1,30]]),45],ra:[K(t,[[0,0],[.25,-24],[.5,20],[.8,-20],[1,0]]),34,45],ball:[b[0],R,b[1]]}}}
const TURN={view:"front",next:{deg:90,to:[.5,0],reps:4}};
Object.assign(MADE,{
 lturn:{name:"L-Turn",cyc:2.5,...TURN,next:{deg:90,to:[.5,-.22],reps:4},caps:[[0,"Pull the ball back with the sole"],[.36,"Inside pushes it behind the standing leg"],[.6,"Turn and take it with the other foot"]],hits:[[.17,"R"],[.48,"R"]],f:behind("lturn")},
 drag:{name:"Drag Behind",cyc:2.4,...TURN,next:{deg:90,to:[.5,-.22],reps:4},caps:[[0,"Sole on the outside half of the ball"],[.2,"Roll it behind the standing leg in one move"],[.56,"Turn and take it with the other foot"]],hits:[[.17,"R"]],f:behind("drag")},
 cruyff:{name:"Cruyff Turn",cyc:2.4,...TURN,next:{deg:90,to:[.5,0],reps:4},caps:[[0,"Shape to kick: big backswing"],[.3,"Inside of the foot, round the front of the ball"],[.46,"Drag it behind the standing leg"],[.62,"Turn and go"]],hits:[[.41,"R"]],f:behind("cruyff")},
 outside:{name:"Outside-Outside Touches",cyc:1.9,view:"feet",caps:[[0,"Toe down, push with the outside"],[.25,"Hop across to the other side"],[.5,"Push it back with the other outside"],[.75,"Hop across"]],hits:[[.02,"R"],[.52,"L"]],
  f:halves(t=>{const bx=K(t,[[0,.17],[.1,.075,1],[.25,-.06,1],[.5,-.145,1],[1,-.17]]);
   return{p:[K(t,[[0,.45],[.18,.36],[.6,-.4],[1,-.45]]),K(t,[[0,.87],[.25,.885],[.42,.91],[.62,.865],[1,.87]]),.02],lean:13,side:K(t,[[0,5],[.5,0],[1,-5]]),tilt:K(t,[[0,3],[.3,-4],[1,-3]]),look:[K(t,[[0,-22],[.5,0],[1,22]]),24],
    R:F(t,[[0,[.33,.06,.27,16,16]],[.1,[.22,.06,.27,16,16]],[.2,[.06,.1,.16,6,8]],[.36,[-.3,.13,.04,-4,6]],[.52,[-.6,G,.03,-10,0]],[1,[-.6,G,.03,-10,0]]]),
    L:F(t,[[0,[.6,G,.03,10,0]],[.2,[.6,G,.03,10,4]],[.3,[.56,G+.02,.03,8,28]],[.46,[.2,.14,-.06,4,14]],[.66,[-.25,.11,.0,0,8]],[.78,[-.36,.09,.04,-6,8]],[.9,[-.385,.08,.24,-14,14]],[1,[-.33,.06,.27,-16,16]]]),
    la:[K(t,[[0,-10],[1,10]]),38,50],ra:[K(t,[[0,10],[1,-10]]),38,50],ball:[bx,R,.27]}})},
 inout:{name:"Inside-Outside Touches",cyc:1.35,view:"feet",caps:[[0,"Inside pushes the ball across"],[.45,"Outside brings it back"]],hits:[[0,"R"],[.5,"R"]],
  f:t=>{const c=Math.cos(t*2*Math.PI),bx=-.12-.1*c;return{p:[.07,.885+.008*Math.cos(t*4*Math.PI),-.01],lean:13,tilt:1.5*c,look:[-8,25],L:toe([.17,G,-.03],8),
    R:F(t,[[0,[-.375,.05,.29,-10,0]],[.09,[-.33,.05,.3,-8,0]],[.2,[-.33,.13,.16,-8,8]],[.34,[-.05,.17,.1,6,12]],[.44,[.11,.1,.17,14,16]],[.5,[.125,.06,.28,16,16]],[.58,[.115,.06,.29,16,16]],[.7,[.04,.13,.16,8,12]],[.84,[-.26,.17,.1,-6,8]],[.93,[-.38,.09,.18,-10,2]],[1,[-.375,.05,.29,-10,0]]]),la:[14*c,40,55],ra:[-14*c,36,55],ball:[bx,R,.3]}}},
 pullpush:{name:"Pull & Push",cyc:2.5,view:"side",caps:[[0,"Pull the ball back with the sole"],[.24,"Push it forward with the laces"],[.42,"Swap feet"],[.5,"Pull back with the other foot"],[.74,"Push it forward with the laces"],[.92,"Swap feet"]],hits:[[.02,"R"],[.27,"R"],[.52,"L"],[.77,"L"]],
  f:halves(t=>{const b=K(t,[[0,[-.07,.44]],[.06,[-.07,.44]],[.36,[-.06,.22]],[.54,[-.05,.21]],[.84,[.07,.44]],[1,[.07,.44]]]);
   const r=t<.36?toe([b[0],T,b[1]+K(t,[[0,.02],[.36,-.03]])],-4,K(t,[[0,8],[.36,0]])):F(t,[[.36,[-.06,T,.19,-4,0]],[.43,[-.1,.27,.07,-4,14]],[.5,[-.07,.1,-.02,-2,34]],[.55,[-.05,.075,.03,0,32]],[.7,[.02,.09,.18,2,26]],[.79,[-.08,.11,.1,-4,10]],[.87,[-.13,G,0,-8,0]],[1,[-.13,G,0,-8,0]]]);
   return{p:[K(t,[[0,.04],[.3,.07],[.75,.05],[1,-.04]]),K(t,[[0,.885],[.45,.87],[1,.885]]),-.01],lean:12,twist:K(t,[[0,-4],[.45,-8],[.65,6],[1,4]]),look:[0,24],L:F(t,[[0,[.13,G,0,8,0]],[.86,[.13,G,0,8,0]],[.93,[.11,.25,.2,6,16]],[1,[.07,T,.46,4,8]]]),R:r,la:[K(t,[[0,20],[.5,-16],[.7,18],[1,-10]]),30,48],ra:[K(t,[[0,-10],[.5,18],[.7,-18],[1,20]]),30,48],ball:[b[0],R,b[1]]}})},
 croqueta:{name:"La Croqueta",cyc:2.1,view:"front",adv:1.5,caps:[[0,"Inside of the right foot pushes it across"],[.12,"Left inside takes it away at once"],[.5,"Now the other way: left to right"],[.62,"Right inside takes it away"]],hits:[[.0,"R"],[.14,"L"],[.5,"L"],[.64,"R"]],
  f:halves(t=>{const b=K(t,[[0,[-.2,.35]],[.28,[.15,.42],1],[.6,[.19,.85],1],[1,[.2,1.1]]]);
   return{p:[K(t,[[0,-.07],[.24,.1],[.5,.1],[1,.07]]),K(t,[[0,.87],[.26,.85],[.6,.875],[1,.87]]),K(t,[[0,0],[.28,.16],[.6,.48],[1,.75]])],lean:14,side:K(t,[[0,4],[.22,-9],[.6,0],[1,-4]]),tilt:K(t,[[0,0],[.25,4],[1,0]]),look:[0,20],
    R:F(t,[[0,[-.36,.05,.33,-10,0]],[.1,[-.25,.05,.36,-6,0]],[.18,[-.13,G,.36,-4,0]],[.5,[-.13,G,.36,-4,2]],[.6,[-.14,G+.02,.38,-4,30]],[.72,[-.18,.14,.6,-6,14]],[.84,[-.2,G,.85,-8,0]],[1,[-.2,G,.85,-8,0]]]),
    L:F(t,[[0,[.2,G,.1,8,0]],[.06,[.2,G,.1,8,8]],[.16,[.32,.1,.2,10,8]],[.28,[.31,.05,.4,12,0]],[.4,[.33,.06,.56,8,0]],[.5,[.27,G,.68,8,0]],[.76,[.27,G,.68,8,4]],[.83,[.3,.05,.72,8,20]],[.92,[.38,.11,.98,10,6]],[1,[.36,.05,1.08,10,0]]]),
    la:[K(t,[[0,16],[.28,-14],[.7,18],[1,-10]]),40,55],ra:[K(t,[[0,-10],[.28,18],[.7,-18],[1,16]]),40,55],ball:[b[0],R,b[1]]}},.75)},
 rollcut:{name:"Roll & Cut",cyc:2.2,view:"feet",caps:[[0,"Roll the ball across with the sole"],[.4,"Plant beside it"],[.54,"Inside of the other foot cuts it back"]],hits:[[.02,"R"],[.58,"L"]],
  f:t=>{const bx=K(t,[[0,-.17],[.04,-.17],[.4,.15],[.58,.17],[.9,-.17],[1,-.17]]),on=K(t,[[.04,-.04],[.4,.03]]);
   const r=t>=.03&&t<.38?toe([bx+on,T-Math.max(0,Math.abs(on)-.03)*.4,.235],-4,3):F(t,t<.03?[[0,[-.21,T,.235,-4,3]],[.03,[-.21,T,.235,-4,3]]]:[[.38,[.17,T,.235,-4,3]],[.44,[.06,.24,.16,-6,10]],[.54,[-.24,G,.0,-10,0]],[.84,[-.24,G,.0,-10,2]],[.92,[-.25,.24,.14,-8,10]],[1,[-.21,T,.235,-4,3]]]);
   return{p:[K(t,[[0,.1],[.35,.15],[.56,-.03],[.8,-.02],[1,.1]]),K(t,[[0,.885],[.5,.865],[1,.885]]),-.01],lean:13,twist:K(t,[[0,0],[.5,8],[.68,-10],[1,0]]),look:[bx*50,25],R:r,
    L:F(t,[[0,[.32,G,.05,12,0]],[.44,[.32,G,.05,12,0]],[.52,[.38,.11,.16,14,6]],[.58,[.335,.05,.24,12,0]],[.68,[.245,.06,.24,8,0]],[.78,[.28,.09,.1,10,6]],[.86,[.32,G,.05,12,0]],[1,[.32,G,.05,12,0]]]),la:[K(t,[[0,16],[.5,24],[.68,-18],[1,16]]),36,50],ra:[K(t,[[0,-16],[.5,-20],[.68,20],[1,-16]]),36,50],ball:[bx,R,.235]}}},
 thighjug:{name:"Thigh Juggling",cyc:1.08,view:"front",caps:[[0,"Thigh flat, ball just above the waist"],[.5,"Left, right. Soft and even"]],hits:[[0,"R"],[.5,"L"]],
  f:t=>{const u=(t%.5)*2,s=t<.5?-1:1,T2=.54,foot=(w,sg)=>{w=(w+1)%1;return A(w,[[0,[sg*.1,.56,.26,sg*4,24,sg*4]],[.1,[sg*.1,.52,.24,sg*4,24,sg*4]],[.34,[sg*.12,.1,-.02,sg*8,4,sg*4]],[.4,[sg*.12,.085,-.02,sg*8,0,sg*4]],[.68,[sg*.12,.085,-.02,sg*8,0,sg*4]],[.76,[sg*.12,.13,-.02,sg*8,14,sg*4]],[1,[sg*.1,.56,.26,sg*4,24,sg*4]]])};
   return{p:[.05*Math.cos(t*2*Math.PI),.9+.008*Math.cos(t*4*Math.PI),0],lean:-2,tilt:-2*Math.cos(t*2*Math.PI),look:[0,14],L:foot(t-.5,1),R:foot(t,-1),la:[-8,46,40],ra:[-8,46,40],ball:[s*.1*(1-2*u),1.03+4.905*T2*T2*u*(1-u),.32]}}},
 knees:{name:"High Knees",cyc:.64,view:"side",caps:[[0,"Knees to hip height, quick feet, tall chest"]],hits:[],
  f:t=>{const foot=(w,sg)=>{w=(w+1)%1;return A(w,[[0,[sg*.1,.5,.26,0,8,0]],[.14,[sg*.1,.42,.24,0,8,0]],[.36,[sg*.11,.12,.02,sg*4,16,0]],[.42,[sg*.11,.1,.0,sg*4,8,0]],[.58,[sg*.11,.1,-.02,sg*4,10,0]],[.68,[sg*.11,.16,-.06,sg*4,40,0]],[.84,[sg*.1,.36,.04,0,36,0]],[1,[sg*.1,.5,.26,0,8,0]]])},c=Math.cos(t*2*Math.PI);
   return{p:[0,.915+.02*Math.cos(t*4*Math.PI+.4),0],lean:4,twist:5*c,look:[0,2],L:foot(t-.5,1),R:foot(t,-1),la:[44*c,10,88],ra:[-44*c,10,88],ball:null}}},
 gate:{name:"Open & Close the Gate",cyc:4.4,view:"front",caps:[[0,"Knee up to hip height"],[.13,"Open: turn the hip out"],[.27,"Close: bring it back across"],[.5,"Other leg: knee up"],[.63,"Open: turn the hip out"],[.77,"Close: bring it back across"]],hits:[],
  f:halves(t=>({p:[K(t,[[0,0],[.14,.08],[.84,.08],[1,0]]),.9,0],lean:2,tilt:K(t,[[0,0],[.2,2],[.8,2],[1,0]]),look:[0,4],L:toe([.11,G,.07],8),
    R:A(t,[[0,[-.11,.085,-.05,-8,0,0]],[.06,[-.11,.1,-.06,-8,14,0]],[.24,[-.1,.52,.33,-4,14,0]],[.3,[-.1,.52,.33,-4,14,0]],[.5,[-.5,.52,.02,-80,14,-38]],[.58,[-.5,.52,.02,-80,14,-38]],[.76,[-.06,.52,.33,4,14,0]],[.95,[-.11,.1,-.04,-8,6,0]],[1,[-.11,.085,-.05,-8,0,0]]]),la:[0,58,20],ra:[0,58,20],ball:null}))},
 receive:{name:"Receive Across the Body",cyc:2.9,view:"front",caps:[[0,"Look over your shoulder first"],[.2,"Body open, let it run across you"],[.4,"Back foot takes it forward"],[.62,"Head up, ready to play"]],hits:[[.42,"R"]],
  f:t=>{const b=t<.42?K(t,[[0,[2.6,.42]],[.42,[-.1,.3],1]]):K(t,[[.42,[-.1,.3]],[.72,[-.02,1.05],1],[1,[.0,1.5],1]]);
   return{p:[K(t,[[0,0],[.3,.09],[.5,.08],[.7,0],[1,0]]),K(t,[[0,.89],[.3,.87],[.42,.86],[.7,.885],[1,.89]]),K(t,[[0,0],[.42,.03],[.6,.1],[.84,0],[1,0]])],yaw:K(t,[[0,28],[.36,28],[.56,0],[.86,0],[1,28]]),lean:9,twist:K(t,[[0,0],[.1,-14],[.24,6],[.42,-6],[.55,6],[1,0]]),look:[K(t,[[0,30],[.07,-52],[.14,-52],[.25,34],[.42,-22],[.56,0],[.85,0],[1,30]]),K(t,[[0,10],[.14,2],[.3,18],[.42,26],[.7,10],[1,10]])],
    L:F(t,[[0,[.17,G,.1,40,0]],[.46,[.17,G,.1,40,0]],[.54,[.16,G+.02,.1,16,12]],[.6,[.15,G,.1,6,0]],[.86,[.15,G,.1,6,0]],[.92,[.16,.07,.1,20,6]],[1,[.17,G,.1,40,0]]]),
    R:F(t,[[0,[-.16,G,.04,-6,0]],[.22,[-.16,G,.04,-6,4]],[.34,[-.27,.11,.26,-8,0]],[.42,[-.255,.055,.3,-10,0]],[.52,[-.2,.07,.46,-10,0]],[.62,[-.17,.1,.28,-8,6]],[.72,[-.16,G,.04,-6,0]],[1,[-.16,G,.04,-6,0]]]),
    la:[K(t,[[0,0],[.42,-10],[.55,16],[1,0]]),40,40],ra:[K(t,[[0,0],[.42,14],[.55,-14],[1,0]]),42,40],ball:[b[0],R,b[1]],fade:t>.94?(1-t)/.06:t<.05?t/.05:1}}},
});
/* full turn with the ball: sole, spin, other sole, push out */
MADE.spin={name:"360° Turn",cyc:2.3,view:"front",adv:1.4,caps:[[0,"Sole on the ball, drag it back"],[.28,"Spin your body round the ball"],[.5,"Other sole takes it on"],[.72,"Push it forward and go"]],hits:[[.12,"R"],[.5,"L"],[.94,"R"]],
  f:t=>{const b=K(t,[[0,[-.05,.42]],[.12,[-.05,.46]],[.3,[-.02,.34]],[.48,[.03,.52]],[.68,[.05,.92],1],[1,[-.05,1.82],1]]);
   const r=t>=.12&&t<.3?toe([b[0],T,b[1]+K(t,[[.12,.02],[.3,-.02]])],K(t,[[.12,-4],[.3,50]]),K(t,[[.12,8],[.3,0]])):F(t,t<.12?[[0,[-.13,G,-.12,-6,20]],[.06,[-.1,.3,.2,-4,16]],[.12,[-.05,T,.48,-4,8]]]:[[.3,[-.02,T,.32,50,0]],[.37,[.2,.24,.42,110,10]],[.44,[.38,G,.52,158,0]],[.66,[.38,G,.52,215,10]],[.75,[.12,.17,.72,300,16]],[.84,[-.14,G,1.1,352,0]],[.94,[-.13,.05,1.24,354,24]],[1,[-.13,G,1.28,354,20]]]);
   const l=t>=.5&&t<.68?toe([b[0],T,b[1]+K(t,[[.5,.0],[.68,.0]])],K(t,[[.5,206],[.68,290]]),2):F(t,t<.5?[[0,[.13,G,.1,6,0]],[.04,[.13,G+.02,.1,6,14]],[.1,[.24,G,.34,8,0]],[.33,[.26,G,.34,62,12]],[.41,[.2,.24,.42,140,14]],[.5,[.03,T,.55,206,2]]]:[[.68,[.05,T,.92,290,2]],[.76,[.14,.16,1.02,335,8]],[.84,[.15,G,1.06,364,0]],[.9,[.15,G+.02,1.08,364,20]],[.96,[.14,.09,1.35,366,10]],[1,[.13,G,1.5,366,0]]]);
   return{p:[K(t,[[0,0],[.15,.09],[.46,.25],[.66,.24],[.84,.02],[1,0]]),K(t,[[0,.885],[.25,.86],[.5,.87],[.8,.86],[1,.885]]),K(t,[[0,0],[.15,.18],[.46,.46],[.66,.68],[.84,1.08],[1,1.4]])],yaw:K(t,[[0,0],[.16,4],[.48,180],[.68,270],[.84,356],[1,360]]),lean:11,twist:K(t,[[0,0],[.2,18],[.6,14],[.86,0],[1,0]]),look:[K(t,[[0,0],[.3,24],[.6,24],[.85,0],[1,0]]),16],L:l,R:r,la:[K(t,[[0,10],[.5,-14],[1,10]]),44,55],ra:[K(t,[[0,-10],[.5,-14],[1,-10]]),44,55],ball:[b[0],R,b[1]]}}};
/* shielding: side-on, arm out, ball on the far foot */
MADE.shield={name:"Control Under Pressure",cyc:3,view:"front",dummy:[.78,-.1],caps:[[0,"Low and side-on, arm out"],[.3,"Roll the ball away from pressure"],[.62,"Keep it on the far foot"]],hits:[[.06,"R"],[.56,"R"]],
  f:t=>{const b=K(t,[[0,[-.2,.3]],[.1,[-.2,.3]],[.45,[-.46,.24]],[.6,[-.46,.24]],[.95,[-.2,.3]],[1,[-.2,.3]]]),d=K(t,[[0,0],[.1,0],[.45,-.14],[.6,-.14],[.95,0],[1,0]]);
   return{p:[d+.02,.82+.01*Math.cos(t*4*Math.PI),0],yaw:-24,lean:16,side:K(t,[[0,-7],[.45,-10],[1,-7]]),look:[K(t,[[0,30],[.12,30],[.3,-16],[.5,-16],[.66,36],[.86,36],[1,30]]),14],L:F(t,[[0,[.24,G,-.08,-4,0]],[.24,[.24,G,-.08,-4,6]],[.33,[.16,.07,-.08,-6,8]],[.42,[.1,G,-.08,-8,0]],[.72,[.1,G,-.08,-8,4]],[.82,[.18,.07,-.08,-6,6]],[.9,[.24,G,-.08,-4,0]],[1,[.24,G,-.08,-4,0]]]),R:toe([b[0]+.005,T,b[1]],-26,4),la:[K(t,[[0,-4],[.5,8],[1,-4]]),74,24],ra:[-6,48,40],ball:[b[0],R,b[1]]}}};
/* block tackle: ball first, body weight through it */
MADE.tackle={name:"Block Tackle",cyc:2.6,view:"side",dummy:[-.06,1.5],caps:[[0,"Stay low, wait for the heavy touch"],[.28,"Step in beside the ball"],[.42,"Inside of the foot, ankle locked"],[.54,"Body weight through the ball"],[.7,"Win it and take it away"]],hits:[[.47,"R"]],
  f:t=>{const b=K(t,[[0,[-.06,1.2]],[.1,[-.06,1.2]],[.34,[-.06,.86],1],[.47,[-.06,.84]],[.56,[-.08,.88]],[.8,[.34,1.02]],[1,[.42,1.04]]]);
   return{p:[K(t,[[0,0],[.3,.05],[.48,.05],[.62,.04],[1,.1]]),K(t,[[0,.83],[.25,.84],[.48,.79],[.64,.82],[1,.86]]),K(t,[[0,-.05],[.2,.02],[.48,.52],[.6,.62],[.8,.64],[1,.64]])],lean:K(t,[[0,18],[.35,14],[.5,20],[.7,14],[1,10]]),twist:K(t,[[0,0],[.34,-16],[.5,10],[1,0]]),look:[K(t,[[0,0],[.6,0],[.85,24],[1,24]]),22],
    L:A(t,[[0,[.15,.085,-.02,8,0,4]],[.2,[.15,.085,-.02,8,8,4]],[.28,[.16,.17,.32,6,12,4]],[.36,[.17,.085,.6,4,0,4]],[1,[.17,.085,.6,4,0,4]]]),
    R:A(t,[[0,[-.15,.085,-.06,-10,0,6]],[.3,[-.15,.085,-.06,-14,10,8]],[.39,[-.14,.17,.3,-54,10,24]],[.47,[-.05,.105,.675,-82,0,40]],[.56,[-.06,.105,.71,-82,0,40]],[.66,[-.12,.13,.68,-40,4,14]],[.76,[-.13,.085,.6,-10,0,6]],[1,[-.13,.085,.6,-10,0,6]]]),
    la:[K(t,[[0,10],[.36,34],[.5,-20],[1,8]]),K(t,[[0,44],[.5,50],[1,36]]),50],ra:[K(t,[[0,-10],[.36,-30],[.5,24],[1,-8]]),K(t,[[0,44],[.5,46],[1,36]]),50],ball:[b[0],R,b[1]],fade:t>.95?(1-t)/.05:t<.04?t/.04:1}}};
MADE.rapid={...MADE.inside,name:"Rapid Cone Touches",cyc:.78,view:"front",gate:.135,caps:[[0,"Fast and light, never touch a cone"]]};
MADE.taprot={...MADE.toetaps,name:"Toe Tap Rotations",cyc:4.6,view:"front",about:.25,caps:[[0,"Tap, tap and step round the ball"]],hits:[0,1,2,3].flatMap(i=>[[i/4,"R"],[i/4+.125,"L"]]),f:t=>({...MADE.toetaps.f((t*4)%1),rot:360*t})};
/* turn any skill into frames: bones, ball position and true rolling */
export function bake(sk,fps=60){
 if(sk.frames)return sk;const n=Math.round(sk.cyc*fps),out=[];
 for(let i=0;i<=n;i++){const s=sk.f(i/n===1&&!sk.adv&&!sk.next?0:Math.min(i/n,.99999));const r=(sk.solver||solve)(s),o={pel:r.pel,q:r.q,ball:s.ball?new THREE.Vector3(...s.ball):null,fade:s.fade??1};if(s.rot)place(o,s.rot,[0,sk.about],[0,sk.about]);out.push(o)}
 if(sk.next)return laps(sk,fps,n,out);
 return roll({...sk,fps,n,frames:out})}
/* turn a whole frame by deg round point c, then put c at point to */
function place(o,deg,c,to){const a=deg*rad,Q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),a),m=v=>{v.x-=c[0];v.z-=c[1];v.applyQuaternion(Q);v.x+=to[0];v.z+=to[1]};m(o.pel);if(o.ball)m(o.ball);o.q=o.q.map(q=>Q.clone().multiply(q));return o}
/* a turn repeated until the player is back where he started */
function laps(sk,fps,n,one){const{deg,to,reps}=sk.next,all=[];let p=new THREE.Vector3();for(let r=0;r<reps;r++){for(let i=r?1:0;i<=n;i++){const f=one[i];all.push(place({pel:f.pel.clone(),q:f.q.map(q=>q.clone()),ball:f.ball&&f.ball.clone(),fade:1},deg*r,[0,0],[p.x,p.z]))}p.add(new THREE.Vector3(to[0],0,to[1]).applyAxisAngle(new THREE.Vector3(0,1,0),deg*r*rad))}
 const e=(l,k)=>Array.from({length:reps},(_,r)=>l.map(x=>[(x[0]+r)/reps,x[1]])).flat();return roll({...sk,cyc:sk.cyc*reps,caps:e(sk.caps),hits:e(sk.hits),fps,n:n*reps,frames:all})}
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
export { K, F, A, G, T, R, toe, roll, place, laps };
Object.assign(MADE, FLOOR);
