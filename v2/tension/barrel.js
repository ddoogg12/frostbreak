import * as T from 'three'
const spin=new T.Euler()
const S=T.MathUtils.smoothstep
// Accelerate through the falling spar and restore the horizon before the menu.
export function rollAngle(t,soft){
 return soft?0:2*Math.PI*S(t,17.06,18.87)
}
export function evade(t,eye,soft){
 const duck=S(t,17.29,17.56)*(1-S(t,17.56,17.85))
 const dodge=S(t,17.63,18.025)*(1-S(t,18.05,18.44))
 eye.y-=1.45*duck
 eye.x+=1.22*dodge
 if(!soft){
  eye.x-=.83*S(t,17.27,17.49)*(1-S(t,17.49,17.76))
  eye.y+=.68*dodge
 }
}
export function mastAt(t,p,q){
 const u=t-17.55
 p.set(-2.66-10.8*u,6.29-3.8*u-5*u*u,32.31-3.2*u)
 q.setFromEuler(spin.set(.14+u*.64,.1+u*.22,1.55+u*1.92,'YXZ'))
}
export function plankAt(t,i,p,q){
 const u=t-(i?18.16:18.01)
 if(i)p.set(-5.92+19*u,15.13+21*u-6*u*u,40.3-14*u)
 else p.set(-4.8+32*u,11.66+25*u-6*u*u,38.65-28*u)
 q.setFromEuler(spin.set(1.8*u+4*i,6*u-i,8*u+.04,'XYZ'))
}
export function barrel(scene){
 const root=new T.Group()
 scene.add(root)
 const radius=.39,length=13.6
 const wood=new T.MeshStandardMaterial({roughness:.77,vertexColors:true})
 wood.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 grainPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n grainPos=position;')
  s.fragmentShader='varying vec3 grainPos;\n'+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  vec3 g=grainPos;
  float ring=119.*g.x+74.*g.z+2.1*sin(g.y*2.4+g.x*23.);
  float charred=smoothstep(.19,.93,sin(8.*g.z+g.y*2.)*.63+cos(11.*g.x-g.y)*.36);
  diffuseColor.rgb*=.86+.16*sin(ring)+.1*cos(2.3*ring)-.62*charred;
  diffuseColor.rgb+=vec3(.64,.067,.002)*pow(max(0.,sin(ring*.38)),23.)*charred;
  `)
 }
 const geo=new T.CylinderGeometry(.31,radius,length,20,12)
 const xyz=geo.attributes.position,colors=new Float32Array(xyz.count*3),tone=new T.Color()
 for(let i=0;i<xyz.count;i++){
  const y=xyz.getY(i)
  if(Math.abs(y)>6.7)xyz.setY(i,y+.25*Math.sin(xyz.getX(i)*56+xyz.getZ(i)*41))
  tone.setHex(Math.abs(y)>6.7?0xd99655:0x99552f).toArray(colors,i*3)
 }
 geo.setAttribute('color',new T.BufferAttribute(colors,3))
 const spar=new T.Mesh(geo,wood);root.add(spar)
 const hoops=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,20),new T.MeshStandardMaterial({color:0x47434a,metalness:.62,roughness:.36}),12)
 const o=new T.Object3D()
 for(let i=0;i<12;i++){
  const r=.415-i*.007
  o.position.set(0,-6.09+i*1.1,0);o.scale.set(r,i%3?.107:.19,r);o.updateMatrix()
  hoops.setMatrixAt(i,o.matrix)
 }
 spar.add(hoops)
 const box=new T.BoxGeometry(1,1,1,9,1,1)
 const a=box.attributes.position
 for(let i=0;i<a.count;i++)a.setY(i,a.getY(i)*(1+.15*Math.sin(a.getX(i)*52+a.getY(i)*3)))
 box.setAttribute('color',new T.BufferAttribute(new Float32Array(a.count*3).fill(1),3))
 const shards=new T.InstancedMesh(box,wood,52)
 root.add(shards);shards.frustumCulled=false
 const debris=[]
 for(let i=0;i<52;i++){
  shards.setColorAt(i,tone.setHex([0x9e5527,0xe5a060,0x59341e,0x412729][i%4]))
  if(i<2)continue
  const left=i%2===0
  debris.push({start:(left?16.96:17.83)+.13*Math.sin(6.9*i)**2,
   x:left?4:-12,z:left?32:45,
   vx:(left?-1:1)*(7+11*Math.cos(3.14*i+.44*i)**2),vy:6+18*Math.cos(i)**2,
   vz:(left?1:-1)*(3+15*Math.sin(13*i)**2),width:.043+.105*Math.sin(i*2.4)**2,len:.32+Math.cos(i*3.7)**2})
 }
 return t=>{
  root.visible=t>16.94&&t<18.98
  if(!root.visible)return
  mastAt(t,spar.position,spar.quaternion)
  spar.scale.setScalar(S(t,16.94,17.12)*(1-S(t,18.14,18.51)))
  spar.visible=spar.scale.x>.001
  for(let i=0;i<2;i++){
   plankAt(t,i,o.position,o.quaternion)
   o.scale.set(.33,i?1.9:1.55,.19).multiplyScalar(S(t,17.81,17.91)*(1-S(t,18.53,18.93)))
   o.updateMatrix();shards.setMatrixAt(i,o.matrix)
  }
  let count=2
  for(let i=0;i<debris.length;i++){
   const p=debris[i],u=t-p.start
   if(u<0||u>1.09)continue
   o.position.set(p.x+p.vx*u,3.5+u*(p.vy-10*u),p.z+p.vz*u)
   o.rotation.set(i+u*11,i*7+u*5,u*14)
   o.scale.set(p.width,p.len,p.width*.43).multiplyScalar(S(u,0,.08)*(1-S(u,.83,1.09)))
   o.updateMatrix();shards.setMatrixAt(count++,o.matrix)
  }
  shards.count=count;shards.instanceMatrix.needsUpdate=true
 }
}
