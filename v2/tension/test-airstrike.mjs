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
 assert.ok(soft?peak<.06:peak>.1&&peak<.35)
 const log=ride.hits.slice()
 ride.update(27,soft);ride.update(34.4,soft);assert.deepEqual(log,ride.hits)
}
