/* ===== RIG v2 START (source: tools/rehab_rig.js — injected by tools/inject_rig.py) ===== */
/* Body-shaped coach drawn on the same joints as the old stick figure. Original IKJON artwork.
   Colours are CSS variables with fallbacks, so the figure also works outside the app. */
const RC={skin:"var(--rg-skin,#E3B08C)",skinF:"var(--rg-skinf,#C6926F)",shirt:"var(--rg-shirt,#0097B2)",shirtF:"var(--rg-shirtf,#007E96)",short:"var(--rg-short,#1F4A72)",shortF:"var(--rg-shortf,#173A5A)",
 hair:"var(--rg-hair,#33261F)",shoe:"var(--rg-shoe,#2B3C4D)",shoeF:"var(--rg-shoef,#415466)",sole:"var(--rg-sole,#FFFFFF)",line:"var(--rg-line,#6C8193)",hot:"var(--orange,#D9711F)"};
/* which way the body faces: 0 = towards you, -1 = face down */
const FRONTV=new Set(["jumping_jack","side_lunge","lateral_bound","star_reach","monster_walk","iso_abd","stick_er","er_band","ir_band","pallof_press","hip_abd","clamshell","side_plank","copenhagen","open_book","quad_stretch","side_er","side_add","pull_apart"]);
const DOWNV=new Set(["bird_dog","cat_camel","plank","superman","pushup","mountain_climber","prone_hang","prone_y","press_up","glute_kickback"]);
const BARE=new Set(["foot_flex","toe_yoga","short_foot","towel_scrunch","ball_roll","plantar_stretch","rathleff","ankle_abc","ankle_pumps","band_4way"]);
/* close-ups for small joints: which joint to centre on, how wide the view is */
const FOCUS={foot_flex:["a1",64,5,-13],toe_yoga:["a1",58,6,-11],short_foot:["a1",58,6,-11],towel_scrunch:["a1",72,8,-15],ball_roll:["a1",84,6,-14],plantar_stretch:["a1",100,-12,2],rathleff:["a1",78,6,-16],ankle_abc:["a1",84,-16,-4],ankle_pumps:["a1",92,-20,-6],band_4way:["a1",150,-34,-22],
 wrist_iso:["w1",104,-8,-4],ecc_wrist:["w1",104,-8,2],pron_sup:["w1",104,-8,0],grip:["w1",104,-8,0],chin_tuck:["hd",112,0,16],neck_iso:["hd",118,0,20],neck_mob:["hd",118,0,18],tib_raise:["a1",150,-20,-44],heel_drop:["a1",150,0,-36]};
/* the other leg would only hide the working foot */
const SOLO=new Set(["foot_flex","toe_yoga","short_foot","towel_scrunch","ball_roll"]);
const V={add:(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k],sub:(a,b)=>[a[0]-b[0],a[1]-b[1]],len:a=>Math.hypot(a[0],a[1]),
 unit:a=>{const l=Math.hypot(a[0],a[1])||1;return[a[0]/l,a[1]/l]},mix:(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],rot:(d,s)=>s>0?[d[1],-d[0]]:[-d[1],d[0]]};
const xy=p=>F1(p[0])+" "+F1(p[1]);
function capD(a,b,ra,rb){const d=V.unit(V.sub(b,a)),n=[-d[1],d[0]];
 return `M${xy(V.add(a,n,ra))}L${xy(V.add(b,n,rb))}A${rb} ${rb} 0 0 0 ${xy(V.add(b,n,-rb))}L${xy(V.add(a,n,-ra))}A${ra} ${ra} 0 0 0 ${xy(V.add(a,n,ra))}Z`}
const cap=(a,b,ra,rb,fill)=>`<path d="${capD(a,b,ra,rb)}" fill="${fill}"/>`;
/* parts: [path, colour] — one outline round all of them, then the colours on top */
const limb=ps=>`<path d="${ps.map(q=>q[0]).join("")}" fill="none" stroke="${RC.line}" stroke-width="1.5" stroke-linejoin="round"/>`+ps.map(q=>`<path d="${q[0]}" fill="${q[1]}"/>`).join("");
/* muscle belly lying on the front (+1), back (-1) or middle (0) of a limb */
function belly(a,b,r,side,f,w,o){const d=V.unit(V.sub(b,a)),L=V.len(V.sub(b,a)),c=V.add(V.mix(a,b,o&&o.c||.46),f,side*r*.42),an=Math.atan2(d[1],d[0])/RAD;
 return `<ellipse cx="${F1(c[0])}" cy="${F1(c[1])}" rx="${F1(L*(o&&o.l||.34))}" ry="${F1(r*(side?.58:.72))}" transform="rotate(${F1(an)} ${xy(c)})" fill="${RC.hot}" opacity="${F1(w*10)/10}"/>`}
