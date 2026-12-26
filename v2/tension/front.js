import {finaleCamera} from './encore45.js'
import {throwback} from './reaction42.js'
import {elevation,rally} from './rise40.js'
import * as T from 'three'
const S=T.MathUtils.smoothstep
export const freezeRadius=t=>Math.max(0,t-7.04)*7.6
export const strike=18.04
// Time, eye, focal point, vertical field of view, roll.
const path=[
 [0,4,12,88,2,4,42,61,0],
 [1.35,5,2.7,59,-5,3,34,82,-.19],
 [2.45,-4,.58,32,0,1,3,86,.26],
 [3.65,.1,1.54,8,0,1.3,0,54,-.04],
 [4.45,.1,1.55,5,0,1.41,0,59,0],
 [5.05,.67,1.75,2.33,1.8,1.66,0,45,.04],
 [5.86,2.8,2.36,2.26,1.85,2.01,.05,53,-.04],
 [6.72,3.5,1.5,3.04,1.82,1.39,.12,56,-.11],
 [7.06,3.15,.81,2.9,1.84,.95,.32,60,0],
 [7.42,1.08,.67,4.31,-.47,.59,.2,74,.12],
 [7.91,-.47,1.28,2.66,-1.15,1.16,0,56,.04],
 [8.64,-.31,1.68,1.48,-1.21,1.58,0,50,-.035],
 [9.58,-.18,1.69,.68,-1.17,1.76,0,44,-.052],
 [10.47,-.2,1.62,.41,-1.11,1.73,0,39,.01],
 [11.12,-.19,1.57,.57,-1.09,1.71,0,43,.04],
 [11.48,.12,1.51,1.13,-1.13,1.48,0,53,-.04],
 [11.76,.67,1.31,2.64,-1.14,1.26,0,74,.11],
 [12.42,.33,1.55,3.34,-1.14,1.32,0,61,.02],
 [13.23,-.63,1.48,3.49,-1.16,1.38,0,53,-.06],
 [14.1,-2.71,1.28,4.96,-1.14,1.36,0,60,-.09],
 [14.83,-4.57,1.08,4.4,-1.19,1.42,0,67,.06],
 [15.65,-5,1.28,3.3,-1.34,1.58,0,56,.08],
 [16.45,-.31,1.95,1.56,-1.18,1.75,.05,43,-.04],
 [17.18,-.25,1.79,3.24,-1.24,1.34,.15,51,-.11],
 [17.54,.12,1.82,4.18,.58,1.35,.23,57,-.05],
 [17.71,-.85,1.62,4.52,.79,1.45,.33,59,-.05],
 [17.775,1.04,1.36,5.39,.65,1.45,.38,63,-.04],
 [17.85,1.14,1.37,5.39,1.43,1.55,.58,62,.11],
 [17.95,1.81,1.29,4.25,1.96,1.73,.55,61,.13],
 [18.04,2.07,1.35,4.63,2.21,1.74,.59,58,-.055],
 [18.34,1.35,2.48,5.56,2.31,1.8,.55,80,.14],
 [18.55,2.42,1.82,6.24,2.59,1.6,1.38,74,.05],
 [18.73,1.73,1.8,6.92,2.08,.76,1.84,68,-.16],
 [18.91,.25,1.93,6.12,2.02,.45,2.39,58,-.08],
 [19.22,.33,1.09,4.33,2.02,.32,2.34,54,-.04],
 [19.28,.41,1.04,4.09,2.02,.37,2.25,53,-.04],
 [19.37,-.26,1.24,2.44,1.31,1.35,.57,57,.05],
 [19.44,.38,1.62,2.78,.32,1.43,.38,62,.02],
 [19.49,.29,1.36,3.48,-.91,1.43,.16,66,-.12],
 [19.54,.63,2.22,5.36,-.53,1.35,.36,76,.17],
 [19.6,.79,1.71,4.82,.61,1.44,.26,63,.03],
 [20.23,1.25,1.16,3.51,1.4,1.6,.15,55,-.09],
 [20.86,-.52,1.72,3.72,-.33,1.42,.31,54,.09],
 [21.4,-.35,1.49,2.86,0,1.54,.24,51,-.04],
 [21.86,.23,1.68,2.91,0,1.55,.26,52,.035],
 [22.39,.75,1.11,5.44,0,1.38,.12,67,-.16],
 [23.18,.96,1.37,6.88,0,1.21,.21,65,.08],
 [24,.54,2.25,4.5,.8,1.51,.18,59,0],
 [25,.07,1.44,3.24,1.16,1.57,.21,55,.06],
 [25.83,.62,3.5,2.69,1.8,1.32,0,72,.16],
 [26.34,.36,1.71,3.75,1.35,2.04,0,63,-.06],
 [26.72,.66,1.86,3.81,.41,1.87,0,64,-.085],
 [26.99,.32,1.52,3.07,-.06,1.77,.19,58,.045],
 [27.35,-.45,1.36,1.94,-.84,1.57,0,84,.29],
 [27.68,-.34,1.96,2.93,-.91,1.61,-.34,67,-.17],
 [28.08,-.2,1.28,2.78,-.82,1.57,0,60,-.06],
 [28.42,.26,1.81,2.86,.13,1.82,.28,54,.06],
 [28.84,.76,1.32,1.66,-.52,1.48,.1,85,-.29],
 [29.51,.14,1.25,2.28,-1.14,1.57,0,63,-.07],
 [30.14,.46,.92,3.17,-.74,3.71,.08,87,-.11],
 [30.53,1.85,1.36,3.78,.12,9.74,0,89,-.18],
 [30.88,2.62,2.43,3.46,.22,3.47,-.14,84,.07],
 [31.29,1.12,2.57,2.38,-.08,3.54,1.12,82,.06],
 [31.49,.67,3.26,1.66,.05,3.64,1.14,82,.01],
 [31.85,3.34,2.68,1.26,.57,2.96,1.22,70,.08],
 [32.44,2.31,2.16,-.78,1.14,2.34,.1,81,-.26],
 [33.17,2.68,2.09,-3.72,.01,3.17,-.9,72,-.13],
 [33.64,1.82,2.51,-5.82,.22,2.29,.26,82,.13],
 [34.22,.49,3.75,3.2,.16,2.7,11,66,.29],
 [34.7,.12,2.54,17,1,4.2,24,59,-.25],
 [35.24,3,4,32.8,0,4.53,39,59,.33],
 [36.27,1,2.5,49,3,1.6,58,78,.16],
 [37.16,2,1.32,55.6,3.24,1.56,58,57,.07],
 [37.94,1.17,1.57,56.13,3.2,1.39,58,61,-.13],
 [38.55,.81,1.43,55.37,3.12,1.51,58,65,-.085],
 [38.93,0,1.33,54.38,.25,1.65,58,83,-.04],
 [39.3,-1.68,1.38,55.88,-3.21,1.58,58,58,-.19],
 [39.63,-1,1.14,53.42,-2.42,2.47,58,80,-.28],
 [40.34,-3,3.46,45,-5,4,57,76,.14],
 [41.0,-6,5,38,-7,7,54,69,.17],
 [42.0,-9,9,34,-10,10,49,58,-.12],
 [43.15,-9,10,35,-10,10,48,55,-.16],
 [44.13,-8,9,36,-10,11,50,62,.11],
 [44.58,-7,9,38,-9,11,53,67,.14],
 [45.16,-6,9,40,-6,11,57,70,.16],
 [45.64,-3,10,43,-3,10,61,81,-.08],
 [46.32,0,11.8,46,0,11,62,69,-.03],
 [46.56,.17,11.5,44,-.3,11,62,80,.05],
 [47.14,1.85,10.4,45,-.19,11,62,66,.12],
 [47.94,-1.76,12.8,45,.16,11,62,72,-.15],
 [48.64,1.46,10.7,45,-.1,11,62,65,.08],
 [49.24,-.42,11,46,.1,11,62,60,-.04],
 [49.64,0,11.8,47,0,11,62,55,0],
 [49.8,0,12,50,0,11,62,68,0],
 [49.89,0,11.9,49.8,0,11,62,72,.01],
 [50.18,-1.5,10,42.6,0,11,62,101,.28],
 [50.47,-2.46,8.1,39.1,0,12,62,94,.21],
 [50.73,-2,7,40,0,10,62,86,.09],
 [51.35,0,11,53,-.8,6,62,88,-.2],
 [51.93,6,23,64,-.5,3,59,53,-.33],
 [52.44,4,39,65,.4,2,58,48,-.14],
 [52.93,.9,49.65,61.4,.5,1,58,49,.03],
 [53.2,.45,49.05,61.9,.5,1,58,52,.09],
 [53.63,.5,48.73,58,.5,1,58,94,-.19],
 [54.12,2.23,49.62,55.4,.5,1,58,57,.06],
 [54.45,.85,49.56,54.25,.5,1,58,54,.16],
 [54.94,-1.2,48.74,55.35,.5,1,58,65,-.08],
 [55.38,.24,49.17,55.44,.5,1,58,59,-.12],
 [55.59,.65,49.55,54.7,.5,1,58,60,-.16],
 [56.13,.5,48.76,58,.5,1,58,93,.19],
 [56.66,-.94,49.52,61.73,.5,1,58,58,-.13],
 [57.03,.4,49.12,60.56,.5,1,58,55,.02],
 [57.32,.9,45.6,61.6,.5,1,58,49,.09],
 [57.74,1.4,33.7,64,.5,1,58,53,.13],
 [58.38,-.5,11.8,66,.45,1.1,58,46,.03],
 [58.75,.25,3.4,65,.5,1.28,58,56,-.04],
 [59.0,.64,1.67,64.62,.51,1.3,58,55,0]
]
const values=new Float64Array(9)
const pathTime=t=>t<19.22?t:t<19.6?19.22+(t-19.22)*5.38/.38:t+5
for(const row of path)row[0]=pathTime(row[0])
import {recoil59} from './contact59.js'
export function flight(t,cam,soft){
 rail59(t,cam,soft)
 recoil59(t,cam,soft)
}
function rail59(t,cam,soft){
 if(t>=59)return finaleCamera(t-59,cam,soft)
 const sceneTime=t
 t=pathTime(t)
 let i=0
 while(i<path.length-2&&t>path[i+1][0])i++
 const a=path[Math.max(0,i-1)],b=path[i],c=path[i+1],d=path[Math.min(path.length-1,i+2)]
 const h=c[0]-b[0],u=(t-b[0])/h
 for(let k=1;k<9;k++)values[k]=b[k]+(c[k]-b[k])*u*u*(3-2*u)+h*u*(1-u)*((1-u)*(c[k]-a[k])/(c[0]-a[0])-u*(d[k]-b[k])/(d[0]-b[0]))
 const [,x,y,z,ax,ay,az,fov,bank]=values
 t=sceneTime
 const pulse=k=>t<k?0:Math.sin((t-k)*56)*Math.exp(-8*(t-k))
 const kick=soft?0:.09*pulse(7.42)+.085*pulse(11.54)+.14*pulse(17.78)+.19*pulse(strike)+.097*pulse(18.69)+.12*pulse(19.87)+.15*pulse(21.15)+.11*pulse(31.85)+.13*pulse(33.17)+.16*pulse(34.7)+.16*pulse(46.37)+.095*pulse(47.17)+.12*pulse(47.96)+.11*pulse(48.67)+.34*pulse(49.85)
 const duel=S(t,45.17,46.32)-S(t,49.43,49.8)
 const pull=(S(t,49.87,50.47)-S(t,50.47,51.35))*(soft?4.6:0)
 cam.position.set(x+kick*.45,y+kick,z+pull-duel*(cam.aspect<1?10:3))
 if(cam.aspect<1){
  const narrow=S(1-cam.aspect,0,.57)
  cam.position.z-=narrow*5.2*(S(t,40.25,42.16)-S(t,49.1,49.8))
  cam.position.z+=narrow*(4.9*(S(t,19.54,19.88)-S(t,24,25.71))
   -3.75*(S(t,33.7,34.22)-S(t,36.23,36.91))+8.36*S(t,57.47,58.49))
 }
 const lock=S(t,50.95,51.74)
 let follow=0,jolt=0,wide=0
 if(t>52.44){
  const {age,side,reach}=rally(t)
  jolt=soft?0:.022*pulse(t-age)
  const pass=(S(t,53.16,53.63)-S(t,53.63,54.16))-(S(t,55.56,56.13)-S(t,56.13,56.68))
  follow=side*.29*reach+pass*1.51
  const close=S(t,52.44,52.94)-S(t,57.41,57.83)
  const left=throwback(t-54.22),right=throwback(t-55.38)
  const pursuit=S(t,54.68,55.03)-S(t,55.06,55.36)
  follow-=.31*pursuit
  cam.position.z-=(cam.aspect<1?3.3:1.35)*pursuit
  const chase=right-left,track=1-S(t,55.74,56.06)
  cam.position.x+=.49*chase*track+.65*(S(t,54.79,55.31)-S(t,55.42,55.94))
  cam.position.z-=(soft?1.8:cam.aspect<1?4.1:1.25)*(left+right)*track
  wide=close*(cam.aspect<1?15:0)
  const nearKick=S(t,53.78,54.13)-S(t,54.3,54.68)
  if(!soft){
   cam.position.z-=nearKick*.45
   cam.position.x-=nearKick*.72
  }
  cam.position.y+=jolt
  cam.position.z+=(soft?0:1)*jolt*2*Math.sign(z-58)
  if(soft){
   cam.position.z+=close*(3.8+Math.sqrt((z-58)**2+.36)-z+58)
   follow=side*.28*reach
  }else if(cam.aspect<1)cam.position.z+=close*1.64*Math.tanh((z-58)*.45)
 }
 const chin=soft?0:S(t,53.84,54.19)-S(t,54.25,54.55)
 cam.lookAt(ax+follow-.19*chin+(.51*throwback(t-55.38)-.68*throwback(t-54.22))*(1-S(t,55.74,56.06))+(.5-ax)*lock-.48*S(t,57.5,58.6)-2.1*(S(t,51.15,51.57)-S(t,51.61,52.11)),ay+(elevation(t)+1.4-ay)*lock+.26*chin,az+(58-az)*lock);cam.rotateZ(soft?bank*.14:bank+kick*.38+jolt*.68)
 cam.fov=Math.min(108,wide-(cam.aspect<1?5:12)*chin+(soft?fov*.68+22:fov)+(cam.aspect<1?17:0));cam.updateProjectionMatrix()
}
export function front(scene,port,water){
 const radius={value:-1},ships=port.children.slice(0,4)
 const ocean=water.children[1].material
 ocean.uniforms.frontRadius=radius
 ocean.vertexShader='uniform float frontRadius;\n'+ocean.vertexShader.replace('float h=.27',`
 if(frontRadius>=0.)ice=smoothstep(-.4,1.6,frontRadius-length(vec2(position.x-1.8,-position.y-38.)));
 float h=.27`).replace('h*(1.-ice)-1.12','h*(1.-ice)-1.12+(frontRadius>=0.?ice*.98:0.)')
 ocean.fragmentShader='uniform float frontRadius;\n'+ocean.fragmentShader.replace('vec2 q=p*vec2(.35',`
 float delta=frontRadius-length(p-vec2(1.8,0.))+.42*(fb(p*2.)-.5);
 if(frontRadius>=0.)freeze=smoothstep(-.42,1.38,delta);
 vec2 q=p*vec2(.35`).replace('gl_FragColor=vec4(mix(c,',`
 if(frontRadius>=0.)c+=vec3(.44,.96,1.)*(1.-smoothstep(.0,.64,abs(delta)));
 gl_FragColor=vec4(mix(c,`)
 const group=new T.Group();scene.add(group)
 const shelf=new T.Mesh(new T.CylinderGeometry(4.2,3.7,1.85,19),new T.MeshStandardMaterial({color:0x6fa6ba,flatShading:true,roughness:.39}))
 shelf.position.y=-.962;shelf.scale.z=.76;group.add(shelf)
 const o=new T.Object3D(),tint=new T.Color()
 const rock=port.children.at(-1).geometry.clone()
 const ridges=new T.InstancedMesh(rock,port.children.at(-1).material.clone(),360)
 const spray=new T.InstancedMesh(rock,new T.MeshBasicMaterial({color:0xdafbff}),280)
 for(const m of [ridges,spray]){m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(m)}
 const data=[]
 ridges.setColorAt(0,tint)
 for(let i=216;i<360;i++){
  const side=i%2===0?1:-1,u=(i-216)/144
  const x=13.8+side*(5.8+1.42*Math.sin(i*7)),z=-3.1-20*u
  const h=6+11*Math.sin(i*16)**2,w=.7+1.05*Math.cos(i*9)**2
  data.push({x,z,h,w,side,coast:false,dist:Math.hypot(x-1.8,z)})
 }
 let active=false,lastRadius=-1
 return t=>{
  if(t<0){

   lastRadius=-1;radius.value=-1;group.visible=active=false;return
  }

  group.visible=active=true
  shelf.position.y=-.962-.21*S(t,8,9)
  const r=radius.value=freezeRadius(t)
  for(let i=0;i<ships.length;i++){
   const m=ships[i]
   m.position.y=.23*Math.sin(t*2+i)
   m.rotation.z=.075*Math.sin(t*1.6+i)
  }
  if(r!==lastRadius){
  let count=0
  for(let i=0;i<data.length;i++){
   const {x,z,h,w,side,coast,dist}=data[i]
   const grow=S(r,dist-.45,dist+4.7)
   if(!grow)continue
   const age=t-strike-dist*.097,burst=coast?0:S(age,.15,1.65)
   o.position.set(x+side*burst*2,-.45+burst*(7+4*Math.cos(i))-burst*burst*12,z-3*burst)
   o.rotation.set(.18*Math.sin(i)+burst*1.2,i*3,.09*side-burst*side*.91)
   o.scale.set(w,h,w*.85).multiplyScalar(grow*(1-.62*burst))
   o.updateMatrix();ridges.setMatrixAt(count,o.matrix)
   ridges.setColorAt(count,tint.setHex([0x399dc7,0x96e4f6,0x287caa,0x70c4e7][i%4]))
   count++
  }
  ridges.count=count;ridges.instanceMatrix.needsUpdate=ridges.instanceColor.needsUpdate=count>0
  }
  lastRadius=r
  let n=0
  for(let i=0;i<280&&((t>=7.04&&t<16)||t>=strike&&t<19.6);i++){
   const a=i*2.4,iceAge=t<16,age=iceAge?r/7.6-(i%17)*.04:t-strike-(i%57)*.042
   if(age<0||(!iceAge&&age>1.52))continue
   const d=iceAge?age*7.6:age*(3+9*Math.cos(i)**2)
   if(iceAge&&t>7.44&&t<9.4&&d*Math.cos(a)>1&&1.8+d*Math.sin(a)<.6)continue
   if(iceAge)o.position.set(1.8+d*Math.sin(a),.11+1.57*Math.sin(i*4+t*7)**2,d*Math.cos(a))
   else o.position.set(1.2+(i%57)*.29+age*7,2+age*(6+8*Math.sin(i))-8*age*age,1+d*Math.cos(a))
   o.scale.setScalar(iceAge?.018+.105*Math.cos(i)**2:.045+.21*Math.sin(i)**2)
   o.rotation.set(i+t*4,a,age*6);o.updateMatrix();spray.setMatrixAt(n++,o.matrix)
  }
  spray.count=n;spray.instanceMatrix.needsUpdate=n>0
 }
}
