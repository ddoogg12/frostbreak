import assert from 'node:assert/strict'
import * as T from 'three'
import {plunge} from './plunge.js'
import {mastAt,plankAt,rollAngle} from './barrel.js'
const p=new T.Vector3(),q=new T.Quaternion(),local=new T.Vector3()
for(const soft of [false,true]){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(),run=plunge(scene,cam)
 const gaps=[Infinity,Infinity,Infinity],times=[]
 let prev=new T.Quaternion(),step=0
 for(let i=0;i<=480;i++){
  const t=17+i/240
  run(t,soft)
  if(i)step=Math.max(step,prev.angleTo(cam.quaternion))
  prev.copy(cam.quaternion)
  for(let k=0;k<3;k++){
   if(!k)mastAt(t,p,q)
   else if(t>=17.81)plankAt(t,k-1,p,q)
   else continue
   local.subVectors(cam.position,p).applyQuaternion(q.invert())
   const gap=k?Math.hypot(Math.max(0,Math.abs(local.x)-.165),Math.max(0,Math.abs(local.y)-(k===1?.9:1.1)),Math.max(0,Math.abs(local.z)-.095)):
    Math.hypot(local.x,Math.max(0,Math.abs(local.y)-7.05),local.z)-.415
   if(gap<gaps[k]){gaps[k]=gap;times[k]=t}
  }
 }
 assert.ok(gaps.every(g=>g>.45&&g<1))
 assert.ok(step<.05)
 const end=cam.quaternion.clone()
 run(17.41,soft);run(19,soft)
 assert.ok(end.angleTo(cam.quaternion)<1e-6)
 console.log({soft,gaps,times,step})
 assert.equal(rollAngle(19,soft),soft?0:2*Math.PI)
}
