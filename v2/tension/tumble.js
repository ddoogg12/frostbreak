import {iceContact,impacts} from './iceContact.js'
import C from './cannon.cjs'
import * as T from 'three'
const V=C.Vec3, Q=T.Quaternion
export const joints=['Hips','Chest','Head',...['L','R'].flatMap(k=>['UpperArm','Forearm','Hand','UpperLeg','LowerLeg','Foot'].map(n=>n+k))]
// Fixed ride: integrate once in the exact blocking pose, then sample independently of display FPS.
export function tumble(b){
 const world=new C.World(),parts=[],hz=120,steps=156
 world.gravity.set(0,-9.81,0);world.solver.iterations=14
 world.defaultContactMaterial.restitution=.09
 world.defaultContactMaterial.friction=.47
 function solid(x,y){
  const body=new C.Body({mass:0,position:new V(x,y,0)})
  body.addShape(new C.Box(new V(5,5,5)));world.addBody(body);return body
 }
 const wall=solid(7.57,1);solid(0,-5)
 const point=name=>new V().copy(b[name].getWorldPosition(new T.Vector3()))
 let contact=0
 function link(name,parent,end,mass,r,angle){
  const root=point(name),tip=typeof end==='string'?point(end):root.vadd(new V(...end))
  const dir=tip.vsub(root),axis=dir.unit(),body=new C.Body({mass,collisionFilterGroup:2,collisionFilterMask:5,angularDamping:.41})
  root.lerp(tip,.5,body.position)
  const turn=new C.Quaternion();turn.setFromVectors(new V(0,1,0),axis)
  body.addShape(new C.Box(new V(r,dir.length()*.5,r*(name==='Chest'?1.65:1))),new V(),turn)
  body.velocity.set(4.1,1.78,.69)
  world.addBody(body)
  const offset=root.vsub(body.position)
  parts.push({body,offset,bone:b[name],base:b[name].getWorldQuaternion(new Q())})
  if(parent)world.addConstraint(new C.ConeTwistConstraint(parent,body,{
   pivotA:root.vsub(parent.position),pivotB:offset,axisA:axis,axisB:axis,
   angle,twistAngle:angle*.48,collideConnected:false
  }))
  return body
 }
 const pelvis=link('Hips',null,'Chest',17,.14)
 const chest=link('Chest',pelvis,'Neck',22,.127,.55)
 link('Head',chest,[0,.18,0],6,.117,.53)
 for(const k of ['L','R']){
  const arm=link('UpperArm'+k,chest,'Forearm'+k,3,.066,1.25)
  const elbow=link('Forearm'+k,arm,'Hand'+k,2,.057,.88)
  link('Hand'+k,elbow,[-.11,.048,0],.8,.05,.63)
  const thigh=link('UpperLeg'+k,pelvis,'LowerLeg'+k,9,.09,.94)
  const knee=link('LowerLeg'+k,thigh,'Foot'+k,5,.068,.78)
  link('Foot'+k,knee,[-.19,0,0],1.4,.057,.51)
 }
 chest.applyImpulse(new V(57,19,13),new V(-.1,.035,.055))
 const stride=3+4*parts.length,frames=new Float32Array((steps+1)*stride)
 const pos=new V(),ice=iceContact(world,parts,hz)
 let start=-1
 for(let i=0;i<=steps;i++){
  if(start>=0)ice.prepare(i-start-1)
  if(i)world.step(1/hz)
  if(start>=0)ice.finish(i-start)
  if(!contact&&world.contacts.some(c=>c.bi===wall||c.bj===wall)){contact=i/hz;start=i;world.removeBody(wall)}
  pelvis.quaternion.vmult(parts[0].offset,pos);pos.vadd(pelvis.position,pos)
  let j=i*stride;frames[j++]=pos.x;frames[j++]=pos.y;frames[j++]=pos.z
  for(const {body} of parts){
   const q=body.quaternion;frames[j++]=q.x;frames[j++]=q.y;frames[j++]=q.z;frames[j++]=q.w
  }
 }
 for(const track of impacts.values()){track.data=Float32Array.from(track.data);delete track.body}
 for(const part of parts)delete part.body
 if(!contact||!frames.every(Number.isFinite))throw Error('Invalid glacier strike')
 const v=new T.Vector3(),u=v.clone(),q=new Q(),p=new Q()
 function pose(model,age,weight){
  const f=Math.min(steps-.001,hz*(age<.266?age/.266*contact:contact+age-.266)),i=Math.floor(f)
  let j=i*stride
  v.fromArray(frames,j).lerp(u.fromArray(frames,j+stride),f-i)
  model.position.addScaledVector(v.sub(b.Hips.getWorldPosition(u)),weight);j+=3
  for(const {bone,base} of parts){
   q.fromArray(frames,j).slerp(p.fromArray(frames,j+stride),f-i).normalize().multiply(base)
   bone.quaternion.slerp(bone.parent.getWorldQuaternion(p).invert().multiply(q),weight)
   j+=4
  }
 }
 return {pose,contact,frames,impacts}
}
