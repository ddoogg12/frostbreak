import {counter53} from './counter53.js'
import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
const play=counter53(ice.scene,red.scene)
import {impact54,contactTime} from './impact54.js'
const transfer=impact54(ice.scene,red.scene)
const probe=['Head','HandL','Chest','Skull','Neck','Torso','Pelvis','ShinL','WristR'].map((n,i)=>(i<3?ice:red).scene.getObjectByName(n))
const rag=JSON.parse(fs.readFileSync('rag54.json'))
const rigs=Object.values(JSON.parse(fs.readFileSync('motion53.json'))).map(({names},i)=>{
 const root=i?red.scene:ice.scene
 return [root,...names.map(n=>root.getObjectByName(n))]
})
const rest=rigs.map(r=>r.map(b=>[...b.position.toArray(),...b.quaternion.toArray()]))
function load(rows){
 rigs.forEach((r,i)=>r.forEach((b,j)=>{
  b.position.fromArray(rows[i][j]);b.quaternion.fromArray(rows[i][j],3)
 }))
}
function sample(t){
 transfer.reset(); play.reset();load(rest)
 // At full ragdoll weight the base clip intentionally yields to the physics pose.
 if(t>=65.23&&t<=65.68)load(rag[Math.round((t-51)*30)])
 else play.apply(t)
 const base=probe.map(j=>j.quaternion.clone())
 transfer.apply(t)
 return probe.map((j,i)=>({angle:j.quaternion.angleTo(base[i]),p:j.getWorldPosition(new T.Vector3())}))
}
for(const t of [54.22,55.38,57.03,65.23,71.18]){
 assert.equal(contactTime(t),t)
 for(let n=0;n<55;n++)assert(contactTime(t+n/120)<contactTime(t+(n+1)/120))
}
const times=new Array(9).fill(null)
for(let k=0;k<=35;k++){
 const values=sample(65.23+k/120)
 values.forEach(({angle,p},i)=>{
  assert(Number.isFinite(angle+p.length()))
  if(angle>.012&&times[i]===null)times[i]=k
 })
}
console.log('Response onset (120Hz)',times)
assert(times[3]<times[4]&&times[4]<times[5]&&times[5]<times[6]&&times[6]<times[7])
assert(sample(54.29)[3].angle>.14)
assert(sample(55.46)[2].angle>.12)
const hit=sample(65.23)
assert(hit[1].p.distanceTo(hit[3].p)<.37)
sample(72.4);sample(60.91)
sample(65.23).forEach(({p},i)=>assert(p.distanceTo(hit[i].p)<1e-6))
transfer.reset();play.reset()
assert(ice.scene.position.distanceTo(new T.Vector3().fromArray(rag[427][0][0]))<1e-6)
