import * as T from 'three'
import {flight} from './front.js'
const S=T.MathUtils.smoothstep,V=T.Vector3,step=32*32*4
export function ejecta(field,hit){
 const drops=[],cam=new T.PerspectiveCamera()
 for(let i=0;i<208;i++){
  const angle=i*2.39996,y=.62+1.13*(i%37)/37
  const index=4*(Math.floor(y/2.12*32)*32+Math.floor(angle/(Math.PI*2)%1*32))
  const cold=field[79*step+index]/255,pressure=field[79*step+index+2]/255
  if(cold<.26)continue
  let frame=78
  while(frame<87&&field[frame*step+index+1]<106)frame++
  if(frame===87)continue
  const wind=field[frame*step+index+3]/255
  const start=new V(-1.16+.32*Math.cos(angle),y,.27*Math.sin(angle))
  const speed=new V(Math.cos(angle),.28+.54*Math.sin(i*5),Math.sin(angle)).multiplyScalar(1.55+3.8*pressure+1.8*wind+Math.cos(i*1.4))
  const delay=frame/20+.031+.14*Math.sin(i*31)**2
  const size=(.012+.048*Math.sin(i*13)**6)*(.68+pressure)
  drops.push({start,speed,delay,size,i,pressure})
 }
 const close=drops.filter(d=>d.start.z>.1&&d.size>.024).sort((a,b)=>b.pressure-a.pressure)
 close.slice(0,8).forEach((d,k)=>{
  const t=.285+k*.073
  flight(hit+d.delay+t,cam,false)
  const target=new V((k%2?1:-1)*(.2+.13*Math.cos(k*5)),.24*Math.sin(k*5.3),-.14)
  target.applyQuaternion(cam.quaternion).add(cam.position)
  d.speed.subVectors(target,d.start).multiplyScalar(1/t)
  d.speed.y+=4.905*t
 })
 return drops
}
export function fissure(layer,field,hit){
 const map=new T.DataTexture(field,32,32*121,T.RGBAFormat)
 map.magFilter=map.minFilter=T.LinearFilter;map.wrapS=T.RepeatWrapping;map.needsUpdate=true
 const drops=ejecta(field,hit)
 const geo=new T.IcosahedronGeometry(1,1)
 const mat=new T.ShaderMaterial({transparent:true,uniforms:{age:{value:0}},
 vertexShader:`varying vec3 point;varying float rim,dist;
 void main(){
  float seed=float(gl_InstanceID)*2.38;
  point=position+vec3(cos(seed),sin(seed),cos(3.*seed));
  vec4 p=modelViewMatrix*instanceMatrix*vec4(position*(1.+.125*sin(dot(position,vec3(4.,6.,3.))+seed)),1.);
  vec3 n=normalize(mat3(modelViewMatrix*instanceMatrix)*normal);
  rim=abs(dot(normalize(p.xyz),n));dist=-p.z;
  gl_Position=projectionMatrix*p;
 }`,
 fragmentShader:`varying vec3 point;varying float rim,dist;uniform float age;
 void main(){
  float f=sin(5.*point.x+sin(8.*point.y+age*6.))+cos(6.*point.z+point.y*3.);
  vec3 detail=point*15.+sin(11.*point.zxy+age*3.);
  float grit=dot(sin(detail),cos(detail.zxy*1.23));
  f+=.36*grit+.13*sin(dot(detail,vec3(1.,3.,-1.)));
  float ember=smoothstep(-.61,.41,f+rim*.74-age*.68);
  vec3 lava=mix(vec3(.082,.014,.006),vec3(1.,.125,.005),ember);
  lava+=vec3(.55,.52,.11)*smoothstep(.82,1.55,f+rim*.56);
  float steam=smoothstep(.18,.66,age)*smoothstep(.48,3.,dist);
  gl_FragColor=vec4(lava,(1.-steam*.97)*smoothstep(.045,.14,dist));
 }`})
 const mesh=new T.InstancedMesh(geo,mat,drops.length*3)
 mesh.frustumCulled=false;mesh.renderOrder=7;mesh.visible=false;layer.add(mesh)
 const o=new T.Object3D(),up=new V(0,1,0),dir=new V()
 function draw(age,contacts){
  mesh.visible=age>4&&age<5.53
  if(!mesh.visible)return
  mat.uniforms.age.value=age-4.1
  let n=0
  for(const drop of drops){
   const {start,speed,delay,size,i}=drop
   const u=age-delay
   if(u<=0||u>1.2)continue
   const hit=contacts?.get(drop)
   if(hit&&age>=hit.age){
    const t=age-hit.age
    if(t>.36)continue
    // The leading bead flattens on impact and sheds two tangential droplets.
    for(let j=-1;j<=1;j++){
     const r=size*(j===0?.79:.42)*(1-S(t,.04,.36))
     o.position.copy(hit.x).addScaledVector(hit.v,t)
     o.position.x+=j*3.1*t;o.position.y+=t*(j*1.3-4.905*t)
     o.quaternion.setFromUnitVectors(up,hit.normal)
     o.scale.set(r*1.58,r*(.35+1.82*t),r*1.3)
     o.updateMatrix();mesh.setMatrixAt(n++,o.matrix)
    }
    continue
   }
   const speedScale=1+Math.min(2.4,speed.length()*.13)
   for(let j=0;j<3;j++){
    const t=u-j*.015
    if(t<=0)break
    const r=size*(1-S(t,.74,1.2))*S(t,0,.044)*(j===0?1:j===1?.54:.23)
    o.position.copy(start).addScaledVector(speed,t)
    o.position.y-=4.905*t*t
    if(o.position.y<-.07)continue
    o.position.x+=j*t*.14*Math.sin(i)
    dir.copy(speed);dir.y-=9.81*t
    o.quaternion.setFromUnitVectors(up,dir.normalize())
    o.scale.set(r,r*speedScale,r)
    o.updateMatrix();mesh.setMatrixAt(n++,o.matrix)
   }
  }
  mesh.count=n;mesh.visible=n>0;mesh.instanceMatrix.needsUpdate=n>0
 }
 return {map:{value:map},draw,drops}
}
