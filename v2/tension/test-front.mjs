import * as T from 'three'
import {flight,freezeRadius,front} from './front.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const wav=readFileSync(new URL('front.wav',import.meta.url))
assert.equal(wav.readUInt32LE(40)/wav.readUInt32LE(28),42)
const cam=new T.PerspectiveCamera(),q=new T.Quaternion(),v=new T.Vector3()
for(const soft of [false,true]){
 let speed=0,turn=0,when=0
 for(let i=0;i<=5040;i++){
  const t=i/120
  flight(t,cam,soft)
  if(i){
   speed=Math.max(speed,cam.position.distanceTo(v))
   if(q.angleTo(cam.quaternion)>turn){turn=q.angleTo(cam.quaternion);when=t}
  }
  q.copy(cam.quaternion);v.copy(cam.position)
 }
 assert.ok(speed<.31&&turn<.08)
 console.log({soft,speed,turn,when})
}
const scene=new T.Scene(),port=new T.Group(),water=new T.Group()
for(let i=0;i<4;i++){
 const m=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial())
 m.position.set(18+i*5,0,16);port.add(m)
}
const original=port.children[0].material
port.add(new T.Mesh(new T.IcosahedronGeometry(),original))
water.add(new T.Group(),new T.Mesh(new T.PlaneGeometry(),new T.ShaderMaterial()))
const play=front(scene,port,water),ship=port.children[0]
play(8);const a=ship.rotation.z;play(9)
assert.notEqual(ship.rotation.z,a);assert.notEqual(ship.material,original)
play(12);const y=ship.position.y,r=ship.rotation.z;play(18)
assert.equal(ship.position.y,y);assert.equal(ship.rotation.z,r)
play(8);assert.equal(ship.rotation.z,a)
play(-1);assert.equal(ship.material,original)
assert.equal(freezeRadius(6),0)

import {hits} from './sky.js'
for(const [t,x,y,z] of hits){
 flight(t,cam,false);cam.updateMatrixWorld()
 const hit=new T.Vector3(x,y,z).project(cam)
 assert.ok(Math.abs(hit.x)<.13 && Math.abs(hit.y)<.13 && hit.z<1)
}
flight(36.8,cam,false);const start=cam.position.clone()
flight(37.6,cam,false);assert.ok(start.z-cam.position.z>5)
flight(40.5,cam,false);assert.ok(cam.position.y-start.y>37)
