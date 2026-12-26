import {MathUtils,Quaternion,Vector3} from 'three'
import clips from './motion50.json' with {type:'json'}
const S=MathUtils.smoothstep
const sample=(t,a,b,x,y)=>MathUtils.lerp(x,y,S(t,a,b))
function player(actor,clip){
 const bones=clip.names.map(n=>actor.getObjectByName(n)),save=bones.map(()=>new Quaternion())
 const bytes=new Int16Array(Uint8Array.from(atob(clip.frames),c=>c.charCodeAt(0)).buffer)
 const q=new Quaternion(),r=new Quaternion(),v=new Vector3(),saved=new Vector3(),root=actor.getObjectByName('Root')
 const stride=3+4*bones.length
 let applied=false
 const second=new Quaternion(),delta=new Vector3()
 function pose(time){
  const f=Math.min(197.999,time*60)
  return [Math.floor(f)*stride,f%1]
 }
 function readQ(dst,k,u){
  return dst.fromArray(bytes,k).normalize().slerp(r.fromArray(bytes,k+stride).normalize(),u)
 }
 function readPos(dst,j,u){
  for(let i=0;i<3;i++)dst.setComponent(i,MathUtils.lerp(bytes[j+i],bytes[j+stride+i],u)/10000)
  return dst
 }
 return (time,weight,next,fade)=>{
  if(applied){root.position.copy(saved);bones.forEach((b,i)=>b.quaternion.copy(save[i]));applied=false}
  if(!weight)return
  applied=true
  const [j,u]=pose(time),[k,t]=pose(next)
  saved.copy(root.position)
  readPos(v,j,u)
  if(fade)v.lerp(readPos(delta,k,t),fade)
  root.position.lerp(v,weight)
  bones.forEach((b,i)=>{
   save[i].copy(b.quaternion)
   const offset=3+4*i
   readQ(q,j+offset,u)
   if(fade)q.slerp(readQ(second,k+offset,t),fade)
   b.quaternion.slerp(q,weight)
  })
 }
}
export function aerial50(cold,hot){
 const ice=player(cold,clips.cold),magma=player(hot,clips.hot)
 const foot=cold.getObjectByName('FootL'),fist=cold.getObjectByName('HandL'),red=hot.getObjectByName('WristR')
 const jaw=hot.getObjectByName('Skull'),chest=cold.getObjectByName('Chest')
 const zAxis=new Vector3(0,0,1),rotation=new Quaternion(),parent=new Quaternion()
 // Redistribute the standing support leg into an airborne tuck, in world space.
 function turn(bone,angle){
  bone.parent.getWorldQuaternion(parent)
  rotation.setFromAxisAngle(zAxis,angle)
  bone.quaternion.premultiply(rotation.multiply(parent).premultiply(parent.invert()))
 }
 const support=cold.getObjectByName('UpperLegR'),shin=cold.getObjectByName('LowerLegR')
 const boot=cold.getObjectByName('FootR'),thigh=hot.getObjectByName('ThighL'),calf=hot.getObjectByName('ShinL')
 const a=new Vector3(),b=new Vector3(),p=new Vector3()
 function anchor(model,bone,x,y,z,w){
  if(w)model.position.addScaledVector(p.set(x,y,z).sub(bone.getWorldPosition(b)),w)
 }
 return (t,alt)=>{
  if(t==null){ice();magma();return}
  const mix=S(t,52.22,52.95)-S(t,57.28,57.97)
  if(!mix)return
  // The counter originally precedes the kick. Blend the poses across the recoil.
  const recoil=t-54.22,returnHit=t-55.38,final=t-57.03
  const attack=sample(t,52.22,53.03,.08,.88)+sample(t,53.03,53.91,0,1.17)+sample(t,53.91,54.22,0,.26)+sample(t,54.22,54.33,0,.13)+sample(t,54.33,54.68,0,.27)
  const counter=sample(t,54.66,55.38,1.17,1.61)+sample(t,55.38,55.81,0,.36)
  const last=sample(t,55.8,56.69,2.71,2.89)+sample(t,56.69,57.03,0,.18)+sample(t,57.03,57.95,0,.23)
  const first=t<55.47,source=first?attack:counter,next=first?counter:last
  const fade=first?S(t,54.46,54.93):S(t,55.67,56.17)
  ice(source,mix,next,fade);magma(source,mix,next,fade)
  const kick=S(recoil,-.13,0)-S(recoil,.033,.22)
  const hit=S(returnHit,-.25,0)-S(returnHit,.045,.22)
  const meet=S(final,-.29,0)-S(final,.24,.8)
  const push=d=>d<0?0:(1-Math.exp(-6.6*d))*(1-S(d,.44,1.13))
  const flung=push(recoil-.035),back=push(returnHit-.025)
  const wind=S(t,56.1,56.57)-S(t,56.57,57.03)
  const guard=.49*(S(t,52.72,53.03)-S(t,53.08,53.39))
  cold.rotation.y=MathUtils.lerp(cold.rotation.y,-Math.PI/2,mix)
  const h=alt+.39*Math.sin(Math.PI*S(t,53.69,54.62))
  cold.position.lerp(a.set(1.39+.7*wind,h+.06*Math.sin(8*t),58),mix)
  hot.position.lerp(a.set(-.39-.7*wind,alt+.1*Math.cos(7*t),58),mix)
  hot.rotation.z+=.42*flung-.16*hit
  cold.rotation.z-=.35*back
  const coil=S(t,53.45,53.99)-S(t,54.12,54.58)
  const hang=S(t,53.3,54.22)-S(t,54.36,54.87)
  turn(support,mix*(-.31*coil+.31*hang-.29*back-.24*wind))
  turn(shin,mix*(.52*hang+.46*back+.32*wind))
  turn(boot,mix*(.25*hang+.22*back))
  turn(thigh,mix*(.38*flung+.34*hit+.23*wind))
  turn(calf,-mix*(.62*flung+.66*hit+.43*wind))
  turn(jaw,.31*(S(recoil,.009,.09)-S(recoil,.12,.45)))
  cold.position.x+=.32*(S(t,53.74,54.05)-S(t,54.06,54.22))
  anchor(hot,jaw,-.115,alt+1.76,58,kick)
  anchor(cold,foot,.165,alt+1.735,57.965,kick)
  anchor(hot,red,.785,alt+1.27,58,hit)
  anchor(cold,chest,1.14,alt+1.27,58,hit)
  for(const s of [guard,meet]){
   anchor(cold,fist,.686,alt+1.54,58.28,s)
   anchor(hot,red,.327,alt+1.54,58.28,s)
  }
  hot.position.x-=1.58*flung;hot.position.y+=.39*flung
  cold.position.x+=1.43*back;cold.position.y+=.26*back
 }
}
