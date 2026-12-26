import {MathUtils,Color,Vector3} from 'three'
import sim from './flight46.json' with {type:'json'}
const S=MathUtils.smoothstep
export const fallTimes=[8.76,9.44,10.12]
export const height46=t=>1.52*(S(t,11.2,12.18)-S(t,12.44,13.91))
export function clip46(key,t){
 const upper=t<10,age=t-(upper?6.23:12.18)
 if(age<0||age>=.99)return null
 const defend=upper===(key==='red'),clip=upper?sim.upper:sim.slam
 return {age,frames:defend?clip.frames:clip.returnFrames,
  mix:upper?(defend?1-S(age,.32,.89):1-S(age,.13,.5)):1-S(age,.15,.54),
  travel:upper?(defend?1-S(age,.61,.99):1-S(age,.14,.53)):1-S(age,.14,.5),
  dy:height46(t)}
}
export function salvo(t){
 const wind=S(t,7.12,7.63)-S(t,9.36,10.06)
 let fire=0,frost=0
 for(const h of fallTimes){
  fire+=S(t,h-1.16,h-.92)-S(t,h-.92,h-.61)
  frost+=S(t,h-.47,h-.16)-S(t,h-.16,h+.11)
 }
 const jump=S(t,8.9,9.44)+S(t,9.58,10.12)+S(t,10.26,10.84)
 const launch=S(t,10.87,11.45),drop=S(t,11.38,12.18)
 const leap=jump*.93+.55*Math.abs(Math.sin(Math.PI*jump))+1.64*launch-4.43*drop
 return {wind,fire,frost,jump,launch,drop,leap}
}
export const rest=[[1.52,-.16,58],[.34,.77,58.67],[1.23,1.7,58]]
export function foot47(v,i,side,t){
 return v.set(.21*side*(i===1?-1:1),.065-.085*(S(t,0,.093)-S(t,.093,.14))+1.6*S(t,.14,.39),side*.14)
}
export function steps46({obj,meteor,cuff,trace,chip,put}){
 const normal=new Vector3(),x=new Vector3(1,0,0),z=new Vector3(0,0,1),from=new Vector3(),to=new Vector3(),dir=new Vector3(),tint=new Color()
 return (t,hot,cold,visibility=1)=>{
  if(t<7.49||t>11.77)return
  for(let i=0;i<3;i++){
   const dt=t-fallTimes[i]
   if(dt< -1.23||dt>1.64)continue
   const form=S(dt,-1.23,-.96),u=S(dt,-.96,0),freeze=S(dt,-.25,.01)
   const shatter=Math.max(0,dt+.17)
   from.set(-2.22+.35*i,7.1+.22*i,58.5).lerp(hot,1-form)
   to.fromArray(rest[i])
   dir.subVectors(to,from).normalize()
   obj.position.lerpVectors(from,to,u)
   obj.position.x-=(i===2?3.8:1.42)*Math.sin(Math.PI*u)
   obj.position.y+=1.29*Math.sin(Math.PI*u)
   obj.position.z+=(i===1?2.55:-2.48)*Math.sin(Math.PI*u)
   obj.quaternion.setFromUnitVectors(x,dir)
   const w=visibility*(.89-.35*S(dt,-.41,-.21))*form*(1-S(shatter,0,.15))
   put(meteor,w,w,w,tint.setRGB(freeze,0,0))
   if(dt<0){
    obj.quaternion.setFromUnitVectors(z,dir)
    put(trace,.23*w,.23*w,2.45*w,0xff500e)
    if(dt>-.42){
     const radius=S(dt,-.42,-.24)*(1-freeze)
     dir.subVectors(obj.position,cold)
     obj.quaternion.setFromUnitVectors(z,normal.copy(dir).normalize())
     put(trace,.15*radius,.15*radius,dir.length(),0x50deff)
    }
   }
   if(dt>-.22&&dt<.29){
    const wave=S(dt,-.22,.27)
    for(let j=0;j<26;j++){
     const a=j*2.4,r=.25+wave*(.53+Math.sin(j*7)**2)
     obj.position.set(to.x+r*Math.cos(a),to.y+r*.85+Math.sin(3*j)*r*.67,to.z+r*Math.sin(a))
     obj.rotation.set(t*5,j,a)
     const v=.062*Math.sin(Math.PI*wave)
     put(chip,v,v*2.8,v,0xa1f6ff)
    }
   }
  }
 }
}
