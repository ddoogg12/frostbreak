import * as T from 'three'
import cache from './rupture40.json' with {type:'json'}
import {flight} from './front.js'
const {rate,parts,data}=cache
const frames=new Int16Array(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer)
const V=T.Vector3,Q=T.Quaternion,S=T.MathUtils.smoothstep,N=parts.length
const v=new V(),rot=new Q()
export function sample(i,t,p,q){
 const f=T.MathUtils.clamp(t*rate,0,frames.length/(7*N)-1.001),j=Math.floor(f),a=(j*N+i)*7,b=a+N*7
 p.fromArray(frames,a).lerp(v.fromArray(frames,b),f-j).multiplyScalar(1/128)
 if(q)q.fromArray(frames,a+3).normalize().slerp(rot.fromArray(frames,b+3).normalize(),f-j)
 return p
}
// Evaluate the moving camera against the actual cached shard poses. Reuse
// the closest approach on seeks; the flight rail is deterministic.
export function navigation(soft){
 const cam=new T.PerspectiveCamera(),p=new V(),q=new Q(),local=new V()
 const turns=[]
 for(let i=0;i<N;i++){
  const {kind,size,near}=parts[i]
  if(!near)continue
  let best=Infinity,at=0,side=0
  for(let k=30;k<300;k++){
   const t=k/120
   flight(49.8+t,cam,soft)
   sample(i,t,p,q).sub(cam.position)
   local.copy(p).applyQuaternion(q.invert())
   const gap=kind==='ice'?p.length()-size[0]*.5:Math.hypot(
    Math.max(0,Math.abs(local.x)-size[0]*.5),Math.max(0,Math.abs(local.y)-size[1]*.5),Math.max(0,Math.abs(local.z)-size[2]*.5))
   if(gap<best){best=gap;at=t;side=p.x<0?1:-1}
  }
  if(best<1.24)turns.push({at,dx:side*Math.min(1.23,1.24-best)})
 }
 return (t,cam)=>{
  let dx=0,bank=0
  for(const turn of turns){
   const a=t-turn.at
   const m=S(a,-.32,-.025)-S(a,.035,.34)
   dx+=turn.dx*m;bank+=turn.dx*(S(a,-.35,-.1)-S(a,-.1,.21))
  }
  cam.position.x+=dx;cam.position.y-=Math.abs(dx)*.21
  cam.rotateZ(-bank*(soft?.054:.31))
 }
}
export function fracture(scene,port){
 const layer=new T.Group();scene.add(layer)
 const ship=port.children[0],geo=ship.geometry.clone(),xyz=geo.attributes.position
 const ids=new Float32Array(xyz.count)
 for(let i=0;i<xyz.count;i+=3){
  const y=(xyz.getY(i)+xyz.getY(i+1)+xyz.getY(i+2))/3
  const z=(xyz.getZ(i)+xyz.getZ(i+1)+xyz.getZ(i+2))/3
  ids.fill(y>5.4?13+T.MathUtils.clamp(Math.round(z/7),-1,1):T.MathUtils.clamp(Math.floor((z+12)/2),0,11),i,i+3)
 }
 geo.setAttribute('piece',new T.BufferAttribute(ids,1))
 const matrices=Array.from({length:15},()=>new T.Matrix4())
 const hull=ship.material.clone()
 hull.onBeforeCompile=s=>{
  s.uniforms.rigid={value:matrices}
  s.vertexShader='uniform mat4 rigid[15];attribute float piece;\n'+s.vertexShader
   .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=mat3(rigid[int(piece)])*objectNormal;')
   .replace('#include <begin_vertex>','vec3 transformed=(rigid[int(piece)]*vec4(position,1.)).xyz;')
 }
 const broken=new T.Mesh(geo,hull)
 const rock=port.children.at(-1)
 const ice=new T.InstancedMesh(rock.geometry,rock.material,N)
 const wood=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({color:0x894221,roughness:.82}),N)
 for(const m of [broken,ice,wood]){m.frustumCulled=false;layer.add(m)}
 const faces=parts.map((_,i)=>new Q().setFromEuler(new T.Euler(.21*Math.sin(i*42),i*3,.24*Math.sin(i))))
 const origins=parts.map(({origin})=>new T.Matrix4().makeTranslation(15-origin[0],-1-origin[1],63-origin[2]))
 const p=new V(),q=new Q(),unit=new V(1,1,1),size=new V(),mat=new T.Matrix4(),turns=[]
 const start=49.8
 let last=-1,replaced=false
 layer.visible=false
 return (now,cam,soft)=>{
  const t=now-start
  if(now<25){
   layer.visible=false
   if(replaced)ship.visible=true
   replaced=false;return
  }
  layer.visible=true;replaced=true;ship.visible=false
  if(t>=0&&t<3)(turns[+soft]??=navigation(soft))(t,cam)
  const sampleTime=Math.max(t,0)
  if(last===sampleTime)return
  last=sampleTime
  ice.count=wood.count=0
  for(let i=0;i<N;i++){
   const {kind,size:dimensions}=parts[i]
   sample(i,sampleTime,p,q)
   if(i<15){matrices[i].compose(p,q,unit).multiply(origins[i]);continue}
   if(p.y< -3)continue
   size.fromArray(dimensions)
   if(kind==='ice'){
    q.multiply(faces[i])
    size.multiplyScalar(parts[i].near?.54:.66)
    if(!parts[i].near)size.y*=1.06+.27*Math.sin(i*22)
   }
   const mesh=kind==='ice'?ice:wood
   mesh.setMatrixAt(mesh.count++,mat.compose(p,q,size))
  }
  for(const m of [ice,wood]){
   const a=m.instanceMatrix
   a.clearUpdateRanges();a.addUpdateRange(0,m.count*16);a.needsUpdate=true;m.visible=m.count>0
  }
 }
}
