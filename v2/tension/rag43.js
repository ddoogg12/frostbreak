import {Quaternion,Vector3,MathUtils} from 'three'
import data from './flight43.json' with {type:'json'}
// Clip rotations are absolute in world space. Resolve parents first and leave
// skinned bone lengths untouched. The GLB pose takes back control during recovery.
export function ragdoll(root,key){
 const {names,frames}=data[key]
 const bones=names.map(n=>root.getObjectByName(n))
 const saved=bones.map(()=>new Quaternion())
 const q=new Quaternion(),r=new Quaternion(),parent=new Quaternion()
 const pelvis=new Vector3(),dest=new Vector3(),next=new Vector3()
 let applied=false
 return t=>{
  if(applied){
   for(let i=0;i<bones.length;i++)bones[i].quaternion.copy(saved[i])
   applied=false
  }
  if(!(t>=0&&t<1))return
  const f=t*60,k=Math.floor(f),a=frames[k],b=frames[k+1],u=f-k
  const weight=1-MathUtils.smoothstep(t,.36,.92)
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
  root.position.addScaledVector(dest.sub(pelvis),1-MathUtils.smoothstep(t,.49,.99))
 }
}
