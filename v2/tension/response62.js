import {choose63} from './duel63.js'
import {Vector3,MathUtils} from 'three'
const S=MathUtils.smoothstep
// Closest approach in the defender's moving frame, including between-frame crossings.
export function threat62(){
 const prior=new Vector3(),v=new Vector3(),near=new Vector3()
 let ready=false,value=0
 return (delta,dt,radius)=>{
  if(!ready||dt<=0||dt>.2){
   ready=true;value=1-S(delta.length(),radius*.56,radius)
  }else{
   v.subVectors(delta,prior).multiplyScalar(1/dt)
   const speed=v.lengthSq()
   const tau=-delta.dot(v)/Math.max(.0001,speed)
   near.copy(delta).addScaledVector(v,MathUtils.clamp(tau,-dt,.14))
   const target=(1-S(near.length(),radius*.53,radius))*(1-S(tau,.08,.2))*S(speed,.09,3)
   value+=(target-value)*(1-Math.exp(-dt*(target>value?32:9)))
  }
  prior.copy(delta)
  return value
 }
}
export function response62(ice,red,arm,fire){
 const hand=ice.getObjectByName('HandL'),head=ice.getObjectByName('Head')
 const skull=red.getObjectByName('Skull'),wrist=fire.HandR
 const previous=new Vector3(),sweep=new Vector3(),closest=new Vector3()
 const cold=threat62(),hot=threat62()
 const a=new Vector3(),b=new Vector3(),p=new Vector3(),d=new Vector3()
 const iceBase=new Vector3(),redBase=new Vector3(),pole=new Vector3(),goal=new Vector3()
 const saved=Object.values(fire).map(j=>[j,j.quaternion.clone()])
 let active=false,last=-100,evade=0,dodge=0,launch=-1,dt=0
 const state={power:0,drive:0,duck:0,parry:0,target:new Vector3(),time:0}
 function reset(){
  if(active){
   ice.position.copy(iceBase);red.position.copy(redBase)
   for(const [j,q] of saved)j.quaternion.copy(q)
   active=false
  }
  state.power=state.drive=state.duck=state.parry=0
 }
 function clock(t,seek=false){
  dt=t-last;last=t
  // Direct chapter seeks reconstruct the authored lead-in; continuous playback
  // instead needs an observed close pass and a hit before starting the dive.
  if(seek||dt<0||dt>1){
   dt=-1
   evade=0
   dodge=t>64.16&&t<65.24?1:0
   launch=t>65.23&&t<67.1?65.23:-1
  }
  if(t<63.5){launch=-1;dodge=0}
  if(t<=65.5||t>=67.1)return t
  if(launch<0)return Math.min(t,65.5+(t-65.5)/(1+(t-65.5)*6))
  return t+(65.23-launch)*(S(t,65.5,65.8)-S(t,66.59,67.1))
 }
 function apply(t,phase){
  if(t<52.35||t>67.1)return
  active=true;iceBase.copy(ice.position);redBase.copy(red.position)
  for(const [j,q] of saved)q.copy(j.quaternion)
  const u=phase
  const load=launch<0?0:S(u,65.75,66.19)-S(u,66.49,66.9)
  const drive=launch<0?0:S(u,66.03,66.39)-S(u,66.45,66.86)
  state.power=load;state.drive=drive;state.time=u
  if(load>0){
   head.getWorldPosition(state.target)
   fire.UpperArmR.getWorldPosition(p)
   d.subVectors(state.target,p).normalize()
   goal.copy(p).addScaledVector(d,.76).lerp(wrist.getWorldPosition(b),1-drive)
   if(drive>0)arm(fire,'R',goal,pole.set(-.6,-1,.42),d)
  }
  wrist.getWorldPosition(a).sub(head.getWorldPosition(p))
  hand.getWorldPosition(b).sub(skull.getWorldPosition(p))
  const risk=cold(a,dt,drive>.1?2.5:1.19),incoming=hot(b,dt,1.02)
  if(t>63.7&&t<64.59)dodge=Math.max(dodge,risk)
  if(t>=65.14&&t<=65.5&&launch<0){
   sweep.subVectors(b,previous)
   const k=dt>0&&dt<=.32?MathUtils.clamp(-previous.dot(sweep)/Math.max(1e-9,sweep.lengthSq()),0,1):1
   closest.lerpVectors(previous,b,k)
   const hit=t-dt*(1-k)
   const answer=choose63(0,head.getWorldPosition(d).distanceTo(p),0,closest.length()<.49,5,true)
   if(answer==='counter'&&hit>=65.13&&hit<65.37)launch=hit
  }
  previous.copy(b)
  const cross=S(t,63.69,64.04)-S(t,64.31,64.61)
  const returnHit=(S(t,64.35,64.75)-S(t,64.92,65.19))*dodge
  const guard=S(t,64.72,65.05)-S(t,65.1,65.21)
  const air=S(t,52.4,52.7)-S(t,56.6,56.92)
  // Commit to the sidestep through the closest pass, even as the fist slows.
  evade=drive>0?Math.max(risk,evade):0
  const move=choose63(risk,a.length(),0,false,2,true)
  const defense=choose63(incoming,b.length(),0,false,2,true)
  const avoid=risk*cross*(move==='evade'?1:.4)+evade*drive
  ice.position.y-=.145*avoid
  ice.position.z-=avoid*(.21+.56*drive)
  ice.position.x+=.57*drive*avoid-.17*returnHit
  red.position.z+=(defense==='evade'?.29:.08)*incoming*guard
  red.position.x-=.095*incoming*guard
  // Counter towards the exposed jaw, then yield to the authored hit pose.
  if(returnHit>0)ice.position.addScaledVector(d.copy(b).normalize(),-.12*returnHit)
  if(air){
   const give=Math.min(1,Math.abs(t-53.03)*7,Math.abs(t-54.22)*7,Math.abs(t-55.38)*7)
   ice.position.z-=.085*risk*air*give
   red.position.z+=.085*incoming*air*give
  }
  state.duck=avoid;state.parry=incoming
 }
 function weight(t){
  return launch<0?1-S(t,65.5,65.68)+S(t,67.1,67.23):1
 }
 return {reset,clock,apply,state,weight}
}
