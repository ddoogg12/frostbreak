 const beats152=[56.84,76.56]
 const wave152=new T.Mesh(new T.SphereGeometry(1,56,32),new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  uniforms:{alpha:{value:0},color:{value:V()}},
  vertexShader:`varying float edge;varying vec3 pt;void main(){
   vec4 v=modelViewMatrix*vec4(position,1.);pt=position;
   edge=1.-abs(dot(normalize(normalMatrix*normal),normalize(-v.xyz)));
   gl_Position=projectionMatrix*v;}`,
  fragmentShader:noiseCode+`varying float edge;varying vec3 pt;uniform float alpha;uniform vec3 color;
   void main(){float m=mist(pt.xy*17.+pt.zy*9.);
   gl_FragColor=vec4(color,alpha*(.048+pow(edge,3.)*(.52+.76*m)+.23*pow(m,5.)));}`
 }))
 root.add(wave152)
 const rubble152=batch149(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.95}),400)
 const mist152=batch149(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:vapor,transparent:true,depthWrite:false,side:T.DoubleSide,color:0xbeb7ac,opacity:.66}),104)
 const slate152=batch149(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.94}),146)
 const color152=new T.Color(),basis152=new T.Matrix4(),orient152=new T.Quaternion(),axis152=V(),tmp152=V(),motion152=V()
 for(const m of [slate152,rubble152])for(let i=0;i<m.count;i++)m.setColorAt(i,color152.set([0x494c54,0x978d7f,0x7b8188,0x424850,0xb7afa4][i%5]))
 const structures152=[]
 for(const m of [masonry,citadel])for(let j=0;j<m.count;j++){
  m.getMatrixAt(j,basis152)
  const loc=V(),rot=new T.Quaternion(),dim=V()
  basis152.decompose(loc,rot,dim)
  const {x,y,z}=loc
  const fort=x<-90,small=m===masonry&&dim.y<7
  const sector=fort?Math.round((z-206)/24):Math.floor((z-50)/32)
  const later=fort?Math.abs(sector)%3===1||sector>=6:sector%3===0
  const dist=Math.hypot(x-20,z-206)
  structures152.push({m,j,x,y,z,rot,dim,small,fort,sector,later,start:beats152[+later]+dist/344})
 }
 let damage152=false,settled152=0
 function collapse152(clock){
  const final=clock>70,dt=clock-beats152[+final]
  const pulse=dt>0&&dt<2.9
  wave152.visible=pulse&&dt<.84
  wave152.position.set(final?24:15,final?63:53,final?195:202)
  wave152.scale.setScalar(Math.max(.01,dt*(final?563:709)))
  wave152.material.uniforms.alpha.value=.93*(1-hill((dt-.19)/.65))
  wave152.material.uniforms.color.value.set(final?.48:1,final?.81:.62,final?1:.26)
  rubble152.visible=mist152.visible=pulse
  slate152.visible=clock>=beats152[0]
  stone.uniforms.ruin.value.set(Math.max(0,clock-beats152[0]),Math.max(0,clock-beats152[1]))
  if(clock<beats152[0]&&!damage152)return
  if(damage152&&settled152===(final?2:1)&&dt>3)return;settled152=dt>3?(final?2:1):0
  const reset=clock<beats152[0];if(reset)settled152=0
  damage152=!reset
  for(const B of structures152){
   const {m,j,x,y,z,rot,dim,small,fort,sector,later,start}=B
   const life=Math.max(0,clock-start),fall=hill(life/(fort?1.68:1.05)),f=sin(j*77.2)
   const direction=z<206?-1:1
   const pitch=(.31+.19*cos(sector*7.1))*fall*direction
   const lean=(fort?.69:.46)*fall*(1+.39*sin(sector*6.6))
   const arc=Math.max(0,life*(1.28-life))
   const lift=small?arc*(12+25*f*f):arc*(9+12*f*f)
   const xx=x-y*sin(lean)-fall*(fort?13:6)+arc*f*19
   const yy=y*(1-.62*fall)+lift-fall*(fort?14:8)
   const zz=z+y*sin(pitch)+direction*fall*6+arc*17*cos(j)
   orient152.setFromEuler(angle.set(pitch+arc*f*1.7,fall*.25*f,lean+arc*f*.94,'YXZ')).multiply(rot)
   m.setMatrixAt(j,basis152.compose(tmp152.set(xx,yy,zz),orient152,dim))
  }
  masonry.instanceMatrix.needsUpdate=citadel.instanceMatrix.needsUpdate=true
  for(let j=0;j<146;j++){
   const x=-42+(j%10)*14.9+3*sin(j*15),z=65+Math.floor(j/10)*20.3+4*cos(j*48)
   const d=Math.hypot(x-16,z-206),a=Math.atan2(z-206,x-16)
   const age=Math.max(0,clock-beats152[j%3===0?1:0]-d/340)
   const v=cos(51*j),jump=Math.max(0,age*(1.12-age))*(11+35*v*v),end=hill(age/.95)
   const stable=Math.abs(x-16)<26&&z>116&&z<284
   put(slate152,j,x+end*3*cos(a),stable?-6:-1.47+jump+end*(.5+1.7*v),z+end*4*sin(a),end*.38*v,.51*end*v,end*.43*sin(j),12+3*sin(j*34),2.78,16+4*cos(j*15))
  }
  if(!pulse)return
  const red=!final
  mist152.material.color.set(red?0xc1a28b:0x9895af)
  for(let j=0;j<104;j++){
   const a=j*2.39996,k=.5+.5*sin(j*18),age=dt-.05-.46*k
   const life=clamp(age/2.13),d=33+age*(39+41*k)
   const size=Math.max(.001,Math.sin(Math.PI*life)*(20+44*k))
   put(mist152,j,16+d*cos(a),2+life*(19+34*k),206+d*sin(a),0,1.57,a+life,size*1.51,size,1)
  }
  for(let j=0;j<400;j++){
   const a=j*2.39996,k=.5+.5*cos(j*34),age=dt-.32*k-(j<45?(final?.27:.32):0)
   const close=j<45
   const d=12+(28+110*k)*age
   const x=close?25+(265+266*k)*age:16+d*cos(a)
   const z=close?206+(12+78*sin(3*j))*age:206+d*sin(a)
   const y=close?42+age*(23+92*sin(j*33)-50*age):1+age*(47+84*cos(j*2.4)**2-65*age)
   const size=age<=0||y<0?.0001:(close?1.35+5.1*k:.2+2.4*k**4)*(1-hill((age-1.93)/.61))
   put(rubble152,j,x,y,z,a+4*age,9*age+k,a+age*3,size*1.37,size*.66,size)
  }
 }

