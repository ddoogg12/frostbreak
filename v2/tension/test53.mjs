import {counter53} from './counter53.js'
import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
const play=counter53(ice.scene,red.scene)
const bones=['FootL','Chest','HandL','Head','Skull','WristR','ArmL','ForearmR'].map((n,i)=>(i<4||i===7?ice:red).scene.getObjectByName(n))
function sample(t){
 play.reset();play.apply(t)
 return bones.map(b=>b.getWorldPosition(new T.Vector3()))
}
for(const [t,i,j,lo,hi] of [[54.22,0,4,.18,.37],[55.38,1,5,.2,.38],[57.03,2,5,.29,.38],[64.18,3,5,.43,.8]]){
 const pts=sample(t),gap=pts[i].distanceTo(pts[j])
 console.log(t,gap)
 assert(gap>lo&&gap<hi)
 sample(52.14);sample(67.72)
 sample(t).forEach((p,k)=>assert(p.distanceTo(pts[k])<1e-6))
}
for(const [index,start,end] of [[6,67,68.6],[7,52.4,53.1]]){
 let prev
 for(let i=Math.round(start*30);i<=Math.round(end*30);i++){
  const pts=sample(i/30);assert(pts.every(p=>Number.isFinite(p.length())))
  const q=bones[index].quaternion.clone()
  if(prev)assert(prev.angleTo(q)<.45)
  prev=q
 }
}
play.reset()
assert(ice.scene.position.length()===0&&red.scene.position.length()===0)
