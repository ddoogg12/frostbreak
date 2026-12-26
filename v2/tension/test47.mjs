import assert from 'node:assert/strict'
import {Group,PerspectiveCamera,Vector3} from 'three'
import {ice47} from './ice47.js'
import {bake} from './bake47.mjs'
import clips from './steps47.json' with {type:'json'}
import {fallTimes} from './switch46.js'
import {finaleCamera} from './encore45.js'
const root=new Group(),update=ice47(root),mesh=root.children[0],g=mesh.geometry
const cam=new PerspectiveCamera(60,16/9),v=new Vector3()
for(const [i,t] of fallTimes.entries()){
 const clip=bake(i)
 assert.deepEqual(clip,clips[i])
 let near=Infinity
 for(let k=0;k<120;k++){
  update(t+k/120)
  finaleCamera(t+k/120,cam,false)
  assert.ok(mesh.visible&&g.drawRange.count<=1800)
  const a=g.attributes.position
  for(let j=0;j<g.drawRange.count/36*8;j++){
   const d=v.fromBufferAttribute(a,j).distanceTo(cam.position)
   assert.ok(Number.isFinite(d))
   if(k>=22&&k<80)near=Math.min(near,d)
  }
 }
 console.log(i,near,clip.pairs)
 assert.ok(near<1.5)
}
update(0)
assert.ok(!mesh.visible)
