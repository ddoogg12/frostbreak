import {hotWake} from './wake.js'
import {pilot} from './evade.js'
import * as T from 'three'
import {flight} from './front.js'
import {strikes,chill,fists} from './guard.js'
const V=T.Vector3, S=T.MathUtils.smoothstep
const bursts=[...[0,2].map(i=>[strikes[i],.25,1.93,.36]),...chill.map(([t,...p])=>[t+.19,...p])]
const hz=120,h=1/hz,start=26.98
// Relative sweep through a moving spherical rider. Solve the first contact within the tick.
export function sweep(p,d,r){
 const a=d.lengthSq(),b=p.dot(d),c=p.lengthSq()-r*r
 if(c<=0)return 0
 if(b>=0||b*b<a*c)return -1
 const u=c/(Math.sqrt(b*b-a*c)-b)
 return u<=1?u:-1
}
export function airstrike(enabled=true,recoil=1,wind=1){
 const wake=hotWake()
 const dodge=pilot(),route=[],large=[]
 const base=new T.PerspectiveCamera(),prev=new V(),eye=new V(),shift=new V(),speed=new V()
 const rel=new V(),step=new V(),n=new V(),rv=new V(),delta=new V(),push=new V()
 const hits=[],pieces=[]
 let cached=0,tick=-1,mode,roll=0,spin=0,clearance=Infinity
 function reset(soft){
  if(mode!==soft)cached=0
  wake.reset();delta.setScalar(0);dodge.reset();large.length=0
  mode=soft;tick=0;shift.setScalar(0);speed.setScalar(0);roll=spin=0
  hits.length=pieces.length=0;clearance=Infinity
  flight(start,base,mode);prev.copy(base.position)
  bursts.forEach(([at,x,y,z],k)=>{
   for(let i=0;i<18;i++){
    const late=k===3&&i===17,big=i===1||late,side=k%2?-1:1
    const dt=late?.193:k===3&&i===0?.085:(k===2?.195:k===4?.285:.32)+(big?.143:i===0?0:.12*Math.sin(i*8))
    flight(at+dt,base,mode)
    const p=new V(x,y,z),r=big?.32:i===0?.058:.019+.048*Math.sin(i*7)**2
    const angle=2.4*i+k,w=big?.255:i===0?.024:.54+i*.103
    const v=new V(late?-.245:big?side*w:w*Math.cos(angle),big?.11:w*Math.sin(angle),0)
    v.applyQuaternion(base.quaternion).add(base.position).sub(p)
    v.y+=4.9*dt*dt;v.divideScalar(dt)
    pieces.push({p,v,at,r,k,i,big,hit:-1});if(big)large.push(pieces.at(-1))
   }
  })
 }
 function advance(t){
  wake.advance(t,h,fists,prev,delta,mode,wind)
  dodge.solve(t,h,route,tick,large,fists,shift,speed,mode,enabled,wake)
  speed.addScaledVector(shift,-145*h).multiplyScalar(.856)
  shift.addScaledVector(speed,h);spin=(spin-185*roll*h)*.855;roll+=spin*h
  eye.copy(route[tick]).add(shift).add(dodge.offset).add(wake.offset);delta.subVectors(eye,prev)
  for(const f of pieces){
   const {p,v,r,at,big,k,i}=f
   if(t<=at||t-at>.94)continue
   const dt=Math.min(h,t-at)
   v.y-=4.9*dt
   step.copy(v).multiplyScalar(dt).addScaledVector(delta,-dt/h)
   rel.subVectors(p,eye).addScaledVector(delta,dt/h)
   const u=f.hit<0?sweep(rel,step,r+.165):-1
   if(big)clearance=Math.min(clearance,rel.length()-r-.165)
   if(u>=0){
    n.copy(rel).addScaledVector(step,u).normalize()
    rv.copy(step).divideScalar(dt)
    const vn=Math.max(0,-rv.dot(n))
    p.addScaledVector(v,u*dt)
    v.addScaledVector(n,1.46*vn)
    p.addScaledVector(v,(1-u)*dt)
    f.hit=t;hits.push({k,i,t,vn})
    const j=recoil*Math.min(5.3,vn*r*8)*(mode?.14:1)
    push.copy(rv).normalize().multiplyScalar(j)
    speed.add(push).clampLength(0,6)
    spin+=j*(n.x>.0?-.68:.68)
   }else p.addScaledVector(v,dt)
   v.y-=4.9*dt
  }
  prev.copy(eye)
 }
 function update(t,soft){
  if(t<start||t>34.4)return
  const goal=Math.floor((t-start)*hz+1e-7)
  if(tick<0||goal<tick||mode!==soft)reset(soft)
  // Cache only the track that is needed for the next prediction horizon.
  while(cached<=goal+22){
   flight(start+cached*h,base,soft)
   ;(route[cached]??=new V()).copy(base.position)
   cached++
  }
  while(tick<goal)advance(start+(++tick)*h)
 }
 function react(t,cam){
  if(t<start||t>34.4)return
  cam.position.add(shift).add(dodge.offset).add(wake.offset);cam.rotateZ(roll+dodge.bank+wake.bank);cam.rotateX(-shift.y*.18)
  cam.fov+=wake.offset.length()*13+shift.length()*17+dodge.offset.length()*(mode?1:14);cam.updateProjectionMatrix()
  if(wake.heat>.006)return wake.project(cam)
 }
 function render(t,obj,put,ice,chip){
  if(t<start||t>34.4)return
  for(const {p,at,r,i,k,big,hit} of pieces){
   const age=t-at
   if(age<0||age>.94)continue
   const a=r*(1-S(age,big?.84:.62,.94))*S(age,0,.046)
   obj.position.copy(p);obj.rotation.set(k+age*6,i+age*8,age*4+i)
   put(ice,a*.78,a*.69,a)
   const u=t-hit
   if(hit<0||u<0||u>.16)continue
   for(let j=0;j<12;j++){
    const s=.012*(1-u/.16)
    obj.position.set(Math.sin(j*2.4),Math.cos(j*2.4),Math.cos(j*7)).multiplyScalar(u*2.4).add(p)
    obj.rotation.set(j,age*16,j*2);put(chip,s,s*.52,s*2.9,0xeaffff)
   }
  }
 }
 return {update,react,render,hits,wake,avoidance:dodge.offset,stats:dodge.stats,get gap(){return clearance}}
}