function smooth(ps){let s="M"+xy(ps[0]);const n=ps.length;for(let i=0;i<n;i++){const p0=ps[(i-1+n)%n],p1=ps[i],p2=ps[(i+1)%n],p3=ps[(i+2)%n];
 s+=`C${xy([p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6])} ${xy([p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6])} ${xy(p2)}`}return s+"Z"}
function footSVG(a,k,tp,far,bare,p,hot){const d=V.unit(V.sub(tp,a)),up=V.sub(k,a);let y=[-d[1],d[0]];if(y[0]*up[0]+y[1]*up[1]>0)y=[-y[0],-y[1]];
 const m=`matrix(${F1(d[0]*100)/100} ${F1(d[1]*100)/100} ${F1(y[0]*100)/100} ${F1(y[1]*100)/100} ${xy(a)})`,st=` stroke="${RC.line}" stroke-width=".7" stroke-linejoin="round"`;
 if(!bare)return `<g transform="${m}"><path d="M-4.6 -2.6C-5.4 -.6 -5 1.3 -4 1.3H12.4C14.4 1.3 14.2 -1.6 11.6 -2.4L6.2 -4.4L3.6 -7H-3.4Z" fill="${far?RC.shoeF:RC.shoe}"${st}/><path d="M-4.7 .9H13.2" stroke="${RC.sole}" stroke-width="1.3" stroke-linecap="round" opacity="${far?.6:.95}"/></g>`;
 const ar=p.ar||0,c=far?RC.skinF:RC.skin,tc=far?0:(p.tc||0),bt=far?0:(p.bt==null?tc:p.bt);
 const toe=(x,yy,l,r,g,z)=>`<g transform="rotate(${F1(g)} ${x} ${yy})"><rect x="${x-1.2}" y="${yy-r}" width="${l}" height="${2*r}" rx="${r}" fill="${c}"${st}/>${z?`<rect x="${x+l-3}" y="${yy-r+.25}" width="1.5" height="${r*.9}" rx=".5" fill="#fff" opacity=".65"/>`:""}</g>`;
 return `<g transform="${m}">${toe(8.9,-.1,4.6,1.05,tc,0)}${toe(8.7,-.3,5.2,1.1,tc*.95,0)}<path d="M-4.6 -2.4C-5.4 -.2 -4.8 1.3 -3.2 1.3C.2 1.3 1 ${F1(.9-ar)} 3.6 ${F1(.8-ar)}C5.6 ${F1(.8-ar)} 6.2 1.3 8.4 1.3C9.8 1.3 10 -1 9 -1.8C6.6 ${F1(-3.4-ar*.5)} 4.6 -4.6 3.5 -7.2H-3.3Z" fill="${c}"${st}/>${hot?`<path d="M-2.2 .5C.6 .5 1.4 ${F1(.1-ar)} 3.6 ${F1(0-ar)}C5.6 ${F1(0-ar)} 6.4 .5 8 .5" fill="none" stroke="${RC.hot}" stroke-width="1.7" stroke-linecap="round" opacity="${F1(hot*10)/10}"/>`:""}${toe(8.7,-.35,5.8,1.55,bt,1)}</g>`}
function handP(w,e,c,h){const d=V.unit(h?V.sub(h,w):V.sub(w,e)),n=[-d[1],d[0]];
 return[[capD(w,V.add(w,d,h?4.5:3),2.5,2.6),c],[capD(V.add(w,d,h?4:2.5),V.add(w,d,h?9:6.5),2.1,1.3),c],[capD(V.add(w,d,1.5),V.add(V.add(w,d,h?5.5:4),n,-2.6),1.1,.9),c]]}
