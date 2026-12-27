// Active ragdoll in a translating flight frame. The AI owns contact decisions.
// Body centres lie halfway down each bone. Motors chase the animated pose;
// the centre of mass is free to travel until the recovery controller engages.
import {World,Body,Vec3,Sphere,PointToPointConstraint} from 'cannon-es'
import {Quaternion,Vector3,MathUtils} from 'three'
const S=MathUtils.smoothstep,dt=1/120
const parent=[-1,0,1,2,1,4,5,6,0,8,9,1,11,12,13,0,15,16]
const child=[-1,2,3,-1,5,6,7,-1,9,10,-1,12,13,14,-1,16,17,-1]
const kg=[14,22,2,6,2,3,2,1,9,4,1.4,2,3,2,1,9,4,1.4]
const radii=[.19,.24,.092,.14,.09,.13,.11,.085,.19,.17,.09,.09,.13,.11,.085,.19,.17,.09]
const names=[
 'Hips Chest Neck Head ClavicleL UpperArmL ForearmL HandL UpperLegL LowerLegL FootL ClavicleR UpperArmR ForearmR HandR UpperLegR LowerLegR FootR',
 'Pelvis Torso Neck Skull ShoulderL ArmL ElbowL WristL ThighL ShinL BootL ShoulderR ArmR ElbowR WristR ThighR ShinR BootR'
]
export function body80(actor,hot){
 const world=new World()
 world.solver.iterations=7
 const nodes=names[hot].split(' ').map(n=>actor.bones[n])
 const mass=hot?1.22:1
 const bodies=nodes.map((bone,i)=>{
  const b=new Body({mass:kg[i]*mass,shape:new Sphere(radii[i]),collisionFilterMask:0,angularDamping:.12,linearDamping:.01})
  world.addBody(b)
  b.goal=new Quaternion();b.local=new Vector3();b.rest=new Vector3();b.render=new Quaternion()
  if(child[i]>=0)b.local.copy(nodes[child[i]].position).multiplyScalar(.5)
  return b
 })
 let total=0
 for(let i=0;i<bodies.length;i++){
  const p=parent[i],b=bodies[i]
  total+=b.mass
  if(p<0)continue
  const a=bodies[p],v=nodes[i].position
  world.addConstraint(new PointToPointConstraint(a,new Vec3(v.x-a.local.x,v.y-a.local.y,v.z-a.local.z),b,new Vec3(-b.local.x,-b.local.y,-b.local.z),12000))
 }
 const origin=new Vector3(),mean=new Vector3(),offset=new Vector3(),vel=new Vector3(),temp=new Vector3()
 const q=new Quaternion(),rot=new Quaternion(),rootQ=new Quaternion()
 const pulse=new Vec3(),point=new Vec3()
 let slipAt=-10,frame=-1,stamp=-10,force=0,side=0,count=0
 function capture(){
  const pelvis=nodes[0]
  pelvis.parent.getWorldQuaternion(rootQ)
  for(let i=0;i<nodes.length;i++){
   const p=parent[i],b=bodies[i]
   const base=p<0?rootQ:bodies[p].goal
   b.goal.multiplyQuaternions(base,nodes[i].quaternion)
   if(p<0)b.rest.set(0,0,0)
   else b.rest.copy(nodes[i].position).applyQuaternion(base).add(bodies[p].rest)
  }
  mean.set(0,0,0)
  for(const b of bodies){
   b.rest.add(temp.copy(b.local).applyQuaternion(b.goal))
   mean.addScaledVector(b.rest,b.mass/total)
  }
 }
 function reset(){
  for(const b of bodies){
   b.position.copy(b.rest);b.quaternion.copy(b.goal)
   b.velocity.setZero();b.angularVelocity.setZero();b.force.setZero();b.torque.setZero()
   b.aabbNeedsUpdate=true
  }
  force=0;stamp=-10;slipAt=-10;count=0
 }
 function impulse(hit,source){
  stamp=hit.t;force=hit.force;count++
  const jaw=hit.zone==='jaw',upper=hit.name==='upper',cross=hit.name==='cross'
  const d=-actor.sign
  side=MathUtils.clamp((source.z-actor.face.z)*1.4,-.43,.43)
  const speed=(upper?6.4:cross?8:5.6)*force
  // Total impulse split between the contact bone and the effective mass
  // behind it to avoid transferring the whole body's momentum to the neck.
  const J=total*speed
  const direct=jaw?.078:.195
  const lift=upper?.89:cross?.31:.22
  for(let i=0;i<bodies.length;i++){
   const b=bodies[i],ratio=(1-direct)*b.mass/total
   const k=ratio*J
   b.applyImpulse(pulse.set(d*k,lift*k,-side*k))
  }
  const b=bodies[jaw?3:1],k=direct*J
  b.applyImpulse(pulse.set(d*k,lift*k,-side*k),point.set(-d*.062,jaw?-.024:.047,side*.085))
 }
 function measure(){
  offset.set(0,0,0);vel.set(0,0,0)
  for(const b of bodies){
   offset.addScaledVector(b.position,b.mass/total)
   vel.addScaledVector(b.velocity,b.mass/total)
  }
  offset.sub(mean)
 }
 function step(t){
  measure()
  const age=t-stamp,recover=S(age,.14,.47),loose=force*(1-recover)
  const spring=7+87*recover,drag=2.7+15*recover
  for(const b of bodies){
   const v=b.velocity,p=b.position,r=b.rest,m=b.mass
   const k=420-344*loose,c=35-22*loose
   b.force.set(m*(k*(r.x+offset.x-p.x)-c*(v.x-vel.x)-spring*offset.x-drag*vel.x),
    m*(k*(r.y+offset.y-p.y)-c*(v.y-vel.y)-spring*offset.y-drag*vel.y-8*loose),
    m*(k*(r.z+offset.z-p.z)-c*(v.z-vel.z)-spring*offset.z-drag*vel.z))
   q.copy(b.quaternion).invert().premultiply(b.goal)
   const gain=(q.w<0?-2:2)*(750-620*loose),damp=46-29*loose
   const w=b.angularVelocity
   b.torque.set(b.inertia.x*(gain*q.x-damp*w.x),b.inertia.y*(gain*q.y-damp*w.y),b.inertia.z*(gain*q.z-damp*w.z))
   const spin=w.length()
   if(spin>19)w.scale(19/spin,w)
  }
  world.step(dt)
 }
 function advance(t,hit,source,defense){
  capture()
  const target=Math.floor(t*120+1e-6)
  if(frame<0||target<frame||target-frame>36){
   reset()
   frame=hit?.force&&t-hit.t<.85?Math.floor(hit.t*120)-1:target
  }
  while(frame<target){
   const time=++frame*dt
   // Drive a lateral step from the pelvis and counter-rotate the upper trunk.
   if(defense?.type==='evade'&&slipAt!==defense.at&&time>=defense.at-.16&&time<defense.at){
    slipAt=defense.at
    const dir=defense.side
    bodies[0].applyImpulse(pulse.set(0,6,dir*30),point.set(0,-.09,0))
    bodies[1].applyImpulse(pulse.set(0,-11,dir*24),point.set(0,.14,0))
   }
   if(hit?.force&&time+1e-6>=hit.t&&stamp!==hit.t)impulse(hit,source)
   step(time)
  }
  measure()
  const age=t-stamp
  const slip=S(t,slipAt,slipAt+.056)*(1-S(t,slipAt+.12,slipAt+.38))
  const mix=.5*slip+force*S(age,0,.065)*(1-S(age,.31,.70))
  const w=slip+force*S(age,0,.024)*(1-S(age,.56,.85))
  // Limit visual correction per local joint. Never stretch the skinned mesh.
  for(let i=0;i<nodes.length;i++){
   const b=bodies[i],p=parent[i],node=nodes[i]
   const base=p<0?rootQ:bodies[p].render
   rot.copy(base).invert().multiply(q.copy(b.quaternion).normalize())
   const angle=node.quaternion.angleTo(rot)
   const limit=i===0?.48:i===2?.23:i===3?.4:.72
   const blend=Math.min(.046+.81*mix,.92,limit/Math.max(.001,angle))
   node.quaternion.slerp(rot,blend)
   b.render.multiplyQuaternions(base,node.quaternion)
  }
  origin.copy(offset).clampLength(0,2.15).multiplyScalar(w)
  return origin
 }
 return {advance,bodies,world,reset(){frame=-1},get hits(){return count}}
}
