import {deckCrew,uniforms} from './crew.js'
import * as T from 'three'
import C from './cannon.cjs'
const S=T.MathUtils.smoothstep,V=T.Vector3,dt=1/120,capacity=108
// Relative time from first deck impact. One path is shared by the camera and solver.
export function course(age,out){
 const t=age+3.46,k=S(t,3.24,3.96),rise=S(t,3.84,5.14)
 // Cross between the second and third hulls before clearing their rigging.
 const arc=S(age,.79,1.61),climb=S(age,1.04,1.59)
 return out.set(12.93+5.21*k-6.4*rise-16.8*arc,
 10.21-4.27*k-.94*(S(t,3.21,3.46)-S(t,3.49,3.75))+26.7*rise-9.5*S(age,.73,1.18)+15*climb,
 6.69+8.11*k+8.3*rise)
}
const pivot=new V(20.58,3.12,12.62),height=14.5,radius=.325,bodyR=.385
const axis=new V(),d=new V(),normal=new V(),point=new V()
function clearance(pos,angle){
 axis.set(-Math.sin(angle),Math.cos(angle),0)
 d.subVectors(pos,pivot)
 normal.copy(d).addScaledVector(axis,-T.MathUtils.clamp(d.dot(axis),0,height))
 return normal.length()-bodyR-radius
}
export function ridePhysics(onHit=()=>{},options={}){
 const world=new C.World({gravity:new C.Vec3(0,-14,0)})
 world.solver.iterations=7;world.allowSleep=false
 world.defaultContactMaterial.restitution=.41
 world.defaultContactMaterial.friction=.27
 const player=new C.Body({mass:74,shape:new C.Sphere(bodyR),fixedRotation:true,linearDamping:0,collisionFilterGroup:1,collisionFilterMask:254})
 world.addBody(player)
 const mast=new C.Body({type:C.Body.KINEMATIC,collisionFilterGroup:4,collisionFilterMask:251})
 mast.addShape(new C.Box(new C.Vec3(.26,height/2,.26)),new C.Vec3(0,height/2,0))
 mast.position.copy(pivot);world.addBody(mast)
 const sailors=deckCrew(world)
 const planks=[]
 let seed=621
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<33;i++){
  const hero=i===0,lag=hero?.204:.015+rnd()*.36
  const w=hero?.209:.076+rnd()*.12,l=hero?1.32:.32+rnd()*1.05
  const size=new V(w,l,w*.7)
  const body=new C.Body({mass:hero?23:Math.min(11,340*w*w*l),shape:new C.Box(new C.Vec3(w/2,l/2,w*.35)),collisionFilterGroup:2,collisionFilterMask:255,linearDamping:.13,angularDamping:.18})
  const initial=hero?new V(18.08,5.26,18.68):new V(17.1+rnd()*3.5,3.24+rnd()*.72,10.6+rnd()*6.7)
  const launch=hero?new V(-1.63,2.94,-12.65):new V(-10+17*rnd(),6.6+15*rnd(),-7+17*rnd())
  const spin=hero?new V(3.2,2,6.3):new V(11*rnd(),7*rnd(),18*rnd())
  planks.push({body,size,initial,launch,spin,lag,id:i,spent:false,live:false})
 }
 // Cross-laid boards are supported until the spar actually loads them.
 for(let i=0;i<12;i++){
  const size=new V(.397,3.8,.19),initial=new V(14.55+i*.41,3.08,13.14)
  const body=new C.Body({mass:17,shape:new C.Box(new C.Vec3(size.x/2,size.y/2,size.z/2)),collisionFilterGroup:2,collisionFilterMask:4})
  planks.push({body,size,initial,launch:new V(),spin:new V(),lag:0,id:planks.length,deck:true})
 }
 const sources=planks.length
 while(planks.length<capacity){
  const body=new C.Body({mass:1,shape:new C.Box(new C.Vec3(.1,.1,.1)),collisionFilterGroup:2,collisionFilterMask:255,linearDamping:.18,angularDamping:.22})
  planks.push({body,size:new V(),id:planks.length,lag:Infinity})
 }
 for(const p of planks)p.body.wood=p
 let cursor=sources
 const along=new C.Vec3(),arm=new C.Vec3(),tangent=new C.Vec3()
 function fracture(p,age){
  const b=p.body,deck=p.deck,count=deck?3:2
  if(cursor+count>capacity-(deck?0:3*(12-result.boards)))return
  const speed=p.load
  p.live=false;p.broken=true;world.removeBody(b)
  if(deck){
   if(!result.boards){result.thud=age;options.thud?.(age)}
   result.boards++
   sailors.release(p.id-33,speed)
  }else result.splits++
  along.set(0,1,0);b.quaternion.vmult(along,along)
  const length=p.size.y/count
  for(let i=0;i<count;i++){
   const q=planks[cursor++],child=q.body,shape=child.shapes[0]
   q.fromDeck=deck||p.fromDeck;q.depth=(p.depth||0)+1;q.live=true;q.lag=age;q.load=0
   q.size.set(p.size.x*.96,length*.964,p.size.z*.97)
   shape.halfExtents.copy(q.size);shape.halfExtents.scale(.5,shape.halfExtents)
   shape.updateConvexPolyhedronRepresentation();shape.updateBoundingSphereRadius()
   child.mass=b.mass/count;child.updateBoundingRadius()
   child.quaternion.copy(b.quaternion)
   along.scale((i-(count-1)*.5)*length,arm)
   b.position.vadd(arm,child.position)
   b.angularVelocity.cross(arm,tangent);b.velocity.vadd(tangent,child.velocity)
   const side=i===0?-1:1
   if(deck){
    // Stored bending energy releases the broken ends on either side of the spar.
    const lift=Math.min(48,31.25+speed*2.1)
    child.position.z+=i===0?-.28:.39
    child.velocity.set(17*rnd()-8.5,lift*(.6+.59*rnd()),side*(1+8*rnd()))
   }else{
    const kick=Math.min(5,speed*.39)*side
    child.velocity.x+=along.x*kick+side*1.5
    child.velocity.y+=along.y*kick
    child.velocity.z+=along.z*kick-side*2
   }
   child.angularVelocity.set(29*rnd()-14,19*rnd()-10,35*rnd()-17)
   child.force.setZero();child.torque.setZero();child.aabbNeedsUpdate=true
   child.updateMassProperties();world.addBody(child)
  }
 }
 const path=new V(),next=new V(),offset=new V(),velocity=new V(),pathV=new V(),safe=new V(),future=new V()
 const bounce=new C.Vec3(),blow=new C.Vec3()
 const cooldown=new Float64Array(sailors.crew.length).fill(-2)
 let recoil=0,side=0
 const result={focus:null,reboundTime:-2,reboundCount:0,recoil:0,crew:sailors.crew,woodContacts:0,crewHits:0,offset,velocity,contact:new V(),since:10,angle:0,roll:0,kick:0,minGap:100,rawGap:100,hits:0,peak:0,boards:0,splits:0,thud:-2,planks}
 let step=0,angle=0,omega=0,impulse=0,lean=0,last=-2,hitTime=-2,evade=0
 const splitSeed=seed
 let stop=-1
 function reset(){
  result.focus=null;cooldown.fill(-2);recoil=side=result.reboundCount=0;result.reboundTime=-2
  sailors.reset();result.woodContacts=result.crewHits=0
  stop=-1
  for(const p of planks){
   if(p.live)world.removeBody(p.body)
   p.spent=p.live=p.broken=false;p.load=0
  }
  cursor=sources;seed=splitSeed;result.boards=result.splits=0;result.thud=-2
  step=0;angle=omega=impulse=lean=evade=0;hitTime=-2
  world.time=world.stepnumber=0;offset.setScalar(0);velocity.setScalar(0)
  result.minGap=result.rawGap=100;result.hits=result.peak=0
 }
 function advance(){
  const age=step*dt
  if(age>.021&&stop<0){
   if(!omega)omega=2.76
   omega+=(1.5*14/height*Math.sin(angle)-.21*omega)*dt
  }
  if(stop<0&&angle+omega*dt>=1.542)stop=age
  const end=stop<0?angle+omega*dt:1.542-.135*Math.abs(Math.sin((age-stop)*19))*Math.exp(-9*(age-stop))
  mast.quaternion.setFromEuler(0,0,angle);mast.angularVelocity.set(0,0,(end-angle)/dt)
  mast.aabbNeedsUpdate=true
  // Look ahead along the arc of the falling mast, duck below the spar and bank away.
  let danger=0
  if(age<.48)for(let k=0;k<=12;k++){
   const lead=k*.012
   course(age+lead,future)
   const gap=clearance(future,angle+lead*omega)
   danger=Math.max(danger,1-S(gap,-.44,.68))
  }
  evade+=(danger-evade)*(danger>evade?.26:.112)
  course(age,path);course(age+dt,next)
  pathV.subVectors(next,path).multiplyScalar(1/dt)
  safe.set(-.42*evade,-1.43*evade,0)
  velocity.addScaledVector(d.subVectors(safe,offset),dt*(age<.34?411:68)).multiplyScalar(Math.exp(-(age<.34?27:9)*dt))
  point.copy(path).add(offset)
  player.position.copy(point);player.aabbNeedsUpdate=true
  player.velocity.set(pathV.x+velocity.x,pathV.y+velocity.y+14*dt,pathV.z+velocity.z)
  for(let j=0;j<sources&&!options.empty;j++){
   const p=planks[j]
   if(p.broken||age<p.lag)continue
   if(p.deck)p.body.force.y=p.body.mass*14
   if(p.live)continue
   const b=p.body;p.live=true
   b.position.copy(p.initial);b.velocity.copy(p.launch);b.angularVelocity.copy(p.spin)
   if(p.deck)b.quaternion.setFromEuler(Math.PI/2,0,0);else b.quaternion.setFromEuler(0,.62*p.id,.1*p.id)
   if(!p.deck)b.force.setZero()
   b.torque.setZero();b.aabbNeedsUpdate=true
   world.addBody(b)
  }
  if(result.boards<12)sailors.brace(age)
  world.step(dt);angle=end;step++
  offset.copy(player.position).sub(next);velocity.copy(player.velocity).sub(pathV)
  for(const c of world.contacts){
   const a=c.bi.wood,b=c.bj.wood
   if(c.multiplier>0){
    if((a&&c.bj.sailor)||(b&&c.bi.sailor))result.woodContacts++
    if((c.bi===player&&c.bj.sailor)||(c.bj===player&&c.bi.sailor))result.crewHits++
    const impulse=c.multiplier*dt
    if(a&&(b||a.deck))a.load=Math.max(a.load||0,impulse/c.bi.mass)
    if(b&&(a||b.deck))b.load=Math.max(b.load||0,impulse/c.bj.mass)
   }
   const other=c.bi===player?c.bj:c.bj===player?c.bi:null
   if(!other||other===mast||c.multiplier<=0)continue
   if(other.sailor){
    const id=other.sailor-1,load=c.multiplier*dt
    if(load<5||age-cooldown[id]<.28)continue
    cooldown[id]=age
    // Cannon handles the local contact and spin. Spread the harness rebound
    // across the linked bodies by mass, without stretching a single joint.
    c.ni.scale(c.bi===player?1:-1,bounce)
    const force=Math.min(1,load/48)
    const g=sailors.crew[id]
    for(const part of g.parts){
     const b=part.body
     bounce.scale(b.mass*force*7,blow)
     b.applyImpulse(blow)
     velocity.addScaledVector(blow,-1/player.mass)
    }
    side=bounce.x<0?-1:1
    velocity.z-=force*33
    velocity.x-=force*side*6
    velocity.y-=force*9
    result.reboundTime=age;result.reboundCount++
    if(result.reboundCount===1)result.focus=g.parts[1].body
    recoil=force
    options.bodyHit?.(age,force,side,id)
    continue
   }
   const plank=other.wood
   if(!plank||plank.spent)continue
   plank.spent=true;result.hits++
   const strength=Math.min(1,c.multiplier*dt/90)
   if(strength>.045){
    const sign=other.position.x<player.position.x?-1:1
    // Elastic harness recoil in addition to the solver's momentum transfer.
    velocity.z-=strength*16.8;velocity.y-=strength*2.1
    impulse=Math.max(strength,impulse*Math.exp((hitTime-age)*11));lean=sign;hitTime=age;result.contact.copy(other.position)
    onHit(age,strength,sign,plank.id)
   }
  }
  // Resolve only the strongest contact per body, after Cannon releases its contact list.
  const limit=cursor
  for(let i=0;i<limit;i++){
   const p=planks[i]
   if(!p.live||!p.load)continue
   if(p.deck?p.load>.04:(p.depth||0)<2&&p.size.y>.41&&p.load>3.25)fracture(p,age)
   p.load=0
  }
  result.minGap=Math.min(result.minGap,clearance(point.copy(next).add(offset),angle))
  result.rawGap=Math.min(result.rawGap,clearance(next,angle))
  result.peak=Math.max(result.peak,-offset.z)
 }
 return age=>{
  if(age<last-1e-6)reset()
  last=age
  const target=Math.max(0,Math.round(age/dt))
  while(step<target)advance()
  if(!step)sailors.brace(age)
  const since=age-hitTime
  const elapsed=Math.max(0,age-result.reboundTime)
  result.recoil=recoil*Math.exp(-elapsed*8)
  result.angle=angle;result.since=since
  result.kick=impulse*Math.exp(-8*since)
  result.roll=-side*result.recoil*Math.sin(elapsed*23)*.37+.23*evade+lean*result.kick*(.22*Math.sin(39*since)+.13)
  return result
 }
}

