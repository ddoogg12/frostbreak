
 function scene120(t){
  const h=(a,b)=>hill((t-a)/(b-a)),b=(a,r)=>Math.exp(-(((t-a)/r)**2)),lift=h(22,26.9)*(1-h(30,36.7))
  const tilt=(.042*b(7.55,.44)-.032*b(8.35,.38)+.065*b(19.42,.52)+.52*h(22.84,26.33)-.78*h(27.14,31.76)+.26*h(32,37.7))*(calm.matches?.5:1)
  stage.rotation.z=tilt
  for(let i=0;i<6;i++){
   const k=i%2?1:-1,j=i>>1,f=h(20.73+.31*j,23.4+.41*j)
   put(towers,i,k*(61+26*j+9*f),[44,36,28][j]-f*(j===2?6:23),-92+13*j,f*.19,k*.18,k*f*(.63-.26*j),1.18-j*.1)
  }
  troops.visible=legs.visible=t<22.7
  if(troops.visible)for(let i=0;i<72;i++){
   const k=i%2?1:-1,a=i*13.17,alarm=h(7+Math.abs(sin(a)),9.2),blast=h(19+.6*Math.abs(cos(a)),21.2)
   const run=i%5===0?.24:1,step=sin(t*(8+i%3)+a),x=k*(48+36*sin(a)**2+alarm*run*16+blast*17),z=57-106*(i%17)/17+cos(a)*7-12*alarm*run
   // A pair of sailors at each battery brace together and get back up.
   const helper=i%12<2,brace=helper?h(7.2,8.16)*(1-h(9.58,11.26)):0
   const y=1.74-brace*(i%2?1.33:.49)+.21*Math.abs(step)+16*blast+13*sin(blast*3.14),rot=-k*1.52+alarm*k*3
   put(troops,i,x,y,z,.14+.18*alarm+blast*3+brace*(i%2?-1.36:.69),rot,.12*step+blast*a,2.14)
   for(let j=0;j<4;j++){
    const arm=j>1,m=j%2?1:-1,u=m*step*.68+(arm?.38+.81*(1-run)+blast+brace*1.27:0)
    put(legs,i*4+j,x+m*cos(rot)*(arm?.64:.31)-sin(rot)*sin(u)*.72,y+(arm?1.19:0)-.82*cos(u),z-m*sin(rot)*(arm?.64:.31)-cos(rot)*sin(u)*.72,u,rot,arm?m*.25:0,2,1.77,2)
   }
  }
  for(let i=0;i<fleet.length;i++){
   const [x,y,z,a,r]=fleet[i],up=lift*(1+.046*sin(t*2+i))
   shipPose(i,t);ships.setMatrixAt(i,dummy.matrix);ships.instanceMatrix.needsUpdate=true
   put(shades,i,x,-5.86,z,-Math.PI/2,a,0,37*r,72*r,1)
  }
  live124.step(t);crewTick(t,tilt);break123(t);
  for(let i=0;i<110;i++){
   const n=i*3.815,r=4+17*sin(n)**2
   const [x,y,z,w,l,d]=rocks[i]||[41+(i%2?1:-1)*(98+211*sin(n*4)**2),21+99*cos(n*8)**2,160+(i*37)%430,r,r*(1+sin(n)**2),r*1.35]
   put(ice,i,x,-7+lift*y+2*sin(t+n)-(i>5?l*.91:0)*(1-lift),z,.4*cos(n+t*.37),n+t*.08,.48*lift*sin(n+t*.65),w,l,d)
  }
  phoenix.visible=t>28.3
  if(t>22.87){
   const [,x,y,z,dx,dy,dz,fov,roll]=path(t),a=h(22.87,23.83),pos=V(x+4*b(27.16,.332),y-.5*b(27.16,.332),z),dir=V(dx-2*b(27.16,.332),dy,dz).normalize()
   const catch126=live124.pickup,age126=catch126.age,loss125=live124.loss,
    reach126=h(30.94,31.23)*(1-h(31.64,32.25))*loss125,grip125=reach126;rescue125(pos,dir,t,loss125);const catchUp=h(29.34,31.6),fly=h(31.64,33.86),arc=h(35.8,39.7)
   if(phoenix.visible){
    const flap=.39*sin(t*4.55)+.69*b(31.46,.22)-.51*b(31.83,.21)
    const approach=1-catchUp,dist=58*approach+12.2+fly*31+arc*27-8.05*grip125
    phoenix.position.copy(pos).addScaledVector(dir,dist).addScaledVector(V(dz,0,-dx).normalize(),-52*(1-h(28.3,30.46))+13*fly*sin(t*1.47))
    phoenix.position.y=Math.max(-3.1,phoenix.position.y-3.9+9*approach+fly*3)
    phoenix.position.y+=loss125*(1.1*b(31.26,.34)+2.7*b(31.95,.39));phoenix.position.y+=(pos.y+2.32+catch126.gap.y-phoenix.position.y)*reach126
    phoenix.position.x+=(pos.x+catch126.gap.x-phoenix.position.x)*reach126
    phoenix.position.z+=(pos.z+3.38+catch126.gap.z-phoenix.position.z)*reach126
    phoenix.scale.setScalar(1.02+.41*fly)
    phoenix.rotation.set(-.27*fly+.27*arc+.035*sin(t*4),Math.atan2(dx,dz)+Math.PI*(1-h(30.32,31.05)),.34*sin(t*2.8)*(1-b(31.55,.67)),'YXZ')
    air.t.value=wingMat.uniforms.t.value=time;air.shock.value=wingMat.uniforms.blow.value=b(31.46,.43);wingMat.uniforms.spanAge.value=3;wingMat.uniforms.fold93.value= .88*reach126*(age126<0?1:1-hill(age126/.31))
    wings.forEach((o,i)=>{const spread=catch126.beat,press=age126<0?0:hill(age126/.48)
     const sweep=flap*(1-reach126)+reach126*(.84-1.47*press)
     o.rotation.z=i?sweep:-sweep;o.scale.set(1+.28*spread,1+.1*spread,1)})
    skull.rotation.set(.07+.22*b(30.83,.49),.15*sin(t*2)+.96*b(33.98,.53),.11*cos(t*2))
    const grasp=reach126
    for(const leg of legs125){
     const side=leg.userData.side126
     leg.position.set(side*(.97+.53*grasp),-.82-.38*grasp,-.84-1.69*grasp)
     leg.rotation.set(-.28*grasp,-side*.25*grasp,side*.11*grasp)
     leg.scale.setScalar(1+.08*grasp)
     if(grasp>0){
      const shift=catch126.gap
      const foot=V(pos.x+shift.x+side*1.02,pos.y+shift.y+.055,pos.z+shift.z+.35)
      foot.sub(phoenix.position).applyQuaternion(phoenix.quaternion.clone().invert()).divideScalar(phoenix.scale.x)
      leg.position.lerp(foot.sub(V(.31*side,-1.1,-.99).multiplyScalar(leg.scale.x).applyQuaternion(leg.quaternion)),grasp)
     }
    }
    beak.rotation.x=.08+.37*b(30.89,.29);rim.intensity=161+330*b(31.53,.51)
   }
   live124.move(pos,dir,t);eye.position.copy(pos).applyAxisAngle(axis,tilt).add(stage.position)
   eye.lookAt(dir.applyAxisAngle(axis,tilt).add(eye.position))
   const bump123=calm.matches?0:b(26.54,.143)+b(28.45,.175)
   eye.rotateZ((roll+loss125*(.53*b(27.86,.37)-.49*b(30.49,.4)+.19*b(31.55,.21)-.25*b(32.18,.39)))*(calm.matches?.21:1)-tilt*.29+bump123*.038*sin(47*t))
   eye.position.y+=bump123*.28*sin(38*t);live124.bank(eye,t)
   cam.position.lerp(eye.position,a);cam.quaternion.slerp(eye.quaternion,a);cam.fov+=a*(fov-cam.fov+loss125*(calm.matches?0:8*b(30.61,.5)-9*grip125+13*b(31.93,.48)+7*catch126.load))
   stage.userData.dome.position.copy(cam.position).sub(stage.position).applyAxisAngle(axis,-tilt)
   zoneLabel.textContent=t<26.78?'해진　 /　 뒤집힌 바다':t<31.28?'자유 낙하　 /　 공중 함대':t<35?'불사조　 /　 구조':'귀환　 /　 마린포드'
  }
 }
 const sound=[[25.67,2,370,92,1.32,.26,1],[26.49,2,745,165,.65,.23,1],[27.24,1.6,1940,270,.75,.29,1],[27.85,-1,1590,320,.84,.22,1],[28.36,2,1660,210,.71,.26,1],[7.19,0,1740,1180,1.04,.038],[19.13,0,2200,1770,1.32,.046],[24.31,0,700,1700,1.36,.12,1],[32.4,0,990,160,1.54,.17,1],[22.96,0,180,31,2.8,.53,1],[24.41,-3,490,67,2.4,.39,1],[25.61,1,96,38,1.34,.43],[27.43,1,460,3400,2.3,.29,1],[28.19,-3,1610,105,.78,.34,1],[29.03,3,830,90,.82,.41,1],[29.78,-1,1710,430,.7,.29,1],[30.64,2,1240,2600,.83,.29,1],[31.39,0,115,33,.82,.54],[31.5,-1,4100,389,1.55,.34,1],[31.7,1,180,940,1.73,.22,1],[32.24,0,329,330,2.1,.066],[32.6,2,494,495,2.8,.064],[33.1,-2,659,658,2.7,.046],[35.14,0,810,206,1.93,.13,1]]
 for(let i=0;i<8;i++)for(let j=0;j<2;j++)sound.push([25.98+.84*i-.029*i*i+.16*j,0,79-j*9,38,.21,.17-.045*j])
 for(let i=0;i<7;i++)sound.push([32.09+1.39*i,i%2?2:-2,1800,125,.77,.19,1])
 function frame(s,dt){
  const play=regular107(),t=play&&epoch76>=0?harbourClock80(time-epoch76):-1
  deck.visible=play&&t>=0;active=t>23.15
  veil.visible=spray.visible=play&&count<=0
  if(!play){singularity(-1);last=-1;light=1;return}
  if(deck.visible)scene120(Math.min(t,42));else live124.reset()
  singularity(play?t-40:-1);
  const pulse=(a,r)=>Math.exp(-(((t-a)/r)**2)),hot=s>3150&&s<4129
  const pressure=pulse(19.16,.38)+pulse(26.6,1.22)+pulse(30.77,.71),save=pulse(31.75,.53)
  const target=1.03-.087*pulse(7.23,.33)-.12*pulse(20.94,.29)+.12*pulse(21.52,.44)-.15*pressure+.21*save-.12*pulse(32.48,.68)-.08*hot+.054*sin(.011*s)
  light+=(target-light)*(1-Math.exp(-dt*(target<light?8:3)))
  ride107.grade.y+=pressure*.62;ride107.grade.z+=save*.87
  if(active)ride107.grade.w=0
  if(mode==='race'&&last>0&&t-last<.4)for(const [at,k,hz,end,len,gain,noise] of sound)if(last<at&&t>=at){
   spatial34.emit(k,0,-2,hz,end,len,gain,!!noise,k*2)
   if(at===31.39)ears63.impact(.61)
  }
  last=t
  const mist=active?pulse(31.35,.7):hot?.38+.28*sin(time*1.6):s<1440?.36:.055
  veil.position.copy(cam.position);veil.quaternion.copy(cam.quaternion)
  wisps.forEach((o,i)=>{
   let k=i%2?1:-1,d=(i*7.2+time*7.6)%24
   o.position.set(k*(8+4*cos(time+i)),(active?-4:-2)+2*sin(i*14+time),d-26);o.scale.set(22,9,1)
   o.material.color.setHex(hot?0x614439:0xceecf6);o.material.opacity=.42*mist*sin(Math.PI*d/24)
  })
  const size=active?430:hot?126:s<1320?204:59
  spray.count=phoneMode?Math.floor(size*.58):size
  spray.position.copy(cam.position);spray.quaternion.copy(cam.quaternion)
  const wind=active?13+27*pulse(29.8,1.4):6
  for(let i=0;i<spray.count;i++){
   const n=i*75.39,z=1+(i*17.743-time*wind%39+39)%39,x=sin(n)*29+cos(n*19+time)*1.5,y=19-((i*13.11+time*(hot?-2.3:3)+3000)%38),r=.007+.032*cos(n*7)**2
   put(spray,i,x,y,-z,.18,.12*sin(n),n,r,r*.8,r*(1+wind*.29))
   spray.setColorAt(i,white.setHex(hot?(i%4?0xff8735:0x38323b):active&&t>31&&i%3?0x58eaff:0xdbf7ff))
  }
  spray.instanceColor.needsUpdate=true
 }
 function mask(){if(active)for(const obj of scene.children)if(obj.visible&&obj!==stage&&obj!==sky&&obj!==spray&&obj!==veil&&!obj.isLight&&!obj.isCamera){obj.visible=false;hidden.push(obj)}}
 function restore(){for(const o of hidden)o.visible=true;hidden.length=0}
 return {frame,mask,restore,live124,get light(){return light}}
})()

