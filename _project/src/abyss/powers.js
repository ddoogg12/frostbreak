 // Layered glass splinters. Stable fracture lines propagate in local space.
 const glass155=group(root),verts155=[],fract155=[],flakes155=[]
 let seed155=6651
 function rng155(){seed155=(Math.imul(seed155,1664525)+1013904223)>>>0;return seed155/4294967296}
 function split155(y,z,a,n,width,depth,x=0){
  for(let i=0;i<n;i++){
   const phi=a+(rng155()-.5)*1.06,len=(4+rng155()*10)*(depth?.77:1)
   const Y=y+len*cos(phi),Z=z+len*sin(phi),X=x+len*(rng155()-.47)*.54
   const w=width*(1-.86*i/n)*(.68+.54*rng155()),dy=w*sin(phi),dz=-w*cos(phi)
   for(const [u,v] of [[0,-1],[0,1],[1,-1],[1,-1],[0,1],[1,1]]){
    const h=u?Y:y,k=u?Z:z
    verts155.push(u?X:x,h+v*dy,k+v*dz)
    fract155.push(v,Math.hypot(h,k),depth)
   }
   if(depth<2&&i>0&&rng155()>(depth?.74:.34))split155(Y,Z,a+(rng155()>.5?1:-1)*(.46+.85*rng155()),2+Math.floor(rng155()*4),w*.49,depth+1,X)
   if(i%2===0)flakes155.push(x,y,z,X,Y,Z,X-1,Y+dy*8,Z+dz*8)
   x=X;y=Y;z=Z
  }
 }
 for(const a of [-2.82,-1.08,.28,1.84,2.11])split155(0,0,a,6+Math.floor(5*rng155()),1.85,0)
 const pane155=new T.BufferGeometry()
 pane155.setAttribute('position',new T.Float32BufferAttribute(verts155,3))
 pane155.setAttribute('fault155',new T.Float32BufferAttribute(fract155,3))
 const ruby155=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{extent:{value:0},pulse:{value:0}},
 vertexShader:`attribute vec3 fault155;varying vec3 v;void main(){v=fault155;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 v;uniform float extent,pulse;void main(){
 float d=abs(v.x);float a=1.-smoothstep(extent-6.,extent,v.y);
 vec3 c=mix(vec3(1.,.012,.042),vec3(.22,.001,.009),smoothstep(.24,.52,d));
 c+=vec3(.56,.75,.62)*(1.-smoothstep(.01,.14,d))*(.65+pulse*.35);
 gl_FragColor=vec4(c,a*(1.-smoothstep(.51,1.,d)));}`})
 glass155.add(new T.Mesh(pane155,ruby155))
 const facets155=new T.BufferGeometry()
 facets155.setAttribute('position',new T.Float32BufferAttribute(flakes155,3))
 glass155.add(new T.Mesh(facets155,new T.MeshBasicMaterial({color:0x952739,transparent:true,opacity:.23,side:T.DoubleSide,depthWrite:false})))
 const shard155=batch149(new T.OctahedronGeometry(1),new T.MeshStandardMaterial({color:0xff2942,roughness:.19,metalness:.26,transparent:true,opacity:.71}),123)
 const bubble155=new T.Mesh(new T.SphereGeometry(1,64,40),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{tone:{value:V()},tick:{value:0},power:{value:0}},
 vertexShader:`varying vec3 n,p;void main(){n=normalMatrix*normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec3 n,p;uniform float tick,power;uniform vec3 tone;void main(){
 vec3 N=normalize(n);float rim=1.-abs(N.z);
 float band=pow(.5+.5*sin(30.*N.z-tick*8.+.7*sin(7.*p.y)),6.);
 float glint=pow(max(0.,dot(N,normalize(vec3(-.45,.64,.68)))),36.);
 vec3 c=tone*(.68+.34*band)+vec3(.77)*pow(rim,.71)+vec3(.95)*glint+.18*band;
 gl_FragColor=vec4(c,power*(.38+.2*band+.45*pow(rim,.4)+.25*glint));}`}))
 root.add(bubble155)
 const current155=batch149(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0x91eaff}),235)
 const drain155=V(),origin155=V(),stream155=V()
 function power155(u,E,G,beat,wrist,hand){
  contest153.visible=false;fire143.visible=dome151.visible=shield145.visible=tide151.visible=false
  const clash=G(50.12,51.67,56.89,57.2),crush=G(50.58,51.96,56.91,57.24)
  glass155.visible=crush>.001;shard155.visible=u>51.79&&u<57.58
  if(glass155.visible){
   if(u<51.15)pivot153.copy(hand)
   glass155.position.copy(hand).lerp(pivot153,E(51.14,51.94)*.85)
   glass155.position.x+=6;glass155.children[1].visible=u>51.37&&u<57.14
   glass155.rotation.y=-.32
   glass155.scale.setScalar(.36+crush*.52+.27*E(56.31,56.86))
   ruby155.uniforms.extent.value=crush*114
   ruby155.uniforms.pulse.value=sin(u*24)
  }
  if(shard155.visible)for(let i=0;i<123;i++){
   const age=(u-51.79+i*.712)%1.14,a=i*2.4,d=age*(51+28*cos(i))
   const l=sin(age*2.755)*(.42+.58*sin(i)**2)
   put(shard155,i,pivot153.x+d*(1+sin(i*43)),pivot153.y+cos(a)*d-13*age*age,pivot153.z+sin(a)*d,a+age*4,age*6,a,l*.48,l*3,l*.18)
  }
  const quake=G(62.74,64.53,66.02,66.99)+G(69.44,71.16,72.09,73.43)+G(74.08,75.22,75.63,76.6)
  const drain=G(65.04,66.9,67.21,67.72)+G(71.75,73.4,73.63,74)+G(75.34,76.6,77,77.5)
  current155.visible=drain>.005
  bubble155.visible=clash+quake>.001
  const m=bubble155.material.uniforms
  m.tick.value=u;m.power.value=Math.min(1,2.2*(clash+quake))
  m.tone.value.set(clash?1:.16,clash?.46:.77,clash?.009:1)
  if(clash){
   const flight=E(51.24,52.18)
   bubble155.position.copy(wrist);bubble155.position.z+=19*clash
   stream155.copy(pivot153);stream155.z-=28
   bubble155.position.lerp(stream155,flight)
   bubble155.scale.setScalar(clash*(36+4*sin(7*u)+8*E(55.86,56.85)))
  }
  if(u>62){
   origin155.copy(wrist)
   if(u>68.8&&u<73.9&&players.bisento)origin155.lerp(stream155.set(0,5.51,0).applyMatrix4(players.bisento.matrix),G(69.1,70.86,71.79,72.73))
   drain155.copy(u<74?left151:hand)
   bubble155.position.copy(origin155).lerp(drain155,drain*drain)
   bubble155.scale.setScalar(.001+quake*(18+.94*sin(13*u)))
   const suck=G(64.92,65.7,67.09,67.91)+G(71.64,72.52,73.62,74)+G(75.23,75.96,77.07,78.32)
   pool151.visible=cloud151.visible=suck>.001
   pool151.scale.setScalar(1+36*suck)
   pool151.material.uniforms.gain151.value=.97*suck
   cloud151.scale.setScalar(.01+.5*suck)
   haze143.visible=false
   if(current155.visible)for(let i=0;i<235;i++){
    const h=(u*1.57+i*.618)%1,a=i*2.4-u*9+3*h,d=(1-h)*19*quake
    stream155.copy(origin155).lerp(drain155,h)
    const l=1.07*sin(h*3.14)*Math.min(1,drain*5)
    put(current155,i,stream155.x+sin(a)*d,stream155.y+d*cos(a),stream155.z+sin(i)*d*.55,a,0,0,l,l,l*3)
   }
  }
 }
 const vent155=new T.Mesh(new T.CircleGeometry(1,96),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,side:T.DoubleSide,
 vertexShader:`varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:noiseCode+`varying vec2 v;uniform float age;void main(){
 float r=length(v),a=atan(v.y,v.x)+age*2.4+8.*r;
 float f=mist(vec2(cos(a),sin(a))*3.+r*5.);
 float edge=pow(max(0.,1.-abs(r-.83+.12*(f-.5))*8.),2.);
 gl_FragColor=vec4(vec3(.003,.002,.007)+edge*vec3(.32,.195,.49)+pow(r,3.)*f*vec3(.08,.045,.13),1.-smoothstep(.84,1.,r));}`}))
 root.add(vent155);vent155.rotation.x=-1.571;vent155.position.set(54,2.61,206);vent155.renderOrder=4
 const jets155=batch149(new T.SphereGeometry(1,6,5),new T.MeshBasicMaterial({color:0x0d081c,transparent:true,opacity:.81,depthWrite:false}),216)
 function ride155(u){
  const E=(a,b)=>hill((u-a)/(b-a)),G=(a,b,c,d)=>E(a,b)*(1-E(c,d))
  const v=G(22.5,26.85,32.67,36.82)
  vent155.visible=v>.001;vent155.scale.setScalar(.001+v*(35+2*sin(9*u)))
  jets155.visible=u>26.9&&u<34.8
  if(jets155.visible)for(let i=0;i<216;i++){
   const h=Math.min(u-26.9,(u-26.9+i*.376)%1.86),d=4+h*(10+8*sin(i)),a=i*2.4+.5*h
   const w=(1.02+sin(7*i))*(1-E(32.32,34.77))*Math.min(1,(u-26.9)*4)
   put(jets155,i,54+d*cos(a),1+h*(62-35*h),206+d*sin(a),.4*sin(a),0,-.37*cos(a),w*.42,2.8*w,w*.42)
  }
  const dive=G(20.8,24.88,33.5,37.24),rise=E(27.7,29.61),plunge=E(24.74,27.82)
  if(dive){
   localCam.lerp(p.set(124-50*plunge+24*rise,96-82*plunge+134*rise-104*E(29.56,31.36)+58*E(31.82,33.54),169+28*plunge+32*sin(2*(u-27))*rise),dive)
   target.lerp(p.set(54,3+18*E(27.21,27.86)+66*E(27.86,28.7)-57*E(28.71,29.85)+36*E(30,31.32),206),dive)
  }
  const lunge=G(55.86,56.81,56.98,57.73),grab=G(64.27,66.52,66.93,68.44)+G(71.11,72.99,73.59,74.48)+G(75.17,76.48,76.61,77.24)
  localCam.lerp(p.set(74,51,219),lunge)
  target.lerp(p.set(18,54,203),lunge)
  if(grab){
   localCam.lerp(p.set(70+16*cos(u*3),53+6*sin(u*3),203+14*cos(u*2)),grab)
   target.lerp(p.copy(drain155).lerp(origin155,.45),grab*.84)
  }
  return (calm.matches?.16:1)*(.34*dive*sin((u-26)*2.36)+.19*grab*sin(4*u)-.24*lunge)
 }

 const contact143=V()