function headSVG(J,p,fc){const a=p.t+(p.n||0);
 const g=fc===0?`<ellipse cx="0" cy="-.6" rx="7.2" ry="8.8" fill="${RC.skin}" stroke="${RC.line}" stroke-width=".8"/><circle cx="-7.1" cy=".4" r="1.5" fill="${RC.skin}"/><circle cx="7.1" cy=".4" r="1.5" fill="${RC.skin}"/><path d="M-7.6 -1C-9 -10.6 -3 -12 0 -11.8C4 -12 9 -10 7.6 -1C6.6 -5 4.6 -6.6 0 -6.4C-4 -6.6 -6.6 -5 -7.6 -1Z" fill="${RC.hair}"/><circle cx="-2.7" cy="-.4" r=".85" fill="#22313F"/><circle cx="2.7" cy="-.4" r=".85" fill="#22313F"/><path d="M-2 4.2Q0 5.4 2 4.2" fill="none" stroke="#9A5B43" stroke-width=".9" stroke-linecap="round"/>`
 :`<path d="M-6.4 -1C-7.4 -9 5.6 -11.6 7 -3.6L8.5 .3Q8.7 1.2 7.2 1.3C7.5 4.6 6.6 7.8 3.4 8.2C-.4 8.6 -4.8 6 -6.4 -1Z" fill="${RC.skin}" stroke="${RC.line}" stroke-width=".8"/><path d="M-6.6 3.4C-9.6 -3 -7.4 -11.4 .4 -11.6C5.6 -11.6 8.2 -8 7.2 -4.4C5 -6.6 2.2 -6.2 .4 -5.2C.2 -3 -.8 -1.6 -1.6 -.8C-1.8 1.6 -2.6 3.8 -4 5Z" fill="${RC.hair}"/><circle cx="-.9" cy=".6" r="1.6" fill="${RC.skin}" stroke="${RC.line}" stroke-width=".5"/><circle cx="4.6" cy="-.9" r=".9" fill="#22313F"/><path d="M4.6 4.4Q6 4.7 6.8 4" fill="none" stroke="#9A5B43" stroke-width=".9" stroke-linecap="round"/>`;
 return `<g transform="translate(${xy(J.hd)}) rotate(${F1(a)})${fc<0?" scale(-1 1)":""}">${g}</g>`}
/* what the exercise trains decides where the glow sits on the limb */
function hotSides(txt){const t=(txt||"").toLowerCase();return{
 th:/hamstring|back of thigh|glute/.test(t)&&!/quad/.test(t)?-1:/quad|front of thigh|hip flexor|knee control/.test(t)?1:0,
 neck:/neck/.test(t),
 sh:/shin|tibialis|dorsi/.test(t)&&!/calf|calves/.test(t)?1:-1,
 tor:/back|extens|trapez|shoulder blade/.test(t)&&!/core|abs/.test(t)?-1:1,hip:/flexor|mobility/.test(t)?0:-1}}
