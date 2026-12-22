const crater39=(()=>{
 const environment=group(scene),eruption=group(environment),gorge=group(environment),lens=new T.PerspectiveCamera()
 const curve=[
 [3140,X(3140),12],[3160,X(3160),12],[3195,17,17],[3220,12,19],[3252,7,9],
 [3273,13,7],[3297,29,16],[3324,42,30],[3358,73,39],[3394,93,26],
 [3425,94,6.2],[3455,85,.95],[3487,60,1.75],[3515,44,1.1],[3538,40,4.1],
 [3569,32,31],[3605,4,57],[3630,-23,43],[3652,-29,16],
 [3677,-14,5.8],[3693,-2,6.5],[3715,2,18],[3748,23,37],
 [3781,43,25],[3812,49,8],[3842,40,4.8],[3877,29,12],
 [3917,17,31],[3945,5,26],[3979,-3,12],[4004,-12,6],
 [4029,-24,8.5],[4066,-30,19],[4100,-17,27],[4140,-14,11],[4163,-16,5.9],
 [4186,-16,5],[4201,-16,3.4],[4240,-16,3.4]]
 function path(s){
 let i=1
 while(i<curve.length-3&&s>curve[i+1][0])i++
 const a=curve[i-1],b=curve[i],c=curve[i+1],d=curve[i+2],width=c[0]-b[0],u=clamp((s-b[0])/width)
 function at(n){
 const p=(c[n]-a[n])/(c[0]-a[0]),q=(d[n]-b[n])/(d[0]-b[0])
 return b[n]+(c[n]-b[n])*u*u*(3-2*u)+width*u*(1-u)*(p*(1-u)-q*u)
 }
 return V(at(1),at(2),-s)
 }
 const fissure=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{grain:{value:grain},t:coastAge,haze:{value:scene.fog.color}},
 vertexShader:`
 uniform float t;varying vec3 w;varying float across;
 void main(){
 w=position;
 across=uv.x;
 w.y+=.25*sin(w.z*.41+t*2.+w.x*.23)+.16*cos(w.x*.63-t*3.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);
 }`,
 fragmentShader:noiseCode+`
 uniform vec3 haze;uniform float t;varying vec3 w;varying float across;
 void main(){
 vec2 p=vec2(w.x*.23+w.z*.085, w.z*.205-t*.9);
 float drift=mist(p*.47+vec2(0.,-.54*t));
 p.x+=2.3*drift;
 vec2 shear=vec2(mist(p*.62),mist(p*.7+8.));
 vec2 u=p+1.87*shear;
 float islands=mist(u*.65+vec2(.21*t,-.45*t));
 float pore=mist(u*2.4);
 float shadow=abs(across-.5);
 float crust=smoothstep(.49,.575,islands+.13*(pore-.5)+.09*shadow);
 float fiss=1.-smoothstep(.005,.033,abs(.515-mist(u*1.55)));
 float ember=smoothstep(.41,.69,pore)*.65+drift*.41;
 vec3 coal=mix(vec3(.019,.008,.012),vec3(.17,.038,.015),pore*pore);
 vec3 magma=vec3(1.29,.013,.002)+vec3(.86,.79,.046)*pow(ember,3.8)+vec3(.92,.31,.007)*pow(fiss,3.);
 vec3 color=mix(magma,coal,crust*(1.-.72*fiss));
 color*=1.-smoothstep(.27,.5,shadow)*.91;
 float d=length(w-cameraPosition);
 color=mix(color,haze,smoothstep(50.,230.,d));
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`})
 const strip=new T.PlaneGeometry(1,1,18,112)
 function bed(s){return path(clamp(s,3375,3577)).x}
 for(let i=0;i<strip.attributes.position.count;i++){
 const u=strip.attributes.uv.getX(i),v=strip.attributes.uv.getY(i),z=3345+v*275
 strip.attributes.position.setXYZ(i,bed(z)+(u-.5)*62,-2.29-11*(1-pass35(z,3345,3390,3574,3620)),-z)
 }
 mesh(gorge,strip,fissure)
 const rocks=[]
 function crag(x,y,z,w,h,d,r=0){
 const j=rocks.length
 const o=mesh(gorge,spires[j%5],basaltMat,x,y,-z)
 o.scale.set(w,h,d);o.rotation.set(.031*sin(z),z*.78,r,'ZYX');rocks.push(o)
 return o
 }
 for(let j=0;j<26;j++){
 const z=3350+j*10.6
 for(const k of [-1,1]){
 const x=bed(z)+k*(27+3.2*cos(j*5.4+k))
 const border=pass35(z,3350,3408,3513,3570)
 const height=11+border*(22+31*sin(j*43.68+2*k)**2)
 crag(x,-9,z,10+3*sin(j),height,12,-k*.075)
 crag(x+k*17,-10,z,16,height*1.22,18,k*.13)
 if(border>.7)crag(x-k*10,-7,z+3,6,10+12*cos(j*31)**2,8,k*.07)
 }
 }
 // Broken stone bridges. A curved underside leaves a clear tunnel above the molten stream.
 for(const [z,ceiling] of [[3456,14.2],[3518,12.3]]){
 const center=bed(z)
 for(let k of [-1,1]){
 crag(center+k*17,-7,z,10,42,12,k*.2)
 for(let j=0;j<5;j++){
 const v=j*.2
 const column=mesh(gorge,cliffs[(j+3)%9],basaltMat,center+k*(2+15*v),ceiling+7-6*v*v,-z+sin(j*5+k))
 column.rotation.z=k*(1.5-.72*v);column.scale.set(8,6.1,8)
 }
 }
 }
 // Pyroclastic fragments, incandescent particles and steam are shared by every vent.
 const dummy=new T.Object3D(),paint=new T.Color()
 function batch(geo,mat,n){
 const o=new T.InstancedMesh(geo,mat,n);o.frustumCulled=false;o.count=0;eruption.add(o);o.instanceMatrix.setUsage(T.DynamicDrawUsage);return o
 }
 const embers=batch(rock,new T.MeshBasicMaterial(),1800)
 const debris=batch(rock,new T.MeshStandardMaterial({roughness:.86}),320)
 const glow=batch(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),540)
 const smoke=batch(new T.PlaneGeometry(1,1),new T.MeshLambertMaterial({map:cloudMap,transparent:true,depthWrite:false,opacity:.72}),400)
 const batches=[embers,debris,glow,smoke]
 const snow58=batch(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.23,metalness:.15,flatShading:true}),170)
 const oak58=batch(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.78}),240)
 batches.push(snow58,oak58)
 const bursts58=[
  [3299,21,25,-3326,[[19,4,61,-3291],[25,8,66,-3302],[32,19,69,-3314],[39,35,68,-3328]]],
  [3629,-40,8,-3672,[[10,-45,25,-3642],[16,-46,18,-3647],[22,-39,12,-3653]]],
  [3684,34,8,-3727,[[10,7,20,-3697],[16,13,21,-3703]]],
  [3749,22,7,-3788,[[10,29,25,-3762],[17,25,17,-3768]]],
  [3798,62,8,-3840,[[10,44,35,-3810]]]
 ]
  // Mantaflow FLIP. Each field contains 24 successive closed meshes rasterized
 // into 80^3 cells. Decode only the two frames surrounding the current time.
 const impact61=(()=>{
const data=[];for(let i=0;i<2;i++)stream128.bind("hit"+i,b=>data[i]=new Uint8Array(b))
  const cache=[0,1].map(()=>{
   const m=new T.Data3DTexture(new Uint8Array(512000),80,80,80)
   m.format=T.RedFormat;m.minFilter=m.magFilter=T.LinearFilter;m.unpackAlignment=1
   return m
  })
  function sample(k,i){
   const tex=cache[i&1],key=24*k+i
   if(tex.userData.frame!==key){
    const out=tex.image.data;let l=0
    for(let j=i*64000;j<(i+1)*64000;j++){
     const b=data[k]?.[j]??0
     for(let h=0;h<8;h++)out[l++]=(b>>h&1)*255
    }
    tex.needsUpdate=true;tex.userData.frame=key
   }
   return tex
  }
  const u={grain:{value:grain},A:{value:cache[0]},B:{value:cache[1]},mixT:{value:0},age:{value:0},fade:{value:1}}
  const palette=`
  vec3 molten61(vec2 uv,vec3 n,vec3 eye,float heat){
   vec2 warp=vec2(mist(uv*.62),mist(uv*.71+19.));
   uv+=1.84*warp;
   float fine=mist(uv*4.9);
   float x=mist(uv)*.78+fine*.22;
   float fissure=exp(-abs(x-.447)*59.);
   float crust=smoothstep(.37,.52,x+.119*heat-.075);
   float core=smoothstep(.49,.78,x+.079*heat);
   float fres=pow(clamp(1.-abs(dot(n,eye)),0.,1.),2.);
   float spec=pow(max(0.,dot(n,normalize(eye+vec3(-.34,.83,.28)))),27.);
   vec3 c=mix(vec3(.023,.006,.009)+fine*vec3(.107,.024,.022),vec3(1.,.01,.001),crust);
   c+=vec3(.72,.345,.031)*core+vec3(.89,.132,.008)*fissure;
   return c+vec3(.63,.063,.002)*fres+vec3(1.,.82,.45)*spec;
  }`
  const box61=new T.Mesh(cube,new T.ShaderMaterial({
   side:T.BackSide,uniforms:u,
   vertexShader:`varying vec3 P,O;
   void main(){P=position;O=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:noiseCode+palette+`
    uniform highp sampler3D A,B;
    uniform mat4 modelViewMatrix,projectionMatrix;
    uniform float mixT,age,fade;
    varying vec3 P,O;
    float density(vec3 p){vec3 q=vec3(p.x,-p.z,p.y)+.5;return mix(texture(A,q).r,texture(B,q).r,mixT);}
    void main(){
     vec3 ray=normalize(P-O),inv=1./ray;
     vec3 bound=min((-.499-O)*inv,(.499-O)*inv);
     float t=max(.001,max(bound.x,max(bound.y,bound.z))),end=length(P-O);
     float cut=.34+fade*.66;
     bool hit=false;
     for(int i=0;i<83;i++){
      if(t>end)break;
      if(density(O+t*ray)>cut){hit=true;break;}
      t+=.019;
     }
     if(!hit)discard;
     for(int j=0;j<4;j++)t+=(density(O+t*ray)>cut?-1.:1.)*.0095*exp2(-float(j));
     vec3 p=O+t*ray,e=vec3(.016,0.,0.);
     vec3 n=normalize(vec3(density(p-e)-density(p+e),density(p-e.yxz)-density(p+e.yxz),density(p-e.yzx)-density(p+e.yzx))-.14*ray);
     vec2 st=(p.xy+vec2(.41,.58)*p.z)*10.+vec2(.035,-.058)*age;
     float edge=mist(st*.69);
     if(edge<fade)discard;
     vec3 c=molten61(st,n,-ray,1.-age*.034);
     vec4 clip=projectionMatrix*modelViewMatrix*vec4(p,1.);
     gl_FragDepth=.5+.5*clip.z/clip.w;
     gl_FragColor=vec4(c,1.);
    }`
  }))
  box61.visible=false;environment.add(box61)
  const spray61=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.ShaderMaterial({
   uniforms:u,
   vertexShader:`varying vec3 N,Q,E; varying float H;
   void main(){
    mat3 m=mat3(instanceMatrix);
    N=normalMatrix*m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
    vec3 q=position;
    float seed=instanceColor.x*41.;
    q.xz*=.74-.38*q.y+.14*sin(seed+q.y*8.);
    q.x+=.18*sin(seed+q.y*4.);
    q.z+=.14*sin(seed*3.+q.y*6.);
    vec4 p=modelViewMatrix*instanceMatrix*vec4(q,1.);
    Q=position;E=-p.xyz;H=instanceColor.x;gl_Position=projectionMatrix*p;
   }`,
   fragmentShader:noiseCode+palette+`varying vec3 N,Q,E;varying float H;uniform float age;
   void main(){
    vec2 uv=(Q.xy+.47*Q.z)*1.42+vec2(17.*H,age*.072);
    vec3 col=molten61(uv,normalize(N),normalize(E),H);
    gl_FragColor=vec4(col*vec3(1.,.41,.33)+H*vec3(.28,.018,.001),1.);
   }`
  }),540)
  spray61.frustumCulled=false;spray61.visible=false;spray61.count=0
  spray61.setColorAt(0,new T.Color(1,0,0));environment.add(spray61)
  const d=new T.Object3D(),Y61=V(0,1,0),vel=V(),color=new T.Color()
  const paths=bursts58.map(([at,x,y,z,arc],index)=>{
   const list=[],wood=index>0
   // The long-range ejecta leave the simulated volume on ballistic paths.
   const targets=arc.slice()
   for(let j=0;j<4;j++){
    const span=(wood?11:16)+j*5
    targets.push([span,X(at+span),rideHeight(at+span)+1.4,-at-span])
   }
   for(let i=0;i<targets.length;i++){
    const [span,tx,ty,tz]=targets[i]
    for(let j=0;j<31;j++){
     const seed=(j*2.39996+i*7.7+index*5.45),l=1.4+2.1*sin(seed*8)**2
     const p=V(x+3*cos(seed),y+1.7*sin(seed),z+2*sin(seed*3))
     const r=.11+j*.181,D=span-l+.75*sin(seed*9)
     const v=V(tx+r*cos(seed),ty+.86*r*sin(seed),tz+2*cos(seed*4)).sub(p).multiplyScalar(1/D)
     v.y+=.031*D
     list.push({p,v,l,r:j%6===0?.245+.21*sin(seed)**2:.044+.13*cos(seed*9)**4,seed,end:span+5})
    }
   }
   for(let j=0;j<208;j++){
    const a=2.4*j,k=.6+1.74*sin(j*7)**4
    const p=V(x+4*cos(a),y+1.9*sin(a*5),z+3*sin(a))
    const v=wood?V(k*cos(a),.76+2.35*sin(a*13)**2,k*sin(a)):V(k*cos(a),.86+k*sin(a),.56+1.83*cos(7*a)**2)
    list.push({p,v,l:1.1+4*sin(a*.7)**2,r:.06+.54*sin(a*12)**8,seed:a,end:23+8*cos(a)**2})
   }
   return list
  })
  return function(s){
   const index=bursts58.findIndex(b=>s>=b[0]&&s<b[0]+46)
   box61.visible=spray61.visible=false
   if(index<0)return
   const [start,x,y,z]=bursts58[index],t=s-start,k=index?1:0
   u.age.value=t
   if(t<24){
    const frame=Math.min(22.999,t*1.05),i=Math.floor(frame)
    u.A.value=sample(k,i);u.B.value=sample(k,i+1);u.mixT.value=frame-i
    u.fade.value=hill((t-15)/9)
    const size=hill(t/2.8)*(k?34:46)
    box61.visible=size>.2
    box61.position.set(x,y+(k?size*.34:0),z+(k?0:2.5))
    box61.rotation.y=k?.33*sin(index*8):-.19
    box61.scale.set(size,size*(k?1.58:1.12),size)
   }
   spray61.count=0
   const list=paths[index]
   for(let i=0;i<list.length;i++){
    const q=list[i],a=t-q.l
    if(a<=0||t>=q.end||phoneMode&&i%3===2)continue
    d.position.copy(q.p).addScaledVector(q.v,a);d.position.y-=.031*a*a
    visor63.parcel(d.position,q.r);vel.copy(q.v);vel.y-=.062*a
    const r=q.r*hill(a/1.6)*hill((q.end-t)/5)
    if(r<.005)continue
    d.scale.set(r,r*(1.27+.76*vel.length()+.31*sin(a*.85+q.seed)),r*.86)
    d.quaternion.setFromUnitVectors(Y61,vel.normalize());d.updateMatrix()
    spray61.setMatrixAt(spray61.count,d.matrix)
    spray61.setColorAt(spray61.count++,color.setRGB(.66+.33*sin(q.seed*4)**2-a*.017,0,0))
   }
   spray61.visible=!!spray61.count;spray61.instanceMatrix.needsUpdate=spray61.instanceColor.needsUpdate=true
  }
 })()

 const chips58=[]
 for(const [start,x,y,z,arc] of bursts58){
  const wood=start!==3299
  const aims=arc.slice()
  for(let l=0;l<3;l++){
   const span=(wood?12:16)+l*7,s=start+span
   for(let j=-2;j<=2;j++)aims.push([span,X(s)+j*4.9,rideHeight(s)+1.22,-s-1])
  }
  for(const [ix,[span,tx,ty,tz]] of aims.entries())for(let n=0;n<(ix<arc.length?7:1);n++){
   const seed=chips58.length*2.4
   const lag=1.5+2*sin(seed*4)**2,d=span-lag
   const origin=V(x+4*sin(seed),y+2*cos(seed),z+5*cos(seed*7))
   const target=V(tx+(n===0?.69:1.65*n)*cos(seed),ty+(n===0?.24:1.38*n)*sin(seed),tz+sin(seed)*n)
   const speed=target.sub(origin).multiplyScalar(1/d);speed.y+=.019*d
   const r=n?.24+.27*sin(seed*13)**2:.62+.19*sin(seed)**2
   chips58.push({start:start+lag,origin,speed,wood,r,seed,dim:wood?[.39*r,.61*r,3.61*r]:null})
  }
 }
 function fragments58(s){
  for(let i=0;i<chips58.length;i++){
   const o=chips58[i],elapsed=s-o.start
   if(elapsed<0||elapsed>100){o.epoch=null;continue}
   const rate=60*sectorSpeed(o.start)
   if(o.epoch==null||time<o.epoch)o.epoch=time-elapsed/rate
   const t=(time-o.epoch)*rate
   if(t>56)continue
   const p=dummy.position.copy(o.origin).addScaledVector(o.speed,t)
   p.y-=.019*t*t
   dummy.rotation.set(o.seed+.13*t,.23*t*cos(o.seed),o.seed*.1+t*.17)
   contact58.piece(1200+i,p,dummy.quaternion,environment,o.wood?o.r*1.86:o.r,o.dim,o.r**3*(o.wood?98:135),o.wood)
   const b=o.wood?oak58:snow58
   if(o.wood)dummy.scale.fromArray(o.dim)
   else dummy.scale.set(o.r*.91,o.r*1.17,o.r)
   dummy.scale.multiplyScalar(hill(t/2)*(1-hill((t-43)/13)))
   dummy.updateMatrix();b.setMatrixAt(b.count,dummy.matrix)
   b.setColorAt(b.count++,paint.setHex(o.wood?(i%2?0x753514:0xbf7845):i%2?0xb2e9ff:0x6dafdc))
  }
  for(let j=contact58.sparks.length-1;j>=0;j--){
   const a=contact58.sparks[j],u=time-a.t
   if(u>.51){contact58.sparks.splice(j,1);continue}
   const p=a.pos.clone().addScaledVector(a.vel,u);p.y-=12*u*u
   const r=a.r*(1-u/.51)
   add(a.wood?(j%3?debris:embers):snow58,a.wood?(j%3?0xa4602a:0xffab42):0xc6efff,p.x,p.y,p.z,r,2.32*r,r*.7,a.a+u*21)
  }
 }

 function add(o,c,x,y,z,w,h,d,spin){
 if(o.count>=o.instanceMatrix.count)return
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d)
 if(o===glow||o===smoke)dummy.quaternion.copy(cam.quaternion)
 else dummy.rotation.set(spin*.54,spin*.39,spin)
 dummy.updateMatrix();o.setMatrixAt(o.count,dummy.matrix);o.setColorAt(o.count++,paint.setHex(c))
 }
 function steam(x,y,z,power,seed){
 for(let j=0;j<20;j++){
 const t=(time*.39+j*.373+seed)%1
 const w=(5+9*t)*sin(t*PI)*power
 add(smoke,j%2?0x834537:0x543641,x+sin(j*18)*3*t+7*t*t,y+23*t,-z+4*t*cos(j*8),w,w*1.36,1,0)
 }
 }
 function spray(s){
 for(let j=0;j<11;j++){
 const z=3380+18*j
 if(s<z-132||s>z+19)continue
 const k=j%2?1:-1,x=bed(z)+k*(8+3.1*sin(j*11)),y=-2.24
 const wake=bellRide(s-z+12,22)
 add(glow,0xff3202,x,y+1,-z,17,12,1,0)
 if(j%2===0)steam(x+3*k,y,-0+z,.67,j)
 for(let f=0;f<46;f++){
 const a=(time*(.61+.28*sin(f*18)**2)+j*.39+f*.618)%1
 const lift=a*(1-a)*(15+28*wake+8*cos(f*131))
 const col=f%3?0xff7005:0xffcc55
 const w=(.07+.23*sin(f*24)**2)*sin(PI*a)
 const px=x+5.5*a*cos(j+f*12)-k*3*a,py=y+lift,pz=-z+5*a*sin(f)
 add(embers,col,px,py,pz,w,2.54*w,w,a*6)
 if(f%5===0)add(glow,0xff4404,px,py,pz,7*w,7*w,1,0)
 }
 }
 }
 const qUp=V(0,1,0)


















































































 // Wind carries the small glowing fragments behind the meteor. At 30 fps
 // the hot edge sweeps a short trail, with gravity curving the cooled end.
 const sparks49=batch(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.88}),384)
 batches.push(sparks49)
 const trail49=V(),shard49=V()
 function wake49(s,auto){
  if(s<3590||s>3844)return
  for(const [at,k] of near49){
   if(s<at-9||s>at+30)continue
   const eye=auto?path(at):V(X(at)+me.x,Y(at)+3.2,-at)
   for(let j=0;j<137;j++){
    const i=j+at,f=s-at+7-12*sin(43*i)**2
    if(f<0||f>23)continue
    const u=f/23,a=i*2.4,rad=.75+2.3*sin(i*7)**2
    const dx=-k*.41+cos(a)*.61,dy=.46*sin(a)-.41,dz=.42+.68*cos(1.72*i)
    shard49.set(eye.x+4.35*k+cos(a)*rad+dx*f,eye.y+4.93+sin(a)*rad+dy*f-.0085*f*f,eye.z-9-9*sin(21*i)**2+dz*f)
    trail49.set(dx,dy-.017*f,dz+1)
    const size=(.009+.021*cos(i*7)**2)*(1-u)*hill(f/1.51)
    if(size<.001)continue
    dummy.position.copy(shard49)
    dummy.scale.set(size,size*(5+13*sin(i*17)**2),size)
    dummy.quaternion.setFromUnitVectors(qUp,trail49.normalize())
    dummy.updateMatrix()
    const n=sparks49.count++
    sparks49.setMatrixAt(n,dummy.matrix)
    sparks49.setColorAt(n,paint.setRGB(1.64,.11+(.69-.54*u)*cos(i*1.3)**2,.02+.19*sin(3*i)**2))
    if(j%9===0)add(glow,0xff5c07,shard49.x,shard49.y,shard49.z,size*23,size*23,1,0)
   }
  }
 }

 const red49=createRedAdmiral(environment);detail49(red49);red49.drive70=acting70.red(red49)
 const left49=twin49(red49)


 const squad49=fleet49(environment),end49=finale49(environment)
 const dog49=magmaHound(environment),jaw49=dog49.getObjectByName('hinge')
 const hd49=hellhound49(dog49)
 const battle66=(()=>{
 const deck=part(environment,-105,17,-3971),origin=deck.position,world=(x,y,z)=>V(x,y,z).add(origin)
 deck.visible=false
 const oval=(p,c,x,y,z,w,h,d)=>solid(p,ball,c,x,y,z,w,h,d)
 const stone=part(deck,14,0,2)
 tube(stone,0x544344,61,64,26,0,-13,0,24)
 for(let i=-6;i<=6;i++)for(let j=-5;j<=5;j++){
 let x=i*9+4*(j%2),z=j*10
 if(x*x+z*z<3000)solid(stone,cube,[0x89716a,0x816961,0x786461][Math.abs(i+j)%3],x,-.17,z,8.94,.44,9.93)
 }
 for(let i=0;i<57;i++){
 let a=i*2.4,r=50+3*sin(i*31),h=1+3*cos(i*13)**4
 solid(stone,rock,0x443635,r*cos(a),0,r*sin(a)-12,h*1.7,h,h).rotation.z=i
 }
 combineRigid(stone)
 // The human arms give way to a continuous flaming leading edge and separate
 // primaries. Both wings then cup forward to make the moving guard.
 function morph69(host,rig){
 const u={grain:{value:grain},beat:{value:0},cup:{value:0},plunge:{value:0},spin:{value:0},width:{value:0},shock:{value:0}}
 const wings=part(host,0,3.51,0)
 const coords=[],index=[]
 for(let k of [-1,1])for(let j=0;j<42;j++){
  for(let m=0;m<=29;m++)for(let v=0;v<=6;v++){
   let n=coords.length/3
   coords.push(k*(j+1),m/29,v/3-1)
   if(m*v)index.push(n-8,n-7,n,n-8,n,n-1)
  }
 }
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));geo.setIndex(index)
 const mat=new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,vertexShader:`
 uniform float beat,cup,plunge,spin,width,shock;
 varying vec4 flow;
 void main(){
  float k=sign(position.x),j=abs(position.x)-1.,u=position.y,v=position.z;
  float layer=floor(j/21.),a=mod(j,21.)/20.,f=beat*5.6-u*4.-a*1.9;
  float flutter=sin(f*1.75+j*.9)+.43*cos(2.9*f+j);
  float bow=sin(u*3.1416),tip=pow(u,3.);
  float breadth=(.17+.28*bow+.054*sin(j*1.71))*(1.-tip)*v;
  float span=(1.98+3.32*sin(.65+2.43*a)+.26*sin(11.21*j))*(1.-.26*layer);
  float reach=u*span+.12*flutter*tip;
  vec3 rest=vec3(k*(.46+reach),.06+.89*bow+u*(2.1-3.11*a)+u*(.86+.31*u)*sin(f)+.22*flutter*u, .13+(.44-3.7*a)*u-.32*layer);
  rest.y+=breadth*(.77+.4*a);rest.z+=breadth*.79+.1*v*v*bow;
  float theta=k*1.5708-1.5708+spin*.52-2.37*u+(a-.5)*3.13*u;
  float r=.49+u*(1.53+.54*a+.21*sin(j*5.6))+.11*flutter*u+breadth;
  vec3 wheel=vec3(r*cos(theta),r*sin(theta),1.86-.137*r*r+.17*layer+.11*flutter);
  wheel.xy+=vec2(k*.52,0.)*(1.-u);
  wheel.z*=smoothstep(-.16,.29,u);
  wheel.z+=shock*(.5-u)*.63;
  vec3 p=mix(rest,wheel,cup*(.63+.37*smoothstep(.0,.4,u)));
  p.z-=plunge*.84*tip*(1.-cup);
  p.x*=width;p.y*=.62+.38*width;
  flow=vec4(v,u,j,k);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,fragmentShader:noiseCode+`
 uniform float beat,shock,cup;
 varying vec4 flow;
 void main(){
  float v=flow.x,u=flow.y,j=flow.z;
  vec2 p=vec2(v*1.43+j*4.,u*8.-beat*4.1);
  float tongue=mist(p+mist(p*.64)*2.);
  float wave=mist(p*.57+vec2(j*.33,beat*.66));
  float alpha=1.-abs(v+.48*(tongue-.49))+.69*(wave-.45)-.67*u*u;
  if(alpha<.07)discard;
  float core=sin(10.*u+3.*v-4.4*beat+j*.73+2.*tongue)*.11+.66*wave+.34*tongue;
  vec3 color=mix(vec3(.004,.29,.64),vec3(.014,1.,1.27),smoothstep(.07,.87,alpha+wave*.32));
  color+=vec3(.02,.18,.27)*smoothstep(.42,.78,tongue);
  float gold=smoothstep(.655,.765,core+.07*shock+.046*u);
  color=mix(color,vec3(1.74,1.03,.075),gold);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`})
 const flames=mesh(wings,geo,mat);flames.frustumCulled=false
 // The same bird geometry used in the light episode, with its own transform.
 const bird=bird69(),plume=bird.node;host.add(plume)
 const brow69=plume.getObjectByName('FlameSkull69'),beak69=plume.getObjectByName('FlameJaw69')
 const {heat,clock,inv}=combust69(host.userData.human69)
 return (s,charge,twist,hit)=>{
  let form=pass35(s,3966,3976,3983,3994),arms=pass35(s,3959,3968,4025,4037)
  const wrap=pass35(s,3985,3997,4011,4019)
  const t=(s-3943)/15
  const face=pass35(s,3993,4000,4014,4021)
  heat.value=-.49+1.68*form+.43*face;clock.value=t
  inv.value.copy(host.matrixWorld).invert()
  for(let a of rig.hands){
   a.socket.visible=arms<.994
   a.socket.scale.setScalar(Math.max(.001,1-arms))
  }
  host.userData.human69.visible=form<.97
  wings.visible=arms>.01
  u.width.value=arms;u.plunge.value=form;u.beat.value=t;u.shock.value=hit
  u.spin.value=twist;u.cup.value=wrap
  wings.position.y=3.55-.42*form
  plume.visible=form>.1
  plume.scale.setScalar(.53*hill((form-.12)/.72))
  plume.position.set(0,3.05+.18*sin(t*4),-.27)
  plume.rotation.set(.12-.21*form,.08*sin(t*4),.16*cos(t*4))
 brow69.rotation.set(.12+.21*pass35(s,3978,3984,3986,3993),-.29+.19*sin(t*3.),.12*sin(t*4))
 beak69.rotation.x=.08+.31*pass35(s,3967,3976,3980,3988)
  bird.air.t.value=time;bird.air.shock.value=hit
 }
 }

 const hero=group(deck),guard=part(hero,0,3.46,1.58),human69=group(hero);hero.userData.human69=human69;let transform69
 // Ember density in the Blender domain (X,-Z,Y); frames 39-54 span impact to ejection.
 const fire68=(()=>{
const keys=Array(78);for(let i=0;i<keys.length;i++)stream128.bind("flame"+i,b=>keys[i]=new Uint8Array(b))
 if(!renderer.capabilities.isWebGL2)return ()=>{}
 const dim=88,planes=phoneMode?36:62
 const bank=[0,1].map(()=>{
  const tex=new T.Data3DTexture(new Uint8Array(dim**3),dim,dim,dim)
  tex.format=T.RedFormat;tex.minFilter=tex.magFilter=T.LinearFilter;tex.unpackAlignment=1
  return tex
 })
 function get(i){
  let tex=bank[i&1]
  if(tex.userData.frame===i)return tex
  const raw=keys[i]||[],buf=tex.image.data
  let cursor=0
  for(let j=0;j<raw.length;){
   let run=raw[j++]|raw[j++]<<8
   if(run&32768){
    const end=cursor+(run&32767)
    while(cursor<end){let p=raw[j++];buf[cursor++]=(p>>4)*17;if(cursor<end)buf[cursor++]=(p&15)*17}
   }else{
    buf.fill(0,cursor,cursor+run);cursor+=run
   }
  }
  tex.needsUpdate=true;tex.userData.frame=i
  return tex
 }
 // Camera-facing slices are composited back to front with the opaque depth buffer intact.
 const points=[],idx=[]
 for(let i=0;i<planes;i++){
  let z=((i+.5)/planes-.5)*10.4
  for(let [x,y] of [[-5,-5],[5,-5],[5,5],[-5,5]])points.push(x,y,z)
  let k=i*4;idx.push(k,k+1,k+2,k,k+2,k+3)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(idx)
 const u={frameA:{value:bank[0]},frameB:{value:bank[1]},fraction:{value:0},phase:{value:0},alpha:{value:0},grain:{value:grain},step68:{value:10.4/planes}}
 const shader=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,
 vertexShader:`
 varying vec3 v,eye68;
 void main(){
  mat3 m=mat3(modelViewMatrix);eye68=normalize(vec3(m[0].z,m[1].z,m[2].z));
  v=vec3(dot(normalize(m[0]),position),dot(normalize(m[1]),position),dot(normalize(m[2]),position));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
 }`,fragmentShader:noiseCode+`
 varying vec3 v,eye68;
 uniform highp sampler3D frameA,frameB;
 uniform float phase,fraction,alpha,step68;
 void main(){
  vec3 p=vec3(v.x,-v.z,v.y);
  if(max(abs(p.x),max(abs(p.y),abs(p.z)))>3.96)discard;
  vec3 uvw=.5+p*.125;
  float waist=length(v.xz*vec2(.91,1.13));
  float bod=1.-smoothstep(.63,1.32,waist+.15*max(0.,v.y-1.3));
  float rr=length(v.xy-vec2(0.,.46));
  float sheath=abs(v.z-(1.64-.15*rr*rr));
  float ring=(1.-smoothstep(1.46,2.65,rr))*(1.-smoothstep(.27,1.06,sheath));
  float wing=(1.-smoothstep(.37,1.39,abs(v.y-.51-.42*abs(v.x))))*(1.-smoothstep(.26,1.16,abs(v.z+.38*abs(v.x))));
  float bounds=max(bod,max(wing,ring));
  if(bounds<.025)discard;
  float f=mix(texture(frameA,uvw).r,texture(frameB,uvw).r,fraction);
  if(f<.02)discard;
  vec2 flow=vec2(v.x+v.z*.48,v.y-.26*v.z)*7.;
  float filament=mist(flow-vec2(phase*.17,phase*.53));
  float hot=clamp((f-.08)*(.53+1.05*filament),0.,1.);
  vec3 c=mix(vec3(.002,.014,.55),vec3(.001,.51,1.22),smoothstep(.05,.47,hot));
  c=mix(c,vec3(.028,1.06,1.42),smoothstep(.46,.88,hot));
  c+=vec3(.86,.41,.03)*smoothstep(.86,1.,hot);
  float face=smoothstep(.22,.66,length((v-vec3(0.,1.12,.32))*vec3(1.1,1.,.6)));
  float edge=1.-smoothstep(3.32,3.96,max(abs(v.x),max(abs(v.y),abs(v.z))));
  vec3 df=v-vec3(0.,1.12,.27);
  float portrait=smoothstep(.26,.76,length(df-eye68*max(dot(df,eye68),0.)));
  float extinction=hot*hot*(.25+hot*1.52)*alpha*edge*(.09+.91*portrait)*(.16+.84*face)*bounds;
  gl_FragColor=vec4(c,1.-exp(-extinction*step68));
  #include <colorspace_fragment>
 }`})
 const volume=mesh(hero,geo,shader,0,3,0);volume.frustumCulled=false;volume.renderOrder=2
 return (s,charge,impulse)=>{
  const k=clamp((s<3980?4+(s-3943)*.50:s<3998?22.5+.86*(s-3980):s<4003?38+s-3998:s<4007?43+1.25*(s-4003):48+s-4007),0,keys.length-1.001)
  let j=Math.floor(k)
  u.frameA.value=get(j);u.frameB.value=get(j+1);u.fraction.value=k-j;u.phase.value=k
  u.alpha.value=((.91+.13*impulse)*(1-.68*pass35(s,3967,3976,3985,3997)))*pass35(s,3945,3961,4023,4041)
  volume.visible=u.alpha.value>.001
 }
 })()

 const phoenix67=(()=>{
 const uniforms={grain:{value:grain},clock67:{value:0},charge:{value:0},spin:{value:0},recoil:{value:0}}
 function sheet(p,geo,v,f){
 const o=mesh(p,geo,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms,
 vertexShader:'uniform float charge,spin,clock67,recoil; varying vec3 coord; void main(){'+v+' gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}',
 fragmentShader:noiseCode+'uniform float charge,spin,clock67,recoil; varying vec3 coord; void main(){'+f+'\n#include <colorspace_fragment>\n}'}))
 o.frustumCulled=false;return o
 }
 // Concentric streamlines form a shallow hollow wave. The phase is shared with the arm sweep.
 const disk=sheet(guard,new T.RingGeometry(.001,1,100,32),`
 vec2 p=position.xy; float r=length(p),a=atan(p.y,p.x);
 float sw=a*5.-spin*2.-r*7.;
 float rim=.08*sin(sw)+.046*cos(a*9.-spin*3.+r*6.);
 coord=vec3(p,r);
 vec3 q=vec3(p*(1.+rim*r*r),-.79*r*r+.09*sin(sw)*r+.14*recoil*(1.-r));
 `,`
 float r=coord.z,a=atan(coord.y,coord.x);
 vec2 axis=vec2(cos(a-spin),sin(a-spin));
 float cloud=mist(axis*(2.+r*3.)+r*7.+clock67);
 float arc=sin(3.*(a-spin)-r*13.+1.78*cloud+.49*sin(r*26.-clock67*5.));
 float wave=arc*.32+.58*cloud+.33*mist(coord.xy*9.+clock67);
 float edge=1.-smoothstep(.63,1.02,r+.22*(.54-wave));
 float crest=smoothstep(.56,.91,wave);
 vec3 col=mix(vec3(.003,.25,.91),vec3(.002,1.21,1.82),smoothstep(.07,.69,wave));
 col+=vec3(.55,.44,.23)*crest+vec3(.77,.46,.08)*recoil*exp(-r*r*7.);
 col+=vec3(1.,.46,.01)*smoothstep(.94,1.06,wave);
 gl_FragColor=vec4(col,edge*(.11+.22*crest)*charge);
 `)
 const geo=new T.BufferGeometry(),verts=[],ix=[]
 for(let j=0;j<106;j++)for(let i=0;i<=24;i++){
 let m=verts.length/3
 verts.push(-1,i/24,j,1,i/24,j)
 if(i)ix.push(m-2,m-1,m,m,m-1,m+1)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(ix)
 const flames=sheet(hero,geo,`
 float j=position.z,u=position.y,h=fract(.618*j),s=mod(j,2.)*2.-1.,t=clock67;
 float flicker=sin(j*7.+u*9.-7.*t)+.53*sin(j*15.+u*16.-11.*t);
 float w=position.x*(.18+.29*h)*(.43+sin(3.14*u))*(1.-u*u);
 float a=j*2.4+u*(1.7+charge*2.)+spin*.45;
 vec3 q;
 if(j<46.){
  float r=(.51+.35*h+.47*u+.13*flicker);
  q=vec3((r+w)*cos(a),.26+u*(3.64+1.78*h)+.23*flicker,(r*.74+w)*sin(a)-u*u*.54);
  q.x+=s*.17*sin(u*6.+t);
 }else if(j<78.){
  float l=1.9+h*2.23;
  float wing=sin(t*3.-u*2.4);
  q=vec3(s*(.56+u*l*(1.-.51*charge)),3.47+u*(wing*.93+h*2.35-1.)+w+.18*flicker, .08-u*u*(1.5+h)+charge*u*2.93);
  q.y+=charge*s*u*sin(spin-u*3.);
 }else{
  a=j*2.39996+spin-u*3.45;
  float r=(.27+u*1.98+h*.5+w+.08*flicker)*charge;
  q=vec3(r*cos(a),3.46+r*sin(a),1.7-u*u*1.78+.23*flicker);
 }
 coord=vec3(position.x,u,j);
 `,`
 float u=coord.y,j=coord.z;
 vec2 st=vec2(coord.x+6.7*j,u*5.-clock67*4.);
 float n=mist(st+mist(st*.79)*1.6);
 float d=1.-abs(coord.x+.49*(n-.5))-.56*u+1.47*(n-.5);
 vec3 c=mix(vec3(.002,.092,.82),vec3(.001,1.,1.67),smoothstep(.12,.81,d));
 c+=vec3(1.12,.66,.05)*smoothstep(.93,1.29,d);
 float opacity=smoothstep(.01,.59,d)*smoothstep(0.,.19,u)*(1.-smoothstep(.64,1.,u));
 gl_FragColor=vec4(c,opacity*(j>=78.?charge*.36:j<46.?.125:.08));
 `)
 
 // Keep the face readable as the rider arcs behind the returning flame.
 for(const m of [flames.material,disk.material]){
 const headRoom='varying float room68;'
 m.vertexShader=headRoom+m.vertexShader.replace('gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);', 'vec3 delta=(modelViewMatrix*vec4(q,1.)-viewMatrix*vec4(target68,1.)).xyz;room68=smoothstep(1.65,4.8,length(delta.xy));gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);')
 m.vertexShader='uniform vec3 target68;'+m.vertexShader
 m.fragmentShader=headRoom+m.fragmentShader.replace('#include <colorspace_fragment>','gl_FragColor.a*=.12+.88*room68;\n#include <colorspace_fragment>')
 }
 uniforms.target68={value:V()}
 disk.renderOrder=4;flames.renderOrder=3
 return (s,charge,twist,pulse)=>{
 uniforms.clock67.value=(s-3943)/15;uniforms.charge.value=charge;uniforms.spin.value=twist;uniforms.recoil.value=pulse
 guard.scale.setScalar(.01+2.63*charge+.37*pulse)
 uniforms.target68.value.copy(hero.localToWorld(V(0,4.09,.32)));disk.visible=charge>.01;fire68(s,charge,pulse)
 }
 })()

 let marco
 warmBird69=()=>{if(!marco){marco=makeMarco66(human69);marco.drive70=acting70.blue(marco);anatomy95.drive(marco.body,'Phoenix',0,0,0,marco.legs);
transform69=morph69(hero,marco);primer39.add(hero)}}
 const crash=group(deck),fire=plume66(crash,false,44,true)
 const shadow=new T.MeshBasicMaterial({color:0x190f17,transparent:true,depthWrite:false,opacity:.54})
 const shade=(x,z,w,d)=>{let o=mesh(deck,new T.CircleGeometry(1,32),shadow,x,.08,z);o.rotation.x=-PI/2;o.scale.set(w,d,1);return o}
 shade(0,0,11,8);const foot=shade(18,5,5,3)
 // Shots are expressed in the moving chest's local space, preserving the
 // entry/exit channel while the shoulders turn during the counterattack.
 const salvo68=(()=>{
 const volleys=[3958,3962,3966,4028,4032,4036],rifles=[]
 const centers=[new T.Vector4(),new T.Vector4(),new T.Vector4()]
 const axes=[V(),V(),V()],toLocal=new T.Matrix4()
 const paths69=axes.map(()=>({shot:-1,last:-1,ray:V(),origin:V()}))
 const active={value:0}
 const mats68=new Set()
 red49.body.traverse(m=>{
 const mat=m.material
 if(!mat?.isMeshStandardMaterial||mats68.has(mat))return
 mats68.add(mat)
 const old=mat.onBeforeCompile,key=mat.customProgramCacheKey()
 mat.customProgramCacheKey=()=>key+'|logia68'
 mat.onBeforeCompile=function(sh,r){
 old.call(this,sh,r)
 if(sh.fragmentShader.includes("uniform float hot68"))return
 Object.assign(sh.uniforms,{hot68:active,channels68:{value:centers},axes68:{value:axes},local68:{value:toLocal}})
 sh.fragmentShader=`
 uniform float hot68;
 uniform mat4 local68;
 uniform vec4 channels68[3];
 uniform vec3 axes68[3];
 `+sh.fragmentShader.replace('#include <opaque_fragment>',`
 if(hot68>.0){
  vec3 p68=(local68*vec4(cameraPosition-vViewPosition*mat3(viewMatrix),1.)).xyz;
  for(int k=0;k<3;k++){
   vec4 track=channels68[k];
   if(track.w<=.0)continue;
   vec3 v68=p68-track.xyz;
   float r68=length(cross(v68,axes68[k]));
   float rough=.29*sin(dot(p68,vec3(1.1,2.7,.81)))+.32*sin(dot(p68,vec3(.4,1.6,1.87)));
   float creep69=sin(1.24*p68.x+.31*p68.z+sin(1.31*p68.y+track.w*.45));
   float rim68=r68+rough*.56+.39*creep69-track.w;
   if(rim68<.0)discard;
   float band69=1.-smoothstep(.12,4.4+.57*creep69+rough,rim68);
   float heat68=.93*band69;
   float branch=abs(sin(dot(p68,vec3(.59,1.02,.52))+1.13*creep69+.42*sin(p68.x*2.+p68.z)+rough));
   heat68+=.73*(1.-smoothstep(.018,.16,branch))*(1.-smoothstep(1.1,5.2,rim68));
   vec3 molten68=mix(vec3(1.98,.012,.002),vec3(2.6,1.16,.081),pow(min(heat68,1.),4.6));
   float char69=.5+.26*sin(1.3*p68.y+sin(p68.x*2.4)+1.22*p68.z+4.5*rough+track.w)+.24*cos(1.75*p68.x+sin(p68.y*2.1)+rough*4.2);
   vec3 crust69=mix(vec3(.037,.003,.005),vec3(1.35,.043,.002),smoothstep(.32,.71,char69));
   vec3 melt69=mix(crust69,molten68,smoothstep(.46,.98,heat68*char69+.18*branch+.41*(1.-smoothstep(.0,.92,rim68))));
   outgoingLight=mix(outgoingLight,melt69,min(heat68*1.55,1.)*min(1.,track.w));
  }
 }
 #include <opaque_fragment>`)
 }
 })
 // 36 closed Mantaflow surfaces, voxelized in local impact space. The longitudinal
 // coordinate expands the reservoir to chest depth and keeps the exit jet short.
 const magma69=(()=>{
const slots=[];let raw;stream128.bind("raw",b=>raw=new Uint8Array(b))
 function texture(){
 const t=new T.Data3DTexture(new Uint8Array(512000),80,80,80)
 t.format=T.RedFormat;t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1
 return t
 }
 function sample(pair,n){
 const t=pair[n%2]
 if(t.userData.n===n)return t
 let dst=t.image.data,k=0
 for(let j=n*64000;j<(n+1)*64000;j++){
 let x=raw?.[j]??0
 for(let bit=0;bit<8;bit++)dst[k++]=((x>>bit)&1)*255
 }
 t.userData.n=n;t.needsUpdate=true;return t
 }
 for(let i=0;i<3;i++){
 const bank=[texture(),texture()]
 const u={frame0:{value:bank[0]},frame1:{value:bank[1]},grain:{value:grain},progress:{value:0},frac:{value:0},radius:{value:0},age69:{value:0},bore69:{value:0},localEye:{value:V()}}
 const mat=new T.ShaderMaterial({uniforms:u,side:T.BackSide,vertexShader:`
 varying vec3 pt;
 void main(){pt=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:noiseCode+`
 varying vec3 pt;
 uniform highp sampler3D frame0,frame1;
 uniform float progress,frac,radius,age69,bore69;
 uniform vec3 localEye;
 float magma(vec3 p){
  float d=abs(p.z);
  float depth=sign(p.z)*(.015*d+.061*max(d-8.75,0.));
  vec3 a=vec3(p.x*.047,depth,p.y*.047)+.5;
  float v=mix(texture(frame0,a).r,texture(frame1,a).r,frac);
  float outline=length(p.xy)+.34*sin(p.y*1.81+p.z*.21)+.39*cos(1.6*p.x-p.y+.48*p.z+.53*sin(p.x*2.1));
  float channel=length(p.xy+vec2(.23*sin(p.z*.71+age69),.19*sin(1.3*p.z)))+.096*sin(p.x*3.+p.y*4.+p.z);
  return min(min(v,clamp(.5+radius-outline,0.,1.)),clamp(1.+channel-(.53+radius*.36)*bore69,0.,1.));
 }
 void main(){
  vec3 ro=localEye,rd=normalize(pt-ro);
  vec3 a=(-vec3(7.,7.,15.)-ro)/rd,b=(vec3(7.,7.,15.)-ro)/rd;
  vec3 nearT=min(a,b);
  float t=max(0.,max(nearT.x,max(nearT.y,nearT.z))),last=length(pt-ro);
  float stepSize=(last-t)/55.;
  vec3 p=ro+rd*t;
  bool found=false;
  for(int j=0;j<56;j++){
   if(magma(p)>.46){found=true;break;}
   p+=rd*stepSize;
  }
  if(!found)discard;
  for(int j=0;j<4;j++){stepSize*=.5;p+=rd*stepSize*(magma(p)>.46?-1.:1.);}
  vec3 d=vec3(.29,0.,0.);
  vec3 n=normalize(vec3(magma(p-d)-magma(p+d),magma(p-d.yxz)-magma(p+d.yxz),magma(p-d.zyx)-magma(p+d.zyx))+.001);
  vec2 st=p.xy*.86+vec2(.27*p.z,.38*p.z+age69*.44);
  float w=mist(st*1.17+vec2(.61*age69,-.7*age69));
  float f=mist(st*2.15+vec2(w*3.,w*2.));
  float rim=pow(1.-clamp(dot(n,-rd),0.,1.),2.);
  float normalizedR=length(p.xy)/max(.01,radius);
  float cooling=1.-smoothstep(.53,.98,normalizedR);
  float throat=bore69*(1.-smoothstep(.24,.68,normalizedR+.14*(w-.5)));
  float behind=1.-smoothstep(.4,9.3,-p.z);
  float heat=clamp(.43*w+.38*f+.19*cooling+.13*progress+.086*rim-.11*(1.-cooling),0.,1.);
  float seam=1.-smoothstep(.006,.041,abs(f-.54));
  vec3 c=mix(vec3(.041,.003,.008),vec3(1.22,.023,.001),smoothstep(.39,.6,heat));
  c+=vec3(1.39,.242,.004)*smoothstep(.57,.8,heat)+vec3(.9,.72,.12)*smoothstep(.76,.95,heat);
  c+=vec3(.94,.14,.009)*seam*heat+vec3(.55,.105,.018)*rim;
  c+=vec3(.68,.36,.094)*pow(max(0.,dot(n,normalize(-rd+vec3(.41,.76,-.29)))),19.);
  c*=1.-.88*throat;
  c=mix(c,vec3(.043,.001,.002),behind*.91*bore69);
  c+=vec3(.53,.047,.002)*smoothstep(.34,.75,throat)*(1.-behind)*f;
  vec4 clip=projectionMatrix*modelViewMatrix*vec4(p,1.);
  gl_FragDepth=.5+.5*clip.z/clip.w;
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`.replace('varying vec3 pt;', 'varying vec3 pt;uniform mat4 projectionMatrix,modelViewMatrix;')})
 const obj=mesh(red49.body,new T.BoxGeometry(14,14,30),mat)
 obj.visible=false;obj.frustumCulled=false
 obj.onBeforeRender=(_r,_s,camera)=>u.localEye.value.copy(camera.position).applyMatrix4(inv.copy(obj.matrixWorld).invert())
 const inv=new T.Matrix4()
 slots.push({bank,u,obj})
 }
 return (i,age,center,axis,r)=>{
 const {obj,u,bank}=slots[i]
 obj.visible=r>.12
 if(!obj.visible)return
 obj.position.copy(center);obj.quaternion.setFromUnitVectors(V(0,0,1),axis)
 const f=clamp(age<0?4+age*4:age<1.4?4+age*4:9.6+(age-1.4)*3.49,0,34.999)
 const n=Math.floor(f)
 u.frame0.value=sample(bank,n);u.frame1.value=sample(bank,n+1);u.frac.value=f-n
 u.radius.value=r+.53;u.bore69.value=pass35(age,-.24,.78,2.43,5.72);u.age69.value=age+i*5;u.progress.value=pass35(age,-.32,.8,3.2,8.4)
 }
 })()

 const launchers=[]
 function equip(host,bones,id){
 // Each pistol replaces the sabre blade on a private copy of the hand.
 const hand=bones[10],g=hand.geometry.clone(),z=g.attributes.position,idx=g.index.array,faces=[]
 for(let j=0;j<idx.length;j+=3){
 if(Math.max(z.getZ(idx[j]),z.getZ(idx[j+1]),z.getZ(idx[j+2]))<1.21)faces.push(idx[j],idx[j+1],idx[j+2])
 }
 g.setIndex(faces);hand.geometry=g
 const grip=part(hand,0,-4.45,0)
 const gun=group(grip)
 solid(gun,cube,0x61321c,0,.26,.68,.77,.94,4.28)
 solid(gun,cube,0xae7433,0,.83,1.12,.93,.59,1.29)
 for(let [a,r,h,c] of [[2.96,.43,6.85,0x838986],[1.62,.5,.31,0xebae45],[5.99,.54,.89,0xe8c787],[6.45,.36,.07,0x0f0d13]]){
 const o=tube(gun,c,r,r,h,0,.76,a,14);o.rotation.x=PI/2
 }
 const muzzle=part(gun,0,.76,6.48),light=group(muzzle)
 solid(light,bulb,0xfff5bb,0,0,.8,.84,.84,2.04,false)
 for(let j=0;j<9;j++){
 const a=j*2.4
 let shard=spike(light,0xffb523,[0,0,0],[1.88*sin(a),1.88*cos(a),2.55+1.91*sin(5*j)],.37)
 shard.material=new T.MeshBasicMaterial({color:j%3?0xffc040:0xfffada})
 }
 const soot=mesh(muzzle,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:cloudMap,color:0xece0c6,transparent:true,opacity:.6,depthWrite:false,side:T.DoubleSide}))
 launchers.push({bones,host,gun,muzzle,light,soot,id})
 }
 const sparks=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial(),240)
 deck.add(sparks);sparks.frustumCulled=false
 let tr=new T.Object3D(),col=new T.Color()
 function particle(p,v,w,h,c){
 tr.position.copy(p).sub(origin);tr.scale.set(w,h,w);tr.quaternion.setFromUnitVectors(up,v.normalize())
 tr.updateMatrix();sparks.setMatrixAt(sparks.count,tr.matrix);sparks.setColorAt(sparks.count++,col.setHex(c))
 }
 for(let i=0;i<3;i++){
 const shell=group(deck)
 solid(shell,ball,0xfff9bf,0,0,0,.235,.235,2.18,false)
 solid(shell,ball,0xffb52d,0,0,-2.23,.119,.119,2.9,false)
 rifles.push(shell)
 }
 function update(s){
 const base=s<4000?0:3
 const raising=s<4000?pass35(s,3944,3956,3969,3979):pass35(s,4016,4026,4038,4049)
 const body=red49.body
 body.updateWorldMatrix(true,false)
 toLocal.copy(body.matrixWorld).invert()
 active.value=0
 sparks.count=0
 const targets=[V(-4,13,1),V(4,18,.9),V(2,6,.45)]
 for(let {bones,host,gun,muzzle,light,soot,id} of launchers){
 let dt=s-volleys[base+id]
 if(id===0&&dt>6)dt-=8
 const recoil=pass35(dt,0,.68,1.1,3.7)
 if(id===0){
 const flee=hill((s-4047)/15),jump=sin(flee*PI)
 host.position.set(31+25*flee,4.3*jump,18-13*flee)
 host.rotation.y=-2.06+.37*flee
 bones[1].rotation.x-=.53*jump
 bones[3].rotation.x-=1.14*jump;bones[4].rotation.x+=1.27*jump
 bones[5].rotation.x+=.51*jump;bones[6].rotation.x+=.74*jump
 }
 const rise=.36+raising*1.43+.34*recoil
 bones[9].rotation.set(-rise,-.05,.04)
 bones[10].rotation.set(-.22-.15*raising,0,0)
 bones[7].rotation.x=-.46-.45*raising
 bones[8].rotation.x=-.74-.81*raising
 gun.lookAt(body.localToWorld(targets[id===0&&s>volleys[base]+6?2:id].clone()))
 gun.rotateX(.56*(1-raising)-.16*recoil)
 gun.position.z=-.52*recoil
 const flash=pass35(dt,-.04,.14,.68,1.63)
 light.visible=flash>.01;light.scale.setScalar(flash*(1.71+.22*sin(dt*11)))
 soot.visible=dt>0&&dt<6
 if(soot.visible){
 soot.position.set(.34*sin(dt*3),dt*.48,dt*.61)
 soot.scale.setScalar(1+1.68*dt);soot.material.opacity=.63*(1-dt/6);soot.lookAt(cam.position)
 }
 }
 for(let i=0;i<3;i++){
 const t=s-volleys[base+i],shell=rifles[i],m=launchers[i%2]
 const target=body.localToWorld(targets[i].clone()),start=m.muzzle.getWorldPosition(V())
 // Muzzle recoil and the next round must not steer a round that already left the barrel.
 const ray69=paths69[i]
 if(t<=0||ray69.shot!==base+i||s<ray69.last||s-ray69.last>2.4){
   ray69.origin.copy(start)
   ray69.ray.copy(target).sub(start).normalize()
   axes[i].copy(ray69.ray).transformDirection(toLocal)
   ray69.shot=base+i
 }
 ray69.last=s
 const dir=ray69.ray
 const age=t-1.82,amount=pass35(age,-.48,.69,3.91,8.73)
 centers[i].set(targets[i].x,targets[i].y,targets[i].z,(i===2?5.47:4.95)*amount);magma69(i,age,targets[i],axes[i],centers[i].w)
 active.value=Math.max(active.value,amount)
 shell.visible=t>0&&t<5.1
 if(shell.visible){
 shell.position.copy(ray69.origin).addScaledVector(dir,ray69.origin.distanceTo(target)*t/2.26).sub(origin);shell.lookAt(shell.position.clone().add(origin).add(dir))
 }
 if(age<0||age>8.8)continue
 for(let j=0;j<65;j++){
 const u=(age-(j%7)*.14)/(4+4.1*sin(j*7)**2)
 if(u<0||u>1)continue
 let a=2.4*j,sign=j%3?-1:1
 const vel=dir.clone().multiplyScalar(sign*(3+6*cos(j)**2)).add(V(4.3*sin(a),3+5.7*cos(a),5*sin(a+.9)))
 const p=target.clone().addScaledVector(dir,sign*5.21).addScaledVector(vel,u);p.y-=8*u*u
 vel.y-=16*u
 const w=(.062+.21*sin(j*9)**6)*(1-u*u)
 particle(p,vel,w,w*(1.6+u),[0xffd560,0xff4507,0x821303,0xff7911][j%4])
 }
 }
 sparks.instanceMatrix.needsUpdate=true;if(sparks.instanceColor)sparks.instanceColor.needsUpdate=true
 }
 return {update,equip,off:()=>active.value=0}
 })()

 const crew67=(()=>{
 const data=ASSET("pirates-0")
 const bytes=s=>decode127(s)
 const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.63,side:T.DoubleSide})
 const library=data.map(([parts,track])=>{
 const meshes=parts.map(([name,parent,verts,index,colors])=>{
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(bytes(verts).buffer),v=>v/600),3))
 g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(index).buffer),1))
 g.setAttribute('color',new T.BufferAttribute(Float32Array.from(bytes(colors),v=>T.ColorManagement.toWorkingColorSpace(new T.Color(v/255,0,0),T.SRGBColorSpace).r),3))
 g.computeVertexNormals()
 return [name,parent,g]
 })
 return [meshes,new Int16Array(bytes(track).buffer)]
 })
 const actors=[],q=new T.Quaternion()
 function cast67(id,x=0,z=0,yaw=0,size=1,lag=0,gun=-1){
 const [bits,keys]=library[id],host=part(deck,x,0,z),bones=[]
 host.scale.setScalar(size);host.rotation.y=yaw
 if(id&&gun!==0)shade(x,z,5*size,2.7*size)
 for(let [name,parent,g] of bits){
 const o=mesh(parent<0?host:bones[parent],g,paint);o.name=name;bones.push(o)
 }
 for(let i=0;i<bones.length;i++){bones[i].position.fromArray(keys,i*7).multiplyScalar(1/512);bones[i].quaternion.fromArray(keys,i*7+3).normalize()}
 bind157('Crew'+id,host)
 if(gun>=0)salvo68.equip(host,bones,gun);actors.push(s=>{
 const t=clamp(s-3943-lag,0,149.999),f=Math.floor(t),u=t-f,n=bones.length*7
 for(let i=0;i<bones.length;i++){
 let o=bones[i],j=f*n+i*7,k=j+n
 o.position.fromArray(keys,j).lerp(q67.fromArray(keys,k),u).multiplyScalar(1/512)
 o.quaternion.fromArray(keys,j+3).normalize().slerp(q.fromArray(keys,k+3).normalize(),u)
 }
 if(!id){
  const brace=pass35(s,4045,4054,4058,4067)
  const release=pass35(s,4053,4059,4060,4067)
  bones[4].rotateX(1.19*brace)
  bones[4].position.y-=.78*brace+2.04*release
  bones[4].position.z-=.75*brace+1.83*release
  bones[11].rotateX(1.29*brace)
  bones[12].rotateX(-.1*brace)
  bones[2].rotateY(.25*brace)
 }
 return bones[0]
 })
 }
 const q67=V()
 cast67(0);cast67(4,31,18,-2.06,.94,0,0);cast67(1,31,-5,-1.41,1.08,0,1)
 for(let row of [[2,12,-22,-.45,.99],[1,18,-19,-.68,1],[3,37,-28,-.65,1.34],[4,39,-12,-.9,.91],[4,46,-15,-1.05,.87,3],[3,55,-8,-1.14,1.05,5],[4,3,-24,.14,.85,3],[2,40,-30,-1.1,.88,4]])cast67(...row)
 return s=>{
 const p=actors[0](s)
 for(let i=1;i<actors.length;i++)actors[i](s)
 const down=hill((s-4060)/10)
 foot.position.x=p.position.x;foot.position.z=p.position.z+3*down;foot.scale.set(5+down,3+5*down,1)
 }
 })()

 const coals=[]
 for(let j=0;j<8;j++){
 const o=part(deck,0,0,0);coals.push([o,plume66(o,false,12,true)])
 }
 const crew=[]
 for(let i=0;i<8;i++){
 let p=part(deck,14+i*5,0,-21+6*sin(i*12)),h=.56+.29*sin(i*17)**2
 p.scale.setScalar(h);p.rotation.y=-.85
 const coat=[0x592458,0x324451,0xd8c7ad,0x692222][i%4],skin=0xca8959
 tube(p,coat,4,2.48,8,0,11,0).scale.z=.69
 oval(p,skin,0,16.4,0,1.96,2.6,1.98);oval(p,0x281c23,0,17.74,-.27,2.2,1.8,2.21)
 oval(p,0x341d1d,0,15.63,1.78,.73,.26,.2)
 tube(p,0x542821,2.89,2.88,1.14,0,8,0).scale.z=.78
 for(let k of [-1,1]){
 oval(p,0x231421,k*.71,16.95,1.73,.47,.17,.24).rotation.z=k*.2
 solid(p,cube,0x352531,k*1.13,11.9,2,.37,6.42,.34).rotation.z=-k*.28
 tube(p,0x292632,1.58,1.1,8,k*1.57,4,0).rotation.z=k*.13
 oval(p,skin,k*4,12.42,1.26,1.24,3.34,1.25).rotation.x=-.69
 }
 const sword=part(p,4,10,3);sword.rotation.x=.65
 tube(sword,0xdadbd7,.15,.61,11,0,5,0);tube(sword,0xd4a052,1.65,1.65,.43)
 combineRigid(p);crew.push([p,sword])
 }
 const pool=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial(),240),obj=new T.Object3D()
 pool.frustumCulled=false;deck.add(pool)
 function spray66(s,at,point,hot){
 for(let i=0;i<220;i++){
 let u=(s-at-i%17*.64)/(12+9*sin(13*i)**2)
 if(u<=0||u>=1)continue
 let a=i*2.4,r=(3+20*sin(i*7)**2)*u,w=(.035+.31*cos(i*17)**8)*(1-u*u)
 obj.position.copy(point).add(V(hot?r*cos(a):r*cos(a)*.66,u*(8+20*sin(i)**2-20*u),r*sin(a)))
 obj.scale.set(w,w*(1+1.3*u),w);obj.rotation.set(a,u,a+u);obj.updateMatrix()
 pool.setMatrixAt(pool.count,obj.matrix);pool.setColorAt(pool.count++,new T.Color(!hot&&i%2?0x33eaff:[0xff3704,0xffad19,0x431013][i%3]))
 }
 }
 const route=new T.CatmullRomCurve3([[99,42,56],[65,40,58],[35,36,53],[31,32,44],[31,36,45],[30,35,43],[34,29,37],[32,26,44],[32,24,42],[24,17,43],[35,14,48],[41,18,49],[55,50,12]].map(p=>world(...p)))
 return (s,auto)=>{
 salvo68.off();deck.visible=s>3943&&s<4114
 if(!deck.visible)return
 if(!marco)warmBird69()
 const h=(a,b)=>hill((s-a)/(b-a)),impact=bellRide(s-3998,3),block=pass35(s,3985,3998,4016,4029),hit=bellRide(s-4056,2.6),fall=h(4055,4070),push=h(3997,4016),strike=h(4047,4057)
 const root=red49.root
 root.visible=true;root.scale.setScalar(.54)
 root.position.copy(world(2*strike,18-4*strike,0));root.rotation.y=1.19+.73*h(4020,4057)
 {
 // Hand off between the two baked takes through wrist targets, then solve the elbows.
 const {body,head,mantle}=red49, blend=h(4018,4031), arms=[red49,left49]
 if(blend<1)perform49(red49,left49,2,3788+Math.min(110,(s-3943)*1.36),time,0)
 if(blend>0){
 const old=blend<1?[body,head,mantle,...arms.map(r=>r.punch)].map(o=>[o.position.clone(),o.quaternion.clone(),o.scale.clone()]):null
 const frame=s<4047?3220+62*h(4025,4047):3282+17*strike+10*h(4057,4086)+29*h(4086,4112)
 perform49(red49,left49,0,frame,time,0)
 const downstroke=pass35(s,4046,4054,4064,4087)
 red49.punch.scale.multiplyScalar(1-.24*downstroke)
 if(old){
 ;[body,head,mantle,...arms.map(r=>r.punch)].forEach((o,i)=>{
 const [p,q,z]=old[i]
 o.position.lerp(p,1-blend);o.quaternion.slerp(q,1-blend);o.scale.lerp(z,1-blend)
 })
 // Invert the two linear pelvis channels to keep the bent trouser cuffs planted.
 const lean=body.position.x,drop=14-body.position.y,det=2.19*1.96+1.01*1.58
 red49.plant((1.96*lean+1.01*drop)/det,(2.19*drop-1.58*lean)/det)
 arms.forEach(({upper,lower,elbow,punch},i)=>{
 const k=i*2-1
 rigidArm(upper,lower,elbow,punch,V(k*14,18,1),V(k*35,1,-9),16.87,15.65)
 })
 }
 }
 const repel=pass35(s,4006,4016,4019,4033),twist=pass35(s,4033,4047,4048,4056)
 const press=pass35(s,4056,4060,4061,4071),recover=h(4072,4102)
 // Anticipatory gaze leads the shoulders. The coat trails the reversal.
 body.rotation.x+=.72*strike+.36*fall-.12*repel-.054*twist+.055*press-.39*recover
 body.rotation.y+=.135*repel-.096*twist+.072*press
 body.rotation.z+=.074*repel-.042*press
 head.rotation.x+=-.115*pass35(s,4008,4019,4020,4033)+.103*pass35(s,4025,4037,4049,4058)-.26*fall+.1*recover
 head.rotation.y+=.145*pass35(s,4013,4025,4033,4049)-.066*press
 mantle.rotation.x+=.19*pass35(s,4014,4024,4025,4037)+.235*pass35(s,4053,4062,4063,4086)
 // Reproject the palm lights after blending. Wind is guarded by its time stamp.
 red49.react50(time,red49.lightWeight69,true,left49.punch)
 }
 hero.visible=s<4045
 hero.scale.setScalar(5.92)
 const charge=pass35(s,3978,3997,4018,4029),brace67=h(3997,4004),return67=h(4004,4016),kick67=bellRide(s-4009,3.6)
 const turn68=h(3998,4014),twist=(s-3943)*.06+1.4*h(3975,3998)+9.2*turn68
 hero.position.set(62-10*h(3964,3998)-7*pass35(s,3965,3978,3985,3999)-5*h(4005,4017)+4*brace67-7*return67+32*h(4019,4045),6+4*h(3960,3994)+3*pass35(s,3968,3977,3982,3994)+.72*sin(time*3)-2*brace67+3*return67+26*h(4018,4045),6+4*h(3972,3997)-15*h(4018,4042))
 hero.rotation.set(.06+.28*charge-.39*brace67+.47*return67,-1.14-.24*charge+.16*brace67-.23*return67,-.18*impact+.32*kick67-.13*return67,'YXZ')
 marco.pose(1,.4*charge,.34*charge+.64*impact);marco.drive70(s,time)
 marco.body.rotation.set(.1*kick67,-.36*brace67+.68*return67,.26*charge*sin(twist*.62));marco.head.rotation.set(.19-.19*charge,.22-.32*kick67,.14*impact-.1*kick67)
 for(let hand of marco.hands){
 const k=hand.k,sw=twist*.67
 driveArm(hand,V(k*(1.04-.55*charge)+k*.65*charge*cos(sw),.06+k*.82*charge*sin(sw),.54+.63*charge+.34*kick67),V(k*.86,-.65+.36*k*sin(sw),.55))
 hand.star.scale.setScalar(0)
 }
 marco.legs[0].rotation.x=-.83-.31*brace67;marco.legs[1].rotation.x=.45+.43*return67;marco.knees[0].rotation.x=1.18
 guard.position.z=1.61-.29*brace67+.5*return67
 phoenix67(s,charge,twist,impact+kick67*.67);transform69(s,charge,twist,impact+kick67*.67)
 const aim=guard.getWorldPosition(V()),wrist=left49.punch.getWorldPosition(V()),launch=h(3974,3998)
 dog49.visible=s>3974&&s<4027
 if(dog49.visible){
 let size=.81*pass35(s,3974,3987,4016,4027)
 let dir=aim.clone().sub(wrist).normalize()
 dog49.position.copy(wrist).lerp(aim.clone().addScaledVector(dir,-12.15*size),launch)
 dog49.position.y+=3*sin(PI*launch)+size*1.65
 dog49.position.z+=3*sin(PI*launch)
 dog49.scale.setScalar(Math.max(.001,size))
 dog49.lookAt(aim)

 // The muzzle follows the contact vortex before the neck unfurls.
 const wrap=h(3997,4009),cast=h(4007,4021),angle=wrap*4.53-2.27
 const local=V(1.19*cos(angle),1.12*sin(angle),.24*sin(angle*2))
 local.applyQuaternion(hero.quaternion).multiplyScalar(5.92*pass35(s,3997,4005,4010,4021))
 dog49.position.x-=3.8*pass35(s,3987,3997,4005,4015);dog49.position.z+=4.2*pass35(s,3983,3995,4004,4015);dog49.position.add(local).add(V(-14*cast,22*cast+4*kick67,10*cast))
 dog49.rotateY(-2.31*cast+.19*wrap);dog49.rotateX(-.12-.73*cast+.17*impact-.29*kick67)
 dog49.rotateZ(.14*sin(time*5)+4.54*wrap+.89*cast)

 dog49.userData.extend52(wrist,45*launch+38*return67);hd49(3854+58*launch+8*brace67+14*return67)
 }

 const down=h(4057,4073),bounce=bellRide(s-4071,2.44)
 crew67(s);salvo68.update(s)
 crash.position.set(24,0,6);crash.visible=s>4055;crash.scale.setScalar(.001+1.18*h(4055,4063)-.52*h(4065,4089));fire(time,hit)
 for(let [i,[o,anim]] of coals.entries()){
 o.visible=s>4056+i*.84
 if(!o.visible)continue
 const q=h(4056+i*.84,4068+i)
 o.position.set(22+(i*2-4)*q,.42,5+q*(i%2?6:-4))
 o.scale.set(.23*q,q*(.48+.22*sin(i*13+time*3)),.23*q)
 anim(time+i,hit)
 }

 pool.count=0;spray66(s,3996,aim.clone().sub(origin),false);spray66(s,4055,V(22,12-10*fall,6),true)
 pool.instanceMatrix.needsUpdate=true;if(pool.instanceColor)pool.instanceColor.needsUpdate=true
 let weight=pass35(s,3944,3971,4085,4113)
 let eye=route.getPoint(clamp((s-3944)/156))
 let target=world(20,28,4).lerp(aim.clone().add(V(-.5,2.85,0)),pass35(s,3973,3998,4013,4036)).lerp(world(19+6*down,20-8*down,5),h(4022,4055))

 const brace=pass35(s,4022,4042,4050,4062),collapse=pass35(s,4051,4069,4083,4096)
 eye.lerp(world(36,26,47),brace).lerp(world(16,10,39),collapse)
 target.lerp(world(34,37,4),.71*pass35(s,4006,4015,4019,4030));target.lerp(world(16,19,5),brace).lerp(world(27,8,13),collapse)
 target.lerp(world(63,9,-84),h(4086,4105));const shake=hit+.29*kick67+.57*impact+.66*bellRide(s-4069,1.5)
 const side67=pass35(s,3983,4000,4012,4029);eye.lerp(world(40,35,52),side67);target.lerp(world(35,33+8*return67,9),side67*.8);const dive69=pass35(s,3961,3971,3983,3995);eye.lerp(world(21,29,47),dive69);target.lerp(world(49,30,6),dive69);const close68=pass35(s,4011,4018,4023,4028);eye.lerp(world(31,37,31),close68*.92);target.lerp(hero.localToWorld(V(0,4,.34)),close68*.97);eye.y+=shake*.52*sin(time*61);eye.x+=.24*shake*sin(time*47)
 const fireView=pass35(s,3950,3959,3964,3973),through=pass35(s,4024,4030,4044,4054)
 const dolly=h(4029,4039)
 eye.lerp(world(33,22,42),fireView).lerp(world(35-10*dolly,24+7*dolly,39-22*dolly),through)
 target.lerp(world(16,22,7),fireView).lerp(world(14-11*dolly,25+7*dolly,6-5*dolly),through)
 if(s>4083){
  const base69=cam.position.clone()
  const lane69=h(4084,4103),run69=h(4083,4113),lift69=h(4083,4098),drop69=h(4098,4113)
  const peak69=87
  eye.x+=(base69.x-eye.x)*lane69
  eye.y+=(peak69-eye.y)*lift69
  eye.y+=(base69.y-eye.y)*drop69
  eye.z+=(base69.z-eye.z)*run69
  cam.position.copy(eye)
  target.lerp(V(base69.x,base69.y-3,base69.z-36),h(4088,4103))
 }else cam.position.lerp(eye,weight)
 view49(target,weight,.07*sin(s*.1)+.06*shake*sin(time*31),57+10*hit+9*impact-9*pass35(s,4031,4038,4043,4049)+16*hill((1.26-cam.aspect)/.63))
 whiteout=Math.max(whiteout,.26*bellRide(s-3998,.87),.21*bellRide(s-4056,.81))
 if(s>3954&&s<4096)zoneLabel.innerText=s<3975?'03　/　흰수염 해적단 · 일제 사격':s>4026&&s<4047?'03　/　아카이누 · 마그마의 몸':'03　/　'+(s<3983?'흰수염 해적단':s<4027?'마르코 · 견신홍련 방어':'크리엘 · 대분화')
 }
 })()

 // Advect the jaw's molten curtain and sweep each parcel against the moving cowl.
 const lava59=(()=>{
  const c=contact58, n=23*13, cap=n+(phoneMode?160:320)
  const mesh59=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.ShaderMaterial({
   uniforms:{grain:{value:grain},run:{value:0}},
   vertexShader:`varying vec3 N,P,E;varying float H;
   void main(){
    mat3 m=mat3(instanceMatrix);
    N=normalMatrix*m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
    vec4 p=instanceMatrix*vec4(position,1.);
    P=p.xyz;E=-(modelViewMatrix*p).xyz;H=instanceColor.r;
    gl_Position=projectionMatrix*vec4(-E,1.);
   }`,
   fragmentShader:noiseCode+`varying vec3 N,P,E;varying float H;uniform float run;
   void main(){
    vec3 n=normalize(N),e=normalize(E);
    vec2 uv=(P.xy+vec2(.24,.12)*P.z+vec2(0.,run))*vec2(6.,2.9);
    float f=mist(uv+mist(uv*.66)*1.6);
    float rim=1.-abs(dot(n,e));
    float heat=f+.33*(H-.67)-rim*.22+.053*n.y;
    vec3 c=mix(vec3(.083,.017,.009),vec3(.99,.039,.003),smoothstep(.33,.48,heat));
    c+=vec3(.45,.66,.15)*smoothstep(.48,.79,heat);
    c+=vec3(.95,.87,.77)*pow(max(0.,dot(n,normalize(e+vec3(-.5,.74,.28)))),24.);
    gl_FragColor=vec4(c,1.);
   }`
  }),cap)
  mesh59.frustumCulled=false;mesh59.visible=false;scene.add(mesh59)
  const pool=Array.from({length:cap},()=>({p:V(),v:V(),age:-1})),tmp=new T.Object3D(),col=new T.Color(),axis=V(0,1,0)
  const delta=V(),before=V(),next=V(),sep=V(),motion=V(),incoming=V(),flow=V()
  let hit=-1,prev=-1,idx=n,burst=0,exit=false,seed=59
  function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function bead(p,r,v,h){
   tmp.position.copy(p);tmp.scale.set(r,r+v.length(),r)
   tmp.quaternion.setFromUnitVectors(axis,v.normalize());tmp.updateMatrix()
   mesh59.setMatrixAt(mesh59.count,tmp.matrix)
   mesh59.setColorAt(mesh59.count++,col.setRGB(h,0,0))
  }
  function splash(p,speed,side,num){
   for(let k=0;k<num;k++){
    const d=pool[idx++];if(idx===cap)idx=n
    const theta=rand()*6.283,r=(.13+rand()**2)*speed*.71
    d.p.copy(p);d.age=0;d.life=.19+rand()*.31
    d.r=.026+.136*rand()**3;d.h=.53+.47*rand()
    d.v.copy(motion).addScaledVector(c.forward,-speed*(.29+.72*rand()))
      .addScaledVector(c.right,r*cos(theta)+side*speed*.18-motion.dot(c.right)*.32)
      .addScaledVector(c.up,r*sin(theta)+3)
   }
  }
  function clear(){
   hit=prev=-1;idx=n;exit=false;seed=59;burst=0
   for(const d of pool)d.age=-1
   mesh59.visible=false
  }
  function update(s){
   if(s<3890||s>3970||s<prev||s-prev>10&&prev>=0){if(prev>=0)clear();return}
   if(mode!=='race')return
   const dt=c.step,step=dt&&prev>=0&&s>prev
   if(!step&&s===prev)return
   prev=s;mesh59.count=0;mesh59.material.uniforms.run.value=time*7
   if(step)motion.subVectors(c.bike,c.old).multiplyScalar(1/dt)
   if(dog49.visible&&s<3934){
    dog49.updateWorldMatrix(true,false)
    const open=pass35(s,3905,3915,3924,3933)
    for(let j=0;j<n;j++){
     const d=pool[j],i=j%23,l=Math.floor(j/23),a=i*1.78+time*6
     const x=(i-11)*.421+.19*sin(a+l*.29)+.23*sin(i*8.79),y=-1.39-l*(.08+open*(.21+.33*sin(a*.32)**2))+.21*sin(a)
     const z=10.5+.71*cos(a*.54)+.44*sin(l*.46+time*10)-.055*x*x
     next.set(x,y,z).applyMatrix4(dog49.matrixWorld)
     if(step&&d.age===0){
      before.subVectors(d.p,c.old);delta.subVectors(next,c.bike).sub(before)
      const u=clamp(-before.dot(delta)/(delta.lengthSq()+1e-8))
      sep.copy(before).addScaledVector(delta,u)
      if(sep.lengthSq()<1.68&&before.dot(delta)<0){
       incoming.copy(delta).multiplyScalar(1/dt)
       const speed=clamp(incoming.length(),5,110)
       const side=clamp(sep.dot(c.right)*.61-x*.103-incoming.dot(c.right)*.006,-1,1)
       d.age=1
       if(hit<0){
        hit=s;burst=clamp(.49+speed*.011,.55,1)
        uni.bias.value.set(side*.32,clamp(sep.dot(c.up)*.25,-.24,.24))
        uni.force.value=burst
        c.magma(next.clone(),side,burst,speed)
        splash(next,speed,side,84)
       }
       splash(next,speed,side,phoneMode?4:9)
      }
     }
     d.p.copy(next);if(d.age<0)d.age=0
     if(d.age===0&&open>.01&&l>0){
      const top=pool[j-23].p
      const radius=(.035+.091*sin(i*4.92)**6+.033*cos(a*.6-l*.66)**2)*open
      bead(before.copy(top).lerp(next,.5),radius,flow.subVectors(top,next).multiplyScalar(.61),.48+.51*sin(a*.33-l*.21)**2)
     }
    }
   }
   for(let i=n;i<cap;i++){
    const d=pool[i];if(d.age<0)continue
    if((d.age+=dt)>d.life){d.age=-1;continue}
    for(let rem=dt;rem>0;rem-=1/120){
     const h=Math.min(1/120,rem)
     d.v.y-=28*h;d.v.multiplyScalar(Math.exp(-h*(.79+.09/d.r)));d.p.addScaledVector(d.v,h)
     sep.subVectors(d.p,c.bike)
     if(sep.lengthSq()<1.08){
      sep.normalize();const vn=delta.subVectors(d.v,motion).dot(sep)
      if(vn<0)d.v.addScaledVector(sep,-vn*1.36)
     }
    }
    bead(d.p,d.r*(1-(d.age/d.life)**3),flow.copy(d.v).multiplyScalar(.004),d.h*(1-.63*d.age/d.life))
   }
   mesh59.visible=mesh59.count>0;mesh59.instanceMatrix.needsUpdate=true
   if(mesh59.instanceColor)mesh59.instanceColor.needsUpdate=true
   if(hit>=0){
    const a=s-hit;uni.t.value=a
    if(a>=7&&!exit){exit=true;spatial34.impact58('wind',0,.55,1.36)}
    const q=Math.max(0,a-7),kick=burst*Math.exp(-q*.44)*sin(q*1.24)
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
     cam.rotateX(.066*kick);cam.rotateZ(.052*kick);cam.fov+=7*kick
    }
   }
  }
  // Blender Mantaflow FLIP, 32 frames, binary voxelization of the closed liquid meshes.
let baked;stream128.bind("baked",b=>baked=new Uint8Array(b))
  function block(){
   const m=new T.Data3DTexture(new Uint8Array(512000),80,80,80)
   m.format=T.RedFormat;m.minFilter=m.magFilter=T.LinearFilter;m.unpackAlignment=1
   return m
  }
  const blocks=[block(),block()]
  function loadFrame(i){
   const m=blocks[i%2]
   if(m.userData.loaded!==i){
    const a=m.image.data
    let k=0
    for(let j=i*64000;j<(i+1)*64000;j++){
     const b=baked?.[j]??0
     for(let bit=0;bit<8;bit++)a[k++]=(b>>bit&1)*255
    }
    m.userData.loaded=i;m.needsUpdate=true
   }
   return m
  }
  const overlay=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,2)
  const uni={grain:{value:grain},bias:{value:new T.Vector2()},t:{value:0},force:{value:0},aspect:{value:1},field0:{value:null},field1:{value:null},blend60:{value:0}}
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
   uniforms:uni,transparent:true,depthTest:false,depthWrite:false,
   vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:noiseCode+`
   uniform highp sampler3D field0,field1;
   varying vec2 st; uniform vec2 bias; uniform float t,force,aspect,blend60;
   float liquid(vec3 p){return mix(texture(field0,p).r,texture(field1,p).r,blend60);}
   void main(){
    vec2 p=(st-.5)*vec2(aspect,1.);
    vec2 v=p-bias;
    float a=t*.094,r=length(v),w=length(vec2(aspect,1.))*.5;
    vec3 eye=vec3(.5-bias.x*.24,.873-.016*t,.487-bias.y*.18);
    vec3 ray=normalize(vec3(v.x*1.52,-1.,v.y*1.48+.07));
    float depth=.036,peak=0.;
    vec3 pos=eye;
    for(int i=0;i<40;i++){
     pos=eye+ray*depth;
     if(max(abs(pos.x-.5),abs(pos.z-.5))>.49||pos.y<.04)break;
     float d=liquid(pos);
     peak=max(peak,d);
     if(d>.38){depth-=.013;break;}
     depth+=.023;
    }
    for(int i=0;i<3;i++){
     depth+=(liquid(eye+ray*depth)>.38?-1.:1.)*.006*exp2(-float(i));
    }
    pos=eye+ray*depth;
    vec3 e=vec3(.018,0.,0.);
    vec3 N=normalize(vec3(liquid(pos-e)-liquid(pos+e),liquid(pos-e.yxz)-liquid(pos+e.yxz),liquid(pos-e.zyx)-liquid(pos+e.zyx))-ray*.08);
    float rim=pow(clamp(1.-abs(dot(N,ray)),0.,1.),2.);
    float spec=pow(max(0.,dot(N,normalize(vec3(-.53,.48,.7)-ray))),18.);
    float inside=smoothstep(3.8,6.4,t);
    vec2 u=mix((pos.xz+pos.y*vec2(.13,-.21))*3.5,v*1.14,inside)+vec2(-a*.08,a*a*.43);
    vec2 warp=vec2(mist(u*3.+a),mist(u*4.-a*1.4))-.5;
    u+=warp*.42;
    float f=mist(u*6.+a),g=mist(u*31.-a*2.);
    float seam=abs(f+.17*(g-.5)-.47);
    float hot=f*.75+g*.25+.085*sin(u.y*9.+warp.x*5.+a*3.)+.07*rim;
    float streak=mist(vec2(u.x*20.,u.y*3.));
    float hole=length(p+bias*.31)-(w+1.05)*smoothstep(5.85,16.,t)+.61*(streak-.48);
    float front=mix((peak-.28)*.51,.67,smoothstep(3.,4.8,t));
    float edge=min(front,hole+.19*(peak-.4))+.39*(f-.5)+.17*(g-.5);
    float film=smoothstep(-.04,.018,edge);
    float crust=smoothstep(.353,.505,hot);
    vec3 color=mix(vec3(.038,.008,.018)+g*.076,vec3(.99,.045,.002),crust);
    float yellow=smoothstep(.465,.725,hot);
    color+=vec3(.34,.81,.065)*yellow*yellow;
    color+=vec3(1.,.46,.028)*(exp(-abs(edge)*22.)+.59*exp(-seam*55.));
    color+=vec3(1.,.81,.35)*spec*(1.-inside)+vec3(.38,.04,.002)*rim;
    color+=vec3(.42,.25,.035)*exp(-abs(t-5.85)*2.75)*(.45+g);
    float haze=.39*exp(-abs(edge)*8.);
    gl_FragColor=vec4(color+vec3(.48,.068,0.)*haze,max(film,haze)*smoothstep(.36,1.69,t));
   }`
  }))
  quad.frustumCulled=false;overlay.add(quad)
  function render(){
   if(hit<0||uni.t.value>16)return
   const f=clamp(uni.t.value*(2.44+forceFactor()),0,30.999),i=Math.floor(f)
   uni.field0.value=loadFrame(i);uni.field1.value=loadFrame(i+1);uni.blend60.value=f-i
   uni.aspect.value=cam.aspect
   const saved=renderer.autoClear;renderer.autoClear=false;renderer.render(overlay,eye);renderer.autoClear=saved
  }
  function forceFactor(){return .62*(burst-.75)}
  return {update,render}
 })()


 const lens49=new T.PerspectiveCamera()
 function stage49(s){
  const {root,head,body,mantle}=red49
  const act=s<3435?0:s<3722?1:2
  root.visible=s>3155&&s<3373||s>3450&&s<3665||s>3722&&s<3922
  if(!root.visible)return
  const pos=[[-20,-3,-3338,.36,.91],[-95,7,-3648,.82,1.04],[79,-1,-3898,-.47,.84]][act]
  root.position.fromArray(pos);root.rotation.y=pos[3];root.scale.setScalar(pos[4])
  if(act===0){
   const follow=pass35(s,3254,3299,3306,3341)
   root.rotation.y+=.79*follow
   root.position.x+=4*follow
   root.position.z-=10*follow
  }
  perform49(red49,left49,act,s,time,localSpeech(9));sonic89.red(red49.head)
 red49.gaze87.value.set(0,0)
 if(flying34&&act===2){
   const w=pass35(s,3808,3824,3845,3869)
   const offset=head.worldToLocal(cam.position.clone())
   red49.gaze87.value.set(pilot87.watch(head,w)*9,-w*clamp(offset.y/Math.max(1,offset.length()),-.4,.4)*6)
 }





 }

 function view49(pt,weight,angle,fov){
  if(weight<=0)return
  if(!flying34)weight*=1-.30*pass35(me.s,3577,3598,3792,3819)
  lens49.position.copy(cam.position);lens49.lookAt(pt);lens49.rotateZ(angle)
  cam.quaternion.slerp(lens49.quaternion,weight);cam.fov+=weight*(fov-cam.fov)
 }
 const flight56=new T.CatmullRomCurve3([[8,30,-3265],[7.64,30.9388,-3265.5736],[7.2813,31.879,-3266.1477],[6.9251,32.821,-3266.7229],[6.5726,33.7651,-3267.2997],[6.225,34.7113,-3267.8785],[5.8833,35.6594,-3268.46],[5.5485,36.6093,-3269.0447],[5.2217,37.5605,-3269.633],[4.9037,38.5127,-3270.2254],[4.5955,39.4654,-3270.8225],[4.2977,40.4181,-3271.4247],[4.0112,41.3701,-3272.0325],[3.7366,42.321,-3272.6464],[3.4746,43.2701,-3273.2669],[3.2255,44.2166,-3273.8943],[2.99,45.1601,-3274.5291],[2.7683,46.0998,-3275.1717],[2.5607,47.035,-3275.8226],[2.3675,47.9651,-3276.482],[2.1887,48.8894,-3277.1505],[2.0244,49.8071,-3277.8283],[1.8745,50.7176,-3278.5159],[1.739,51.6201,-3279.2135],[1.6188,52.5138,-3279.922],[1.5182,53.3964,-3280.643],[1.4586,54.2609,-3281.3837],[1.4759,55.1021,-3282.1476],[1.5745,55.9296,-3282.9203],[1.7186,56.7527,-3283.6916],[1.8801,57.5665,-3284.4698],[2.0539,58.3666,-3285.2611],[2.2402,59.1524,-3286.0654],[2.4388,59.9233,-3286.8828],[2.6491,60.6787,-3287.7137],[2.8708,61.4178,-3288.5583],[3.103,62.1402,-3289.4169],[3.3451,62.8452,-3290.2896],[3.5959,63.5321,-3291.1767],[3.8544,64.2006,-3292.0785],[4.1192,64.85,-3292.9951],[4.389,65.4798,-3293.9269],[4.6621,66.0897,-3294.8742],[4.9376,66.6794,-3295.8372],[5.2172,67.2502,-3296.8169],[5.5153,67.8087,-3297.8157],[5.8899,68.3783,-3298.8408],[6.4229,68.9605,-3299.8825],[7.1221,69.4809,-3300.8946],[7.9215,69.8696,-3301.8423],[8.7712,70.1509,-3302.7377],[9.6503,70.3842,-3303.6081],[10.5497,70.5905,-3304.4871],[11.4732,70.7487,-3305.4014],[12.4171,70.835,-3306.3407],[13.3644,70.858,-3307.2867],[14.3045,70.8409,-3308.2415],[15.2364,70.7901,-3309.2095],[16.1608,70.7003,-3310.1883],[17.0816,70.5561,-3311.1709],[18.0061,70.3305,-3312.1443],[18.9342,70.0119,-3313.1046],[19.8585,69.6214,-3314.0634],[20.7953,69.2033,-3315.038],[21.812,68.8346,-3316.0479],[22.9672,68.6142,-3317.0948],[24.22,68.5924,-3318.1329],[25.4835,68.7403,-3319.1106],[26.7219,68.9881,-3320.0229],[27.9382,69.2592,-3320.8983],[29.1406,69.4997,-3321.7661],[30.3332,69.6922,-3322.6377],[31.516,69.837,-3323.5131],[32.6891,69.9359,-3324.3911],[33.8526,69.9905,-3325.2706],[35.0067,70.0024,-3326.1507],[36.1515,69.9731,-3327.0305],[37.2872,69.9039,-3327.909],[38.4138,69.7962,-3328.7854],[39.5314,69.6513,-3329.6588],[40.6401,69.4705,-3330.5284],[41.74,69.255,-3331.3935],[42.8311,69.0059,-3332.2534],[43.9135,68.7244,-3333.1073],[44.9874,68.4117,-3333.9545],[46.053,68.0687,-3334.7945],[47.1104,67.6967,-3335.6266],[48.1598,67.2966,-3336.4502],[49.2016,66.8696,-3337.2648],[50.2361,66.4166,-3338.0697],[51.2636,65.9387,-3338.8646],[52.2847,65.4369,-3339.6488],[53.2999,64.9124,-3340.4219],[54.3097,64.3661,-3341.1834],[55.3148,63.7991,-3341.9328],[56.316,63.2125,-3342.6698],[57.3143,62.6073,-3343.3938],[58.3104,61.9846,-3344.1045],[59.3055,61.3455,-3344.8014],[60.3007,60.6912,-3345.4844],[61.2967,60.0227,-3346.1541],[62.2924,59.3412,-3346.8146],[63.2826,58.6481,-3347.4782],[64.2566,57.9445,-3348.1672],[65.1988,57.2321,-3348.9131],[66.0858,56.5119,-3349.7583],[66.8806,55.7841,-3350.7484],[67.5259,55.0447,-3351.8548],[67.9795,54.2834,-3352.9317],[68.2981,53.482,-3353.8599],[68.6068,52.6224,-3354.6326],[68.9662,51.7101,-3355.2924],[69.3584,50.7724,-3355.8963],[69.7611,49.8293,-3356.4854],[70.1688,48.8858,-3357.0698],[70.5804,47.9424,-3357.6504],[70.9956,46.9995,-3358.2269],[71.4138,46.0573,-3358.7998],[71.8347,45.1162,-3359.3689],[72.2578,44.1765,-3359.9346],[72.6829,43.2387,-3360.4971],[73.1096,42.3029,-3361.0565],[73.538,41.3694,-3361.6131],[73.9676,40.4386,-3362.1672],[74.3984,39.5105,-3362.719],[74.8303,38.5854,-3363.2689],[75.263,37.6632,-3363.8171],[75.6965,36.7439,-3364.364],[76.1306,35.8273,-3364.9099],[76.5652,34.9129,-3365.4551],[77,34,-3366]].map(a=>V(...a)),false,'catmullrom',.5)
 const gauntlet64=new T.CatmullRomCurve3([
 V(-46,24,-3640),V(-41,17,-3646),V(-29,14,-3652),V(-13,11,-3658),
 V(-3.6,7.42,-3664),V(-.6,11.15,-3670),V(1,17.64,-3676),V(6,19,-3682),V(9,22,-3688)
 ],false,'catmullrom',.5)
 function run49(s,auto){
  if(s<3150)return
  molten.uniforms.t.value=time
  stage49(s);wake49(s,auto);drawBarrage(s,auto);end49(s)
  if(s>3435&&s<3673){
   const {x,y,z}=red49.root.position
   for(let j=0;j<9;j++){
    const a=j*2.4
    steam(x+23*cos(a),y-8,-z+19*sin(a),.91,j)
   }
  }
  const {root,head}=red49,punch=s>3800?left49.punch:red49.punch
  const intro=pass35(s,3172,3192,3230,3253)
  if(intro>0){
   const face=head.localToWorld(V(0,-1.92,5)),eye=head.localToWorld(V(-11+18*hill((s-3180)/52),-.84-2*hill((s-3197)/43),31+23*hill((1-cam.aspect)/.56)))
   cam.position.lerp(eye,intro)
   view49(face.lerp(punch.getWorldPosition(V()),.57*hill((s-3233)/24)),intro,.03,50)
  }
  if(s>3236&&s<3366){
   const rail=pass35(s,3236,3253,3299,3324),track=hill((s-3257)/42)
   const face=head.getWorldPosition(V()),hand=punch.getWorldPosition(V())
   const impact=V(21,25,-3326)
   const eye=V(-4+12*track,43-13*track,-3243-22*track)
   if(auto)cam.position.lerp(eye,rail)
   const focus=hand.clone().lerp(face,.37*(1-track)).lerp(impact,.17+.68*track)
   view49(focus,rail,.082-.146*track,60+10*track)
   if(auto){
    const w=pass35(s,3236,3249,3284,3297),tight=pass35(s,3249,3260,3280,3291)
    const aim=head.localToWorld(V(0,-1.85,5))
    const wide=root.localToWorld(V(-48,20,94+23*hill((1-cam.aspect)/.56)))
    const near=head.localToWorld(V(8-14*hill((s-3256)/28),-1.72,30+19*hill((1-cam.aspect)/.56)))
    cam.position.lerp(wide.lerp(near,tight),w)
    const center=aim.clone().lerp(hand,.48*(1-tight))
    center.y-=10*(1-tight)
    view49(center,w,.04-.103*tight,59-11*tight)
   }
   if(auto){
    const arc=clamp((s-3301)/65)
    const blend=pass35(s,3297,3304,3353,3366)
    cam.position.lerp(flight56.getPoint(arc),blend)
    const enter=hill((s-3300)/19),release=hill((s-3320)/30)
    const target=impact.clone().lerp(V(35,46,-3329),enter)
    target.lerp(cam.position.clone().add(V(18,-10,-38)),release)
    const bank=-.062-.123*bellRide(s-3314,9)+.136*bellRide(s-3331,11)-.057*bellRide(s-3349,10)
    view49(target,pass35(s,3296,3303,3348,3366),bank,70+11*enter-6*release)
   }else view49(impact,.76*pass35(s,3298,3306,3317,3336),-.06,78)
   const age=Math.max(0,s-3299),kick=bellRide(s-3300,2.05)
   const vibration=Math.exp(-age*.34)*hill(age/.65)
   cam.rotateZ(.033*vibration*sin(age*2.26))
   cam.position.z+=1.58*kick;cam.position.y+=.46*vibration*sin(age*2.7)
   cam.fov+=kick*4.1
   whiteout=Math.max(whiteout,.145*bellRide(s-3300,1.15))
  }
  if(s>3515&&s<3619){
   const volley=pass35(s,3525,3551,3575,3600)
   const face=head.getWorldPosition(V())
   const focus=face.clone().lerp(punch.getWorldPosition(V()),.29)
   focus.y+=hill((s-3556)/21)*15
   const rail=root.localToWorld(V(-13,31,69+25*hill((1-cam.aspect)/.62)))
   cam.position.lerp(rail,(auto?.84:.48)*pass35(s,3522,3561,3576,3601))
   view49(focus,volley,-.09,71)
  }
  if(s>=3585&&s<3830){
   if(auto){const q2=pass35(s,3657,3683,3692,3711),q3=pass35(s,3733,3749,3758,3774);cam.position.x+=19*q3-17*q2;cam.position.y+=10*q2+5*q3}
   for(let o of squad49.targets){
    const u=s-o.at
    view49(V(o.x,o.y+8+Math.max(0,-u)*.96,-o.z),(o.at===3684||o.at===3749)?pass35(u,-29,-11,10,25)*.91:pass35(u,-29,-11,3,23)*.86,.12*Math.sign(o.x),78)
   }
  }
  for(const [z,k] of [[3608,-1],[3650,1],[3708,-1],[3732,1],[3777,-1],[3810,1]]){
   const t=s-z,duck=bellRide(t-1,3.65),track=pass35(t,-15,-7,-3,6)
   if(auto){cam.position.y-=duck*1.28;cam.position.x+=k*1.56*bellRide(t,5)}
   cam.rotateX((z===3608?.82:z===3777?.77:.49)*track-.10*duck);cam.rotateZ(k*(.34*bellRide(t,6)-.18*bellRide(t-8,6)))
   cam.fov+=(98-cam.fov)*duck
  }
  if(auto&&s>3607&&s<3723){
    const u=s-3629,b=s-3684
    const lean=pass35(u,-21,9,14,34),dive=pass35(b,-23,10,12,38)
    cam.position.x+=-16.8*lean+30*dive-2.7*bellRide(b-13,4.6)
    cam.position.y+=-5.4*lean+5.2*dive+2.4*bellRide(b-14,4.7)
    for(const [dt,x,z,sign] of [[u,-40,3672,-1],[b,34,3727,1]]){
     const hold=pass35(dt,-16,-7,15,31)
     const look=V(x,9+Math.max(0,-dt)*2.45,-z)
     look.lerp(cam.position.clone().add(V(sign*6,-5,-26)),hill((dt-1)/14))
     view49(look,hold,.088*sign-.205*sign*bellRide(dt-11,6),64+24*hill((dt+3)/16))
     const thud=bellRide(dt-1,2.6)
     cam.position.y+=.28*thud*sin(3*dt);cam.fov+=5*thud
    }
  }
  if(auto&&s>3640&&s<3688){
   const w=pass35(s,3640,3650,3678,3688)
   const p=gauntlet64.getPoint(clamp((s-3640)/48))
   cam.position.lerp(p,w)
   const aim=gauntlet64.getPoint(clamp((s+10-3640)/48))
   aim.y-=2.9*bellRide(s-3671,4.4);aim.y+=4.2*bellRide(s-3659,7)+1.5*bellRide(s-3650,5)
   aim.lerp(V(34,10,-3727),hill((s-3672)/12))
   const bank=.29*bellRide(s-3654,5)-.28*bellRide(s-3665,4.8)+.23*bellRide(s-3674,4.3)
   view49(aim,w,bank,79+14*bellRide(s-3666,5)+9*bellRide(s-3676,4))
  }
  if(s>3810&&s<3869){
    const w=pass35(s,3810,3823,3840,3859)
    const track=hill((s-3832)/14)
    if(auto)cam.position.lerp(root.localToWorld(V(14-18*track,56-13*track,39+49*track+31*hill((1-cam.aspect)/.62))),w)
    view49(head.getWorldPosition(V()).lerp(punch.getWorldPosition(V()),.265+.52*track),w*(auto?1:.66),.07,47+26*track)
    if(s>3835){
     const p=punch.getWorldPosition(V()),size=bellRide(s-3846,4.1)*52
     add(glow,0xffd470,p.x,p.y,p.z+1,size,size,1,0)
     whiteout=Math.max(whiteout,.16*bellRide(s-3847,2.5))
    }
  }
  dog49.visible=s>3837&&s<3943
  if(dog49.visible){
   const dt=s-3838,d=hill(dt/54)
   const close=hill((s-3892)/17),enter=hill((s-3909)/13),exit=hill((s-3922)/13)
   const goal=path(s+28)
   if(!auto)goal.copy(road(s+25,me.x,7))
   goal.x+=16*sin(dt*.106);goal.y+=6+6*sin(dt*.134)
   if(auto&&s>3864)goal.lerp(cam.position.clone().add(V(0,3.5,-27)),pass35(s,3864,3895,3902,3910)*.86)
   goal.lerp((auto?cam.position.clone():V(X(s)+.61*me.x,rideHeight(s)+2.2,-s)).add(V(.22*sin(dt*.4)+exit*4,3.21+1.43*enter+exit*21,-24.5+16.35*enter+17*exit)),close)
   dog49.position.copy(punch.getWorldPosition(V())).lerp(goal,d)
   dog49.scale.setScalar((.81+.24*close)*pass35(s,3837,3855,3932,3944))
   dog49.lookAt(cam.position);dog49.rotateY(.61*sin((s-3915)/16)*(1-close))
   dog49.rotateZ(.137*sin(dt*.155))
   dog49.quaternion.slerp(new T.Quaternion().setFromEuler(new T.Euler(.155-.12*enter+.07*exit,.033*sin(dt*.25),.035*sin(dt*.47))),close)
   dog49.userData.extend52(punch.getWorldPosition(V()),dt)
   hd49(s)
   const target=dog49.position.clone().add(V(0,-1.09-2.97*close,0))
   // Carry the sightline through the open jaw instead of tracking it behind the rider.
   target.lerp(cam.position.clone().add(V(.33,.91,-24)),hill((s-3920)/7))
   view49(target,pass35(s,3838,3851,3921,3934)*(auto?.985:.65),.11-.26*exit,76+11*close+12*enter)
   whiteout=Math.max(whiteout,.18*bellRide(s-3925,1.76))
  }
  if(auto&&s>3733&&s<3820){
   // Dive down the rolling edge, fly through the hot core, pull up in the soot.
   const w=pass35(s,3733,3757,3799,3820)
   const dive=hill((s-3747)/22),lift=hill((s-3778)/20)
   const bank=hill((s-3786)/31)
   const xx=40-15*dive+20*bank,yy=42-25*dive+51*lift-47*hill((s-3799)/21)
   const blast=bellRide(s-3771,5.8),release=bellRide(s-3788,8)
   cam.position.lerp(V(xx+.135*blast*sin(time*48),yy+.22*blast*sin(time*59),-s),w)
   const pitch=-.66+.74*hill((s-3753)/17)+.86*hill((s-3770)/14)-1.53*hill((s-3789)/14)
   const turn=-.47+.58*dive+.53*hill((s-3786)/13)
   const roll=-.24+.57*hill((s-3756)/20)-.68*hill((s-3780)/18)+.41*bank
   lens49.rotation.set(pitch,-turn,roll+.032*blast*sin(time*39),'YXZ')
   cam.quaternion.slerp(lens49.quaternion,w)
   cam.fov+=(79+13*blast+19*release-cam.fov)*w
  }
  if(!auto)cam.rotateX(.29*pass35(s,4016,4042,4062,4089))
  if(auto&&s>3920){
   cam.rotateX(.23*bellRide(s-3950,30)+.17*bellRide(s-4070,16))
   cam.rotateZ(.1*bellRide(s-4017,9)-.14*bellRide(s-4091,12))
  }
  if(s>3175){
   zoneLabel.innerText='03　/　'+(s<3235?'해군 대장 아카이누':s<3340?'대분화':s<3518?'화산 협곡':s<3808?'유성화산':s<3952?'견신홍련':s<4130?'해군본부 붕괴':'최후의 탈출')
   caption.hidden=true
  }
 }

// Volcano barrage. The +Y axis of each projectile runs through the knuckles.
// Deterministic course-space ballistic curves keep handoff and collisions repeatable.
function barrage49(){
 const uniform={grain:{value:grain},timer:coastAge}
 const crust=new T.ShaderMaterial({uniforms:uniform,vertexShader:`
 varying vec3 obj,nn,eye;uniform float timer;
 void main(){
  vec3 p=position;
  float t=timer*3.+instanceMatrix[3].x;
  float heat=sin(6.2*p.x+3.*p.z+t)*sin(4.7*p.y-4.2*p.x+t*.61)*sin(p.z*5.8-t*.45);
  vec4 v=modelViewMatrix*instanceMatrix*vec4(p+.053*heat*normal,1.);
  obj=p;eye=-v.xyz;nn=normalMatrix*mat3(instanceMatrix)*normal;
  gl_Position=projectionMatrix*v;
 }`,fragmentShader:noiseCode+`
 varying vec3 obj,nn,eye;uniform float timer;
 void main(){
  vec3 n=normalize(nn);
  vec2 p=vec2(obj.x+obj.z*.63,obj.y-.28*obj.z)*5.5;
  vec2 drift=vec2(.08*timer,timer*1.33);
  float fold=mist(p*.8+drift);
  vec2 uv=p+vec2(fold, mist(p*.81+drift+21.))*2.9;
  float h=.69*mist(uv+drift*.38)+.31*mist(vec2(obj.z,obj.y-.48*obj.x)*13.-drift*.28),grain49=nz(p*12.);
  float crack=1.-smoothstep(.004,.041,abs(.508-mist(uv*1.46+drift)));
  float flow=smoothstep(.458,.639,h+.085*(grain49-.5)-obj.y*.025);
  float rim=pow(1.-abs(dot(normalize(eye),n)),2.8);
  float light=clamp(flow+.48*crack+.23*rim,0.,1.);
  vec3 stone=vec3(.097,.027,.015)*(.26+grain49)*(.86+.5*n.y);
  vec3 magma=vec3(1.59,.009,.0006)*pow(light,2.)+vec3(1.,.82,.04)*pow(light,10.)+vec3(.56,.157,.004)*pow(crack,3.);
  float crag=.24+.76*abs(dot(normalize(cross(dFdx(eye),dFdy(eye))),normalize(vec3(.41,.68,.5))));
  gl_FragColor=vec4(stone*crag+magma+vec3(1.,.17,.016)*rim*.34,1.);
 }`})
 function geometry(){
  const v=[],n=[]
  function lump(x,y,z,a,b,c,r){
   const g=new T.IcosahedronGeometry(1,2);g.scale(a,b,c);g.rotateZ(r);g.translate(x,y,z)
   v.push(...g.attributes.position.array);n.push(...g.attributes.normal.array)
  }
  lump(0,-.19,0,1,1,.92,0);lump(0,-1.1,0,.73,1.21,.63,0)
  for(let j=0;j<4;j++){
   const x=(j-1.5)*.49
   lump(x,.59-.063*(j-1)**2,0,.316,.79,.7,.054*(j-1))
   lump(x,.41,.61,.277,.51,.36,.076*(j-1))
  }
  lump(-.35,-.03,.79,.74,.33,.4,-.37)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
  return g
 }
 const fist=batch(geo52("Fist"),crust,22),stone=batch(new T.IcosahedronGeometry(1,1),crust,104)
 const tailMat=new T.ShaderMaterial({uniforms:uniform,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:`
 varying vec2 v;varying float seed;uniform float timer;
 void main(){
  seed=fract(length(instanceMatrix[0].xyz)*.19);
  vec3 p=position;
  float u=uv.y;
  p.y=-u*12.-.28;
  p.x*=1.48-u*.7;
  p.x+=u*(.28*sin(12.*u-8.*timer+seed*84.)+.47*sin(u*5.-3.*timer));
  v=uv;
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
 }`,fragmentShader:noiseCode+`
 varying vec2 v;varying float seed; uniform float timer;
 void main(){
  vec2 p=vec2(v.x*7.,v.y*11.-timer*6.3)+seed*73.;
  float n=mist(p+mist(p*.55)*2.72);
  float u=v.y;
  float d=abs(v.x-.5)*2.;
  float f=clamp(1.38-d-.76*u+(n-.56)*1.8,0.,1.);
  float alpha=f*smoothstep(0.,.076,u)*(1.-smoothstep(.45,.99,u));
  gl_FragColor=vec4(vec3(1.54,.168,.011)*(.44+f*f)+vec3(1.,.72,.127)*pow(f,6.),alpha*1.08);
 }`})
 tailMat.forceSinglePass=true
 const tail=batch(new T.PlaneGeometry(2,1,1,16),tailMat,240)
 batches.push(fist,stone,tail)
 const m=new T.Object3D(),c=new T.Color(),v=V(),p=V(),h=V(),normal=V()
 const meteors=[]
 function lob(start,end,from,to,r,hero,id,fall=16){
  meteors.push({start,end,from,to,r,hero,id,fall})
 }
 for(const [i,{x,y,z,at}] of squad49.targets.entries()){
  const k=i%2?1:-1
  lob(at-42,at+4,V(x-52*k,y+126,-z-46),V(x+5*k,y-7,-z+2),7.18,true,11+i,10)
 }
 // Strafe the line of sight. Position at the encounter itself is constrained
 // to clear the eye, independently from the ship impacts behind it.
 const flybys=[[3608,-1,3.4],[3650,1,3.05],[3708,-1,3.7],[3732,1,2.4],[3777,-1,3.45],[3810,1,3.6]]
 for(let [at,k,r] of flybys){
  let q=path(at);q.y+=r+2.05;q.x+=k*r*.62;q.z-=2.7
  const d=V(-2.43*k,-1.77,1.71)
  lob(at-31,at+10,q.clone().addScaledVector(d,-31),q.clone().addScaledVector(d,10),r,true,at,0)
 }
 for(let i=0;i<99;i++){
  const z=3647+i*2.64,at=z-41-32*cos(17*i)**2
  const k=i%2?1:-1,x=path(z).x+k*(17+104*sin(43.2*i)**2)
  lob(at-42-23*sin(184*i)**2,at,V(x+52*cos(i*8),135+39*sin(i*41),-z-53),V(x,-6,-z),.67+1.87*sin(i*76)**2,i%6===0,i+132,17)
 }
 const launches=[]
 for(let j=0;j<6;j++)launches.push({hand:j%2?left49.punch:red49.punch,at:3544+j*9,x:j%2?1:-1,old:V()})
 function draw(b,pos,dir,r,id,trail=false){
  m.position.copy(pos);m.quaternion.setFromUnitVectors(qUp,normal.copy(dir).normalize());m.rotateY(id*3.25+time*.37)
  m.scale.setScalar(r)
  if(trail){
   const q=V().subVectors(cam.position,pos).applyQuaternion(m.quaternion.clone().invert())
   m.rotateY(Math.atan2(q.x,q.z))
  }
  for(let i=0;i<(trail?2:1);i++){
   if(b.count>=b.instanceMatrix.count)return
   if(i)m.rotateY(1.39)
   m.updateMatrix();b.setMatrixAt(b.count,m.matrix);b.setColorAt(b.count++,c.setRGB((id*.633+i*.34)%1,1,1))
  }
 }
 function flame(id,hero,pos,dir,r){
  if(r<.025)return
  draw(hero?fist:stone,pos,dir,r,id)
  draw(tail,pos,dir,r,id,true)
  const x=pos.x,y=pos.y,z=pos.z
  add(glow,0xff5409,x,y,z,5*r,5*r,1,0)
  for(let j=0;j<(hero?20:4);j++){
   const u=(time*1.083+j*.618+id*.7)%1,angle=j*2.4+id
   const w=(1-u)*r*(.04+.11*sin(j*18)**2)
   h.copy(pos).addScaledVector(normal,-(1+u*9)*r)
   h.x+=r*cos(angle)*(.85+u*1.45);h.z+=r*sin(angle)*(.85+u*1.45)
   add(embers,j%3?0xff680c:0xffdc93,h.x,h.y,h.z,w,3*w,w,angle)
   if(hero&&j%4===0)add(smoke,0x492729,h.x,h.y,h.z,r*(2+u),r*(2+u),1,0)
  }
 }
 const spray55=new Int16Array(decode127(ASSET("spray-0")).buffer)
 const melt=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshStandardMaterial({color:0xf8540c,emissive:0xf33402,roughness:.24}),204)
 melt.frustumCulled=false;environment.add(melt);melt.visible=false
 const axis55=V(),up55=V(0,1,0)
 const collision=V(21,25,-3326),axis=V()
 function erupt(s){
  const t=(s-3299)/45
  melt.visible=t>=0&&t<.8
  if(melt.visible){
    const f=45*t,base=Math.floor(f),a=f-base
    let o=base*1224
    const get=k=>((1-a)*spray55[o+k]+a*spray55[o+1224+k])/128
    for(let i=0;i<204;i++,o+=6){
     m.position.set(21+get(0),25+get(1),-3326+get(2))
     axis55.set(get(3),get(4),get(5))
     const r=(.18+.57*(1-i%12/12))*(1-hill((f-17)/19))
     m.scale.set(r,r*(1+.034*axis55.length()),r)
     m.quaternion.setFromUnitVectors(up55,axis55.normalize());m.updateMatrix()
     melt.setMatrixAt(i,m.matrix)
    }
    melt.instanceMatrix.needsUpdate=true
    melt.material.emissiveIntensity=1.41-1.09*t
  }
  if(t<0||t>1)return
  const expansion=1-(1-t)**3
  for(let j=0;j<65;j++){
   const a=j*2.4,dist=(11+19*sin(j*41)**2)*expansion
   const x=collision.x+dist*cos(a),z=collision.z+dist*sin(a),y=collision.y+t*(13+29*sin(j*7)**2-31*t)
   const size=(1-t)*(.12+.65*sin(39*j)**2)
   add(j%3?debris:embers,j%3?0x41170a:0xffbe57,x,y,z,size,size*1.65,size,a+t*6)
   if(j%4===1)add(smoke,0x532f23,x,y+12*t,z,(7+20*t)*(1-t),(12+19*t)*(1-t),1,a+t)
   if(j%5===2&&t<.61){
    const r=(1.52+1.3*cos(13*j)**2)*(1-hill(t/.61))
    axis.set(cos(a),.68+sin(11*j)**2-2.3*t,sin(a));p.set(x,y,z)
    draw(stone,p,axis,r,j+16)
    add(glow,0xff6a08,x,y,z,7*r,7*r,1,0)
   }
  }
 }
 return function drawBarrage(s,auto){
  erupt(s)
  if(s>3300&&s<3440)for(let i=0;i<39;i++){
   const seed=i*2.39996,lag=1+15*sin(i*37.82)**4
   const dy=14+61*cos(i*8.73)**2,life=35+7.2*Math.sqrt(dy)+11*sin(i*31.4)
   const u=(s-3300-lag)/life
   if(u<=0||u>=1)continue
   const dx=74*cos(seed)-14,dz=25+57*sin(seed),ax=7*cos(i*13.7),az=8*sin(i*24.2)
   const v0=4*dy-25
   p.set(21+ax+dx*u,25+v0*u-4*dy*u*u,-3329+az-dz*u)
   v.set(dx,v0-8*dy*u,-dz)
   const size=(.45+1.83*sin(14*i)**6)*pass35(u,0,.055,.86,1)
   if(i%4===1)flame(i+255,false,p,v,size)
   else{
    draw(stone,p,v,size,i+255)
    add(glow,0xff590e,p.x,p.y,p.z,size*3.6,size*3.6,1,0)
    const haze=size*(1.1+2*u)
    add(smoke,0x6f4031,p.x-dx*.028,p.y-v.y*.028,p.z+dz*.028,haze,haze,1,seed+u)
   }
  }
  if(s<3542||s>3836)return
  for(let j=0;j<launches.length;j++){
   const a=launches[j],u=(s-a.at)/35
   if(u>=1)continue
   if(u<0||!Number.isFinite(a.last69)||s<a.last69||s-a.last69>3||a.last69<a.at)a.hand.getWorldPosition(a.old)
   a.last69=s
   if(u<0)continue
   v.set(a.x*(.24+j*.046),1,-.42)
   p.copy(a.old).addScaledVector(v,163*u)
   flame(27+j,true,p,v,5.83*(1-hill((u-.8)/.2)))
  }
  for(let o of meteors){
   const {from,to,start,end,id,r,hero,fall}=o,u=(s-start)/(end-start)
   if(u<0||u>1)continue
   p.lerpVectors(from,to,u);p.y+=4*fall*u*(1-u)
   v.subVectors(to,from);v.y+=4*fall*(1-2*u)
   if(id>3500&&!auto){p.x+=X(end-10)+.78*me.x-path(end-10).x;p.y+=Y(end-10)+4.58+(id===3708?.86:0)-path(end-10).y}
   if(id>3500){
    const proximity=pass35(s-id,-13,-3,1,6)
    if(id===3608){
     p.y-=1.38*proximity;p.x-=.82*proximity;p.z-=.54*proximity
    }
    visor63.fist(s,p,r)
   }
   if(id>=11&&id<=14){
    const target=squad49.targets[id-11],dt=s-target.at
    p.set(target.x+1+(id%2?-1:1)*dt*1.22,target.y+8-dt*3.08,-target.z-2+dt*1.06)
    v.set(id%2?-1.22:1.22,-3.08,1.06)
    visor63.fist(s,p,r);flame(id,hero,p,v,r*hill(u/.09)*(1-hill((dt-.2)/3.7)))
   }else flame(id,hero,p,v,r*(id===3608?1+.23*bellRide(s-id,5):1)*hill(u/.09)*(1-hill((u-.96)/.04)))
  }
 }
}
const drawBarrage=barrage49()

// Fracturing ice: the impact wave advances from the inside out. Individual
// wedges start in their precise pre-fracture positions instead of appearing on a cut.
function calving49(){
 const iceBank=group(environment),slabs=[],fogIce=group(iceBank)
 const fault=V(61,31,-3336)
 const unit=new T.OctahedronGeometry(1,0)
 const hail=batch(unit,new T.MeshStandardMaterial({roughness:.18,metalness:.17,flatShading:true}),328)
 batches.push(hail)
 const vapor=new T.SpriteMaterial({map:cloudMap,color:0xb2deed,transparent:true,depthWrite:false})
 const clouds=[]
 for(let j=0;j<28;j++){
  const sp=new T.Sprite(vapor.clone());fogIce.add(sp);clouds.push(sp)
 }
 let seed=917
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 gleam(iceBank,0,0,0,0xffbc64,1,1);const flashIce=iceBank.children[1]
 const {cells,hits,poses}=ASSET("cells-0")
 const motion=new Int16Array(decode127(poses).buffer)
 const positions=[],indices=[],lines=[],wave=[],centers=[],local=[]
 for(const [p,v,faces,shell] of cells){
  const offset=positions.length/3
  for(const u of v){positions.push(...u);centers.push(...p);local.push(V(...u))}
  for(const f of faces)for(let i=2;i<f.length;i++)indices.push(offset+f[0],offset+f[i-1],offset+f[i])
  for(const f of shell)for(let i=0;i<f.length;i++){
   const start=V(...v[f[i]]).add(V(...p)),end=V(...v[f[(i+1)%f.length]]).add(V(...p))
   for(let n=0;n<5;n++)for(let e=0;e<2;e++){
    const u=(n+e)*.2,a=start.clone().lerp(end,u).multiplyScalar(1.003)
    a.y+=.38*sin(PI*u)*sin(a.x*2+a.z)
    lines.push(...a.toArray());wave.push(a.distanceTo(V(-40,-6,10))*.119)
   }
  }
 }
 const g=new T.BufferGeometry(),frame54={value:-20}
 const attr=new T.Float32BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',attr);g.setIndex(indices)
 g.setAttribute('rest55',new T.Float32BufferAttribute(positions.map((x,i)=>x+centers[i]),3))
 const center=V(),rot=new T.Quaternion(),point=V(),locs=cells.map(()=>V())
 const count=cells.length,stride=count*7,extent55=cells.map(c=>Math.max(...c[1].map(v=>Math.hypot(...v))))
 let previous=-1
 function advance55(t){
  const frame=Math.min(91.99,Math.max(0,t*1.15)),j=Math.floor(frame),u=frame-j
  if(previous===frame)return
  previous=frame
  let off=j*stride,k=0
  const interpolate=i=>motion[off+i]+(motion[off+i+stride]-motion[off+i])*u
  for(let n=0;n<count;n++,off+=7){
   center.set(interpolate(0)/64,interpolate(1)/64,interpolate(2)/64)
   rot.set(interpolate(3),interpolate(4),interpolate(5),interpolate(6)).normalize()
   const radius=extent55[n]*.72
   if(t>0)contact58.piece(n,center,rot,iceBank,radius,null,Math.min(740,11*radius**3),false)
   locs[n].copy(center);const gap=1
   for(let l=0;l<cells[n][1].length;l++,k++){
    point.fromArray(normalRest56,k*3).applyQuaternion(rot)
    g.attributes.normal.setXYZ(k,point.x,point.y,point.z)
    point.copy(local[k]).multiplyScalar(gap).applyQuaternion(rot).add(center)
    attr.setXYZ(k,point.x,point.y,point.z)
   }
  }
  attr.needsUpdate=true;g.attributes.normal.needsUpdate=true
 }
 g.computeVertexNormals()
 const normalRest56=g.attributes.normal.array.slice()
 advance55(0)
 const glacier=iceSkin.clone();glacier.uniforms=Object.assign({},iceSkin.uniforms,{frame54})
 glacier.vertexShader='attribute vec3 rest55;varying vec3 rest54;'+glacier.vertexShader.replace('w=(modelMatrix','rest54=rest55;w=(modelMatrix')
 glacier.fragmentShader='varying vec3 rest54;uniform float frame54;'+glacier.fragmentShader.replace('float height=smoothstep','float height=smoothstep').replace('float rad=','float rad=').replace('vec2 p=vec2(w.x+.81*w.z,w.y+.16*w.z-.09*w.x);','vec2 p=vec2(rest54.x+.81*rest54.z,rest54.y+.16*rest54.z-.09*rest54.x);').replace('#include <colorspace_fragment>',`
 float rad=length(rest54-vec3(-40.,-6.,10.));
 gl_FragColor.rgb*=vec3(.72,.93,1.04);
 float melt63=(1.-smoothstep(6.,32.,rad+6.*(shards-.5)))*smoothstep(-8.,4.,frame54)*(1.-smoothstep(18.,48.,frame54));
 vec2 run63=rest54.xy*vec2(.96,.21)+vec2(0.,frame54*.19);
 float water63=mist(run63+warp*.42);
 float wet63=smoothstep(.31,.65,water63)*melt63;
 gl_FragColor.rgb*=1.-wet63*.47;
 gl_FragColor.rgb+=wet63*vec3(1.2,.57,.26)*pow(max(dot(ray,normalize(vec3(-.51,.43,.77))),0.),9.);
 gl_FragColor.rgb+=melt63*vec3(.52,.108,.014)*smoothstep(.55,.75,water63);
 gl_FragColor.rgb+=vec3(.66,.78,.81)*melt63*exp(-abs(water63-.58)*71.);
 gl_FragColor.rgb+=vec3(1.15,.25,.027)*exp(-rad*.054)*smoothstep(-18.,0.,frame54)*(1.-smoothstep(3.,24.,frame54));
 #include <colorspace_fragment>`)
 const block=mesh(iceBank,g,glacier,0,0,0);block.frustumCulled=false
 const seams=new T.BufferGeometry()
 seams.setAttribute('position',new T.Float32BufferAttribute(lines,3));seams.setAttribute('delay',new T.Float32BufferAttribute(wave,1))
 iceBank.add(new T.LineSegments(seams,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{frame54},vertexShader:`
 uniform float frame54;attribute float delay;varying float fade;
 void main(){float t=frame54-delay;fade=smoothstep(-.4,.24,t)*(1.-smoothstep(.57,2.8,t));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`varying float fade;void main(){gl_FragColor=vec4(.78,.97,1.,fade);}`})))
 return s=>{
  iceBank.visible=s>3190&&s<3396
  if(!iceBank.visible)return
  const t=s-3299
  iceBank.position.copy(fault)
  iceBank.position.y+=29*(1-hill((s-3200)/99))
  frame54.value=t;advance55(t)
  const flash=bellRide(t-3,4)
  flashIce.position.set(-40,-6,11);flashIce.scale.setScalar(flash*146)
  fogIce.position.set(-40,-6,10)
  for(const sp of clouds)if(t<0)sp.material.opacity=0
  if(t<0)return
  if(t<26)for(let i=0;i<100;i++){
    const a=i*2.4,b=sin(i*93),d=t*(1.44+1.22*b*b),w=(1-t/26)*(.058+.19*cos(i*6)**2)
    add(hail,0xc2ecff,21+d*sin(a),24+d*cos(a)-.028*t*t,-3325+d*(.57+.51*b),w,3*w,w,a+t*.55)
  }
  let chips=0
  for(const [when,left,right] of hits){
   const age=t*1.15-when
   if(age<0||age>9||when<cells[left][5]+2)continue
   const pos=locs[left],other=locs[right],a=age/9
   if(when>11&&chips<50){
    const r=(4+12*a)*(1-a)
    add(smoke,0xaadcf3,61+pos.x,31+pos.y+2*a,-3336+pos.z,r,r,1,left+a)
   }
   for(let i=0;i<5&&chips<66;i++,chips++){
    const b=left+i*2.4,w=.32*(1-a)
    add(hail,0xdbfaff,61+.5*(pos.x+other.x)+8*a*cos(b),31+.5*(pos.y+other.y)+6*a*sin(b)-4*a*a,-3336+.5*(pos.z+other.z)+7*a*sin(b*7),w,1.6*w,w,age*2.4)
   }
  }
  const u=t/29
  for(let j=0;j<clouds.length;j++){
   const a=j*2.4,sp=clouds[j],d=6+15*sin(21*j)**2
   const age=Math.max(0,t-6*sin(j*21)**2),spread=1-Math.exp(-age*.066)
   sp.position.set(cos(a)*(2+spread*d)-age*.21,sin(a)*(3+spread*d)+age*.44,4+spread*(5+6*sin(j)))
   if(j>=18){
    const u=clamp(age/22)
    sp.position.set(cos(a)*(4+u*18),sin(a)*5+u*24,5+u*(5+5*sin(a)))
    sp.material.color.setHex(0xffd9c4).lerp(new T.Color(0xcce7ef),u)
    sp.material.opacity=.39*hill(age/2.6)*(1-hill((u-.27)/.73))
    sp.material.rotation=a+u*1.4;sp.scale.setScalar(2+17*Math.sqrt(u));continue
   }
   sp.material.opacity=(.22+.21*sin(j*4)**2)*hill(age/4)*(1-hill((age-5)/31))
   sp.material.rotation=a+spread*.73
   sp.scale.setScalar(3+spread*19)
  }
  for(let j=0;j<220;j++){
   const a=2.4*j,dt=Math.max(0,t-6*sin(j*71)**2)/29,r=dt*(17+35*sin(j*27)**2),size=(.06+.34*cos(j*3.7)**2)*hill(dt*11)*(1-hill((t-18)/37))
   const y=24+dt*(24+39*cos(a)-25*dt)
   add(hail,j%3?0x8fd9ef:0xeaffff,21+r*sin(a),y,-3329+r*cos(45*j)+6,size,(1.35+1.34*sin(j*8)**2)*size,1.42*size,a+dt*(5+9*sin(j)))
  }
 }
}
 // The glacier displaces a curling front across the mouth of the channel.
 const surge64=(()=>{
  const g=new T.PlaneGeometry(1,1,96,22),p=g.attributes.position,uv=g.attributes.uv
  const surface=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{grain:{value:grain},age:{value:0}},
   vertexShader:`varying vec2 coord; varying vec3 world;
    void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:noiseCode+`
    varying vec2 coord; varying vec3 world; uniform float age;
    void main(){
     vec2 st=vec2(coord.x*78.,coord.y*6.-age*.063);
     float n=mist(st+.87*mist(st*.38));
     float foam=smoothstep(.32,.74,coord.y+.83*(n-.48)+.22*mist(st*3.));
     float sparkle=mist(st*3.3+vec2(0.,-age*.17));
     vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
     vec3 view=normalize(cameraPosition-world);
     float rim=pow(1.-clamp(abs(dot(view,normal)),0.,1.),3.);
     vec3 color=mix(vec3(.025,.095,.14),vec3(.065,.33,.43),coord.y*(.27+1.1*n));
     color+=rim*vec3(.39,.27,.24)+vec3(.59,.42,.32)*smoothstep(.62,.84,sparkle);
     color=mix(color,vec3(.74,.87,.91)*(.6+.59*sparkle),foam);
     gl_FragColor=vec4(mix(color,vec3(.76,.57,.48),.35*smoothstep(30.,155.,distance(cameraPosition,world))),1.);
    }`})
  const foam64=batch(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:cloudMap,depthWrite:false,transparent:true,opacity:.75}),132)
  batches.push(foam64);const front=new T.Mesh(g,surface);front.frustumCulled=false;environment.add(front)
  return s=>{
   front.visible=s>3317&&s<3412
   if(!front.visible)return
   const t=s-3317,h=pass35(t,0,27,48,78)
   surface.uniforms.age.value=t
   for(let i=0;i<p.count;i++){
    const a=(uv.getX(i)-.5)*2.21+.61,v=uv.getY(i)
    const crest=sin(v*PI*.65)
    const swell=h*(1+.12*sin(17*a+.19*t)+.067*sin(77*a-t*.21)+.03*cos(191*a))
    const r=24+1.29*t+(v-.35)*36+swell*(9*sin(v*PI)-19*v**6+sin(a*31+t*.21)*2.4)
    const high=(crest**2*24+4*v)*swell*(1.-.42*hill((t-41)/24)*sin(a*24+t*.15)**2)
    p.setXYZ(i,21+sin(a)*r,-8+high+.85*sin(a*49+t*.35)*v,-3326-cos(a)*r)
    if(v>.97&&i%2===0){
     let w=h*(2.8+2.4*cos(a*51)**2)
     add(smoke,0xc1e9f4,p.getX(i),p.getY(i)+1.4,p.getZ(i),2.1*w,w,1,a)
    }
   }
   for(let i=0;i<128;i++){
    const a=.66+.91*sin(2.4*i),q=clamp((t-33-18*sin(i*32)**2)/31)
    if(q<=0||q>=1)continue
    const radius=82+14*q+8*cos(i*13)
    const x=21+radius*sin(a),y=6+q*(65+31*sin(i*4)**2-67*q),z=-3326-radius*cos(a)
    const w=(6+14*q)*sin(PI*q)
    dummy.position.set(x,y,z);dummy.quaternion.copy(cam.quaternion);dummy.rotateZ(i+q)
    dummy.scale.set(w*1.44,w*1.68,1);dummy.updateMatrix()
    foam64.setMatrixAt(foam64.count,dummy.matrix)
    foam64.setColorAt(foam64.count++,paint.setHex(q>.47?0xffead3:0xdbf6ff))
   }
   p.needsUpdate=true
  }
 })()

const crack49=calving49()

































 function weather39(s){
 const near=pass35(s,3170,3250,4150,4200)
 if(!near)return
 const first=Math.floor(s/6)
 for(let j=0;j<235;j++){
 const i=first+Math.floor(j/11),n=i*11+j%11
 const z=i*6+sin(n*618)*3
 const x=path(z).x+20*sin(719*n)+.74*sin(time*3+n)
 const y=path(z).y+14*cos(572*n)+2.8*sin(n+time*1.5)
 const w=(.017+.073*sin(n*314)**2)*near*(1-hill((z-s-78)/38))
 if(z<s||w<.004)continue
 if(n%5===0)add(debris,0x281d1c,x,y,-z,w,w*1.64,w,n+time)
 else add(embers,n%3===0?0xffd88d:0xff7320,x,y,-z,w,w*1.62,w*2.3,time+n)
 if(n%13===0)add(glow,0xff5900,x,y,-z,w*14,w*14,1,0)
 }
 }
 const blasts49=[[3264,-1],[3299,1],[3555,-1],[3574,1],[3593,-1],[3629,-1],[3684,1],[3749,-1],[3798,1],[3838,1],[3916,1],[3977,-1],[4012,1],[4099,-1],[4132,1]]
 const near49=[[3608,-1],[3650,1],[3708,-1],[3732,1],[3777,-1],[3810,1]]
 function quake(s){
  if(s<3160)return 0
  let v=0
  for(let j of blasts49)v+=.55*bellRide(s-j[0]-2,6)
  for(let j of near49)v+=.73*bellRide(s-j[0],4)
  return Math.min(1,v)
 }
 function pulse(s){
  if(s<3160)return 0
  let p=.21*pass35(s,3382,3440,3512,3540)+.67*bellRide(s-3915,11)
  for(let j of blasts49)p+=.75*bellRide(s-j[0]-2,5)
  for(let j of near49)p+=bellRide(s-j[0],3.6)
  for(const o of squad49.targets)p+=.59*bellRide(s-o.at-16,7.9)
  return Math.min(1,p)
 }
 function side(s){
  let p=0
  for(let [z,k] of near49)p+=k*bellRide(s-z-1,6)
  for(let [z,k] of blasts49)p+=.57*k*bellRide(s-z-2,7)
  return p
 }
 function heat(s){
  return .6*pass35(s,3404,3440,3538,3569)+.22*pass35(s,3580,3600,3822,3870)+.81*pulse(s)
 }
 function lights49(s,slots){
  const p=Math.min(1.3,pulse(s)+visor63.heat.z*.46+visor63.flash*.26)
  if(p>.001){
   const lamp=slots[0]
   lamp.position.copy(cam.position).add(V(4*side(s)+10*(visor63.heat.x-.5),7,-6))
   lamp.color.setHex(0xff7525);lamp.decay=1.56;lamp.distance=46;lamp.intensity=750*p
  }
  for(const o of squad49.targets){
   const u=(s-o.at)/46
   if(u<0||u>1.13)continue
   const lantern=slots[2]
   lantern.position.set(o.x,o.y+6+8*u,-o.z+5)
   lantern.decay=1.8;lantern.distance=60;lantern.color.setHex(0xff6518)
   lantern.intensity=(1330+140*sin(41*time)+103*sin(time*67))*(1-hill(u/1.13))*(.38+.62*hill(u/.08))
  }
  for(const [at,x,z] of [[3647,-16,3666],[3657,15,3676],[3700,-14,3728]]){
   const u=s-at
   if(u>=0&&u<17){
    const point=slots[2]
    point.position.set(x,10,-z);point.color.setHex(0xff691b);point.decay=1.62;point.distance=47
    point.intensity=2100*bellRide(u-2,2.8)+760*(1-hill(u/17))
   }
  }
  if(red49.root.visible){
   const lamp=slots[1],hand=red49.punch
   hand.getWorldPosition(lamp.position);lamp.position.y+=5;lamp.position.z+=2
   lamp.color.setHex(0xff5616);lamp.decay=1.63;lamp.distance=62;lamp.intensity=(259+440*hand.scale.x)*(1+.11*sin(time*31))
  }
 }








 function sounds(cue,emit,fx){
  for(let z of [3958,3962,3966,4028,4032,4036])if(cue(z)){
 fx('thump',.52,.38,1.9);fx('crunch',.49,.24,2.03);fx('rip',.37,.21,1.81,.045,-.62);fx('steam',-.46,.18,1.86,.21,-.81)
 }
 if(cue(3974))fx('howl',-.65,.38,1.23,0,.42)
  if(cue(3991))fx('rip',.6,.37,.84,0,-.6)
  if(cue(3998)){fx('thump',.16,.53,.91);fx('steam',.2,.35,.72,.04,-.5)}
  if(cue(4003))fx('wind',.67,.24,1.42,0,-.65);if(cue(4012))fx('rip',.28,.34,1.32,0,-.92);if(cue(4007)){fx('rip',.48,.43,.95,0,-.78);fx('thump',.2,.42,1.23);fx('steam',.5,.33,1.31,.07,-.5)}
  if(cue(4015))fx('wind',-.34,.3,1.2,0,.83)
  if(cue(4038))fx('crunch',.44,.24,1.38)
  if(cue(4051))fx('rip',-.71,.48,1.18,0,.26)
  if(cue(4056)){fx('boom',.07,.62,.82);fx('thump',.18,.57,.71);fx('glass',.3,.25,1.27,.08,.91)}
  if(cue(4068)){fx('crunch',.16,.31,.71);fx('thump',.38,.37,.86,.084);fx('glass',.62,.1,.63,.14)}
  if(cue(3192))fx('wind',-.22,.13,.76,0,.5)
  for(const z of [3264,3555,3574,3593,3612,3838]){
   if(cue(z-9))fx('rip',-.61,.27,1.66,0,.35)
   if(cue(z)){fx('thump',-.26,.46,1.31);fx('steam',-.42,.23,1.82,.05,.32)}
  }
  if(cue(3346))fx('steam',.61,.28,.52,0,-.64)
  if(cue(3311)){fx('crunch',.72,.26,.87);fx('glass',.67,.13,1.4,.049,-.4)}
  if(cue(3316)){fx('rip',-.84,.21,1.31,0,.81);fx('glass',-.59,.15,.82,.03)}
  if(cue(3320.7)){fx('crunch',.38,.19,1.42);fx('thump',-.3,.24,.94)}
  if(cue(3324))fx('rip',.85,.25,1.86,0,-.82)
  if(cue(3224))fx('steam',-.46,.18,.58)
   if(cue(3242))fx('crunch',-.4,.092,.64)
   if(cue(3283))fx('rip',-.56,.17,1.42,0,.36)
   if(cue(3299)){
   ears63.impact(1);fx('boom',-.08,.57,1.14);fx('glass',-.55,.19,1.19,.06,.82)
   fx('crunch',.19,.34,1,.08,-.5);fx('glass',.73,.089,.75,.24,-.32)
  }
  for(const [at,k] of [[3647,-1],[3657,1],[3700,-1]]){
   if(cue(at-6))fx('rip',-k*.67,.24,1.69,0,k*.7)
   if(cue(at)){
    fx('boom',k*.74,.59,.81);fx('thump',k*.46,.43,.78,.057)
    fx('crunch',k*.8,.44,.61,.11,-k*.22)
   }
   if(cue(at+9))fx('crunch',k*.63,.34,.82,0,-k*.62)
   if(cue(at+14))fx('rip',k*.83,.46,1.58,0,-k*.83)
   if(cue(at+21))fx('steam',-k*.8,.33,.68)
  }
  for(const [z,k] of near49){
   if(cue(z-16)){fx('rip',.88*k,.57,1.10+.22*sin(z),0,-k*.85);emit(k*6,5,-8,2150,241,.72,.31,true,-6*k)}
   if(cue(z+1))fx('thump',-.37*k,.37,.82)
  }
  for(let j=0;j<squad49.targets.length;j++){
   const {at:z}=squad49.targets[j],k=j%2?1:-1
   if(cue(z+3)){fx('crunch',k*.39,.21,.74);fx('thump',-k*.28,.29,.82,.063)}
   if(j<2&&cue(z+9)){fx('rip',k*.96,.35,.77,0,-k*.93);fx('crunch',-k*.84,.13,1.3,.13)}
   if(cue(z+[14,11,15,18][j]-7))fx('rip',k*.94,.33,2.54+.18*j,0,-k*.91)
   if(cue(z+[14,11,15,18][j])){fx('crunch',-k*.77,.18,2.21,.014);fx('thump',.31*k,.19,2)}
   if(cue(z-11))fx('rip',-k*.28,.22,1.82,0,k*.79)
   if(cue(z)){
    ears63.impact(j===0?1:.73);fx('boom',k*.55,.76,.83+.09*j)
    fx('crunch',k*.71,.34,1.06+.11*j,.085,k*.23)
    fx('boom',k*.32,.46,1.41-.09*j,.17+.02*j)
    fx('steam',k*.16,.32,.87,.31,-k*.67)
    fx('glass',k*.79,.136,1.39,.16,-k*.4)
   }
  }
  if(cue(3763))fx('boom',-.05,.36,.64)
  if(cue(3778)){fx('wind',-.14,.32,1.4,0,.26);fx('rip',.82,.39,.87,0,-.61)}
  if(cue(3786))fx('rip',-.66,.39,1.68,0,.5)
  if(cue(3790))fx('steam',-.37,.17,.78)
  if(cue(3860))fx('howl',-.53,.36,1.04,0,.13)
  if(cue(3900))fx('rip',-.47,.51,1.32,.03,.8)
  if(cue(3913)){fx('boom',.13,.37,1.49);emit(0,2,-4,90,29,1.12,.49)}
  if(cue(3923)){emit(1,2,-5,2600,170,.63,.55,true,11);fx('steam',.24,.21,.9,.03,.93)}
  for(let [z,k] of [[3977,-1],[4011,1],[4059,-1],[4081,1],[4099,-1],[4132,1]]){
   if(cue(z)){
    fx('crunch',.68*k,.32,.81+.18*sin(z),0,-.51*k)
    if(z===3977||z===4099||z===4011)fx('boom',.24*k,.59,.73+.13*cos(z))
    else fx('thump',-.52*k,.53,1.32)
   }
  }
  for(let z of [3342,3427,3505,3593,3646,3717,3780,3870,3971,4082])if(cue(z))fx('wind',-.32,.14,1.15,.01,.37)
  for(let z of [3394,3457,3519])if(cue(z)){fx('steam',sin(z)*.67,.27,1.18);fx('thump',-.1,.26,.74)}
  if(cue(4157))fx('rip',-.77,.21,.87,0,.82)
 }











 function update(s,enabled){
 environment.visible=(mode==="race"||mode==="pause")&&s>=3150&&s<4201
 if(!environment.visible)return
 gorge.visible=enabled&&s>3170&&s<3645
 const a=pass35(s,3168,3224,4135,4189)
 if(enabled&&a>0){
 const p=path(s),next=path(s+15),back=path(s-14)
 const pitch=(next.y-back.y)/29
 const curveX=Math.atan2(next.x-p.x,15)-Math.atan2(p.x-back.x,14)
 const turn=clamp(curveX*.96,-.49,.49)
 const aim=next.clone()
 aim.y+=1.5+.84*bellRide(s-3460,27)-4.7*bellRide(s-3592,34)



 const impact=quake(s);p.y+=.185*impact*sin(time*72);p.x+=.119*impact*sin(time*49)
 lens.position.copy(p);lens.lookAt(aim)
 lens.rotateZ(turn+.051*impact*sin(time*53)-.16*bellRide(s-3345,27)+.18*bellRide(s-3628,27))
 cam.position.lerp(p,a);cam.quaternion.slerp(lens.quaternion,a)
 cam.fov+=(76+13*Math.min(1,Math.abs(pitch))+.38*Math.max(0,10-p.y)+14*hill((1.06-cam.aspect)/.58)-cam.fov)*a

 }
 for(const o of batches)o.count=0
 if(gorge.visible)spray(s)
 run49(s,enabled);battle66(s,enabled)
 visor63.begin(s);contact58.begin(s,enabled);lava59.update(s);crack49(s);surge64(s);squad49.update(s);fragments58(s);impact61(s);contact58.finish();visor63.finish(s)

 weather39(s)





 for(const o of batches){o.visible=o.count>0;if(o.visible){o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true}}
 }

 anatomy95.drive(red49.body,'Lava',0,0,0)
primer39.add(red49.root,true);primer39.add(environment)
return {red49,left49,update,path,sounds,heat,pulse,side,lights49,render59:lava59.render}
})()

