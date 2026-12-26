import {Body,Box,Sphere,Vec3,PointToPointConstraint} from 'cannon-es'

// Rest offsets in the moving flight frame. The controller keeps the shoulders
// clear of the torso; nearby limbs do not collide with one another.
export function limbs68(world,segment,hips,chest){
 for(const sign of [-1,1]){
  function link(parent,kind,mass,x,y,z,h,w,d,ax,ay,az){
   const b=segment(mass,y,new Box(new Vec3(w,h,d)))
   b.kind=kind;b.side=sign;b.tx=x*sign;b.tz=z
   b.position.set(b.tx,y,z)
   const pivot=new Vec3(sign*ax,ay,az)
   world.addConstraint(new PointToPointConstraint(parent,pivot.vsub(parent.position),b,pivot.vsub(b.position)))
   return b
  }
  const arm=link(chest,'arm',2.2,.282,-.355,0,.15,.062,.059,.20,-.205,0)
  const fore=link(arm,'forearm',1.45,.342,-.617,-.078,.128,.052,.06,.32,-.505,0)
  link(fore,'hand',.55,.35,-.795,-.171,.081,.047,.045,.35,-.73,-.15)
  const thigh=link(hips,'thigh',7,.114,-1.045,-.025,.20,.092,.095,.11,-.845,0)
  const shin=link(thigh,'shin',3.45,.136,-1.45,.028,.19,.063,.074,.123,-1.25,-.05)
  link(shin,'foot',1.35,.14,-1.705,.018,.056,.07,.127,.14,-1.64,.103)
 }
}

// Finite pool of dynamic rigid bodies. Only the active ones enter broadphase.
export function fragments69(world){
 const pool=Array.from({length:16},(_,i)=>{
  const radius=.048+.017*(i%4)
  const b=new Body({mass:.12+radius**3*950,shape:new Sphere(radius),collisionFilterGroup:2,collisionFilterMask:3})
  b.radius=radius;b.life=0
  b.addEventListener('collide',e=>{
   if(e.body.collisionFilterGroup!==1)return
   const speed=Math.abs(e.contact.getImpactVelocityAlongNormal())
   if(speed>1){
    state.hits++;state.power=Math.max(state.power,Math.min(1,b.mass*speed/12))
    state.hot=b.hot;state.part=e.body.kind
   }
  })
  return b
 })
 const state={hits:0,power:0,hot:false,part:''}
 world.defaultContactMaterial.restitution=.34
 world.defaultContactMaterial.friction=.24
 function clear(){
  for(const b of pool)if(b.world){world.removeBody(b);b.life=0}
  state.hits=state.power=0
 }
 function burst(e){
  if(!e.origin||!e.force||e.distance>12)return
  const {x,y,z}=e.origin
  for(let i=0;i<pool.length;i++){
   const b=pool[i]
   if(b.world)continue
   const a=i*2.4+e.t*17,r=i<4?.13:.43+(i%6)*.21
   const time=.155+.017*(i%5)+e.distance*.026
   b.hot=e.mixed?i%2===0:e.hot
   b.life=time+.39
   b.position.set(x+.17*Math.cos(a),y+.15*Math.sin(a),z)
   const tx=r*Math.cos(a),ty=-.34+r*Math.sin(a)
   b.velocity.set((tx-b.position.x)/time,(ty-b.position.y)/time+4.905*time,-b.position.z/time)
   b.angularVelocity.set(7*Math.sin(a),3+i%6,9*Math.cos(a))
   b.aabbNeedsUpdate=true
   world.addBody(b)
  }
 }
 function step(dt){
  state.power*=Math.exp(-dt*12)
  for(const b of pool)if(b.world){
   b.life-=dt
   if(b.life<=0)world.removeBody(b)
   else b.force.y-=9.81*b.mass
  }
 }
 return {pool,state,step,burst,clear}
}
