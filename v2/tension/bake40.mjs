// Fracture pieces are held until the pressure wave reaches each joint.
// Rebuild with node bake40.mjs. Coordinates are world-space, metres and seconds.
import C from './cannon.cjs'
import fs from 'node:fs'
const V=C.Vec3,world=new C.World(),hz=120,rate=40,parts=[],bodies=[]
world.gravity.set(0,-9.81,0);world.solver.iterations=10
world.defaultContactMaterial.restitution=.23;world.defaultContactMaterial.friction=.38
world.broadphase=new C.SAPBroadphase(world)
function add(kind,x,y,z,w,h,d,target){
 const id=parts.length
 const ice=kind==='ice',mass=(ice?880:415)*w*h*d
 const body=new C.Body({mass,linearDamping:0,angularDamping:.21})
 body.addShape(ice?new C.Sphere(w*.45):new C.Box(new V(w*.5,h*.5,d*.5)))
 body.position.set(x,y,z)
 const distance=Math.hypot(x,y-11,z-62)
 const release=Math.round(hz*(distance/68+.01*Math.sin(7*id)**2))
 parts.push({kind,origin:[x,y,z],size:[w,h,d],release:release/hz,near:!!target})
 const energy=14/(1+(distance/19)**2)
 const impulse=new V(energy*(x/distance+.42*Math.sin(id*5)),energy*(.55+.9*Math.sin(id*2)**2),energy*((z-62)/distance+.39*Math.cos(id*7)))
 if(target){
  // Directed secondary splinters from the inboard fracture face.
  const [t,a,b,c]=target,dt=t-release/hz
  impulse.set((a-x)/dt,(b-y)/dt+4.905*(dt+1/hz),(c-z)/dt)
 }
 bodies.push({body,release,impulse,spin:new V(Math.sin(id)*1.6,Math.sin(id*4)*1.9,Math.cos(id*3)*2.3)})
}
for(let j=0;j<12;j++) add('hull',15,1.05,52+j*2,6.7,3.9,1.96)
for(let j=0;j<3;j++) add('mast',15,11,56+7*j,.53,15,.53)
for(let i=0;i<3;i++)for(let j=0;j<5;j++)for(let k=0;k<3+(j%2);k++)
 add('ice',-16.6-i*3.65,1.48+3.56*k,55+3.7*j,3.76,4.12,3.9)
for(let j=0;j<29;j++)add('wood',11.2,3.55+.19*(j%3),52+.75*j,.22,.25,1.1+.65*Math.sin(j)**2)
add('ice',-13.13,10.1,56,3.3,3.7,3.25,[.86,-4.2,7.7,39.5])
add('wood',10.66,4.43,55,.52,.36,3.9,[1.32,.46,8.89,47.9])
add('ice',-12.94,11.4,62,3.8,3.65,3.98,[1.72,-.32,14.25,56.55])
add('wood',11,6.2,62,.39,.45,3.5,[1.97,6.18,19.35,61.6])
const frames=[],contacts=new Set()
for(let i=0;i<=hz*5.2;i++){
 for(const [j,{body,release,impulse,spin}] of bodies.entries())if(i===release){
  world.addBody(body);body.tag=j
  body.applyImpulse(impulse.scale(body.mass),new V())
  body.angularVelocity.copy(spin)
 }
 if(i%(hz/rate)===0)for(const {body} of bodies){
  const {x,y,z}=body.position,q=body.quaternion
  frames.push(...[x,y,z].map(v=>Math.round(v*128)),...[q.x,q.y,q.z,q.w].map(v=>Math.round(v*32767)))
 }
 world.step(1/hz)
 for(const c of world.contacts)contacts.add([c.bi.tag,c.bj.tag].sort().join(':'))
}
if(!contacts.size||frames.some(n=>!Number.isFinite(n)||Math.abs(n)>32767))throw Error('Invalid cache')
const data=Buffer.from(new Int16Array(frames).buffer).toString('base64')
console.log(parts.length,contacts.size,data.length)
fs.writeFileSync(new URL('rupture40.json',import.meta.url),JSON.stringify({rate,parts,contacts:contacts.size,data}))
