import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import * as T from 'three'
import {ejecta} from './fissure.js'
import {flight} from './front.js'
import {waveHit} from './phase.js'
const raw=gunzipSync(readFileSync(new URL('./flashboil.gz',import.meta.url)))
const data=raw.subarray(17*48**3+121*3072)
assert.equal(data.length,121*4096)
function mean(t,c){
 let v=0
 for(let k=0;k<1024;k++)v+=data[Math.round(t*20)*4096+4*k+c]
 return v/1024/255
}
assert.ok(mean(4,0)>.5&&mean(4,0)>mean(3.1,0)&&mean(4.2,0)<.2)
assert.ok(mean(4,2)>.3&&mean(4,1)<.1&&mean(4.2,1)>.85)
const drops=ejecta(data,waveHit),cam=new T.PerspectiveCamera(),p=new T.Vector3()
const near=[]
for(const {start,speed,delay} of drops){
 assert.ok(delay>=4&&delay<4.55&&speed.length()<18)
 let min=Infinity
 for(let i=0;i<135;i++){
  const t=i/120
  flight(waveHit+delay+t,cam,false)
  p.copy(start).addScaledVector(speed,t);p.y-=4.905*t*t
  min=Math.min(min,p.distanceTo(cam.position))
 }
 if(min<.5)near.push(min)
}
console.log({drops:drops.length,near,solid:mean(4,0),damage:mean(4.2,1)})
assert.ok(near.length>=5)
