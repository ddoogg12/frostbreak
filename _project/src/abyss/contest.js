 const contest153=group(root),pivot153=V(),ray153=V(),front153=V(),joint153=V()
 const shell153=[0,1].map(i=>{
  const color=i?0xff0928:0xffcf49
  const m=new T.Mesh(new T.CylinderGeometry(1,.31,1,48,12,true),new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.NormalBlending,
   uniforms:{power:{value:0},beat:{value:0},shade:{value:i?V(1,.024,.056):V(1,.72,.125)}},
   vertexShader:`varying vec2 st;varying vec3 n;uniform float beat;
   void main(){st=uv;vec3 p=position;float h=uv.y;float wave=sin(h*25.-beat*13.+sin(uv.x*37.699)*.67);
    p.xz*=1.+.068*wave+.118*sin(uv.x*18.849+beat*3.+h*4.)+.39*sin(3.14159*h);
    n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
   fragmentShader:`varying vec2 st;varying vec3 n;uniform vec3 shade;uniform float power,beat;
   void main(){float edge=pow(1.-abs(normalize(n).z),2.);
    float spiral=st.x*50.265-st.y*6.+beat*5.;
    float streak=pow(.5+.5*sin(spiral+sin(st.y*11.+beat*3.)),7.);
    float ring=pow(.5+.5*cos(st.y*26.-beat*14.+.41*cos(spiral)),9.);
    float a=.09+.46*edge+.51*ring+.46*streak+.36*smoothstep(.83,1.,st.y);
    gl_FragColor=vec4(shade+vec3(.86,.59,.38)*ring*streak,min(.92,a*power*1.12));}`
  }))
  contest153.add(m)
  const hoops=[]
  for(let j=0;j<4;j++){
   const hoop=new T.Mesh(new T.TorusGeometry(1,.022+j*.003,5,72),new T.MeshBasicMaterial({color,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
   contest153.add(hoop);hoops.push(hoop)
  }
  return {m,hoops}
 })
 const blaze153=new T.Sprite(new T.SpriteMaterial({map:vapor,color:0xffe1ad,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 contest153.add(blaze153)
 const arcs153=group(contest153)
 const sparks153=batch149(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xffcc81,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),190)
 for(let j=0;j<13;j++){
  const pts=[],a=j*2.39996
  for(let k=0;k<17;k++){
   const h=k/16,w=sin(k*43+j*8)*h*6
   pts.push(V(9*h*sin(j*14+k),h*(47+14*cos(j))*cos(a)+w,h*(48+21*sin(j))*sin(a)-w))
  }
  const path=new T.CatmullRomCurve3(pts)
  for(let k=0;k<2;k++)arcs153.add(new T.Mesh(new T.TubeGeometry(path,26,k?1.52:.53,4),new T.MeshBasicMaterial({color:k?0xff0005:0x70000d,transparent:true,opacity:k?.64:1,depthWrite:false,blending:k?T.AdditiveBlending:T.NormalBlending})))
 }
 function contestPose153(u,E,G,beat,left,right){
  const power=G(51.03,51.84,56.94,57.47)
  contest153.visible=sparks153.visible=power>.002
  if(!contest153.visible)return
  const clash=G(51.74,51.98,57.02,57.48),surge=beat(52.02,.31)+beat(53.53,.36)+beat(55.09,.34)+beat(56.86,.32)
  const push=.5+.19*beat(52.91,.55)-.18*beat(53.93,.52)+.22*beat(55.12,.61)-.15*beat(56.44,.34)
  pivot153.copy(left).lerp(right,push);pivot153.y+=4*clash
  pivot153.lerp(joint153.set(17,55,206),E(56.51,56.84))
  for(let i=0;i<2;i++){
   const point=i?right:left,{m,hoops}=shell153[i]
   front153.copy(point).lerp(pivot153,E(51.15,51.84))
   ray153.subVectors(front153,point)
   const len=Math.max(.001,ray153.length())
   if(len<.002)ray153.set(0,0,i?-1:1)
   const radius=(24+8*surge+4*sin(5*u+i*3)+11*E(55.76,56.73))*power
   m.position.copy(point).lerp(front153,.5)
   m.scale.set(radius,len,radius)
   m.quaternion.setFromUnitVectors(up145,ray153.normalize())
   m.material.uniforms.beat.value=u;m.material.uniforms.power.value=power*.79
   for(let j=0;j<4;j++){
    const k=(u*1.21+.25*j)%1,h=hoops[j]
    h.position.copy(point).lerp(front153,k)
    h.quaternion.setFromUnitVectors(Xaxis.clone().set(0,0,1),ray153)
    h.scale.setScalar((.31+k*.81)*radius);h.material.opacity=power*Math.sin(k*Math.PI)*.82
   }
  }
  blaze153.position.copy(pivot153);blaze153.scale.setScalar(74+47*surge)
  blaze153.material.opacity=clash*(.49+.32*surge)
  arcs153.position.copy(pivot153);arcs153.rotation.x=.26*sin(13*u)+.92*u
  arcs153.scale.setScalar(.0001+clash*(.76+.36*surge+.13*sin(36*u)))
  for(let j=0;j<190;j++){
   const h=(u*(.73+.47*cos(j)**2)+j*.618)%1,a=j*2.4+u*.51,d=86*h
   put(sparks153,j,pivot153.x+d*sin(j*67),pivot153.y+d*cos(a),pivot153.z+d*sin(a),a,0,0,.23*clash,.34*clash,clash*3*(1-h))
  }
  if(u>51.8&&u<57.12)hit143.position.copy(pivot153)
 }

