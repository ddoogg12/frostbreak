import {director85} from './director85.js'
import {ride85} from './ride85.js'
import {body80} from './body80.js'
import {flight79,dash79,travel79} from './flight79.js'
import {accents78} from './impact78.js'
import {tempo75} from './tempo75.js'
import {acting73} from './form73.js'
import {visuals72} from './visuals72.js'
import {rider67,approach67} from './rider67.js'
import {combo66} from './combo66.js'
import {camera74,shots74,shotAt74} from './director74.js'
import * as T from 'three'
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'
import data from './motion53.json' with {type:'json'}
import {action79} from './action79.js'
import {battle65,zone77,skills65,clamp} from './combat65.js'
import {effects65} from './effects65.js'
const V=T.Vector3, S=T.MathUtils.smoothstep, mix=T.MathUtils.lerp

function fighter(root,i){
 const actor=clone(root),bones={},mouth73=[]
 actor.visible=true;actor.scale.setScalar(1)
 actor.traverse(o=>{
  if(o.name.startsWith('Cel_speech')&&o.morphTargetInfluences)mouth73.push(o)
  if(o.isBone)bones[o.name]=o
  if(o.name.startsWith('FX_')||o.name.startsWith('FrostSkin'))o.visible=false
 })
 const guard=i?data.Akainu:data.Kuzan,perform=action79(actor,bones,i)
 // Guard translations are fixed. Avoid decoding and resampling the full V53 fight per frame.
 const frame=164*20*14,skip=frame%3
 const ascii=atob(guard.stream.slice((frame-skip)/3*4,((frame-skip)/3+94)*4))
 const raw=new Int16Array(Uint8Array.from(ascii.slice(skip,skip+280),c=>c.charCodeAt(0)).buffer)
 const rest=guard.names.map((name,j)=>{
  const bone=bones[name],o=(j+1)*7
  bone.position.fromArray(raw,o).multiplyScalar(1/8000)
  return {bone,q:new T.Quaternion().fromArray(raw,o+3).normalize()}
 })
 bones.Root.quaternion.copy(rest[0].q)
 function stand(){for(const {bone,q} of rest)bone.quaternion.copy(q)}
 const hand=i?bones.WristR:bones.HandL,head=i?bones.Skull:bones.Head,hips=i?bones.Pelvis:bones.Hips
 const arm=i?{UpperArmR:bones.ArmR,ForearmR:bones.ElbowR,HandR:hand}:bones
 return {faceMesh:actor.getObjectByName(i?'Face':'sculpted'),mouth73,combo:combo66(bones,i),saved:[new T.Quaternion(),new T.Quaternion(),new T.Quaternion()],actor,bones,head,hips,hand,arm,perform,stand,face:new V(),wrist:new V(),strikeSource:new V(),pos:new V(),aim:new V(),toe:new V(),plant:new V(),sign:i?1:-1}
}
export function arena65(source,cam,water,port){
 const scene=new T.Scene(),rig=source.userData.rigs65
 scene.fog=source.fog
 for(const o of source.children)if(o.isLight)scene.add(o.clone())
 const harbour=port.clone()
 harbour.children.at(-1).visible=false
 harbour.children[0].position.x=16;harbour.children[1].position.x=-16
 const sea=water.clone()
 // Keep full resolution near the flight corridor while reducing the distant grid.
 const surface=new T.PlaneGeometry(400,420,120,132)
 const grid=surface.attributes.position
 for(let i=0;i<grid.count;i++){
  const x=grid.getX(i)/200,y=grid.getY(i)/210
  grid.setXY(i,200*x*(.36+.64*x*x),-96+210*y*(.49+.51*y*y)+96*y*y)
 }
 sea.children[1].geometry=surface
 const wall=new T.PlaneGeometry(1,1,168,56)
 for(const o of sea.children.slice(2))o.geometry=wall
 scene.add(sea,harbour)
 const pan79=[0,0]
 const actors=[fighter(rig.model,0),fighter(rig.red,1)]
 for(const a of actors){scene.add(a.actor);a.body80=body80(a,a.sign>0?1:0)}
 const fx=effects65(scene,rig)
 const rider=rider67(),near={},shock={},from=new V(),to=new V(),blast=new V()
 const render72=visuals72(scene,sea,rider)
 const attitude=new T.Quaternion(),base=new T.Quaternion(),angle67=new T.Euler()
 const axis=new V(),offset=new V(),goal=new V(),pole=new V(),center=new V(),eye=new V(),focus=new V()
 const look=new V(),oldEye=new V(),direct=camera74()
 let shots=[],tempo,accents,flight
 let sim,last=-10,orbit=0,zoom=0,back=0
 let route85,boarding=false
 function start(seed,ride=false){
  boarding=ride
  if(ride)route85??=ride85(scene,harbour,cam,rider)
  if(route85)route85.group.visible=ride
  harbour.children[2].visible=!ride
  for(const a of actors)a.actor.visible=true
  for(const a of actors)a.body80.reset()
  rider.reset();sim=ride?director85(seed):battle65(seed);const events=ride?sim.events:sim.advance(80).log;flight=flight79(events);shots=ride?[]:shots74(events);tempo=tempo75(shots);accents=accents78(events,shots);sim.advance(0);last=-10;orbit=(seed%997)*.00628
 }
 function draw(elapsed,soft){
  const clock=tempo(elapsed),accent=accents(clock.time)
  const t=accent.time,rate=clock.rate*accent.rate,boost=clock.boost
  const state=sim.advance(t),{agents,gap,previous}=state
  state.hush=accent.hush;state.rate=rate;state.boost=soft?0:boost
  if(boarding&&t>=21&&t<=30){
   for(const a of actors){a.actor.visible=false;a.wind=a.strike=a.press=a.hold=0}
   fx(state,actors,soft)
   route85.draw(state,actors,soft,render72)
   return state
  }
  const height=2.62
  for(let i=0;i<2;i++){
   const a=actors[i],s=agents[i],m=s.move,d=s.defense,sign=a.sign
   const name=m?.name,beat=m?S(t,m.start,m.launch):0,travel=m?S(t,m.launch,m.at):0
   const relax=m?S(t,m.at,m.end):0,wind=beat*(1-travel),strike=travel*(1-relax)
   const hold=d?S(t,d.start,d.at-.035)-S(t,d.at,d.end):0
   const age=s.hit?t-s.hit.t:10
   const hit=age<.8?s.hit.force*(S(age,0,.205)-S(age,.25,.79)):0
   const lean=d?.type==='evade'?S(t,Math.max(d.start,d.at-.196),d.at-.012)*(1-S(t,d.at+.028,d.end)):0
   const melee=m&&skills65[name][4]<3.6
   const carry=s.hit?.interrupted,linger=carry&&age<.22?1-S(age,0,.22):0
   const carried=linger&&skills65[carry.name][4]<3.6?linger*travel79(s.hit.t,carry)*Math.max(0,gap-(carry.name==='eruption'?2.23:1.44)):0
   const rush=carried+(melee?Math.max(0,gap-(name==="eruption"?2.23:1.44))*travel79(t,m)*(agents[1-i].move?.at===m.at?(boarding?.36:.5):1):0)
   const path=flight(t,i)
   const opponent=agents[1-i].move
   const reading=opponent?S(t,opponent.start,opponent.launch)*(1-S(t,opponent.at,opponent.end)):0
   const free=m?1-S(t,m.start,m.launch)+S(t,m.at,m.end):1-linger
   const balance=free*(1-Math.min(1,hit))*(1-lean)
   const pressure=path.press
   a.landing=pressure
   a.support=.56*balance*(.77+.23*reading)
   a.brace=m?S(t,m.start,m.launch-.045)*(1-S(t,m.launch,m.launch+.08)):0
   const recoil=m?.resolved&&previous?.who===i&&previous.name===name&&previous.force?
     previous.force*(S(t,m.at,m.at+.067)-S(t,m.at+.09,m.at+.29)):0
   a.pos.set(path.x-sign*(gap*.5+.08*hit-rush+.15*recoil),height+path.y-.063*pressure+(s.hit?.zone==="jaw"?.32:.10)*hit-.38*lean,58)
   if(name==='upper')a.pos.y-=.19*beat*(1-travel)
   a.pos.z=58+path.z+sign*.19+lean*(d?.side||1)*(opponent?.name==='upper'?.63:1.72)
   if(!m)a.stand()
   a.drive=a.perform.play(m,t,a.pos,s.hit)
   // Blend a shallow version of the baked gather into the guard as a threat approaches.
   a.perform.balance(balance*(.24+.44*reading+.14*pressure))
   a.pos.y-=balance*(.025+.062*reading)
   a.combo(state,t)
   // Breath and evasive lean remain additive. Reaction waves are already baked.
   const bones=a.bones
   ;(i?bones.Torso:bones.Chest).rotateX(.033*Math.sin(3*t+s.phase)+.14*lean)
   if(lean){
    a.hips.rotateY(sign*.17*lean)
    a.head.rotateY(sign*.12*lean)
    ;(i?bones.ElbowL:bones.ForearmR).rotateZ(sign*.28*lean)
    if(name!=='kick')(i?bones.ThighL:bones.UpperLegR).rotateZ(-sign*.18*lean)
   }
   // A small amount of keyed follow-through supplements the physical response.
   if(s.hit&&age<.8){
    a.lightHit??={}
    a.lightHit.force=s.hit.force*.32;a.lightHit.zone=s.hit.zone;a.lightHit.t=s.hit.t;a.lightHit.type=s.hit.type
    a.perform.recoil(a.lightHit,t,a.pos)
   }
   if(recoil){
    const b=a.bones
    ;(i?b.Torso:b.Chest).rotateZ(sign*.103*recoil)
    ;(i?b.ShoulderR:b.ClavicleL).rotateY(-sign*.16*recoil)
   }
   const root=a.actor
   root.rotation.set(.024*Math.sin(t*3+s.phase),i?0:-Math.PI/2,sign*(.12*hit-.38*lean),'ZXY')
   root.position.copy(a.pos)
   a.hips.getWorldPosition(offset)
   root.position.add(a.pos).sub(offset);root.position.y+=.98
   a.head.rotateZ(sign*(-.12*wind))
   a.head.getWorldPosition(a.face)
   a.strike=strike;a.travel=travel;a.wind=wind;a.hold=hold;a.hit=hit
  }
  // Fit a flying melee approach to the actual animated target, never pull a missed strike onto a dodging opponent.
  for(let i=0;i<2;i++){
   const m=agents[i].move,b=actors[1-i],def=agents[1-i]
   const miss=def.defense?.type==='evade'
   if(!m||(m.name!=='upper'&&m.name!=='punch'&&m.name!=='cross')||def.move?.at===m.at||(miss&&m.name!=='upper'))continue
   const weight=dash79(t,m)*(1-S(t,m.at,m.at+.132))
   if(!weight)continue
   const a=actors[i],jaw=zone77(m.name)==='jaw'
   a.hand.getWorldPosition(offset)
   goal.copy(b.face)
   if(!jaw)goal.lerp(b.pos,.25)
   goal.y-=jaw?(m.name==='upper'?.313+.105*(1-S(t,m.at-.095,m.at)):.053):.02
   goal.x-=a.sign*(def.defense&&def.defense.type!=='brace'?.56:i?.40:m.name==="upper"?.222:.354)
   if(miss){
    // The fist continues just outside the jaw instead of following the dodge.
    goal.x=b.face.x-a.sign*.23
    goal.y=b.face.y-.295+.33*S(t,m.at-.09,m.at+.11)
    goal.z=b.face.z-.46*def.defense.side
   }
   goal.sub(offset).clampLength(0,miss?1.8:1.14).multiplyScalar(weight)
   a.actor.position.add(goal);a.face.add(goal);a.pos.add(goal)
  }
  for(const a of actors){a.hand.getWorldPosition(a.wrist);a.strikeSource.copy(a.wrist)}
  for(let i=0;i<2;i++){
   const a=actors[i],other=actors[1-i],s=agents[i],m=s.move,name=m?.name
   a.aim.copy(other.face);a.aim.y-=.25
   const w=clamp((a.wind*.46+a.strike)*(name==='kick'?.1:1)+a.hold*.7)
   const guarding=i&&agents[0].move?.name==='upper'&&s.defense?.type!=='evade'
   if((i&&a.drive<.999)||a.hold>.002){
    const upper=i?a.bones.ArmR:a.bones.UpperArmL
    upper.getWorldPosition(offset)
    axis.subVectors(a.aim,offset).normalize()
    goal.copy(offset).addScaledVector(axis,.76)
    goal.y+=a.wind*(name==='meteor'?1:name==='upper'?-.59:.12)
    if(s.defense)goal.lerp(a.face,.49)
    const joints=[upper,i?a.bones.ElbowR:a.bones.ForearmL,a.hand]
    for(let j=0;j<3;j++)a.saved[j].copy(joints[j].quaternion)
    if(i){
     // Hold the heavy forearm below the sight line, then drive directly at the opponent.
     focus.copy(offset);focus.x+=.34;focus.y-=.18+.07*a.wind;focus.z+=.17
     goal.lerp(focus,1-w)
     if(guarding){
      const at=agents[0].move.at,drop=S(t,at-.24,at-.035)*(1-S(t,at+.055,at+.27))
      goal.y-=drop*.42;goal.x-=drop*.13;goal.z+=drop*.165
     }
    }else goal.lerp(a.wrist,1-w)
    rig.arm(a.arm,i?'R':'L',goal,pole.set(0,-1,.34),axis)
    for(let j=0;j<3;j++)joints[j].quaternion.slerp(a.saved[j],i?1-(1-a.drive)*(.86+.14*w):1-S(a.hold,0,.56))
   }
   // Re-evaluate visible anchors after applying the joint solver.
   const displacement=a.body80.advance(t,s.hit,other.strikeSource,s.defense)
   a.hips.getWorldPosition(offset)
   a.pos.add(displacement)
   a.actor.position.add(a.pos).sub(offset);a.actor.position.y+=.98
   a.head.getWorldPosition(a.face)
   a.hand.getWorldPosition(a.wrist)
   if(name==='bird'){
    a.bones.Middle3L.getWorldPosition(offset)
    a.wrist.lerp(offset,a.drive)
   }
   a.bones[i?'BootL':'FootL'].getWorldPosition(a.toe)
   const age=s.hit?t-s.hit.t:10
   const catchStep=(s.hit?.force||0)*(S(age,.24,.317)-S(age,.344,.49))
   const step=m&&name!=='kick'?S(t,m.start+.82*(m.launch-m.start),m.launch)-S(t,m.launch,m.launch+.16):0
   a.press=Math.max(.65*step,catchStep,a.landing,.87*a.brace,a.support)
   if(a.press>0){
    const foot=Math.max(catchStep,a.landing,a.brace,a.support)>.65*step?(i?'BootL':'FootR'):(i?'BootR':'FootL')
    a.bones[foot].getWorldPosition(a.plant)
   }
  }
  for(let i=0;i<2;i++)acting73(actors[i],agents[i],actors[1-i],t,i?rig.details.hot:rig.details.cold,rig.forms[i],i)
  rig.illuminate(-1)
  const hot=fx(state,actors,soft)
  if(boarding){
   for(const a of actors)a.actor.visible=true
   route85.draw(state,actors,soft,render72)
   return state
  }
  // Dynamic two-shot with a lead towards the attacking side and a damped horizon.
  center.lerpVectors(actors[0].face,actors[1].face,.5);center.y-=.55
  const width=actors[0].face.distanceTo(actors[1].face)
  const angle=Math.min(cam.aspect*.42,soft?.18:.58)*Math.sin(t*.75+orbit)
  const weight=(actors[1].wind-actors[0].wind)*.33
  center.x-=weight
  const {side,pass}=soft?{side:1,pass:null}:shotAt74(shots,t)

  let fly=0,bank=0,slip=0,close=0
  let fov=soft?53:51+5*Math.sin(t*.9)
  const dist=Math.max(2.14,(width*.5+1.24)/cam.aspect)/Math.tan(fov*Math.PI/360)
  eye.set(Math.sin(angle)*dist,(soft?.36:1.05)*Math.cos(t*1.4+orbit),side*Math.cos(angle)*dist).add(center)
  const dodge80=agents[1].defense
  if(!pass&&!soft&&dodge80?.type==='evade'&&agents[0].move?.name==='upper'){
   const w=S(t,dodge80.at-.30,dodge80.at-.025)*(1-S(t,dodge80.at+.036,dodge80.end))
   focus.lerpVectors(actors[0].wrist,actors[1].face,.5)
   offset.copy(focus)
   offset.x-=.93;offset.y+=1.54;offset.z+=side*Math.max(1.94,1.65/cam.aspect)
   eye.lerp(offset,w);center.lerp(focus,w);close=w*.82;bank=-.12*w*dodge80.side
  }
  if(pass){
   const shot=direct(t,pass,actors,cam.aspect,eye,center,fov)
   fly=shot.fly;close=shot.close;bank=shot.bank+side*.105*boost;slip=shot.slip;fov=shot.fov+10*boost
  }
  // Keep the pushing leg in shot until the attacker clears the takeoff point.
  let framing=0
  if(!soft&&accent.close>0){
   const beat=accent.beat,who=beat.who,victim=actors[1-who],jaw=beat.name!=='cross'
   focus.copy(victim.face)
   if(!jaw)focus.lerp(victim.pos,.23)
   focus.x-=actors[who].sign*.14
   focus.y+=jaw?.008:0
   offset.copy(focus)
   const reach=(jaw?.92:1.28)*Math.max(1,1.04/cam.aspect)
   offset.z+=side*reach
   offset.x-=actors[who].sign*.44*reach
   offset.y+=.074
   const u=S(t,beat.t-.234,beat.t-.014)
   framing=accent.close*(.08+.92*u)
   eye.lerp(offset,framing);center.lerp(focus,framing)
   close=framing;fov=mix(fov,43,close)
  }
  const dt=t-last,reset=dt<0||dt>.35
  if(reset){oldEye.copy(eye);look.copy(center);zoom=fov}
  const follow=1-Math.exp(-Math.max(0,dt)*(10+fly*18+close*11+framing*35))
  oldEye.lerp(eye,follow);look.lerp(center,follow);zoom=mix(zoom,fov,follow)
  cam.position.copy(oldEye)
  cam.lookAt(look)
  if(!soft){
   cam.rotateZ(.52*bank+.055*Math.sin(t*.95+orbit))
  }
  cam.fov=zoom;cam.updateProjectionMatrix()
  // Fit both silhouettes in camera space, including during a lateral evade.
  cam.updateMatrixWorld(true)
  let required=0
  const half=Math.tan(zoom*Math.PI/360)
  if(fly+close<.94)for(const a of actors){
   for(const p of [a.face,a.pos,a.toe,a.wrist]){
    offset.copy(p).applyMatrix4(cam.matrixWorldInverse)
    required=Math.max(required,offset.z+(Math.abs(offset.x)+.39)/(.9*half*cam.aspect),
      offset.z+(Math.abs(offset.y)+.3)/(.88*half))
   }
  }
  back=reset?required:Math.max(required,back*Math.exp(-dt*3.7))
  cam.translateZ(back*(1-S(fly+close,0,.78)))
  cam.updateMatrixWorld(true)
  if(soft){rider.reset(t);render72(state,actors,cam,soft)}
  else{
   let hazard=null
   if(hot.radius>.045&&close<.12&&!pass?.clash){
    from.copy(hot.a).applyMatrix4(cam.matrixWorldInverse)
    to.copy(hot.b).applyMatrix4(cam.matrixWorldInverse)
    hazard=approach67(from,to,hot.radius,rider.out,near)
   }
   if(previous){
    blast.copy(actors[1-previous.who].face)
    if(previous.type==='clash')blast.lerp(actors[previous.who].face,.5)
    blast.applyMatrix4(cam.matrixWorldInverse)
    shock.origin=blast;shock.hot=previous.who===1
    shock.mixed=previous.type==='clash'||previous.type==='shield'
    shock.t=previous.t+(previous.type==='clash'?.225:0);shock.distance=blast.length()
    shock.side=blast.x>0?-1:1
    shock.force=previous.force*(previous.type==='clash'?1.36:1)
   }
   const body=rider.advance(t,previous?shock:null,hazard,fly,bank)
   render72(state,actors,cam,soft)
   base.copy(cam.quaternion)
   const mixBody=1-.92*close
   cam.translateX(body.x*mixBody);cam.translateY(body.y*mixBody);cam.translateZ(body.z*mixBody)
   cam.position.y=Math.max(-.56,cam.position.y)
   if(fly>.1){
    for(const a of actors){
     offset.copy(cam.position).sub(a.face);offset.y=0
     const len=offset.length()
     if(len>0&&len<.64)cam.position.addScaledVector(offset,(.64-len)*fly/len)
    }
   }
   // Keep the fight within sight as the rider climbs past the original flight plane.
   cam.lookAt(look)
   base.slerp(cam.quaternion,clamp(.42+.22*Math.abs(body.y)+.14*fly,.42,.93))
   attitude.setFromEuler(angle67.set(body.pitch*.39*mixBody,body.yaw*.53*mixBody,body.roll*.84*mixBody,'YXZ'))
   cam.quaternion.copy(base).multiply(attitude)
   cam.fov+=mixBody*Math.min(8,body.speed*.69);cam.updateProjectionMatrix()
   cam.updateMatrixWorld(true)
  }
  state.contact=rider.debris.state
  for(let j=0;j<2;j++)pan79[j]=clamp(offset.copy(actors[j].face).project(cam).x,-.82,.82)
  state.pan=pan79
  state.wind=clamp(fly*(.42+.58*Math.abs(slip))*Math.min(1,rate)+rider.out.speed*.042+.69*state.boost)
  state.sweep=pass?clamp(side*(pass.who?1:-1)*(t-mix(pass.launch,pass.at,.55))*4,-1,1):0
  last=t
  return state
 }
 return {scene,start,draw,actors}
}
