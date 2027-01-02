/* IKJON 3D coach: an original football player built from simple solid shapes, moved by 19 bones.
   Units are metres. The player faces +z, his left side is +x. */
import * as THREE from "three";
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------- skeleton (rest pose: arms out to the sides) ---------- */
export const J = {
  pelvis:[0,.95,0], spine:[0,1.06,-.005], chest:[0,1.22,-.01], neck:[0,1.475,-.015], head:[0,1.56,0], top:[0,1.78,0],
  Lsho:[.175,1.425,-.01], Lelb:[.455,1.425,-.01], Lwri:[.705,1.425,-.01], Lfin:[.87,1.425,-.01],
  Lhip:[.092,.915,0], Lkne:[.092,.495,.012], Lank:[.092,.085,-.012], Ltoe:[.096,.026,.115], Ltip:[.097,.026,.185]
};
for (const k of ["sho","elb","wri","fin","hip","kne","ank","toe","tip"]) { const a = J["L"+k]; J["R"+k] = [-a[0], a[1], a[2]]; }
/* bone: [name, start joint, end joint, parent] */
export const BONES = [["pelvis","pelvis","spine",null],["spine","spine","chest","pelvis"],["chest","chest","neck","spine"],["neck","neck","head","chest"],["head","head","top","neck"]];
for (const s of ["L","R"]) BONES.push([s+"uarm",s+"sho",s+"elb","chest"],[s+"farm",s+"elb",s+"wri",s+"uarm"],[s+"hand",s+"wri",s+"fin",s+"farm"],[s+"thigh",s+"hip",s+"kne","pelvis"],[s+"shin",s+"kne",s+"ank",s+"thigh"],[s+"foot",s+"ank",s+"toe",s+"shin"],[s+"toe",s+"toe",s+"tip",s+"foot"]);
export const BI = Object.fromEntries(BONES.map((b, i) => [b[0], i]));
const P0 = Object.fromEntries(Object.entries(J).map(([k, a]) => [k, V(...a)]));
export const LEN = { thigh: P0.Lhip.distanceTo(P0.Lkne), shin: P0.Lkne.distanceTo(P0.Lank) };

/* joints from a pelvis position and one world rotation per bone */
export function fk(pel, q) {
  const o = [], t = V();
  BONES.forEach((b, i) => {
    if (b[3] === null) { o[i] = pel.clone(); return; }
    const pi = BI[b[3]], ps = P0[BONES[pi][1]];
    o[i] = t.copy(P0[b[1]]).sub(ps).applyQuaternion(q[pi]).add(o[pi]).clone();
  });
  return o;
}

/* ---------- body shapes: signed distances, turned into smooth meshes ---------- */
const len = Math.hypot;
function cone(p, a, b, r1, r2) { const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=p[0]-a[0],py=p[1]-a[1],pz=p[2]-a[2]; const h=Math.max(0,Math.min(1,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz))); return len(px-bx*h,py-by*h,pz-bz*h)-(r1+(r2-r1)*h); }
function ell(p, c, r) { const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k=len(x,y,z); return (k-1)*Math.min(r[0],r[1],r[2])*(.5+.5*k/Math.max(k,1e-3)); }
function smin(a, b, k) { const h=Math.max(k-Math.abs(a-b),0)/k; return Math.min(a,b)-h*h*k*.25; }
const box = (p, c, h, r) => { const x=Math.abs(p[0]-c[0])-h[0]+r,y=Math.abs(p[1]-c[1])-h[1]+r,z=Math.abs(p[2]-c[2])-h[2]+r; return len(Math.max(x,0),Math.max(y,0),Math.max(z,0))+Math.min(Math.max(x,y,z),0)-r; };

