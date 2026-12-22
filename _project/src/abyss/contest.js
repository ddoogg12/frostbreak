 const pivot153=V(),joint153=V()
 const sparks153=batch149(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xffcc81,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),190)
 function contestPose153(u,E,G,beat,left,right){
  const power=G(51.03,51.84,56.94,57.47)
  sparks153.visible=power>.002
  if(!sparks153.visible)return
  const clash=G(51.74,51.98,57.02,57.48),surge=beat(52.02,.31)+beat(53.53,.36)+beat(55.09,.34)+beat(56.86,.32)
  const push=.5+.19*beat(52.91,.55)-.18*beat(53.93,.52)+.22*beat(55.12,.61)-.15*beat(56.44,.34)
  pivot153.copy(left).lerp(right,push);pivot153.y+=4*clash
  pivot153.lerp(joint153.set(17,55,206),E(56.51,56.84))
  for(let j=0;j<190;j++){
   const h=(u*(.73+.47*cos(j)**2)+j*.618)%1,a=j*2.4+u*.51,d=86*h
   put(sparks153,j,pivot153.x+d*sin(j*67),pivot153.y+d*cos(a),pivot153.z+d*sin(a),a,0,0,.23*clash,.34*clash,clash*3*(1-h))
  }
  sparks153.instanceMatrix.needsUpdate=true
  if(u>51.8&&u<57.12)hit143.position.copy(pivot153)
 }

