import assert from 'node:assert/strict'
import {PerspectiveCamera} from 'three'
import {contacts,recoil59} from './contact59.js'
import {flight} from './front.js'
for(const aspect of [16/9,390/844]){
 const cam=new PerspectiveCamera(55,aspect)
 for(const {time,origin} of contacts){
  flight(time,cam,false)
  cam.updateMatrixWorld()
  const p=origin.clone().project(cam)
  assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1&&p.z<1&&p.z>0,JSON.stringify({time,aspect,p}))
  const before=cam.position.clone()
  recoil59(time+.15,cam,true)
  assert.ok(cam.position.equals(before))
  recoil59(time+.15,cam,false)
  assert.ok(cam.position.distanceTo(before)>.12)
  flight(time+.18,cam,false)
  const target=cam.position.clone()
  flight(time+.46,cam,false)
  flight(time+.18,cam,false)
  assert.ok(cam.position.distanceTo(target)<1e-8)
 }
}
