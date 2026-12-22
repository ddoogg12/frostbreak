 const court=group(root),floorY=2
 const stone=new T.ShaderMaterial({uniforms:{...U,tug:{value:0},caster:{value:V()},enemy:{value:V()},ruin:{value:new T.Vector2()},shock:{value:0},wake:{value:0}},vertexShader:`
 varying vec3 P,N;
 void main(){
 vec4 p=vec4(position,1.);
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;
 #endif
 P=p.xyz;N=normal;gl_Position=projectionMatrix*modelViewMatrix*p;
 }`,fragmentShader:noiseCode+`
 varying vec3 P,N;uniform vec3 caster,enemy;uniform float shock,wake,tug;uniform vec2 ruin;
 float shadow(vec2 uv, vec2 at,float angle){
 vec2 off=uv-at;
 mat2 R=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
 vec2 v=R*off;
 float contact=length((vec2(abs(v.x),v.y)-vec2(18.,5.))*vec2(.89,.53));
 float pen=length((off+vec2(8.,4.))*vec2(.61,.51));
 return max(.91*exp(-contact*contact*.018),.55*exp(-pen*pen*.005));
 }
 void main(){
 vec2 uv=P.xz;
 vec2 slab=uv/vec2(9.,14.);slab.y+=.5*mod(floor(slab.x),2.);
 vec2 f=fract(slab);vec2 d=min(f,1.-f);
 float q=mist(uv*.054),r=mist(uv*.36+q),g=mist(uv*2.1);
 float lines=min(d.x,d.y*1.43)+.022*r;
 float a=mist(floor(slab)*.81);
 vec3 c=mix(vec3(.24,.305,.36),vec3(.59,.62,.62),.27*r+.42*q+.3*a)+.09*(g-.5);
 c*=.48+.52*smoothstep(.016,.04,lines);
 c+=vec3(.11)*exp(-abs(lines-.048)*68.)*step(.45,f.y);
 float s=max(shadow(uv,caster.xz,caster.y),shadow(uv,enemy.xz,enemy.y));
 float fracture=abs(q+.23*r-.57);
 c*=.58+.42*smoothstep(.002,.018,fracture);
 c*=1.-s;
 c+=vec3(.85,.29,.07)*shock*exp(-fracture*54.);
 c*=1.-.49*wake;
 if(tug>51.89&&N.y>.75){
  for(int i=0;i<5;i++){
   float onset=i==0?51.89:i==1?52.82:i==2?53.91:i==3?55.02:56.19;
   float source=i==0?203.:i==1?223.:i==2?181.:i==3?229.:189.;
   vec2 delta=uv-vec2(17.,source);
   float dist=length(delta),age=tug-onset-dist/244.;
   float gate=smoothstep(0.,.1,age)*(1.-smoothstep(106.,171.,dist));
   float seam=abs(sin(atan(delta.y,delta.x)*6.+q*1.9+.63*r+.014*dist+float(i)*1.38));
   float gap=1.-smoothstep(.069,.205,seam);
   c=mix(c,vec3(.025,.016,.021),gate*gap);
   c+=gate*exp(-abs(age-.11)*4.2)*exp(-abs(seam-.20)*15.)*(mod(float(i),2.)<.5?vec3(1.,.21,.055):vec3(1.,.68,.12));
  }
 }
 vec2 radial=P.xz-vec2(6.,0.);
 float dist=length(radial);
 float fissure=abs(sin(atan(radial.y,radial.x)*9.+q*1.4+.12*g+.016*dist));
 float damage=smoothstep(0.,.11,ruin.x-dist/340.)+smoothstep(0.,.11,ruin.y-dist/340.);
 float cut=1.-smoothstep(.018,.064+.026*damage,fissure);
 c*=1.-min(1.,damage)*(.86*cut+.19*r);
 c+=cut*(vec3(1.,.24,.035)*exp(-abs(ruin.x-dist/340.-.14)*5.)*step(.001,ruin.x)+vec3(.31,.78,1.)*exp(-abs(ruin.y-dist/340.-.14)*5.)*step(.001,ruin.y));
 gl_FragColor=vec4(c,1.);
 }`})
 const pavement=new T.Mesh(new T.BoxGeometry(372,31,624),stone)
 pavement.position.set(12,-15.5,206);court.add(pavement)
 const masonry=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.9}),580)
 const pose145=new T.Object3D(),tint=new T.Color()
 let slots=0
 function block145(x,y,z,w,h,l,col,yaw=0,tilt=0){
  pose145.position.set(x<0?x-98:x+98,y,206+(z-206)*1.95);pose145.rotation.set(tilt,yaw,.5*tilt);pose145.scale.set(w,h,l*1.95);pose145.updateMatrix()
  masonry.setMatrixAt(slots,pose145.matrix);masonry.setColorAt(slots++,tint.set(col).multiplyScalar(.69+.36*rand()))
 }
 for(let j=0;j<23;j++){
  const z=52+14*j,broken=j>7&&j<14
  for(let k=0;k<4;k++)block145(-39-k*4,k*1.57,z,4.2,3.16,14,0x788998)
  const h=broken?5+11*rand():17+25*rand()
  block145(-64,h*.5,z,18,h,13.9,0x6c7c88)
  block145(-64,h,z,19,1.9,14,0x91a5af)
  block145(99,-5,z,3,10.2,13.91,0x766f66)
  if(!broken&&j%3===0){
   block145(-63,h+13,z,8,27,6,0xc3c0a9)
   block145(-63,h+27,z,11,3,9,0x415973)
  }
 }
 for(let i=0;i<296;i++){
  const z=57+rand()*296,x=i%4===0?82+rand()*15:-24-rand()*22,r=.6+5*rand()**4
  block145(x,r*.32,z,r*1.55,r,r*1.22,i%3?0x8296a6:0x5b6471,rand()*6,rand()*.94)
 }
 for(let j=0;j<12;j++)block145(97,1,58+j*26,3,2,3,0x555960)
 masonry.count=slots;masonry.frustumCulled=false;court.add(masonry)
 const toFist=V(),wrist=V(),startArm=V(0,-4.75,.94).normalize(),localAim=V()
 
 // Seaward fortifications, shaped parapets and awnings.
 const citadel=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.95}),1200)
 let bricks=0
 function course(x,y,z,w,h,l,tint145,roll=0,lean=0){
  pose145.position.set(x<0?x-98:x,y,206+(z-206)*1.9);pose145.rotation.set(roll,0,lean);pose145.scale.set(w,h,l);pose145.updateMatrix()
  citadel.setMatrixAt(bricks,pose145.matrix);citadel.setColorAt(bricks++,tint.set(tint145).multiplyScalar(.84+.14*Math.sin(bricks*31.47)))
 }
 for(let j=-10;j<=10;j++){
  if(Math.abs(j)<3)continue
  const z=206+24*j,h=41+9*cos(j*.7)+(j%3===0?17:0),x=-115-22*cos(j*.4)
  course(x,h/2-5,z,46,h+10,24,0xb8bec0)
  for(let a=0;a<4;a++)course(x+24,h-6,z-9+a*6,1.12,5,2.66,0x182e3a)
  course(x+23,h-11,z,5,1.4,24,0x617783)
  for(let a=-1;a<=1;a+=2){
   course(x+3,h+4,z+a*7.8,59,2.3,20,0x384c58,.39*a)
   course(x+3,h+1,z+a*16.5,60,1.36,4,0x24343c)
  }
  if(j%3===0){
   course(x,h+15,z,29,17,24,0xe3d6b9)
   for(let a=0;a<4;a++)course(x+15,h+14,z-9+a*6,1.98,6,3.31,0x393131)
   for(let a=-1;a<=1;a+=2)course(x,h+24,z+a*9,41,2.3,22,0x284552,.42*a)
  }
 }
 for(let j=0;j<22;j++){
  const z=58+14*j
  if(j>=8&&j<14)continue
  for(let a=0;a<4;a++){
   course(-53,6+a*3,z,1,2.5,13.88,a%2?0x8b929d:0x8795a1)
   for(let b=1;b<4;b++)course(-52.2,6+a*3,z-7+3.6*b+(a%2?1:0),.82,2.6,.14,0x6b7980)
  }
 }
 for(let side of [-1,1]){
  const z=206+side*143
  for(let j=0;j<10;j++){
   course(-44+j*15,9,z,14.8,19+3*sin(j*7),10,0x8597a2)
   course(-44+j*15,18,z,14.96,1.5,11,0x445668)
   course(-45+j*15,12,z-5*side,5,6,1.7,0x243749)
   for(let c=0;c<2;c++)course(-48+j*15+c*7,20.4,z,3,4,10,0x9dafb5)
  }
 }
 citadel.count=bricks;citadel.frustumCulled=false;court.add(citadel)
 const floorMist=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xd1d0c5,depthWrite:false,transparent:true,opacity:.29,map:vapor}),51)
 floorMist.frustumCulled=false;court.add(floorMist)
 function dustStorm(t,e){
  if(!court.visible)return
  for(let i=0;i<51;i++){
   const a=i*31.24,base=i<18,last=i%2===0?56.91:76.62,life=t-last-(i%7)*.062
   const x=base?-28+5*sin(a+t):23+cos(a)*(14+life*53),y=base?10+6*sin(a+t*.39):4+life*7,z=base?48+17*i+sin(t*.41+a)*16:206+sin(a)*(21+life*51)
   const w=base?40+16*sin(a+t*.3):life<0||life>2.55?.0001:57*sin(Math.PI*life/2.55)
   put(floorMist,i,x,y,z,0,1.57,.24*sin(t+i),w,.86*w,1)
  }
  floorMist.instanceMatrix.needsUpdate=true
 }
 // The dark mantle grows before the horizon tears open.
 const mantle=new T.Mesh(new T.PlaneGeometry(228,176),new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:disk.material.vertexShader,fragmentShader:noiseCode+`
 varying vec2 v; uniform float age;
 void main(){
   float r=length(v*vec2(1.15,1.02));
   float a=mist(2.6*v+vec2(age*.21,-age*.54));
   float b=mist(v*5.+vec2(a*3.-age*.12,2.*a-age*.51));
   float c=mist(v*17.+b*2.);
   float d=r+.34*(b-.5)+.16*(c-.5)-.07*v.y;
   float f=(1.-smoothstep(.52,.96,d))*smoothstep(.9,2.75,age)*(1.-smoothstep(6.8,9.8,age));
   gl_FragColor=vec4(vec3(.014,.013,.029)+vec3(.09,.09,.16)*b*b+.18*vec3(.26,.49,.71)*pow(c,4.)+.09*smoothstep(.56,.9,d),f);
 }`}))
 root.add(mantle);mantle.rotation.y=1.57;mantle.position.set(-12,66,206)

 const cloud151=group(root),tide151=group(root)
 const bloom151=new T.Sprite(new T.SpriteMaterial({map:vapor,transparent:true,color:0xffae52,blending:T.AdditiveBlending,depthWrite:false}))
 root.add(bloom151)
 const dome151=new T.Mesh(new T.SphereGeometry(1,42,24),shield145.material.clone())
 root.add(dome151)
 const rings151=[]
 for(let i=0;i<6;i++){
  const m=new T.Mesh(new T.TorusGeometry(1,.012+(i%3)*.008,6,96),new T.MeshBasicMaterial({color:0xffe27a,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  root.add(m);rings151.push(m)
 }
 const debris151=batch149(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.78}),144)
 for(let i=0;i<144;i++)debris151.setColorAt(i,new T.Color([0x918875,0x635d60,0x464357,0xa4aab5][i%4]))
 const black151=new T.MeshBasicMaterial({color:0x0c0719,side:T.DoubleSide,transparent:true,depthWrite:false})
 const violet151=new T.MeshBasicMaterial({color:0x6d42c4,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const whiteQuake151=new T.MeshBasicMaterial({color:0xb3fcff,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 for(let j=0;j<14;j++){
  const a=j*2.39996,pts=[],light=[],cracks=[]
  for(let i=0;i<28;i++){
   const t=i/27,h=a+t*(3.5+.85*sin(j*36)),r=2+t*(61+17*cos(j*5))
   pts.push(V(-8*t+6*sin(8*t+j),r*cos(h)*.74,r*sin(h)))
   light.push(V(-8*t+6*sin(8*t+j)+3,r*cos(h)*.74,r*sin(h)))
   const theta=a+.122*sin(i*47+j*7)+.082*cos(i*.8+j)
   cracks.push(V(8*sin(i*4+j)*t,74*t*cos(theta),78*t*sin(theta)))
  }
  cloud151.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),44,1.65+1.17*cos(j*5)**2,6),black151))
  cloud151.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(light),44,.37,4),violet151))
  tide151.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(cracks),44,.39,4),whiteQuake151))
 }
 const pool151=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{...U,phase151:{value:0},gain151:{value:0}},vertexShader:disk.material.vertexShader,fragmentShader:noiseCode+`
 varying vec2 v;uniform float phase151,gain151;
 void main(){
  float a=atan(v.y,v.x),r=length(v);
  float w=a+3.8*r+phase151*2.;
  vec2 uv=r*vec2(cos(w),sin(w));float n=mist(uv*5.+.29*phase151);
  float f=mist(uv*13.+vec2(n*2.,n*3.));
  float rim=smoothstep(.47,.95,r);
  float opacity=1.-smoothstep(.47,.98,r+.33*(n-.45)+.22*(f-.45));
  vec3 c=vec3(.009,.004,.022)+vec3(.19,.055,.34)*pow(f,3.)+vec3(.25,.12,.46)*rim*n;
  gl_FragColor=vec4(c,gain151*opacity);
 }`}))
 root.add(pool151);pool151.rotation.y=Math.PI*.5
 const anchor151=V(),target151=V()
 // Vertex offsets preserve the bind stance. Opposite supports alternate during the approach.
 // Each boot spends alternate steps fixed in world space. Undo the root
 // translation and yaw at that foot, blending the correction out at the hips.
 function march151(m,progress,envelope){
  const attr=m.geometry.attributes.position
  if(!m.userData.rest151)m.userData.rest151=attr.array.slice()
  if(!m.userData.walking151&&!envelope)return
  const raw=m.userData.rest151,phase=progress*6,yaw=.125+.36*progress
  for(const side of [-1,1]){
   const j=Math.floor(phase),swing=j%2===(side>0?1:0)
   const u=phase-j,f=hill(u)
   const at=clamp((j+(swing?2*f-1:0))/5)
   const home=swing&&j===0?f/5:swing&&j===5?(4+f)/5:at
   const stride=progress>=1?1:home
   const a=.36*(stride-progress),lift=swing?.46*sin(u*Math.PI)**2:0
   const dx=(8*cos(yaw)-72*sin(yaw))*(stride-progress)/9.6
   const dz=(8*sin(yaw)+72*cos(yaw))*(stride-progress)/9.6
   for(let i=0;i<raw.length;i+=3){
    const x=raw[i],y=raw[i+1],z=raw[i+2]
    if((x<0?-1:1)!==side)continue
    const w=hill((3.59-y)/2.48)
    attr.array[i]=x+w*(dx+(cos(a)-1)*x+sin(a)*z)
    attr.array[i+1]=y+w*lift
    attr.array[i+2]=z+w*(dz-sin(a)*x+(cos(a)-1)*z)
   }
  }
  m.userData.walking151=envelope;attr.needsUpdate=true
 }
 function act151(u,G,E,beat,hand,hit,wrist,left,right){
  const landing=beat(41.54,.22),slam=beat(56.84,.18),suck=G(64.52,65.66,66.75,68.23)+G(71.62,72.59,73.59,74.05)+G(73.85,75.21,76.95,78.59)
  const crush=G(53.65,55.91,56.87,58.29)
  const split=G(69.66,71.93,72.71,73.66)+G(74.37,75.64,76.44,77.06)
  const drain=E(72.39,73.65)*(1-E(73.8,74.29))+E(75.68,76.96)
  const cast=G(39.18,40,41.58,42.27),gold=G(53.32,55.76,56.88,57.89)
  const goldFront=G(55.17,56.51,56.89,57.44)
  dome151.visible=goldFront>.01
  dome151.material.uniforms.power.value=.67*goldFront
  dome151.material.uniforms.tint.value.set(1,.68,.129)
  dome151.position.copy(wrist)
  dome151.scale.set(1+goldFront*30,1+goldFront*34,1+goldFront*14)
  const entry=u<48,red=u>=48&&u<59,shockTime=entry?41.54:red?56.84:u<74?72.56:76.56
  const dt=u-shockTime
  if(entry)anchor151.set(16,3,106)
  else if(red)anchor151.copy(hit)
  else anchor151.copy(u<74?left:right)
  bloom151.visible=cast+gold+landing+slam+split>.006
  bloom151.position.copy(entry?target151.set(16,46+Math.max(0,41.54-u)*75,106):red?wrist:hit)
  bloom151.scale.setScalar(116*cast+184*landing+69*gold+220*slam+65*split)
  bloom151.material.color.set(entry?0xffdf65:red?0xff922f:0x5edaff)
  bloom151.material.opacity=.66*cast+.9*landing+.35*gold+.61*slam+.32*split
  for(let j=0;j<rings151.length;j++){
   const m=rings151[j],age=dt-j*.093
   m.visible=age>=0&&age<1.58
   if(!m.visible)continue
   m.position.copy(anchor151)
   m.position.x+=entry?0:age*(23+8*j)
   m.rotation.set(entry?1.57+.04*sin(j):.36*sin(j),entry?0:1.57+.52*cos(j*3),j*.47)
   m.scale.setScalar(4+age*(98+8*j))
   m.material.color.set(entry?0xffe091:red?(j%2?0xff122e:0xffed7c):0x9bffff)
   m.material.opacity=(1-age/1.58)*.78
  }
  debris151.visible=dt>=0&&dt<2.21
  if(debris151.visible)for(let i=0;i<144;i++){
   const a=i*2.39996,age=Math.max(0,dt-.28*cos(i)**2),d=age*(30+60*sin(i*12)**2)
   const y=age*(26+74*cos(i*7)**2-57*age)
   put(debris151,i,anchor151.x+d*cos(a),3+y,anchor151.z+d*sin(a),a+age*4,age*6,a*3,Math.max(.001,(y>0?1:0)*(.31+1.78*sin(i)**8)*(1-E(shockTime+1.5,shockTime+2.21))))
  }
  fire143.visible=crush>.001
  fire143.position.copy(right).lerp(hit,E(56.56,56.84))
  fire143.rotation.x=.18*sin(57*u)+1.47*u
  fire143.scale.setScalar(.001+crush*(.32+1.05*E(56.53,56.94)+.085*sin(41*u)))
  const leftMix=1-E(73.5,74.85)
  target151.copy(right).lerp(left,leftMix)
  cloud151.visible=pool151.visible=suck>.002
  cloud151.position.copy(target151)
  cloud151.scale.setScalar(.01+suck*(.66+.43*E(69,72)+.06*sin(14*u)))
  cloud151.rotation.x=-2.56*u-1.78*drain
  black151.opacity=.85*suck;violet151.opacity=.77*suck
  pool151.position.copy(target151);pool151.position.x-=5
  pool151.material.uniforms.phase151.value=u;pool151.material.uniforms.gain151.value=.95*suck
  pool151.scale.setScalar(1+suck*(47+43*E(69,72)))
  tide151.visible=split>.01;tide151.position.copy(wrist)
  if(u>68.6&&u<73.8&&players.bisento){
   const tip=unit.set(0,5.51,0).applyMatrix4(players.bisento.matrix)
   tide151.position.lerp(tip,.64*G(69,70.62,71.93,72.52))
  }
  tide151.position.lerp(target151,drain)
  tide151.rotation.x=.044*sin(42*u)+drain*1.86
  tide151.scale.setScalar(.01+split*(1-.96*drain))
  whiteQuake151.opacity=.95*split
 }

 const left151=V()