// One merged spar, and one instanced draw for the loose timbers.
export function deckRide(scene,cam,audio){
 const root=new T.Group();scene.add(root);root.visible=false
 const mast=new T.Group();root.add(mast);mast.position.copy(pivot)
 const timber=new T.MeshStandardMaterial({color:0x74432a,roughness:.82})
 const mastGeo=new T.CylinderGeometry(.21,radius,height,14,32)
 mastGeo.translate(0,height/2,0)
 const surface=new T.Mesh(mastGeo,timber);mast.add(surface)
 const iron=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,14),new T.MeshStandardMaterial({color:0x2f3038,metalness:.65,roughness:.46}),11)
 const o=new T.Object3D()
 for(let j=0;j<11;j++){
  const y=.5+j*1.34,w=.347-y*.0079
  o.position.set(0,y,0);o.scale.set(w,.14,w);o.updateMatrix();iron.setMatrixAt(j,o.matrix)
 }
 mast.add(iron)
 // Serrate the end grain without adding bodies or an extra draw call.
 const plankGeo=new T.BoxGeometry(1,1,1,10,1,1),vertices=plankGeo.attributes.position
 for(let i=0;i<vertices.count;i++){
  const x=Math.round(10*vertices.getX(i)),y=vertices.getY(i)
  vertices.setY(i,y*(.94+.11*Math.sin(17*x+6*y)))
 }
 plankGeo.computeVertexNormals()
 const pieces=new T.InstancedMesh(plankGeo,new T.MeshStandardMaterial({roughness:.76}),capacity)
 pieces.frustumCulled=false;root.add(pieces)

 const palette=[0xac5a27,0x683a1b,0x502e1e,0x363233,0xd18b49,0xb57032].map(c=>new T.Color(c))
 pieces.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const grain=m=>{
  m.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 wood;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n wood=position;')
   shader.fragmentShader='varying vec3 wood;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float fiber=wood.x*125.+wood.z*74.+sin(wood.y*5.+wood.x*13.)*2.;
    diffuseColor.rgb*=.86+.16*sin(fiber)+.11*cos(fiber*2.56);
    diffuseColor.rgb+=vec3(.46,.066,.003)*pow(max(0.,sin(fiber*.32+4.)),16.); `)
  }
 }
 grain(timber);grain(pieces.material)
 let ctx,crack,bodyFilter,last=-10,sound=false
 function unlock(){
  if(!window.AudioContext)return
  if(!ctx){
   ctx=new AudioContext()
   bodyFilter=ctx.createBiquadFilter()
   bodyFilter.type='lowpass';bodyFilter.frequency.value=360
   bodyFilter.connect(ctx.destination)
   crack=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.24),ctx.sampleRate)
   const arr=crack.getChannelData(0)
   for(let i=0;i<arr.length;i++){
    const t=i/ctx.sampleRate
    arr[i]=.53*Math.sin(6.283*(104*t-140*t*t))*Math.exp(-19*t)+(Math.random()-.5)*Math.exp(-55*t)
   }
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 }
 function strike(age,strength,sign,heavy=false){
  if(!sound||audio.paused||audio.muted||!ctx||ctx.state!=='running')return
  const src=ctx.createBufferSource(),gain=ctx.createGain()
  src.buffer=crack;src.playbackRate.value=heavy===2?.71:heavy?.57:1;
  const output=heavy===2?bodyFilter:ctx.destination
  src.connect(gain)
  gain.gain.value=Math.min(.94,strength*1.35)
  if(ctx.createStereoPanner){
   const pan=ctx.createStereoPanner();pan.pan.value=.45*sign;gain.connect(pan).connect(output)
  }else gain.connect(output)
  src.start()
 }
 const flecks=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:0xffffff}),144)
 const tint=new T.Color()
 for(let i=0;i<144;i++)flecks.setColorAt(i,tint.setHex(i<24?0xffb565:[0xb97544,0x57270f,0xf9af5f,0x371e16,0xffde96][i%5]))
 flecks.frustumCulled=false;root.add(flecks)
 const gaze=new V(),target=new V(),swivel=new T.Quaternion()
 const drawCrew=uniforms(root)
 const run=ridePhysics((age,power,sign)=>strike(age,power,sign),{bodyHit:(age,power,sign)=>strike(age,power,sign,2),thud:age=>strike(age,.92,-1,true)})
 function draw(active,age,soft){
  root.visible=active
  if(!active){if(last!==-10)run(-1);last=-10;return}
  sound=age>last&&age-last<.13;last=age
  const state=run(age)
  drawCrew(state.crew)
  mast.rotation.z=state.angle
  let n=0
  for(const p of state.planks){
   if(!p.live||p.body.position.y<-.8)continue
   o.position.copy(p.body.position);o.quaternion.copy(p.body.quaternion);o.scale.copy(p.size)
   if(!p.depth&&!p.deck)o.scale.multiplyScalar(S(age-p.lag,0,.045))
   pieces.setColorAt(n,palette[p.depth?4+p.id%2:p.deck?1+p.id%2:p.id%4]);o.updateMatrix();pieces.setMatrixAt(n++,o.matrix)
  }
  pieces.count=n;if(n)pieces.instanceColor.needsUpdate=true;pieces.instanceMatrix.needsUpdate=n>0
  const a=state.since
  const dust=age-state.thud
  flecks.visible=(a>=0&&a<.26)||(dust>=0&&dust<.66)
  if(flecks.visible){
   for(let i=0;i<24;i++){
    const theta=i*2.4,r=(.16+a*(4+8*Math.cos(i*3)**2)),w=.008*Math.max(0,1-a/.26)
    o.position.copy(state.contact);o.position.x+=Math.cos(theta)*r;o.position.y+=Math.sin(theta)*r-6*a*a;o.position.z+=.54+a*(i%6-3)
    o.scale.set(w*(4+i%9),w,w);o.rotation.set(i*3+a*14,a*21,theta);o.updateMatrix();flecks.setMatrixAt(i,o.matrix)
   }
   // Small fibers are visual only, sharing the existing impact draw call.
   let total=24
   if(dust>=0&&dust<.66)for(let i=0;i<120;i++){
    const u=dust-.05*(i%12)/11
    if(u<=0)continue
    const theta=i*2.39996,spread=5+Math.sin(i*4.1)**2*13
    const w=(.009+.028*Math.cos(i*1.7)**2)*(1-S(u,.25,.61))
    o.position.set(19.06-(i%12)*.41+Math.cos(theta)*spread*u,3.24+u*(9+22*Math.sin(6.9*i)**2-11*u),12.62+Math.sin(theta)*(.4+spread*u))
    o.rotation.set(theta+u*19,i+u*7,u*25+i*13);o.scale.set(w,w*(3+i%11),w*.55)
    o.updateMatrix();flecks.setMatrixAt(total++,o.matrix)
   }
   flecks.count=total;flecks.instanceMatrix.needsUpdate=true
  }
  if(age<0)return
  cam.position.add(state.offset)
  if(!soft){
   const elapsed=age-state.reboundTime
   if(state.reboundCount===1&&elapsed>0&&elapsed<.225){
    // Briefly track the actual chest position as it separates from the rider.
    cam.getWorldDirection(gaze)
    target.subVectors(state.focus.position,cam.position).normalize()
    const follow=S(elapsed,0,.085)*(1-S(elapsed,.09,.225))
    target.lerp(gaze,1-.66*follow).normalize()
    cam.quaternion.premultiply(swivel.setFromUnitVectors(gaze,target))
   }
   cam.rotateZ(state.roll)
   cam.rotateX(state.recoil*(.19*Math.cos(31*(age-state.reboundTime)))+state.kick*(.083*Math.sin(age*94)-.112))
   cam.fov=Math.min(109,cam.fov+state.kick*10+state.recoil*14)
   cam.updateProjectionMatrix()
  }
 }
 return {draw,unlock}
}