// One shared fractured surface. Local coordinates keep veins fixed to tumbling ice.
export function shardSurface(){
 const geo=new T.IcosahedronGeometry(1,1),a=geo.attributes.position
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
  const scale=.91+.083*Math.cos(x*16+y*8+z*4)
  a.setXYZ(i,(x+.24*y)*scale,Math.min(.68,y)*scale,z*scale)
 }
 geo.computeVertexNormals()
 const mat=new T.ShaderMaterial({
 vertexShader:`varying vec3 p,n,v;
 void main(){
 p=position; n=normalize(normalMatrix*mat3(instanceMatrix)*normal);
 vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);
 v=-q.xyz;gl_Position=projectionMatrix*q;
 }`,
 fragmentShader:`varying vec3 p,n,v;
 void main(){
 vec3 N=normalize(n),V=normalize(v);
 float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);
 vec3 R=reflect(-V,N);
 float light=clamp(.46+.45*N.y+.21*N.x+.2*R.y,0.,1.);
 vec3 c=mix(vec3(.035,.25,.46),vec3(.67,.96,1.),light);
 vec3 b=p*vec3(4.,7.,5.);
 float fault=abs(b.x+.44*b.y-.32*b.z+.14*sin(6.*b.z)+.06*sin(12.*b.y));
 float line=1.-smoothstep(.012,.037+fwidth(fault),fault);
 float tint=.07*sin(2.*b.y+b.x+sin(b.z));
 c+=vec3(.64,.85,1.)*(.4*rim+.59*line+tint+.64*pow(max(0.,R.y),14.));
 gl_FragColor=vec4(c,1.);
 }`})
 return [geo,mat]
}