/* surface nets: a smooth mesh from a distance function inside a box */
function mesh(f, lo, hi, s) {
  const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/s)+1),[nx,ny,nz]=n,v=new Float32Array(nx*ny*nz),id=(i,j,k)=>i+nx*(j+ny*k);
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)v[id(i,j,k)]=f([lo[0]+i*s,lo[1]+j*s,lo[2]+k*s]);
  const pos=[],ix=[],cell=new Int32Array(nx*ny*nz).fill(-1);
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    let x=0,y=0,z=0,c=0;const g=(a,b,d)=>v[id(i+a,j+b,k+d)];
    for(const [a,b] of EDGES){const va=g(...a),vb=g(...b);if((va<0)!==(vb<0)){const t=va/(va-vb);x+=a[0]+(b[0]-a[0])*t;y+=a[1]+(b[1]-a[1])*t;z+=a[2]+(b[2]-a[2])*t;c++}}
    if(c){cell[id(i,j,k)]=pos.length/3;pos.push(lo[0]+(i+x/c)*s,lo[1]+(j+y/c)*s,lo[2]+(k+z/c)*s)}
  }
  const quad=(a,b,c,d,fl)=>fl?ix.push(a,c,b,a,d,c):ix.push(a,b,c,a,c,d);
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=v[id(i,j,k)]<0;
    if(a!==(v[id(i+1,j,k)]<0))quad(cell[id(i,j-1,k-1)],cell[id(i,j,k-1)],cell[id(i,j,k)],cell[id(i,j-1,k)],!a);
    if(a!==(v[id(i,j+1,k)]<0))quad(cell[id(i-1,j,k-1)],cell[id(i-1,j,k)],cell[id(i,j,k)],cell[id(i,j,k-1)],!a);
    if(a!==(v[id(i,j,k+1)]<0))quad(cell[id(i-1,j-1,k)],cell[id(i,j-1,k)],cell[id(i,j,k)],cell[id(i-1,j,k)],!a)}
  const nor=[],e=s*.4;
  for(let q=0;q<pos.length;q+=3){const p=[pos[q],pos[q+1],pos[q+2]],d=i=>{const a=[...p],b=[...p];a[i]+=e;b[i]-=e;return f(a)-f(b)},x=d(0),y=d(1),z=d(2),l=len(x,y,z)||1;nor.push(x/l,y/l,z/l)}
  return {pos,nor,ix};
}
const EDGES=[];for(let a=0;a<8;a++)for(const b of [1,2,4])if(!(a&b)){const c=n=>[n&1,(n>>1)&1,(n>>2)&1];EDGES.push([c(a),c(a|b)])}

