import * as T from 'three'
import {fissure} from './fissure.js'
import {volume} from './volume.js'
import {solveBlast} from './blastRide.js'
import {flight} from './front.js'
const S=T.MathUtils.smoothstep,offset=17*48**3,plane=32*32*3
export function shellGrid(data){
 if(data.byteLength!==offset+121*(plane+4096))throw Error('Invalid breakout cache')
 return new Uint8Array(data,offset,121*plane)
}
export function debris(grid,hit){
 const result=[],eye=new T.PerspectiveCamera(),p=new T.Vector3()
 for(let i=0;i<130;i++){
  const y=.04+1.91*(i/130),b=i*2.4,r=(y>1.7?.17:.25)+.15*Math.sin(i*17)**2
  const start=new T.Vector3(-1.16+Math.cos(b)*r,y,Math.sin(b)*.71*r)
  const pixel=3*(32*Math.floor(y/2.12*32)+Math.floor((Math.atan2(start.z,start.x+1.16)/Math.PI*.5+1)%1*32))
  const solid=1-grid[81*plane+pixel]/255
  const delay=4.08+.12*Math.sin(32*i)**2
  const speed=new T.Vector3(5.45*Math.cos(b),1.42+2.9*Math.cos(44*i),4.7*Math.sin(b))
  result.push({start,speed,pixel,solid,delay,i})
 }
 // Aim the launch cone of a few thicker, still-solid chips near the flight path.
 // After launch the trajectories are purely ballistic, independent of the eye.
 const near=result.filter(x=>x.start.y>.38&&x.start.y<1.7&&x.start.z>0).sort((a,b)=>b.solid-a.solid)
 near.slice(0,7).forEach(({start,speed,delay},j)=>{
  const length=.32+.082*j
  flight(hit+delay+length,eye,false)
  p.set((j%2?1:-1)*(.31+.09*Math.sin(j)),.2*Math.cos(4*j),-.17).applyQuaternion(eye.quaternion).add(eye.position)
  speed.subVectors(p,start).multiplyScalar(1/length);speed.y+=4.905*length
 })
 return result
}
export function vent(layer,bytes,hit){
 const grid=shellGrid(bytes),cells=debris(grid,hit)
 // WebGL2: pack RGB fields into RGBA for consistent sampling across GPUs.
 const packed=new Uint8Array(grid.length/3*4)
 for(let i=0,j=0;i<grid.length;i+=3,j+=4){
  packed[j]=grid[i];packed[j+1]=grid[i+1];packed[j+2]=grid[i+2];packed[j+3]=255
 }
 const map=new T.DataTexture(packed,32,32*121,T.RGBAFormat);map.wrapS=T.RepeatWrapping
 map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
 const gas=volume(layer,bytes,false,false,true),clock={value:-1}
 const mesh=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshStandardMaterial({color:0xb3edff,emissive:0x13304b,metalness:.25,roughness:.12,flatShading:true,transparent:true}),cells.length*3)
 // Feather the transition through the front of the cloud using eye-space depth.
 const cloud={value:0}
 mesh.material.onBeforeCompile=s=>{
  s.uniforms.cloud=cloud
  s.fragmentShader='uniform float cloud;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    diffuseColor.a*=1.-cloud*smoothstep(.86,2.98,vViewPosition.z);
    outgoingLight+=cloud*.17*vec3(.42,.71,.94);
    #include <opaque_fragment>`)
 }
 mesh.renderOrder=6
 mesh.frustumCulled=false;layer.add(mesh);mesh.visible=false
 const lava=fissure(layer,new Uint8Array(bytes,offset+121*plane),hit)
 const o=new T.Object3D()
 const rides=[]
 const getRide=soft=>rides[+soft]??=solveBlast(cells,lava.drops,hit,soft)
 function draw(age,soft=false){
  const ride=age>=4&&age<5.82?getRide(soft):null
  lava.draw(age,ride?.contacts)
  clock.value=age
  gas(age-2.62-16/18-.145)
  cloud.value=S(age,4.24,4.55)-S(age,5.02,5.39)
  mesh.visible=age>0&&age<5.54
  if(!mesh.visible)return ride
  const row=plane*Math.max(0,Math.min(81,Math.floor(age*20)))
  let count=0
  for(const cell of cells){
   const {start,speed,pixel,delay,i}=cell
   const t=Math.max(0,age-delay),frozen=1-grid[row+pixel]/255
   const size=(.038+.098*Math.sin(i)**2)*Math.cbrt(frozen)*S(age-start.y*.18,0,.19)*(1-S(t,.86,1.31))*(1-.95*S(start.y,1.41,1.63)*(1-S(t,0,.21)))
   if(size<.002)continue
   const impact=ride?.contacts.get(cell)
   if(impact&&age>=impact.age){
    const u=age-impact.age
    o.position.copy(impact.x).addScaledVector(impact.v,u);o.position.y-=4.905*u*u
   }else{
    o.position.copy(start).addScaledVector(speed,t);o.position.y-=4.905*t*t
   }
   o.rotation.set(.26+8*t,i*2.4+3*t,Math.cos(i)*.45+6*t)
   o.scale.set(size*.74,size*1.92,size);o.updateMatrix();mesh.setMatrixAt(count++,o.matrix)
   if(t>0&&size>.014){
    const x=o.position.x,y=o.position.y,z=o.position.z
    for(const side of [-1,1]){
     o.position.set(x,y,z)
     o.position.x+=side*.87*t*Math.sin(i)
     o.position.z+=side*1.5*t*Math.cos(3*i)
     o.position.y+=side*.92*t*Math.cos(i)
     o.rotation.set(i*3+t*15,side*11*t,i)
     o.scale.set(size*.33,size*.47,size*.2)
     o.updateMatrix();mesh.setMatrixAt(count++,o.matrix)
    }
   }
  }
  mesh.count=count;mesh.visible=count>0;mesh.instanceMatrix.needsUpdate=count>0
  return ride
 }
 return {clock,getRide,basalt:lava.map,map:{value:map},draw}
}
