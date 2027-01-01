/* ===== RIG PLAYER START (source: tools/rehab_rig_play.js — injected by tools/inject_rig.py) ===== */
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
function prepTpl(k,tp){const add={mat:Math.abs(tp.b.t)>=60&&!tp.pr.some(q=>q.k==="table"||q.k==="bed")&&tp.b.h[1]>120?1:0};if(FRONTV.has(k))add.fc=0;else if(DOWNV.has(k))add.fc=-1;if(BARE.has(k))add.bare=1;
 if(Object.keys(add).length){const b=P(tp.b,add),f=tp.fn;tp.b=b;if(tp.fr)tp.fr=tp.fr.map(([o,ms])=>[P(o,add),ms]);tp.add=add}
 tp.key=k;
 /* on your back: head rests on the floor, elbows relax upwards */
 const sup=tp.b.t<=-60&&add.fc==null&&tp.b.h[1]>140;
 if(sup&&tp.fr)tp.fr.forEach(f=>{const q=f[0];if(q.n==null&&q.t<-92)q.n=-90-q.t;if(q.es1==null&&q.w1[1]>160)q.es1=-1;if(q.es2==null&&q.w2[1]>160)q.es2=-1});
 /* lowering / coming back is done slower than lifting: show it that way */
 if(tp.fr&&tp.fr.length>1&&tp.fr.every(f=>f[1]>600)){const l=tp.fr[tp.fr.length-1];l[1]=Math.round(l[1]*1.45)}}
Object.entries(TPL).forEach(([k,tp])=>prepTpl(k,tp));
function lerp(a,b,e){const o={};for(const k in a){const va=a[k],vb=b[k];if(typeof va==="number"&&typeof vb==="number")o[k]=va+(vb-va)*e;else if(Array.isArray(va)&&Array.isArray(vb)&&typeof va[0]==="number")o[k]=[va[0]+(vb[0]-va[0])*e,va[1]+(vb[1]-va[1])*e];else if(typeof va==="number"&&vb===undefined)o[k]=va*(1-e);else o[k]=e<.5?va:(vb===undefined?va:vb)}
 for(const k in b)if(!(k in o))o[k]=typeof b[k]==="number"?b[k]*e:b[k];return o}
function segAt(tp,ms){const fr=tp.fr,tot=fr.reduce((a,f)=>a+f[1],0);let t=ms%tot,i=0;while(t>fr[i][1]){t-=fr[i][1];i++}return{i,j:(i+1)%fr.length,u:t/fr[i][1]}}
function poseAt(tp,ms){
 if(tp.fn){const ph=(ms%tp.per)/tp.per;return P(tp.b,tp.fn(ph))}
 const {i,j,u}=segAt(tp,ms),e=(1-Math.cos(Math.PI*u))/2,A=tp.fr[i][0],B=tp.fr[j][0],p=lerp(A,B,e);
 const w={};(A.hl||[]).forEach(k=>w[k]=1-e);(B.hl||[]).forEach(k=>w[k]=(w[k]||0)+e);p.hw=w;return p}
function staticPose(tp){return tp.fn?P(tp.b,tp.fn(.25)):tp.fr[Math.min(1,tp.fr.length-1)][0]}
const isFlat=tp=>tp&&Math.abs(tp.b.t)>=60&&!tp.pr.some(q=>q.k==="bed"||q.k==="bench")&&!FOCUS[tp.key];
function viewOf(tp){if(tp.vb)return tp.vb;const f=FOCUS[tp.key];if(f){const J=solve(staticPose(tp)),c=J[f[0]],w=f[1],h=w*190/240;return tp.vb=`${F1(c[0]+f[2]-w/2)} ${F1(c[1]+f[3]-h/2)} ${w} ${F1(h)}`}
 return tp.vb=isFlat(tp)?"0 56 240 134":"0 0 240 190"}
