import {clip46} from './switch46.js'
import {Quaternion,Vector3,MathUtils} from 'three'
import data from './flight44.json' with {type:'json'}
// Clip rotations are absolute in world space. Resolve parents first and leave
// skinned bone lengths untouched. The GLB pose takes back control during recovery.
export function ragdoll(root,key){
 const {names,frames}=data[key]
 const other=data[key==='red'?'cold':'red']
 const bones=names.map(n=>root.getObjectByName(n))
 const saved=bones.map(()=>new Quaternion())
 const q=new Quaternion(),r=new Quaternion(),parent=new Quaternion()
 const pelvis=new Vector3(),dest=new Vector3(),next=new Vector3()
 let applied=false
 return (t,attack=-1,encore=-1)=>{
  if(applied){
   for(let i=0;i<bones.length;i++)bones[i].quaternion.copy(saved[i])
   applied=false
  }
  if(attack>=0&&attack<.3){
   const f=attack*60,k=Math.floor(f),u=f-k
   const w=.68*(1-MathUtils.smoothstep(attack,.062,.30))
   applied=true
   for(let i=0;i<bones.length;i++){
    const bone=bones[i]
    saved[i].copy(bone.quaternion)
    q.fromArray(other.counter[k],4*i).normalize().slerp(r.fromArray(other.counter[k+1],4*i).normalize(),u)
    bone.parent.getWorldQuaternion(parent)
    bone.quaternion.slerp(parent.invert().multiply(q),w)
   }
   return
  }
  const clip=encore>=0?clip46(key,encore):null
  if(clip)t=clip.age
  if(!(t>=0&&t<1))return
  const source=clip?clip.frames:frames
  const f=t*60,k=Math.floor(f),a=source[k],b=source[k+1],u=f-k
  const weight=clip?clip.mix:1-MathUtils.smoothstep(t,.36,.92)
  if(t>=.99)return
  applied=weight>0
  for(let i=0;weight>0&&i<bones.length;i++){
   const bone=bones[i],j=3+4*i
   saved[i].copy(bone.quaternion)
   q.fromArray(a,j).normalize().slerp(r.fromArray(b,j).normalize(),u)
   bone.parent.getWorldQuaternion(parent)
   bone.quaternion.slerp(parent.invert().multiply(q),weight)
  }
  bones[0].getWorldPosition(pelvis)
  dest.fromArray(a).lerp(next.fromArray(b),u).multiplyScalar(.0001)
  if(clip)dest.y+=clip.dy
  root.position.addScaledVector(dest.sub(pelvis),clip?clip.travel:1-MathUtils.smoothstep(t,.49,.99))
 }
}
