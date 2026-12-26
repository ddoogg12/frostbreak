// Secondary rotations on top of the sampled Blender guard and combo layers.
import {MathUtils} from 'three'
const S=MathUtils.smoothstep
export function motion71(a,s,t,hot,wind,strike,lean,age){
 const b=a.bones,d=a.sign,m=s.move
 const impact=(s.hit?.force||0)*(S(age,0,.049)-S(age,.061,.31))
 const drag=(s.hit?.force||0)*(S(age,.048,.19)-S(age,.22,.59))
 const load=wind*(1-strike),drive=strike*strike
 const neck=b.Neck,spine=hot?b.Torso:b.Chest
 const upper=hot?b.ShoulderR:b.ClavicleL
 const guard=hot?b.ElbowL:b.ForearmR
 const rear=hot?b.ThighL:b.UpperLegR
 const shin=hot?b.ShinL:b.LowerLegR
 const ankle=hot?b.BootL:b.FootR
 const kick=m?.name==='kick'
 const breathing=Math.sin(3*t+s.phase)
 a.hips.rotateY(d*(.18*load-.14*drive+.17*lean))
 spine.rotateX(.033*breathing+.14*lean-.12*drag)
 upper.rotateY(d*(.17*drive-.11*load))
 guard.rotateZ(d*(.18*load+.28*lean+.14*impact))
 neck.rotateZ(d*(.24*impact-.1*drag))
 a.head.rotateY(d*(.12*lean-.22*impact+.1*drive))
 if(!kick){
  rear.rotateZ(d*(.31*drive-.21*load-.18*lean+.16*drag))
  shin.rotateZ(d*(.29*load+.23*drag+.11*drive))
  ankle.rotateZ(-d*(.13*drive+.08*drag))
 }
}
