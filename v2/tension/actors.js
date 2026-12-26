import {anatomy73} from './form73.js'
import {tactics64} from './tactics64.js'
import {duel63} from './duel63.js'
import {response62} from './response62.js'
import {attention61} from "./attention61.js"
import {fabric58} from "./fabric58.js"
import {folds57} from './folds57.js'
import {cloth56} from './cape56.js'
import {detail55} from './detail55.js'
import {impact54,contactTime} from './impact54.js'
import {counter53} from './counter53.js'
import {castLayer} from './cast52.js'
import {aerial50} from './aerial50.js'
import {foot47,fallTimes} from './switch46.js'
import {pose45} from './encore45.js'
import {punch44,dent44,shield44} from './contact44.js'
import {ragdoll} from './rag43.js'
import {reaction,point} from './reaction42.js'
import {flight as trackFlight} from './front.js'
import {elevation,exchange,rally} from './rise40.js'
import {guard} from './guard.js'
import breakout from './breakout.json' with {type:'json'}
import {tumble,joints} from './tumble.js'
import {rebirth} from './rebirth.js'
import {inferno} from './inferno.js'
import {magma} from './magma.js'
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {technique} from './skills.js'
export async function fightersScene(scene,camera){
const layer=new T.Group();layer.position.y=0;scene.add(layer)
const smooth=(a,b,t)=>T.MathUtils.smoothstep(t,a,b)
let t=0
async function unzipGLB(str){
 const raw=atob(str),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
const [coldBuffer,hotBuffer,film,steam,press,boil,cast,thaw,steamIce,crust,flashBoil]=await Promise.all([unzipGLB('BODYGLB'),unzipGLB('REDGLB'),unzipGLB('FACELIQUID'),unzipGLB('STEAMCACHE'),unzipGLB('CONTACTCACHE'),unzipGLB('BOILCACHE'),unzipGLB('CASTLIQUID'),unzipGLB('THAWCACHE'),unzipGLB('BOILOFFCACHE'),unzipGLB('CRUSTCACHE'),unzipGLB('FLASHBOILCACHE')])
const {scene:model,animations}=await new GLTFLoader().parseAsync(coldBuffer,'')

layer.add(model)
const mixer=new T.AnimationMixer(model)
for(const clip of animations)mixer.clipAction(clip).play()
mixer.setTime(0)
model.traverse(o=>{if(o.name.startsWith('FX_')||o.name.startsWith('FrostSkin'))o.visible=false})
function stance(b,k,foot,pole){
 const hip=b['UpperLeg'+k],knee=b['LowerLeg'+k],ankle=b['Foot'+k]
 const start=wp(hip),a=start.distanceTo(wp(knee)),l=wp(knee).distanceTo(wp(ankle))
 const dir=foot.sub(start),dist=T.MathUtils.clamp(dir.length(),.15,a+l-.002)
 dir.normalize()
 const u=(a*a-l*l+dist*dist)/(2*dist)
 const bend=pole.addScaledVector(dir,-pole.dot(dir)).normalize().multiplyScalar(Math.sqrt(Math.max(0,a*a-u*u))).addScaledVector(dir,u)
 const old=ankle.getWorldQuaternion(new Q())
 aim(hip,knee.position,bend);aim(knee,ankle.position,dir.multiplyScalar(dist).sub(bend))
 ankle.quaternion.copy(knee.getWorldQuaternion(new Q()).invert().multiply(old))
}
const V=T.Vector3,Q=T.Quaternion,X=new V(1,0,0),Y=new V(0,1,0),Z=new V(0,0,1)
const duelGroup=new T.Group();layer.add(duelGroup)
const {scene:red,animations:redClips}=await new GLTFLoader().parseAsync(hotBuffer,'')
duelGroup.add(red)
const redMixer=new T.AnimationMixer(red)
for(const clip of redClips)redMixer.clipAction(clip).setLoop(T.LoopOnce,1).play()
const volcano=inferno(layer,red,camera,film,boil,cast,thaw,steamIce,crust)
const erupt=magma(duelGroup,red)
const rest=[],fighters=[model].map((o,i)=>{
 const bones={}
 o.traverse(b=>{if(b.isBone){bones[b.name]=b;rest.push([b,b.position.clone(),b.quaternion.clone()])}})
 return {o,b:bones,d:1,key:'L'}
})
function resetPose(){for(const [b,p,q] of rest){b.position.copy(p);b.quaternion.copy(q)}}
const wp=b=>b.getWorldPosition(new V())
function aim(b,axis,goal){
 const parent=b.parent.getWorldQuaternion(new Q()),world=parent.clone().multiply(b.quaternion)
 const rotate=new Q().setFromUnitVectors(axis.clone().normalize().applyQuaternion(world),goal.clone().normalize())
 b.quaternion.copy(parent.invert().multiply(rotate).multiply(world))
}
function arm(b,k,goal,pole,forward){
 const up=b['UpperArm'+k],low=b['Forearm'+k],w=b['Hand'+k],start=wp(up)
 const a=start.distanceTo(wp(low)),l=wp(low).distanceTo(wp(w)),dir=goal.clone().sub(start)
 const dist=T.MathUtils.clamp(dir.length(),Math.abs(a-l)+.005,a+l-.001);dir.normalize()
 const u=(a*a-l*l+dist*dist)/(2*dist)
 const elbow=pole.addScaledVector(dir,-pole.dot(dir)).normalize().multiplyScalar(Math.sqrt(Math.max(0,a*a-u*u))).addScaledVector(dir,u)
 aim(up,low.position,elbow);aim(low,w.position,dir.multiplyScalar(dist).sub(elbow))
 const axis=b['Index1'+k]?.position.clone()||new V(0,-1,.08).applyQuaternion(w.getWorldQuaternion(new Q()).invert())
 aim(w,axis,forward)
 return wp(w)
}
const light=new T.PointLight(0xd9faff,0,4);scene.add(light)
const contact=new V(0,1.55,.28)
const flame=new T.Color(0xff4a0d)
const shells=fighters.map(({d})=>{
 const ice=d>0
 const mat=new T.MeshStandardMaterial({color:ice?0x76dcff:0x481114,flatShading:true,roughness:.37,emissive:ice?0x156d9c:0x680c04})
 mat.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 localP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalP=position;')
 s.fragmentShader='varying vec3 localP;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 u=localP*vec3(6.,9.,7.);
 float seam=abs(sin(u.y+1.3*sin(u.x+sin(u.z)))+.4*sin(2.*u.z+u.x));
 outgoingLight+=${ice?'vec3(.46,.93,1.)':'vec3(2.1,.30,.012)'}*(1.-smoothstep(.04,.31,seam));
 #include <opaque_fragment>`)
 }
 mat.customProgramCacheKey=()=>ice?"coldArm":"hotArm"
 const g=new T.IcosahedronGeometry(1,1),m=new T.InstancedMesh(g,mat,7)
 m.frustumCulled=false;duelGroup.add(m);return m
})
const dummy=new T.Object3D()
function clad(mesh,wrist,elbow,dir,scale){
 const center=wrist.clone().addScaledVector(dir,.093)
 function part(i,pos,axis,x,y,z){
  dummy.position.copy(pos);dummy.quaternion.setFromUnitVectors(X,axis);dummy.scale.set(x,y,z).multiplyScalar(scale);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)
 }
 const fore=wrist.clone().sub(elbow),len=fore.length()
 part(0,elbow.clone().lerp(wrist,.56),fore.normalize(),len*.6,.091,.095)
 part(1,center,dir,.137,.123,.119)
 for(let j=0;j<4;j++)part(j+2,center.clone().addScaledVector(dir,.083).add(new V(0,(j-1.5)*.052,.021)),dir,.064,.042,.081)
 part(6,center.clone().add(new V(0,-.042,.081)),dir,.088,.054,.058)
 mesh.instanceMatrix.needsUpdate=true
}
const iceFloor=new T.Mesh(new T.PlaneGeometry(10,9),new T.ShaderMaterial({
 transparent:true,depthWrite:false,uniforms:{span:{value:0},elevation:{value:0},wave:{value:0}},
 vertexShader:`varying vec2 point;void main(){point=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 point;uniform float span,elevation,wave;
 void main(){
 vec2 p=point;
 float r=length(p);
 float veil=1.-smoothstep(2.2,4.49,r);
 float shadow=exp(-dot(vec2(abs(p.x)-span,p.y)*vec2(1.9,3.),vec2(abs(p.x)-span,p.y)*vec2(1.9,3.)));
 vec2 q=p*vec2(1.15,1.42)+.05*sin(p.yx*8.);
 vec2 c=floor(q);float near=5.,next=5.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
 vec2 k=c+vec2(float(i),float(j));
 vec2 delta=k+.5+.43*sin(mat2(35.5,76.1,-49.2,8.53)*k)-q;
 float d=dot(delta,delta);next=min(next,max(d,near));near=min(d,near);
 }
 float edge=1.-smoothstep(.0,.05+fwidth(next-near),next-near);
 float glow=exp(-abs(wave-r)*3.)*smoothstep(0.,1.,wave);
 vec3 col=vec3(.19,.35,.46)+vec3(.24,.5,.58)*(edge*(.16+.53*glow)+.09*near+.49*glow);
 gl_FragColor=vec4(col*(1.-shadow*(.86-elevation)),veil*.93);
 }`}))
