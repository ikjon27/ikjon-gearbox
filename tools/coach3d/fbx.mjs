import fs from 'fs';import * as THREE from 'three';
globalThis.window=globalThis;globalThis.document={createElementNS:()=>({}),createElement:()=>({})};
const {FBXLoader}=await import('three/examples/jsm/loaders/FBXLoader.js');
const D='/home/claude/rohr/mocap/Rokoko_Default/';
export function load(f){const b=fs.readFileSync(D+f);return new FBXLoader().parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')}
if(process.argv[2]==='info'){const g=load('01_Dribble_01.fbx');g.updateMatrixWorld(true);g.traverse(o=>{const p=new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);if(!/Finger|Thumb|Index|Middle|Ring|Pinky|Little/i.test(o.name))console.log(o.type,o.name,'<',o.parent?.name,p.toArray().map(v=>v.toFixed(1)).join(','))});console.log(g.animations.map(a=>[a.name,a.duration,a.tracks.length]));
for(const f of fs.readdirSync(D)){const g=load(f);const a=g.animations[0];console.log(f,a.duration.toFixed(2),a.tracks.length)}}
