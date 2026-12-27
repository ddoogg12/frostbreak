import * as T from 'three'
const S=T.MathUtils.smoothstep
// A gun deck built around an open fore-to-aft sightline through two breakaway walls.
export function breach85(group,template){
 const ship=new T.Group();group.add(ship)
 ship.position.z=28
 const rig=template.clone();rig.visible=true;rig.rotation.set(0,Math.PI/2,0)
 rig.position.set(0,8.47,0);rig.scale.set(1.66,1.17,1.95);ship.add(rig)
 const cube=new T.BoxGeometry(),o=new T.Object3D(),col=new T.Color()
 function batch(parent,g,m,n){
  const b=new T.InstancedMesh(g,m,n);b.count=0;b.frustumCulled=false;parent.add(b);return b
 }
 function put(b,x,y,z,w,h,d,c,rx=0,ry=0,rz=0){
  o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(w,h,d);o.updateMatrix()
  b.setMatrixAt(b.count,o.matrix);b.setColorAt(b.count++,col.set(c))
 }
 const wood=new T.MeshStandardMaterial({roughness:.85}),iron=0x203141,oak=0x64371e,brass=0xc18948
 wood.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 fiber;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n fiber=position*vec3(4.,99.,7.);')
  s.fragmentShader='varying vec3 fiber;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=.87+.09*sin(fiber.y+2.*sin(fiber.x+fiber.z))+.05*sin(fiber.y*2.4+fiber.z);')
 }
 const b=batch(ship,cube,wood,660),tube=batch(ship,new T.CylinderGeometry(.29,.38,2.75,12),new T.MeshStandardMaterial({metalness:.42,roughness:.48}),16)
 const fire=batch(ship,cube,new T.MeshBasicMaterial(),24)
 for(const side of [-1,1]){
  put(b,side*12.9,3,0,20.9,8.6,12,iron)
  for(let k=0;k<18;k++){
   const y=-1.43+k*.5
   const closed=y<1.94||y>6.1
   const w=closed?23.6:21.2
   for(const z of [-6,6])put(b,side*(23.6-w/2),y,z,w,.479,.29,k===14?brass:k>11?0xd9d3b9:k%2?0x16293c:0x223447)
  }
  for(let j=0;j<9;j++){
   const x=side*(3.25+j*2.42)
   put(b,x,4.24,6.21,1.24,1.41,.3,brass)
   put(b,x,4.24,6.37,1.07,1.21,.18,0x080e16)
   if(j<8)put(tube,x,4.24,6.84,1,1,1,iron,Math.PI/2)
   put(b,x,5.95,6.26,.15,3.2,.12,oak)
  }
  for(let j=0;j<26;j++)put(b,0,side===1?6.43:1.6,j*.485-6,5.32,.41,.466,j%2?0x905133:0x75452a)
  for(let j=0;j<=6;j++){
   const z=6-j*2
   put(b,side*2.36,4,z,.34,4.8,.3,oak)
   put(b,side*1.98,5.53,z,.21,1.51,.29,brass,0,0,-side*.79)
   put(b,0,6.13,z,4.62,.31,.34,oak)
   put(b,side*2.13,4.56,z,.14,.83,.25,iron)
   put(fire,side*2.01,4.58,z,.17,.46,.17,0xffbd56)
   for(let k=0;k<5;k++)put(b,side*2.26,2.17+k*.76,z-1,.21,.725,1.96,0x522c19)
   if(j%2===0)put(b,side*1.87,2.27,z,.89,.98,1,0x75411f,0,side*.24,0)
  }
 }
 const warm=new T.PointLight(0xff913b,0,8);ship.add(warm)
 const planks=batch(ship,cube,wood,180)
 const ice=batch(group,new T.DodecahedronGeometry(1),new T.MeshStandardMaterial({roughness:.2,flatShading:true,metalness:.17}),160)
 const spray=batch(group,new T.OctahedronGeometry(),new T.MeshBasicMaterial({transparent:true,opacity:.74,depthWrite:false}),260)
 const rand=k=>Math.abs(Math.sin(k*24.67+5.22))
 const flush=m=>{m.visible=m.count>0;if(m.visible){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}}
 return (t,cam)=>{
  warm.position.set(0,4.74,cam.position.z-29)
  warm.intensity=24*(S(t,21,21.55)-S(t,23.4,24))*(1+.1*Math.sin(t*30))
  planks.count=ice.count=spray.count=0
  for(let side=0;side<2;side++){
   const age=Math.max(0,t-(side?23.16:21.26))
   if(age>2.15)continue
   for(let j=0;j<16;j++)for(let k=0;k<4;k++){
    const h=j*4+k,s=k<2?-1:1,u=Math.max(0,age-rand(h)*.08)
    const x=(k-1.5)*1.23+s*u*(2.6+rand(h)*6)
    const y=1.89+j*.275+u*(rand(2*h)-.44)*10-4.9*u*u
    const z=(side?-6:6)-u*(3.4+rand(h+43)*7.4)
    put(planks,x,y,z,1.223,.264,.132,h%3?0x915137:0x533122,u*(h%7),u*4*s,u*(j-5))
   }
  }
  // Falling spar crosses the route after its lower end tears free.
  const fall=S(t,21.58,22.59)
  if(t<23.5)put(planks,-1.95+1.08*fall,4.9+1.2*fall,-1,.36,5,.41,oak,0,0,-1.43*fall)
  for(const when of [21.26,23.16]){
   const age=t-when
   if(age<=0||age>.98)continue
   for(let j=0;j<46;j++){
    const angle=j*2.4,r=.37+age*(1.4+5*rand(j))
    put(planks,r*Math.cos(angle),4+r*Math.sin(angle)-age*age*3,(when<22?6:-6)-age*(3+rand(16+j)*7),.25+.67*rand(j),.047,.036,j%3?brass:oak,angle,angle+age*7,angle-age*5)
   }
  }
  flush(planks)
  for(let j=0;j<128;j++){
   const s=j%2?-1:1,z=110-j*.49,r=rand(j),close=j%5===0
   const grow=S(t,3.4+(106-z)*.049,4.44+(106-z)*.049)
   if(!grow)continue
   const u=Math.max(0,t-19.4-Math.abs(z-58)*.013-r*.24)
   if(u>2.1)continue
   const h=(close?1.85:4.4)*(.5+r)*grow
   put(ice,s*((close?5.45:10)+2.9*rand(83+j)-u*(2+3*r)),h*.48-1.27+u*(6+6*r)-5*u*u,z-u*7,1.35*grow,h,1.24*grow,j%3?0x68bded:0xd5f9ff,u*3+.26,r,-s*(.28+u))
  }
  flush(ice)
  const wet=S(t,24.4,24.83)-S(t,29.62,30.65)
  if(wet>0)for(let j=0;j<190;j++){
   const f=(rand(j)+t*.48)%1,w=(.018+.045*rand(j+5))*wet
   put(spray,cam.position.x+Math.cos(j*2.4)*(1+6*rand(j+59)),cam.position.y+10*f-5,cam.position.z+Math.sin(j*2.4)*(1+6*rand(j+59)),w,w*1.52,w,j%3?0xb5edff:0x5eb0d1)
  }
  for(const when of [24.8,29.6]){
   const age=t-when+.12
   if(age<0||age>.92)continue
   for(let j=0;j<68;j++){
    const a=j*2.4,r=.48+age*(1+5*rand(j)),h=(6+10*rand(421+j))*age-10*age*age
    put(spray,(when<26?-.35:23)+r*Math.cos(a),-1.34+h,(when<26?11:9)+r*Math.sin(a),.12,.42+rand(j)*.54,.13,0xc7faff,.28*Math.sin(a),0,-.45*Math.cos(a))
   }
  }
  const blast=t-19.4
  if(blast>0&&blast<2)for(let j=0;j<60;j++){
   const r=blast*(2+rand(j)*10)
   put(spray,Math.cos(2.4*j)*r,4+Math.sin(2.4*j)*r,58-blast*(9+rand(47+j)*8),.082,.21,.38,j%2?0xafffff:0xff661a,r,j,r)
  }
  flush(spray)
 }
}
