import assert from 'node:assert/strict'
import clips from './combo66.json' with {type:'json'}
import {passes66} from './ride66.js'
import {battle65} from './combat65.js'
for(const clip of Object.values(clips)){
 const buf=Buffer.from(clip.stream,'base64')
 assert.equal(buf.length,244*18*8)
 let peak=0
 for(let frame=0;frame<244;frame++)for(let j=0;j<18;j++){
  const offset=8*(frame*18+j)
  const q=[0,2,4,6].map(i=>buf.readInt16LE(offset+i)/32766)
  assert(Math.abs(Math.hypot(...q)-1)<.0001)
  if(frame%61===0||frame%61===60)assert(q[3]>.99999)
  if(frame%61){
   const step=Math.hypot(...q.map((n,i)=>n-buf.readInt16LE(offset+2*i-144)/32766))
   peak=Math.max(peak,step)
  }
 }
 assert(peak<.05&&peak>.001)
}
let total=0
for(let i=1;i<=100;i++){
 const sim=battle65(17097*i)
 const log=sim.advance(80).log
 const flights=log.filter(e=>passes66(log,e.t).pass===e)
 assert(flights.length>=4)
 for(const e of flights){
  assert(e.launch>e.t&&e.launch<e.at)
  assert.equal(passes66(log,e.launch).pass,e)
  assert.equal(passes66(log,e.at+1.41).side,-passes66(log,e.t).side)
  total++
 }
}
console.log(total,'flight paths in 100 fights')
