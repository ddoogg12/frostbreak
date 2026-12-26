import {counter53} from './counter53.js'
import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
import {detail55} from './detail55.js'
import {contactTime} from './impact54.js'
const rig=detail55(ice.scene,red.scene)
const values=()=>[...rig.hot.face,...rig.hot.cape,...rig.hot.gaze,...rig.cold.face,...rig.cold.gaze,...rig.cold.cape]
const sample=t=>{rig.apply(contactTime(t));return values()}
for(let i=0;i<=4380;i++)assert(sample(i/60).every(x=>Number.isFinite(x)&&Math.abs(x)<=1))
const contact=sample(65.32)
assert(contact[2]>.77&&contact[1]>.85)
assert(sample(65.14)[2]===0)
const delays=[2,4,5,6].map(k=>{
 for(let n=0;n<=60;n++)if(sample(65.23+n/120)[k]>.65)return n
 throw Error('Missing channel '+k)
})
console.log('First 65% response at 120 Hz',delays)
assert(delays.every((x,i)=>!i||x>delays[i-1]))
assert(Math.min(...Array.from({length:50},(_,i)=>sample(65.6+i/120)[6]))<-.18)
assert.deepEqual(sample(65.32),contact)
assert(sample(55.47)[11]>.5)
for(const [model,name,count] of [[ice,'sculpted',4],[red,'Face',6],[red,'Coat',3],[ice,'windCape',3]]){
 const g=model.scene.getObjectByName(name).geometry
 for(let i=0;i<count;i++){
  const attr=g.getAttribute('shift55_'+i)
  assert(attr.count===g.attributes.position.count&&attr.array.some(x=>x!==0))
 }
}
