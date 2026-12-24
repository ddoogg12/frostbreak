import {MathUtils} from 'three'
import C from './cannon.cjs'
import cache from './glacier55.json' with {type:'json'}
const {cells,poses}=cache,scale=.159,origin=[9.23,3.34,-1.27],V=C.Vec3
export const tracks=new Int16Array(Uint8Array.from(atob(poses),c=>c.charCodeAt(0)).buffer)
const radii=cells.map(([,v])=>Math.max(...v.map(a=>Math.hypot(...a)))*scale)
export const drop=(x,t)=>85*MathUtils.smoothstep(t,.44,1.21)*(1-MathUtils.smoothstep(x,-35,-18))
export const impacts=new Map()
function fragment(id){
 const [,v,faces]=cells[id]
 const vertices=v.map(a=>new V(...a.map(x=>x*scale)))
 const hull=new C.ConvexPolyhedron({vertices,faces:faces.map(face=>{
  const [a,b,c]=face.map(i=>vertices[i])
  return b.vsub(a).cross(c.vsub(a)).dot(a)<0?[...face].reverse():face.slice()
 })})
 const body=new C.Body({mass:Math.min(6,1.8*radii[id]**3),collisionFilterGroup:4,collisionFilterMask:2,angularDamping:.6})
 body.addShape(hull);body.cell=id
 return body
}
// Follow the baked Bullet motion until contact, then keep Cannon's impulses on both bodies.
export function iceContact(world,parts,hz){
 const pool=new Map(),live=new Set(),stride=cells.length*7
 const a=new V(),b=new V(),q=new C.Quaternion(),r=new C.Quaternion()
 impacts.clear()
 function sample(n,t,p,rot){
  const f=2.2+t*31,k=Math.floor(f),s=f-k,j=k*stride+n*7
  const read=i=>tracks[j+i]*(1-s)+tracks[j+stride+i]*s
  p.set(read(0)*scale/64+origin[0],read(1)*scale/64+origin[1],read(2)*scale/64+origin[2])
  if(t>.44)p.y-=scale*drop(read(0)/64,t)
  rot.set(read(3),read(4),read(5),read(6));rot.normalize()
 }
 function prepare(step){
  const t=step/hz
  let x=Infinity,y=x,z=x,X=-x,Y=-x,Z=-x
  for(const {body} of parts){
   const p=body.position
   x=Math.min(p.x,x);y=Math.min(p.y,y);z=Math.min(p.z,z)
   X=Math.max(p.x,X);Y=Math.max(p.y,Y);Z=Math.max(p.z,Z)
  }
  for(let n=0;n<cells.length;n++){
   if(impacts.has(n))continue
   sample(n,t,a,q)
   const d=radii[n]+.68
   if(a.x<x-d||a.x>X+d||a.y<y-d||a.y>Y+d||a.z<z-d||a.z>Z+d){
    if(live.delete(n))world.removeBody(pool.get(n))
    continue
   }
   if(!pool.has(n))pool.set(n,fragment(n))
   const body=pool.get(n)
   if(!live.has(n)){world.addBody(body);live.add(n)}
   sample(n,t+1/hz,b,r)
   body.position.copy(a);body.quaternion.copy(q);body.aabbNeedsUpdate=true
   b.vsub(a,body.velocity);body.velocity.scale(hz,body.velocity)
   r.mult(q.conjugate(),r)
   body.angularVelocity.set(r.x,r.y,r.z);body.angularVelocity.scale(2*hz*Math.sign(r.w),body.angularVelocity)
  }
 }
 function finish(step){
  for(const c of world.contacts){
   const ice=c.bi.cell!==undefined?c.bi:c.bj
   if(ice.cell===undefined||impacts.has(ice.cell))continue
   const other=ice===c.bi?c.bj:c.bi
   // The expanding steam front vents through freshly detached slabs on the near face.

   const vent=Math.max(0,1-step/58)*Math.max(0,Math.min(1,(ice.position.z+.08)*1.4))
   if(vent>0)ice.applyImpulse(new V(-2,5,16).scale(ice.mass*vent))
   const track={start:step,body:ice,part:parts.find(p=>p.body===other).bone.name,data:[],speed:ice.velocity.length()}
   impacts.set(ice.cell,track)
  }
  for(const {body,data} of impacts.values()){
   const p=body.position,r=body.quaternion
   data.push((p.x-origin[0])/scale,(p.y-origin[1])/scale,(p.z-origin[2])/scale,r.x,r.y,r.z,r.w)
  }
 }
 return {prepare,finish}
}
export function deflect(n,t,p,q){
 const track=impacts.get(n)
 if(!track)return
 const {start,data}=track,u=t*120-start
 if(u<0)return
 const j=Math.min(Math.floor(u),data.length/7-1)*7,k=Math.min(j+7,data.length-7),s=u-Math.floor(u)
 const at=i=>data[j+i]+(data[k+i]-data[j+i])*s
 p.set(at(0),at(1)-60*Math.max(0,t-(start+data.length/7-1)/120)**2,at(2));q.set(at(3),at(4),at(5),at(6)).normalize()
}
