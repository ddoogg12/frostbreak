import {MathUtils,Vector3,Quaternion} from 'three'
import overlay from './reply64.json' with {type:'json'}
import {layer} from './duel63.js'
const S=MathUtils.smoothstep
export const windows=[54.94,55.94,60.37,60.93,61.49]
// Resolve once per window. Recovery cost and the opponent's last defense
// affect the next bid. Only the cue times are tied to the existing audio.
export function planner64(random=Math.random){
 const picks=[]
 let previous='',bias=0
 function begin(){
  previous=picks[0]?.skill||previous
  picks.length=0
  bias=random()-.5
 }
 function decide(index,range,vertical=0){
  while(picks.length<=index){
   const last=picks.at(-1),heavy=last?.heavy
   const cost=heavy?.78:.29
   const far=S(range,3,6)
   const heat=bias+.45*(1-far)+random()-(last?.red?cost:0)
   const frost=-bias+.38*far+random()-(last&&!last.red?cost:0)
   const red=heat>frost
   const skills=red?['meteor','hound']:['spear','bird']
   const weight=red?.82-.53*far:.25+.46*far
   let skill=skills[+(random()<weight+.14*(last?.guard?1:0))]
   if(skill===(last?.skill||previous))skill=skills[+(skill===skills[0])]
   const guard=Math.abs(vertical)<.55&&(!last?.guard||random()<.42)
   picks.push({red,skill,guard,heavy:skill===skills[1]})
  }
  return picks[index]
 }
 return {begin,decide,picks}
}
export function tactics64(ice,red,b,fire,arm){
 const plan=planner64(),a=layer(ice,overlay.Kuzan),h=layer(red,overlay.Akainu)
 const skull=red.getObjectByName('Skull'),wrist=fire.HandR
 const pose=[b.UpperArmL,b.ForearmL,b.HandL,...Object.values(fire)].map(j=>[j,new Quaternion()])
 const p=new Vector3(),q=new Vector3(),d=new Vector3(),pole=new Vector3(),goal=new Vector3()
 const state={plan,age:-1,blocked:false,point:new Vector3(),target:new Vector3()}
 let active=false,contact=-1
 function reset(){
  if(active)for(const [j,r] of pose)j.quaternion.copy(r)
  active=false;a.reset();h.reset();state.age=-1;state.blocked=false
 }
 function reach(bones,side,target,mix){
  if(mix<=0)return
  const hand=bones['Hand'+side],start=bones['UpperArm'+side].getWorldPosition(p)
  d.subVectors(target,start).normalize()
  goal.copy(start).addScaledVector(d,.71).lerp(hand.getWorldPosition(q),1-mix)
  arm(bones,side,goal,pole.set(.12,-1,.38),d)
 }
 function step(t,ai,seek){
  const u=t
  if(seek||t<66.22||t>67.35)contact=-1
  if((u>54.43&&u<55.18)||(u>55.51&&u<56.18)||(u>59.62&&u<61.85)){
   active=true
   for(const [j,r] of pose)r.copy(j.quaternion)
   for(let i=0;i<windows.length;i++){
    const z=(u-windows[i])*(i<2?1.42:1)
    if(z<-.56||z>.25)continue
    b.Head.getWorldPosition(p);skull.getWorldPosition(q)
    const move=plan.decide(i,p.distanceTo(q),p.y-q.y)
    const push=S(z,-.56,-.29)-S(z,-.28,-.015)
    const react=S(z,-.19,-.018)-S(z,.019,.25)
    const guard=move.guard?react*.81:0
    const away=move.guard?0:react
    if(move.red)ice.position.z-=.51*away
    else red.position.z+=.51*away
    reach(fire,'R',b.Head.getWorldPosition(state.target),move.red?push:guard)
    reach(b,'L',skull.getWorldPosition(state.target),move.red?guard:push)
   }
   return
  }
  if(t<66.2||t>67.38)return
  if(seek&&t>=66.55&&t<67.21)contact=66.55

  const age=contact<0?-1:t-contact
  if(age>.65){contact=-1;return}
  if(age<0&&ai.strike<.01)return
  const pre=age<0
  const f=pre?.125*ai.strike:.145+age
  // Save IK on top of the two independent Blender actions, restore in reverse.
  a.apply(f,1);h.apply(f,1)
  const repel=S(age,0,.137)-S(age,.161,.316)
  ice.position.x+=.53*repel
  red.position.x-=.31*repel
  active=true
  for(const [j,r] of pose)r.copy(j.quaternion)
  const guard=pre?ai.strike:1-S(age,.043,.144)
  const fireNow=pre?0:S(age,.088,.292)-S(age,.378,.643)
  b.Head.getWorldPosition(state.target)
  b.HandL.getWorldPosition(state.point)
  reach(fire,'R',guard>fireNow?state.point:state.target,Math.max(guard,fireNow))
  if(guard>.2){
   wrist.getWorldPosition(q)
   red.position.addScaledVector(p.subVectors(state.point,q).clampLength(0,.44),.76*guard)
   wrist.getWorldPosition(q)
   if(pre&&ai.fire==='guard'&&ai.strike>.59&&q.distanceTo(state.point)<.43){
    contact=t
    state.blocked=true
   }
   state.point.lerp(q,.5)
  }
  state.age=contact<0?-1:t-contact;state.blocked=contact>=0
 }
 return {step,state,reset,begin:plan.begin}
}
