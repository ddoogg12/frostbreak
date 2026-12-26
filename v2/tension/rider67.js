// Metres, kg and seconds in the moving flight frame. +Z is aft.
// The flight controller supports body weight; gravity is balanced at trim.
import {World,Vec3,Body,Box,Sphere,PointToPointConstraint} from 'cannon-es'
const dt=1/120, clamp=(x,l,h)=>Math.min(h,Math.max(l,x))
export function rider67(){
 const world=new World()
 world.solver.iterations=8
 const parts=[]
 function segment(mass,y,shape){
  const body=new Body({mass,shape,position:new Vec3(0,y,0),collisionFilterMask:0})
  world.addBody(body);body.trim=y;parts.push(body);return body
 }
 const hips=segment(34,-.72,new Box(new Vec3(.185,.17,.14)))
 const chest=segment(32,-.35,new Box(new Vec3(.224,.20,.13)))
 const head=segment(6,0,new Sphere(.125))
 world.addConstraint(new PointToPointConstraint(hips,new Vec3(0,.17,0),chest,new Vec3(0,-.20,0)))
 world.addConstraint(new PointToPointConstraint(chest,new Vec3(0,.20,0),head,new Vec3(0,-.15,0)))
 const kick=new Vec3(),arm=new Vec3(),angles=new Vec3()
 let last=-10,carry=0,stamp=-1,drive=0,turn=1,stage=0,elapsed=0,contact=false
 const out={x:0,y:0,z:0,roll:0,pitch:0,yaw:0,speed:0,stage:0}
 function reset(t=-10){
  for(const b of parts){
   b.position.set(0,b.trim,0);b.velocity.setZero();b.angularVelocity.setZero()
   b.quaternion.set(0,0,0,1);b.force.setZero();b.torque.setZero()
  }
  last=t;carry=drive=elapsed=stage=0;stamp=-1;contact=false
  for(const k in out)out[k]=0
  return out
 }
 function advance(t,shock,threat,flight=0,bank=0){
  if(t<last||t-last>.35){
   reset(t)
   if(shock)stamp=shock.t
   return out
  }
  carry+=t-last;last=t
  while(carry>=dt-1e-10){
   carry-=dt
   if(shock&&shock.t>stamp&&t-carry>=shock.t-1e-6){
    stamp=shock.t
    const f=shock.force*clamp(5.4/(2.1+shock.distance),.24,1.23)
    if(f>.035){
     turn=shock.side
     // Apply the blast off centre so both momentum and angular momentum change.
     chest.applyImpulse(kick.set(78*turn*f,-117*f,303*f),arm.set(-turn*.021,.014,.016))
     hips.applyImpulse(kick.set(60*turn*f,-123*f,263*f))
     head.applyImpulse(kick.set(9*turn*f,-18*f,39*f))
     if(f>.32&&flight>.1){stage=1;elapsed=0;drive=Math.max(drive,f)}
    }
   }
   const near=threat?clamp(1-threat.clearance/1.08,0,1):0
   if(near){
    // Avoid the closest point of the hot forearm, then resolve any actual penetration.
    const force=near*near*1230
    chest.force.x+=force*threat.x;chest.force.y+=force*threat.y
    chest.force.z+=force*.42
    chest.torque.z-=threat.x*near*11
    if(!contact&&threat.clearance<0){
     chest.applyImpulse(kick.set(threat.x*91,threat.y*91,88),arm.set(0,.08,0))
     contact=true
    }
   }
   if(near>.52&&stage===0){
    stage=1;elapsed=0;drive=.76;turn=threat.x<0?-1:1
   }
   if(!near)contact=false
   elapsed+=dt
   if(stage===1&&elapsed>.16&&(hips.velocity.y>-.64||elapsed>.41)){stage=2;elapsed=0}
   if(stage===2&&(elapsed>.54||hips.position.y-hips.trim>1.53)){stage=3;elapsed=0}
   if(stage===3&&elapsed>.86){stage=0;drive=0}
   const lift=stage===2?Math.min(1,elapsed*10):stage===3?Math.max(0,1-elapsed/.56)**2:0
   for(const b of parts){
    const p=b.position,v=b.velocity,w=b.angularVelocity,q=b.quaternion
    const mass=b.mass,gain=b===head?.83:b===hips?1.06:.88
    const h=lift*drive*1.86
    b.force.x+=mass*gain*(-33*p.x-7*v.x+bank*7)
    b.force.y+=mass*gain*((h+b.trim-p.y)*42-8*v.y+(stage===2?6:0))
    b.force.z+=mass*gain*(-21*p.z-5.6*v.z)
    const sign=q.w<0?-1:1
    // Independent torsional springs provide neck lag and a restoring roll.
    const strength=b===head?290:159
    const targetRoll=bank*.55+(stage===1?turn*.29:0)
    const targetPitch=lift*.23-.08*flight
    b.torque.x+=b.inertia.x*((targetPitch-2*sign*q.x)*strength-24*w.x)
    b.torque.y+=b.inertia.y*(-2*sign*q.y*strength-23*w.y)
    b.torque.z+=b.inertia.z*((targetRoll-2*sign*q.z)*strength-21*w.z)
   }
   world.step(dt)
  }
  head.quaternion.toEuler(angles,'YZX')
  out.x=clamp(head.position.x,-.67,.67)
  out.y=clamp(head.position.y,-.86,2.15)
  out.z=clamp(head.position.z,-.46,2.08)
  out.roll=clamp(angles.z,-.46,.46)
  out.pitch=clamp(angles.x,-.22,.22)
  out.yaw=clamp(angles.y,-.16,.16)
  out.speed=head.velocity.length();out.stage=stage
  return out
 }
 return {advance,reset,parts,out}
}

// Hot forearm represented by its growing centreline and radial envelope.
// All coordinates are in camera space, including the head's last displacement.
export function approach67(a,b,radius,p,out){
 const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z
 const u=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy+(p.z-a.z)*dz)/(dx*dx+dy*dy+dz*dz||1),0,1)
 const x=p.x-a.x-u*dx,y=p.y-a.y-u*dy,z=p.z-a.z-u*dz
 const length=Math.hypot(x,y)||1
 out.clearance=Math.hypot(x,y,z)-radius-.125
 out.x=x/length;out.y=y/length
 return out
}
