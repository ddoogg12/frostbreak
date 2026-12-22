import * as T from 'three'
import C from './cannon.cjs'
const S=T.MathUtils.smoothstep,V=T.Vector3,dt=1/120
// Relative time from first deck impact. One path is shared by the camera and solver.
export function course(age,out){
 const t=age+3.46,k=S(t,3.24,3.96),rise=S(t,3.84,5.14)
 return out.set(12.93+5.21*k-6.4*rise,
 10.21-4.27*k-.94*(S(t,3.21,3.46)-S(t,3.49,3.75))+26.7*rise,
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
 const player=new C.Body({mass:74,shape:new C.Sphere(bodyR),fixedRotation:true,linearDamping:0,collisionFilterGroup:1,collisionFilterMask:6})
 world.addBody(player)
 const mast=new C.Body({type:C.Body.KINEMATIC,collisionFilterGroup:4,collisionFilterMask:3})
 mast.addShape(new C.Box(new C.Vec3(.26,height/2,.26)),new C.Vec3(0,height/2,0))
 mast.position.copy(pivot);world.addBody(mast)
 const planks=[]
 let seed=621
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<33;i++){
  const hero=i===0,lag=hero?.204:.015+rnd()*.36
  const w=hero?.209:.076+rnd()*.12,l=hero?1.32:.32+rnd()*1.05
  const size=new V(w,l,w*.7)
  const body=new C.Body({mass:hero?23:Math.min(11,340*w*w*l),shape:new C.Box(new C.Vec3(w/2,l/2,w*.35)),collisionFilterGroup:2,collisionFilterMask:5,linearDamping:.13,angularDamping:.18})
  const initial=hero?new V(18.08,5.26,18.68):new V(17.1+rnd()*3.5,3.24+rnd()*.72,10.6+rnd()*6.7)
  const launch=hero?new V(-1.63,2.94,-11.7):new V(-10+17*rnd(),6.6+15*rnd(),-7+17*rnd())
  const spin=hero?new V(3.2,2,6.3):new V(11*rnd(),7*rnd(),18*rnd())
  planks.push({body,size,initial,launch,spin,lag,id:i,spent:false,live:false})
 }
 const path=new V(),next=new V(),offset=new V(),velocity=new V(),pathV=new V(),safe=new V(),future=new V()
 const result={offset,velocity,contact:new V(),since:10,angle:0,roll:0,kick:0,minGap:100,rawGap:100,hits:0,peak:0,planks}
 let step=0,angle=0,omega=0,impulse=0,lean=0,last=-2,hitTime=-2,evade=0
 function reset(){
  for(const p of planks){
   if(p.live)world.removeBody(p.body)
   p.spent=p.live=false
  }
  step=0;angle=omega=impulse=lean=evade=0;hitTime=-2
  world.time=world.stepnumber=0;offset.setScalar(0);velocity.setScalar(0)
  result.minGap=result.rawGap=100;result.hits=result.peak=0
 }
 function advance(){
  const age=step*dt
  if(age>.021&&angle<1.69){
   if(!omega)omega=2.76
   omega+=(1.5*14/height*Math.sin(angle)-.21*omega)*dt
  }
  const end=Math.min(1.69,angle+omega*dt)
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
  for(const p of planks)if(!p.live&&age>=p.lag&&!options.empty){
   const b=p.body;p.live=true
   b.position.copy(p.initial);b.velocity.copy(p.launch);b.angularVelocity.copy(p.spin)
   b.quaternion.setFromEuler(0,.62*p.id,.1*p.id)
   b.force.setZero();b.torque.setZero();b.aabbNeedsUpdate=true
   world.addBody(b)
  }
  world.step(dt);angle=end;step++
  offset.copy(player.position).sub(next);velocity.copy(player.velocity).sub(pathV)
  for(const c of world.contacts){
   const other=c.bi===player?c.bj:c.bj===player?c.bi:null
   if(!other||other===mast||c.multiplier<=0)continue
   const plank=planks.find(p=>p.body===other)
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
  result.minGap=Math.min(result.minGap,clearance(point.copy(next).add(offset),angle))
  result.rawGap=Math.min(result.rawGap,clearance(next,angle))
  result.peak=Math.max(result.peak,-offset.z)
 }
 return age=>{
  if(age<last-1e-6)reset()
  last=age
  const target=Math.max(0,Math.round(age/dt))
  while(step<target)advance()
  const since=age-hitTime
  result.angle=angle;result.since=since
  result.kick=impulse*Math.exp(-8*since)
  result.roll=.23*evade+lean*result.kick*(.22*Math.sin(39*since)+.13)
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
 const pieces=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.76}),33)
 pieces.frustumCulled=false;root.add(pieces)
 const color=new T.Color()
 for(let i=0;i<33;i++)pieces.setColorAt(i,color.setHex([0xac5a27,0x683a1b,0x502e1e,0x363233][i%4]))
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
 let ctx,crack,last=-10,sound=false
 function unlock(){
  if(!window.AudioContext)return
  if(!ctx){
   ctx=new AudioContext()
   crack=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.24),ctx.sampleRate)
   const arr=crack.getChannelData(0)
   for(let i=0;i<arr.length;i++){
    const t=i/ctx.sampleRate
    arr[i]=.53*Math.sin(6.283*(104*t-140*t*t))*Math.exp(-19*t)+(Math.random()-.5)*Math.exp(-55*t)
   }
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 }
 function strike(age,strength,sign){
  if(!sound||audio.paused||audio.muted||!ctx||ctx.state!=='running')return
  const src=ctx.createBufferSource(),gain=ctx.createGain()
  src.buffer=crack;gain.gain.value=Math.min(.94,strength*1.35)
  if(ctx.createStereoPanner){
   const pan=ctx.createStereoPanner();pan.pan.value=.45*sign;src.connect(gain).connect(pan).connect(ctx.destination)
  }else src.connect(gain).connect(ctx.destination)
  src.start()
 }
 const flecks=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:0xffb565}),24)
 flecks.frustumCulled=false;root.add(flecks)
 const run=ridePhysics(strike)
 function draw(active,age,soft){
  root.visible=active
  if(!active){if(last!==-10)run(-1);last=-10;return}
  sound=age>last&&age-last<.13;last=age
  const state=run(age)
  mast.rotation.z=state.angle
  let n=0
  for(const p of state.planks){
   if(!p.live||p.body.position.y<-.8)continue
   o.position.copy(p.body.position);o.quaternion.copy(p.body.quaternion);o.scale.copy(p.size)
   o.scale.multiplyScalar(S(age-p.lag,0,.045));o.updateMatrix();pieces.setMatrixAt(n++,o.matrix)
  }
  pieces.count=n;pieces.instanceMatrix.needsUpdate=n>0
  const a=state.since
  flecks.visible=a>=0&&a<.26
  if(flecks.visible){
   for(let i=0;i<24;i++){
    const theta=i*2.4,r=(.16+a*(4+8*Math.cos(i*3)**2)),w=.008*(1-a/.26)
    o.position.copy(state.contact);o.position.x+=Math.cos(theta)*r;o.position.y+=Math.sin(theta)*r-6*a*a;o.position.z+=.54+a*(i%6-3)
    o.scale.set(w*(4+i%9),w,w);o.rotation.set(i*3+a*14,a*21,theta);o.updateMatrix();flecks.setMatrixAt(i,o.matrix)
   }
   flecks.instanceMatrix.needsUpdate=true
  }
  if(age<0)return
  cam.position.add(state.offset)
  if(!soft){
   cam.rotateZ(state.roll)
   cam.rotateX(state.kick*(.083*Math.sin(age*94)-.112))
   cam.fov=Math.min(109,cam.fov+state.kick*10)
   cam.updateProjectionMatrix()
  }
 }
 return {draw,unlock}
}
