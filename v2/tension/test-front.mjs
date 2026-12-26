import * as T from 'three'
import {flight,freezeRadius,front} from './front.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const wav=readFileSync(new URL('front.wav',import.meta.url))
assert.equal(wav.readUInt32LE(40)/wav.readUInt32LE(28),80)
const cam=new T.PerspectiveCamera(),q=new T.Quaternion(),v=new T.Vector3()
for(const soft of [false,true]){
 let speed=0,turn=0,when=0
 for(let i=0;i<=9600;i++){
  const t=rideTime(i/120)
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
assert.notEqual(ship.rotation.z,a);assert.equal(ship.material,original)
play(12);const y=ship.position.y,r=ship.rotation.z;play(18)
assert.notEqual(ship.position.y,y);assert.notEqual(ship.rotation.z,r)
play(8);assert.equal(ship.rotation.z,a)
play(-1);assert.equal(ship.material,original)
assert.equal(freezeRadius(6),0)

import {rideTime} from './phase.js'
import {hits} from './sky.js'
for(const [t,x,y,z] of hits){
 flight(t,cam,false);cam.updateMatrixWorld()
 const hit=new T.Vector3(x,y,z).project(cam)
 assert.ok(Math.abs(hit.x)<.13 && Math.abs(hit.y)<.13 && hit.z<1)
}
flight(49.8,cam,false);const start=cam.position.clone()
flight(50.6,cam,false);assert.ok(start.z-cam.position.z>5)
flight(52.93,cam,false);assert.ok(cam.position.y-start.y>37)

import {gunzipSync} from 'node:zlib'
import {volume} from './volume.js'
const cache=gunzipSync(readFileSync(new URL('steam.gz',import.meta.url)))
assert.equal(cache.length,14*64**3)
const root=new T.Group(),fog=volume(root,Uint8Array.from(cache).buffer)
const box=root.children[0],uniform=box.material.uniforms
for(const age of [0,.07,.35,1,2,3.2,4.5,1,0]){
 fog(age)
 assert.equal(box.visible,age>0&&age<1.97)
 if(!box.visible)continue
 assert.equal(uniform.b.index,uniform.a.index+1)
 for(const slot of [uniform.a,uniform.b]){
  const data=slot.value.image.data
  assert.equal(data.byteOffset,slot.index*64**3)
  assert.ok(data.some(x=>x>0))
 }
}
const mesh=readFileSync(new URL('gauntlet.bin',import.meta.url)),count=mesh.readUInt32LE(0)
assert.ok(count>1000&&count<65536)
assert.equal((mesh.length-4-count*6)%6,0)
for(let i=4+count*6;i<mesh.length;i+=2)assert.ok(mesh.readUInt16LE(i)<count)

import {contest} from './sky.js'
assert.ok(contest(.79)<-2 && contest(1.61)>2 && contest(2.32)<-1)
assert.ok(Math.abs(contest(3.45))<1e-5)
const jets=gunzipSync(readFileSync(new URL('contact.gz',import.meta.url)))
assert.equal(jets.length,18*36**3)
const pressure=new T.Group(),playJet=volume(pressure,Uint8Array.from(jets).buffer,true)
for(const t of [.03,1.61,3.41,.79,3.75]){
 playJet(t,contest(t),.82)
 const m=pressure.children[0]
 assert.equal(m.visible,t<3.64)
 if(m.visible){
  assert.equal(m.position.x,contest(t))
  assert.ok(m.material.uniforms.b.index<18)
 }
}
const boil=gunzipSync(readFileSync(new URL('boil.gz',import.meta.url)))
const stride=count+27*24
assert.equal(boil.length,49*stride)
assert.ok(boil.subarray(7*stride,7*stride+24*10).some(x=>x>128))
assert.ok(boil.subarray(7*stride+27*24,8*stride).every(x=>x===0))
assert.ok(boil.subarray(25*stride+27*24,26*stride).some(x=>x>128))
