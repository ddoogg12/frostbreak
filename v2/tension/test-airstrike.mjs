import {airstrike,sweep} from './airstrike.js'
import {flight} from './front.js'
import * as T from 'three'
import assert from 'node:assert/strict'
const V=T.Vector3
assert.equal(sweep(new V(-3,0,0),new V(6,0,0),1),1/3)
assert.equal(sweep(new V(-3,1.1,0),new V(6,0,0),1),-1)
for(const soft of [false,true]){
 const ride=airstrike(),cam=new T.PerspectiveCamera(),pos=new V()
 let peak=0
 for(let i=2698;i<=3440;i++){
  const t=i/100
  ride.update(t,soft)
  flight(t,cam,soft);pos.copy(cam.position);ride.react(t,cam)
  peak=Math.max(peak,pos.distanceTo(cam.position))
 }
 console.log({soft,gap:ride.gap,peak,hits:ride.hits.length})
 assert.deepEqual(ride.hits.map(h=>h.k),[0,1,2,3,4])
 assert.ok(ride.gap>0&&ride.gap<.21)
 assert.ok(peak>.35&&peak<.65)
 assert.ok(soft?ride.stats.bank<.08:ride.stats.bank>.26&&ride.stats.bank<.7)
 assert.ok(ride.stats.fist>0&&ride.stats.fist<.18&&ride.stats.ice>0)
 // Same launches and nominal rail without the steering force must lead to contact.
 const straight=airstrike(false)
 straight.update(34.4,soft)
 assert.ok(straight.hits.some(h=>h.i===1)&&straight.stats.fist<0)
 const steady=airstrike(true,0)
 steady.update(31.41,soft)
 const struck=airstrike()
 struck.update(31.41,soft)
 assert.ok(steady.avoidance.distanceTo(struck.avoidance)>.001)
 
 const log=ride.hits.slice()
 ride.update(27,soft);ride.update(34.4,soft);assert.deepEqual(log,ride.hits)
}
