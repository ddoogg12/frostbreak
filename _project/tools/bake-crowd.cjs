const C=require('node:vm').runInThisContext(require('node:fs').readFileSync(__dirname+'/../src/vendor/cannon-fleet.js','utf8')+';engine124'),fs=require('fs'),V=(...p)=>new C.Vec3(...p),Q=(...a)=>new C.Quaternion().setFromEuler(...a,'YXZ')
fs.mkdirSync("generated",{recursive:true})
const {sin,cos}=Math,clamp=x=>Math.min(1,Math.max(0,x)),core=V(-32,60,206)
const world=new C.World()
world.broadphase=new C.SAPBroadphase(world)
world.broadphase.axisIndex=0;world.solver.iterations=14;world.solver.tolerance=1e-5
world.defaultContactMaterial.friction=.43;world.defaultContactMaterial.restitution=.09
const old=world.broadphase.needBroadphaseCollision
world.broadphase.needBroadphaseCollision=function(a,b){
 if(a.id77!==undefined&&a.id77===b.id77&&(a.link===b||b.link===a))return false
 return old.call(this,a,b)
}
let seed=17771
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
const arch=[],live=[],tracks=[],contacts=[],h=1/72
let t=0,maxGap=0
const floor=new C.Body({mass:0,shape:new C.Plane(),position:V(0,2.2,0),quaternion:Q(-Math.PI/2,0,0),collisionFilterGroup:2})
world.addBody(floor)
world.gravity.set(0,-35,0)
const parked=[],all=[],stats={sink:0,release:0,wood:0,peak:0}
function build(i){
 const lane=i%6,j=Math.floor(i/6),a=i*2.39996,col=i%3,k=2.91+.38*sin(i*3.7)
 const flank=i>=108,x=flank?-73+lane*35+9*sin(a):39+lane*8.85+2*sin(i*7),z=flank?206+(j%2?1:-1)*(132+13*Math.floor((j-18)/2)+5*sin(i*3)):88+j*13.6+5*cos(a)
 const pos0=V(x,2.2+1.55*k,z),yawQ=Q(0,(i%2?-1.57:1.57)+.36*sin(a),0),bodies=[],joints=[]
 function part(parent,pA,pB,sizes,mass,ang,angle,twist,kind){
  const rot=yawQ.mult(Q(...ang)),a=V(...pA).scale(k),b=V(...pB).scale(k)
  const pos=parent?parent.pointToWorldFrame(a).vsub(rot.vmult(b)):pos0
  const body=new C.Body({mass,position:pos,quaternion:rot,linearDamping:.065,angularDamping:.41})
  const [w,h,depth]=sizes.map(n=>n*k)
  if(kind==='head')body.addShape(new C.Sphere(.295*k))
  else if(kind==='limb'){
   for(const u of [-1,1])body.addShape(new C.Sphere(w),V(0,(h-w)*u,0))
  }else body.addShape(new C.Box(V(w,h,depth)))
  body.id77=i;body.bone=bodies.length;body.link=parent
  bodies.push(body)
  if(parent){
   const opt={pivotA:a,pivotB:b,collideConnected:true,maxForce:5e5}
   let j
   if(twist===0){
    j=new C.HingeConstraint(parent,body,{...opt,axisA:V(1,0,0),axisB:V(1,0,0)})
    // Offset cone caps flexion and prevents bending backwards.
    let elbow=angle<0
    let lim=new C.ConeTwistConstraint(parent,body,opt).coneEquation
    lim.axisA=V();lim.axisB=V();lim.angle=Math.abs(angle)+.055;lim.maxForce=0;lim.minForce=-5e5
    const update=j.update.bind(j),dir=Q(angle,0,0).vmult(V(0,-1,0))
    j.equations.push(lim)
    j.update=()=>{update();parent.vectorToWorldFrame(dir,lim.axisA);body.vectorToWorldFrame(V(0,-1,0),lim.axisB)}
   }else j=new C.ConeTwistConstraint(parent,body,{...opt,axisA:V(0,1,0),axisB:V(0,1,0),angle,twistAngle:twist})
   joints.push(j)
  }
  return body
 }
 const hip=part(null,[],[],[.303,.193,.206],12,[0,0,0])
 const chest=part(hip,[0,.19,0],[0,-.52,0],[.409,.512,.222],23,[.096,0,0],.55,.51)
 part(chest,[0,.53,0],[0,-.346,0],[.27,.33,.264],5,[0,0,0],.56,.61,'head')
 const step=(rnd()-.5)*.48
 for(const a of [-1,1]){
  const front=col===2?-.52:a===1?-.33-rnd()*.8:-.14+rnd()*.47,flex=.46+.67*rnd()
  const upper=part(chest,[a*.427,.363,0],[0,.285,0],[.143,.315,.146],3.5,[front,0,a*.32],1.75,1.19,'limb')
  const fore=part(upper,[0,-.285,0],[0,.26,0],[.121,.287,.123],2.3,[front-flex,0,a*.32],-1.23,0,'limb')
  part(fore,[0,-.26,0],[0,.122,0],[.102,.129,.121],1,[front-flex,0,a*.32],.41,.55)
  const thigh=part(hip,[.193*a,-.085,0],[0,.325,0],[.158,.345,.164],9,[step*a-.155,0,a*.117],1.09,.65,'limb')
  const calf=part(thigh,[0,-.325,0],[0,.315,0],[.122,.328,.127],4.6,[step*a+.15,0,a*.117],1.18,0,'limb')
  part(calf,[0,-.315,0],[0,.052,-.087],[.116,.098,.215],1.67,[0,0,0],.48,.34)
 }
 const start=flank?13+Math.abs(z-206)*.032+3.1*rnd():(i>=45&&i<=65?13.4:7.7)+Math.hypot(x-49,z-242)*.079+4.3*(.5+.5*sin(i*79))
 const release=27.32+(i%9)*.536+.44*sin(a)
 const rec={i,k,bodies,joints,hip,start,release,phase:0}
 for(const b of bodies)b.addEventListener('collide',e=>{
  if(Math.abs(e.contact.getImpactVelocityAlongNormal())<3)return
  if(e.body.wood)stats.wood++
  else if(e.body.id77!=null&&e.body.id77>i)stats[t<27?'sink':'release']++
 })
 all.push(rec)
}
for(let i=0;i<216;i++)build(i)
function startTrack(r,air){
 const {bodies,joints,hip,i}=r
 const a=2.39996*i
 r.phase=air?3:1
 const v=air?V(6+6*cos(a),72+20*rnd(),26*sin(a)):V(-3+5*sin(i*4),0,4.3*sin(a))
 const spin=V(rnd()-.5,rnd()-.5,rnd()-.5).scale(air?5.1:1.7)
 const delta=air?V(52+11*cos(a),-14,206+19*sin(a)+(r.i>=108?(r.i%2?-44:44):0)).vsub(hip.position):V()
 for(const b of bodies){
  b.position.vadd(delta,b.position);b.aabbNeedsUpdate=true
  b.collisionFilterMask=air?1:3
  b.velocity.copy(spin.cross(b.position.vsub(hip.position)).vadd(v))
  b.angularVelocity.copy(spin)
  b.force.setZero();b.torque.setZero();b.wakeUp();world.addBody(b)
 }
 for(const j of joints)world.addConstraint(j)
 r.track={i,k:r.k,start:Math.round(t*24),air,frames:[]};tracks.push(r.track)
}
function stop(r){
 for(const j of r.joints)world.removeConstraint(j)
 for(const b of r.bodies)world.removeBody(b)
 r.phase++
}
const wood=[]
for(let i=0;i<96;i++){
 const a=i*2.4,sz=V(.52+1.75*rnd(),.29+.42*rnd(),1+2.5*rnd())
 const b=new C.Body({mass:7+13*rnd(),shape:new C.Box(sz),position:V(52+13*cos(a),-13,206+18*sin(a)),velocity:V(8+10*cos(a),67+32*rnd(),27*sin(a)),angularVelocity:V(4*rnd(),3*rnd(),6*rnd()),collisionFilterMask:1})
 b.wood=true
 wood.push({i:i+216,k:sz.scale(2).toArray(),b,start:Math.floor((27.13+4.98*rnd())*24),frames:[],air:true})
}
function record(r,parts){
 const v=parts[0].position,buf=Buffer.alloc(6+4*parts.length)
 v.toArray().forEach((x,j)=>buf.writeInt16LE(Math.round(32*x),j*2))
 parts.forEach((b,j)=>b.quaternion.toArray().forEach((x,l)=>buf.writeInt8(Math.round(x*127),6+j*4+l)))
 r.frames.push(buf)
}
for(let f=6*72;f<=40*72;f++){
 t=f/72
 for(const r of all){
  if(f%3===0){
   if(!r.phase&&t>=r.start-.32)startTrack(r,false)
   if(r.phase===2&&t>=r.release)startTrack(r,true)
  }
  if(r.phase!==1&&r.phase!==3)continue
  const sink=r.phase===1,age=t-(sink?r.start:r.release)
  if(sink){
   for(const b of r.bodies){
    if(age>0)b.collisionFilterMask=1
    const under=clamp((4-b.position.y)/6),drag=under*3.8
    const tug=b.bone>=6&&b.bone%6<=2?17:2
    b.force.y+=b.mass*(age<0?0:19-tug-drag*b.velocity.y)
    b.force.x+=b.mass*((49-b.position.x)*.76-drag*b.velocity.x)
    b.force.z+=b.mass*((206-b.position.z)*.134-drag*b.velocity.z)
    if([3,4,9,10].includes(b.bone)&&age<.62)b.force.y+=b.mass*58
   }
  }
  if(f%3===0)record(r.track,r.bodies)
  if((age>.65&&r.bodies.every(b=>b.position.y< -5))||age>(sink?3.8:7.3))stop(r)
 }
 for(const r of wood){
  if(f===r.start*3){world.addBody(r.b);tracks.push(r);r.on=true}
  if(!r.on)continue
  if(f%3===0)record(r,[r.b])
  if(f>3*r.start+55&&r.b.position.y< -8){world.removeBody(r.b);r.on=false}
 }
 stats.peak=Math.max(stats.peak,world.bodies.length)
 world.step(h)
 if(f%360===0)console.log(t,stats)
}
let off=0
const meta=tracks.map(({i,k,start,air,frames})=>{const offset=off;off+=frames.length*frames[0].length;return [i,k,start,air,frames.length,offset]})
fs.writeFileSync('generated/physics150.bin',Buffer.concat(tracks.flatMap(r=>r.frames)))
fs.writeFileSync('generated/physics150.json',JSON.stringify(meta))
console.log(stats,tracks.length,off)