const svgWrap=(inner,tp)=>`<svg viewBox="${viewOf(tp)}" class="rig" aria-hidden="true" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
/* dotted trail + arrow: shows which body part travels, and where to */
function trail(tp){if(tp.tr!=null)return tp.tr;tp.tr="";if(!tp.fr||tp.fr.length<2)return"";
 const pts=Array.from({length:17},(_,i)=>solve(lerp(tp.fr[0][0],tp.fr[1][0],i/16)));let best=null,bd=0;
 for(const k of ["w1","a1","a2","w2","hd","h","k1","tp1","hp1"]){if(!pts[0][k])continue;let d=0;for(let i=1;i<17;i++)d+=V.len(V.sub(pts[i][k],pts[i-1][k]));d*=(k==="hd"||k==="h")?.9:1;if(d>bd){bd=d;best=k}}
 const z=FOCUS[tp.key]?FOCUS[tp.key][1]/240:1;if(!best||bd<15*z)return"";
 const q=pts.map(J=>J[best]),e=q[16],d=V.unit(V.sub(e,q[13])),n=[-d[1],d[0]],s=5.5*z;
 return tp.tr=`<path d="M${q.map(xy).join("L")}" fill="none" stroke="${RC.hot}" stroke-width="${F1(2.1*z)}" stroke-dasharray="${F1(.1)} ${F1(5*z)}" stroke-linecap="round" opacity=".75"/><path d="M${xy(V.add(e,d,s))}L${xy(V.add(e,n,s*.62))}L${xy(V.add(e,n,-s*.62))}Z" fill="${RC.hot}" opacity=".8"/>`}
function ghost(tp){if(tp.gh!=null)return tp.gh;tp.gh="";if(!tp.fr||tp.fr.length<2||FOCUS[tp.key])return"";return tp.gh=`<g opacity=".16">${figSVG(P(tp.fr[0][0],{hl:[]}),[],{ghost:1})}</g>`}
function capAt(tp,ms){if(!tp.fr)return"Keep a steady rhythm";const {i,j}=segAt(tp,ms),n=tp.fr.length;
 if(tp.caps==null)tp.caps=tp.fr.map((f,a)=>{const A=solve(f[0]),b=(a+1)%n,B=solve(tp.fr[b][0]);const d=Math.max(...["w1","w2","a1","a2","k1","hd","h","tp1","hp1"].map(k=>A[k]&&B[k]?V.len(V.sub(A[k],B[k])):0))+Math.abs((f[0].tc||0)-(tp.fr[b][0].tc||0))/9+Math.abs((f[0].bt||0)-(tp.fr[b][0].bt||0))/9+Math.abs((f[0].ar||0)-(tp.fr[b][0].ar||0))*2;
  return d<1.9?"Hold":b===0?(f[1]>600?"Slowly back":"Back"):a===0?"Move":"Keep going"});
 if(tp.caps.every(c=>c==="Hold"))return"Hold and breathe";return tp.caps[i]}
const LIVE=new Set();
const rigOpts=(a,ms,w)=>({sides:a.sides,hw:w,zoom:!!FOCUS[a.tp.key],key:a.tp.key,pulse:.78+.22*Math.sin(ms/260),under:ghost(a.tp)+trail(a.tp)});
function drawLive(a){const p=poseAt(a.tp,a.ms);a.box.innerHTML=svgWrap(figSVG(p,a.tp.pr,rigOpts(a,a.ms,p.hw)),a.tp);const c=capAt(a.tp,a.ms);if(a.cap.textContent!==c)a.cap.textContent=c}
function mountAnims(){
 document.querySelectorAll("[data-anim]").forEach(el=>{const tp=TPL[el.dataset.anim];if(!tp)return;if(isFlat(tp)&&!el.classList.contains("mini"))el.classList.add("flat");
  const sides=hotSides(el.dataset.tgt||"");
  if(el.dataset.live){el.classList.add("rlive");el.innerHTML=`<div class="rbox"></div><div class="rbar"><span class="rcap"></span><span class="rbtns"><button type="button" class="rb" data-rc="slow" aria-pressed="false" aria-label="Slow motion">½×</button><button type="button" class="rb" data-rc="pause" aria-label="Pause or play the demo">${reduceMotion?"▶":"❚❚"}</button></span></div>`;
   const a={el,tp,sides,ms:0,rate:1,on:!reduceMotion,box:el.querySelector(".rbox"),cap:el.querySelector(".rcap")};LIVE.add(a);
   el.querySelectorAll(".rb").forEach(b=>b.addEventListener("click",ev=>{ev.stopPropagation();ev.preventDefault();if(b.dataset.rc==="slow"){a.rate=a.rate===1?.5:1;b.setAttribute("aria-pressed",String(a.rate!==1))}else{a.on=!a.on;b.textContent=a.on?"❚❚":"▶"}}));
   if(reduceMotion&&tp.fr)a.ms=tp.fr[0][1]*.98;drawLive(a);return}
  const sp=staticPose(tp);el.innerHTML=svgWrap(figSVG(sp,tp.pr,{sides,zoom:!!FOCUS[tp.key],key:tp.key,under:el.classList.contains("mini")?"":trail(tp)}),tp)})}
let lastF=0;
function loop(now){const dt=Math.min(80,now-lastF);if(dt>=15){lastF=now;LIVE.forEach(a=>{if(!a.el.isConnected){LIVE.delete(a);return}if(!a.on)return;a.ms+=dt*a.rate;drawLive(a)})}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
const demo=(id,live,cls)=>`<div class="${cls||"demo"}" data-anim="${EX[id][7]}" data-tgt="${String(EX[id][2]).replace(/"/g,"")}" ${live?'data-live="1"':""} role="img" aria-label="Animated demo of ${EX[id][0]}"></div>`;
/* ===== RIG PLAYER END ===== */
