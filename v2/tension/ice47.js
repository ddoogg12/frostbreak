import * as T from 'three'
import data from './steps47.json' with {type:'json'}
import {rest,fallTimes} from './switch46.js'
const S=T.MathUtils.smoothstep
export function ice47(root){
 const clips=data.map(d=>new Int16Array(Uint8Array.from(atob(d.frames),c=>c.charCodeAt(0)).buffer))
 const g=new T.BufferGeometry(),index=[],colors=[]
 // Up to two platforms overlap. Stream only active vertices, share one draw.
 for(let i=0;i<50;i++){
  for(const [a,b,c,d] of [[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])
   index.push(8*i+a,8*i+b,8*i+c,8*i+a,8*i+c,8*i+d)
  for(let k=0;k<8;k++)colors.push(...(k<4?[.48+.15*Math.sin(i),.92,1]:[.008,.16,.46]))
 }
 const pos=new T.BufferAttribute(new Float32Array(1200),3).setUsage(T.DynamicDrawUsage)
 g.setIndex(index);g.setAttribute('position',pos);g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({flatShading:true,vertexColors:true,roughness:.24,emissive:0x104565}))
 mesh.frustumCulled=false;root.add(mesh)
 const q=new T.Quaternion(),r=new T.Quaternion(),v=new T.Vector3()
 return t=>{
  let n=0
  for(let i=0;i<3;i++){
   const age=t-fallTimes[i]
   if(age<=-.23||age>=1)continue
   const a=clips[i],f=Math.max(0,age*60),u=f%1,form=S(age,-.23,-.026)
   const [x,y,z]=rest[i]
   let j=Math.floor(f)*175
   for(const cell of data[i].cells){
    const dx=T.MathUtils.lerp(a[j],a[j+175],u)/2500,dy=T.MathUtils.lerp(a[j+1],a[j+176],u)/2500,dz=T.MathUtils.lerp(a[j+2],a[j+177],u)/2500
    q.fromArray(a,j+3).normalize().slerp(r.fromArray(a,j+178).normalize(),u)
    const scale=form*(1-.105*S(age-.09*Math.hypot(dx,dz),0,.093))*(1-S(age,.62,1))
    for(let k=0;k<24;k+=3){
     v.fromArray(cell,k).applyQuaternion(q)
     pos.setXYZ(n++,x+dx*form+scale*v.x,y+.16+dy+scale*v.y,z+dz*form+scale*v.z)
    }
    j+=7
   }
  }
  mesh.visible=n>0
  if(n){g.setDrawRange(0,n/8*36);pos.needsUpdate=true}
 }
}
