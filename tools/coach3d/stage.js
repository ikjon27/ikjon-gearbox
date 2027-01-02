/* The stage: pitch, light, ball, goal, wall, camera and playback for the 3D coach */
import * as THREE from "three";
import { Player } from "./coach3d.js";
import { MADE, VARIANT, bake, recorded } from "./skills.js";
import { JOIN, joined } from "./joined.js";
const LOOKS = {
  room:{sky:"#eef4f6",ground:["#dbe6ea","#d5e2e7"],hemi:[1.9,"#ffffff","#b9cbd2"],sun:[2,"#fff8ec"],fog:[9,26],line:"#0097b2"},
  day:{sky:"#bfe3ef",ground:["#5faa6b","#549c60"],hemi:[1.75,"#ffffff","#7fa98a"],sun:[2.3,"#fff4dd"],fog:[14,42],line:"#ffffff"},
  night:{sky:"#0a1b2c",ground:["#2f7a4c","#296d43"],hemi:[1.5,"#a9cfe8","#16324a"],sun:[3,"#eaf6ff"],fog:[9,30],line:"#dff1ff"},
  studio:{sky:"#f9fbb4",ground:["#f9fbb4","#f4f6a6"],hemi:[2,"#ffffff","#e8eba0"],sun:[1.9,"#ffffff"],fog:[10,30],line:"#0097b2"}
};
function ballTexture() {
  const w=768,h=384,c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d"),im=x.createImageData(w,h),g=(1+5**.5)/2,V=[],L=Math.hypot(1,g);
  for(const a of[-1,1])for(const b of[-g,g])V.push([0,a/L,b/L],[a/L,b/L,0],[b/L,0,a/L]);
  const C=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++){const d=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];if(d(V[i],V[j])>.4&&d(V[j],V[k])>.4&&d(V[i],V[k])>.4){const m=[0,1,2].map(n=>V[i][n]+V[j][n]+V[k][n]),l=Math.hypot(...m);C.push(m.map(v=>v/l))}}
  const sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const t=(j+.5)/h*Math.PI,f=(i+.5)/w*2*Math.PI,p=[-Math.cos(f)*Math.sin(t),Math.cos(t),Math.sin(f)*Math.sin(t)];
    let a=-1,b=-1;for(const v of V){const d=p[0]*v[0]+p[1]*v[1]+p[2]*v[2];if(d>a){b=a;a=d}else if(d>b)b=d}let e=-1,q=-1;for(const v of C){const d=p[0]*v[0]+p[1]*v[1]+p[2]*v[2];if(d>e){q=e;e=d}else if(d>q)q=d}
    const pent=sm(.235,.25,a-b),seam=(1-sm(.004,.014,e-q))*.45,k=(j*w+i)*4,s=(1-pent)*(1-seam);im.data[k]=24+s*228;im.data[k+1]=30+s*223;im.data[k+2]=38+s*216;im.data[k+3]=255}
  x.putImageData(im,0,0);const T=new THREE.CanvasTexture(c);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=4;return T;
}
const TILE=4.8;
function grass(c1,c2,plain) { const c=document.createElement("canvas");c.width=c.height=512;const x=c.getContext("2d");x.fillStyle=c1;x.fillRect(0,0,512,512);x.fillStyle=c2;x.fillRect(0,0,512,128);x.fillRect(0,256,512,128);
  if(!plain)for(let i=0;i<15000;i++){x.fillStyle=Math.random()<.5?"rgba(255,255,255,.055)":"rgba(0,30,10,.075)";x.fillRect(Math.random()*512,Math.random()*512,1.4,3+Math.random()*5)}
  const T=new THREE.CanvasTexture(c);T.colorSpace=THREE.SRGBColorSpace;T.wrapS=T.wrapT=THREE.RepeatWrapping;T.repeat.set(96/TILE,96/TILE);T.anisotropy=8;return T; }

