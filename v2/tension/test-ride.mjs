import assert from 'node:assert/strict'
import {ridePhysics,course} from './rider.js'
import {Vector3} from 'three'
function play(sim,hz){
 const pos=new Vector3()
 let retreat=0,last=0
 for(let i=0;i<=1.5*hz;i++){
  const t=i/hz,r=sim(t)
  course(t,pos).add(r.offset)
  retreat=Math.max(retreat,last-pos.z);last=pos.z
  assert.ok(Number.isFinite(pos.y))
 }
 const {peak,minGap,hits,rawGap}=sim(1.5)
 assert.ok(minGap>.1 && rawGap<0)
 return {peak,minGap,hits,retreat}
}
const empty=play(ridePhysics(()=>{},{empty:true}),60)
assert.equal(empty.hits,0);assert.equal(empty.peak,0)
const sim=ridePhysics()
for(const fps of [30,60,120,60]){
 const r=play(sim,fps)
 console.log(fps,r)
 assert.ok(r.peak>.85&&r.hits&&r.retreat>0)
}
const a=sim(.61).offset.clone()
sim(1.21);sim(.15)
assert.ok(a.distanceTo(sim(.61).offset)<1e-5)
