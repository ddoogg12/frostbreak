// Impact poses sampled from the active V42 armatures at 61.22 and 62.38 s.
// Rigid bodies use world axes at rest. All joint pivots are the actual rig points.
import C from './cannon.cjs'
import fs from 'node:fs'
const V=C.Vec3,hz=480,dt=1/hz
const ease=(t,a,b)=>{let u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
export function simulate(hot,mode=""){
 const upper=mode==="upper",slam=mode==="slam"
 const pair=JSON.parse(fs.readFileSync(new URL(upper?'both72.23.json':slam?'both74.18.json':hot?'both61.22.json':'both62.38.json',import.meta.url)))
 const world=new C.World(),bones=[],links=[],frames=[]
 world.gravity.set(0,-9.81,0);world.solver.iterations=32
 const build=(hot,attacking)=>{
 const rig=pair[hot?0:1]
 const pos=n=>new V(...rig[n][0])
 const [hip,chest,head,arm,elbow,hand,leg,knee,foot]=hot?
 ['Pelvis','Torso','Skull','Arm','Elbow','Wrist','Thigh','Shin','Boot']:
 ['Hips','Chest','Head','UpperArm','Forearm','Hand','UpperLeg','LowerLeg','Foot']
 const sign=hot?-1:1
 function add(n,end,m,r,parent,angle){
  const anchor=pos(n),tip=typeof end==='string'?pos(end):anchor.vadd(end)
  const center=anchor.vadd(tip).scale(.5),dir=tip.vsub(anchor)
  const body=new C.Body({mass:m*(hot?1.36:1),position:center,linearDamping:.42,angularDamping:.96})
  const align=new C.Quaternion().setFromVectors(new V(0,1,0),dir.unit())
  body.addShape(new C.Box(new V(r,Math.max(.055,dir.length()*.45),r*.92)),new V(),align)
  body.attacking=attacking;body.part=n;body.rig=rig
  // Effective inertia includes resistance to rapid spin from active bracing.
  const inertia=m*(hot?1.36:1)*.125
  body.inertia.set(inertia,inertia,inertia);body.invInertia.set(1/inertia,1/inertia,1/inertia);body.updateInertiaWorld(true)
  world.addBody(body);bones.push({body,n,offset:anchor.vsub(center)})
  if(parent){
   const joint=new C.PointToPointConstraint(parent,anchor.vsub(parent.position),body,anchor.vsub(center))
   joint.collideConnected=false; joint.limit=angle
   for(const eq of joint.equations)eq.setSpookParams(2e8,5,dt)
   world.addConstraint(joint);links.push(joint)
  }
  return body
 }
 const root=add(hip,chest,19,.13)
 const spine=add(chest,'Neck',27,.16,root,.52)
 const neck=add('Neck',head,3,.057,spine,.32)
 const face=add(head,new V(0,.18,0),7,.101,neck,.38)
 for(const s of ['R','L']){
  const up=add(arm+s,elbow+s,4,.062,spine,1.07)
  const fore=add(elbow+s,hand+s,2.7,.051,up,.89)
  const punch=(attacking||slam)&&s===(hot?'R':'L')
  const h=add(hand+s,punch?new V(-sign*(slam?.29:.21),upper?.13:0,0):pos(hand+s).vsub(pos(elbow+s)).unit().scale(.14),1.4,punch?.097:.06,fore,.42)
  if(punch){
   h.addShape(new C.Sphere(slam?.151:upper?.149:.107),new V(-sign*(slam?.004:upper?.037:.016),upper?.035:0,upper?0:.035))
   h.punch=true
  }
  const thigh=add(leg+s,knee+s,10,.081,root,.86)
  const shin=add(knee+s,foot+s,5,.059,thigh,.83)
  add(foot+s,new V(-sign*.15,-.067,0),2,.055,shin,.4)
 }
 return {root,struck:slam?bones.find(b=>b.body.punch&&!b.body.attacking).body:hot?face:spine}
 }
 const {root,struck}=build(hot,false),sign=hot?-1:1
 const attacker=build(!hot,true)
 const striker=bones.find(b=>b.body.punch&&b.body.attacking).body
 const mass=bones.slice(0,16).reduce((n,b)=>n+b.body.mass,0)
 const self=new Set(),cross=new Set()
 world.defaultContactMaterial.friction=.22
 let contact=-1,peak=0
 // Incoming momentum and a short, contact-triggered elemental boost.
 for(const {body:b} of bones)if(b.attacking)b.velocity.set(sign*(upper?1.6:3.1),upper?4.2:slam?-1.35:.13,0)
 let maxGap=0
 const counter=[],returnFrames=[]
 for(let i=0;i<=hz;i++){
  const t=i*dt
  if(i%8===0){
   const origin=root.pointToWorldFrame(bones[0].offset)
   const row=origin.toArray().map(v=>Math.round(v*10000))
   for(const {n,body} of bones.slice(0,16)){
    const q=body.quaternion.mult(new C.Quaternion(...body.rig[n][1]))
    row.push(...q.toArray().map(x=>Math.round(x*32767)))
   }
   frames.push(row)
   if(mode){
    const full=attacker.root.pointToWorldFrame(bones[16].offset).toArray().map(v=>Math.round(v*10000))
    for(const {body,n} of bones.slice(16)){
     const q=body.quaternion.mult(new C.Quaternion(...body.rig[n][1]))
     full.push(...q.toArray().map(x=>Math.round(x*32767)))
    }
    returnFrames.push(full)
   }
   if(t<=.3){
    const feedback=[]
    for(const {body,n} of bones.slice(16)){
     const q=body.quaternion.mult(new C.Quaternion(...body.rig[n][1]))
     feedback.push(...q.toArray().map(x=>Math.round(x*32767)))
    }
    counter.push(feedback)
   }
  }
  if(i===hz)break
  if(contact>=0){
   const age=t-contact
   const pulse=ease(age+dt,0,.125)-ease(age,0,.125)
   if(pulse>0){
    const force=(upper?new V(-3.25,12.8,-.53):slam?new V(2.4,.94,.1):new V(sign*(hot?5.96:5.35),hot?3.9:3.3,sign*.48)).scale(mass*pulse)
    struck.applyImpulse(force,struck.vectorToWorldFrame(upper?new V(.09,-.072,.019):new V(-sign*.105,-.045,.048)))
    striker.applyImpulse(force.scale(slam?-.56:-.045))
   }
  }
  const brake=upper?ease(t,.57,.92):ease(t,.24,.51),brace=ease(t,.09,.34)
  for(const {body:b} of bones){
   // The defender pulls the guard in towards the chest as the torso is struck.
   if(!b.attacking && b.part===(hot?'WristR':'HandL') && t>.06 && t<.33){
    const inward=bones[1].body.position.vsub(b.position)
    const pull=inward.scale((hot?3000:4900)*Math.sin(Math.PI*(t-.06)/.27))
    b.force.vadd(pull,b.force);bones[1].body.force.vsub(pull,bones[1].body.force)
   }
   if(b.attacking){
    b.force.x-=b.mass*13*b.velocity.x
    b.force.y+=b.mass*(9.81-8*b.velocity.y)
   }
   // Active flight arrest. Delay stabilising torques until the inertial response has propagated.
   b.force.x-=brake*b.mass*7*b.velocity.x
   b.force.y+=brake*b.mass*(9.81-6*b.velocity.y)
   b.force.z-=brake*b.mass*6*b.velocity.z
   const q=b.quaternion,w=b.angularVelocity,stiff=brace*(q.w<0?-1:1)*440
   for(const a of ['x','y','z']){
    b.torque[a]-=b.inertia[a]*(stiff*q[a]+(23+brace*5)*w[a])
   }
  }
  for(const j of links){
   const a=j.bodyA,b=j.bodyB
   const rel=b.quaternion.mult(a.quaternion.conjugate())
   const w=b.angularVelocity.vsub(a.angularVelocity)
   const magnitude=2*Math.acos(Math.min(1,Math.abs(rel.w)))
   const stiff=(rel.w<0?-1:1)*(1800+34000*Math.max(0,magnitude-j.limit)/Math.max(.01,magnitude))
   const I=1/(a.invInertia.x+b.invInertia.x)
   for(const k of ['x','y','z']){
    const tau=I*(rel[k]*stiff+95*w[k])
    a.torque[k]+=tau;b.torque[k]-=tau
   }
  }
  world.step(dt)
  for(const c of world.contacts){
   const a=c.bi,b=c.bj
   const same=a.attacking===b.attacking
   ;(same?self:cross).add([a.part,b.part].sort().join('/'))
   if((a===striker&&b===struck)||(b===striker&&a===struck)){
    if(contact<0)contact=t
    peak=Math.max(peak,c.multiplier)
   }
  }
  for(const j of links)maxGap=Math.max(maxGap,j.bodyA.pointToWorldFrame(j.pivotA).distanceTo(j.bodyB.pointToWorldFrame(j.pivotB)))
 }
 return {...(mode?{returnFrames}:{}),counter,contact,peak:Math.round(peak),self:[...self],cross:[...cross],names:bones.slice(0,16).map(b=>b.n),frames,maxGap:+maxGap.toFixed(5)}
}
if(process.argv[1]?.endsWith('bake44.mjs')){
 const data={red:simulate(true),cold:simulate(false)}
 fs.writeFileSync('flight44.json',JSON.stringify(data))
 for(const clip of Object.values(data))console.log(clip.contact,clip.peak,clip.self,clip.cross,clip.maxGap,clip.frames[30].slice(0,3))
}
