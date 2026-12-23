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

// Stepping, scrubbing and replay must agree on dynamic fracture and near misses.
function shatter(sim,hz){
 const pos=new Vector3()
 let nearest=Infinity
 for(let i=0;i<=hz;i++){
  const t=i/hz,r=sim(t)
  course(t,pos).add(r.offset)
  for(const p of r.planks)if(p.live&&p.fromDeck){
   nearest=Math.min(nearest,pos.distanceTo(p.body.position))
  }
 }
 const {boards,splits,thud,planks,hits}=sim(1)
 assert.equal(boards,12)
 assert.ok(thud>.48&&thud<.56&&splits>0&&nearest<1)
 assert.ok(planks.some(p=>p.depth===2&&p.live))
 assert.ok(planks.some(p=>p.fromDeck&&p.spent))
 const mass=planks.reduce((n,p)=>n+(p.live?p.body.mass:0),0)
 const start=planks.reduce((n,p)=>n+(p.deck||p.initial?p.body.mass:0),0)
 assert.ok(Math.abs(mass-start)<1e-6)
 return {boards,splits,thud,hits}
}
const result=shatter(sim,120)
console.log(result)
for(const hz of [30,60,120])assert.deepEqual(shatter(sim,hz),result)

// The crew must stay attached at the joints during board release and contact.
function checkCrew(sim,hz){
 const eye=new Vector3()
 let gap=Infinity,error=0
 for(let i=0;i<=hz;i++){
  const t=i/hz,r=sim(t)
  course(t,eye).add(r.offset)
  assert.equal(r.crew.length,5)
  for(const g of r.crew){
   if(t<.5)assert.ok(!g.free)
   if(t>.6)assert.ok(g.free)
   if(!g.free)continue
   assert.equal(g.parts.length,11)
   assert.equal(g.joints.length,10)
   for(const {body} of g.parts)gap=Math.min(gap,eye.distanceTo(body.position))
   for(const j of g.joints){
    const a=j.bodyA.pointToWorldFrame(j.pivotA),b=j.bodyB.pointToWorldFrame(j.pivotB)
    error=Math.max(error,a.distanceTo(b))
   }
  }
 }
 const {woodContacts,crewHits}=sim(1)
 assert.ok(error<.07&&gap<.8&&woodContacts>0&&crewHits>0)
 return {woodContacts,crewHits}
}
const contacts=checkCrew(sim,120)
console.log(contacts)
for(const fps of [30,60,120])assert.deepEqual(checkCrew(sim,fps),contacts)
