import {contacts} from './contact59.js'
import {salvo,height46,steps46,fallTimes} from './switch46.js'
// Seconds after landing. The same beat sheet drives poses, camera and contact effects.
import {MathUtils,Vector3} from 'three'
const S=MathUtils.smoothstep,P=Math.PI,Z=new Vector3(0,0,1)
export const parries=[1.37,1.93,2.49]
export const beats=[...parries,4.56,5.18,6.23,12.18,13.04]
const pulse=(u,a,b)=>S(u,-a,0)-S(u,.035,b)
const allHits=[...beats,...fallTimes]
export function pose45(t){
 const enter=S(t,0,.63),bind=S(t,2.52,3.54)-S(t,4.18,4.56)
 const lunge=S(t,4.28,5.18),slip=pulse(t-5.2,.4,.52)
 const hook=pulse(t-6.23,.41,.58),rise=S(t,6.23,7.15),dive=S(t,11.38,12.18)
 const {wind,fire:firePulse,frost,jump,launch,drop,leap}=salvo(t)
 const height=height46(t),plunge=Math.sin(P*dive),pursuit=S(t,7.04,7.65)-S(t,10.82,11.58)
 const air=rise-dive,lock=S(t,11.48,12.18),end=S(t,13.04,13.93)
 let block=0,cast=0,tilt=0
 for(const [i,b] of parries.entries()){
  const v=pulse(t-b,.23,.26)
  block+=v;tilt+=v*[.32,-.26,.18][i];cast+=pulse(t-b+.57,.22,.34)
 }
 const strain=bind*.033*Math.sin(t*48)
 const rush=pulse(t-5.18,.66,.62)
 const thrust=.11*Math.sin((t-12.18)*10)*(lock-end)
 const recoil=S(t,6.23,6.46)-S(t,6.46,7.48)
 return {wind,firePulse,frost,jump,launch,plunge,pursuit,height,enter,bind,block,hook,tilt,slip,rush,lock,end,
  ice:4.57+(1.16-4.57)*enter+.64*cast+.56*frost+.29*bind+.64*hook+.64*lock-.52*end,
  fire:4.57+(1.15-4.57)*enter+.65*block+.54*firePulse+.41*bind+.65*rush+.65*lock-.56*end,
  cx:3.69-.38*enter-1.79*lunge+.58*slip-.68*hook-1.18*S(t,8.9,9.44)+.89*S(t,9.58,10.12)+.29*launch-.05*lock+1.72*end+thrust,
  cy:.1*cast-.31*slip+.39*hook+leap+height+.22*recoil,
  cz:58+.67*Math.sin(P*jump*.5)*pursuit-1.01*slip+.17*bind,
  rx:-2.69+.35*enter+.61*block+.42*bind+1.93*lunge+.42*hook-1.95*air-.06*lock-1.8*end+thrust,
  ry:tilt+.72*rush+strain+5.54*air+height+.22*wind+.54*launch*(1-drop)+.29*hook,
  rz:58+1.09*rush+.36*air,
  lean:-.05*bind-.46*rush+.54*recoil-.54*plunge-.3*firePulse+.12*end,
  dodge:.69*slip-.32*hook+.22*frost+.19*end,air,thrust}
}
const aim47=new Vector3(),path47=new Vector3()
export function finaleCamera(t,cam,soft){
 const p=pose45(t),eye=cam.position
 const focus=S(t,.42,1.24)-S(t,4.36,5.11),duck=pulse(t-5.2,.57,.58)
 const zoom=S(t,11.41,12.16)-S(t,12.93,13.64)
 const pull=pulse(t-4.76,.2,.53)+pulse(t-13.29,.25,.67)
 const skim=(S(t,8.13,9.21)-S(t,9.88,10.87))*(soft?.24:1)
 const swoop=Math.sin(P*S(t,1.2,4.55))
 const narrow=S(1-cam.aspect,0,.57)
 let kick=0
 if(!soft)for(const b of allHits)if(t>=b&&b<5.18)kick+=(b===4.56?.55:1)*Math.sin(61*(t-b))*Math.exp(-11*(t-b))
 const ease=soft?.28:1
 eye.set(.64-2.5*swoop+1.14*p.air-3.4*p.pursuit+2.56*skim+1.14*duck-.92*zoom,
  1.67+3.72*p.air+p.height+1.1*p.pursuit-3.87*skim+.44*swoop-1.03*duck*ease+.084*kick,
  64.62-3.16*focus-2.7*p.hook-3.83*duck*ease-3.91*zoom+2.32*pull+.25*kick+1.13*p.air+1.18*p.pursuit-5.15*skim+
  narrow*(8.36-6.05*focus-4*duck-4.84*zoom-3*p.air-3.13*skim)+(soft?1.3*p.enter:0))
 const x=.02+.49*S(t,0,.45)-2.12*focus-.42*p.bind+.32*duck-.74*p.air+.84*skim+.75*p.thrust
 aim47.set(x,1.4+.18*focus-.04*p.bind+3.34*p.air+p.height+.06*p.pursuit-2.73*skim+.26*zoom+.21*duck+.29*p.hook,58+.26*zoom)
 const chase=(S(t,7.93,8.72)-S(t,10.42,11.37))*(soft?.42:1)
 let surge=0,bank=0
 if(chase){
  let y=0
  for(const [i,h] of fallTimes.entries()){
   const age=t-h
   y+=.93*S(age,.19,.59)
   const lift=Math.sin(P*S(age,.135,.64))
   surge+=lift
   bank+=lift*(i===1?1:-1)
  }
  path47.set(p.cx-1.24+.74*bank,.56+y+.49*surge+.045*kick,p.cz+2.18-.51*surge+.43*narrow+.12*kick)
  eye.lerp(path47,chase)
  aim47.lerp(path47.set(p.cx,p.cy+.86+.13*surge,p.cz),chase)
 }
 // Keep both faces in the frame as the uppercut rises, then follow the launch.
 const close=(S(t,5.61,6.16)-S(t,6.38,6.95))*(soft?.42:1)
 const rise54=S(t,6.32,6.78)-S(t,6.83,7.52)

 eye.x-=close*.62
 eye.z-=close*1.05
 eye.y+=.48*rise54+.22*close
 aim47.x-=.94*close
 aim47.y+=.43*close+.88*rise54

 // Move around the outside of the ice gauntlet, staying on the same side of the action.
 const cheek55=(S(t,5.72,6.18)-S(t,6.33,6.68))*(soft?.27:1)*(1-.8*narrow)
 eye.x+=.55*cheek55
 eye.z-=.42*cheek55
 aim47.x-=.21*cheek55
 aim47.y+=.041*cheek55
 // Follow the lifted shoulder until the hem clears the hip, then widen for the counter.
 const capeFollow=(S(t,6.32,6.68)-S(t,6.99,7.67))*(soft?.26:1)
 if(capeFollow){
  const rise=S(t,6.27,6.99),drift=S(t,6.31,7.17)
  eye.lerp(path47.set(-.62-3.44*drift,1.38+4.55*rise,61.15+1.3*narrow),capeFollow)
  aim47.lerp(path47.set(-1.24-2.46*drift,1.74+4.52*rise,57.86),capeFollow)
 }
 // Keep the passing fist on the far edge of the face silhouette.
 const evade=S(t,4.55,5.13)-S(t,5.34,5.82)
 const inside=S(t,5.25,5.7)-S(t,5.83,6.18)
 eye.x-=(soft?.55:1)*(2.62*evade-1.52*(S(t,5.29,5.53)-S(t,5.57,5.93))+.65*inside)
 eye.y+=.26*evade-.18*inside
 eye.z+=(.81*evade-2.22*inside)*(1-.42*narrow)
 aim47.x+=.24*evade-.34*inside
 aim47.y+=.24*evade-.05*inside
 const rush62=S(t,6.94,7.38)-S(t,7.44,8.04)
 const approach62=S(t,6.69,7.04)-S(t,7.15,7.48)
 eye.lerp(path47.set(-1.05,6.54,62.3+2*narrow),approach62*.71)
 aim47.lerp(path47.set(-2.74,6.48,58.14),approach62*.73)
 eye.lerp(path47.set(3.67,2.18,62.9+2.4*narrow),rush62*(soft?.54:.91))
 aim47.lerp(path47.set(.77,2.44,58.15),rush62)
 const counter63=S(t,7.38,7.59)-S(t,7.67,8.045)
 eye.lerp(path47.set(1.44,3.37,61.95+narrow*2.6),counter63*(soft?.47:.88))
 aim47.lerp(path47.set(.05,3.43,58.25),counter63)
 cam.lookAt(aim47)
 cam.rotateZ(ease*(.22*bank*chase+.21*skim*chase+.19*Math.sin(t*5)*focus-.175*duck+.11*p.air-.28*skim+.072*kick-.09*zoom))
 cam.fov=Math.min(105,55-10*close-6*cheek55+7*rise54+12*surge*chase+11*focus+10*duck+13*pull+14*p.air-12*zoom+17*narrow)
 cam.updateProjectionMatrix()
}
export function finaleFX({trace,meteor,cuff,obj,put,chip,ring,spear,cloud,glow,eruption,arcs,radiance}){
 const steps=steps46({obj,meteor,cuff,trace,chip,put})
 const q=new Vector3(),d=new Vector3(),origin=new Vector3()
 return (t,hot,cold,soft,reply)=>{
  const p=pose45(t)
  steps(t,hot,cold)
  const crush=S(t,12.18,12.38)-S(t,12.99,13.22)
  const burn=S(t,4.04,4.56)-S(t,5.37,5.96)
  const size=.13+.34*p.block+.10*p.bind+(.92-.55*(S(t,4.65,5.08)-S(t,5.78,6.04)))*burn+.47*p.firePulse+1.47*p.plunge+.64*p.lock-.61*p.end
  eruption.visible=t>.12
  eruption.scale.set(size*(1-.36*crush),size,size)
  eruption.rotation.set(-1.35+.57*p.lean,0,p.lean*.52-.64*p.plunge)
  eruption.position.copy(hot)
  if(reply?.power>0){
   const {power,drive,target}=reply
   const swell=power*(.34+.60*drive+.036*Math.sin(t*34))
   eruption.scale.set(size+1.24*swell,size+swell,size+swell)
   d.subVectors(target,hot).normalize()
   eruption.rotateOnWorldAxis(Z,drive*Math.atan2(d.y,d.x))
   eruption.position.addScaledVector(d,.23*swell)
   glow.position.copy(hot);glow.color.setHex(0xff480c);glow.intensity=(soft?1.4:4.1)*power
   for(let j=0;j<46;j++){
    const u=(j*.618+t*2.6)%1,a=j*2.4,r=(.28+.61*u)*swell
    obj.position.copy(hot).addScaledVector(d,-u*1.33*drive)
    obj.position.y+=r*Math.cos(a)-.43*u*u
    obj.position.z+=r*Math.sin(a)
    obj.rotation.set(a,0,-.91)
    const w=.044*(1-u)*power
    put(chip,w*2.2,w,w,j%3?0xff3910:0xffaf26)
   }
  }
  const ai=reply?.ai
  if(ai?.strike>0){
   eruption.scale.multiplyScalar(1-.77*ai.strike)
   eruption.position.z+=.25*ai.strike
  }
  if(ai?.contact>=0&&ai.contact<.29){
   const life=ai.contact/.29
   glow.position.copy(ai.point);glow.color.setHex(0x73eaff);glow.intensity=(soft?1:3.8)*(1-life)**2
   for(let j=0;j<54;j++){
    const a=j*2.4,r=(.14+1.82*life)*(.58+.41*Math.sin(13*j))
    obj.position.copy(ai.point)
    obj.position.x+=r*Math.cos(a)-.48*life
    obj.position.y+=r*Math.sin(a)+life*(.57-life)
    obj.position.z+=r*Math.sin(9*j)
    obj.rotation.set(3*life,a,a)
    const w=.035*(1-life)
    put(chip,w*2.65,w,w,j%4?0x90eaff:0xff5a1c)
   }
  }
  if(p.lock>0)eruption.position.x-=.35*p.lock*(1-p.end)
  for(let i=0;i<3;i++){
   const dt=t-parries[i],form=S(dt,-1,-.59)
   if(dt< -1)continue
   origin.set(2.72,2.28+.51*i,57.18+i*.78)
   if(dt<0){
    q.copy(cold).lerp(origin,form)
    d.subVectors(hot,q).normalize()
    obj.position.copy(q).lerp(hot,S(dt,-.59,0)).addScaledVector(d,-.92*form)
    obj.quaternion.setFromUnitVectors(Z,d);put(spear,form,form,.86*form)
   }else if(t<5.36){
    // Shattered tips retain their initial angular distribution as they form a cuff.
    const back=S(t,2.56,3.59),blast=Math.max(0,t-4.56)
    for(let j=0;j<42;j++){
     const a=j*2.4+2.1*i+(3.2+3*back)*Math.min(t,3.78)
     const r=(.26+.13*Math.sin(j*4)**2)+(1-back)*(1-Math.exp(-6*dt))*(.85+.57*Math.cos(j)**2)+blast*(3+5*Math.sin(j)**2)
     obj.position.set(hot.x+(1-back)*Math.sin(j*17)*r-.14*back+blast*Math.cos(j*13)*6,
      hot.y+r*Math.sin(a)-blast*blast*5,hot.z+r*Math.cos(a))
     obj.rotation.set(a,.7*i,j+blast*6)
     const w=(.025+.087*back+.023*Math.sin(j)**2)*(1-S(blast,.23,.78))
     put(cuff,w,w*(1.7+.6*Math.sin(j)),w*.68,j%3?0x8eefff:0xffffff)
    }
   }
  }
  if(t>12.55&&t<13.04){
   const intensity=S(t,12.55,12.89)
   arcs(t-12.18,.5+p.thrust,.52,soft,.14+.094*intensity,1.54+p.height,58.28)
   radiance.visible=true;radiance.position.set(.5+p.thrust,1.54+p.height,58.28)
   radiance.scale.setScalar(1.9+1.6*intensity)
   radiance.material.uniforms.age.value=t;radiance.material.uniforms.strength.value=.28+.44*intensity
  }
  for(const b of beats){
   const u=t-b
   if(u<0||u>.69)continue
   const end=b>=12,contact=b===6.23?cold:hot
   q.copy(contact)
   if(end)q.copy(contacts[b===12.18?5:6].origin)
   if(b===5.18){
    // A missed cross sheds embers along its path, without a contact flash.
    for(let j=0;j<32;j++){
     const a=2.4*j,life=(j%9)/13+u*2.8
     if(life>=1)continue
     const r=.24+.18*life,w=.021*(1-life)
     obj.position.set(q.x-.98*life,q.y+Math.cos(a)*r-.17*life*life,q.z+Math.sin(a)*r)
     obj.rotation.set(0,.15*Math.sin(a),-.24*life)
     put(chip,w*4,w,w,j%2?0xff6020:0xffbe57)
    }
    continue
   }
   if(b===6.23)q.copy(contacts[4].origin)
   const fade=(1-S(u,.09,.68))*(b===6.23?.64*S(u,.043,.135):1)
   glow.position.copy(q);glow.color.setHex(b===6.23?0x8eefff:0xff8028)
   glow.intensity=fade*(soft?1:3.7)
   const radius=.09+(end?5:2.2)*(1-Math.exp(-5*u))
   obj.position.copy(q);obj.rotation.set(.72,1.09,b)
   put(ring,radius,radius,radius,b===6.23?0xa1faff:0xff9d63)
   ring.material.opacity=.43*fade
   if(b>=4.56&&u<.44&&(b!==6.23||u>.19)){
    arcs(u*2.3,q.x,.48,soft,(end?.24:.112)*(1-S(u,.14,.44)),q.y,q.z)
    radiance.visible=true;radiance.position.copy(q);radiance.scale.setScalar(end?3.4:1.28)
    radiance.material.uniforms.age.value=u;radiance.material.uniforms.strength.value=.67*fade
   }
   for(let j=0;j<(end?149:72);j++){
    const a=j*2.4+b,r=u*(2+Math.sin(j*17)**2*6)
    obj.position.set(q.x+r*Math.cos(a)-(b===6.23?.93*u:0),q.y+r*Math.sin(a)-3*u*u+(b===6.23?2.7*u:0),q.z+r*Math.cos(7*j))
    obj.rotation.set(a,j,u*14)
    const w=(.014+.038*Math.cos(j*33)**4)*fade
    put(chip,w,2.2*w,.8*w,j%2?0xff6011:0x8aefff)
   }
   if(b===4.56||b===13.04)for(let j=0;j<18;j++){
    const a=j*2.4,r=u*(1+3*Math.sin(j)**2)
    obj.position.set(q.x+r*Math.cos(a),q.y+r*Math.sin(a)+u,q.z+r*.68)
    obj.rotation.set(0,0,0);put(cloud,.51+u*4,a,.38*fade,0xb3e8ff)
   }
  }
 }
}