function segDist(p, a, b) { return cone(p, a, b, 0, 0); }
function skinned(m, bones, color, power = 5) {
  const g=new THREE.BufferGeometry(),n=m.pos.length/3,si=new Uint16Array(n*4),sw=new Float32Array(n*4),col=new Float32Array(n*3),c=new THREE.Color();
  for(let i=0;i<n;i++){const p=[m.pos[i*3],m.pos[i*3+1],m.pos[i*3+2]];
    const w=bones.map(b=>{const B=BONES[BI[b]];let d=segDist(p,J[B[1]],J[B[2]])+.012;if(/^[LR](thigh|shin|foot|toe)/.test(b)&&(b[0]==="L"?p[0]:-p[0])<0)d+=.05;return[BI[b],1/Math.pow(d,power)]}).sort((a,b)=>b[1]-a[1]).slice(0,4);
    const S=w.reduce((a,b)=>a+b[1],0);w.forEach((x,k)=>{si[i*4+k]=x[0];sw[i*4+k]=x[1]/S});
    c.set(typeof color==="function"?color(p,[m.nor[i*3],m.nor[i*3+1],m.nor[i*3+2]]):color);col.set([c.r,c.g,c.b],i*3)}
  g.setAttribute("position",new THREE.Float32BufferAttribute(m.pos,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(m.nor,3));
  g.setAttribute("color",new THREE.BufferAttribute(col,3));g.setAttribute("skinIndex",new THREE.BufferAttribute(si,4));g.setAttribute("skinWeight",new THREE.BufferAttribute(sw,4));g.setIndex(m.ix);return g;
}

/* ---------- the player ---------- */
export const KITS = {
  ikjon:{shirt:"#0097b2",trim:"#f9fbb4",shorts:"#12304b",sock:"#f4f6f7",boot:"#ff7a1a",skin:"#d9a27c",hair:"#241a14"},
  rival:{shirt:"#c8372d",trim:"#ffffff",shorts:"#f4f4f4",sock:"#c8372d",boot:"#22262b",skin:"#b97f5b",hair:"#15100c"}
};
const cut = (f, grow, inside) => p => Math.max(f(p) - grow, inside(p));
const cache = {};
function parts(kit) {
  const K = KITS[kit]; if (cache[kit]) return cache[kit];
  const out = [], sides = [1, -1], m = (a, s) => [a[0]*s, a[1], a[2]];
  /* head and neck */
  const head = p => { const q=[Math.abs(p[0]),p[1],p[2]];
    let d = ell(p,[0,1.672,.0],[.076,.098,.094]); d = smin(d, ell(p,[0,1.612,.028],[.053,.058,.062]), .05);
    d = smin(d, cone(p,[0,1.66,.088],[0,1.634,.106],.009,.013), .02); d = smin(d, ell(q,[.079,1.652,-.004],[.012,.03,.02]), .012);
    d = smin(d, ell(p,[0,1.603,.083],[.022,.009,.012]), .014);
    return smin(d, cone(p,[0,1.44,-.018],[0,1.6,-.008],.056,.05), .035); };
  out.push(skinned(mesh(head,[-.11,1.42,-.13],[.11,1.79,.14],.0068),["head","neck","chest"],K.skin,6));
  const hair = p => { const d = ell(p,[0,1.69,-.012],[.085,.099,.1]); const cut = Math.max(-(p[2]*.55+p[1]-1.713), -(p[1]-1.6)); const q=Math.abs(p[0]); return Math.max(d, p[2]>-.02 ? 1.713-p[1]-(p[2]<.05&&q>.06?.045:0) : 1.615-p[1]); };
  out.push(skinned(mesh(hair,[-.11,1.58,-.13],[.11,1.81,.11],.0068),["head"],K.hair));
  const eye = p => { const q=[Math.abs(p[0]),p[1],p[2]]; return Math.min(ell(q,[.03,1.663,.0855],[.0078,.0098,.006]), cone(q,[.018,1.687,.0895],[.044,1.685,.076],.0034,.0028)); };
  out.push(skinned(mesh(eye,[-.06,1.64,.06],[.06,1.7,.105],.003),["head"],K.hair));
  /* arms */
  for (const s of sides) { const S = s>0?"L":"R";
    const arm = p0 => { const p=[p0[0]*s,p0[1],p0[2]];
      let d = cone(p,[.2,1.425,-.01],[.455,1.425,-.01],.05,.038); d = smin(d, ell(p,[.31,1.43,.008],[.1,.044,.046]), .03);
      d = smin(d, cone(p,[.455,1.425,-.01],[.7,1.425,-.01],.039,.025), .02); d = smin(d, ell(p,[.53,1.426,-.008],[.085,.041,.04]), .03);
      d = smin(d, ell(p,[.765,1.424,-.006],[.052,.019,.04]), .03);
      for (const [z,x] of [[-.032,.845],[-.011,.868],[.011,.862],[.03,.84]]) d = smin(d, cone(p,[.79,1.424,z*.85-.004],[x,1.418,z-.004],.0105,.0085), .012);
      return smin(d, cone(p,[.735,1.42,.022],[.79,1.41,.062],.013,.0095), .018); };
    const a=.24,b=.895; out.push(skinned(mesh(arm,[s>0?a:-b,1.35,-.08],[s>0?b:-a,1.5,.09],.0078),[S+"uarm",S+"farm",S+"hand"],K.skin,5)); }
  /* legs */
  for (const s of sides) { const S = s>0?"L":"R";
    const leg = p0 => { const p=[p0[0]*s,p0[1],p0[2]];
      let d = cone(p,[.095,.8,.004],[.092,.53,.012],.083,.054); d = smin(d, ell(p,[.096,.68,.03],[.066,.17,.062]), .04);
      d = smin(d, ell(p,[.092,.505,.03],[.046,.052,.042]), .03); d = smin(d, cone(p,[.092,.47,.006],[.092,.12,-.01],.046,.033), .03);
      return smin(d, ell(p,[.093,.365,-.026],[.05,.115,.047]), .03); };
    const a=-.03,b=.2; const lo=[s>0?a:-b,.38,-.1],hi=[s>0?b:-a,.82,.12];
    out.push(skinned(mesh(p=>Math.max(leg(p)+Math.max(0,p[1]-.62)*.1,.4-p[1],p[1]-.71),lo,hi,.0095),[S+"thigh",S+"shin"],K.skin,5));
    const sock = p => Math.max(leg(p)-.006, p[1]-(.442), .07-p[1]);
    out.push(skinned(mesh(sock,[lo[0],.05,-.1],[hi[0],.47,.1],.0085),[S+"shin",S+"foot"],K.sock,6));
    out.push(skinned(mesh(cut(leg,.0095,p=>Math.abs(p[1]-.42)-.011),[lo[0],.4,-.1],[hi[0],.44,.1],.0055),[S+"shin",S+"foot"],K.shirt,6));
    const boot = p0 => { const p=[p0[0]*s,p0[1],p0[2]]; const z=(p[2]+.06)/.25, bend=.008*Math.sin(Math.max(0,Math.min(1,z))*Math.PI);
      const q=[p[0]-.094-bend,p[1],p[2]];
      let d = cone(q,[0,.05,-.045],[0,.042,.07],.04,.042); d = smin(d, cone(q,[0,.04,.06],[.002,.03,.158],.045,.03), .03);
      d = smin(d, cone(q,[0,.075,-.025],[0,.118,-.018],.043,.039), .035); d = smin(d, cone(q,[0,.09,-.01],[0,.052,.085],.03,.027), .03);
      return Math.max(d, .008-p[1], p[1]-.128); };
    out.push(skinned(mesh(boot,[s>0?.02:-.17,-.005,-.1],[s>0?.17:-.02,.14,.205],.0062),[S+"foot",S+"toe"],p=>p[1]<.02?"#1b2229":p[1]>.119?"#1b2229":K.boot,6));
    const slash = p => { const u = p[1]*1.3+(p[2]-.01)*.75; return Math.max(Math.abs(u-.095)-.011, .026-p[1], p[2]-.085, .004-p[2], .014-Math.abs(p[0]*s-.1)); };
    out.push(skinned(mesh(cut(boot,.0016,slash),[s>0?.02:-.17,.015,-.01],[s>0?.17:-.02,.12,.095],.0036),[S+"foot",S+"toe"],"#ffffff",6)); }
  /* shorts */
  const shorts = p => { const q=[Math.abs(p[0]),p[1],p[2]]; let d = ell(p,[0,.93,-.006],[.158,.13,.118]); d = smin(d, cone(q,[.085,.88,-.004],[.106,.6,.004],.1,.108), .035); d = smin(d, ell(q,[.065,.9,-.06],[.075,.085,.068]), .04); return Math.max(d, .625-p[1]-.0, p[1]-1.0); };
  out.push(skinned(mesh(shorts,[-.25,.6,-.16],[.25,1.02,.15],.0095),["pelvis","Lthigh","Rthigh","spine"],K.shorts,4.2));
  out.push(skinned(mesh(cut(shorts,.0022,p=>Math.abs(p[1]-.64)-.0085),[-.25,.62,-.16],[.25,.66,.15],.0065),["pelvis","Lthigh","Rthigh","spine"],K.shirt,4.2));
  /* shirt */
  const shirt = p => { const q=[Math.abs(p[0]),p[1],p[2]];
    let d = ell(p,[0,1.31,-.004],[.172,.17,.118]); d = smin(d, ell(p,[0,1.1,-.006],[.147,.19,.102]), .09); d = smin(d, ell(p,[0,.965,-.008],[.163,.12,.114]), .07);
    d = smin(d, cone(q,[.03,1.425,-.012],[.16,1.42,-.012],.066,.066), .05); d = smin(d, ell(q,[.07,1.33,.05],[.075,.06,.055]), .05);
    d = smin(d, cone(q,[.165,1.42,-.01],[.35,1.418,-.008],.068,.074), .045);
    return Math.max(d, q[0]-.335, .905-p[1]+.012*Math.cos(p[0]*12), .062-len(p[0],(p[2]+.012)*1.05,Math.max(0,1.47-p[1])*2.2)); };
  out.push(skinned(mesh(shirt,[-.36,.87,-.17],[.36,1.53,.16],.0098),["pelvis","spine","chest","Luarm","Ruarm"],K.shirt,4.2));
  const SB = ["pelvis","spine","chest","Luarm","Ruarm"];
  out.push(skinned(mesh(cut(shirt,.0025,p=>Math.abs(Math.abs(p[0])-.326)-.0095),[-.345,1.33,-.1],[.345,1.52,.09],.0068),SB,K.trim,4.2));
  out.push(skinned(mesh(cut(shirt,.0025,p=>Math.max(len(p[0],(p[2]+.012)*1.05,Math.max(0,1.47-p[1])*2.2)-.076,1.42-p[1])),[-.1,1.4,-.11],[.1,1.52,.1],.0055),SB,K.trim,4.2));
  out.number = backNumber(shirt, SB);
  return cache[kit] = out;
}
/* shirt number, laid on the back of the shirt */
function backNumber(shirt, bones) {
  const pos=[],nor=[],uv=[],ix=[],n=14;
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=.095-.19*i/n,y=1.16+.2*j/n;let z=-.2;for(let k=0;k<160&&shirt([x,y,z])>.0035;k++)z+=.001;pos.push(x,y,z);nor.push(0,0,-1);uv.push(i/n,j/n)}
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+2,a,a+n+2,a+n+1)}
  const g=skinned({pos,nor,ix},bones,"#ffffff",4.2);g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));return g;
}
function numberMat(t, c) { const cv=document.createElement("canvas");cv.width=cv.height=256;const x=cv.getContext("2d");x.fillStyle=c;x.font="900 210px 'Arial Black',Arial,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(t,128,136,236);const m=new THREE.CanvasTexture(cv);m.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshStandardMaterial({map:m,transparent:true,roughness:.7,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}); }
/* the body takes a second to build, so the app builds it in a worker and hands it over here */
export const buildParts = kit => parts(kit);
export const setParts = (kit, list, number) => { list.number = number; cache[kit] = list; };
export class Player {
  constructor(kit = "ikjon", number = "23") {
    this.root = new THREE.Group(); this.bones = BONES.map(() => new THREE.Bone());
    const inv = BONES.map(b => new THREE.Matrix4().makeTranslation(...J[b[1]].map(x => -x)));
    this.bones.forEach(b => this.root.add(b)); const sk = new THREE.Skeleton(this.bones, inv);
    const mat = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.72, metalness:0, side:THREE.DoubleSide});
    for (const g of parts(kit)) { const me = new THREE.SkinnedMesh(g, mat); me.castShadow = me.receiveShadow = true; me.frustumCulled = false; me.bind(sk, new THREE.Matrix4()); this.root.add(me); }
    const nm = new THREE.SkinnedMesh(cache[kit].number, numberMat(number, KITS[kit].trim)); nm.frustumCulled = false; nm.bind(sk, new THREE.Matrix4()); this.root.add(nm);
  }
  set(pel, q) { fk(pel, q).forEach((p, i) => { this.bones[i].position.copy(p); this.bones[i].quaternion.copy(q[i]); }); }
}