function figSVG(p,pr,o){o=o||{};const fc=p.fc==null?1:p.fc,J=solve(p),W=o.hw||Object.fromEntries((p.hl||[]).map(k=>[k,1])),pl=o.pulse==null?1:o.pulse,hot=k=>W[k]?W[k]*.82*pl:0,S=o.sides||hotSides("");
 const flat=p.mat!=null?!!p.mat:Math.abs(p.t)>=60,frontal=fc===0&&Math.abs(p.t)<60,bare=!!p.bare;
 const legs=i=>{const h=J["h"+i]||J.h,k=J["k"+i],a=J["a"+i],tp=J["tp"+i],far=i===2&&fc!==0,sd=V.unit(V.sub(a,k)),td=V.unit(V.sub(tp,a));
  const hand=(sd[0]*td[1]-sd[1]*td[0])<0?1:-1,fs=V.rot(sd,hand),ft=V.rot(V.unit(V.sub(k,h)),hand);
  const kSide=frontal?0:1;
  const sk=far?RC.skinF:RC.skin,calfC=V.add(V.mix(k,a,.33),fs,-1.5*kSide),cu=V.add(calfC,sd,-7),cv=V.add(calfC,sd,7);
  const an=V.add(a,sd,frontal&&!bare?-1:-4.2),ps=[[capD(k,an,4.6,3),sk]];if(kSide)ps.push([capD(cu,cv,4.2,3.3),sk]);ps.push([capD(h,k,6.5,4.7),sk],[capD(h,V.mix(h,k,.56),7.3,6.4),far?RC.shortF:RC.short]);
  let s=limb(ps)+(frontal&&!bare?"":footSVG(a,k,tp,far,bare,p,i===1?hot("ft1"):0));
  const q=hot("th"+i),c=hot("sh"+i);if(q)s+=belly(h,k,6,frontal?0:S.th,ft,q,{c:.55,l:.34});if(c)s+=belly(k,a,4.6,frontal?0:S.sh,fs,c,{c:S.sh>0?.42:.34,l:.3});
  if(frontal&&!bare){const dx=i===1?1:-1,lift=tp[1]-a[1];s+=`<path d="M${F1(a[0]-3.4)} ${F1(a[1]-5.5)}H${F1(a[0]+3.4)}L${F1(a[0]+4.6+dx)} ${F1(a[1]+1.3)}H${F1(a[0]-4.6+dx)}Z" fill="${RC.shoe}" stroke="${RC.line}" stroke-width=".7" stroke-linejoin="round"/><path d="M${F1(a[0]-4.2+dx)} ${F1(a[1]+.9)}H${F1(a[0]+4.2+dx)}" stroke="${RC.sole}" stroke-width="1.3" stroke-linecap="round"/>`}
  return s};
 const arm=i=>{const sh=J["sh"+i]||J.sh,e=J["e"+i],w=J["w"+i],far=i===2&&fc!==0,sk=far?RC.skinF:RC.skin;
  let s=limb([...handP(w,e,sk,i===1?J.hp1:null),[capD(e,w,3.5,2.3),sk],[capD(sh,e,4.3,3.4),sk],[capD(sh,V.mix(sh,e,.6),5.1,4.5),far?RC.shirtF:RC.shirt]]);
  const u=hot("ua"+i),f=hot("fa"+i)||(i===1?hot("hd1"):0);if(u)s+=belly(sh,e,4.4,0,[0,0],u,{l:.4,c:.42});if(f)s+=belly(e,w,3.4,0,[0,0],f,{l:.36,c:.4});return s};
 /* torso: outline swept along the spine */
 const nk=J.nk,h=J.h,m=J.mid,px=[-J.dir[1],J.dir[0]],ct=p.c?[m[0]+px[0]*p.c*2,m[1]+px[1]*p.c*2]:m,fsgn=fc===0?1:fc;
 const B=u=>[(1-u)*(1-u)*h[0]+2*u*(1-u)*ct[0]+u*u*nk[0],(1-u)*(1-u)*h[1]+2*u*(1-u)*ct[1]+u*u*nk[1]];
 const nrm=u=>{const a=B(Math.max(0,u-.02)),b=B(Math.min(1,u+.02)),d=V.unit(V.sub(b,a));return[-d[1]*fsgn,d[0]*fsgn]};
 const prof=fc===0?[[-.04,8,8],[.18,7.6,7.6],[.42,7.2,7.2],[.7,9,9],[.9,10.4,10.4],[1,4,4]]:[[-.04,6.4,7.2],[.16,6.6,6.6],[.42,6.4,5.4],[.7,8,6.6],[.9,6,6.4],[1,3,3.4]];
 const fr=prof.map(([u,f])=>V.add(u<0?V.add(B(0),J.dir,u*48):B(u),nrm(Math.max(0,u)),f)),bk=prof.map(([u,,b])=>V.add(u<0?V.add(B(0),J.dir,u*48):B(u),nrm(Math.max(0,u)),-b)).reverse();
 let tor=cap(nk,J.hd,3.4,3.2,RC.skin)+cap(h,V.add(h,J.dir,7),fc===0?8.6:7.5,fc===0?7.8:6.8,RC.short)+`<path d="${smooth(fr.concat(bk))}" fill="${RC.shirt}" stroke="${RC.line}" stroke-width=".8"/>`;
 if(hot("tor")&&S.neck)tor+=`<path d="${capD(V.add(nk,J.dir,-3),V.mix(nk,J.hd,.35),3.2,3)}" fill="${RC.hot}" opacity="${F1(hot("tor")*10)/10}"/>`;
 else if(hot("tor")){const sd=fc===0?0:S.tor,a=B(.16),b=B(.86),n=nrm(.5);tor+=belly(a,b,fc===0?6:5.6,sd,n,hot("tor"),{c:sd<0?.5:.36,l:sd<0?.46:.36})}
 if(hot("hip")){const c=frontal?V.add(V.add(J.h1,V.unit(V.sub(J.h1,J.h2)),4.5),J.dir,2):V.add(h,nrm(0),fc===0?0:4*S.hip);tor+=`<circle cx="${F1(c[0])}" cy="${F1(c[1])}" r="6" fill="${RC.hot}" opacity="${F1(hot("hip")*10)/10}"/>`}
 const g0=o.zoom?"":`<ellipse cx="${F1(flat?120:(J.a1[0]+J.a2[0])/2+3)}" cy="${G+2.6}" rx="${flat?96:Math.min(70,18+Math.abs(J.a1[0]-J.a2[0])/2)}" ry="2.6" fill="var(--rg-shadow,rgba(16,42,64,.14))"/>`;
 const floor=o.ghost?"":`<line class="gnd" x1="-40" y1="${G+2}" x2="280" y2="${G+2}" stroke="var(--line,#d5e2e8)" stroke-width="2"/>`+(flat&&!o.noMat?`<rect x="6" y="${G+1}" width="228" height="4.6" rx="2.3" fill="var(--rg-mat,#8CC7D3)"/>`:g0);
 const fp=o.ghost?"":propSVG(pr,J,true);
 return floor+(o.ghost?"":propSVG(pr,J,false))+(o.under||"")+arm(2)+(SOLO.has(o.key)?"":legs(2))+(frontal?legs(1)+tor+headSVG(J,p,fc):tor+headSVG(J,p,fc)+legs(1))+arm(1)+fp}
/* ===== RIG v2 END ===== */
