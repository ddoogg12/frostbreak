import assert from 'node:assert/strict'
import {rider67,approach67} from './rider67.js'
import {battle65} from './combat65.js'
import {passes66} from './ride66.js'
function run(hz,side=1,distance=2){
 const r=rider67(),trace=[]
 for(let i=0;i<=hz*3;i++){
  const t=i/hz
  const o=r.advance(t,t>=.2?{t:.2,side,force:1,distance}:null,null,1)
  assert(Object.values(o).every(Number.isFinite))
  if(i%(hz/10)===0)trace.push({...o})
 }
 assert.equal(trace.at(-1).stage,0)
 assert(trace.at(-1).speed<.08)
 assert.equal(r.advance(0,null,null).z,0)
 return trace
}
const a=run(60),b=run(30),c=run(120),left=run(60,-1),far=run(60,1,22)
for(let i=0;i<a.length;i++){
 for(const v of [b,c])for(const prop of ['x','y','z','roll'])assert(Math.abs(a[i][prop]-v[i][prop])<.0001)
}
assert(a[4].z>1&&a[4].y<0&&a[8].y>1)
assert(a[4].roll*left[4].roll<0)
assert(far[4].z<a[4].z*.4)
const near=approach67({x:-1,y:0,z:0},{x:1,y:0,z:0},.4,{x:0,y:-.5,z:0},{})
assert(near.clearance<0&&near.y<0)
const r=rider67()
r.advance(0,null,null)
assert(r.advance(.05,null,near).y<0)
assert.notEqual(r.parts[0].velocity.y,r.parts[2].velocity.y)
let n=0
for(let i=0;i<100;i++){
 const log=battle65(i*17097).advance(80).log
 const passes=log.filter(e=>['cross','eruption'].includes(e.name)&&passes66(log,e.t).pass===e)
 assert(passes.length>0);n+=passes.length
}
console.log(n,'magma passes; 30/60/120 Hz and shock response OK')
