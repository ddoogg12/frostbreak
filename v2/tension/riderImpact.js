import * as T from 'three'
import {impacts,deflect} from './iceContact.js'
import {flight,strike} from './front.js'
import cache from './glacier55.json' with {type:'json'}
const V=T.Vector3,hz=240,dt=1/hz,origin=new V(9.23,3.34,-1.27)
const q=new T.Quaternion(),g=new V(0,-9.81,0),S=T.MathUtils.smoothstep
// Calculate rider motion in metres in world space, independent of render cadence.
export function solveRide(soft){
 const eye=new T.PerspectiveCamera(),last=new V(),body=new V(),velocity=new V()
 const shift=new V(),dv=new V(),relative=new V(),n=new V(),d=new V(),p=new V()
 const chips=[],hits=[],avoid=[],frames=[]
 const slabs=[]
 for(const [id,track] of impacts){
  const start=track.start/120
  if(start>.36)continue
  const r=Math.max(...cache.cells[id][1].map(v=>Math.hypot(...v)*.159))
  slabs.push({id,start,r})
  const pos=t=>{deflect(id,t,p,q);return p.clone().multiplyScalar(.159).add(origin)}
  const a=pos(start+.01),v=pos(start+.043).sub(a).multiplyScalar(1/.033)
  if(v.z<3)continue
  for(let j=0;j<23;j++){
   const k=id*41+j*2.4
   const speed=v.clone().multiplyScalar(.8+.31*Math.sin(k)).add(new V(4*Math.sin(k*3),3.9*Math.cos(k)+2,3+3*Math.cos(2*k)))
   chips.push({id,start:start+.01,r:.041+.058*Math.sin(k)**2,x:a.clone(),v:speed,path:[]})
  }
 }
 let roll=0,spin=0
 for(let i=0;i<=hz*1.9;i++){
  const t=i*dt
  flight(strike+t,eye,soft)
  const base=eye.position
  dv.copy(shift).multiplyScalar(-46).addScaledVector(velocity,-10)
  for(const ice of slabs){
   if(t<ice.start||t>.92||ice.avoided)continue
   deflect(ice.id,t,p,q);p.multiplyScalar(.159).add(origin)
   d.subVectors(p,base).sub(shift)
   if(d.z<0&&d.z>-3.25&&Math.abs(d.x)<ice.r+1.12&&Math.abs(d.y)<ice.r+.73){
    ice.avoided=true
    const side=d.x>0?-1:1
    velocity.x+=side*(soft?.98:3.85);spin-=side*(soft?.16:1.95)
    avoid.push({t,id:ice.id})
   }
  }
  velocity.addScaledVector(dv,dt);shift.addScaledVector(velocity,dt)
  body.copy(base).add(shift)
  if(i===0)last.copy(body)
  for(const chip of chips){
   if(t<chip.start)continue
   const {x,v,r,path}=chip
   v.addScaledVector(g,dt);x.addScaledVector(v,dt)
   n.subVectors(x,body)
   const dist=n.length()
   if(!chip.hit&&dist<.36+r){
    n.normalize()
    relative.subVectors(body,last).multiplyScalar(hz).sub(v)
    const speed=relative.dot(n)
    if(speed>0){
     const mass=917*4*Math.PI*r*r*r/3
     const impulse=1.38*speed/(1/mass+1/77)
     v.addScaledVector(n,impulse/mass)
     velocity.addScaledVector(n,-impulse/77*(soft?.35:1))
     const kick=Math.min(8,speed*.51)*(soft?.23:1)
     velocity.z+=kick;velocity.y-=kick*.44;spin+=Math.sign(n.x)*kick*.84
     hits.push({t,id:chip.id,speed,impulse});chip.hit=true
    }
   }
   path.push(x.x,x.y,x.z)
  }
  spin+=(-56*roll-8*spin)*dt;roll+=spin*dt
  frames.push([shift.x,shift.y,shift.z,roll]);last.copy(body)
 }
 return {hits,avoid,frames,chips}
}
export function riderImpact(scene){
 const mesh=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshStandardMaterial({color:0xb9edff,emissive:0x153754,flatShading:true,roughness:.18}),180)
 scene.add(mesh);mesh.frustumCulled=false;mesh.visible=false
 const o=new T.Object3D(),rides=[]
 return (time,cam,soft)=>{
  const t=time-strike
  mesh.visible=t>=0&&t<1.79
  if(!mesh.visible||!impacts.size){mesh.visible=false;return}
  const {frames,chips}=rides[+soft]??=solveRide(soft)
  const u=t*hz,i=Math.floor(u),fade=1-S(t,1.05,1.74)
  const at=k=>T.MathUtils.lerp(frames[i][k],frames[i+1][k],u-i)*fade
  cam.position.add(o.position.set(at(0),at(1),at(2)))
  cam.rotateZ(at(3));cam.rotateX(at(1)*.23)
  let count=0
  for(const {path,start,r} of chips){
   const j=i-Math.ceil(start*hz)
   if(j<0||count>=180)continue
   const s=r*(1-S(t,.91,1.16))
   if(!s)continue
   o.position.fromArray(path,j*3);o.rotation.set(t*9+count,count*3.9,t*17)
   o.scale.set(s*.68,s*1.26,s);o.updateMatrix();mesh.setMatrixAt(count++,o.matrix)
  }
  mesh.count=count;mesh.visible=count>0;mesh.instanceMatrix.needsUpdate=count>0
 }
}
