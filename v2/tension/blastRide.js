import * as T from 'three'
import {flight} from './front.js'
const V=T.Vector3,hz=240,dt=1/hz,start=4,steps=492,S=T.MathUtils.smoothstep
export function solveBlast(cells,drops,hit,soft){
 const parts=[],hits=[],contacts=new Map(),frames=new Float32Array((steps+1)*6)
 for(const obj of [...cells,...drops]){
  const hot=obj.pressure!==undefined
  const r=hot?obj.size:(.038+.098*Math.sin(obj.i)**2)*Math.cbrt(obj.solid)
  if(r<.005||obj.speed.z<.5)continue
  parts.push({obj,hot,r,mass:(hot?2600:917)*4.189*r**3})
 }
 const cam=new T.PerspectiveCamera(),last=new V(),eye=new V(),velocity=new V(),shift=new V()
 const n=new V(),x=new V(),v=new V(),relative=new V(),local=new V(),back=new V()
 const gain=soft?.27:1
 let roll=0,spin=0,pitch=0,tilt=0,heat=0
 for(let i=0;i<=steps;i++){
  const age=start+i*dt
  flight(hit+age,cam,soft)
  if(i===39){
   back.set(0,-.15,1).applyQuaternion(cam.quaternion).normalize()
   velocity.addScaledVector(back,11.4*gain);spin-=2.35*gain;tilt+=2.05*gain
  }
  velocity.addScaledVector(shift,-42*dt).multiplyScalar(1-9.7*dt)
  shift.addScaledVector(velocity,dt);eye.copy(cam.position).add(shift)
  if(!i)last.copy(eye)
  heat*=.967
  for(const {obj,hot,r,mass} of parts){
   const t=age-obj.delay
   if(t<=0||t>1.16||contacts.has(obj))continue
   x.copy(obj.start).addScaledVector(obj.speed,t);x.y-=4.905*t*t
   n.subVectors(x,eye)
   const dist=n.length()
   if(hot&&dist<1.4)heat=Math.max(heat,(1.4-dist)*.69)
   if(dist>r+.34)continue
   n.normalize()
   v.copy(obj.speed);v.y-=9.81*t
   relative.subVectors(eye,last).multiplyScalar(hz).sub(v)
   const speed=relative.dot(n)
   if(speed<=0)continue
   const impulse=speed*(hot?1.13:1.54)/(1/77+1/mass)
   v.addScaledVector(n,impulse/mass)
   local.copy(n).applyQuaternion(cam.quaternion.clone().invert())
   const flinch=Math.min(2.45,.16*speed+.021*impulse)
   velocity.addScaledVector(n,-gain*(impulse/77+flinch))
   spin+=gain*local.x*flinch*1.24;tilt-=gain*local.y*flinch*.9
   const event={obj,hot,age,speed,impulse,x:x.clone(),v:v.clone(),normal:n.clone(),local:local.clone(),r}
   contacts.set(obj,event);hits.push(event)
   if(hot)heat=1
  }
  spin+=dt*(-66*roll-9*spin);roll+=spin*dt
  tilt+=dt*(-92*pitch-10*tilt);pitch+=tilt*dt
  const tail=1-S(age,5.36,5.81)
  const k=i*6
  frames[k]=shift.x*tail;frames[k+1]=shift.y*tail;frames[k+2]=shift.z*tail
  frames[k+3]=roll*tail;frames[k+4]=pitch*tail;frames[k+5]=heat*tail
  last.copy(eye)
 }
 return {frames,hits,contacts}
}
export function applyRide(ride,age,cam){
 const f=T.MathUtils.clamp((age-start)*hz,0,steps-.001),i=Math.floor(f),k=i*6
 const value=j=>T.MathUtils.lerp(ride.frames[k+j],ride.frames[k+j+6],f-i)
 cam.position.x+=value(0);cam.position.y+=value(1);cam.position.z+=value(2)
 cam.rotateZ(value(3));cam.rotateX(value(4))
 return value(5)
}
