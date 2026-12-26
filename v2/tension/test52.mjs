import {castLayer} from './cast52.js'
import * as T from 'three'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
for(const [name,{scene,animations}] of [['Kuzan',ice],['Akainu',red]]){
 const hot=name==='Akainu',m=new T.AnimationMixer(scene)
 for(const a of animations)m.clipAction(a).play()
 const probe=(hot?['BootL','BootR','WristL','WristR','Skull']:['FootL','FootR','HandL','HandR','Head']).map(n=>scene.getObjectByName(n))
 for(const kind of [null,castLayer]){
 const layer=kind?.(scene,hot)
 let prev,peak=0,speed=[],worst=[],jump=0
 for(let f=0;f<=900;f++){
  layer?.reset()
  m.setTime(hot?5+f/60:Math.min(14.999,f/60+1/30))
  layer?.clip(f/60)
  const points=probe.map(b=>b.getWorldPosition(new T.Vector3()))
  if(prev){
   const ds=points.map((p,j)=>p.distanceTo(prev[j]))
   const d=Math.max(...ds)
   if(d>peak){peak=d;worst=[f,ds.indexOf(d)]}
   if([300,600].includes(f))jump=Math.max(jump,d)
   if(Math.min(Math.abs(f-300),Math.abs(f-600))<10)speed.push(d)
   assert(Number.isFinite(d))
  }
  prev=points
 }
 layer?.reset()
 if(kind){assert(peak<.13);assert(jump<.01);assert(Math.max(...speed)<.02)}
 console.log(name,!!kind,{peak,worst,jump,near:Math.max(...speed)})
 }
}
