import assert from 'node:assert/strict'
import clips from './impact60.json' with {type:'json'}
import old from './impact54.json' with {type:'json'}
import {impact54} from './impact54.js'
import {Object3D} from 'three'
for(const [name,c] of Object.entries(clips)){
 const travel=Buffer.from(c.travel,'base64')
 assert.equal(travel.length,1321*6)
 const x=t=>travel.readInt16LE(6*Math.round((t-51)*60))/24000
 const row=(clip,k)=>{
  const i=clip.times.indexOf(k)
  return i<0?null:Buffer.from(clip.stream,'base64').subarray(i*144,(i+1)*144)
 }
 for(const t of [53.03,54.22,55.38,57.03,64.18,65.23,71.18,72.04]){
  const k=Math.floor((t-51)*60)
  for(const f of [k,k+1]){
   assert.deepEqual(row(c,f),row(old[name],f))
   assert.equal(travel.readIntLE(f*6,6),0)
  }
 }
 const sign=name==='Kuzan'?1:-1
 assert.ok(sign*x(56.82)>.2)
 assert.ok(sign*x(57.17)>.065)
 assert.ok(Math.abs(x(56.93)-x(57.01))>Math.abs(x(56.82)-x(56.90)))
}
function rig(clip){
 const root=new Object3D()
 for(const name of clip.names){const j=new Object3D();j.name=name;root.add(j)}
 return root
}
const a=rig(clips.Kuzan),b=rig(clips.Akainu),layer=impact54(a,b)
for(const t of [56.83,57.15,65.13,65.32,71.01,72.32,53.12,56.83]){
 layer.apply(t)
 assert.ok(a.position.length()+b.position.length()>0)
 layer.reset()
 for(const root of [a,b]){
  assert.equal(root.position.length(),0)
  for(const j of root.children)assert.equal(j.quaternion.w,1)
 }
}
