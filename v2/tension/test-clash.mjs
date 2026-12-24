import * as T from 'three'
import assert from 'node:assert/strict'
import {flight} from './front.js'
import {lightning,contest,flash} from './clash.js'
const root=new T.Group(),render=lightning(root),mesh=root.children[0]
assert.equal(root.children.length,1)
for(const [time,sign] of [[.79,-1],[1.61,1],[2.32,-1],[2.9,1]]){
 assert.ok(contest(time)*sign>2)
 assert.equal(flash(time),1)
}
for(const a of [-.1,.04,.79,2.01,3.65,4,.12]){
 render(a,contest(a),.8,false)
 assert.equal(mesh.visible,a>=0&&a<3.93)
 if(mesh.visible){
  const g=mesh.geometry
  assert.equal(g.drawRange.count,15*21*6)
  assert.ok(g.drawRange.count<=g.index.count)
  assert.ok(g.attributes.position.array.every(Number.isFinite))
  assert.equal(g.attributes.position.updateRanges.length,1)
 }
}
for(const aspect of [16/9,390/844]){
 const cam=new T.PerspectiveCamera(60,aspect,.033,640)
 const z=(t,soft)=>{flight(t,cam,soft);return cam.position.z}
 for(const soft of [false,true]){
  const recoil=z(49.8,soft)-z(50.47,soft)
  assert.ok(soft?recoil>5&&recoil<7:recoil>10)
  assert.ok(z(51.93,soft)>62)
  for(let i=0;i<414;i++){
   const t=46.35+i/120
   flight(t,cam,soft);cam.updateMatrixWorld()
   const p=new T.Vector3(contest(t-46.35),11,62).project(cam)
   assert.ok(Math.abs(p.x)<.7&&Math.abs(p.y)<.55&&p.z<1)
  }
 }
}
