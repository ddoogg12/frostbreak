const singularity=(()=>{
 const root=group(deck),center=V(-32,60,206),Xaxis=V(1,0,0)
 const U={age:{value:0},grain:{value:grain}}
 const disk=new T.Mesh(new T.PlaneGeometry(290,290),new T.ShaderMaterial({
 uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,
 vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:noiseCode+`
 varying vec2 v;uniform float age;
 void main(){
 float r=length(v);if(r>1.)discard;
 float a=atan(v.y,v.x),t=age;
 float curl=a-3.7*log(.13+r)-t*(.57+.22/(.17+r));
 vec2 p=vec2(sin(curl),cos(curl))*(2.+r*3.);
 float band=mist(p+vec2(t*.13,0.));
 float dust=mist(p*3.7+2.1*band);
 float smoke=mist(p*.63+2.5*vec2(band,dust));
 float rim=r+.035*(dust-.5);
 float corona=exp(-18.*abs(rim-.303));
 float fil=pow(.5+.5*sin(103.*r+12.*band+4.*dust+3.*a),7.);
 float flare=pow(.5+.5*sin(curl*5.+8.*smoke+5.*band),2.);
 vec3 c=vec3(.006,.002,.014)+mix(vec3(.17,.014,.32),vec3(.095,.27,.82),dust* dust)*(flare+.6*fil+.2)*band*1.86;
 c+=corona*(.36+1.4*fil+.52*flare)*vec3(.64,.29,1.);
 c+=vec3(.98,.82,1.4)*exp(-220.*abs(rim-.29));
 c*=smoothstep(.264,.288,rim);
 float alpha=1.-smoothstep(.43,1.,r+.34*(smoke-.54)+.18*(dust-.53));
 gl_FragColor=vec4(c,alpha);
 #include <colorspace_fragment>
 }`}))
 disk.position.copy(center);disk.rotation.y=Math.PI/2;root.add(disk);disk.frustumCulled=false
 const hole=new T.Mesh(new T.SphereGeometry(37,48,32),new T.MeshBasicMaterial({color:0x030009,fog:false}))
 root.add(hole);hole.position.copy(center)
 const shreds=ASSET("shreds-0").map((pts,i)=>{
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.computeVertexNormals()
  const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({roughness:.62,metalness:.22,color:0x29213e,emissive:0x100628}),54)
  m.frustumCulled=false;root.add(m);return m
 })
 const spark=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xcdadff,fog:false}),550)
 root.add(spark);spark.frustumCulled=false
 const glow=new T.Sprite(new T.SpriteMaterial({map:vapor,color:0x8f44ff,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 root.add(glow);glow.position.copy(center);glow.position.x-=12
 let seed=140,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pts=[]
 function crack(x,y,a,l,d){
  for(let i=0;i<12;i++){
   const k=a+rand()*.99-.495,u=x+cos(k)*l,v=y+sin(k)*l
   pts.push(rand()*2,x,y,rand()*2,u,v)
   if(d&&i%4===2)crack(u,v,k+1.1*(rand()>.5?1:-1),l*.43,d-1)
   x=u;y=v
  }
 }
 for(let i=0;i<14;i++)crack(0,0,i*.449,9+9*rand(),2)
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 const faults=new T.LineSegments(g,new T.LineBasicMaterial({color:0xc3faff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}))
 root.add(faults);faults.position.copy(center);faults.position.x+=42
 const shock=new T.Mesh(new T.RingGeometry(.963,1,128),new T.MeshBasicMaterial({color:0xb6edff,transparent:true,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}))
 root.add(shock);shock.rotation.y=Math.PI/2
 const route=[[0,196,144,293,68,-.07],[3,145,123,235,59,.08],[6,131,82,171,56,.24],[10,128,32,112,77,.31],[14,73,69,158,70,-.1],[16.15,42,61,205,77,-.26],[18.8,101,46,279,80,.12],[20.87,76,66,201,82,.22],[22.14,75,98,191,76,.35],[23.95,89,114,248,76,.31],[26,153,170,216,78,-.18],[27,141,168,254,74,-.18],[27.8,94,142,253,71,-.28],[28.55,66,119,278,75,-.1],[29.37,31,91,262,91,-.41],[30.05,5,89,254,103,-.72],[30.8,-5,69,229,111,-.97],[32,-10,60,206,112,-1.23],[36,-12,62,205,83,-1.5],[38,4,63,206,58,0],[39,32,65,206,103,.42],[41,126,142,249,115,.7],[44,181,239,271,84,.21],[47,146,271,215,56,-.1],[50,111,202,157,76,-.29],[53,86,92,113,95,-.47],[55,73,28,180,101,.13],[57,115,49,246,78,.31],[60,211,154,316,62,.04]]
 function at(t){
  let i=1;while(i<route.length-1&&route[i][0]<t)i++
  const a=route[Math.max(0,i-2)],b=route[i-1],c=route[i],d=route[Math.min(route.length-1,i+1)],n=c[0]-b[0],u=clamp((t-b[0])/n)
  return b.map((x,j)=>x+(c[j]-x)*hill(u)+n*u*(1-u)*((1-u)*(c[j]-a[j])/(c[0]-a[0])-u*(d[j]-x)/(d[0]-b[0])))
 }
 const p=V(),q=new T.Quaternion(),shipM=new T.Matrix4(),localCam=V(),target=V(),dir=V(),side=V()
 const {boxes,events,ranges,arch,ragRanges,impacts}=ASSET("ragdolls-0")
 let cache
 stream128.bind('tide141',b=>cache=new Int16Array(b))
 const chunks=boxes.map(([x,y,z],id)=>{
  const P=ships.geometry.attributes.position.array,C=ships.geometry.attributes.color.array,points=[],colors=[]
  for(let j=0;j<P.length;j+=9){
   const zz=(P[j+2]+P[j+5]+P[j+8])/3,yy=(P[j+1]+P[j+4]+P[j+7])/3
   const section=yy>10.6?zz< -6?4:zz<8?5:6:zz< -11?0:zz<1?1:zz<13?2:3
   if(section!==id)continue
   for(let n=j;n<j+9;n+=3){points.push(P[n]-x,P[n+1]-y,P[n+2]-z);colors.push(C[n],C[n+1],C[n+2])}
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));geom.computeVertexNormals()
  const m=new T.InstancedMesh(geom,ships.material,12)
  m.frustumCulled=false;root.add(m);return m
 })
 const splinters=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({color:0xbf814c,roughness:.84}),264*5)
 splinters.frustumCulled=false;root.add(splinters)
 const boards=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.78}),264)
 for(let i=0;i<264;i++)boards.setColorAt(i,new T.Color([0xb77345,0x54241e,0xefa962,0x573525,0xa88357][i%5]))
 root.add(boards);boards.frustumCulled=false
 const masses=[...chunks,boards,splinters],unit=V(),p1=V(),q1=new T.Quaternion(),q2=q1.clone(),mp=new T.Matrix4()
 const handsOff=new Int16Array(120).fill(10000)
 for(const [i,k,start] of ragRanges)handsOff[i]=Math.min(start,handsOff[i])
 const positions=Array.from({length:15},()=>V()),rotations=positions.map(()=>new T.Quaternion())
 const pivots=arch.map(([parent,...coords])=>[parent,V(...coords.slice(0,3)),V(...coords.slice(3))])
 let ragBytes,ragView
 stream128.bind('full142',b=>{ragBytes=new Int8Array(b);ragView=new DataView(b)})
 function animateCrew142(frame){
  let count=0
  if(ragBytes)for(const [id,k,start,length,offset] of ragRanges){
   const age=frame-start
   if(age<0||age>=length)continue
   const a=offset+Math.floor(age)*66,b=age<length-1?a+66:a,u=age%1
   const sample=j=>(ragView.getInt16(a+j,true)*(1-u)+ragView.getInt16(b+j,true)*u)/32
   positions[0].set(sample(0),sample(2),sample(4))
   if(frame>825)continue;const dist=positions[0].distanceTo(localCam)
   if(dist>390)continue
   const radius=k*(1-hill((frame/20-39.85)/1.41))*hill((length-age)/8)*(start>=760?hill(age/7):1)
   for(let j=0;j<15;j++){
    const n=6+j*4,r=rotations[j].fromArray(ragBytes,a+n).normalize()
    r.slerp(q1.fromArray(ragBytes,b+n).normalize(),u)
    if(j){
     const [parent,from,to]=pivots[j-1]
     positions[j].copy(from).applyQuaternion(rotations[parent]).sub(p1.copy(to).applyQuaternion(r)).multiplyScalar(radius).add(positions[parent])
    }
    const model=cast122[j<9?j:j-6]
    model.setMatrixAt(j<3?count:count*2+(j>=9?1:0),mp.compose(positions[j],r,unit.setScalar(radius)))
   }
   count++
  }
  for(let j=0;j<cast122.length;j++){
   const o=cast122[j];o.count=count*(j<3?1:2);o.visible=count>0;o.instanceMatrix.needsUpdate=true
  }
 }

 const bursts=events.map(e=>{
  const o=new T.Sprite(new T.SpriteMaterial({map:vapor,color:0xff9d47,depthWrite:false,transparent:true,blending:T.AdditiveBlending}))
  o.position.fromArray(e.at);root.add(o)
  const dust=new T.InstancedMesh(new T.OctahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xe29860}),90)
  dust.frustumCulled=false;dust.position.copy(o.position);root.add(dust)
  return {o,dust,...e}
 })
 function wreck(t){
  const frame=t*20
  let n=0
  for(const m of masses)m.count=0
  for(let i=0;i<12;i++){put(ships,i,0,0,0,0,0,0,.00001);put(shades,i,0,0,0,0,0,0,.00001)}
  for(const [i,j,k,start,length,offset] of ranges){
   const age=frame-start
   if(age<0||age>=length)continue
   const a=offset+Math.floor(age)*7,b=a+(age<length-1?7:0),u=age%1
   p.fromArray(cache,a).lerp(p1.fromArray(cache,b),u).multiplyScalar(1/32)
   q.fromArray(cache,a+3).normalize().slerp(q1.fromArray(cache,b+3).normalize(),u)
   if(k===0&&t<13){const lane=cache[offset+2]/32;p.z+=(lane>=206?1:-1)*Math.max(0,107-Math.abs(lane-206))*(1-hill((t-7.6)/5.4))}
   const scale=fleet[i][4],d=p.distanceTo(center)
   const fade=(t<36?hill((d-20)/19):hill(age/9))*(k===0||t<36?1:1-hill((t-53)/7))
   const r=scale*fade*(1-pass35(t,39.18,40.28,55.4,58.25))
   if(r<.001)continue
   if(k===0){
    mp.compose(p,q,unit.setScalar(r));ships.setMatrixAt(i,mp)
    const shade=1-hill((p.y+5)/27)
    put(shades,i,p.x,-5.86,p.z,-Math.PI/2,fleet[i][3],0,37*r*shade,72*r*shade,1)
    for(let c=0;c<10;c++)if(frame<handsOff[i*10+c]){
     p1.set(c%2?3:-3,9.4,15*sin(c*5.73+i*7)).applyMatrix4(mp)
     sailor(n++,p1,q,1.48*r,t*7+c,.3,0,.7,.09*sin(t*3+i))
    }
   }else if(k===2){
    sailor(n++,p,q,r*1.48,t*8+i+j,1,1,0,.7*sin(t*3+i+j))
   }else{
    const m=k===1?chunks[j]:boards
    if(k===3)unit.set(.48+.17*sin(i),.22,.95+2.4*cos(j)**2).multiplyScalar(fade)
    else unit.setScalar(r)
    m.setMatrixAt(m.count++,mp.compose(p,q,unit))
    if(k===3){
     const ageS=age/20,radius=1+6*hill(ageS/2.4)
     for(let f=0;f<5;f++){
      const a=i*2.7+j*71+f*2.4
      p1.set(sin(a),cos(a*1.7),sin(a*2.9)).multiplyScalar(radius*(.4+.6*sin(a*8)**2)).add(p)
      const L=.19+.28*cos(a*17)**2
      put(splinters,splinters.count++,p1.x,p1.y,p1.z,a+3*t,1.7*t-a,t+a,L*.42*fade,.09*fade,(.5+3*L)*fade)
     }
    }
   }
  }
  if(t<11.5||t>39&&t<55) {
   const parade=t<11.5,burstAt=t<47?44.89:50.62
   for(let j=0;j<(parade?48:33)&&n<corps.instanceMatrix.count;j++){
    const row=j%3,col=Math.floor(j/3),ahead=parade&&j<15
    const x=ahead?73+row*9+2*sin(3*j):54+10*row+9*cos(3.8*j)
    const z=ahead?198+col*15+6*sin(4.8*j):206+(col%2?-1:1)*(52+col*4+7*cos(j*6.7))
    const dist=Math.hypot(x-49,z-242)
    const contact=parade?5.84+Math.sqrt(dist/188)*2.96+.1*sin(j*3):burstAt+.005*Math.hypot(z-206,x-22)
    const age=t-contact,panic=hill((age+.92)/.86),dip=hill(age/1.5),slip=hill((age+.04)/.42)
    const exit=parade?dip:hill((t-52)/2)
    if(exit>.999)continue
    const size=4.4+.54*sin(2*j),velocity=parade?-dip*.61:hill((age+.01)/.79)*.29
    const mid=age>0?Math.max(0,age*(25-21*age)):0
    p.set(x+velocity*(x-48)+1.2*sin(j)*panic,court.position.y+size*(.95-.3*panic)-dip*size*2.6+(parade?0:mid),z+(z-(parade?242:206))*velocity)
    q.setFromEuler(angle.set((parade?.19:.81)*slip,Math.atan2(19-x,206-z)+.21*sin(j*11+t*1.4),.46*slip*sin(4*j), 'YXZ'))
    sailor(n++,p,q,size*(1-exit*.77),t*(4+3*panic)+j*7,.16+.72*panic,slip,.61*panic+.12,.14*sin(j+t*4)+slip*.3*cos(j))
   }
  }

  animateCrew142(frame)
  for(const [time142,id,part,kind,v,x,y,z] of impacts)if(last<time142&&t>=time142&&t-time142<.12){
   p.set(x,y,z).sub(localCam)
   const dist=p.length()
   if(dist<32){
    const pan=Math.max(-1,Math.min(1,p.dot(side)/14))*3
    spatial34.emit(pan,0,-2,kind===3?1280:455,87,.26,Math.min(.32,v*.019)*(1-dist/40),true,-pan)
   }
  }
  for(const m of masses)m.instanceMatrix.needsUpdate=true
  for(const o of [corps,...limbs]){o.visible=n>0;o.count=o===corps?n:n*2;o.instanceMatrix.needsUpdate=true}
  for(const {o,dust,t:hit,v} of bursts){
   const u=t-hit
   o.visible=dust.visible=u>=0&&u<1.75
   if(!o.visible)continue
   o.scale.setScalar(17+64*hill(u/.38));o.material.opacity=1.4*Math.exp(-6*u)
   for(let k=0;k<90;k++){
    const a=k*2.4,s=(.4+.95*Math.abs(sin(k*29)))*(12+v*.42),D=u*s,size=.17*(1-hill(u/1.75))
    put(dust,k,D*cos(a),D*sin(a*3.4)-u*u*6,D*sin(a),a+u*8,k+u,k,size,size*1.3,size*5)
   }
   if(last<hit&&u<.16){
    const k=side.dot(p1.copy(o.position).sub(localCam))>0?2:-2
    spatial34.emit(k,0,-1,182,34,1.55,.54)
    spatial34.emit(k,.5,-1,2300,100,1.68,.69,true,-k)
    for(let i=0;i<5;i++)spatial34.emit(k,.1,-1,400+362*i,80+i*65,.18+i*.077,.165,true,k*.5)
    ears63.impact(.45)
   }
  }
 }

 const players={},ink143=new T.ShaderMaterial({
 vertexShader:`attribute vec3 pigment;varying vec3 C,N,P,Q;void main(){Q=position;C=pigment;N=normalMatrix*normal;P=-(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(-P,1.);}`,
 fragmentShader:`varying vec3 C,N,P,Q;uniform float heat;uniform float dusk;void main(){
 vec3 n=normalize(N);float l=dot(n,normalize(vec3(-.48,.69,.59))),rim=pow(1.-max(0.,dot(n,normalize(P))),3.);
 vec3 base=C*(.31+.46*smoothstep(-.25,.2,l)+.37*max(l,0.));
 float rim2=smoothstep(.13,.71,rim);
 float skin=smoothstep(.13,.28,C.r-C.b)*smoothstep(.24,.46,C.g)*(1.-smoothstep(.8,.94,C.g));
 float grit=fract(sin(dot(floor(Q*98.),vec3(13.231,57.263,7.992)))*14758.73);
 vec3 reflected=reflect(-normalize(P),n);
 float specular=pow(max(0.,dot(reflected,normalize(vec3(-.32,.59,.72)))),19.);
 base+=skin*(vec3(.064,.018,.009)*smoothstep(-.59,.16,l)*(1.-smoothstep(.16,.48,l))+vec3(.084,.036,.022)*(1.-smoothstep(-.24,.21,l))+.135*specular+.021*(grit-.5));
 base*=1.-.38*rim2;
 base+=smoothstep(.59,.94,l)*.037*min(1.,length(C)*.9);
 base=mix(base,base*vec3(.77,.66,.86)+.059*vec3(.43,.26,.99)*rim,dusk);
 gl_FragColor=vec4(base+rim*(vec3(.056,.041,.098)+heat*vec3(.86,0.,0.))+heat*vec3(.31,.01,.0)*max(0.,n.x),1.);
 }`,uniforms:{heat:{value:0},dusk:{value:0}}
 })
 const gilt=ink143.clone()
 gilt.fragmentShader=gilt.fragmentShader.replace('gl_FragColor=vec4(base+', 'float spec=pow(max(0.,dot(reflect(-normalize(P),n),normalize(vec3(-.46,.58,.71)))),16.);base*=mix(vec3(.49,.31,.17),vec3(.97,.79,.61),smoothstep(-.14,.35,l));base+=vec3(1.,.84,.43)*(spec*.82+rim*.55);gl_FragColor=vec4(base+')
 stream128.bind('cast143',buf=>{
  const v=new DataView(buf);let b=0
  for(const [id,parent,pos,n,m] of [["buddha", "", [0, 0, 0], 1310, 7620], ["buddhachest", "buddha", [0, 3.64, 0], 1658, 9636], ["buddhaface", "buddhachest", [0, 3.56, 0.32], 14220, 82788], ["buddhajaw", "buddhaface", [0, 0.41, 0.74], 874, 4908], ["buddha-1", "buddhachest", [-2.21, 3.07, 0], 366, 2124], ["buddhafore-1", "buddha-1", [-0.128, -1.987, 0.108], 1356, 7836], ["buddha1", "buddhachest", [2.21, 3.07, 0], 366, 2124], ["buddhafore1", "buddha1", [0.128, -1.987, 0.108], 1114, 6456], ["newgate", "", [0, 0, 0], 830, 4812], ["newgatechest", "newgate", [0, 3.64, 0], 4536, 25836], ["newgateface", "newgatechest", [0, 3.56, 0.32], 3471, 20118], ["newgatejaw", "newgateface", [0, 0.41, 0.74], 413, 2346], ["newgate-1", "newgatechest", [-2.21, 3.07, 0], 317, 1854], ["newgatefore-1", "newgate-1", [-0.128, -1.987, 0.108], 1086, 6300], ["newgate1", "newgatechest", [2.21, 3.07, 0], 317, 1854], ["newgatefore1", "newgate1", [0.128, -1.987, 0.108], 1086, 6300], ["bisento", "", [0, 0, 0], 2703, 15858], ["teach", "", [0, 0, 0], 80, 468], ["pelvis", "teach", [0, 3.55, 0], 112, 660], ["thigh-1", "pelvis", [-1.24, -0.18, 0], 192, 1092], ["knee-1", "thigh-1", [0, -1.61, 0], 316, 1848], ["boot-1", "knee-1", [0, -1.57, 0], 527, 3090], ["thigh1", "pelvis", [1.24, -0.18, 0], 192, 1092], ["knee1", "thigh1", [0, -1.61, 0], 316, 1848], ["boot1", "knee1", [0, -1.57, 0], 527, 3090], ["spine", "pelvis", [0, 0, 0], 14153, 81642], ["cloak", "spine", [0, 3.55, -0.63], 8044, 48084], ["teachneck", "spine", [0, 3.72, 0.74], 364, 2076], ["teachface", "spine", [0, 3.72, 0.74], 26920, 156000], ["eye-1", "teachface", [-0.38, 1.538, 0.912], 327, 1902], ["eye1", "teachface", [0.38, 1.538, 0.912], 327, 1902], ["teachjaw", "teachface", [0, 0.495, 0.58], 6218, 35700], ["tongue", "teachjaw", [0, 0, 0], 447, 2622], ["shoulder-1", "spine", [-2.55, 3.08, 0.18], 304, 1776], ["elbow-1", "shoulder-1", [0, -1.91, 0], 1088, 6360], ["palm-1", "elbow-1", [0, -1.87, 0], 149, 870], ["digit-1_0", "palm-1", [-0.4275, -0.773, 0], 196, 1140], ["digit-1_1", "palm-1", [-0.1425, -0.773, 0], 196, 1140], ["digit-1_2", "palm-1", [0.1425, -0.773, 0], 196, 1140], ["digit-1_3", "palm-1", [0.4275, -0.773, 0], 196, 1140], ["shoulder1", "spine", [2.55, 3.08, 0.18], 304, 1776], ["elbow1", "shoulder1", [0, -1.91, 0], 1088, 6360], ["palm1", "elbow1", [0, -1.87, 0], 149, 870], ["digit1_0", "palm1", [-0.4275, -0.773, 0], 196, 1140], ["digit1_1", "palm1", [-0.1425, -0.773, 0], 196, 1140], ["digit1_2", "palm1", [0.1425, -0.773, 0], 196, 1140], ["digit1_3", "palm1", [0.4275, -0.773, 0], 196, 1140]]){
   const g=new T.BufferGeometry(),xyz=new Float32Array(n*3),norm=new Float32Array(n*3),colors=new Uint8Array(n*3)
   for(let j=0;j<n;j++,b+=12)for(let k=0;k<3;k++){
    xyz[j*3+k]=v.getInt16(b+k*2,true)/1800;norm[j*3+k]=v.getInt8(b+6+k)/127;colors[j*3+k]=v.getUint8(b+9+k)
   }
   g.setAttribute('position',new T.BufferAttribute(xyz,3));g.setAttribute('normal',new T.BufferAttribute(norm,3));g.setAttribute('pigment',new T.BufferAttribute(colors,3,true));g.setIndex(new T.BufferAttribute(new Uint16Array(buf,b,m),1));b+=2*m
   const obj=players[id]=new T.Mesh(g,id.startsWith("buddha")?gilt:ink143);obj.name="145."+id;obj.position.fromArray(pos);(players[parent]||root).add(obj)
  }
  bind157('Teach',players.teach);bind157('Sengoku',players.buddha);bind157('Newgate',players.newgate)
 })
 let dialogue,source,buffer,zero=0
 stream128.bind('voice143',b=>dialogue=new Int16Array(b))
 function sync143(t){
  const live=t>=0&&t<84&&ac&&!muted&&mode==='race'&&dialogue
  if(source&&(!live||Math.abs(ac.currentTime-zero-t)>.17)){source.stop();source.disconnect();source=null;impactBus152.gain.cancelScheduledValues(ac.currentTime);impactBus152.gain.setValueAtTime(1,ac.currentTime)}
  if(!live||source)return
  if(!buffer){buffer=ac.createBuffer(1,dialogue.length,16000);const f=buffer.getChannelData(0);for(let i=0;i<f.length;i++)f[i]=dialogue[i]/32768}
  source=ac.createBufferSource();source.buffer=buffer;source.connect(impactBus152);zero=ac.currentTime-t;source.start(0,t)
  const vol=impactBus152.gain,now=ac.currentTime
  vol.cancelScheduledValues(now);vol.setValueAtTime(1,now)
  for(const beat of beats152){
   if(beat<60)continue
   if(t>=beat)continue
   const hit=zero+beat
   vol.setValueAtTime(1,Math.max(now,hit-.245))
   vol.linearRampToValueAtTime(.009,Math.max(now,hit-.174))
   vol.setValueAtTime(.009,Math.max(now,hit-.016))
   vol.linearRampToValueAtTime(1,hit)
  }
 }
 const haze143=new T.Mesh(new T.PlaneGeometry(115,115),new T.ShaderMaterial({uniforms:U,transparent:true,side:T.DoubleSide,depthWrite:false,vertexShader:disk.material.vertexShader,fragmentShader:noiseCode+`
 varying vec2 v;uniform float age;
 void main(){
 float r=length(v),a=atan(v.y,v.x)+3.4*r+age*2.38;
 vec2 z=vec2(cos(a),sin(a))*r;
 float m=mist(z*3.+age*.52),n=mist(z*8.+m*2.),vort=.5+.5*cos(5.*a+6.*n);
 float k=r+.45*(.45-n)+.24*(.5-m)-vort*.21;
 gl_FragColor=vec4(vec3(.013,.004,.028)+pow(n,4.)*vec3(.23,.045,.48)+vec3(.17,.08,.25)*vort*smoothstep(.3,.68,k),1.-smoothstep(.26,.76,k));
 }`}))
 root.add(haze143);haze143.rotation.y=1.57
 const dark143=group(root),fire143=group(root),hit143=group(root)
 const arc143=new T.MeshBasicMaterial({color:0x080513,fog:false}),red143=new T.MeshBasicMaterial({color:0xff001a,fog:false})
 for(let j=0;j<10;j++){
  const a=j*.62832,spiral=[],branch=[]
  for(let i=0;i<=20;i++){
   const u=i/20,r=4+46*u,h=a+u*3.4
   spiral.push(V(-27*u*u,r*cos(h),r*sin(h)))
   const phase=a+.26*(rand()-.5)
   branch.push(V((rand()-.3)*u*36,113*u*cos(phase),113*u*sin(phase)))
  }
  dark143.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(spiral),32,1.4+rand()*2,6),arc143))
  const curve=new T.CatmullRomCurve3(branch)
  fire143.add(new T.Mesh(new T.TubeGeometry(curve,56,.46,5),red143))
  fire143.add(new T.Mesh(new T.TubeGeometry(curve,56,1.63,5),new T.MeshBasicMaterial({color:0xff0010,transparent:true,opacity:.22,blending:T.AdditiveBlending,depthWrite:false,fog:false})))
 }
 const orb143=new T.Mesh(new T.SphereGeometry(1,28,20),arc143);root.add(orb143)
 for(let i=0;i<4;i++){
  let o=new T.Mesh(new T.TorusGeometry(1,.025,6,80),new T.MeshBasicMaterial({color:i%2?0xffda62:0xd1fbff,fog:false,transparent:true,blending:T.AdditiveBlending}))
  hit143.add(o);o.rotation.y=i*.47
 }
 const skins146=[]
 let data146
 function attach146(){
  if(!data146||!players.cloak||skins146.length)return
  let off=1832*19*4
  for(const [id,channels] of [["teachface", [[0, 0.10096202790737152, 0.2524994909763336], [1, 0.09363314509391785, 0.20170050859451294], [14, 0.06291447579860687, 0.23763054609298706], [15, 0.05177946388721466, 0.2378815859556198]]], ["teachjaw", [[2, 0.12769010663032532, 0.32137951254844666], [16, 0.26034876704216003, 0.7762380838394165], [17, 0.24032051861286163, 0.5495699644088745], [18, 0.048993151634931564, 0.4510159194469452]]], ["teachneck", [[3, 0.049994148313999176, 0.13969004154205322]]], ["spine", [[4, 0.18016010522842407, 0.14574693143367767], [5, 0.317158043384552, 0.25219154357910156], [6, 0.12255845218896866, 0.23102983832359314], [7, 0.6464940309524536, 0.5722649097442627]]], ["cloak", [[8, 1.7799999713897705, 0.7233860492706299], [9, 0.6791598200798035, 1.0396281480789185], [10, 0.6799936294555664, 0.8645308017730713], [11, 0.3899979889392853, 0.9188251495361328]]], ["shoulder1", [[12, 0.0404047966003418, 0.06858474016189575]]], ["elbow1", [[12, 0.11219941824674606, 0.06238275766372681]]], ["shoulder-1", [[13, 0.0404047966003418, 0.06858474016189575]]], ["elbow-1", [[13, 0.11219941824674606, 0.06238275766372681]]]]){
   const mesh=players[id],g=mesh.geometry,n=g.attributes.position.count*3
   const mat=ink143.clone(),drive=new T.Vector4(),scaleP=new T.Vector4(),scaleN=new T.Vector4()
   mat.uniforms={...ink143.uniforms,drive:{value:drive},scaleP:{value:scaleP},scaleN:{value:scaleN}}
   let decl='uniform vec4 drive,scaleP,scaleN;',apply='vec3 pos=position,nrm=normal;'
   channels.forEach(([idx,a,b],i)=>{
    scaleP.setComponent(i,a);scaleN.setComponent(i,b)
    for(const name of ['morphP'+i,'morphN'+i]){
     decl+='attribute vec3 '+name+';'
     g.setAttribute(name,new T.BufferAttribute(new Int8Array(data146.buffer,data146.byteOffset+off,n),3,true))
     off+=n
    }
    apply+='pos+=morphP'+i+'*(scaleP['+i+']*drive['+i+']);nrm+=morphN'+i+'*(scaleN['+i+']*drive['+i+']);'
   })
   if(id==='teachface'||id==='teachjaw')mat.fragmentShader=ink143.fragmentShader.replace('base=mix(base,base*vec3'," // Local-space cavity shadows keep the planes legible in backlight.\n float lock=(1.-smoothstep(.11,.25,C.r))*smoothstep(.015,.055,C.b-C.r);\n float strand=.5+.5*sin(106.*Q.y+4.*sin(13.*Q.x)+11.*Q.z);\n float edge=pow(1.-clamp(dot(n,normalize(P)),0.,1.),2.);\n float curl=pow(max(0.,dot(n,normalize(vec3(-.5,.73,-.25)))),3.);\n base+=lock*vec3(.88,.77,.93)*(.065*curl+.035*edge)*(.76+.24*strand);\n float ivory=smoothstep(.79,.96,C.r)*smoothstep(.65,.82,C.g)*smoothstep(.56,.78,C.b);\n base=mix(base,base*vec3(.93,.91,.89)+vec3(.038,.035,.044)+.17*pow(max(0.,dot(reflected,normalize(vec3(-.36,.62,.66)))),38.),ivory);\n float hollow=exp(-dot((vec2(abs(Q.x),Q.y)-vec2(.41,1.55))*vec2(3.3,6.),(vec2(abs(Q.x),Q.y)-vec2(.41,1.55))*vec2(3.3,6.)));\n float hood=smoothstep(1.53,2.01,Q.y);\n base*=1.-skin*(.31*hollow+.33*hood+.12*smoothstep(.69,1.09,abs(Q.x)));\n base+=skin*vec3(.064,.013,.006)*exp(-9.*abs(Q.y-1.19));\nbase=mix(base,base*vec3")
   mat.vertexShader=ink143.vertexShader.replace('normalMatrix*normal','normalMatrix*nrm').replace('vec4(position,','vec4(pos,').replace('void main(){',decl+'void main(){'+apply)
   mesh.material=mat
   g.computeBoundingSphere();g.boundingSphere.radius+=id==='cloak'?4:.65
   skins146.push({channels,drive})
  }
 }
 stream128.bind('soft146',buf=>{data146=new Float32Array(buf,0,1832*19);attach146()})
 function update146(at,w){
  if(!skins146.length)attach146()
  const a=19*at,b=w?a+19:a
  for(const item of skins146)for(let i=0;i<item.channels.length;i++){
   const idx=item.channels[i][0]
   item.drive.setComponent(i,data146[a+idx]*(1-w)+data146[b+idx]*w)
  }
 }

 const bones144=["teach", "pelvis", "thigh-1", "knee-1", "boot-1", "thigh1", "knee1", "boot1", "spine", "cloak", "teachneck", "teachface", "eye-1", "eye1", "teachjaw", "tongue", "shoulder-1", "elbow-1", "palm-1", "digit-1_0", "digit-1_1", "digit-1_2", "digit-1_3", "shoulder1", "elbow1", "palm1", "digit1_0", "digit1_1", "digit1_2", "digit1_3"],rot144=new T.Quaternion(),offset144=V()
 let keys144
 stream128.bind('motion144',buf=>keys144=new Float32Array(buf))
 function play144(t){
  if(!keys144||t>14&&t<39)return
  const u=Math.min(1831,t<39?t*30:421+(t-39)*30),at=Math.floor(u),w=u-at
  update146(at,w)
  for(let j=0;j<bones144.length;j++){
   const node=players[bones144[j]],a=8*(at*bones144.length+j),b=w?a+8*bones144.length:a
   if(j)node.scale.y=keys144[a+7]*(1-w)+keys144[b+7]*w;node.position.fromArray(keys144,a).lerp(offset144.fromArray(keys144,b),w)
   node.quaternion.fromArray(keys144,a+3).slerp(rot144.fromArray(keys144,b+3),w)
  }
 }
 const flood144=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:disk.material.vertexShader,fragmentShader:noiseCode+`
 varying vec2 v;uniform float age;
 void main(){
 float r=length(v),a=atan(v.y,v.x)+1.67*r+age*1.5;
 vec2 p=vec2(cos(a),sin(a))*r;
 float f=mist(p*4.+age*.18),n=mist(p*13.+3.*f);
 float k=r+.42*(f-.5)+.22*(n-.5)+.056*sin(12.*a);
 float foam=pow(max(0.,1.-abs(n-.56)*7.),3.);gl_FragColor=vec4(vec3(.004,.004,.011)+vec3(.024,.025,.049)*pow(n,3.)+vec3(.076,.064,.112)*foam*f,(1.-smoothstep(.62,.88,k))*(1.-smoothstep(34.,40.,age)));
 }`}))
 root.add(flood144);flood144.rotation.x=-Math.PI*.5

 const camera145=[
 [39,81,76,229,16,57,205],[40.91,165,51,195,17,56,208],
 [42.15,113,61,213,23,66,243],[44.1,59,76,221,20,77,254],
 [45.66,67,72,198,23,75,252],[47.52,102,44,177,21,66,237],
 [49.05,86,61,231,20,71,247],[50.83,65,75,245,18,76,253],
 [52.61,57,81,207,18,82,161],[54.16,44,84,193,19,82,162],
 [55.66,91,69,201,15,69,175],[56.43,155,44,218,19,59,206],
 [56.84,129,54,210,19,62,206],[57.44,193,76,195,21,53,209],
 [58.03,135,53,196,19,60,232],[58.82,61,62,216,15,69,254],
 [60.1,71,69,208,19,70,257],[61.42,126,53,194,21,55,212],
 [62.66,139,76,201,20,58,204],[63.98,67,76,221,18,75,170],
 [65.06,102,74,198,19,65,201],[66.24,124,72,187,23,67,219],
 [67.52,121,69,194,15,59,204],[68.4,103,53,220,16,55,215],
 [69.56,113,62,180,17,62,209],[70.65,140,42,184,18,56,212],
 [71.61,158,48,198,16,70,206],[72.25,123,52,194,19,64,212],[72.71,147,63,213,19,66,214],[73.76,76,76,208,19,73,251],
 [74.99,103,49,184,18,63,220],[76.17,158,44,197,19,56,207],
 [76.6,127,51,222,19,59,207],[77.22,203,76,222,19,50,205],
 [78.2,167,86,170,17,49,187],[79.78,123,50,193,17,58,207],
 [81.23,73,64,200,20,73,207],[83.58,98,72,219,21,68,206],
 [86,207,126,319,21,59,206]]
 function aim145(u) {
  let i=1;while(i<camera145.length-1&&camera145[i][0]<u)i++
  const a=camera145[Math.max(0,i-2)],b=camera145[i-1],c=camera145[i],d=camera145[Math.min(camera145.length-1,i+1)],n=c[0]-b[0],k=clamp((u-b[0])/n)
  return b.map((x,j)=>x+(c[j]-x)*hill(k)+n*k*(1-k)*((1-k)*(c[j]-a[j])/(c[0]-a[0])-k*(d[j]-x)/(d[0]-b[0])))
 }
 const fist145=V(),aimQ=new T.Quaternion(),rest145=V(.128,-2.763,.832)
 const baseArm=V(),jointAim=V(),elbowDir=V(),palmAxis=V(),ikA=new T.Quaternion(),ikB=new T.Quaternion(),spin145=new T.Quaternion(),shoulderDir=V(),chestInv=new T.Matrix4()
 const grip145=V(),direction145=V(),handA=V(),handB=V(),tmpGrip=V(),up145=V(0,1,0),right145=V(1,0,0)
 function armSolve145(upper,child,goal,sgn,power,holding){
  if(power<.00001)return
  baseArm.copy(child.position)
  palmAxis.set(-.128*sgn,holding?-2.52:-2.763,holding?.70:.832)
  const a=baseArm.length(),b=palmAxis.length()
  jointAim.copy(goal).applyMatrix4(chestInv).sub(upper.position)
  const len=Math.min(a+b-.001,Math.max(Math.abs(a-b)+.01,jointAim.length()))
  jointAim.normalize()
  elbowDir.set(sgn*.67,-.8,-.88)
  elbowDir.addScaledVector(jointAim,-elbowDir.dot(jointAim)).normalize()
  const along=(a*a-b*b+len*len)/(2*len),bend=Math.sqrt(Math.max(0,a*a-along*along))
  shoulderDir.copy(jointAim).multiplyScalar(along).addScaledVector(elbowDir,bend)
  ikA.setFromUnitVectors(baseArm.normalize(),shoulderDir.clone().normalize())
  elbowDir.copy(jointAim).multiplyScalar(len).sub(shoulderDir).normalize()
  ikB.setFromUnitVectors(palmAxis.normalize(),elbowDir)
  if(holding){
   const axis=direction145.clone().transformDirection(chestInv)
   const x=right145.clone().applyQuaternion(ikB)
   x.addScaledVector(elbowDir,-x.dot(elbowDir)).normalize()
   axis.addScaledVector(elbowDir,-axis.dot(elbowDir)).normalize()
   if(axis.dot(x)<0)axis.negate()
   spin145.setFromUnitVectors(x,axis)
   ikB.premultiply(spin145)
  }
  upper.quaternion.slerp(ikA,power)
  child.quaternion.slerp(ikB.premultiply(ikA.invert()),power)
 }
 const shield145=new T.Mesh(new T.SphereGeometry(1,40,26),new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{power:{value:0},tint:{value:V(1,.78,.21)}},
  vertexShader:`varying float rim;void main(){vec4 p=modelViewMatrix*vec4(position,1.);rim=1.-max(0.,dot(normalize(normalMatrix*normal),normalize(-p.xyz)));gl_Position=projectionMatrix*p;}`,
  fragmentShader:`uniform float power;uniform vec3 tint;varying float rim;void main(){gl_FragColor=vec4(tint,power*(.18+.43*rim+pow(rim,4.)));}`
 }))
 root.add(shield145)
 const shockDust145=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({color:0x827872,roughness:.9}),100)
 shockDust145.frustumCulled=false;root.add(shockDust145)
 const dust145=Array.from({length:100},()=>[rand()*6.283,12+rand()*45,15+rand()*57,.29+rand()**4*3,rand()*.21])

