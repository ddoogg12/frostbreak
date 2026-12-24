import * as T from 'three'
import assert from 'node:assert/strict'
import cache from './rupture40.json' with {type:'json'}
import {navigation,sample} from './fracture.js'
import {flight} from './front.js'
import {elevation} from './rise40.js'
const {parts,contacts}=cache
assert.equal(parts.length,99)
assert.ok(contacts>0)
const cam=new T.PerspectiveCamera(60,16/9,.033,640),p=new T.Vector3(),q=new T.Quaternion()
for(const [i,body] of parts.entries()){
 sample(i,0,p,q)
 assert.ok(p.distanceTo(new T.Vector3(...body.origin))<.01)
 sample(i,1.55,p,q)
 assert.ok(p.distanceTo(new T.Vector3(...body.origin))>1)
 assert.ok(Math.abs(q.length()-1)<1e-5)
}
for(const soft of [false,true]){
 const steer=navigation(soft)
 const clear=[Infinity,Infinity]
 for(let k=0;k<1104;k++){
  const t=k/120
  flight(49.8+t,cam,soft)
  for(let mode=0;mode<2;mode++){
   if(mode)steer(t,cam)
   for(const [i,{near,kind,size}] of parts.entries()){
    if(!near)continue
    sample(i,t,p,q).sub(cam.position)
    const d=kind==='ice'?p.length()-size[0]*.5:Math.hypot(...p.applyQuaternion(q.invert()).toArray().map((x,j)=>Math.max(0,Math.abs(x)-size[j]*.5)))
    clear[mode]=Math.min(clear[mode],d)
   }
  }
  if(t>1.15){
   cam.updateMatrixWorld()
   const at=49.8+t
   // On each pass the lens follows the near fighter instead of empty space.
   const near=soft?0:Math.abs(at-53.66)<.21?1.51:Math.abs(at-56.1)<.21?-1.51:0
   p.set(.5+near,1.4+elevation(at),58).project(cam)
   assert.ok(Math.abs(p.x)<.84&&Math.abs(p.y)<.8&&p.z<1)
  }
 }
 console.log({soft,clear})
 assert.ok(clear[0]<.26&&clear[1]>.44&&clear[1]<1)
}
