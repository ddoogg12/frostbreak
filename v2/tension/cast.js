import * as T from 'three'
const S=T.MathUtils.smoothstep
export function unpackCast(bytes){
 const frames=[]
 let i=0
 while(i<bytes.byteLength){
  const [n,m]=new Uint16Array(bytes,i,2);i+=4
  const v=new Int16Array(bytes,i,n*3);i+=6*n
  const index=new Uint16Array(bytes,i,m*3);i+=6*m
  const vel=new Int8Array(bytes,i,n*3);i+=3*n+n%2
  frames.push({v,index,vel})
 }
 if(frames.length!==88||i!==bytes.byteLength)throw Error('Broken magma cache')
 return frames
}
function surface(root,frames,arm){
 const geo=new T.BufferGeometry()
 const n=Math.max(...frames.map(f=>f.v.length)),m=Math.max(...frames.map(f=>f.index.length))
 const dyn=(a,k)=>new T.BufferAttribute(a,k).setUsage(T.DynamicDrawUsage)
 const pos=dyn(new Int16Array(n),3),speed=dyn(new Int8Array(n),3),idx=dyn(new Uint16Array(m),1)
 geo.setAttribute('position',pos);geo.setAttribute('velocity',speed);geo.setIndex(idx)
 const state=dyn(new Uint8Array(n/3*2),2),lag=dyn(new Uint8Array(n),3)
 if(!arm){geo.setAttribute('thermal',state);geo.setAttribute('lag',lag)}
 const uniforms={sub:{value:0},age:{value:0},span:{value:new T.Vector3()},origin:{value:new T.Vector3()},glove:{value:new T.Matrix4()},strength:{value:1}}
 const mat=new T.ShaderMaterial({uniforms,defines:arm?{ARM:1}:{},side:T.FrontSide,
 vertexShader:`
 #ifndef ARM
 attribute vec2 thermal;attribute vec3 lag;varying vec2 skin;
 #endif
 attribute vec3 velocity;uniform float sub,strength;uniform vec3 span,origin;uniform mat4 glove;
 varying vec3 localP,worldP;
 void main(){
 #ifdef ARM
  vec3 p=position/14000.+velocity*(sub/950.);
  vec3 N=normalize(span);
  vec3 B=normalize(cross(N,vec3(.07,1.,.02)));
  vec3 upper=origin+span*p.x+(cross(B,N)*p.y+B*p.z)*.59;
  vec3 hand=(glove*vec4(p,1.)).xyz;
  worldP=mix(upper,hand,smoothstep(-.12,.18,p.x));
  worldP=mix(origin+span*min(p.x,0.),worldP,strength);
  localP=p*2.5;
 #else
  skin=thermal/255.;
  vec3 p=position/4800.+velocity*(sub/450.)+(lag-128.)/800.;
  worldP=(modelMatrix*vec4(p,1.)).xyz;
  localP=p*1.76;
 #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(worldP,1.);
 }`,
 fragmentShader:`
 #ifndef ARM
 varying vec2 skin;
 #endif
 varying vec3 worldP,localP;uniform float age;
 float field(vec3 p){return dot(sin(p),cos(p.yzx));}
 void main(){
  vec3 v=normalize(cameraPosition-worldP);
  vec3 n=normalize(cross(dFdx(worldP),dFdy(worldP)));
  float rim=1.-clamp(dot(v,n),0.,1.);
  vec3 p=localP*vec3(3.1,4.2,3.6);
 #ifdef ARM
  p.x-=age*4.;
 #else
  p.z-=age*6.;
 #endif
  p+=.51*sin(1.2*p.zxy+age*2.)+.18*sin(3.*p.yzx-age);
  p+=.13*sin(5.1*p.zxy+sin(p.yzx*4.4+age*2.));
  float grit=field(p*7.3)+.6*field(p*16.);
  float grain=abs(field(p)+.32*field(p*2.8)+.1*field(p*6.));
  float heat=1.-smoothstep(.05,1.54,grain);
  vec3 c=mix(vec3(.087,.005,.001),vec3(1.,.059,.002),smoothstep(.065,.43,heat));
  c=mix(c,vec3(1.36,.63,.055),smoothstep(.67,1.,heat));
  c*=.87+.078*grit+.09*max(dot(n,vec3(.57,.79,.22)),0.);
  c+=vec3(.93,.53,.08)*smoothstep(.948,.998,heat)*(.5+.19*grit);
  c+=vec3(.62,.18,.008)*rim*rim+vec3(.93,.54,.32)*pow(max(dot(n,normalize(v+vec3(.41,.85,.34))),0.),16.);
 #ifndef ARM
  vec3 rock=localP*4.3;
  vec3 axis=rock*1.93+.16*sin(rock.zxy*4.);
  float split=abs(field(axis)+.17*field(axis*2.1));
  split=min(split,abs(field(axis.zxy*1.73+1.6))*1.55);
  float chill=smoothstep(.04,.41,skin.x)*smoothstep(2.06,2.27,age);
  float open=smoothstep(2.32,2.66,age)*(.48+.72*skin.y);
  float crack=1.-smoothstep(.013,.035+.55*open,split);
  vec3 basalt=vec3(.057,.047,.053)*(.75+.24*grit+.4*n.y)+vec3(.18,.16,.16)*rim*rim;
  c=mix(c,basalt,chill*.98);
  c+=chill*crack*vec3(1.64,.17+.48*open,.014);
  c+=chill*vec3(.43,.036,.003)*exp(-split*2.1)*open;
 #endif
  gl_FragColor=vec4(c,1.);
 }`})
 const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;mesh.visible=false;root.add(mesh)
 let last=-1
 function upload(attr,src){
  attr.array.set(src);attr.clearUpdateRanges();attr.addUpdateRange(0,src.length);attr.needsUpdate=true
 }
 function draw(frame,t){
  const k=Math.min(frames.length-1,Math.max(0,Math.round(frame)))
  uniforms.age.value=t;uniforms.sub.value=T.MathUtils.clamp(frame-k,-.5,.5)
  if(last===k)return
  last=k
  const f=frames[k];if(!arm){upload(state,f.skin);upload(lag,f.lag)}upload(pos,f.v);upload(speed,f.vel);upload(idx,f.index);geo.setDrawRange(0,f.index.length)
 }
 return {mesh,uniforms,draw}
}
export function coat(frames,buffer){
 const a=new Uint8Array(buffer)
 let offset=0
 for(const f of frames.slice(52)){
  const n=f.v.length/3
  f.skin=new Uint8Array(2*n);f.lag=new Uint8Array(n*3)
  for(let j=0;j<n;j++,offset+=5){
   f.skin[j*2]=a[offset];f.skin[j*2+1]=a[offset+1]
   for(let i=0;i<3;i++)f.lag[3*j+i]=a[offset+2+i]??128
  }
 }
 if(offset!==a.length)throw Error('Invalid basalt cache')
 return frames
}
export function castLiquid(group,red,fist,bytes,crust){
 const frames=coat(unpackCast(bytes),crust),arm=surface(group,frames.slice(0,52),true),splash=surface(group,frames.slice(52),false)
 const scatter=breakup(group,frames.slice(52))
 const elbow=red.getObjectByName('ElbowR'),u=arm.uniforms
 return (active,t,battle)=>{
  const dt=t-2.04
  arm.mesh.visible=active&&t>.25&&t<2.29
  splash.mesh.visible=active&&dt>-.048&&dt<1.24
  scatter(active?dt:-1,battle)
  if(arm.mesh.visible){
   elbow.getWorldPosition(u.span.value)
   u.span.value.subVectors(fist.position,u.span.value)
   u.origin.value.copy(fist.position)
   fist.updateMatrixWorld(true);u.glove.value.copy(fist.matrixWorld)
   u.strength.value=S(t,.25,.43)*(1-S(t,2.07,2.29))
   arm.draw((t-.25)*27.9,t)
  }
  if(splash.mesh.visible){
   splash.draw(dt*30+3,t)
   splash.mesh.position.set(2.42,2.8,.33)
   splash.mesh.rotation.y=battle?-.047:-.04
   const s=S(dt,-.048,.048)*(battle?1-.75*S(dt,.23,.58):1)
   splash.mesh.position.y-=8*S(dt,.85,1.24)
   splash.mesh.scale.set(1.85*s,1.72*s,(battle?1.85:1.37)*s)
  }
 }
}

