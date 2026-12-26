import assert from 'node:assert/strict'
import {rider67} from './rider67.js'
function duel(hz,hot){
 const r=rider67(),s={t:.2,origin:{x:.2,y:.4,z:-2},distance:2,force:1,side:1,hot}
 assert.equal(r.parts.length,15)
 assert.equal(r.parts[0].world.constraints.length,14)
 let min=0,max=0,peak=0,error=0
 const stages=new Set()
 for(let i=0;i<=hz*3;i++){
  const t=i/hz,o=r.advance(t,t>=s.t?s:null,null,1)
  assert(Object.values(o).every(Number.isFinite))
  min=Math.min(o.y,min);max=Math.max(o.y,max);peak=Math.max(peak,o.z)
  stages.add(o.stage)
  for(const c of r.parts[0].world.constraints){
   const a=c.bodyA.pointToWorldFrame(c.pivotA),b=c.bodyB.pointToWorldFrame(c.pivotB)
   error=Math.max(error,a.distanceTo(b))
  }
 }
 assert.equal(stages.size,4)
 assert(min<-1&&max>1.6&&peak>1)
 assert(error<.07)
 assert(r.debris.state.hits>0)
 assert.equal(r.debris.state.hot,hot)
 assert(r.debris.pool.every(b=>!b.world))
 assert.equal(r.parts[0].world.bodies.length,15)
 r.reset();assert.equal(r.debris.state.hits,0)
 return [min,max,peak,error]
}
const a=duel(60,true)
for(const rate of [30,120]){
 const b=duel(rate,false)
 assert(Math.abs(a[0]-b[0])<.08)
}
console.log('Drop, ascent, recoil and max joint separation (m)',a)
