 // Hold the soles in the fighter frame during the transfer. The original
 // knee chooses the pole, and both link lengths come from the animated rig.
 const ankle158=V(),axis158=V(),pole158=V(),elbow158=V(),rot158=new T.Quaternion(),upper158=new T.Quaternion()
 function plant158(c,u,E,G){
  const blend=G(74.43,74.98,77.27,78.12)
  if(!blend)return
  const stride=E(75.3,75.97),lift=4*stride*(1-stride)
  const sink=G(74.86,75.91,76.27,76.56),drive=G(76.19,76.56,76.64,77.26)
  c.pelvis.position.y-=.26*sink+.11*drive
  c.pelvis.position.x+=.16*sink-.085*drive
  c.pelvis.position.z+=.16*drive
  c.pelvis.rotation.y+=.09*sink-.065*drive
  c.spine.rotation.y+=.128*sink-.058*drive
  c.spine.rotation.x-=.074*sink
  for(const side of [-1,1]){
   const thigh=c['thigh'+side],knee=c['knee'+side],foot=c['boot'+side]
   const l1=knee.position.length(),l2=foot.position.length()
   const inv=rot158.copy(c.pelvis.quaternion).invert()
   ankle158.set(2.13*side,.57+(side>0?.32*lift:0),side<0?-.05:.35+.771*stride)
   ankle158.sub(c.pelvis.position).applyQuaternion(inv).sub(thigh.position)
   const d=clamp(ankle158.length(),Math.abs(l1-l2)+.001,l1+l2-.001)
   axis158.copy(ankle158).normalize()
   pole158.copy(knee.position).applyQuaternion(thigh.quaternion)
   pole158.addScaledVector(axis158,-pole158.dot(axis158))
   if(pole158.lengthSq()<1e-6)pole158.set(.3*side,0,1).addScaledVector(axis158,-axis158.z-.3*side*axis158.x)
   const along=(l1*l1-l2*l2+d*d)/(2*d)
   elbow158.copy(axis158).multiplyScalar(along).addScaledVector(pole158.normalize(),Math.sqrt(Math.max(0,l1*l1-along*along)))
   axis158.multiplyScalar(d).sub(elbow158).normalize()
   upper158.setFromUnitVectors(pole158.copy(knee.position).normalize(),elbow158.normalize())
   thigh.quaternion.slerp(upper158,blend)
   axis158.applyQuaternion(upper158.copy(thigh.quaternion).invert())
   knee.quaternion.slerp(rot158.setFromUnitVectors(pole158.copy(foot.position).normalize(),axis158),blend)
   upper158.copy(c.pelvis.quaternion).multiply(thigh.quaternion).multiply(knee.quaternion).invert()
   rot158.setFromEuler(angle.set(0,side*.25,0))
   foot.quaternion.slerp(upper158.multiply(rot158),blend)
  }
 }
 function cast143(t,H,B,u){
  const c=players,bb=c.teach
  if(!bb)return 0
  const intro=1-H(9.3,14),returning=H(46,47.8)*(1-H(57,59.6)),duel=H(39.13,40.7)*(1-H(45.3,47.3)),drive=H(43.92,44.87),back=H(44.9,46.9)
  const smash=H(49.91,50.55),flare=H(48.5,50.46)*(1-H(50.65,52.67)),strike=H(5,6.37),laugh=1-H(4.73,5.2)+H(53.8,54.6)
  let jaw=0
  if(dialogue)for(let i=0;i<700;i+=7)jaw+=Math.abs(dialogue[Math.floor(u*16000)+i]||0)
  jaw=Math.min(1,jaw/468000)
  const E=(a,b)=>hill((u-a)/(b-a)),beat=(s,w)=>Math.exp(-(((u-s)/w)**2)),G=(a,b,c,d)=>E(a,b)*(1-E(c,d))
  
  mantle.visible=t>0&&t<9.8;mantle.scale.setScalar(.78+.31*H(2.4,5.6));court.visible=true
  court.position.y=floorY
  const floor=court.position.y;dustStorm(u,0)
  bb.visible=true
  bb.scale.setScalar(9)
  // Keep the audio/impact clock running while the counter winds up.
  const draw158=G(74.88,76.13,76.16,76.53)
  const pose158=u-.69*draw158
  play144(u<12||u>=39?pose158:12+2*hill((u-12)/2))
  response159.pose(c,u)
  plant158(c,u,E,G)
  if(u>=12&&u<39)release156(u)
  const faceOff=E(38.9,39.4)*(1-E(78,80)),cross=G(57.2,58.9,59.92,61.8)
  const collision=G(55.65,56.84,57.15,58.07)+G(75.76,76.53,76.98,78.49)
  const stagger=beat(72.55,.21)+.72*beat(56.95,.18)+.7*beat(76.64,.18)
  const stand153=G(39.09,40.58,57.41,59.9)
  bb.position.set(18,floor-.09,206+faceOff*49+51*stand153)
  bb.rotation.y=1.57+faceOff*.961
  const floorAim=stone.uniforms
  floorAim.caster.value.set(bb.position.x-12,bb.rotation.y,bb.position.z-206)
  floorAim.shock.value=beat(56.89,.39)+beat(76.58,.51)
  floorAim.wake.value=H(5.89,8.92)*(1-H(10,12.6))
  function hand(id){
   const obj=c[id];obj.updateWorldMatrix(true,false)
   if(id.startsWith('palm'))contact143.set(0,-.92,0)
   else contact143.copy(rest145)
   contact143.applyMatrix4(obj.matrixWorld);root.worldToLocal(contact143)
  }
  if(u>50&&u<57.4){
   const reach=G(51.04,51.46,56.1,56.71)
   c.shoulder1.quaternion.slerp(ikA.setFromEuler(angle.set(-1.34,-.16,.12,'YXZ')),reach*.89)
   c.elbow1.quaternion.slerp(ikA.setFromEuler(angle.set(-.23,.02,.09)),reach*.87)
   for(let j=0;j<4;j++)c['digit1_'+j].rotateX(.78*reach)
  }
  hand('palm-1')
  flood144.visible=t>5.72&&t<40;flood144.position.set(49,floor+.17,242);flood144.scale.setScalar(1+H(5.7,17.7)*654)
  const pull=G(60.3,61.56,62.9,64.02)+G(65.36,66.47,67.53,68.07)
  const dark=.42*H(5,6.28)*(1-H(6.69,8.3))+pull
  orb143.visible=dark143.visible=false;haze143.visible=dark>0;haze143.position.copy(contact143);haze143.position.x+=5;haze143.position.z-=pull*6;haze143.position.y-=4*pull;haze143.scale.setScalar(.001+dark*(.35+.82*H(6.21,8.6)-.845*pull))
  left151.copy(contact143);hand('palm1');toFist.copy(contact143)
  const second=u>=58.86,opponent=second?'newgate':'buddha'
  c.buddha.visible=c.newgate.visible=false
  const obj=c[opponent],arm=c[opponent+'-1'],rest=c[opponent+'1'],fore=c[opponent+'fore-1'],other=c[opponent+'fore1'],chest=c[opponent+'chest']
  obj.visible=u>39.1&&u<79.54
  const windup=second?G(74.1,76.48,76.8,78.1):G(53.5,56.79,57,58.5)
  const recoil=second?E(76.64,79.39):E(56.98,58.68)
  const challenge=G(61,63.08,72.81,74.55)
  const raise=G(68.34,71.54,71.87,72.54),slice=G(71.8,72.58,73.2,74.28),clash=beat(72.58,.22)
  const brace=G(64.59,65.6,67.95,68.74)
  const lock=second?G(76.155,76.548,76.75,77.19):G(55.42,56.81,56.93,57.41)
  obj.scale.setScalar(9.6)
  obj.position.set(16,floor-(second?0:.08),158-(second?18*E(77.16,78.54):24)*recoil-(second?0:52))
  const landing151=beat(41.58,.24),fall151=1-Math.pow(clamp((u-39.04)/2.5),2)
  const entry151=E(58.86,62.94),stride151=entry151*Math.PI*5
  const walk151=G(58.86,59.68,62.28,62.94)
  const impactAge=u-(second?76.56:56.84)
  const plant=G(second?75.31:55.72,second?76.08:56.48,second?76.5:56.77,second?76.86:57.11)
  const impulse=impactAge<0?0:Math.sin(Math.min(1,impactAge/(second?.105:.084))*Math.PI*.5)*Math.exp(-impactAge*3.12)
  const shoulderLag=impactAge<0?0:sin(impactAge*(second?10:14))*Math.exp(-impactAge*3.6)
  const exit151=second?E(77.63,79.52):E(57.44,58.84)
  if(second){
   obj.position.z-=72*(1-entry151)
   obj.position.x-=8*(1-entry151)
   march151(obj,entry151,walk151)
  }else{
   obj.position.y+=fall151*190
   obj.position.z-=fall151*42
  }
  obj.position.z-=exit151*96+(second?0:12)*impulse;obj.position.x-=(second?0:7)*impulse
  obj.position.y+=exit151*(second?4:17)
  obj.rotation.set(-exit151*.48,.485-.36*(second?1-entry151:fall151),0)
  chest.rotation.set(.012+.123*collision-.158*recoil+.079*challenge+.116*slice-.135*raise+.038*brace+.015*sin(u*2.7),.058*sin(u*1.77)+.151*windup-.41*raise+.48*slice,-.055*collision+.078*recoil+.093*slice)
  c[opponent+'face'].rotation.set(-.045+.137*windup+.096*G(51.12,52,55.45,56.4)-.105*slice,.092*sin(u*2)-.06-.089*windup+.36*raise-.45*slice,.029*sin(u*3))
  c[opponent+'jaw'].position.y=.421-(second?.118*beat(72.25,.61):.137*jaw*G(51.6,51.87,54.29,54.56))
  const ready=G(51.6,54.47,56.07,56.92),lift=G(60.8,63,67.09,68.6)
  arm.rotation.set(-.4-.27*windup-.35*lift-.16*ready,-.16-.09*sin(u*1.5),-.41+.19*windup-.21*ready)
  rest.rotation.set(-.24+.12*collision-.24*challenge-.14*ready,.04,.43+.1*recoil+.085*sin(u*2.2))
  fore.rotation.set(-.59-1.19*ready-.57*lift,-.36*ready,-.77*ready)
  other.rotation.set(-.66-.34*windup-.19*challenge,.21,-.25*windup)
  if(second){
   const drag151=G(60.9,61.92,62.45,63.84)+G(64.65,66.42,67.12,68.68)
   chest.rotation.x+=.19*drag151
   chest.rotation.z+=.11*drag151
   arm.rotation.x-=.49*drag151
  }
  chest.position.y=3.64-.61*landing151+.15*walk151*(1-cos(2*stride151))
  chest.rotation.x+=.38*landing151+.081*walk151*sin(2*stride151)
  chest.rotation.z+=.043*walk151*sin(stride151)
  chest.rotation.y+=.129*walk151*cos(stride151)
  arm.rotation.z-=.82*fall151+.83*landing151
  rest.rotation.z+=.82*fall151+.83*landing151
  arm.rotation.x+=.51*walk151*sin(stride151)-.48*landing151

  const load158=second?G(74.51,75.98,76.26,76.53):0
  const drive158=second?G(76.16,76.54,76.66,77.18):0
  chest.position.z=-.27*load158+.31*drive158-(second?.71:0)*impulse
  chest.position.x=.27*load158-.21*drive158+(second?.18:0)*impulse
  chest.position.y-=.37*plant+.49*impulse+.21*load158
  chest.rotation.y+=.37*load158-.16*drive158
  chest.rotation.x-=.086*load158
  arm.rotation.x+=.7*load158
  arm.rotation.z-=.38*load158
  fore.rotation.x-=.77*load158
  if(second)c.newgateface.rotation.y-=.26*load158-.08*drive158
  chest.rotation.x+=.13*plant-(second?.39:.56)*impulse-.13*shoulderLag
  chest.rotation.y+=(second?-.11:.13)*plant+.28*impulse
  chest.rotation.z+=(second?.18:-.2)*impulse
  c[opponent+'face'].rotation.x+=.09*plant+.18*shoulderLag
  rest.rotation.x+=.72*impulse-.22*plant
  rest.rotation.z+=.38*shoulderLag
  arm.rotation.x+=.55*impulse
  fore.rotation.x-=.64*impulse
  // Load the trunk, drive the shoulder, then let the forearm and head recover.
  const load156=beat(51.04,.31)+beat(65.09,.28)+beat(72.02,.24)+beat(76.05,.34)
  const drive156=beat(51.64,.18)+beat(65.54,.2)+beat(72.57,.17)+beat(76.53,.115)
  const resist156=beat(52.92,.24)-beat(53.95,.21)+beat(55.12,.31)
  chest.rotation.y+=.26*load156-.32*drive156+.16*resist156
  chest.rotation.x+=.14*drive156-.11*load156-.095*resist156
  arm.rotation.z+=.31*load156-.21*drive156
  rest.rotation.x+=.35*drive156-.29*resist156
  fore.rotation.x-=.41*load156
  c[opponent+'face'].rotation.x-=.09*drive156
  response159.opponent(chest,c[opponent+"face"])
  obj.updateMatrix();chest.updateMatrix()
  chestInv.multiplyMatrices(obj.matrix,chest.matrix).invert()
  const pole=c.bisento
  const grasp=G(68,68.64,73.52,74.24)
  const front=G(68.65,70.84,72.25,73.62)
  grip145.set(.11,2.33+raise*2.52-.65*slice,2.38+front*.39+.79*slice)
  direction145.set(-1+.28*raise,.22+.59*raise-.77*slice,.41+.11*raise+.32*slice).normalize()
  direction145.transformDirection(chest.matrix).transformDirection(obj.matrix)
  grip145.applyMatrix4(chest.matrix).applyMatrix4(obj.matrix)
  handA.copy(grip145).addScaledVector(direction145,20.64)
  handB.copy(grip145).addScaledVector(direction145,-20.64)
  if(pole){
   pole.visible=u>58.86&&u<79.4
   pole.scale.setScalar(9.6)
   const free=tmpGrip.set(4.57,2.81,.84).applyMatrix4(chest.matrix).applyMatrix4(obj.matrix)
   pole.position.copy(free).lerp(grip145,grasp)
   const dirPole=jointAim.set(.33,.89,-.16).lerp(direction145,grasp).normalize()
   pole.quaternion.setFromUnitVectors(up145,dirPole)
   if(grasp<1)handB.copy(pole.position).addScaledVector(dirPole,-14+grasp*(-6.64))
   armSolve145(rest,other,handB,1,1,true)
   armSolve145(arm,fore,handA,-1,grasp,true)
  }
  if(brace>0){
   hand('palm-1')
   fist145.copy(contact143);fist145.z-=8
   armSolve145(arm,fore,fist145,-1,brace,false)
  }
  if(!second&&u>50.5){armSolve145(arm,fore,fist145.set(19,57-4*resist156,151-8*resist156),-1,G(51.12,51.64,56.95,57.65),false)}
  if(second&&lock>0){
   // Drive toward the meeting point before matching the opponent at contact.
   const meet158=E(76.37,76.545)
   fist145.set(23,57,186).lerp(toFist,meet158)
   fist145.z-=(8.2-1.9*E(76.502,76.58))*meet158
   armSolve145(arm,fore,fist145,-1,lock,false)
  }
  floorAim.enemy.value.set(obj.position.x-12,obj.rotation.y,obj.visible?obj.position.z-206:500)
  hand(opponent+'fore-1');wrist.copy(contact143)
  hit143.position.copy(wrist).lerp(toFist,.5)
  hit143.visible=u>55.8&&u<58.68||u>76.12&&u<78.48
  const dt145=u-(second?76.51:56.81)
  hit143.children.forEach((o,i)=>{o.scale.setScalar(1+collision*8+Math.max(0,dt145-.07)*(47+i*20));o.material.opacity=collision*(1-recoil)})
  contact143.copy(toFist).lerp(wrist,.5*lock)
  const power=G(53.57,55.74,56.94,57.68)+G(62.46,64.34,66.03,67.44)+G(74.53,75.94,76.7,77.27)
  shield145.position.copy(wrist);shield145.position.z+=second?0:5
  shield145.material.uniforms.tint.value.set(second?.46:1,second?.92:.74,second?1:.18)
  shield145.visible=power>0
  shield145.scale.setScalar(.01+power*(14+.96*sin(31*u)+12*collision))
  shield145.material.uniforms.power.value=.81*power
  shockDust145.visible=dt145>-.2&&dt145<2.5
  if(shockDust145.visible){
   for(let j=0;j<dust145.length;j++){
    const [a,v,h,size,l]=dust145[j],age=dt145-l+.055,d=10+v*age
    const y=age*h-37*age*age
    put(shockDust145,j,22+d*cos(a),floor+y,206+d*sin(a),a+7*age,age*5,age*4,y>0?size:.0001)
   }
   shockDust145.instanceMatrix.needsUpdate=true
  }
  fire143.position.copy(contact143);fire143.visible=flare>0;fire143.rotation.x=.034*sin(66*t)+.09*H(50.6,50.9);fire143.scale.setScalar(.01+flare*(.235+1.39*smash))
  ink143.uniforms.dusk.value=dark;ink143.uniforms.heat.value=flare
  faults.position.copy(t<46?hit143.position:contact143)
  act151(u,G,E,beat,hand,hit143.position,wrist,left151,toFist)
  ink143.uniforms.heat.value=G(53.61,55.88,56.95,58.21)
  ink143.uniforms.dusk.value=Math.max(dark,G(71.63,72.54,77.04,78.48)*.7)
  contestPose153(u,E,G,beat,wrist,toFist)
  power155(u,E,G,beat,wrist,toFist)
  contact160(u,E,G,toFist,wrist)
  shard155.instanceMatrix.needsUpdate=current155.instanceMatrix.needsUpdate=true
  const focus=H(.2,2.28)*(1-H(7.6,12.9)),wide=H(39.46,41.23)*(1-H(45.16,47.73)),close=H(45.75,48.2)*(1-H(56.35,59.72))
  localCam.lerp(p.set(60+3*G(2.13,2.61,3.05,3.57)+49*H(2.69,4.68)+strike*37,76+2*G(2.13,2.61,3.05,3.57)-strike*39,206+1.5*sin(.71*t)+45*strike-46*G(3.13,5.14,5.25,6.65)),focus)
  target.lerp(p.set(22,75+2*G(2.13,2.61,3.05,3.57)-14*H(2.69,4.68)-strike*37,206+strike*17),focus)


  const fight=E(39.33,40.79)*(1-E(83.46,85.98))
  if(fight>0){
   const [,xx,yy,zz,tx,ty,tz]=aim145(u)
   localCam.lerp(p.set(xx+stagger*8,yy+stagger*2,zz-stagger*3),fight)
   target.lerp(p.set(tx,ty,tz).lerp(hit143.position,collision*.46),fight)
  }

  const dive151=G(39.1,40.04,41.69,43.12)
  localCam.lerp(p.set(155-32*E(39.9,41.11)+52*landing151,38+42*E(39.1,40.68)-52*E(40.8,41.64),220-39*E(39.4,41.74)),dive151)
  target.lerp(p.set(16,55+fall151*176-24*landing151,158-39*fall151),dive151)
  const arrival151=G(58.84,59.84,62.12,63.24)
  localCam.lerp(p.set(105+34*entry151,20+42*entry151,192+27*entry151),arrival151)
  target.lerp(p.set(17,37+27*entry151,109+54*entry151),arrival151)
  const drawBack151=G(54.03,54.88,55.55,56.62)
  localCam.lerp(p.set(99-19*E(54.13,55.73),63,205),drawBack151)
  target.lerp(p.set(20,68,248),drawBack151)
  const counter151=G(73.62,74.25,75.27,76.19)
  localCam.lerp(p.set(108-15*E(73.87,75.5),49,201),counter151)
  target.lerp(p.set(20,60,238),counter151)
  const spread153=G(39.02,40.18,57.67,59.83)
  const high153=G(39.12,39.96,41.52,42.65)
  const close153=G(42.8,43.8,48.94,50.85)
  localCam.lerp(p.set(246-168*close153+57*E(56.87,57.48),62+16*sin((u-43)*1.14)+18*close153,205+68*close153+29*sin(u*1.22)),spread153)
  target.lerp(p.set(18,52+21*close153,206+96*close153+11*sin(u*1.35)),spread153)
  localCam.lerp(p.set(179,42+28*fall151,187),high153)
  target.lerp(p.set(16,41+fall151*179,111-36*fall151),high153)
  const clashCam=G(50.12,51.62,56.96,57.59)
  const leanCam=beat(53.73,.65)+.63*beat(55.29,.45)
  localCam.lerp(p.set(274-110*leanCam-81*E(55.72,56.78),55+26*sin((u-51)*1.52),200+56*sin((u-51.22)*1.1)),clashCam)
  target.lerp(p.set(13,53,206+20*sin((u-51.22)*2.37)),clashCam)
  const low=G(6.42,7.27,8.07,9.28)
  localCam.lerp(p.set(115,11.5,247-6*H(7,8.6)),low)
  target.lerp(p.set(38,31,233),low)
  return Math.max(focus*(1-.55*low),fight)
 }

 // Fixed plaza. Feet, rubble and the leading edge of the ink share one local datum.