iceFloor.rotation.x=-Math.PI/2;iceFloor.position.y=-.075;iceFloor.renderOrder=-4;duelGroup.add(iceFloor)

function duel(t){
 resetPose()
 const S=(a,b)=>smooth(a,b,t)
 const wind=S(.1,1.23),drive=S(1.23,1.8),hit=S(1.79,1.85)-S(2.14,2.32)
 const recoil=1-(1-T.MathUtils.clamp((t-2.21)/.91,0,1))**3
 const settle=S(3.14,4.58),push=drive-S(2.22,2.73),load=wind-drive
 const x=.99+1.53*(1-S(.04,1.79))-.024*hit+2.58*recoil-.38*settle
 const lift=.31*Math.sin(Math.PI*S(2.23,3.53))
 iceFloor.material.uniforms.span.value=x
 iceFloor.material.uniforms.elevation.value=lift
 iceFloor.material.uniforms.wave.value=10*S(2.21,3.41)
 const shock=Math.exp(-Math.max(0,t-1.8)*8)*Number(t>=1.8)+Number(t>=2.22)*Math.exp(-Math.max(0,t-2.22)*6)
 for(const [i,{o,b,d,key:k}] of fighters.entries()){
 const back='R'
 o.position.set(x*d,lift+.15*(1-S(1.4,1.8))-.082*(S(3.22,3.54)-S(3.54,4.22))-.087*(1-settle)-.065*settle,0)
 o.rotation.y=-d*(1.14+.57*push-.49*load-.36*(recoil-settle))
 b.Hips.rotateX(.075+.10*load-.21*(recoil-settle))
 b.Chest.rotateX(.08+.13*push-.26*(recoil-settle)+shock*.034*Math.sin(t*55))
 b.Head.rotateY(d*(-.45+.66*push-.42*load));b.Head.rotateX(-.16+.12*load+.13*(recoil-settle))
 const air=Math.sin(Math.PI*S(2.22,3.54)),sprint=Math.sin(Math.PI*S(.01,1.8))
 const y=lift+.11*(1-S(1.4,1.8))
 stance(b,k,new V(d*(x-.28-.21*air),y+.018+.30*air+.13*sprint,.23),new V(-d,0,.24))
 stance(b,back,new V(d*(x+.3+.35*push),y+.025+.15*sprint,-.27),new V(-d,0,-.37))
 const target=new V(d*(.24-.015*hit),1.55,.28)
 const initial=new V(d*(x-.21+.49*load-.23*settle),1.54+.33*load+lift-.25*recoil+.18*settle,.48+.18*load)
 target.lerp(initial,1-push)
 const direction=new V(-d,.25*(1-push),0).normalize()
 const wrist=arm(b,k,target,new V(d*.19,-.81,.87),direction)
 arm(b,back,new V(d*(x-.2-.39*load),1.23+lift+.31*(recoil-settle),-.45),new V(d,-.6,-.35),new V(-d,.38,.1))
 for(const n of ['Index','Middle','Ring','Little'])for(let j=1;j<=3;j++)b[n+j+k]?.rotateX(1.03)
 clad(shells[i],wrist,wp(b['Forearm'+k]),direction,1)
 }
 light.position.copy(contact);light.intensity=shock*3.4+hit*.11
}
function clashFX(f,arc,ring,base,pts,ribbon,hash){
 
 const u=t-1.8
 if(u<0||u>1.51)return
 for(let n=0;n<2;n++){
  const dt=u-n*.42
  if(dt<0||dt>.81)continue
  const a=dt/.81,r=.09+(n?5.2:1.15)*(1-(1-a)**2)
  ring(contact,r,.93*(1-a),n+dt*1.8,false)
  if(n)ring(new V(0,.1,0),r*.86,.81*(1-a),dt,true)
 }
 for(let j=0;j<22;j++){
  const age=u-.017*(j%5)-(j>10?.39:0)
  if(age<0||age>.48)continue
  const v=age/.48,ang=j*2.4+.29,seed=Math.floor(age*14)+j*37
  const radius=(j>10?5.3:2.02)*Math.sqrt(v)
  for(let k=0;k<=15;k++){
   const a=k/15,rad=radius*(a*.86+.14+.39*v),b=ang+.27*(hash(seed+k)-.5)+.14*Math.sin(6*a+seed)
   pts[k].set(rad*Math.cos(b),rad*Math.sin(b),.13*Math.sin(j+k*.46)+rad*(hash(j+42)-.5)).add(contact)
  }
  ribbon(15,.118+.094*hash(seed),Math.min(1,(1-v)*1.7),1,seed)
 }
 for(let i=0;i<120;i++){
  const v=(u-.42*(i%2)-hash(i)*.08)/.94
  if(v<0||v>1)continue
  const a=i*2.4,l=(1.4+hash(i+12)*3.9)*(1-(1-v)**2)
  for(let j=0;j<3;j++){
   const d=l-j*(.022+.11*hash(i+9))*(1-v)
   pts[j].set(Math.cos(a)*d,Math.sin(a)*d-1.4*v*v,d*(hash(i+32)-.47)).add(contact)
  }
  ribbon(2,.009+.021*hash(i+2),1-v,0,i)
 }
}

