import * as T from 'three'
import events from './hits.json' with {type:'json'}
import {shifts} from './physics.js'
// Small spall ejected at the actual contact frame; the large chunks use the Cannon rigid body cache.
export function spall(scene){
 const mesh=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshStandardMaterial({color:0xacdeff,emissive:0x427291,flatShading:true,roughness:.24}),events.length*13)
 mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(mesh)
 const o=new T.Object3D()
 return (time,z)=>{
  let n=0
  for(let i=0;i<events.length;i++){
   const [frame,kind,speed,x,y,depth,g]=events[i],age=time-frame/60
   if(age<0||age>1.34||depth>z+6||depth<z-50)continue
   const u=age*speed
   for(let j=0;j<13;j++){
    const a=i*41+j*2.4,b=Math.sin(a*7.2),scale=(.026+.115*(.5+.5*b))*(1-age/1.34)
    o.position.set(x+shifts[g]-Math.sign(x)*u*(1.41+.72*Math.sin(a)),y+u*(.84+b)-4.905*age*age,depth+u*.97*Math.cos(a))
    if(o.position.y< -1)continue
    o.rotation.set(a+u,b*4+u*2,a-u);o.scale.set(scale,.6*scale,scale*(1.6+b))
    o.updateMatrix();mesh.setMatrixAt(n++,o.matrix)
   }
  }
  mesh.visible=n>0;mesh.count=n
  if(n){mesh.instanceMatrix.clearUpdateRanges();mesh.instanceMatrix.addUpdateRange(0,n*16);mesh.instanceMatrix.needsUpdate=true}
 }
}
