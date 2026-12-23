import * as T from 'three'
import {windshield} from './lens.js'
const S=T.MathUtils.smoothstep
export function unpackWater(buffer){
 const words=new Uint16Array(buffer),frames=[]
 let offset=0
 while(offset<words.length){
  const n=words[offset++],faces=words[offset++]
  const vertices=new Int16Array(buffer,offset*2,n*3);offset+=3*n
  const indices=new Uint16Array(buffer,offset*2,faces*3);offset+=3*faces
  frames.push({vertices,indices})
 }
 if(frames.length!==66)throw Error('Incomplete water cache')
 return frames
}
export async function waterFX(scene){
 const raw=atob('BREAKERDATA'),data=new Uint8Array(raw.length)
 for(let i=0;i<data.length;i++)data[i]=raw.charCodeAt(i)
 const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))
 const frames=unpackWater(await new Response(stream).arrayBuffer())
 const drops=windshield(scene)
 const time={value:0}
 const texels=new Uint8Array(128*128)
 for(let k=0;k<texels.length;k++)texels[k]=255*((Math.sin(k*45.943)*1728.37%1+1)%1)
 const grain=new T.DataTexture(texels,128,128,T.RedFormat)
 grain.wrapS=grain.wrapT=T.RepeatWrapping
 grain.magFilter=T.LinearFilter;grain.minFilter=T.LinearMipmapLinearFilter;grain.generateMipmaps=true;grain.needsUpdate=true
 const material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{time,grain:{value:grain}},
 vertexShader:`
 varying vec3 w,N; varying float h;
 void main(){
   vec4 point=modelMatrix*vec4(position,1.);
   w=point.xyz;N=normalize(normalMatrix*normal);h=position.z;
   gl_Position=projectionMatrix*viewMatrix*point;
 }`,
 fragmentShader:`
 varying vec3 w,N;varying float h;uniform float time;uniform sampler2D grain;
 float turbulence(vec2 p){
  float a=texture2D(grain,p).r;
  float b=texture2D(grain,2.16*p+.006*a).r;
  return .42*a+.29*b+.19*texture2D(grain,5.2*p+.013*b).r+.1*texture2D(grain,12.3*p).r;
 }
 void main(){
  vec2 uv=vec2(w.x+.77*w.z,w.y-time*9.+.45*w.z);
  float a=turbulence(uv*vec2(.037,.012));
  float b=turbulence((uv.yx+.48*a)*.047);
  float fizz=texture2D(grain,uv*.24+.07*b).r;
  vec3 v=normalize((viewMatrix*vec4(cameraPosition-w,0.)).xyz);
  vec3 n=normalize(N+vec3(a-.5,b-.5,.17*(fizz-.5))*1.44);
  float edge=pow(1.-abs(dot(n,v)),2.);
  float froth=smoothstep(.53,.83,.33*edge+.064*h+.67*a+.43*b+.14*fizz-.185);
  float spec=pow(abs(dot(n,normalize(v+vec3(.35,.69,.18)))),32.);
  vec3 water=mix(vec3(.005,.103,.19),vec3(.11,.71,.82),.34+.27*n.y+.64*(a-.3));
  vec3 col=mix(water,vec3(.89,.98,1.),froth)+.46*edge+vec3(.96,.99,1.)*spec;
  gl_FragColor=vec4(col,1.);
 }`})
 // Reuse vertex and index storage. The topology can change on every FLIP frame.
 function surface(){
  const geo=new T.BufferGeometry()
  const pos=new T.BufferAttribute(new Float32Array(12000),3).setUsage(T.DynamicDrawUsage)
  const idx=new T.BufferAttribute(new Uint16Array(24000),1).setUsage(T.DynamicDrawUsage)
  geo.setAttribute('normal',new T.BufferAttribute(new Float32Array(12000),3));geo.setAttribute('position',pos);geo.setIndex(idx)
  const mesh=new T.Mesh(geo,material)
  mesh.frustumCulled=false;mesh.rotation.x=-Math.PI/2;scene.add(mesh)
  let last=-1
  return (i,x,z,width,height)=>{
   mesh.visible=height>.025&&i>=0&&i<frames.length
   if(!mesh.visible)return
   mesh.scale.set(width,width,height);mesh.position.set(x,-1.12-.058*height-.42*(1-S(height,0,1)),z)
   if(i===last)return
   last=i
   const {vertices,indices}=frames[i]
   for(let k=0;k<vertices.length;k++)pos.array[k]=vertices[k]/2400
   pos.count=vertices.length/3;idx.array.set(indices);idx.count=indices.length
   pos.needsUpdate=idx.needsUpdate=true
   geo.setDrawRange(0,indices.length)
   geo.attributes.normal.count=pos.count;geo.computeVertexNormals()
  }
 }
 const main=surface(),curl=surface(),wake=surface()
 const mist=new T.BufferGeometry(),seed=new Float32Array(3080*3)
 for(let i=0;i<seed.length;i++){const r=1234*Math.sin(i*7.832+.82);seed[i]=r-Math.floor(r)}
 mist.setAttribute('position',new T.BufferAttribute(seed,3))
 const spindrift=new T.Points(mist,new T.ShaderMaterial({uniforms:{time},transparent:true,depthWrite:false,
 vertexShader:`
 uniform float time;varying float fade;
 void main(){
  bool first=time<16.;
  bool aft=time>17.73;
  float t=time-(first?14.94:aft?17.73:16.61)-position.z*(first?.14:.57);
  float a=position.x*6.283, speed=position.y;
  float r=(first?1.3:1.7)+t*(4.+speed*7.);
  vec3 w=first?vec3(6.,-1.1,14.6):aft?vec3(-8.3,-1.1,44.7):vec3(-5.8,-1.1,29.5);
  w+=vec3(r*cos(a)+t*t*1.8,t*((first?11.:25.)-speed*10.-14.*t),r*sin(a));
  vec4 v=viewMatrix*vec4(w,1.);
  fade=smoothstep(0.,.06,t)*(1.-smoothstep(.27,1.22,t))*smoothstep(-1.1,.3,w.y)*smoothstep(.3,2.,-v.z);
  gl_PointSize=clamp((7.+position.z*(aft?125.:50.))/max(.5,-v.z),1.,22.);
  gl_Position=projectionMatrix*v;
 }`,
 fragmentShader:`varying float fade;void main(){
 float r=length(gl_PointCoord-.5);
 gl_FragColor=vec4(.83,.96,1.,fade*(1.-smoothstep(.12,.5,r))*.83);}`}))
 spindrift.frustumCulled=false;scene.add(spindrift)
 return (t,speed)=>{
  time.value=t
  const entry=t>=14.92&&t<15.12,jet=t>=16.72&&t<18.25
  const trailing=t-17.68
  spindrift.visible=entry||jet||trailing>=0&&trailing<1.25
  if(trailing>=0&&trailing<1.3)wake(14+Math.floor(trailing*37),-8.3,44.7,2.55,4.9*S(trailing,0,.18)*(1-S(trailing,.84,1.29)))
  else wake(-1)
  if(entry){
   main(Math.floor((t-14.92)*68),6,14.6,2.28,2.75*S(t,14.92,14.99))
   curl(-1)
  }else if(jet){
   const u=t-16.72
   main(14+Math.floor(5+u*30),-5.8,29.5,2.82,5.7*(1-S(u,1.23,1.55)))
   curl(u<1.32?14+Math.floor(2+u*34):-1,.88,27.6,1.8,2.51*(1-S(u,.92,1.34)))
  }else{main(-1);curl(-1)}
  drops(t,speed)
 }
}
