import * as T from 'three'
import meta from './slabs.json' with {type:'json'}
export const shifts=[2,2,-2,2,0,1.15,-2,1.7,0]
export function simulation(scene,mat,data){
 const V=T.Vector3,groups=new Map(),m=new T.Matrix4(),s=new V(1,1,1),q=new T.Quaternion(),r=new T.Quaternion(),p=new V(),p2=new V()
 for(const [g,start,length,offset,v] of meta){
  const id=JSON.stringify(v)
  if(!groups.has(id)){
   const faces=v.length===4?[[0,1,2],[0,1,3],[0,2,3],[1,2,3]]:[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]]
   const pos=[]
   for(const f of faces){
    const [a,b,c]=f.map(i=>new V(...v[i]))
    if(b.sub(a).cross(c.sub(a)).dot(a)<0)f.reverse()
    for(let i=1;i<f.length-1;i++)pos.push(...v[f[0]],...v[f[i]],...v[f[i+1]])
   }
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.computeVertexNormals()
   groups.set(id,{geo,bodies:[]})
  }
  groups.get(id).bodies.push({g,start,length,offset,large:v.length===8})
 }
 for(const a of groups.values()){
  const obj=a.mesh=new T.InstancedMesh(a.geo,mat,a.bodies.length)
  obj.frustumCulled=false;obj.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(obj)
 }
 return (time,camZ,check=false)=>{
  for(const {mesh,bodies} of groups.values()){
   let count=0
   for(const {g,start,length,offset,large} of bodies){
    if(!check&&(data[offset+2]/128>camZ+14||data[offset+2]/128<camZ-100))continue
    const frame=time*60-start
    if(frame<0&&!large||frame>=length&&length<162&&large&&start+length<=900)continue
    const f=Math.min(length-1,Math.max(0,frame)),j=Math.floor(f/2),u=(f-j*2)/Math.min(2,Math.max(1,length-1-j*2)),a=offset+j*7,b=a+(u>0?7:0)
    p.fromArray(data,a).lerp(p2.fromArray(data,b),u).multiplyScalar(1/128)
    p.x+=shifts[g]
    q.fromArray(data,a+3).normalize().slerp(r.fromArray(data,b+3).normalize(),u)
    m.compose(p,q,s);mesh.setMatrixAt(count++,m)
   }
   mesh.count=count;mesh.visible=count>0;if(count){mesh.instanceMatrix.clearUpdateRanges();mesh.instanceMatrix.addUpdateRange(0,count*16);mesh.instanceMatrix.needsUpdate=true}
  }
 }
}
