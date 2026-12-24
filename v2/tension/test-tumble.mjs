import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import fs from 'node:fs'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({})
const {scene,animations}=await new GLTFLoader().parseAsync(Uint8Array.from(fs.readFileSync(new URL('../assets/Kuzan.glb',import.meta.url))).buffer,'')
const mixer=new T.AnimationMixer(scene)
for(const clip of animations)mixer.clipAction(clip).play()
scene.position.set(1.22,0,.42);scene.rotation.y=-1.31;mixer.setTime(14.993)
import {tumble} from './tumble.js'
import assert from 'node:assert/strict'
import {joints} from './tumble.js'
const b={};scene.traverse(o=>{if(o.isBone)b[o.name]=o})
const sim=tumble(b)
assert.ok(sim.contact>.1&&sim.contact<.4)
assert.equal(sim.frames.byteLength,39564)
const state=t=>{
 sim.pose(scene,t,1)
 return joints.map(key=>b[key].getWorldPosition(new T.Vector3()))
}
const initial=state(0),hit=state(.266),rest=state(1.4)
assert.ok(hit[2].x>2.2&&rest[2].y<1)
for(let i=0;i<140;i++){
 const frame=state(i*.01)
 for(const k of [3,4,6,7,9,10,12,13]){
  assert.ok(Math.abs(frame[k].distanceTo(frame[k+1])-initial[k].distanceTo(initial[k+1]))<.00001)
 }
}
assert.ok(state(.266).every((p,i)=>p.distanceTo(hit[i])<1e-6))
