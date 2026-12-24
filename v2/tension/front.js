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
 [7.97,-1.5,1.18,2.96,-1.1,1.18,0,58,.04],
 [8.52,-1.73,1.64,2.23,-1.13,1.42,0,55,-.12],
 [9.11,-1.16,1.28,3.28,-.91,1.18,0,63,-.18],
 [9.53,.46,1.34,5.2,2.4,1.1,.24,84,.15],
 [10.01,5.24,2.78,11.84,14,3,11.9,88,.15],
 [10.65,9.8,4.7,21.5,18,6.4,16,77,.16],
 [11.48,8,10.5,23.8,17,6.3,13,75,.34],
 [12.44,3,12.4,22,0,2,2,76,.12],
 [13.77,-9,5.4,14,-17,3,2,80,-.3],
 [14.83,-10.6,.54,5.5,-2,1.4,0,86,.2],
 [15.65,-5,1.28,3.3,-1.34,1.58,0,56,.08],
 [16.45,-.31,1.95,1.56,-1.18,1.75,.05,43,-.04],
 [17.18,-1.69,2.22,2.1,-1.2,1.57,.31,53,-.11],
 [17.54,-.69,1.82,4.18,.18,1.35,.23,57,-.05],
 [17.71,.14,1.61,4.29,.49,1.45,.33,56,0],
 [17.775,1.04,1.36,4.13,1.1,1.45,.38,57,-.04],
 [17.85,1.14,1.37,4.19,1.43,1.55,.58,60,.11],
 [17.95,1.81,1.29,4.25,1.96,1.73,.55,61,.13],
 [18.04,2.07,1.35,4.63,2.21,1.74,.59,58,-.055],
 [18.34,1.35,2.48,5.56,2.31,1.8,.55,80,.14],
 [18.55,2.42,1.82,6.24,2.59,1.6,1.38,74,.05],
 [18.73,1.73,1.8,6.92,2.15,1.55,1.97,91,-.24],
 [18.91,.25,1.93,6.12,1.78,1.21,2,81,-.11],
 [19.22,.18,2.17,4.35,1.6,1,.68,67,-.09],
 [19.28,.64,.94,2.88,1.39,.52,.6,55,-.05],
 [19.37,-.26,1.24,2.44,1.31,1.35,.57,57,.05],
 [19.44,.38,1.62,2.78,.32,1.43,.38,62,.02],
 [19.49,.29,1.36,3.48,-.91,1.43,.16,66,-.12],
 [19.54,.63,2.22,5.36,-.53,1.35,.36,76,.17],
 [19.6,2.94,3.6,5.4,8,2.7,1,86,-.27],
 [19.92,7,2.14,1.8,13,2,-1,94,-.38],
 [20.55,11.7,.82,-1,15,2.85,-5,98,.22],
 [21.22,14,3.12,-4,15,6,-9,91,.42],
 [21.95,14.4,10.25,-9,11,10,-18,88,-.32],
 [22.81,10,24,-17,4,5,-10,81,-.43],
 [23.65,6,35,-19,1,0,2,69,-.1],
 [24,3,37,-17,1,0,3,64,0],
 [25,-1,17,-8,1,2,0,86,.23],
 [25.83,.62,3.5,2.69,1.8,1.32,0,72,.16],
 [26.53,.69,1.51,2.19,1.65,1.49,0,55,-.06],
 [27.22,.07,1.32,3.47,.22,1.38,0,69,-.13],
 [27.7,.49,1.62,2.2,-1.03,1.62,0,56,-.11],
 [28.22,.84,1.28,3.87,-1.1,2.73,0,84,.11],
 [28.61,1.15,3.8,3.7,-3,6,5,89,.22],
 [28.99,-2,7,4,1,11,13,91,.21],
 [29.91,-4,17,1,0,16,15,71,.26],
 [30.9,-6,19,-1,3,16,14,74,-.14],
 [31.85,1,14,7,3,15,17,79,-.31],
 [32.39,5,12,14,-3,11,24,92,.32],
 [33.17,-2,9,19,-4,11,26,76,.15],
 [33.96,-5,7,24,1,8,33,91,-.36],
 [34.7,1,6,29,1,8,36,78,-.18],
 [35.24,3,4,36,0,5,49,99,.33],
 [36.27,1,2.5,49,3,1.6,58,78,.16],
 [37.16,2,1.32,55.6,3.24,1.56,58,57,.07],
 [37.94,1.17,1.57,56.13,3.2,1.39,58,61,-.13],
 [38.55,.81,1.43,55.37,3.12,1.51,58,65,-.085],
 [38.93,0,1.33,54.38,.25,1.65,58,83,-.04],
 [39.3,-1.68,1.38,55.88,-3.21,1.58,58,58,-.19],
 [39.63,-1,1.14,53.42,-2.42,2.47,58,80,-.28],
 [40.34,0,3.46,45,0,7,59,92,.18],
 [41.0,-1,5,41,7,10,57,78,.28],
 [42.0,3,9,46,9,11,62,65,-.16],
 [43.15,1,8,51,-8,9,58,72,-.36],
 [44.13,-3,9,55,-9,11,58,78,.24],
 [44.58,-1,8,57,-7,11,61,92,.32],
 [45.16,1,7,59,6,11,62,98,.39],
 [45.64,1,10,54,0,10,62,85,-.18],
 [46.32,0,11.8,51,0,11,62,69,-.03],
 [46.56,.17,11.5,48,-.3,11,62,80,.05],
 [47.14,1.85,10.4,49,-.19,11,62,66,.12],
 [47.94,-1.76,12.8,50,.16,11,62,72,-.15],
 [48.64,1.46,10.7,48,-.1,11,62,65,.08],
 [49.24,-.42,11,50,.1,11,62,60,-.04],
 [49.64,0,11.8,51,0,11,62,55,0],
 [49.8,0,12,50,0,11,62,68,0],
 [50.18,-1,9,44,0,11,62,100,.26],
 [50.67,-2,7,44,0,12,62,89,.19],
 [51.35,0,11,54,1,18,67,96,-.2],
 [51.93,2,21,64,2,35,73,100,-.48],
 [52.63,-1,38,72,-7,46,81,88,-.69],
 [53.48,-12,51,76,-20,34,65,77,-.34],
 [54.38,-20,55,72,-5,10,40,68,-.12],
 [55.0,-21,55,68,-2,6,32,62,0]
]
const values=new Float64Array(9)
const pathTime=t=>t<19.22?t:t<19.6?19.22+(t-19.22)*5.38/.38:t+5
for(const row of path)row[0]=pathTime(row[0])
export function flight(t,cam,soft){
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
 const kick=soft?0:.09*pulse(7.42)+.1*pulse(9.01)+.14*pulse(17.78)+.19*pulse(strike)+.097*pulse(18.69)+.12*pulse(19.87)+.15*pulse(21.15)+.11*pulse(31.85)+.13*pulse(33.17)+.16*pulse(34.7)+.16*pulse(46.37)+.095*pulse(47.17)+.12*pulse(47.96)+.11*pulse(48.67)+.34*pulse(49.85)
 cam.position.set(x+kick*.45,y+kick,z)
 cam.lookAt(ax,ay,az);cam.rotateZ(soft?bank*.14:bank+kick*.38)
 cam.fov=Math.min(108,(soft?fov*.68+22:fov)+(cam.aspect<1?17:0));cam.updateProjectionMatrix()
}
export function front(scene,port,water){
 const radius={value:-1},ships=port.children.slice(0,4)
 const original=ships[0].material,ice=original.clone()
 ice.onBeforeCompile=shader=>{
  shader.uniforms.frontRadius=radius
  shader.vertexShader='varying vec3 worldIce;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworldIce=(modelMatrix*vec4(position,1.)).xyz;')
  shader.fragmentShader='varying vec3 worldIce;uniform float frontRadius;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=worldIce;
   float vein=sin(p.x*3.+p.z*2.+sin(p.y*5.))+cos(p.z*4.8+p.y*2.);
   float frost=frontRadius-length(p.xz-vec2(1.8,0.))-.87*max(0.,p.y)+.4*vein;
   float line=1.-smoothstep(.0,.14,abs(vein));
   float lum=dot(diffuseColor.rgb,vec3(.23,.62,.15));
   vec3 glaze=mix(vec3(.025,.27,.48),vec3(.66,.96,1.),.25+lum*.7+vein*.09+line*.21);
   diffuseColor.rgb=mix(diffuseColor.rgb,glaze,smoothstep(-.52,.92,frost));
   diffuseColor.rgb+=vec3(.36,.91,1.)*(1.-smoothstep(.0,.77,abs(frost)));
  `)
 }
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
 const avalanche=new T.InstancedMesh(port.children.at(-1).geometry,port.children.at(-1).material,40)
 avalanche.frustumCulled=false;group.add(avalanche)
 const o=new T.Object3D(),tint=new T.Color()
 const rock=port.children.at(-1).geometry.clone()
 const ridges=new T.InstancedMesh(rock,port.children.at(-1).material.clone(),360)
 const spray=new T.InstancedMesh(rock,new T.MeshBasicMaterial({color:0xdafbff}),280)
 for(const m of [ridges,spray]){m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(m)}
 const data=[]
 ridges.setColorAt(0,tint)
 for(let i=0;i<360;i++){
  const coast=i<216,side=i%2===0?1:-1
  let x,z,h,w
  if(coast){
   const ship=ships[Math.floor(i/54)],u=(i%54)/53-.5
   x=ship.position.x+Math.sin(ship.rotation.y)*u*23+side*(3.8-2.4*u*u)
   z=ship.position.z+u*23;h=.86+1.69*Math.sin(i*31.5)**2;w=.55+Math.sin(13*i)**2
  }else{
   const u=(i-216)/144
   x=13.8+side*(5.8+1.42*Math.sin(i*7))
   z=-3.1-20*u;h=6+11*Math.sin(i*16)**2;w=.7+1.05*Math.cos(i*9)**2
  }
  data.push({x,z,h,w,side,coast,dist:Math.hypot(x-1.8,z)})

 }
 let active=false,lastRadius=-1
 return t=>{
  if(t<0){
   if(active)for(const m of ships)m.material=original
   lastRadius=-1;radius.value=-1;group.visible=active=false;return
  }
  if(!active)for(const m of ships)m.material=ice
  group.visible=active=true
  shelf.position.y=-.962-.21*S(t,8,9)
  const r=radius.value=freezeRadius(t)
  for(let i=0;i<ships.length;i++){
   const m=ships[i],stop=7.04+(Math.hypot(m.position.x-1.8,m.position.z)-2)/7.6
   const k=Math.min(t,stop)
   m.position.y=.23*Math.sin(k*2+i)+.48*S(t,stop-.15,stop+.32)
   m.rotation.z=.075*Math.sin(k*1.6+i)+(i%2?.12:-.12)*S(t,stop-.22,stop+.44)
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
  avalanche.visible=t>18.3&&t<23.2
  if(avalanche.visible){
   let total=0
   for(let i=0;i<40;i++){
    const u=t-18.35-i*.065
    if(u<=0||u>=2.18)continue
    const side=i%2?1:-1,h=1.1+2.1*Math.sin(i*4)**2
    const flight=S(u,0,.98),fall=S(u,.69,2.16)
    o.position.set(13.7+side*(6.8-5.6*flight+3*fall),.2+flight*(7+7*Math.sin(i)**2)-fall*17,-.43*i+Math.sin(i*7)*2)
    o.scale.set(h*.6,h,h*.78).multiplyScalar(S(u,0,.24)*(1-S(u,1.68,2.18)))
    o.rotation.set(i+u*3,5*i+u*2,side*u*4)
    o.updateMatrix();avalanche.setMatrixAt(total++,o.matrix)
   }
   avalanche.count=total;avalanche.instanceMatrix.needsUpdate=true
  }
  let n=0
  for(let i=0;i<280&&((t>=7.04&&t<16)||t>=strike);i++){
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
