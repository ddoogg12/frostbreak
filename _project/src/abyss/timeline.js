 let prev151=-1,last=-1
 return function(clock){
  const t=clock<41.6?clock:clock<54?41.6+(clock-41.6)*.4/12.4:clock<58.8?clock-12:clock<73.3?46.8+.5*(clock-58.8)/14.5:clock-26;sync143(clock);root.visible=t>=0
  gravity140.value.set(0,0,0,0)
  if(!root.visible){last=-1;return}
  const H=(a,b)=>hill((t-a)/(b-a)),B=(a,w)=>Math.exp(-(((t-a)/w)**2)),A=H(5.88,10.24)*(1-H(39.2,41.3))*(1-H(50.6,54)),tube=H(30,31.28)*(1-H(38.4,40.2)),blast=.59*B(44.87,.24)+B(38.98,.51)+.53*B(50.6,.26)
  const [,x,y,z,fov,roll]=at(t),w=H(0,2.55)
  U.age.value=t
  phoenix.visible=t<2.8;phoenix.scale.multiplyScalar(1-H(.7,2.8))
  for(let i=0;i<110;i++){
   ice.getMatrixAt(i,shipM);p.setFromMatrixPosition(shipM)
   const away=H(1,7)*(1-H(56,60)),near=clamp((244-Math.hypot(p.x-96,p.z-200))/125)
   shipM.elements[13]-=away*near*96;shipM.elements[14]+=away*near*(p.z<200?-54:54)
   ice.setMatrixAt(i,shipM)
  }
  const pulse=.98+.03*sin(t*3)+.15*B(24.5,.6)+.46*B(50.6,.34)
  disk.visible=hole.visible=glow.visible=spark.visible=false;for(const m of shreds)m.visible=false
  localCam.set(x,y,z);target.copy(center)
  for(const e of events){
   const z=pass35(t,e.t-2.4,e.t-.65,e.t+.19,e.t+1.33)
   if(z)target.lerp(p.fromArray(e.at),z*.93)
  }
  target.lerp(p.set(79,188,220),pass35(t,23.4,25.5,26.35,27.77)*.68)
  target.y-=45*H(51,59);target.z-=140*H(52,60)

  const tour=H(7.55,10.45)*(1-H(39.3,40.78))
  if(tour){
   const nose=H(11.9,16)*(1-H(18,21)), rise=H(18,22.7)*(1-H(22.7,26.9)),eruption=H(26,30)*(1-H(32,38))
   const swing=H(8.42,21.6)*(1-H(23,28))
   localCam.lerp(p.set(142-43*nose-55*rise-49*H(22.97,26.45)+67*H(27,31),47-34*nose+96*rise+69*eruption+18*H(34,38),123+157*swing+82*H(23,28)+34*sin(.84*(t-28))*eruption),tour)
   target.lerp(p.set(48-28*H(21,26),23-18*nose-19*rise+39*H(22,26)+21*eruption-17*H(34,38),161+42*H(10,15)+4*H(18,24)),tour)
  }

  const vista153=H(8.1,11.56)*(1-H(12.02,15.36))+H(17.9,21.42)*(1-H(22.71,26.17))
  localCam.lerp(p.set(242-87*H(18,22),141+123*H(17.9,21.1),19+294*H(11.91,22.54)),vista153)
  target.lerp(p.set(28,11,206),vista153)
  const flyby150=H(27.15,29.86)*(1-H(33.37,36.6))
  if(flyby150){
   localCam.lerp(p.set(112+5*cos(1.82*(t-31)),85-11*H(29.7,31.1)+7*H(31.1,33.5),219-19*H(29.4,31.28)+17*H(31.28,33.7)),flyby150)
   target.lerp(p.set(45,77-15*H(30,31.7)+8*H(31.7,33.6),202+9*sin((t-30)*1.5)),flyby150)
  }
  const visual160=duelTime160(clock)
  const age152=visual160-(clock<70?56.84:76.56)
  const ramp152=(a,b)=>hill((age152-a)/(b-a))
  const held152=ramp152(-.39,-.142)*(1-ramp152(-.048,0))
  const focus143=cast143(t,H,B,visual160-held152*Math.max(0,age152+.156)*.47)
  collapse152(visual160)
  stone.uniforms.tug.value=clock
  if(clock>50.64&&clock<56.8){
   const blend=ramp154(50.64,51.78,clock)*(1-ramp154(56.31,56.8,clock))
   path154(clock,dst154,off154)
   localCam.lerp(dst154,blend);target.lerp(off154,blend)
  }
  const bank155=ride155(visual160)
  eye161.set(0,0,0)
  const detail160=frame160(visual160)+crushRide161(clock)
  jets155.instanceMatrix.needsUpdate=true
  const hit152=age152-.085
  const push152=(clock<70?0:1-detail160)*(calm.matches?.25:1)*ramp152(.067,.32)*(1-ramp152(.39,1.39))
  const ring152=clock>=70&&hit152>0?(1-detail160)*sin(27*hit152)*Math.exp(-hit152*4.5):0
  localCam.x+=push152*(clock<70?64:74)+ring152*7
  localCam.y+=push152*(clock<70?14:19)-ring152*4
  localCam.z+=push152*(clock<70?-17:21)
  target.y-=push152*13
  target.z+=push152*(clock<70?6:-6)
  dir.subVectors(target,localCam).normalize();side.crossVectors(dir,V(0,1,0)).normalize()
  let kick=0
  for(const e of events){
   const a=t-e.t
   if(a>0)kick+=(e.v/34)*sin(12*a)*Math.exp(-4.5*a)
  }
  localCam.addScaledVector(dir,-kick*6)
  eye.position.copy(localCam).add(stage.position)
  eye.lookAt(target.add(stage.position))
  let jolt=1.82*kick+blast+.43*B(22.21,.11)+.58*B(29.39,.14)
  jolt*=1-detail160
  eye.rotateZ(((roll*(1-tour)+tour*(.084*sin(t*1.6)+.15*B(28,.6)))*(1-.88*focus143)+.022*jolt*sin(t*39))*(calm.matches?.2:1));eye.rotateX(.016*jolt*sin(t*49))
  eye.rotateZ(eye161.y+bank155*(1-detail160));eye.rotateZ((clock<70?-1:1)*(.123*push152+.038*ring152));eye.rotateX(.025*ring152);cam.position.lerp(eye.position,w);cam.quaternion.slerp(eye.quaternion,w);cam.fov+=(fov+(67-fov)*tour+(54-fov)*focus143+eye161.z+8*push152-5*held152-cam.fov)*w
  cam.updateMatrixWorld();stage.userData.dome.position.copy(cam.position).sub(stage.position)
  p.copy(center).add(stage.position).project(cam);core140.value.set(clamp(.5+.5*p.x),clamp(.5+.5*p.y))
  gravity140.value.set(0,t,0,t>41?.48*blast:.18*B(27.53,.34))
  begin155();ground149(t,H);if(cache&&t>=40)wreck(t);fractures154(clock<60?visual160:clock);end155()
  for(const a of [16.15,20.99,22.14,23.98,27.62,29.36,30.05]){
    if(last<a-.28&&t>=a-.28&&t<a){
     const k=sin(a*4)>0?1.2:-1.2
     spatial34.emit(k,.2,-1,470,3690,.38,.33,true,-k*3)
     spatial34.emit(-k,-.4,-1,122,42,.48,.27)
    }
  }
  const f=H(48.25,50.7)
  faults.material.color.set(t<47?0xbafaff:0xff2539);faults.visible=false;faults.scale.setScalar(t<47?H(44.65,45.2):f);faults.material.opacity=t<47?1-H(45,46.7):1-H(50.75,52)
  const age=(t<45?-1:t-50.55)
  shock.visible=detail160<.1&&age>0&&age<2.2;shock.scale.setScalar(Math.max(.001,age*152));shock.position.copy(t>47?faults.position:center);shock.position.x+=age*88;shock.material.opacity=1-clamp(age/2.2)
  zoneLabel.textContent=t<6?'마셜 D. 티치':t<26.8?'블랙홀　 /　 암흑 흡수':t<39.9?'해방　 /　 리버레이션':clock<42.5?'센고쿠　 /　 강림':clock<51.84?'센고쿠 VS 검은수염':clock<58.86?'크러시　 ×　 충격파':clock<64?'흰수염　 /　 진격':t<54?'크로우즈　 ×　 지진':'귀환　 /　 새벽'
  function cue(a,k,hz,end,d,v,noise=false){
   if(last<a&&t>=a&&t-last<.4)spatial34.emit(k,.2,-2,hz,end,d,v,noise,-k*2)
  }
  for(const a of [1.1,5.1,12,22,27.53,30,33,50.6,55]){
   cue(a,0,133,29,2.7,.41);cue(a,1,1600,74,1.66,.36,true)
   if(last<a&&t>=a&&a>38)ears63.impact(.72)
  }
  for(let i=0;i<10;i++)cue(9.7+1.83*i,i%2?-3:3,2210,180,1.9,.31,true)
  for(let i=0;i<113;i++){
   const a=i*.5
   cue(a,1.4*sin(a),54+27*sin(.21*a),32+12*cos(a),2.7,.17)
   if(i>43)cue(a,3*cos(a),410+170*sin(a),a<38?1370:132,1.3,.14,true)
  }

  for(const [at,hz,end,len,volume] of [[39.42,1750,95,2.12,.38],[41.54,149,23,2,.69],[41.55,1400,60,.94,.54],[56.86,105,27,1.35,.29],[59.97,99,42,.4,.45],[60.64,104,46,.39,.4],[61.17,102,43,.46,.41],[61.8,94,37,.48,.43],[62.91,129,32,.65,.54],[72.41,2560,270,.61,.49],[72.68,1160,48,1.37,.38],[74.45,110,420,1.68,.31],[76.56,2900,43,1.07,.55],[76.6,229,27,1.88,.62]]){
   if(prev151<at&&clock>=at&&clock-prev151<.41){
    spatial34.emit(at%2-1,.3,-1,hz,end,len,volume,hz>500)
    if(at===41.54||at===76.6)ears63.impact(.78)
   }
  }
  for(const at of [27.1,28.18,29.83,31.44,51.38,52.01,53.77,65.65,72.34,75.84]){
   if(prev151<at&&clock>=at&&clock-prev151<.34){
    spatial34.emit(sin(at)*1.5,.26,-1,at<40?139:2270,at>60?81:at<40?776:612,.43,.24,true,-1.4*sin(at))
    spatial34.emit(0,-.37,-1,at>60?353:86,32,.59,.27)
   }
  }
  for(const [at] of fronts154){
   if(prev151<at+.11&&clock>=at+.11&&clock-prev151<.33){
    spatial34.emit(-.4,.14,-1,295,54,.47,.34,true,1.5)
    spatial34.emit(.1,-.37,-1,83,23,.52,.31)
   }
  }
  for(const at of [51.79,52.9,53.95,55.06,56.04]){
   if(prev151<at&&clock>=at&&clock-prev151<.38){
    spatial34.emit(sin(at*4)*1.6,.19,-1,126,37,.73,.39)
    spatial34.emit(-sin(at*4),.38,-1,1360,135,.52,.24,true)
   }
  }
  for(const beat of beats152){
   if(beat<60)continue
   for(const [delay,pan,hz,to,len,volume,noise] of [[0,0,125,32,.67,.56,false],[.024,.4,2800,114,.44,.42,true],[.22,0,89,27,1.41,.59,false],[.246,-1.9,1080,65,1.13,.51,true],[.49,1.42,510,49,1.32,.41,true],[.87,-1.3,640,92,.68,.29,true],[1.18,1.8,490,53,.81,.27,true]]){
    if(prev151<beat+delay&&clock>=beat+delay&&clock-prev151<.38)spatial34.emit(pan,.24,-1,hz,to,len,volume,noise,-pan)
   }
  }
  if(prev151<57.47&&clock>=57.47&&clock-prev151<.38){
   spatial34.emit(0,-.16,-1,104,26,.87,.42)
   spatial34.emit(-1.1,.17,-1,2600,470,.48,.19,true,2.1)
  }
  prev151=clock
  last=t
 }
})()
