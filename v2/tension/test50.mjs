import {aerial50} from './aerial50.js'
import * as T from 'three'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
const play=aerial50(ice,red)
const bones=['FootL','Head','HandL','Chest','Skull','WristR','Torso'].map(n=>ice.getObjectByName(n)||red.getObjectByName(n))
function pose(t){
 play()
 red.position.set(-.4,0,58);red.rotation.set(0,0,0);ice.position.set(1.4,0,58);ice.rotation.set(0,-1.57,0)
 play(t,0)
 return bones.map(b=>b.getWorldPosition(new T.Vector3()))
}
let before,speed=0,peak,k
for(let i=5300;i<5720;i++){
 const pos=pose(i/100)
 pos.forEach((p,j)=>{
  assert.ok(Number.isFinite(p.length()))
  const d=before?p.distanceTo(before[j]):0
  if(d>speed){speed=d;peak=i/100;k=j}
 })
 before=pos
}
console.log({speed,peak,k})
for(const [t,i,j] of [[54.22,0,4],[55.38,5,3],[57.03,2,5]]){
 const a=pose(t)
 console.log(t,a[i].distanceTo(a[j]))
 assert.ok(a[i].distanceTo(a[j])<.37)
 pose(53.4)
 pose(56)
 pose(t).forEach((v,k)=>assert.ok(v.distanceTo(a[k])<.00001))
}
assert.ok(pose(54.66)[4].x<pose(54.22)[4].x-1)
