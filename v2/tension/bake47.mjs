// Frozen meteor: pre-cut convex cells, spring support until push-off.
import C from './cannon.cjs'
import fs from 'node:fs'
import {foot47,fallTimes} from './switch46.js'
const V=C.Vec3, faces=[[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]
export function bake(i){
 let seed=479+i
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const w=new C.World({gravity:new V(0,-12,0)})
 w.solver.iterations=14
 w.defaultContactMaterial.restitution=.23
 const grid=Array.from({length:36},(_,j)=>{
  const x=(j%6-2.5)*.36,z=(Math.floor(j/6)-2.5)*.34
  return new V(x*(1-.29*z*z)+.123*(rand()-.5),0,z*(1-.29*x*x)+.123*(rand()-.5))
 })
 const pieces=[],feet=[],cells=[]
 for(let j=0;j<30;j++){
  if(j%6===5)continue
  const top=[j,j+1,j+7,j+6].map(k=>grid[k]),p=top.reduce((a,b)=>a.vadd(b),new V()).scale(.25)
  const r=p.length(),h=.3-.19*r+.24*rand()
  p.y=-h/2
  const verts=top.map(v=>v.vsub(p))
  const tip=verts[j%4],scale=.08+.26*rand()
  verts.push(...verts.map(v=>new V(v.x*scale+tip.x*.32,-h/2,v.z*scale+tip.z*.32)))
  const body=new C.Body({mass:2*h,position:p,shape:new C.ConvexPolyhedron({vertices:verts.map(v=>v.scale(.99)),faces})})
  w.addBody(body)
  pieces.push({body,p,r,delay:rand()*.026})
  cells.push(verts.flatMap(v=>v.toArray()))
 }
 for(const side of [-1,1]){
  const b=new C.Body({type:C.Body.KINEMATIC,shape:new C.Box(new V(.103,.065,.16))})
  b.position.copy(foot47(new V(),i,side,0));b.position.y+=.001
  feet.push(b);w.addBody(b)
 }
 let load=0,pairs=0
 const frames=[]
 for(let n=0;n<=240;n++){
  const t=n/240
  if(n%4===0)for(const {body:b} of pieces)frames.push(...b.position.toArray().map(x=>Math.round(x*2500)),...b.quaternion.toArray().map(x=>Math.round(x*32767)))
  for(let k=0;k<2;k++){
   const b=feet[k]
   foot47(new V(),i,k*2-1,t+1/240).vsub(b.position).scale(240,b.velocity)
  }
  for(const a of pieces){
   const {body:b,p,r}=a
   if(!a.free&&load>0&&t>=.125+a.delay+.025*r){
    a.free=true
    // Stylized release of stored energy, with the outer lip kicked up.
    const s=Math.min(1.25,.74+load*.013)
    b.applyImpulse(new V(p.x*(3+rand()*4),r>.45?3.5+rand()*4:-1-rand()*2,p.z*(4+rand()*4)).scale(s*b.mass),new V(.04*rand(),.065,.045))
   }
   if(!a.free){
    const f=p.vsub(b.position).scale(760).vsub(b.velocity.scale(24))
    f.y+=12*b.mass
    b.applyForce(f)
    b.angularVelocity.scale(.76,b.angularVelocity)
   }
  }
  w.step(1/240)
  for(const c of w.contacts){
   if(feet.includes(c.bi)||feet.includes(c.bj))load+=Math.abs(c.multiplier)/240
   else pairs++
  }
 }
 if(!load||!pairs||pieces.some(a=>!a.free)||!frames.every(x=>Number.isFinite(x)&&Math.abs(x)<=32767))throw Error('invalid fracture')
 return {cells,frames:Buffer.from(Int16Array.from(frames).buffer).toString('base64'),load,pairs}
}
if(process.argv[1]?.endsWith('bake47.mjs')){
 const data=fallTimes.map((_,i)=>bake(i))
 console.log(data.map(({load,pairs})=>({load,pairs})))
 fs.writeFileSync('steps47.json',JSON.stringify(data))
}
