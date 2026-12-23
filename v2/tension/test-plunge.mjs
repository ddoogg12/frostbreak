import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {plunge} from './plunge.js'
const scene=new T.Scene(),cam=new T.PerspectiveCamera(78,16/9,.033,640)
const dive=plunge(scene,cam)
for(const soft of [false,true]){
 const pos=new T.Vector3()
 for(let i=0;i<=504;i++){
  const t=14.8+i/120
  const sea=dive(t,soft)!==scene
  assert.equal(sea,t>=15.12&&t<16.72)
  assert.ok(Number.isFinite(cam.quaternion.w)&&Number.isFinite(cam.position.y))
  if(i)assert.ok(cam.position.distanceTo(pos)<.45)
  pos.copy(cam.position)
 }
 assert.ok(pos.y>=37)
 for(const t of [15.12,16.72]){
  dive(t,soft)
  assert.ok(Math.abs(cam.position.y+1.12)<1e-6)
 }
 assert.equal(dive(0,soft),scene)
}
const wav=readFileSync(new URL('rumble.wav',import.meta.url))
assert.equal(wav.readUInt16LE(22),2)
assert.equal(wav.readUInt32LE(40)/wav.readUInt32LE(28),19)
console.log('Camera, crossings, motion reduction and 19s stereo track passed')