const castBatch=(()=>{
 const geo=new T.BufferGeometry(),p=new Float32Array(4096*3),dir=new Float32Array(p.length),style=new Float32Array(4096*4),idx=[]
 for(let i=0;i<4094;i+=2)idx.push(i,i+1,i+2,i+2,i+1,i+3)
 geo.setIndex(idx)
 for(const [name,data,n] of [['position',p,3],['along',dir,3],['ink',style,4]])geo.setAttribute(name,new T.BufferAttribute(data,n).setUsage(T.DynamicDrawUsage))
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
 vertexShader:`attribute vec3 along;attribute vec4 ink;varying vec3 tone;
 void main(){vec4 v=modelViewMatrix*vec4(position,1.);
 vec2 tangent=(mat3(modelViewMatrix)*along).xy;
 v.xy+=normalize(vec2(-tangent.y,tangent.x)+vec2(.000001))*ink.x*(ink.w>.5?min(ink.y,.044*abs(v.z)):ink.y);
 gl_Position=projectionMatrix*v;tone=vec3(ink.x,ink.zw);}`,
 fragmentShader:`varying vec3 tone;
 void main(){float a=abs(tone.x);
 if(tone.z>.5){
 vec3 rgb=mix(vec3(.1,.014,.028),vec3(1.,.045,.095),smoothstep(.105,.22,a));
 float alpha=(1.-smoothstep(.33,1.,a))*(1.-.52*smoothstep(.34,.54,a));
 gl_FragColor=vec4(rgb,alpha*tone.y);
 }else gl_FragColor=vec4(mix(vec3(1.),vec3(.45,.89,1.),smoothstep(.04,.72,a)),tone.y*(1.-smoothstep(.06,1.,a)));}`})
 const mesh=new T.Mesh(geo,mat);mesh.visible=false;mesh.frustumCulled=false;mesh.renderOrder=5;layer.add(mesh)
 const bones=['HandR','HandL','UpperArmR','UpperArmL','Index3R'].map(n=>model.getObjectByName(n))
 const centers=bones.map(()=>new T.Vector3()),pts=Array.from({length:97},()=>new T.Vector3()),vec=new T.Vector3(),base=new T.Vector3(),branch=new T.Vector3()
 let count=0
 const hash=n=>{let x=Math.sin(n*357.81)*2354.39;return x-Math.floor(x)}
 function ribbon(n,width,alpha,red,seed){
  for(let j=0;j<=n;j++){
   let u=j/n
   vec.subVectors(pts[Math.min(n,j+1)],pts[Math.max(0,j-1)])
   const w=width*(red?(n===5?1.23:1.85)*(1-u)*(.58+.86*hash(seed+j)):1+.44*Math.sin(33*u+seed)+.42*Math.cos(61*u-seed)+.4*hash(j))
   for(let s=-1;s<=1;s+=2){
    pts[j].toArray(p,count*3);vec.toArray(dir,count*3)
    style[count*4]=s;style[count*4+1]=j===0||j===n?0:w
    style[count*4+2]=alpha;style[count*4+3]=red;count++
   }
  }
 }
 function arc(start,side,seed,len,width,alpha,lift){
  for(let j=0;j<=13;j++){
   const u=j/13,bend=Math.sin(u*5.8+seed)*.16+.19*(hash(j+seed)-.5)
   pts[j].copy(start)
   if(j){pts[j].x+=side*len*(u*.72+bend*.49+.125*Math.sin(6*u+seed));pts[j].y+=len*(lift*u+bend);pts[j].z+=len*(.19*Math.sin(5*u)+.09*hash(j*7+seed))}
  }
  branch.copy(pts[6]);ribbon(13,width,alpha,1,seed)
  for(let j=0;j<=5;j++)pts[j].set(side*len*.058*j,len*(.074*j+(j?.13*hash(seed-j):0)),.015*j).add(branch)
  ribbon(5,width*.45,alpha*.86,1,seed)
 }
 function ring(center,r,alpha,seed,ground){
  for(let j=0;j<=96;j++){
   let a=2*Math.PI*j/96+seed,b=r*(1+.016*Math.cos(a*13+seed)+.009*Math.sin(a*31))
   pts[j].set(b*Math.cos(a),ground?.02:b*Math.sin(a),ground?b*Math.sin(a):.03*Math.sin(4*a)).add(center)
  }
  ribbon(96,.012+r*.084,alpha,0,seed)
 }

 const chain=['ArmR','ElbowR','WristR'].map(n=>red.getObjectByName(n))
 const bird=model.getObjectByName('FX_Pheasant')
 const spears=Array.from({length:6},(_,i)=>model.getObjectByName('FX_Partisan'+i))
 const frost=Array.from({length:9},(_,i)=>model.getObjectByName('FX_IceAge'+i))
 const transform=new T.Matrix4(),bolt=new T.Matrix4()
 function trace(world,kind,sec,id,radius,strength){
  const step=sec*6+id*.415,seed=Math.floor(step)+id*193,fade=Math.sin(Math.PI*(step%1))*strength
  if(fade<.04||count>4000)return
  const theta=hash(seed)*6.283,side=id%2?1:-1
  const unit=world.getMaxScaleOnAxis()
  for(let j=0;j<=16;j++){
   const u=j/16,a=theta+u*2.83+.34*(hash(j+seed)-.5)
   const r=radius*(1+.39*(hash(seed-j)-.5)),b=r*Math.cos(a),c=r*Math.sin(a)
   if(kind===0)pts[j].set(.84-2*u,b,c)
   if(kind===1)pts[j].set(side*(.51+3.44*u),.6*b,.42-u*1.18+c)
   if(kind===2)pts[j].set(b,c,1.1-2.14*u)
   if(kind===3)pts[j].set(b,.16+.27*hash(j+seed),c)
   pts[j].applyMatrix4(world)
  }
  ribbon(16,unit*(kind===1?.102:kind===2?.036:kind===3?.081:.074),fade,1,seed)
 }
 function charge(time,skill){
  const sec=time%5
  if(skill===4){
   if(last===4)return
   const {fist,h,rain}=volcano.fx
   for(const obj of [fist,h])if(obj.visible){
    obj.updateWorldMatrix(true,false)
    for(let j=0;j<4;j++)trace(obj.matrixWorld,0,sec,j,obj===h?.74:.57,obj===h?.57:.78)
   }
   if(rain.visible){
    rain.updateWorldMatrix(true,false)
    for(let i=0;i<rain.count;i++){
     rain.getMatrixAt(i,bolt);transform.multiplyMatrices(rain.matrixWorld,bolt)
     for(let j=0;j<3;j++)trace(transform,0,sec,i*3+j,.67,.91)
    }
   }
  }else if(skill===0&&bird.visible){
   bird.updateWorldMatrix(true,false)
   for(let j=0;j<6;j++)trace(bird.matrixWorld,1,sec,j,.62,.73)
  }else if(skill===1){
   spears.forEach((o,i)=>{if(o.visible){o.updateWorldMatrix(true,false);trace(o.matrixWorld,2,sec,i,.235,.85)}})
  }else if(skill===2){
   frost.forEach((o,i)=>{if(o.visible&&i%2===0){o.updateWorldMatrix(true,false);trace(o.matrixWorld,3,sec,i,1.31+.53*i,.73)}})
  }else if(skill===3&&time>1.05&&time<2.76){
   chain[2].getWorldPosition(base)
   for(let j=0;j<2;j++){
    if(j)bones[1].getWorldPosition(base)
    transform.makeScale(.205,.205,.205).setPosition(base)
    for(let k=0;k<4;k++)trace(transform,0,sec,k+4*j,.91,.96)
   }
  }
 }
 return (time,skill=3)=>{
 const submit=()=>{
  if(!count)return
  geo.setDrawRange(0,3*(count-2))
  for(const a of Object.values(geo.attributes)){a.clearUpdateRanges();a.addUpdateRange(0,count*a.itemSize);a.needsUpdate=true}
  mesh.visible=true
 }
 count=0;mesh.visible=false
 charge(time,skill)
 if(skill===4){
  const id=Math.min(2,Math.floor(time/5)),t=time-id*5,peak=[2.04,1.79,1.31][id],dt=t-peak
  if(t<.22||dt>(id===2?1.33:.47))return submit()
  chain.forEach((b,i)=>b.getWorldPosition(centers[i]))
  const charge=T.MathUtils.smoothstep(t,.22,peak),pulse=1-T.MathUtils.smoothstep(dt,.05,id===2?1.33:.47)
  for(let i=0;i<10;i++){
   const tick=t*5.7+i*.663,alpha=Math.sin(Math.PI*(tick%1))*pulse,seed=31*i+Math.floor(tick)
   const u=Math.min(1,charge*1.42+hash(seed)*.62)
   base.copy(centers[0]).lerp(centers[1],Math.min(1,u*2)).lerp(centers[2],Math.max(0,u*2-1))
   const r=id===0?.19+.77*charge:.16+.19*charge,angle=i*2.4+.51*seed
   base.x+=r*.37;base.y+=Math.sin(angle)*r;base.z+=Math.cos(angle)*r
   arc(base,i%2?-1:1,seed,(.36+.71*charge)*(.46+hash(i)),.044+.063*charge,alpha,i%3===0?-.8:.65)
  }
  if(id===0&&dt>-.04&&dt<.41)for(let i=0;i<10;i++){
   base.set(2.45,2.82,.32)
   arc(base,i%2?-1:1,80+i+Math.floor(dt*8),2.1+dt*4,.19,pulse,Math.sin(7*i))
  }
 }else if(skill===3){
  if(time<1.8||time>3.4)return submit()
  clashFX(0,arc,ring,base,pts,ribbon,hash)
 }else{
  const f=(time%5)*30+1
  if(f<40||f>93)return submit()
  bones.forEach((b,i)=>b.getWorldPosition(centers[i]))
  if(skill===0){
   const phase=(f-60)/24
   if(phase>0&&phase<1){
    for(let j=0;j<100;j++){
     const u=(phase-.44*hash(j+390))/.59
     if(u<=0||u>=1)continue
     const a=6.283*hash(j+31)+u*.37,d=(.09+u*(.31+.7*hash(j+40)))
     base.copy(centers[4]);base.z+=.06+u*(.14+.84*hash(j+20))
     const dx=Math.cos(a),dy=Math.sin(a)
     for(let k=0;k<=2;k++){
      const radius=d+k*(.005+.018*hash(j+2))
      pts[k].set(dx*radius,dy*radius,.007*k).add(base)
     }
     ribbon(2,.004+.013*hash(j+55),Math.sin(Math.PI*u)*.96,0,j)
    }
   }
   for(let k=0;k<2;k++){
    const u=(f-60-k*10)/11
    if(u<=0||u>=1)continue
    base.copy(centers[4]);base.z+=.05+u*(.34+k*.48)
    ring(base,.065+(1-(1-u)**2)*(.48+k*.34),Math.sin(Math.PI*u)*.68,u*1.2+k,false)
   }
  }else if(skill===2){
   const u=(f-62)/21
   if(u>0&&u<1)ring(base.set(0,.08,.32),.14+u*4.35,.84*Math.sin(Math.PI*u),u,true)
   for(let i=0;i<7;i++){
    const age=f-[43,48,52,56,60,63,68][i]
    if(age<=0||age>=9)continue
    const side=i%2?1:-1,seed=i*31+Math.floor(age/3)
    const amp=Math.sin(Math.PI*age/9)**.55
    base.copy(centers[i%2]).lerp(centers[2+i%2],Math.max(0,.9-age*.12))
    base.z+=.065
    arc(base,side,seed,(.56+.38*amp)*(i>3?1.33:.93),.062+.046*amp,amp,i%3===1?-.42:.63)
   }
  }else{
   for(let i=0;i<2;i++){
    const u=(f-52-3*i)/12
    if(u>0&&u<1)ring(centers[i],.04+.42*u,.59*Math.sin(Math.PI*u),u+i,false)
   }
  }
 }
 submit()
 }
})()
const frost52=castLayer(model,false,stance),fire52=castLayer(red,true,stance)
const preview=await technique(scene,camera,model,mixer,frost52)
preview(-1)
const tracking=new T.PerspectiveCamera()
const sky=skyBattle(scene,camera,model,volcano.fx,steam,press)
const coldPalm=model.getObjectByName('HandR'),hotPalm=red.getObjectByName('WristR')
const coldOrigin=new V(),hotOrigin=new V()
const spires=[];model.traverse(o=>{if(o.name.startsWith("FX_IceAge"))spires.push(o)})
const dodgeJoints=['ThighR','ShinR','ThighL','ShinL','Torso','Skull'].map(n=>[red.getObjectByName(n),new Q()])
let dodging=false
const keys=breakout.names.map(n=>[red.getObjectByName(n),new Q()])
const qa=new Q(),qb=new Q()
let thawing=false
function struggle(a){
 if(a<0||a>=5.8)return
 const f=a*60,i=Math.floor(f)
 keys.forEach(([bone,rest],k)=>{
  rest.copy(bone.quaternion)
  bone.quaternion.multiply(qa.fromArray(breakout.frames[i],k*4).slerp(qb.fromArray(breakout.frames[i+1],k*4),f-i).normalize())
 })
 thawing=true
}
const phase=reactions(layer,red,flashBoil)
const compress=dent44(red),wall=shield44(scene)
let sim
const rebuild=rebirth(layer,model)
const resetAfterHit=joints.map(name=>{
 const bone=fighters[0].b[name]
 return [bone,bone.quaternion.clone()]
})
const hitHot=ragdoll(red,'red'),hitCold=ragdoll(model,'cold')
const air50=aerial50(model,red)
const reactHot=reaction(red,'red'),reactCold=reaction(model,'cold')
const skull=red.getObjectByName('Skull'),lead=fighters[0].b.HandL
const fireArm={UpperArmR:red.getObjectByName('ArmR'),ForearmR:red.getObjectByName('ElbowR'),HandR:hotPalm}
const armReset=Object.values(fireArm).map(b=>[b,new Q()])
function pullFist51(t){
 const weight=smooth(.43,1.19,t)-smooth(1.31,1.715,t)
 if(!weight)return
 const start=wp(fireArm.UpperArmR),orientation=hotPalm.getWorldQuaternion(new Q())
 const dest=start.add(new V(-.16,-.235,.36))
 for(const [b,q] of armReset)q.copy(b.quaternion)
 arm(fireArm,'R',dest,new V(-1,-.61,.09),X)
 for(const [b,q] of armReset)b.quaternion.slerp(q,1-weight)
 hotPalm.quaternion.copy(hotPalm.parent.getWorldQuaternion(new Q()).invert().multiply(orientation))
}
let reaching=false
let struck=false
const details=detail55(model,red)
const focusOpponent=attention61(model,red,details)
scene.userData.cloth56=await cloth56(model,red)
scene.userData.folds57=await folds57(model,red)
const response=response62(model,red,arm,fireArm)
const decision=duel63(model,red,fighters[0].b,arm)
const choices=tactics64(model,red,fighters[0].b,fireArm,arm)
scene.userData.begin64=choices.begin
scene.userData.fight64=response.state.fight=choices.state
response.state.ai=decision.state
scene.userData.duel63=decision.state
const illuminate=fabric58(model,red)
const forms=[anatomy73(model,false,details.cold),anatomy73(red,true,details.hot)]
scene.userData.rigs65={forms,model,red,fx:volcano.fx,details,arm,clad,shell:shells[0],illuminate}
const linked=counter53(model,red),transfer=impact54(model,red)
let last=false
return (seconds,solo,soft,battle=false,at=0,seeking=false)=>{
 illuminate(-1)
 details.apply(solo===4?contactTime(at):battle?at:seconds,solo===4||battle)
 for(const form of forms)form.story(seconds)
 choices.reset();decision.reset();response.reset();transfer.reset();linked.reset()
 wall(battle&&solo===2?at:-1);compress(-1)
 red.scale.setScalar(1)
 hitHot(-1);hitCold(-1)
 if(reaching){for(const [b,q] of armReset)b.quaternion.copy(q);reaching=false}
 reactHot(-1);reactCold(-1);air50()
 shells[0].rotation.z=0;shells[0].position.set(0,0,0);iceFloor.position.set(0,-.075,0);iceFloor.scale.setScalar(1)
 if(dodging){for(const [bone,q] of dodgeJoints)bone.quaternion.copy(q);dodging=false}
 if(thawing){for(const [bone,rest] of keys)bone.quaternion.copy(rest);thawing=false}
 const counter=solo===2&&battle&&at>=24.54
 if(!battle||solo!==2)rebuild(-1)
 if(solo===2){red.position.x=0;red.rotation.z=0}
 scene.userData.breakoutRide=phase(counter?waveHit+at-24.54:solo===true&&battle?at:solo===2&&battle?16+seconds:-1,solo===true&&battle,soft)
 if(struck){
  for(const [bone,q] of resetAfterHit)bone.quaternion.copy(q)
  struck=false
 }
 frost52.reset();fire52.reset()
 if(solo!==last){
  light.color.setHex(0xd9faff);light.distance=4
  red.position.set(0,0,0);red.rotation.z=0;resetPose();model.position.set(0,0,0);model.rotation.set(0,0,0)
  mixer.stopAllAction();for(const clip of animations)mixer.clipAction(clip).reset().play()
  mixer.setTime(0);preview(-1);last=solo
 }
 if(solo===4){
  if(at>46){linked.prepare();transfer.prepare()}
  at=contactTime(at)
  const second=at>=35.5
  const local=at-(second?35.5:24)
  {
   layer.visible=duelGroup.visible=model.visible=true
   shells[0].visible=iceFloor.visible=false;light.intensity=0
   volcano(-1)
   const z=second?58:0
   model.position.set(second?3.2:1.8,0,z);model.rotation.set(0,-1.16,0);red.rotation.z=0
   red.position.set(second?-2.1:0,0,z)
   const cold=(second?0:5)+Math.min(4.89,Math.max(0,local-(second?.65:1.09)))
   const hot=(second?5:10)+Math.min(4.89,Math.max(second?1/30:0,local-(second?2:2.46)))
   const final=second&&at>=51.05
   if(at>=59){
    const u=at-59,p=pose45(u)
    model.rotation.z=0
    duel(p.ice)
    model.position.set(p.cx,p.cy-.065, p.cz)
    model.rotation.z=p.dodge
    const b=fighters[0].b
    redMixer.setTime(5+p.fire)
    red.rotation.z=p.lean
    red.position.set(p.rx,p.ry,p.rz)
    if(u>7.1&&u<9.78)fire52.pose('meteor',1.31*(u-7.1)/.84,.62)
    if(u>7.1&&u<12.18){
     const fly=smooth(7.1,7.66,u)-smooth(11.65,12.18,u)
     for(const [bone,q] of dodgeJoints)q.copy(bone.quaternion)
     dodging=true
     const [thigh,knee,other,shin,chest,head]=dodgeJoints
     thigh[0].rotateY(-fly*(.5+.38*p.firePulse));knee[0].rotateY(.95*fly)
     other[0].rotateY(.17*fly);shin[0].rotateY(.39*fly)
     chest[0].rotateX(.33*p.firePulse-.21*p.wind+.25*p.plunge)
     head[0].rotateX(-.21*fly)
    }
    if(u>8.14&&u<11.95){
     const mix=smooth(8.14,8.63,u)-smooth(11.39,11.95,u)
     const spring=Math.sin(Math.PI*p.jump)**2
     const tuck=Math.cos(Math.PI*p.jump)
     const step=Math.min(2,Math.round(p.jump)),dt=u-fallTimes[step]
     const press=foot47(new V(),step,1,Math.min(dt,.14)).y-.065
     const sink=.19*mix*(1-spring)-press
     model.position.y-=sink
     const swing=Math.sin(Math.PI*(p.jump-.18)),reach=p.frost,load=-press/.085
     const run=mix*(1-smooth(10.48,11.27,u))
     model.rotation.y+=run*(-.12+.31*swing)
     b.Hips.rotateY(-.21*swing*run)
     b.Chest.rotateX((.22+.23*load-.16*spring)*run)
     b.Chest.rotateY(.48*swing*run)
     b.Head.rotateX(-(.41+.16*load)*run)
     b.Head.rotateY((.4-.34*swing)*run)
     for(const side of [-1,1]){
      const k=side===1?'L':'R',wind=side*swing,cast=side===1?reach:0
      const shoulder=wp(b['UpperArm'+k])
      const rel=new V(-.16-.39*wind-.27*cast,-.32+.22*spring-.14*load+.32*cast+.11*wind,(.22+.16*cast)*side)
      arm(b,k,wp(b['Hand'+k]).lerp(shoulder.add(rel),run),new V(.32,-.84,side*.52),new V(-1,.56*cast-.2,0))
     }
     for(const side of [-1,1]){
      const k=side===1?'L':'R'
      const goal=new V(p.cx+.21*side*tuck+.24*side*spring*swing,p.cy+.079+press+.24*spring*(1-side*swing),p.cz+side*.14)
      stance(b,k,wp(b['Foot'+k]).lerp(goal,mix),new V(-1,.1,.31*side))
     }
    }
    const age=u-6.23
    const w=wp(lead)
    const strike=p.hook*(1-smooth(6.28,6.57,u))+p.lock*p.lock*(1-p.end)
    if(strike>0){
     const goal=new V(.73+p.thrust,1.54+p.height,58.28)
     if(p.hook)goal.copy(wp(skull)).add(new V(.34,-.15,.01))
     model.position.addScaledVector(goal.sub(w),strike)
    }
    for(const [bone,q] of armReset)q.copy(bone.quaternion)
    reaching=true
    const start=wp(fireArm.UpperArmR),hand=wp(hotPalm)
    const target=start.add(new V(.39+.38*(p.block+p.rush+p.lock+p.firePulse),.09+p.tilt-.43*p.rush-.17*p.air+.61*p.wind-.86*p.firePulse-.49*p.plunge,.21))
    const orientation=hotPalm.getWorldQuaternion(new Q())
    const bend=p.enter
    arm(fireArm,'R',hand.lerp(target,bend),new V(-.1,-1,.43),X)
    for(const [bone,q] of armReset)bone.quaternion.slerp(q,1-bend)
    hotPalm.quaternion.copy(hotPalm.parent.getWorldQuaternion(new Q()).invert().multiply(orientation))
    const exert=p.lock*p.lock*(1-p.end)
    if(exert)red.position.addScaledVector(new V(.14+p.thrust,1.54+p.height,58.28).sub(wp(hotPalm)),exert)
    hitHot(-1,-1,u);hitCold(-1,-1,u)
    linked.apply(at)
    const phase62=response.clock(at,seeking)
    transfer.apply(phase62,response.weight(at));response.apply(at,phase62)
    decision.apply(at,response.state,seeking)
    choices.step(at,decision.state,seeking)
    if(age>=0&&age<.18)compress(54.22+age,true)
    shells[0].visible=true
    const axis=new V(-1,1.16*p.hook+.56*p.frost,0).normalize()
    axis.lerp(decision.state.axis,decision.state.strike).normalize()
    clad(shells[0],wp(lead),wp(b.ForearmL),axis,1+.84*decision.state.strike-.22*p.pursuit+.58*p.hook+.36*p.lock-.35*(smooth(-.17,-.02,age)-smooth(.09,.24,age)))
    erupt(p.fire,true)
    light.intensity=0
   }else if(final){
    const t=exchange(at),alt=elevation(at)
    const lift=smooth(51.05,51.66,at)
    model.rotation.z=0
    duel(t)
    const {i}=rally(at),rt=exchange(at,true)
    const dx=.5+1.14*(1-lift)
    model.position.add(new V(dx,alt,58))
    shells[0].position.set(dx,alt,58);shells[0].visible=true
    redMixer.setTime(5+rt)
    red.position.set(1-model.position.x,alt,58)
    const aim=smooth(1.16,1.8,rt)-smooth(2.22,2.73,rt)
    red.position.addScaledVector(new V(.29,alt+1.54,58.28).sub(wp(hotPalm)),aim)
    if(at>52.22&&at<57.97){
     air50(at,alt)
     reactHot(at-54.22);reactCold(at-55.38)

    }
    linked.apply(at)
    const phase62=response.clock(at,seeking)
    transfer.apply(phase62,response.weight(at));response.apply(at,phase62)
    choices.step(at,decision.state,seeking)
    compress(at)
    {
     shells[0].position.set(0,0,0)
     const kick=smooth(53.91,54.14,at)-smooth(54.32,54.61,at)
     const wrist=wp(lead),fore=wp(fighters[0].b.ForearmL)
     const axis=wrist.clone().sub(fore).normalize().lerp(new V(-1,0,0),smooth(56.71,57,at)).normalize()
     clad(shells[0],wrist,fore,axis,1-.62*kick)
    }
    light.position.copy(point(i,alt))
    erupt(rt,true)
   }else if(second){
    const push=smooth(49.86,50.68,at),recover=smooth(51.2,54.9,at)
    const lean=push-recover
    model.position.x+=1.19*push-.73*recover
    red.position.x-=1.17*push-.7*recover
    model.rotation.z=-.24*lean;red.rotation.z=.21*lean
    mixer.setTime(cold*(1-recover)+.34*recover)
    redMixer.setTime(hot*(1-recover)+5.28*recover)
    frost52.pose('bird',at-36.15)
    const eruptTime=at<39.63?(at-37.81)*.69:1.2558+.5142*(at-39.63)/3.53
    if(at>39.63&&at<50.94){
     const {load,drive:push,x,y,z}=punch44(at)
     redMixer.setTime(hot+(6.18+.64*push-hot)*load)
     fire52.pose('eruption',eruptTime)
     red.scale.setScalar(1+3.62*load)
     red.rotation.z+=load*(.23-.38*push)
     for(const [b,q] of armReset)q.copy(b.quaternion)
     reaching=true
     const start=wp(fireArm.UpperArmR),hand=wp(hotPalm)
     const dest=start.add(new V(.35+.43*push,.26-.3*push,.4-.34*push).multiplyScalar(red.scale.x))
     arm(fireArm,'R',hand.lerp(dest,load),new V(-.12,-.95,.4),X)
     red.position.addScaledVector(new V(x,y,z).sub(wp(hotPalm)),load)
    }else if(at<=39.63)fire52.pose('eruption',eruptTime)
   }else{
    const block=guard(at)
    red.position.set(block.x,block.y,block.z)
    red.rotation.z=-.29*block.slip
    redMixer.setTime(block.clip)
    // Carry the last parry into the overhead cast, even when seeking across the clip cut.
    if(at>26.31&&at<29.04){
     const first=at<27.52
     const fade=first?smooth(27.24,27.51,at):smooth(28.77,29.04,at)
     fire52.pose('eruption',(at-(first?26.31:27.74))*2.6,.58*(1-fade))
    }
    if(at>=28.87&&at<31.2){
     const tau=at-29.04
     fire52.sample(10+Math.max(0,tau*1.53),smooth(28.87,29.04,at)-smooth(30.48,31.2,at))
    }

    if(block.slip>0){
     const s=block.slip
     dodging=true
     for(const [bone,q] of dodgeJoints)q.copy(bone.quaternion)
     const [thigh,knee,other,shin,chest,head]=dodgeJoints
     thigh[0].rotateY(-.78*s);knee[0].rotateY(1.13*s)
     other[0].rotateY(.27*s);shin[0].rotateY(.39*s)
     chest[0].rotateX(.37*s);head[0].rotateX(-.24*s)
    }
    mixer.setTime(at<29.5?cold:9.41-2.48*smooth(29.6,30.33,at)+1.83*smooth(33.22,34.2,at))
    if(at<29.5)frost52.pose('spear',cold-5)
    else frost52.sample(9.56+(at-29.5)*1.88,.74*(smooth(29.5,29.85,at)-smooth(31.02,31.7,at)))
    const cast=smooth(29.77,30.53,at)-smooth(33.19,34.13,at)
    if(cast>0){
     for(const [bone,q] of resetAfterHit)q.copy(bone.quaternion)
     struck=true
     const bones=fighters[0].b
     bones.Chest.rotateX(-.13*cast);bones.Head.rotateX(-.31*cast)
     for(const side of [-1,1]){
      const key=side<0?'R':'L'
      const hand=wp(bones['Hand'+key]).lerp(new V(1.26,2.05+.07*Math.sin(8*at),side*.29),cast)
      arm(bones,key,hand,new V(.2,-1,.6*side),new V(-.62,1,0))
     }
    }
   }
   if(at>=33.64&&at<36.64){
    // Match both poses through the flight cut, then hand off to their next wind-ups.
    const link=smooth(34.18,35.46,at)-smooth(35.58,36.55,at)
    frost52.sample(.24*smooth(35.33,36.55,at),link)
    fire52.sample(.19*smooth(35.33,36.55,at),link)
    trackFlight(at,tracking,soft)
    const rush=smooth(33.64,36.64,at),arc=Math.sin(Math.PI*rush)
    const chase=(tracking.position.z+6.1)*(1-rush**5)+58*rush**5
    model.position.set(1.8+1.4*rush,3.6*arc,chase)
    red.position.set(-2.1*rush,2.3*arc,chase)
    red.rotation.z=-.39*arc;model.rotation.z=.35*arc
   }
   if(second&&(!final||at>58.53)&&!(at>65.23&&at<72.8)){
    iceFloor.visible=true;iceFloor.position.set(.5,-.02,58);iceFloor.scale.setScalar(1.52)
    const u=iceFloor.material.uniforms
    u.span.value=(model.position.x-.5)/1.52;u.elevation.value=Math.min(.86,Math.abs(model.position.y))
    u.wave.value=final?5*smooth(58.74,59.32,at):6*smooth(49.83,50.89,at)
   }
   ;(at>=52.22?lead:coldPalm).getWorldPosition(coldOrigin);hotPalm.getWorldPosition(hotOrigin)
   focusOpponent(at)
   illuminate(at,coldOrigin,hotOrigin,soft)
   if(second){if(!final)erupt(hot%5,true);castBatch(0)}
   else{erupt(at<29?guard(at).clip-5:guard(at).clip-15,true);castBatch(0)}
  }
  sky(at,soft,coldOrigin,hotOrigin,response.state);return
 }
 sky(-1,soft)
 iceFloor.position.y=-.075
 const active=solo===2
 duelGroup.visible=solo!==true
 model.visible=!active;iceFloor.visible=!active;shells[0].visible=!active
 if(active){
  layer.visible=true;light.intensity=0;castBatch(0)
  light.color.setHex(battle?0xff8932:0xd9faff);light.distance=battle?13:4
  if(battle){light.position.set(.91,2.3,1.7);light.intensity=115*Math.exp(-Math.abs(seconds-2.04)*8)}
  if(battle){
   const age=seconds+16-punchHit
   const rise=smooth(22.02,23.36,at),cast=smooth(23.46,24.14,at)-smooth(24.89,25.83,at)
   const brace=smooth(1.08,1.52,seconds)
   model.visible=true
   model.position.set(1.22+.16*rise,0,.42+.16*rise)
   model.rotation.set(0,-1.31-.14*rise,0,'XYZ')
   preview(14.96)
   if(at>22.4)frost52.pose("spear",(at-22.4)*1.03,.73)
   const b=fighters[0].b
   for(const [bone,q] of resetAfterHit)q.copy(bone.quaternion)
   struck=true
   b.Chest.rotateX(.17*brace+.21*cast);b.Chest.rotateY(-.35*cast)
   b.Head.rotateX(-.13*brace-.11*cast)
   for(const side of [-1,1]){
    const key=side<0?'R':'L'
    const hand=new V(1.22-.4*brace+.16*rise,1.24+.37*brace,.42+side*.24+.16*rise)
    hand.x+=cast*(side<0?-.35:.36);hand.y-=cast*(side<0?.11:.45)
    if(brace>.001)arm(b,key,hand.lerp(wp(b['Hand'+key]),1-brace),new V(.1,-.8,side*.55),new V(-1,.46-.49*cast,0))
   }
   if(age>=0&&rise<1){
    sim??=tumble(b)
    sim.pose(model,age,1-rise)
   }
   rebuild(at,coldPalm.getWorldPosition(coldOrigin))
   const hit=smooth(24.54,24.81,at)-smooth(25.4,26.57,at)
   red.position.x=-.73*hit;red.rotation.z=.28*hit
   light.position.set(.97,1.54,.64);light.intensity+=22*Math.exp(-Math.abs(age)*60)
   if(at>21.2){
    light.color.setHex(0x6fdcff);light.position.set(1.45-2.36*smooth(24,24.54,at),1.54,1.44)
    light.intensity=3*cast+7*Math.exp(-Math.abs(at-24.54)*6)
   }
  }
  redMixer.setTime(Math.max(5+1/30,Math.min(19.999,5+seconds)))
  fire52.clip(seconds)
  if(seconds<2)pullFist51(seconds)
  erupt(1.64,true);volcano(seconds,soft,battle);castBatch(seconds,4);return
 }
 volcano(-1)
 if(solo&&battle){
  layer.visible=duelGroup.visible=true;light.intensity=0
  shells[0].visible=false;iceFloor.visible=false
  const a=at-waveHit,stiff=smooth(0,.32,a)-smooth(4.35,5.72,a)
  redMixer.setTime(5.16+.1*Math.sin(seconds*1.25)*(1-stiff))
  struggle(a)
  red.rotation.z=.069*(smooth(0,.19,a)-smooth(3.84,4.2,a))
  red.position.x=-.06*(smooth(0,.28,a)-smooth(4.09,4.51,a))
  erupt(.39+1.25*(smooth(2.47,4.12,a)-smooth(4.68,5.7,a)))
  light.position.set(-.77,1.11,.75)
  light.color.setHex(a<2.46?0x82ebff:0xff4a09)
  light.intensity=6*Math.exp(-Math.abs(a-.23)*6)+4*Math.exp(-Math.abs(a-4.15)*5)
  volcano.grow(at)
  model.position.set(1.8-.58*smooth(9,12,at),0,.42*smooth(9,12,at))
  model.rotation.y=-1.16+.04*Math.sin(at*2.6)*(1-smooth(4,5,at))
  model.rotation.y-=.15*smooth(8.6,11.4,at)
  iceFloor.visible=at<9;iceFloor.position.y=-.024
  iceFloor.material.uniforms.span.value=2.04
  iceFloor.material.uniforms.elevation.value=0
  iceFloor.material.uniforms.wave.value=Math.max(0,at-7.04)*7.6
  preview(seconds)
  if(at>7.48&&at<10)for(const spire of spires)spire.visible=false
  castBatch(seconds,2);return
 }
 if(solo){layer.visible=true;light.intensity=0;preview(seconds);castBatch(seconds,Math.min(2,Math.floor(seconds/5)));return}
 layer.visible=seconds<7.14
 if(!layer.visible){light.intensity=0;return}
 t=Math.max(0,seconds-3)
 redMixer.setTime(t);erupt(t);duel(t);castBatch(t)
}
}

import {reactions,waveHit,punchHit} from './phase.js'
import {skyBattle} from './sky'