/* things in the room for strength and floor exercises. Returns a group; group.tick(player) moves the ones that are held */
export function makeProps(list){const g=new THREE.Group(),M=(c,r=.8,o)=>new THREE.MeshStandardMaterial({color:c,roughness:r,...o}),add=(q,m,x,y,z,o=g)=>{const e=new THREE.Mesh(q,m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;o.add(e);return e},B=(x,y,z)=>new THREE.BoxGeometry(x,y,z),ticks=[];
  const wall=z=>{add(B(1.9,2.2,.08),M("#e9e4da",.95),0,1.1,z);add(B(1.9,.1,.1),M("#b9b2a4",.95),0,.05,z)};
  for(const[k,a,b]of list||[]){
    if(k==="mat")add(B(.74,.012,2.15),M("#0b6f86",.9),0,.004,a);
    if(k==="back")wall(a-.04);if(k==="front"){add(B(1.3,2.2,.08),M("#e9e4da",.95),0,1.1,a+.04);add(B(1.3,.1,.1),M("#b9b2a4",.95),0,.05,a+.04)}
    if(k==="bar"){add(new THREE.CylinderGeometry(.045,.045,1,18),M("#2b3a48"),0,.19,a).rotation.z=Math.PI/2;for(const x of[-.48,.48])add(B(.06,.22,.34),M("#e8622a"),x,.11,a)}
    if(k==="chair"||k==="chairside"){const w=M("#c98d55",.75),c=new THREE.Group();add(B(.44,.045,.44),w,0,.438,0,c);for(const x of[-.19,.19])for(const z of[-.19,.19])add(B(.04,.42,.04),w,x,.21,z,c);for(const x of[-.19,.19])add(B(.04,.46,.04),w,x,.69,-.2,c);add(B(.42,.2,.03),w,0,.8,-.2,c);if(k==="chair")c.position.z=a;else{c.position.set(0,0,a-.06);c.rotation.y=0}g.add(c)}
    if(k==="roll")add(new THREE.CylinderGeometry(.05,.05,.3,20),M("#f3efe6",1),b,.055,a).rotation.z=Math.PI/2;
    if(k==="towel")add(B(.2,.01,.44),M("#f3efe6",1),b,.006,a);
    /* boxes, steps, tables */
    if(k==="box"){add(B(b[0],b[1],b[2]),M(b[3]||"#c98d55",.8),0,b[1]/2,a)}
    if(k==="slope"){const e=add(B(.34,.03,.42),M("#c98d55",.8),-.05,.075,a);e.rotation.x=25*Math.PI/180}
    if(k==="table"){add(B(.9,.04,.6),M("#c98d55",.8),0,b,a);for(const x of[-.4,.4])for(const z of[-.25,.25])add(B(.05,b,.05),M("#a8713f",.8),x,b/2,a+z)}
    if(k==="post")add(B(.1,2.2,.16),M("#e9e4da",.95),a,1.1,b);
    if(k==="highbar"){const m=M("#2b3a48",.5);add(new THREE.CylinderGeometry(.02,.02,1.3,14),m,0,a,0).rotation.z=Math.PI/2;for(const x of[-.65,.65])add(new THREE.CylinderGeometry(.03,.03,a,14),m,x,a/2,0)}
    if(k==="ball")add(new THREE.SphereGeometry(b,28,20),M("#e8622a",.6),...a);
    /* ball under the foot */
    if(k==="football"){const e=add(new THREE.SphereGeometry(.045,24,18),M("#e8622a",.6),0,.045,0);ticks.push(P=>{const f=P.bones[17].position,t=P.bones[18].position;e.position.set((f.x+t.x)/2,.045,(f.z*.5+t.z*.5))})}
    /* weights in the hands */
    if(k==="db")for(const S of a){const h=S==="L"?7:14,G2=new THREE.Group(),d=M("#20303d",.6);const q=add(new THREE.CylinderGeometry(.014,.014,.15,12),M("#aab4bd",.35),0,0,0,G2);q.rotation.x=Math.PI/2;for(const z of[-.08,.08]){const e=add(new THREE.CylinderGeometry(.045,.045,.05,24),d,0,0,z,G2);e.rotation.x=Math.PI/2}g.add(G2);ticks.push(P=>{const H=P.bones[h];G2.position.set((S==="L"?1:-1)*.085,-.03,0).applyQuaternion(H.quaternion).add(H.position);G2.quaternion.copy(H.quaternion)})}
    if(k==="kb"){const t=new THREE.Group(),d=M("#20303d",.55);add(new THREE.SphereGeometry(.1,26,20),d,0,-.15,0,t);const e=add(new THREE.TorusGeometry(.055,.014,12,26),d,0,-.05,0,t);e.rotation.y=Math.PI/2;g.add(t);ticks.push(P=>{const H=P.bones[a==="R"?14:7],o=a==="B"?P.bones[14]:H,u=new THREE.Vector3(.08,0,0).applyQuaternion(P.bones[7].quaternion),w=new THREE.Vector3(-.08,0,0).applyQuaternion(P.bones[14].quaternion);if(a==="R")t.position.copy(H.position).add(w);else t.position.copy(H.position).add(u).add(o.position).add(w).multiplyScalar(.5);t.position.y=Math.max(.25,t.position.y)})}
    /* band, towel or stick between two points: a bone number, [bone,x,y,z] in the bone, or "x,y,z" in the room */
    if(k==="line"){const[f,t,c="#e8622a",r=.011,ext=0]=a,e=add(new THREE.CylinderGeometry(1,1,1,12),M(c,.65),0,0,0),Y=new THREE.Vector3(0,1,0),pt=(P,q)=>typeof q==="number"?P.bones[q].position.clone():Array.isArray(q)?new THREE.Vector3(q[1],q[2],q[3]).applyQuaternion(P.bones[q[0]].quaternion).add(P.bones[q[0]].position):new THREE.Vector3(...q.split(",").map(Number));ticks.push(P=>{const A=pt(P,f),Z=pt(P,t),d=Z.clone().sub(A),l=d.length()||.001;d.multiplyScalar(1/l);e.position.copy(A).addScaledVector(d,l/2);e.quaternion.setFromUnitVectors(Y,d);e.scale.set(r,l+ext*2,r)})}
    if(k==="anchor"){const m=M("#2b3a48",.6);add(new THREE.CylinderGeometry(.025,.025,a[1]+.15,16),m,a[0],(a[1]+.15)/2,a[2]);add(new THREE.CylinderGeometry(.14,.16,.04,24),m,a[0],.02,a[2])}
    if(k==="trap"){const t=new THREE.Group(),m=M("#aab4bd",.35,{metalness:.6}),d=M("#20303d",.7),bar=(x,z,l,ry)=>{const e=add(new THREE.CylinderGeometry(.016,.016,l,12),m,x,0,z,t);e.rotation.set(Math.PI/2,0,ry||0)};for(const x of[-.34,.34]){const e=add(new THREE.CylinderGeometry(.018,.018,.62,12),m,x,0,0,t);e.rotation.x=Math.PI/2;const h=add(new THREE.CylinderGeometry(.02,.02,.16,12),d,x,0,0,t);h.rotation.x=Math.PI/2}
      for(const z of[-.31,.31]){const e=add(new THREE.CylinderGeometry(.018,.018,.68,12),m,0,0,z,t);e.rotation.z=Math.PI/2}for(const x of[-1,1]){const e=add(new THREE.CylinderGeometry(.018,.018,.3,12),m,x*.49,0,0,t);e.rotation.z=Math.PI/2;const q=add(new THREE.CylinderGeometry(.15,.15,.05,32),d,x*.52,0,0,t);q.rotation.z=Math.PI/2}
      g.add(t);ticks.push(P=>{const a=P.bones[7].position,c=P.bones[14].position;t.position.set((a.x+c.x)/2,(a.y+c.y)/2-.06,(a.z+c.z)/2)})}
    if(k==="band"){add(new THREE.CylinderGeometry(.03,.03,.5,16),M("#2b3a48"),a,.25,0);add(new THREE.CylinderGeometry(.14,.16,.04,24),M("#2b3a48"),a,.02,0);const e=add(new THREE.CylinderGeometry(1,1,1,10),M("#e8622a",.6),0,0,0),q=new THREE.Vector3(a,.14,0),d=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0);ticks.push(P=>{const f=P.bones[10].position;d.copy(q).sub(f);const l=d.length();e.position.copy(f).addScaledVector(d,.5);e.quaternion.setFromUnitVectors(Y,d.normalize());e.scale.set(.011,l,.011)})}}
  g.tick=P=>ticks.forEach(f=>f(P));return g}
