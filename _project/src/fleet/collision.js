let live124;const break123=(()=>{
 const events=ASSET("events-0"),bytes=new DataView(decode127(ASSET("events-1")).buffer)
 // V124. All collision coordinates are local to the rolling harbour.
live124=(()=>{
 const C=engine124,cv=(x=0,y=0,z=0)=>new C.Vec3(x,y,z)
 const world=new C.World({gravity:cv()})
 world.solver.iterations=23
 world.defaultContactMaterial.restitution=.23
 world.defaultContactMaterial.friction=.18
 const body=new C.Body({mass:76,fixedRotation:true,linearDamping:0,collisionFilterGroup:1,collisionFilterMask:6})
 body.addShape(new C.Sphere(.55))
 body.addShape(new C.Sphere(.82),cv(0,-1,0))
 for(const k of [-1,1])body.addShape(new C.Sphere(.46),cv(k*.81,-.76,0))
 world.addBody(body)
 const shaft=group(deck),poleMat=new T.MeshStandardMaterial({color:0x91532e,roughness:.76}),bands=new T.MeshStandardMaterial({color:0x303743,roughness:.4,metalness:.72}),cord=new T.MeshStandardMaterial({color:0xa47345,roughness:.96})
 const bark=document.createElement('canvas');bark.width=256;bark.height=512
 const paint=bark.getContext('2d')
 paint.fillStyle='#ddba89';paint.fillRect(0,0,256,512)
 for(let i=0;i<540;i++){
  paint.fillStyle=i%4?'rgba(48,21,12,.18)':'rgba(255,234,186,.34)'
  paint.fillRect((i*71.8)%256,(i*153.22)%512,.4+1.8*sin(i)**2,5+250*cos(i)**2)
 }
 poleMat.map=new T.CanvasTexture(bark);poleMat.map.wrapS=poleMat.map.wrapT=T.RepeatWrapping;poleMat.map.repeat.set(3,4)
 function cylinder(mat,r,w,h,x,y,z,rot=0,n=16){
  const m=new T.Mesh(new T.CylinderGeometry(r,w,h,n),mat)
  m.position.set(x,y,z);m.rotation.z=rot;shaft.add(m)
 }
 cylinder(poleMat,.79,1.26,46,0,0,0,0,28)
 for(let i=-4;i<5;i++){
  const y=i*5.2,r=1.086-y*.0102
  cylinder(bands,r,r,.49,0,y,0)
  if(i%2)for(let j=0;j<4;j++)cylinder(cord,r+.035,r+.035,.135,0,y+.32+j*.13,0)
 }
 cylinder(poleMat,.35,.5,16,0,13,.64,1.57)
 for(let k of [-1,1])cylinder(cord,.076,.076,11.35,k*3.97,9,.8,k*(-.785),6)
 for(let i=0;i<11;i++)cylinder(poleMat,.24,.02,2.7+2*sin(i)**2,.7*cos(i*2.4),-23.74,.7*sin(i*2.4),.23*sin(i),5)
 // Splintered stays, bound timber and tatters of canvas that trail the spar.
 const cloth=new T.MeshStandardMaterial({color:0xe6d3b2,roughness:.92,side:T.DoubleSide})
 const rag=new T.BufferGeometry(),verts=[],indices=[]
 for(let j=0;j<32;j++){
  const x=-7.4+j*.47,len=1.8+3.1*sin(j*.81)**2+1.05*cos(j*2.7)
  for(let k=0;k<6;k++){
   const u=k/5
   verts.push(x+u*.66*sin(j*.33),13-len*u,1.23+u*(3.4+.85*cos(j*.95)+.54*sin(j*3.1)))
   const i=j*6+k
   if(k&&j&&j!==7&&j!==22&&Math.abs(x)>1.4)indices.push(i-7,i-6,i,i-7,i,i-1)
  }
 }
 rag.setIndex(indices);rag.setAttribute('position',new T.Float32BufferAttribute(verts,3));rag.computeVertexNormals()
 const banner=new T.Mesh(rag,cloth);shaft.add(banner)
 const fray=rag.attributes.position
 for(let j=0;j<56;j++){
  const a=j*2.4,y=18*sin(j*9),r=1.04-y*.0102
  cylinder(j%3?cord:bands,.028,.013,1.1+3.7*sin(a)**2,r*cos(a),y,r*sin(a),.011*sin(a),4)
 }
 shaft.visible=false
 const mast=new C.Body({mass:1900,shape:new C.Box(cv(1.07,23,1.07)),collisionFilterGroup:2,collisionFilterMask:1,linearDamping:0,angularDamping:0})
 mast.kind='mast'
 const h=1/180,begin=26.25,finish=34.85,release=28.38
 const loose=new Map(),cast=new Map(),pool=new Map(),active=new Set(),pieces=[]
 for(const event of events)for(const o of event.objects)if(o.type>=9&&o.type<=11)pieces.push(o)
 const log=[],qA=new T.Quaternion(),qB=new T.Quaternion(),vel=V(),pos=V(),p1=V(),p2=V(),tmp=V(),direction=V()
 let stamp=-1,angle=0,twist=0,kick=0,duck=0,avoid=0,lastHit=-1,passing=false,minClear=999,back=0,reverse=0,enabled=true

 // Transfer the baked pose and its linear and angular velocities at contact.
 let peakGap=0,peakSpin=0,rigCount=0,loss=0
 function ragdoll(hit,t){
  const id=hit.ref,[born,k]=film122.meta[id],{frames,rate}=film122
  const f=(t-born)*rate,base=(id*frames+Math.floor(f))*150
  const bodies=[],joints=[]
  function part(parent,pA,pB,sizes,mass,ang,angle,twist,kind){
   const n=bodies.length,i=base+n*10,a=cv(...pA).scale(k),b=cv(...pB).scale(k)
   const body=new C.Body({mass,linearDamping:.034,angularDamping:.43,collisionFilterGroup:4,collisionFilterMask:7})
   sample(cache122,i,150,f%1,tmp,qA)
   body.position.copy(tmp);body.quaternion.copy(qA)
   const prev=new T.Quaternion(),next=new T.Quaternion()
   sample(cache122,i,150,0,direction,prev)
   sample(cache122,i,150,1,tmp,next)
   body.velocity.copy(tmp.sub(direction).multiplyScalar(rate))
   next.multiply(prev.invert())
   const factor=2*rate*Math.sign(next.w)
   body.angularVelocity.set(factor*next.x,factor*next.y,factor*next.z)
   const [w,h,depth]=sizes.map(x=>x*k)
  if(kind==='head')body.addShape(new C.Sphere(.295*k))
  else if(kind==='limb'){
   for(const u of [-1,1])body.addShape(new C.Sphere(w),cv(0,(h-w)*u,0))
  }else body.addShape(new C.Box(cv(w,h,depth)))
  world.addBody(body)
  bodies.push(body)
  if(parent){
   const opt={pivotA:a,pivotB:b,collideConnected:false,maxForce:5e5}
   let j
   if(twist===0){
    j=new C.HingeConstraint(parent,body,{...opt,axisA:cv(1,0,0),axisB:cv(1,0,0)})
    // Offset cone caps flexion and prevents bending backwards.
    let elbow=angle<0
    let lim=new C.ConeTwistConstraint(parent,body,opt).coneEquation
    lim.axisA=cv();lim.axisB=cv();lim.angle=Math.abs(angle)+.055;lim.maxForce=0;lim.minForce=-5e5
    const update=j.update.bind(j),dir=new C.Quaternion().setFromEuler(angle,0,0).vmult(cv(0,-1,0))
    j.equations.push(lim)
    j.update=()=>{update();parent.vectorToWorldFrame(dir,lim.axisA);body.vectorToWorldFrame(cv(0,-1,0),lim.axisB)}
   }else j=new C.ConeTwistConstraint(parent,body,{...opt,axisA:cv(0,1,0),axisB:cv(0,1,0),angle,twistAngle:twist})
   joints.push(j);world.addConstraint(j)
  }
  return body
 }
 const hip=part(null,[],[],[.303,.193,.206],12,[0,0,0])
 const chest=part(hip,[0,.19,0],[0,-.52,0],[.409,.512,.222],23,[.096,0,0],.55,.51)
 part(chest,[0,.53,0],[0,-.346,0],[.27,.33,.264],5,[0,0,0],.56,.61,'head')
 const step=0
 for(const a of [-1,1]){
  const front=0,flex=0
  const upper=part(chest,[a*.427,.363,0],[0,.285,0],[.143,.315,.146],3.5,[front,0,a*.32],1.75,1.19,'limb')
  const fore=part(upper,[0,-.285,0],[0,.26,0],[.121,.287,.123],2.3,[front-flex,0,a*.32],-1.23,0,'limb')
  part(fore,[0,-.26,0],[0,.122,0],[.102,.129,.121],1,[front-flex,0,a*.32],.41,.55)
  const thigh=part(hip,[.193*a,-.085,0],[0,.325,0],[.158,.345,.164],9,[step*a-.155,0,a*.117],1.09,.65,'limb')
  const calf=part(thigh,[0,-.325,0],[0,.315,0],[.122,.328,.127],4.6,[step*a+.15,0,a*.117],1.18,0,'limb')
  part(calf,[0,-.315,0],[0,.052,-.087],[.116,.098,.215],1.67,[0,0,0],.48,.34)
 }
  const limb=bodies[hit.slot]
  const impulse=hit.velocity.vsub(limb.velocity).scale(hit.mass)
  const total=bodies.reduce((a,l)=>a+l.mass,0);for(const l of bodies)l.applyImpulse(impulse.scale(l.mass/total*.91));if(impulse.length()>620)impulse.scale(620/impulse.length(),impulse);impulse.scale(.09,impulse)
  limb.applyImpulse(impulse,body.position.vsub(limb.position).unit().scale(.045*k))
  for(const proxy of active)if(proxy.kind==='marine'&&proxy.ref===id&&proxy.world)world.removeBody(proxy)
  cast.set(id,{bodies,joints});rigCount++
 }
 // Moving forward with the harbour route. Vertical coordinates are absolute.
 const pickup=(()=>{
  const entry=31.1,sim=new C.World({gravity:cv(0,-16,0)})
  const make=mass=>new C.Body({mass,fixedRotation:true,linearDamping:0,collisionResponse:false})
  const rider=make(76),bird=make(215),sides=[-1,1],straps=[]
  for(const side of sides){
   rider.addShape(new C.Sphere(.36),cv(.83*side,-.52,.17))
   bird.addShape(new C.Sphere(.32),cv(.83*side,0,0))
  }
  let active=false,start=-1,lift=0,sink=0,stretch=0,load=0,jerk=0,data={}
  function reset(){
   active=false;start=-1;lift=sink=stretch=load=jerk=0;straps.length=0
   sim.removeBody(rider);sim.removeBody(bird)
  }
  function latch(t){
   start=t;data.catchTime=t;data.catchY=rider.position.y;data.down=rider.velocity.y
   for(const side of sides)straps.push(new C.Spring(rider,bird,{
    localAnchorA:cv(.83*side,-.52,.17),localAnchorB:cv(.83*side,0,0),
    restLength:.33,stiffness:8200,damping:640}))
   if(mode==='race'){
    spatial34.emit(0,-.8,-1,168,39,.36,.37)
    spatial34.emit(.78,-.5,-1,1720,154,.4,.21,true,-1)
   }
  }
  function step(t){
   if(t<entry-1e-6||!loss)return
   if(!active){
    active=true;data={minY:99,peakSpeed:0,maxLag:0}
    const y=path(entry)[2]-2.95*hill((entry-29.92)/1.41)
    rider.position.set(0,y,0);rider.velocity.set(0,-8.45,0)
    bird.position.set(.04,y+.12,2.18);bird.velocity.set(-.3,-9.6,-12.8)
    for(const b of [rider,bird]){b.aabbNeedsUpdate=true;sim.addBody(b)}
   }
   const u=t-start
   if(start>=0){
    const flap=sin(Math.PI*Math.min(1,u/.54))
    lift=flap*flap
    const brake=1-hill((u-.055)/.11)
    bird.force.y=291*(16+85*brake+120*lift+13*hill((u-.55)/.64)-11*hill((u-1.4)/.5))
    bird.force.z=215*((.39-bird.position.z)*192+(3.2*lift-bird.velocity.z)*25)
    bird.force.x=215*((.38*lift-bird.position.x)*80-13*bird.velocity.x)
    rider.force.z+=76*12*(bird.velocity.z-rider.velocity.z);bird.force.z-=rider.force.z;for(const spring of straps)spring.applyForce()
    if(u<.145&&u+h>=.145&&mode==='race')spatial34.emit(-1,.5,-1,240,2050,1.34,.42,true,2)
   }
   const vy=rider.velocity.y
   sim.step(h)
   if(start<0&&sim.contacts.length)latch(t+h)
   if(start<0)return
   const lag=bird.position.y-rider.position.y+.52
   stretch=lag;load+=(Math.min(1.6,Math.max(0,(rider.velocity.y-vy)/(h*138)))-load)*h*22
   jerk+=(load-jerk)*h*8
   sink=Math.max(0,data.catchY-rider.position.y)
   if(rider.position.y<data.minY){data.minY=rider.position.y;data.lowTime=t+h}
   data.peakSpeed=Math.max(data.peakSpeed,rider.velocity.y)
   data.maxLag=Math.max(data.maxLag,lag)
  }
  function frame(p,d,t){
   if(!active)return
   const fade=1-hill((t-32.58)/2.04)
   p.y+=(rider.position.y-p.y)*fade
   p.x+=rider.position.x*fade;p.z+=rider.position.z*fade
   const safe=calm.matches?.18:1
   d.y+=safe*fade*(.29*(jerk-load)-.17*thermal()+.16*lift)
   d.normalize()
  }
  function thermal(){return start<0?0:Math.min(1,sink/.9)}
  return {step,reset,frame,get stats(){return data},get age(){return start<0?-1:stamp-start},
   get gap(){return active?bird.position.vsub(rider.position):cv()},get load(){return load},get beat(){return lift}}
 })()

 function reset(){
  pickup.reset()
  if(stamp<0)return
  for(const j of [...world.constraints])world.removeConstraint(j)
  for(const o of [...world.bodies])if(o!==body)world.removeBody(o)
  shaft.visible=false;active.clear();loose.clear();cast.clear()
  stamp=-1;angle=twist=kick=duck=avoid=0;lastHit=-1;passing=false
  vel.setScalar(0);pos.setScalar(0)
 }
 function route(t,p){
  const [,x,y,z]=path(t)
  return p.set(x+4*Math.exp(-(((t-27.16)/.332)**2)),y-.5*Math.exp(-(((t-27.16)/.332)**2)),z)
 }
 function sample(buf,i,stride,u,v,q){
  const x=j=>(buf.getInt16(i+j,true)*(1-u)+buf.getInt16(i+stride+j,true)*u)/32
  v.set(x(0),x(2),x(4))
  if(q){
   q.set(buf.getInt8(i+6),buf.getInt8(i+7),buf.getInt8(i+8),buf.getInt8(i+9)).normalize()
   qB.set(buf.getInt8(i+stride+6),buf.getInt8(i+stride+7),buf.getInt8(i+stride+8),buf.getInt8(i+stride+9)).normalize()
   q.slerp(qB,u)
  }
 }
 function predict(key,buf,base,stride,phase,rate,kind,id,k){
  const i=Math.floor(phase),u=phase-i,off=base+i*stride
  sample(buf,off,stride,u,tmp)
  if(tmp.distanceToSquared(p1)>(kind==='marine'?13:52))return
  let b=pool.get(key)
  if(!b){
   const human=kind==='marine',d=human?null:key.size
   const shape=human?new C.Sphere(k*(id===1?.48:id===2?.31:id===0?.34:.232)):new C.Box(cv(Math.max(d[0],.085),Math.max(d[1],.085),d[2]))
   b=new C.Body({mass:human?54:key.type===10?19:kind==='ice'?12:6,shape,linearDamping:0,angularDamping:.08,collisionFilterGroup:2,collisionFilterMask:1})
   b.kind=kind;b.ref=human?Math.floor(key/15):key;b.slot=id;pool.set(key,b)
  }
  sample(buf,off,stride,u,tmp,qA)
  b.position.copy(tmp);b.quaternion.copy(qA)
  sample(buf,off,stride,1,tmp)
  sample(buf,off,stride,0,direction)
  b.velocity.copy(tmp.sub(direction).multiplyScalar(rate))
  b.angularVelocity.setZero();b.aabbNeedsUpdate=true
  if(!b.world)world.addBody(b)
  active.add(b)
 }
 function candidates(t){
  active.clear()
  for(let o of pieces){
   const f=(t-o.born)*30
   if(f>1&&f<o.count-1&&!loose.has(o))predict(o,bytes,10*o.at,10,f,30,o.type===11?'ice':'timber',0,1)
  }
  const {meta,frames,rate}=film122
  for(let i=0;i<meta.length;i++){
   const f=(t-meta[i][0])*rate
   if(f<0||f>=frames-1||cast.has(i))continue
   const base=i*frames*150
   sample(cache122,base+Math.floor(f)*150,150,f%1,tmp)
   if(tmp.distanceToSquared(p1)>88)continue
   for(let j=0;j<15;j++)predict(15*i+j,cache122,base+10*j,150,f,rate,'marine',j,meta[i][1])
  }
  for(let j=world.bodies.length-1;j>0;j--){
   const b=world.bodies[j]
   if(b.collisionFilterGroup!==4&&b!==mast&&!active.has(b)&&!loose.has(b.ref))world.removeBody(b)
  }
 }
 function launch(){
  mast.position.set(65,92,270)
  mast.velocity.set(-13,-32,20)
  mast.quaternion.setFromEuler(.1,.06,-.18);mast.angularVelocity.set(.09,.12,1.31)
  mast.aabbNeedsUpdate=true;world.addBody(mast);shaft.visible=true
 }
 const rodAxis=cv(),relative=cv(),closest=cv(),future=cv(),qq=new C.Quaternion()
 function gap(t,lead,offset){
  mast.quaternion.integrate(mast.angularVelocity,lead,cv(1,1,1),qq.copy(mast.quaternion))
  qq.normalize();qq.vmult(cv(0,1,0),rodAxis)
  future.set(mast.position.x+lead*mast.velocity.x,mast.position.y+lead*mast.velocity.y-8*lead*lead,mast.position.z+lead*mast.velocity.z)
  const a=route(t+lead,tmp)
  relative.set(a.x-future.x+offset.x,a.y-future.y+offset.y-.45,a.z-future.z+offset.z)
  rodAxis.scale(Math.max(-23,Math.min(23,relative.dot(rodAxis))),closest)
  return relative.distanceTo(closest)
 }
 const zero=V(),offset=V(),before=V(),baseV=V(),delta=V()
 function steer(t){
  let danger=0
  if(t>=release&&t<30.8){
   if(!mast.world)launch()
   mast.force.y=-16*mast.mass
   for(let j=0;j<=17;j++){
    const lead=j*.027
    const d=gap(t,lead,zero)
    danger=Math.max(danger,1-hill((d-2.55)/4.8))
   }
   if(danger>.36&&!passing){
    passing=true
    if(mode==='race'){spatial34.emit(2,.6,-1,884,86,.89,.42,true,-4);spatial34.emit(2,.2,-1,172,41,.68,.2,false,-4)}
   }
  }
  const old=duck
  duck+=(danger-duck)*(1-Math.exp(-h*(danger>duck?12:5.8)))
  avoid=(duck-old)/h
  offset.set(2.6*duck,-4.15*duck,-.8*duck).add(pos)
  if(mast.world)minClear=Math.min(minClear,gap(t,0,offset))
 }
 function impact(b,t,force){
  const human=b.kind==='marine'
  if(human){
   if(cast.has(b.ref))return
   ragdoll(b,t)
  }else if(b!==mast){
   if(loose.has(b.ref))return
   loose.set(b.ref,b);b.collisionFilterMask=5;loss=Math.max(loss,Math.min(1,force/740))
   b.angularVelocity.set(5*sin(t*24),7*cos(t*15),6)
  }
  const strength=Math.min(1,force/760)
  log.push({t,kind:b.kind,part:b.slot,force:Math.round(force)})
  if(t-lastHit<.062)return
  lastHit=t
  const side=b.position.x>body.position.x?1:-1
  twist+=side*(.65+1.62*strength);kick=Math.max(kick,.4+.6*strength)
  vel.addScaledVector(baseV.clone().normalize(),-(calm.matches?.44:1)*(12+77*strength))
  if(mode==='race'){
   spatial34.emit(side*.57,-.18,-.83,human?102:179,31,.37,.25+.28*strength)
   spatial34.emit(side*.76,0,-.9,human?550:2520,143,.25,.28,true,side*2)
   if(strength>.58)ears63.impact(.48)
  }
 }
 function advance(t){
  if(loss>0&&mode==="race"){if(t<31.23&&t+h>=31.23)spatial34.emit(-.6,-.8,-1,2520,225,.68,.32,true,1);}
  pickup.step(t);steer(t);route(t,p1);route(t+h,p2)
  baseV.subVectors(p2,p1).multiplyScalar(1/h)
  body.position.set(p1.x+offset.x,p1.y+offset.y,p1.z+offset.z)
  before.copy(baseV).add(vel);before.x+=2.6*avoid;before.y-=4.15*avoid;before.z-=.8*avoid
  body.velocity.copy(before);body.aabbNeedsUpdate=true
  if(enabled)candidates(t)
  for(const b of loose.values())b.force.y=-16*b.mass
  for(const r of cast.values())for(const l of r.bodies)l.force.y=-17.2*l.mass
  world.step(h)
  const touched=new Map()
  for(const c of world.contacts){
   if(c.bi!==body&&c.bj!==body)continue
   const b=c.bi===body?c.bj:c.bi
   if(!b.kind||b===mast&&log.some(o=>o.kind==='mast'))continue
   const J=Math.abs(c.multiplier)*h
   if(J>1)touched.set(b,Math.max(J,touched.get(b)||0))
  }
  for(const [b,J] of touched)impact(b,t,J)
  delta.copy(body.velocity).sub(before).clampLength(0,15)
  vel.addScaledVector(delta,.54).addScaledVector(pos,-162*h).multiplyScalar(Math.exp(-12*h)).clampLength(0,91)
  pos.addScaledVector(vel,h).clampLength(0,4.7)
  reverse=Math.min(reverse,baseV.length()+vel.dot(direction.copy(baseV).normalize()))
  back=Math.max(back,-pos.dot(direction.copy(baseV).normalize()))
  twist=(twist-angle*144*h)*Math.exp(-11*h);angle+=twist*h
  kick*=Math.exp(-10*h)
  for(const e of cast.values()){
   for(const j of e.joints)peakGap=Math.max(peakGap,j.bodyA.pointToWorldFrame(j.pivotA).distanceTo(j.bodyB.pointToWorldFrame(j.pivotB)))
   for(const l of e.bodies){const spin=l.angularVelocity.length();if(spin>29)l.angularVelocity.scale(29/spin,l.angularVelocity);peakSpin=Math.max(peakSpin,l.angularVelocity.length())}
  }
 }
 function step(t){
  if(t<begin||t>finish){reset();return}
  if(t<stamp-h)reset()
  if(stamp<0){stamp=begin;peakGap=peakSpin=rigCount=loss=0;log.length=0;back=0;reverse=0;minClear=999}
  while(stamp+h<=t+.00001){advance(stamp);stamp+=h}
  if(mast.world){
   for(let i=0;i<fray.count;i++)fray.setZ(i,verts[i*3+2]+(i%6)*.15*sin(19*t+i*.37))
   fray.needsUpdate=true;rag.computeVertexNormals()
   shaft.position.copy(mast.position);shaft.quaternion.copy(mast.quaternion)
   shaft.scale.setScalar(hill((t-release)/.16)*(1-hill((t-30.73)/.49)))
  }
 }
 function move(p,d,t){
  if(stamp<0)return
  p.add(offset)
  const safe=calm.matches?.25:1
  d.y+=safe*(.067*kick*Math.cos(54*t)+.57*duck)
  d.x+=safe*(angle*.43+.106*duck);d.normalize()
 }
 return {pickup,get loss(){return stamp<0?0:loss},step,reset,move,bank(e,t){
  if(stamp<0)return
  e.rotateZ((calm.matches?.21:1)*(.37*duck+angle+kick*.024*sin(77*t)))
  if(mode==='race')whiteout=Math.max(whiteout,kick*.13)
 },human(id,n,p,q){const a=cast.get(id)?.bodies[n];if(a){p.copy(a.position);q.copy(a.quaternion)}},debris(o,p,q){const b=loose.get(o);if(b){p.copy(b.position);q.copy(b.quaternion)}},
 stats:()=>({rescue:pickup.stats,log,rigCount,peakGap,peakSpin,loss,back,reverse,minClear,duck,peak:passing,bodies:world.bodies.length,stamp}),setEnabled(v){enabled=v;reset()}}
})()

const group123=group(deck),P=V(),R=new T.Quaternion(),S=V(),B=new T.Quaternion(),M=new T.Matrix4(),O=new T.Matrix4()
 const parts=[[-22,2],[-14,1],[-5,0],[5,0],[14,1],[22,2],[-14,20],[0,23],[14,19]]
 const banks=parts.map(()=>[]),g=ships.geometry,a=g.attributes.position
 // Preserve all triangles from the existing rigged frigate, including spars and shrouds.
 for(let j=0;j<a.count;j+=3){
  const y=(a.getY(j)+a.getY(j+1)+a.getY(j+2))/3,z=(a.getZ(j)+a.getZ(j+1)+a.getZ(j+2))/3
  const rag=z+.45*Math.sin(y*3.7+a.getX(j)*4.2)
  const id=y>10.6?(z< -7?6:z<7?7:8):rag< -18?0:rag< -10?1:rag<0?2:rag<10?3:rag<18?4:5
  banks[id].push(j,j+1,j+2)
 }
 function inst(geo,mat,count){
  const m=new T.InstancedMesh(geo,mat,count);m.frustumCulled=false;m.name='Wreck123';group123.add(m);return m
 }
 const chunks=banks.map(indices=>{
  const geo=new T.BufferGeometry()
  for(const key of ['position','normal','color'])geo.setAttribute(key,g.attributes[key])
  geo.setIndex(indices);return inst(geo,ships.material,3)
 })
 const timber=new T.BoxGeometry(2,2,2,1,1,4).toNonIndexed()
 const ta=timber.attributes.position,colors=[]
 for(let i=0;i<ta.count;i++){
  const x=ta.getX(i),y=ta.getY(i),z=ta.getZ(i),tip=Math.abs(z)>.98
  if(tip)ta.setZ(i,z*(.78+.29*Math.sin(x*4+y*8)))
  const shade=.58+.28*Math.sin(z*26+x*2+y)
  colors.push(shade,shade*(tip?.61:.41),shade*(tip?.29:.18))
 }
 timber.computeVertexNormals();timber.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const plank=inst(timber,new T.MeshStandardMaterial({vertexColors:true,roughness:.87}),316)
 const shards=inst(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({color:0x84c5df,roughness:.21,metalness:.13}),158)
 const mist=[],flames=[]
 for(let i=0;i<38;i++){
  const sprite=new T.Sprite(new T.SpriteMaterial({map:vapor,depthWrite:false,transparent:true}))
  group123.add(sprite);mist.push(sprite)
 }
 for(let i=0;i<6;i++){
  const o=new T.Sprite(new T.SpriteMaterial({map:vapor,depthWrite:false,transparent:true,blending:T.AdditiveBlending}))
  group123.add(o);flames.push(o)
 }
 let prev=-1
 function unpack(o,t){
  const frame=clamp(30*(t-o.born),0,o.count-1.001),j=Math.floor(frame),u=frame-j,pos=(o.at+j)*10
  const x=k=>((1-u)*bytes.getInt16(pos+k,true)+u*bytes.getInt16(pos+10+k,true))/32
  P.set(x(0),x(2),x(4))
  for(let k=0;k<2;k++){
   const i=pos+6+10*k
   ;(k?B:R).set(bytes.getInt8(i),bytes.getInt8(i+1),bytes.getInt8(i+2),bytes.getInt8(i+3)).normalize()
  }
  R.slerp(B,u)
 }
 return t=>{
  group123.visible=t>=25.1&&t<42
  if(!group123.visible){prev=-1;return}
  let nw=0,ni=0
  for(const {n,objects,start,hit,scale} of events){
   const age=t-hit.t,show=hill((t-start)/.53)*(1-hill((t-start-5.13)/.85))
   const fractured=t>=objects[1].born
   for(let j=0;j<9;j++){
    const o=objects[fractured?j+1:0]
    unpack(o,t)
    M.compose(P,R,S.setScalar(scale*show))
    if(fractured)M.multiply(O.makeTranslation(0,-parts[j][1],-parts[j][0]))
    chunks[j].setMatrixAt(n,M);chunks[j].instanceMatrix.needsUpdate=true
   }
   if(n===0&&fractured){
    ships.getMatrixAt(0,O)
    for(let j=0;j<9;j++){
     if(j===0||j===5){
      unpack(objects[j===0?10:11],t)
      M.compose(P,R,S.setScalar(1.54*(1-hill((t-start-5.15)/.82))))
      M.multiply(new T.Matrix4().makeTranslation(0,-parts[j][1],-parts[j][0]))
      chunks[j].setMatrixAt(2,M)
     }else chunks[j].setMatrixAt(2,O)
    }
    ships.setMatrixAt(0,M.makeScale(0,0,0))
   }else if(!n)for(let chunk of chunks)chunk.setMatrixAt(2,M.makeScale(0,0,0))
   for(let i=n?10:12;i<objects.length&&fractured;i++){
    const o=objects[i]
    unpack(o,t);live124.debris(o,P,R)
    if(P.y< -8)continue
    S.fromArray(o.size).multiplyScalar(show*hill(age/.077))
    M.compose(P,R,S)
    if(o.type===11)shards.setMatrixAt(ni++,M);else plank.setMatrixAt(nw++,M)
   }
   const [x,y,z]=hit.pt
   for(let j=0;j<19;j++){
    const o=mist[n*19+j],v=age-j*.019
    o.visible=v>0&&v<3.1
    if(!o.visible)continue
    const r=Math.sqrt(v),u=j*13.1
    o.position.set(x+Math.sin(u)*r*11+v*(n?-13:15),y+v*(6+j%8)+Math.cos(u*4)*r*9,z+Math.cos(u)*r*13)
    o.scale.setScalar(6+(11+j%7)*r);o.material.opacity=.73*hill(v/.16)*(1-hill((v-.25)/2.85))
    o.material.color.setHex(n?0xd5f3ff:0x332922).lerp(white.setHex(n?0xa7bfd3:0x9e8071),j%4*.17)
   }
   for(let j=0;j<3;j++){
    const o=flames[n*3+j]
    o.visible=age>0&&age<.94
    if(!o.visible)continue
    o.position.set(x+age*(n?-15:22),y+j*2+age*9,z-2*j)
    o.scale.setScalar((j*15+19)*(1+age*.9));o.material.color.setHex(n?0x9beaff:j?0xff6a1c:0xffeb92)
    o.material.opacity=(1-hill(age/.94))*(j?1.18:2)
   }
   if(age>=0&&age<.3)whiteout=Math.max(whiteout,.25*Math.exp(-age*14))
   if(mode==='race'&&prev>0&&t-prev<.26){
    for(const [delay,hz,end,len,vol,noise] of [[-.19,412,120,.38,.26,1],[0,129,31,.86,.58,0],[.015,3150,127,.57,.49,1],[.17,670,46,1.53,.43,1],[.44,1705,340,.23,.2,1],[.76,2960,260,.31,.28,1]]){
     if(prev<hit.t+delay&&age>=delay)spatial34.emit(n?1.25:-1.25,.1,-2,hz,end,len,vol,!!noise,n?-3:3)
    }
   }
  }
  plank.count=nw;shards.count=ni;plank.instanceMatrix.needsUpdate=shards.instanceMatrix.needsUpdate=true;prev=t
 }
})()

