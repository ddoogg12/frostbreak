import {MathUtils,Vector3,Quaternion} from 'three'
import data from './motion52.json' with {type:'json'}
const S=MathUtils.smoothstep
const start={bird:0,spear:5,ice:10,eruption:0,hound:5,meteor:10}
const ends={bird:3.85,spear:3.4,ice:3.85,eruption:3.6,hound:3.55,meteor:3.05}
export function castLayer(actor,isRed){
 const {names,stream}=data[isRed?'Akainu':'Kuzan']
 const samples=new Int16Array(Uint8Array.from(atob(stream),c=>c.charCodeAt(0)).buffer)
 const bones=names.map(n=>actor.getObjectByName(n))
 const saved=bones.map(()=>({p:new Vector3(),q:new Quaternion()}))
 const q=new Quaternion(),r=new Quaternion(),p=new Vector3()
 let active=false
 function reset(){
  if(!active)return
  for(let i=0;i<bones.length;i++){
   bones[i].position.copy(saved[i].p);bones[i].quaternion.copy(saved[i].q)
  }
  active=false
 }
 function sample(time,w=1,solo=false){
  if(!(w>0))return
  const frame=MathUtils.clamp(time*30,0,450),f=Math.min(449,Math.floor(frame)),a=frame-f,stride=bones.length*7
  for(let i=0;i<bones.length;i++){
   const b=bones[i],o=f*stride+i*7,k=o+stride
   if(!active){saved[i].p.copy(b.position);saved[i].q.copy(b.quaternion)}
   // The encounter controller owns world travel and knockback.
   if(i===0&&!solo)continue
   q.fromArray(samples,o+3).normalize();r.fromArray(samples,k+3).normalize()
   b.quaternion.slerp(q.slerp(r,a),w)
   for(let j=0;j<3;j++)p.setComponent(j,MathUtils.lerp(samples[o+j],samples[k+j],a)/8000)
   b.position.lerp(p,w)
  }
  active=true
 }
 function pose(skill,t,strength=1){
  const end=ends[skill]
  sample(start[skill]+t,strength*S(t,0,.32)*(1-S(t,end-.82,end)))
 }
 return {reset,pose,clip:t=>sample(t,1,true),sample}
}
