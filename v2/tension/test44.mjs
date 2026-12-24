import assert from 'node:assert/strict'
import {Quaternion,Group,Bone} from 'three'
import {simulate} from './bake44.mjs'
import {ragdoll} from './rag43.js'
import baked from './flight44.json' with {type:'json'}
for(const key of ['cold','red']){
 const hot=key==='red',clip=simulate(hot),{frames,names}=clip
 assert.deepEqual(clip,baked[key])
 assert.equal(names.length,16)
 assert.ok(clip.self.length>0&&clip.cross.length>0&&clip.contact>=0&&clip.contact<.01&&clip.peak>0)
 assert.ok(clip.cross.includes(hot?"HandL/Skull":"Chest/WristR"))
 assert.equal(clip.counter.length,19)
 assert.equal(frames.length,61)
 assert.ok(clip.maxGap<.01)
 const rot=(f,j)=>new Quaternion().fromArray(frames[f],3+4*j).normalize()
 const angle=(f,j)=>rot(f,j).angleTo(rot(0,j))
 assert.ok(angle(3,hot?3:1)>angle(3,9))
 for(let j=0;j<16;j++){
  let peak=0
  for(let i=1;i<=60;i++){
   peak=Math.max(peak,angle(i,j))
   assert.ok(rot(i,j).angleTo(rot(i-1,j))<.45)
  }
  assert.ok(peak>.08&&angle(55,j)<peak*.4)
 }
 const dx=(frames[30][0]-frames[0][0])/10000
 assert.ok(dx*(hot?-1:1)>2)
 const root=new Group()
 for(const n of names){const b=new Bone();b.name=n;root.add(b)}
 const play=ragdoll(root,key)
 for(const t of [.4,.1,.7,.95,-1]){
  root.position.set(0,0,0);play(t)
  assert.ok(Number.isFinite(root.position.x))
 }
 assert.ok(root.children.every(b=>b.quaternion.w===1))
 console.log({key,dx,gap:clip.maxGap})
}
import {shield44,punch44} from './contact44.js'
import {contest} from './clash.js'
const group=new Group(),wall=shield44(group),ice=group.children[0]
wall(18.18)
assert.equal(ice.count,37)
const base=ice.instanceMatrix.array.slice()
wall(19.1)
assert.ok(ice.instanceMatrix.array.every(Number.isFinite))
assert.notDeepEqual(ice.instanceMatrix.array,base)
wall(20);assert.equal(ice.visible,false)
wall(18.18);assert.deepEqual(ice.instanceMatrix.array,base)
for(let i=0;i<=345;i++){
 const t=46.35+i/100,{x,sx}=punch44(t)
 assert.ok(Math.abs(x+1.305*sx-contest(t-46.35))<.001)
}