/* ---------- posing by feet and hands (for skills we choreograph ourselves) ---------- */
const X = V(1,0,0), Y = V(0,1,0), Z = V(0,0,1), M = new THREE.Matrix4();
/* rotation that sends rest axes (down, forward) to (dir, as close as possible to fwd) */
export function legQ(dir, fwd) { const y = dir.clone().negate().normalize(), x = V().crossVectors(y, fwd).normalize(), z = V().crossVectors(x, y); return new THREE.Quaternion().setFromRotationMatrix(M.makeBasis(x, y, z)); }
/* the resting leg bones lean a little: take that out so the foot lands exactly on its target */
export const FIX = { thigh: new THREE.Quaternion().setFromUnitVectors(P0.Lkne.clone().sub(P0.Lhip).normalize(), V(0,-1,0)), shin: new THREE.Quaternion().setFromUnitVectors(P0.Lank.clone().sub(P0.Lkne).normalize(), V(0,-1,0)) };
export const eul = (yaw, pitch, roll) => new THREE.Quaternion().setFromEuler(new THREE.Euler((pitch||0)*Math.PI/180, (yaw||0)*Math.PI/180, (roll||0)*Math.PI/180, "YXZ"));
/* s: {p:[x,y,z], yaw, lean, tilt, twist, look:[yaw,pitch], L:{a:[x,y,z],yaw,pitch,knee}, R:…, la:[swing,out,bend], ra:…}  degrees */
export function solve(s) {
  const q = [], pel = V(...s.p), qp = eul(s.yaw, (s.lean||0)*.35, s.tilt); q[BI.pelvis] = qp;
  const qs = eul((s.yaw||0)+(s.twist||0)*.5, (s.lean||0)*.7, (s.side||0)*.5), qc = eul((s.yaw||0)+(s.twist||0), s.lean||0, s.side||0); q[BI.spine] = qs; q[BI.chest] = qc;
  const lk = s.look || [0, 10]; q[BI.neck] = eul((s.yaw||0)+(s.twist||0)*.5+lk[0]*.5, (s.lean||0)*.4+lk[1]*.5, 0); q[BI.head] = eul((s.yaw||0)+lk[0], lk[1], 0);
  for (const S of ["L","R"]) { const f = s[S], sg = S==="L"?1:-1;
    const hip = P0[S+"hip"].clone().sub(P0.pelvis).applyQuaternion(qp).add(pel), tgt = V(...f.a), d = tgt.clone().sub(hip); let D = Math.min(d.length(), LEN.thigh+LEN.shin-.004); d.normalize(); const ank = hip.clone().addScaledVector(d, D);
    const fy = f.yaw||0, out = f.knee ?? 0, pole = V(Math.sin((fy*.55+(s.yaw||0)*.45+out*sg)*Math.PI/180), .0, Math.cos((fy*.55+(s.yaw||0)*.45+out*sg)*Math.PI/180));
    const c = (LEN.thigh**2+D*D-LEN.shin**2)/(2*LEN.thigh*D), a = Math.acos(Math.max(-1,Math.min(1,c))); const perp = pole.addScaledVector(d, -pole.dot(d)).normalize();
    const kn = hip.clone().addScaledVector(d, Math.cos(a)*LEN.thigh).addScaledVector(perp, Math.sin(a)*LEN.thigh);
    q[BI[S+"thigh"]] = legQ(kn.clone().sub(hip), perp).multiply(FIX.thigh); const sd = ank.clone().sub(kn); q[BI[S+"shin"]] = legQ(sd, perp).multiply(FIX.shin);
    q[BI[S+"foot"]] = eul(fy, f.pitch||0, f.roll||0); q[BI[S+"toe"]] = eul(fy, (f.pitch||0)+(f.toe||0), f.roll||0);
    const A = s[S==="L"?"la":"ra"] || [0,14,25], r = Math.PI/180; const loc = V(Math.sin(A[1]*r)*sg, -Math.cos(A[1]*r)*Math.cos(A[0]*r), Math.cos(A[1]*r)*Math.sin(A[0]*r)).applyQuaternion(qc);
    const fwd = Z.clone().applyQuaternion(qc), ax = V().crossVectors(loc, fwd).normalize(); const fa = loc.clone().applyAxisAngle(ax, A[2]*r).addScaledVector(X.clone().applyQuaternion(qc), -sg*.25*Math.sin(A[2]*r)).normalize();
    const ua = new THREE.Quaternion().setFromUnitVectors(X.clone().multiplyScalar(sg).applyQuaternion(qc), loc).multiply(qc); q[BI[S+"uarm"]] = ua;
    q[BI[S+"farm"]] = new THREE.Quaternion().setFromUnitVectors(loc, fa).multiply(ua); q[BI[S+"hand"]] = q[BI[S+"farm"]].clone(); }
  return {pel, q};
}
