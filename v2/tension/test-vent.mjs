import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import * as T from 'three'
import {vent,shellGrid,debris} from './vent.js'
import {flight} from './front.js'
import {waveHit} from './phase.js'
const bytes=gunzipSync(readFileSync(new URL('./flashboil.gz',import.meta.url))).buffer
const grid=shellGrid(bytes),cells=debris(grid,waveHit)
const melt=t=>{
 let sum=0
 for(let i=0;i<1024;i++)sum+=grid[3072*Math.round(t*20)+3*i]/255
 return sum/1024
}
assert.ok(melt(0)===0&&melt(2)<.1&&melt(3)<melt(3.5)&&melt(3.5)<melt(4)&&melt(4)<.95)
const counts=Array.from({length:17},(_,i)=>new Uint8Array(bytes,48**3*i,48**3).filter(x=>x>31).length)
// V32 vents earlier. Require growth, a strong peak at the shout, then dissipation.
const peak=Math.max(...counts)
assert.ok(counts[6]>counts[0]&&peak>25000&&counts.indexOf(peak)>=6&&counts.indexOf(peak)<=12&&counts[16]<.1*peak)
const cam=new T.PerspectiveCamera(),p=new T.Vector3()
const near=[]
for(const {start,speed,delay,solid} of cells){
 if(solid<.1)continue
 let min=Infinity
 for(let i=0;i<120;i++){
  const t=i/120
  flight(waveHit+delay+t,cam,false)
  p.copy(start).addScaledVector(speed,t);p.y-=4.905*t*t
  min=Math.min(min,p.distanceTo(cam.position))
 }
 if(min<.5)near.push(min)
}
assert.ok(near.length>=4)
const scene=new T.Scene(),plume=vent(scene,bytes,waveHit)
plume.draw(4.6)
const [cloud,shards]=scene.children
assert.ok(cloud.visible&&shards.visible&&shards.count>20)
const saved=shards.instanceMatrix.array.slice(0,shards.count*16)
plume.draw(-1);assert.ok(!cloud.visible&&!shards.visible)
plume.draw(4.6);assert.deepEqual(shards.instanceMatrix.array.slice(0,shards.count*16),saved)
console.log({melt:[3,3.5,4].map(melt),near,counts})
