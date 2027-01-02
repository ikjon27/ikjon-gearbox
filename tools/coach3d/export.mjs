import fs from 'fs';import * as THREE from 'three';import {load} from './fbx.mjs';
const M={pelvis:'Hips',spine:'Spine2',chest:'Spine4',neck:'Neck',head:'Head'};for(const[s,l]of[['L','Left'],['R','Right']])Object.assign(M,{[s+'uarm']:l+'Arm',[s+'farm']:l+'ForeArm',[s+'hand']:l+'Hand',[s+'thigh']:l+'Thigh',[s+'shin']:l+'Shin',[s+'foot']:l+'Foot',[s+'toe']:l+'Toe'});
const S=.0096;fs.mkdirSync('chk/raw',{recursive:true});
for(const f of fs.readdirSync('/home/claude/rohr/mocap/Rokoko_Default/')){const g=load(f),a=g.animations[0],mx=new THREE.AnimationMixer(g);mx.clipAction(a).play();
 /* last bone with that name is the deepest copy */const B={};for(const k in M){let b;g.traverse(o=>{if(o.name===M[k])b=o});B[k]=b}
 const rest={};mx.setTime(0);g.updateMatrixWorld(true);for(const k in B)rest[k]=B[k].getWorldQuaternion(new THREE.Quaternion()).invert();const restHip=B.pelvis.getWorldPosition(new THREE.Vector3());
 const n=Math.floor(a.duration*60),out=[];for(let i=1;i<=n;i++){mx.setTime(i/60);g.updateMatrixWorld(true);const p=B.pelvis.getWorldPosition(new THREE.Vector3()).multiplyScalar(S);const r=[p.x,p.y+.045,p.z];for(const k in M){const q=B[k].getWorldQuaternion(new THREE.Quaternion()).multiply(rest[k]);r.push(q.x,q.y,q.z,q.w)}out.push(r.map(v=>+v.toFixed(5)))}
 fs.writeFileSync('chk/raw/'+f.slice(0,2)+'.json',JSON.stringify(out));console.log(f,n,restHip.toArray().map(v=>v.toFixed(1)).join(),'start',out[0].slice(0,3),'end',out.at(-1).slice(0,3))}
