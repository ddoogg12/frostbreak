// Seconds after landing. The same beat sheet drives poses, camera and contact effects.
import {MathUtils,Vector3} from 'three'
const S=MathUtils.smoothstep,P=Math.PI,Z=new Vector3(0,0,1)
export const parries=[1.37,1.93,2.49]
export const beats=[...parries,4.56,5.18,6.23,8.18,9.04]
const pulse=(u,a,b)=>S(u,-a,0)-S(u,.035,b)
export function pose45(t){
 const enter=S(t,0,.63),bind=S(t,2.52,3.54)-S(t,4.18,4.56)
 const lunge=S(t,4.28,5.18),slip=pulse(t-5.2,.4,.52)
 const hook=pulse(t-6.23,.41,.58),rise=S(t,6.23,6.99),dive=S(t,7.16,8.18)
 const air=rise-dive,lock=S(t,7.48,8.18),end=S(t,9.04,9.93)
 let block=0,cast=0,tilt=0
 for(const [i,b] of parries.entries()){
  const v=pulse(t-b,.23,.26)
  block+=v;tilt+=v*[.32,-.26,.18][i];cast+=pulse(t-b+.57,.22,.34)
 }
 const strain=bind*.033*Math.sin(t*48)
 const rush=pulse(t-5.18,.66,.62)
 const thrust=.11*Math.sin((t-8.18)*10)*(lock-end)
 const recoil=S(t,6.23,6.46)-S(t,6.46,7.48)
 return {enter,bind,block,hook,tilt,slip,rush,lock,end,
  ice:4.57+(1.16-4.57)*enter+.64*cast+.29*bind+.64*hook+.64*lock-.52*end,
  fire:4.57+(1.15-4.57)*enter+.65*block+.41*bind+.65*rush+.65*lock-.56*end,
  cx:3.69-.38*enter-1.79*lunge+.58*slip-.68*hook-.05*lock+1.72*end+thrust,
  cy:.1*cast-.31*slip+.39*hook+2.56*air+.32*recoil,
  cz:58-1.01*slip+.17*bind,
  rx:-2.69+.35*enter+.61*block+.42*bind+1.93*lunge+.42*hook-1.95*air-.06*lock-1.8*end+thrust,
  ry:tilt+.72*rush+strain+5.54*air+.29*hook,
  rz:58+1.09*rush+.36*air,
  lean:-.05*bind-.46*rush+.54*recoil-.52*Math.sin(P*dive)+.12*end,
  dodge:.69*slip-.32*hook+.19*end,air,thrust}
}
export function finaleCamera(t,cam,soft){
 const p=pose45(t),eye=cam.position
 const focus=S(t,.42,1.24)-S(t,4.36,5.11),duck=pulse(t-5.2,.57,.58)
 const zoom=S(t,7.41,8.16)-S(t,8.93,9.64)
 const pull=pulse(t-4.76,.2,.53)+pulse(t-9.29,.25,.67)
 const swoop=Math.sin(P*S(t,1.2,4.55))
 const narrow=S(1-cam.aspect,0,.57)
 let kick=0
 if(!soft)for(const b of beats)if(t>=b)kick+=Math.sin(61*(t-b))*Math.exp(-11*(t-b))
 const ease=soft?.28:1
 eye.set(.64-2.5*swoop+1.14*p.air+1.14*duck-.92*zoom,
  1.67+3.72*p.air+.44*swoop-1.03*duck*ease+.084*kick,
  64.62-3.16*focus-2.7*p.hook-3.83*duck*ease-3.91*zoom+2.32*pull+.25*kick+1.13*p.air+
  narrow*(8.36-6.05*focus-4*duck-6*zoom-3*p.air)+(soft?1.3*p.enter:0))
 const x=.02+.49*S(t,0,.45)-2.12*focus-.42*p.bind+.32*duck+.75*p.thrust
 cam.lookAt(x,1.4+.18*focus-.04*p.bind+4.29*p.air+.26*zoom+.21*duck+.29*p.hook,58+.26*zoom)
 cam.rotateZ(ease*(.19*Math.sin(t*5)*focus-.37*duck+.28*p.air+.072*kick-.09*zoom))
 cam.fov=Math.min(105,55+11*focus+24*duck+13*pull+9*p.air-12*zoom+17*narrow)
 cam.updateProjectionMatrix()
}
export function finaleFX({cuff,obj,put,chip,ring,spear,cloud,glow,eruption,arcs,radiance}){
 const q=new Vector3(),d=new Vector3(),origin=new Vector3()
 return (t,hot,cold,soft)=>{
  const p=pose45(t)
  const crush=S(t,8.18,8.38)-S(t,8.99,9.22)
  const burn=S(t,4.04,4.56)-S(t,5.37,5.96)
  const size=.13+.34*p.block+.10*p.bind+.92*burn+.64*p.lock-.61*p.end
  eruption.visible=t>.12
  eruption.scale.set(size*(1-.36*crush),size,size)
  eruption.rotation.set(-1.35+.57*p.lean,0,p.lean*.52)
  eruption.position.copy(hot)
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
  if(t>8.55&&t<9.04){
   const intensity=S(t,8.55,8.89)
   arcs(t-8.18,.5+p.thrust,.52,soft,.14+.094*intensity,1.54,58.28)
   radiance.visible=true;radiance.position.set(.5+p.thrust,1.54,58.28)
   radiance.scale.setScalar(1.9+1.6*intensity)
   radiance.material.uniforms.age.value=t;radiance.material.uniforms.strength.value=.28+.44*intensity
  }
  for(const b of beats){
   const u=t-b
   if(u<0||u>.69)continue
   const end=b>=8,contact=b===6.23?cold:hot
   q.copy(contact)
   if(end)q.set(.5+p.thrust,1.54,58.28)
   if(b===5.18)q.x+=.6
   if(b===6.23)q.x-=.24
   const fade=1-S(u,.09,.68)
   glow.position.copy(q);glow.color.setHex(b===6.23?0x8eefff:0xff8028)
   glow.intensity=fade*(soft?1:3.7)
   const radius=.09+(end?5:2.2)*(1-Math.exp(-5*u))
   obj.position.copy(q);obj.rotation.set(.72,1.09,b)
   put(ring,radius,radius,radius,b===6.23?0xa1faff:0xff9d63)
   ring.material.opacity=.43*fade
   if(b>=4.56&&u<.44){
    arcs(u*2.3,q.x,.48,soft,(end?.24:.112)*(1-S(u,.14,.44)),q.y,q.z)
    radiance.visible=true;radiance.position.copy(q);radiance.scale.setScalar(end?3.4:1.28)
    radiance.material.uniforms.age.value=u;radiance.material.uniforms.strength.value=.67*fade
   }
   for(let j=0;j<(end?149:72);j++){
    const a=j*2.4+b,r=u*(2+Math.sin(j*17)**2*6)
    obj.position.set(q.x+r*Math.cos(a),q.y+r*Math.sin(a)-3*u*u,q.z+r*Math.cos(7*j))
    obj.rotation.set(a,j,u*14)
    const w=(.014+.038*Math.cos(j*33)**4)*fade
    put(chip,w,2.2*w,.8*w,j%2?0xff6011:0x8aefff)
   }
   if(b===4.56||b===9.04)for(let j=0;j<18;j++){
    const a=j*2.4,r=u*(1+3*Math.sin(j)**2)
    obj.position.set(q.x+r*Math.cos(a),q.y+r*Math.sin(a)+u,q.z+r*.68)
    obj.rotation.set(0,0,0);put(cloud,.51+u*4,a,.38*fade,0xb3e8ff)
   }
  }
 }
}
