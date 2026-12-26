import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3,Quaternion} from 'three'
import {flight} from './front.js'
import {pose45,beats} from './encore45.js'
for(const aspect of [390/844,16/9])for(const soft of [false,true]){
 const c=new PerspectiveCamera(60,aspect,.033,640),v=new Vector3(),q=new Quaternion()
 let speed=0,turn=0
 for(let i=-1;i<=1680;i++){
  const t=i/120
  flight(59+t,c,soft)
  if(i>=0){
   speed=Math.max(speed,c.position.distanceTo(v))
   turn=Math.max(turn,c.quaternion.angleTo(q))
   const p=pose45(t)
   assert.ok(Object.values(p).every(Number.isFinite))
   assert.ok(p.fire>=0&&p.fire<5&&p.ice>=0&&p.ice<5)
  }
  q.copy(c.quaternion);v.copy(c.position)
 }
 assert.ok(speed<.31&&turn<.08)
 console.log({aspect,soft,speed,turn})
}
for(const t of beats.slice(0,3))assert.equal(pose45(t).block,1)
assert.equal(pose45(3.8).bind,1)
assert.equal(pose45(5.18).rush,1)
assert.equal(pose45(6.23).hook,1)
assert.equal(pose45(12.18).lock,1)
