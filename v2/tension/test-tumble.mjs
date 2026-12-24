import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import fs from 'node:fs'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({})
const {scene,animations}=await new GLTFLoader().parseAsync(Uint8Array.from(fs.readFileSync(new URL('../assets/Kuzan.glb',import.meta.url))).buffer,'')
const mixer=new T.AnimationMixer(scene)
for(const clip of animations)mixer.clipAction(clip).play()
scene.position.set(1.22,0,.42);scene.rotation.y=-1.31;mixer.setTime(14.96+1/30)
import {tumble} from './tumble.js'
import assert from 'node:assert/strict'
import {joints} from './tumble.js'
const b={};scene.traverse(o=>{if(o.isBone)b[o.name]=o})
const V=T.Vector3,Q=T.Quaternion
const wp=b=>b.getWorldPosition(new V())
function aim(b,axis,goal){
 const parent=b.parent.getWorldQuaternion(new Q()),world=parent.clone().multiply(b.quaternion)
 const rotate=new Q().setFromUnitVectors(axis.clone().normalize().applyQuaternion(world),goal.clone().normalize())
 b.quaternion.copy(parent.invert().multiply(rotate).multiply(world))
}
function arm(b,k,goal,pole,forward){
 const up=b['UpperArm'+k],low=b['Forearm'+k],w=b['Hand'+k],start=wp(up)
 const a=start.distanceTo(wp(low)),l=wp(low).distanceTo(wp(w)),dir=goal.clone().sub(start)
 const dist=T.MathUtils.clamp(dir.length(),Math.abs(a-l)+.005,a+l-.001);dir.normalize()
 const u=(a*a-l*l+dist*dist)/(2*dist)
 const elbow=pole.addScaledVector(dir,-pole.dot(dir)).normalize().multiplyScalar(Math.sqrt(Math.max(0,a*a-u*u))).addScaledVector(dir,u)
 aim(up,low.position,elbow);aim(low,w.position,dir.multiplyScalar(dist).sub(elbow))
 const axis=b['Index1'+k]?.position.clone()||new V(0,-1,.08).applyQuaternion(w.getWorldQuaternion(new Q()).invert())
 aim(w,axis,forward)
 return wp(w)
}
const cast=0,brace=1,rise=0
   b.Chest.rotateX(.17*brace+.21*cast);b.Chest.rotateY(-.35*cast)
   b.Head.rotateX(-.13*brace-.11*cast)
   for(const side of [-1,1]){
    const key=side<0?'R':'L'
    const hand=new V(1.22-.4*brace+.16*rise,1.24+.37*brace,.42+side*.24+.16*rise)
    hand.x+=cast*(side<0?-.35:.36);hand.y-=cast*(side<0?.11:.45)
    if(brace>.001)arm(b,key,hand.lerp(wp(b['Hand'+key]),1-brace),new V(.1,-.8,side*.55),new V(-1,.46-.49*cast,0))
   }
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

import {flight} from './front.js'
import {deflect} from './iceContact.js'
const cam=new T.PerspectiveCamera(),p=new T.Vector3(),q=new T.Quaternion()
const close=[]
for(const [n,{start,part}] of sim.impacts){
 let min=100,at=0
 for(let i=start;i<=126;i++){
 const t=i/120;flight(18.04+t,cam,false)
 deflect(n,t,p,q)
 p.multiplyScalar(.159).add(new T.Vector3(9.23,3.34,-1.27))
 const d=cam.position.distanceTo(p)
 if(d<min){min=d;at=t}
 }
 if(min<2)close.push({n,min,at,part})
}
console.log(sim.impacts.size,close)

assert.ok(close.some(hit=>hit.min<1.8))
assert.ok(new Set([...sim.impacts.values()].map(hit=>hit.part)).size>=5)
for(const {data} of sim.impacts.values())assert.ok(data.length>0&&data.every(Number.isFinite))

import {solveRide} from './riderImpact.js'
const excursion=[]
for(const soft of [false,true]){
 const ride=solveRide(soft)
 assert.ok(ride.hits.length&&ride.avoid.length)
 assert.ok(ride.hits.every(hit=>sim.impacts.has(hit.id)&&hit.impulse>0))
 assert.ok(ride.frames.flat().every(Number.isFinite))
 assert.deepEqual(ride.frames,solveRide(soft).frames)
 const peak=Math.max(...ride.frames.map(f=>f[2]))
 excursion.push(peak)
 let min=Infinity
 for(const [id,{start}] of sim.impacts){
  for(let i=start*2;i<252;i++){
   const t=i/240
   flight(18.04+t,cam,soft)
   deflect(id,t,p,q)
   p.multiplyScalar(.159).add(new V(9.23,3.34,-1.27))
   min=Math.min(min,cam.position.add(new V(...ride.frames[i])).distanceTo(p))
  }
 }
 console.log({soft,peak,min,hits:ride.hits.length})
 assert.ok(min>1.4)
}
assert.ok(excursion[0]>.35&&excursion[1]<excursion[0])