export class Stage {
  constructor(el, {onCaption, load, dpr=2}={}) {
    this.load=load||(k=>fetch("m/"+k+".json").then(r=>r.json()));
    this.el=el;this.onCaption=onCaption;this.speed=1;this.playing=true;this.time=0;this.cache={};this.view=null;
    const r=this.r=new THREE.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(dpr,devicePixelRatio||1));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.12;el.prepend(r.domElement);
    const s=this.s=new THREE.Scene();this.hemi=new THREE.HemisphereLight();this.sun=new THREE.DirectionalLight();this.rim=new THREE.DirectionalLight("#bfe9ff",.9);
    const d=this.sun;d.castShadow=true;d.shadow.mapSize.set(1024,1024);d.shadow.normalBias=.025;d.shadow.radius=4;Object.assign(d.shadow.camera,{left:-2.6,right:2.6,top:2.8,bottom:-2.6,near:.5,far:14});s.add(this.hemi,d,d.target,this.rim,this.rim.target);
    this.ground=new THREE.Mesh(new THREE.PlaneGeometry(96,96),new THREE.MeshStandardMaterial({roughness:1}));this.ground.rotation.x=-Math.PI/2;this.ground.receiveShadow=true;s.add(this.ground);
    this.world=new THREE.Group();s.add(this.world);this.pl=new Player();this.world.add(this.pl.root);
    this.ball=new THREE.Mesh(new THREE.SphereGeometry(.11,40,26),new THREE.MeshStandardMaterial({map:ballTexture(),roughness:.45}));this.ball.castShadow=true;this.world.add(this.ball);
    this.ring=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),new THREE.MeshBasicMaterial({color:"#ff7a1a",transparent:true,depthTest:false,side:THREE.DoubleSide}));s.add(this.ring);
    this.trail=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({vertexColors:true,transparent:true}));this.trail.frustumCulled=false;s.add(this.trail);this.trailOn=true;
    this.goal=this.makeGoal();this.wall=this.makeWall();this.cones=this.makeCones();this.dummy=this.makeDummy();this.world.add(this.dummy,this.goal,this.wall,this.cones);
    this.cam=new THREE.PerspectiveCamera(30,1,.05,90);this.orb={a:0,e:.2,d:5};this.to={...this.orb};this.tgt=new THREE.Vector3(0,.85,0);this.look("day");this.drag();
    new ResizeObserver(()=>this.size()).observe(el);this.size();this.last=0;this.loopN=0;
    const tick=t=>{requestAnimationFrame(tick);if(document.hidden||this.off||!this.el.isConnected){this.last=t;return}const dt=Math.min(.05,(t-this.last)/1000);this.last=t;const ln=this.link;if(ln){this.playing=!!ln.running;this.speed=ln.speed||1;const mi=!!ln.mirror!==!!this.flip;if(mi!==!!this.mir)this.mirror(mi)}if(this.playing)this.time+=dt*this.speed;this.draw(dt)};requestAnimationFrame(tick);
  }
  size(){const w=this.el.clientWidth,h=this.el.clientHeight;if(!w||!h)return;this.r.setSize(w,h);this.cam.aspect=w/h;this.cam.updateProjectionMatrix()}
  look(n){const L=LOOKS[n],s=this.s;this.lookName=n;s.background=new THREE.Color(L.sky);s.fog=new THREE.Fog(L.sky,...L.fog);this.hemi.intensity=L.hemi[0];this.hemi.color.set(L.hemi[1]);this.hemi.groundColor.set(L.hemi[2]);this.sun.intensity=L.sun[0];this.sun.color.set(L.sun[1]);this.ground.material.map?.dispose();this.ground.material.map=grass(...L.ground,n==="studio"||n==="room");this.ground.material.needsUpdate=true}
  makeGoal(){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:"#fff",roughness:.5}),c=(a,b,r=.05)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,A.distanceTo(B),12),m);q.position.copy(A).add(B).multiplyScalar(.5);q.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize());g.add(q)};
    c([-2.5,0,0],[-2.5,2,0]);c([2.5,0,0],[2.5,2,0]);c([-2.5,2,0],[2.5,2,0]);c([-2.5,0,1.2],[2.5,0,1.2],.03);const p=[];for(let i=0;i<=25;i++){const x=-2.5+i*.2;p.push(x,2,0,x,0,1.2)}for(let j=0;j<=11;j++){const k=j/11;p.push(-2.5,2-2*k,1.2*k,2.5,2-2*k,1.2*k)}for(const x of[-2.5,2.5])for(let j=1;j<=9;j++){const k=j/10;p.push(x,2-2*k,0,x,2-2*k,1.2*k)}
    const l=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute("position",new THREE.Float32BufferAttribute(p,3)),new THREE.LineBasicMaterial({color:"#fff",transparent:true,opacity:.6}));g.add(l);return g}
  /* training dummy: stands for the other player */
  makeDummy(){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:"#e8622a",roughness:.7}),d=new THREE.MeshStandardMaterial({color:"#2b3a48",roughness:.8}),a=(q,M,y,x=1,z=1)=>{const o=new THREE.Mesh(q,M);o.position.y=y;o.scale.set(x,1,z);o.castShadow=true;g.add(o)};a(new THREE.CylinderGeometry(.2,.23,.05,24),d,.025);a(new THREE.CylinderGeometry(.03,.03,.7,12),d,.38);a(new THREE.CapsuleGeometry(.19,.5,6,20),m,1.08,1.05,.5);a(new THREE.SphereGeometry(.115,20,16),m,1.62);return g}
  makeCones(){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:"#ff6a13",roughness:.6});for(const x of[-.6,.6]){const c=new THREE.Mesh(new THREE.ConeGeometry(.1,.26,20),m),b=new THREE.Mesh(new THREE.BoxGeometry(.24,.02,.24),m);c.position.set(x,.14,0);b.position.set(x,.01,0);c.castShadow=true;g.add(c,b)}return g}
  makeWall(){const c=document.createElement("canvas");c.width=256;c.height=128;const x=c.getContext("2d");x.fillStyle="#e9e2d6";x.fillRect(0,0,256,128);for(let j=0;j<8;j++)for(let i=-1;i<5;i++){x.fillStyle=["#c98a5e","#c28256","#cf9267"][(i*3+j*5+9)%3];x.fillRect(i*64+(j%2)*32+2,j*16+2,60,12)}const T=new THREE.CanvasTexture(c);T.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.BoxGeometry(3,1.1,.18),new THREE.MeshStandardMaterial({map:T,roughness:.9}));m.position.y=.55;m.castShadow=m.receiveShadow=true;return m}
  async get(k){if(this.cache[k])return this.cache[k];if(MADE[k])return this.cache[k]=bake(MADE[k]);if(JOIN[k]){const c={};await Promise.all(JOIN[k].need.map(async n=>c[n]=await this.load(n)));return this.cache[k]=joined(k,c)}const V=VARIANT[k],m={...await this.load(V?V[0]:k),...(V?V[1]:{})};return this.cache[k]=recorded(m,k)}
  async set(k){this.ask=k;const sk=await this.get(k);if(this.ask!==k)return;this.sk=sk;this.key=k;this.time=0;this.loopN=0;this.goal.visible=!!(sk.goal||sk.gk);this.goal.position.z=sk.gk?-1.1:sk.goal||0;this.goal.position.x=sk.goalX||0;this.dummy.visible=!!sk.dummy;if(sk.dummy)this.dummy.position.set(sk.dummy[0],0,sk.dummy[1]);this.goal.scale.z=sk.gk?-1:1;this.cones.visible=!!sk.gate;if(sk.gate)this.cones.position.z=sk.gate;this.wall.visible=!!sk.wall;if(this.props){this.world.remove(this.props);this.props.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}this.props=makeProps(sk.props);this.world.add(this.props);this.ring.visible=false;if(sk.wall)this.wall.position.z=sk.wall+.09;this.pts=[];this.camTo(sk.view,true);this.cap=null}
  camTo(v,now){this.view=v;const V={side:[-1.42,.16,5],front:[-.32,.24,4.7],feet:[-.4,.62,2.15],back:[this.sk?.behind||2.85,.24,4.9],top:[-.02,1.36,5]}[v];[this.to.a,this.to.e,this.to.d]=V;const q=this.sk;if(q?.d){this.to.d*=q.d/5}if(q&&v===q.view){if(q.e)this.to.e=q.e;if(q.a)this.to.a=q.a}if(now)Object.assign(this.orb,this.to)}
  mirror(on){this.mir=on;this.world.scale.x=on?-1:1;const n=this.pl.root.children.at(-1).material.map;n.wrapS=THREE.RepeatWrapping;n.repeat.x=on?-1:1;n.needsUpdate=true}
  drag(){const c=this.r.domElement;c.style.touchAction="pan-y";let p=null;c.addEventListener("pointerdown",e=>{p=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)});c.addEventListener("pointermove",e=>{if(!p)return;this.to.a-=(e.clientX-p[0])*.009;if(e.pointerType==="mouse")this.to.e=Math.max(.03,Math.min(1.4,this.to.e+(e.clientY-p[1])*.006));p=[e.clientX,e.clientY]});for(const n of["pointerup","pointercancel"])c.addEventListener(n,()=>p=null)}
  draw(dt){const sk=this.sk;if(!sk)return;const hold=sk.adv||sk.f?0:.7,T=sk.cyc+hold,n=Math.floor(this.time/T),u=Math.min(1,(this.time-n*T)/sk.cyc);if(n!==this.loopN){this.loopN=n;if(!sk.adv)this.pts=[]}
    const x=u*sk.n,i=Math.min(sk.n-1,Math.floor(x)),k=x-i,a=sk.frames[i],b=sk.frames[i+1],off=(sk.adv||0)*n;
    const pel=a.pel.clone().lerp(b.pel,k),q=a.q.map((v,j)=>v.clone().slerp(b.q[j],k));pel.z+=off;this.pl.set(pel,q);this.props?.tick(this.pl);
    this.ball.visible=!!a.ball;let bp=null;if(a.ball){bp=this.ball.position.copy(a.ball).lerp(b.ball,k);bp.z+=off;this.ball.quaternion.copy(a.bq).slerp(b.bq,k);if(sk.goal&&bp.z>sk.goal+.75){const o=bp.z-sk.goal-.75;bp.z=sk.goal+.75-Math.min(.5,o*.06);bp.y=Math.max(.11,bp.y-o*o*.02)}const f=a.fade+(b.fade-a.fade)*k;this.ball.scale.setScalar(Math.max(.001,f))}
    const m=this.mir?-1:1,fx=sk.adv?0:pel.x*(sk.f?.5:.85);
    /* camera follows the player smoothly */
    const feet=this.view==="feet",lead=sk.goal?.45:sk.wall?.6:sk.gate>1?.5:0;this.want??=new THREE.Vector3();this.want.set((sk.adv?0:fx)*m,feet?.24:.86,pel.z*(sk.adv||!sk.f?1:.5)+(feet?.16:.12)+lead);if(sk.look&&!feet)this.want.set(sk.look[0]*m,sk.look[1],sk.look[2]);if(n===0&&this.time<.05||Math.abs(this.want.z-this.tgt.z)>1.5)this.tgt.copy(this.want);else this.tgt.lerp(this.want,1-Math.exp(-dt*9));
    for(const c of["a","e","d"])this.orb[c]+=(this.to[c]-this.orb[c])*(1-Math.exp(-dt*7));const{a:A,e:E}=this.orb,D=this.orb.d*(this.cam.aspect<1?1/Math.max(.62,this.cam.aspect):1);this.cam.position.set(this.tgt.x+Math.sin(A)*Math.cos(E)*D,Math.max(.08,this.tgt.y+Math.sin(E)*D),this.tgt.z+Math.cos(A)*Math.cos(E)*D);this.cam.lookAt(this.tgt);
    this.sun.position.set(this.tgt.x+2.4,5.6,this.tgt.z+2.6);this.sun.target.position.set(this.tgt.x,0,this.tgt.z);this.rim.position.set(this.tgt.x-3,3,this.tgt.z-4);this.rim.target.position.copy(this.tgt);this.ground.position.z=Math.round(this.tgt.z/TILE)*TILE;
    /* touch ring */
    const R=this.ring;R.visible=false;if(bp)for(const[h,f]of sk.hits||[]){let w=(u-h)*sk.cyc;if(w<0&&sk.f&&!sk.adv)w+=sk.cyc;if(w>=0&&w<.3){const e=w/.3;R.visible=true;R.position.copy(bp);R.position.x*=m;R.scale.setScalar(.13+e*.2);R.material.opacity=(1-e)*.95;R.quaternion.copy(this.cam.quaternion);if(sk.goal&&sk.hit!=null)R.position.set(0,.14,0);else if(!sk.f){const hb=sk.frames[Math.round(h*sk.n)].ball;if(hb){R.position.copy(hb);R.position.z+=off;R.position.x*=m}}}}
    /* path of the working foot */
    const tr=this.trail;tr.visible=this.trailOn&&!sk.solver;if(tr.visible&&this.playing){const side=sk.side||(sk.goal||sk.wall||this.key==="thigh"?"R":null),b=this.pl.bones;const fR=b[18].position,fL=b[11].position;let P=side?(side==="L"?fL:fR):(fR.y>fL.y?fR:fL);(this.pts??=[]).push([P.x*m,P.y,P.z,P===fR?1:0]);if(this.pts.length>26)this.pts.shift();const ps=[],cs=[],N=this.pts.length;for(let j=1;j<N;j++){const p0=this.pts[j-1],p1=this.pts[j];if(p0[3]!==p1[3]||Math.hypot(p0[0]-p1[0],p0[1]-p1[1],p0[2]-p1[2])>.35)continue;ps.push(...p0.slice(0,3),...p1.slice(0,3));const c0=(j-1)/N,c1=j/N;cs.push(1,.48,.1,c0*.9,1,.48,.1,c1*.9)}tr.geometry.dispose();tr.geometry=new THREE.BufferGeometry();tr.geometry.setAttribute("position",new THREE.Float32BufferAttribute(ps,3));tr.geometry.setAttribute("color",new THREE.Float32BufferAttribute(cs,4))}
    const C=(sk.caps||[]).filter(c=>u>=c[0]).pop();const txt=C?(typeof C[1]==="number"?this.steps?.[C[1]]||"":C[1]):"";if(txt!==this.cap){this.cap=txt;this.onCaption?.(txt)}
    this.r.render(this.s,this.cam)}
}

