import {Vector3,Quaternion,MathUtils} from 'three'
import clips from './reply63.json' with {type:'json'}
const S=MathUtils.smoothstep
// Shared policy. No scene clock: punish a spent attack only inside reachable range.
export function choose63(threat,range,commit,opening,reach,ready){
 if(!ready)return threat>.35?'guard':'recover'
 if(threat>.48&&commit<.55)return 'evade'
 if(opening&&range<=reach&&commit<.32)return 'counter'
 if(threat>.24||range<1.65)return 'guard'
 return 'track'
}
export function layer(root,clip){
 const joints=clip.names.map(n=>root.getObjectByName(n))
 const pose=joints.map(()=>new Quaternion()),base=new Vector3()
 const q=new Quaternion(),r=new Quaternion(),delta=new Vector3(),next=new Vector3()
 const data=new Int16Array(Uint8Array.from(atob(clip.stream),c=>c.charCodeAt(0)).buffer)
 let active=false
 return {
  reset(){
   if(!active)return
   root.position.copy(base)
   for(let j=0;j<joints.length;j++)joints[j].quaternion.copy(pose[j])
   active=false
  },
  apply(u,w){
   active=true;base.copy(root.position)
   const end=data.length/75-1,f=MathUtils.clamp(u*60,0,end),k=Math.min(end-1,Math.floor(f)),i=k*75
   delta.fromArray(data,i).lerp(next.fromArray(data,i+75),f-k)
   root.position.addScaledVector(delta,w/10000)
   for(let j=0;j<joints.length;j++){
    const joint=joints[j],o=i+3+4*j
    pose[j].copy(joint.quaternion)
    q.fromArray(data,o).normalize().slerp(r.fromArray(data,o+75).normalize(),f-k)
    joint.quaternion.multiply(q.slerp(r.identity(),1-w)).normalize()
   }
  }
 }
}
export function duel63(ice,red,b,arm){
 const kou=layer(ice,clips.Kuzan),aka=layer(red,clips.Akainu)
 const ribs=red.getObjectByName('Torso'),wrist=red.getObjectByName('WristR')
 const aim=new Vector3(),fist=new Vector3(),shoulder=new Vector3(),dir=new Vector3(),pole=new Vector3()
 const v=new Vector3(),lastPos=new Vector3(),goal=new Vector3(),shift=new Vector3()
 const state={ice:'track',fire:'track',strike:0,contact:-1,point:new Vector3(),axis:new Vector3(-1,0,0)}
 let last=-1,start=-1,hit=-1,evaded=false,closing=false,min=Infinity,block=0,priorSpeed=0
 function reset(){
  kou.reset();aka.reset();state.strike=0;state.contact=-1;state.ice=state.fire='track'
 }
 function apply(t,reply,seek){
  const dt=t-last;last=t
  const changed=seek||dt<0||dt>.25
  if(changed||!reply.drive&&start<0){
   start=hit=-1;closing=evaded=false;min=Infinity;block=0;priorSpeed=0
   if(changed&&reply.time>=66.41&&reply.time<66.87&&reply.power>0){
    start=t-(reply.time-66.41);evaded=true
   }
  }
  if(start>=0&&t-start>.466){start=-1;evaded=closing=false;min=Infinity}
  if(!reply.drive&&start<0)return
  ribs.getWorldPosition(aim)
  b.Head.getWorldPosition(shoulder)
  const range=aim.distanceTo(shoulder)
  wrist.getWorldPosition(fist)
  v.subVectors(fist,shoulder)
  const distance=v.length(),speed=changed||dt<=0?0:(lastPos.length()-distance)/dt
  lastPos.copy(v)
  const risk=reply.duck
  if(speed>1&&risk>.22)closing=true
  if(risk>.43&&reply.drive>.3)evaded=true
  min=Math.min(min,distance)
  const exposed=closing&&evaded&&min<3.05&&speed<1.3&&reply.drive>.69
  const action=choose63(exposed?0:risk,range,0,exposed,3.42,true)
  state.ice=action
  if(start<0&&action==='counter'){
   // Interpolate the moment closing speed crossed the opening threshold.
   const frac=priorSpeed>1.3?MathUtils.clamp((1.3-speed)/(priorSpeed-speed),0,1):0
   start=t-Math.min(.067,Math.max(0,dt)*(frac+.5))
  }
  priorSpeed=speed
  if(start<0)return
  state.ice='counter'
  const u=t-start
  kou.apply(u,1)
  const thrust=S(u,.025,.145)-S(u,.19,.33)
  const follow=S(u,.04,.15)-S(u,.20,.445)
  state.strike=thrust
  // Close the remaining gap with body travel rather than stretching the elbow.
  b.UpperArmL.getWorldPosition(shoulder)
  dir.subVectors(aim,shoulder).normalize()
  shift.subVectors(aim,shoulder).addScaledVector(dir,-.96).clampLength(0,2.38)
  ice.position.addScaledVector(shift,follow)
  // Keep the shoulder behind the passing wrist while driving up its inside.
  ice.position.z-=.27*(S(u,.024,.103)-S(u,.113,.26))
  b.UpperArmL.getWorldPosition(shoulder)
  dir.subVectors(aim,shoulder).normalize()
  b.HandL.getWorldPosition(fist)
  goal.copy(aim).addScaledVector(dir,-.28).lerp(fist,1-thrust)
  if(thrust>0){
   arm(b,'L',goal,pole.set(.24,-1,.24),dir)
   b.HandL.getWorldPosition(fist)
  }
  state.axis.copy(dir)
  let gap=fist.distanceTo(aim)
  state.fire=choose63(thrust,gap,reply.drive,false,1.5,reply.drive<.45)
  if(state.fire==='guard')block=Math.max(block,thrust)
  if(state.fire==='evade'){
   block=1
   aim.z+=.34*thrust
   gap=fist.distanceTo(aim)
  }
  if(hit<0&&thrust>.58&&gap<.51){
   hit=t;state.point.copy(aim).lerp(fist,.36)
  }
  if(hit>=0)state.contact=t-hit
  const strength=hit<0?0:1-.38*block
  aka.apply(u,Math.max(strength,block*(1-S(u,.11,.145))))
  if(state.fire==='evade')red.position.z+=.34*thrust
 }
 return {apply,reset,state}
}
