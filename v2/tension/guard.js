import {projectiles} from './evade.js'
import * as T from 'three'
const V=T.Vector3,S=T.MathUtils.smoothstep
export const strikes=[26.99,27.67,28.42]
export const chill=[[30.88,.22,3.47,-.14],[31.85,.57,2.96,1.22],[33.17,.01,3.17,-.9]]
export const fists=projectiles(chill)
export function guard(t){
 const slip=S(t,27.28,27.68)-S(t,27.73,28.19)
 const a=t<27.57?t-26.99:t-28.42
 const drive=S(a,-.34,.01)-S(a,.09,.49)
 const prep=S(a,-.63,-.29)-S(a,-.29,-.11)
 return {slip,drive,x:-.39*slip+.16*drive,y:.42*slip,z:-1.26*slip,
   clip:t<29.04?5.17+1.18*prep+(1.81-1.18*prep)*drive+.31*slip:15.17+Math.min(4.61,(t-29.04)*1.86)}
}
export function crosswind({obj,put,spear,meteor,trace,chip,ring,cloud,glow,bolt}){
 const tint=new T.Color()
 const X=new V(1,0,0),Z=new V(0,0,1),p=new V(),q=new V(),d=new V(),b=new V(),a=new V()
 function shatter(t,at,r,soft){
  if(t<0||t>.56)return
  const f=1-S(t,.09,.56)
  glow.position.copy(at);glow.intensity=(soft?3:10)*f*f
  glow.color.setHex(0x8aeaff)
  obj.position.copy(at);obj.rotation.set(.12,1.17,.2)
  const radius=r*(.14+3*t)
  ring.material.opacity=f*.63;put(ring,radius,radius,radius,0xcafaff)
  for(let i=0;i<72;i++){
   const w=r*(.009+.046*Math.sin(i*19)**4)*f,j=i*2.4
   obj.position.set(Math.cos(j),Math.sin(j),Math.sin(i*7)*1.56).multiplyScalar(r*t*(.95+3*Math.sin(i*12)**2)).add(at)
   obj.position.y-=3*t*t;obj.rotation.set(i*6,t*12,j+t*7)
   put(chip,w,w*.62,w*2.49,i%4?0x8ceaff:0xffffff)
  }
  for(let i=0;i<6;i++){
   obj.position.copy(at);a.copy(at)
   for(let k=0;k<7;k++){
    const angle=i*2.4+.23*Math.sin(i*42+k*7)
    b.set(Math.cos(angle),Math.sin(angle),.49*Math.sin(i+k)).multiplyScalar(r*(k+1)*.135).add(at)
    obj.position.lerpVectors(a,b,.5);obj.quaternion.setFromUnitVectors(Z,d.subVectors(b,a).normalize())
    put(bolt,.017*f*r,.017*f*r,b.distanceTo(a)+.01);a.copy(b)
   }
  }
 }
 return (t,cold,hot,soft)=>{
  if(t<25.6||t>=34.25)return
  const {drive}=guard(t)
  if(drive>.01){
   obj.position.copy(hot);obj.rotation.set(-1.4,-.1,.22)
   const size=.47*drive
   put(meteor,size,size,size,tint.setRGB(0,0,0))
  }
  for(let i=0;i<3;i++){
   const dt=t-strikes[i],dodge=i===1
   const form=S(t,25.87+.16*i,26.27+.16*i)
   if(!form||dt>.6)continue
   const goal=q.set(dodge?-1:.25,dodge?1.56:1.93,dodge?.09:.36)
   if(!dodge&&dt>=0){shatter(dt,goal,.79,soft);continue}
   const u=Math.max(0,(dt+.43)/.43)
   a.set(1.59+.23*i,2.47+.37*i,-.65+.64*i).lerp(cold,1-form)
   d.subVectors(goal,a).normalize()
   p.lerpVectors(a,goal,u)
   if(dodge&&dt>0)p.addScaledVector(d,dt*5)
   obj.position.copy(p).addScaledVector(d,-.99*form);obj.quaternion.setFromUnitVectors(Z,d)
   put(spear,.79*form,.79*form,.91*form)
   if(u>0){obj.position.copy(p);put(trace,.083,.083,1.2,0x52cfff)}
  }
  const front=S(t,30.29,30.89)
  for(let i=0;i<3;i++){
   const [at,x,y,z]=chill[i],age=t-at,launch=29.83+i*.23
   if(t<launch||age>.65)continue
   const arc=S(t,launch,launch+.57)
   const size=(.38+.56*arc)*S(t,launch,launch+.22)
   q.set(x,y,z)
   if(age>0){
    shatter(age-.19,q,1.35,soft)
    if(age>.19)continue
   }
   if(arc<1){
    p.lerpVectors(hot,fists[i].origin,arc)
    d.subVectors(fists[i].origin,hot).normalize()
   }else fists[i].sample(t,p,d)
   const ice=S(age,-.31,.045)
   obj.position.copy(p);obj.quaternion.setFromUnitVectors(X,d)
   const fire=size*(1-ice)
   put(meteor,size,size,size,tint.setRGB(ice,0,0))
   obj.quaternion.setFromUnitVectors(Z,d)
   if(fire>.01)put(trace,.35*fire,.35*fire,1.71*fire,0xff4506)
  }
  const fade=front*(1-S(t,33.24,33.94))
  if(!fade)return
  const [,x,y,z]=chill[t<31.21?0:t<32.27?1:2]
  q.set(x,y,z)
  if(t>31.12&&t<31.21)q.lerp(new V(...chill[1].slice(1)),S(t,31.12,31.21))
  if(t>32.05&&t<32.27)q.lerp(new V(...chill[2].slice(1)),S(t,32.05,32.27))
  d.subVectors(q,cold).normalize()
  const len=cold.distanceTo(q)
  for(let i=0;i<272;i++){
   const u=(t*1.74+i*.618)%1,ang=i*2.4+t*11,r=(.04+.54*u)*(.55+.45*Math.cos(i*7)**2)
   obj.position.copy(cold).addScaledVector(d,len*u*front)
   obj.position.x+=r*Math.cos(ang);obj.position.z+=r*Math.sin(ang)
   obj.quaternion.setFromUnitVectors(Z,d)
   const w=.014*fade*(.44+Math.sin(i)**2)
   put(chip,w,.6*w,w*(3+7*u),i%3?0xbafaff:0x38aaff)
   if(i<15){
    const size=(.42+1.37*u)*fade
    obj.rotation.set(0,0,0);put(cloud,size,ang,.23*fade,0xd5f9ff)
   }
  }
  // Multiple offset streamlines spiral toward the incoming fist.
  for(let i=0;i<8;i++){
   const u=(t*1.7+i*.125)%1,angle=t*7+i*2.4
   obj.position.copy(cold).addScaledVector(d,len*u*front)
   obj.position.x+=.39*u*Math.cos(angle);obj.position.z+=.51*u*Math.sin(angle)
   b.copy(d);b.x-=.41*Math.sin(angle);b.z+=.41*Math.cos(angle)
   obj.quaternion.setFromUnitVectors(Z,b.normalize())
   const w=.036*fade*Math.sin(Math.PI*u)
   put(trace,w,w,len*.22*u,0xacf6ff)
  }
  obj.position.copy(q);obj.quaternion.setFromUnitVectors(Z,d)
  put(trace,.135*fade,.135*fade,len*front,0x9cfaff)
 }
}
