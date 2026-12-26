import {Vector3,Quaternion,MathUtils} from 'three'
const S=MathUtils.smoothstep
// Correct the Blender eye cue for the final IK pose, in each face's rest axes.
export function attention61(ice,red,rig){
 const head=ice.getObjectByName('Head'),skull=red.getObjectByName('Skull')
 const lead=ice.getObjectByName('HandL'),wrist=red.getObjectByName('WristR')
 const p=new Vector3(),aim=new Vector3(),hand=new Vector3(),q=new Quaternion()
 function track(node,other,fist,weight,face,hot,amount){
  node.getWorldPosition(p)
  other.getWorldPosition(aim).lerp(fist.getWorldPosition(hand),weight)
  aim.sub(p).normalize().applyQuaternion(node.getWorldQuaternion(q).invert())
  // Akainu's rest head has a -90 degree X rotation.
  const x=hot?aim.y:aim.x,y=hot?aim.z:aim.y
  face.gaze.x=MathUtils.lerp(face.gaze.x,Math.tanh(2*x),amount)
  face.gaze.y=MathUtils.lerp(face.gaze.y,Math.tanh(2*y),amount)
 }
 return t=>{
  if(t<=63.61||t>=65.21)return
  const amount=.61*(S(t,63.61,63.82)-S(t,65.06,65.21))
  track(head,skull,wrist,1-S(t,64.10,64.26),rig.cold,false,amount)
  track(skull,head,lead,S(t,64.68,64.91),rig.hot,true,amount)
 }
}
