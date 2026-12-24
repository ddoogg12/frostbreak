import * as T from 'three'
// Pick vertices that lost ice during the first 0.33 s, then follow ballistic
// paths in world space. One instanced mesh for meltwater and brittle spall.
export function flashSpray(group,thermal,count,source){
 const points=[]
 for(let j=0;j<count;j++)if(thermal[count*10+j]>24)points.push(j)
 const o=new T.Object3D(),n=156,starts=new Float32Array(3*n),axis=new T.Vector3(0,1,0),vel=new T.Vector3()
 const shards=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({
  roughness:.14,metalness:.14,flatShading:true,emissive:0x163443
 }),n)
 shards.frustumCulled=false;shards.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(shards)
 const color=new T.Color()
 for(let i=0;i<n;i++){
  source(points[(i*263)%points.length],.1+(i%16)*.019).toArray(starts,3*i)
 }
 return t=>{
  shards.visible=t>.1&&t<1.59
  if(!shards.visible)return
  let k=0
  for(let i=0;i<n;i++){
   const a=i*2.39996,launch=.1+(i%16)*.019,age=t-launch
   if(age<0||age>1.16)continue
   const x=starts[3*i],y=starts[3*i+1],z=starts[3*i+2]
   const vx=-5+Math.cos(a)*5.5,vy=4.9+Math.sin(a)*5.7,vz=10+10*Math.sin(i*8.1)**2
   o.position.set(x+vx*age,y+vy*age-5.2*age*age,z+vz*age)
   const r=(i%5?.018:.072)*(.64+.49*Math.cos(57*i))*Math.sin(age*2.708)
   if(i%5){o.quaternion.setFromUnitVectors(axis,vel.set(vx,vy-10.4*age,vz).normalize());o.scale.set(r,r*3.3,r)}
   else{o.rotation.set(a+age*6,i+age*10,a);o.scale.set(r,r*1.65,r*.72)}
   o.updateMatrix()
   shards.setMatrixAt(k,o.matrix);shards.setColorAt(k++,color.setHex(i%5?0xbbeaff:0x559ccb))
  }
  shards.count=k;shards.instanceMatrix.needsUpdate=shards.instanceColor.needsUpdate=k>0
 }
}
