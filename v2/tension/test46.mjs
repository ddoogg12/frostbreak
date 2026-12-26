import assert from 'node:assert/strict'
import {Quaternion,Vector3} from 'three'
import {simulate} from './bake44.mjs'
import clips from './flight46.json' with {type:'json'}
import {clip46,steps46} from './switch46.js'
import {pose45} from './encore45.js'
for(const mode of ['upper','slam']){
 const upper=mode==='upper',hit=upper?6.23:12.18
 const data=simulate(upper,mode)
 delete data.counter
 assert.deepEqual(data,clips[mode])
 assert.ok(data.cross.includes(upper?'HandL/Skull':'HandL/WristR'))
 assert.ok(data.peak>0&&data.maxGap<.01&&data.self.length>0)
 for(const key of ['red','cold']){
  const {frames}=clip46(key,hit)
  assert.equal(frames.length,61)
  for(const f of frames){
   assert.equal(f.length,67)
   for(let j=3;j<67;j+=4)assert.ok(Math.abs(new Quaternion().fromArray(f,j).length()/32767-1)<.0001)
  }
  assert.equal(clip46(key,hit+1),null)
 }
 if(upper){
  const q=(i,j)=>new Quaternion().fromArray(data.frames[i],3+4*j).normalize()
  const angle=(i,j)=>q(0,j).angleTo(q(i,j))
  assert.ok(angle(3,3)>angle(3,1)&&angle(3,1)>angle(3,0))
  assert.ok(angle(6,3)>.7&&angle(36,3)<.16)
  assert.ok((data.frames[60][1]-data.frames[0][1])/10000>4.9)
 }
 console.log(mode,data.cross,data.maxGap)
}
import {Object3D} from 'three'
const obj=new Object3D(),meteor={},cuff={},chip={},trace={}
const draw=steps46({obj,meteor,cuff,chip,trace,put(m,x,y,z){
 m.count++
 assert.ok([x,y,z,...obj.position.toArray(),...obj.quaternion.toArray()].every(Number.isFinite))
}})
for(let i=740;i<1200;i++){
 const t=i/100
 for(const m of [meteor,cuff,chip,trace])m.count=0
 draw(t,new Vector3(-3,7,58),new Vector3(1,1,58))
 assert.ok(meteor.count<=3&&cuff.count<=126&&chip.count<=600&&trace.count<=6)
}
for(const t of [8.82,9.51,10.18])assert.ok(Math.abs(pose45(t).cy-.93*Math.floor(t-8.4+.5))<.01)
