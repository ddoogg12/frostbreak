import {Quaternion,MathUtils,Vector3} from 'three'
import clips from './reaction42.json' with {type:'json'}
const S=MathUtils.smoothstep
export function reaction(root,key){
 const {frames,names}=clips[key],q=new Quaternion(),r=new Quaternion()
 const joints=names.map(n=>root.getObjectByName(n))
 const saved=joints.map(()=>new Quaternion())
 let applied=false
 return function sample(t){
  if(applied){
   joints.forEach((b,i)=>b.quaternion.copy(saved[i]))
   applied=false
  }
  if(!(t>=0&&t<1))return
  const f=t*60,k=Math.floor(f)
  joints.forEach((b,i)=>{
   saved[i].copy(b.quaternion)
   q.fromArray(frames[k],4*i).normalize()
   r.fromArray(frames[k+1],4*i).normalize()
   b.quaternion.multiply(q.slerp(r,f-k))
  })
  applied=true
 }
}
export function throwback(t){
 const a=Math.max(0,t)
 return (1-(1-Math.min(a/.5,1))**3)*(1-S(a,.48,1))
}
export function drive(t){
 return S(t,-.29,-.02)-S(t,.04,.36)
}
export const passTimes=[53.63,56.13]
export const point=(i,alt)=>new Vector3([.5,.01,.99,.5][i],alt+[1.54,1.77,1.27,1.54][i],i===1||i===2?58:58.28)