// Use the outer edge of the liquid sheet to seed a single batch of satellite droplets.
function breakup(root,frames){
 const drops=[],o=new T.Object3D(),v=new T.Vector3(),axis=new T.Vector3(0,1,0)
 let seed=35
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 for(let i=6;i<23;i++){
  const {v:p,skin}=frames[i]
  for(let j=0;j<7;j++){
   const a=random()*6.283,dx=Math.cos(a),dy=Math.sin(a)
   let k=0,best=-Infinity
   for(let m=3*j;m<p.length;m+=21){
    const score=skin[m/3*2+1]*28+dx*p[m]+dy*p[m+1]+(1.2+random()*.42)*p[m+2]
    if(score>best){best=score;k=m}
   }
   drops.push({t:(i-3+random())/30,x:p[k]/4800,y:p[k+1]/4800,z:p[k+2]/4800,
    dx:dx*(.65+random()*1.57)-.95,dy:dy*(.44+random()*1.55)+1.33,dz:4.5+random()*4.2,
    size:.012+.054*random()**2,life:.18+.26*random()})
  }
 }
 const blobs=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:0xff4a05,emissive:0xff3202,roughness:.25}),drops.length)
 blobs.frustumCulled=false;blobs.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(blobs)
 return (time,battle)=>{
  blobs.visible=time>.1&&time<1.13
  if(!blobs.visible)return
  blobs.position.set(2.42,2.8,.33);blobs.rotation.y=battle?-.047:-.04;blobs.scale.set(1.85,1.72,battle?1.85:1.37)
  let n=0
  for(const d of drops){
   const t=time-d.t
   if(t<=0||t>=d.life)continue
   const r=d.size*Math.sin(Math.PI*t/d.life)**.6
   o.position.set(d.x+t*d.dx,d.y+t*(d.dy-5.3*t),d.z+t*d.dz)
   o.quaternion.setFromUnitVectors(axis,v.set(d.dx,d.dy-10.6*t,d.dz).normalize())
   o.scale.set(r,r*(2.7-1.62*t/d.life),r)
   o.updateMatrix();blobs.setMatrixAt(n++,o.matrix)
  }
  blobs.count=n;blobs.instanceMatrix.needsUpdate=n>0
 }
}
