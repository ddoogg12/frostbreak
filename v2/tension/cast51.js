import {MathUtils,Vector3,Quaternion} from 'three'
import tracks from './tracks51.json' with {type:'json'}
const S=MathUtils.smoothstep
// Time of extension, end of recovery and stance depth in the native five-second clips.
const cues={
 bird:[2.14,3.43,.15,.36,.24],spear:[1.56,3.26,.09,.23,.16],ice:[2.04,3.46,.14,.09,.27],
 eruption:[1.77,3.09,.174,.41,.31],hound:[1.85,3.17,.13,.33,.21],meteor:[1.31,2.99,.17,.13,.22]
}
export function castLayer(actor,isRed,stance){
 const joint=name=>actor.getObjectByName(name)
 const bone=(ice,red)=>joint(isRed?red:ice)
 const hips=bone('Hips','Pelvis'),chest=bone('Chest','Torso'),head=bone('Head','Skull')
 const leg={},limbs=['R','L'].map(k=>{
  leg['UpperLeg'+k]=bone('UpperLeg'+k,'Thigh'+k)
  leg['LowerLeg'+k]=bone('LowerLeg'+k,'Shin'+k)
  leg['Foot'+k]=bone('Foot'+k,'Boot'+k)
  return {k,sign:k==='R'?1:-1,collar:bone('Clavicle'+k,'Shoulder'+k),arm:bone('UpperArm'+k,'Arm'+k),
   fore:bone('Forearm'+k,'Elbow'+k),hand:bone('Hand'+k,'Wrist'+k),ankle:new Vector3(),pole:new Vector3()}
 })
 const saved=[hips,chest,head,...Object.values(leg),...limbs.flatMap(l=>[l.collar,l.arm,l.fore,l.hand])].map(b=>[b,new Quaternion()])
 const pos=new Vector3(),q=new Quaternion(),parent=new Quaternion(),axis=new Vector3(),bodyQ=new Quaternion()
 const up=new Vector3(0,1,0),right=new Vector3(),forward=new Vector3(),v=new Vector3(),footQ=new Quaternion()
 const sample=new Float32Array(8)
 let active=false
 function turn(b,dir,angle){
  b.parent.getWorldQuaternion(parent)
  axis.copy(dir).applyQuaternion(parent.invert())
  b.quaternion.premultiply(q.setFromAxisAngle(axis,angle))
 }
 function reset(){
  if(!active)return
  hips.position.copy(pos)
  for(const [b,r] of saved)b.quaternion.copy(r)
  active=false
 }
 function pose(skill,t,strength=1){
  const [peak,end,depth,twist,lean]=cues[skill]
  if(!(t>0&&t<end&&strength>0))return
  if(active)throw Error('Overlapping cast layers')
  active=true;pos.copy(hips.position)
  for(const [b,r] of saved)r.copy(b.quaternion)
  const u=t/peak,attack=skill==='bird'||skill==='eruption'
  const w=strength*S(u,0,.19)*(1-S(t,peak+.08,end))
  // A short hold at the apex separates the backswing from the strike.
  const phase=Math.min(59.999,60*(u<.79?.62*u/.79:.62+.38*S(u,.79,1.06)))
  const i=Math.floor(phase),clip=tracks[skill]
  for(let j=0;j<8;j++)sample[j]=MathUtils.lerp(clip[i][j],clip[i+1][j],phase-i)
  const [tilt,neck,left,rightArm,leftElbow,rightElbow,knee,roll]=sample
  const gather=S(u,.05,.67)-S(u,.73,1)
  const unwind=S(u,.68,.985),drive=S(u,.8,1.01)
  const after=Math.max(0,t-peak),echo=Math.sin(19*after)*Math.exp(-7*after)
  const low=skill==='ice',both=low||skill==='meteor'
  const load=w*(gather+.27*drive)
  const shift=w*(twist*(unwind*.71-gather)+.27*roll)
  const bend=w*(lean*(gather*.54+drive+.17*echo)-.28*tilt)
  actor.getWorldQuaternion(bodyQ)
  forward.set(isRed?1:0,0,isRed?0:1).applyQuaternion(bodyQ)
  right.crossVectors(up,forward).normalize()
  for(const l of limbs){
   leg['Foot'+l.k].getWorldPosition(l.ankle)
   l.pole.copy(forward).addScaledVector(right,-l.sign*.26)
  }
  const dip=depth*load-.04*knee*w
  hips.parent.getWorldQuaternion(parent)
  v.copy(forward).multiplyScalar(w*(drive*.085-gather*.063)).addScaledVector(up,-dip)
  hips.position.add(v.applyQuaternion(parent.invert()))
  turn(hips,up,shift*.57)
  turn(hips,right,bend*.26)
  turn(chest,up,shift*.43+w*.045*echo)
  turn(chest,right,bend*.74)
  turn(chest,forward,w*(.14*roll+(attack?.062:0)*gather))
  turn(head,up,-.74*shift)
  turn(head,right,-.69*bend-.22*w*neck)
  for(const l of limbs){
   const lead=l.sign===1,armLift=lead?rightArm:left,elbow=lead?rightElbow:leftElbow
   const extension=S(u,.85,1.035),lock=attack&&lead?1-.83*extension:1
   turn(l.collar,up,w*l.sign*(lead?.12:.075)*(extension-gather))
   turn(l.arm,right,w*lock*(-.37*armLift+(lead||both?.24:-.16)*gather+(low?.16:skill==='meteor'?-.22:0)*drive))
   turn(l.arm,forward,w*l.sign*(.07*roll+(both?.18:.09)*gather))
   turn(l.fore,right,w*lock*(-.28*elbow-(lead?.16:.07)*gather+.085*echo))
   turn(l.hand,right,w*lock*(.062*gather-.081*extension+.04*echo))
   // Preserve the input ankle trajectory, including intentional airborne motion.
   const a=leg['UpperLeg'+l.k],b=leg['LowerLeg'+l.k],c=leg['Foot'+l.k]
   const qa=q.copy(a.quaternion),qb=parent.copy(b.quaternion),qc=footQ.copy(c.quaternion)
   stance(leg,l.k,l.ankle,l.pole)
   const blend=1-S(w,0,.36)
   a.quaternion.slerp(qa,blend);b.quaternion.slerp(qb,blend);c.quaternion.slerp(qc,blend)
  }
 }
 return {reset,pose,clip(t){
  const id=Math.min(2,Math.floor(t/5))
  pose((isRed?['eruption','hound','meteor']:['bird','spear','ice'])[id],t-5*id)
 }}
}
