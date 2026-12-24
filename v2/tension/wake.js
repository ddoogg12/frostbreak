import * as T from 'three'
const V=T.Vector3,S=T.MathUtils.smoothstep
// Forced oscillator in ride coordinates. Scale the relative wind to the
// attraction's apparent speed, then apply q Cd A / mass with radial falloff.
export function dynamicPressure(v){return .5*1.225*v*v}
export function hotWake(){
 const offset=new V(),velocity=new V(),point=new V(),axis=new V(),normal=new V(),relative=new V(),flow=new V(),source=new V()
 const lens=new T.Vector4(),local=new V(),inv=new T.Quaternion()
 let heat=0,bank=0,q=0
 function reset(){
  heat=bank=q=0;offset.setScalar(0);velocity.setScalar(0);source.setScalar(0);lens.setScalar(0)
 }
 function advance(t,h,fists,eye,travel,soft,gain){
  let flux=0,peak=0
  q=0;flow.setScalar(0)
  for(const f of fists){
   if(t<f.start||t>=f.end)continue
   f.sample(t,point,axis,relative)
   // Nearest portion of the elongated fist, including the wrist.
   const along=T.MathUtils.clamp(normal.subVectors(eye,point).dot(axis),-.85,.25)
   point.addScaledVector(axis,along)
   normal.subVectors(eye,point)
   const d=Math.max(.56,normal.length())
   if(d>2.65)continue
   normal.divideScalar(d)
   relative.addScaledVector(travel,-1/h)
   const fall=(.56/d)**2*(1-S(d,1.6,2.65))*S(t-f.start,0,.12)
   const temp=1-S(t-f.end,-.31,.045)
   const radiation=fall*temp**4
   flux+=radiation
   if(radiation>peak){source.copy(point);peak=radiation}
   const pressure=dynamicPressure(Math.min(155,relative.length()*18))*fall*fall
   q+=pressure
   flow.addScaledVector(normal,pressure).addScaledVector(relative.normalize(),.28*pressure)
  }
  heat+=(Math.min(1,flux*3.1)-heat)*(1-Math.exp(-h*(flux*3.1>heat?24:5.8)))
  velocity.addScaledVector(flow,h*.83*1.14/74*gain*(soft?.3:1))
   .addScaledVector(offset,-24*h).multiplyScalar(Math.exp(-7*h)).clampLength(0,3.2)
  offset.addScaledVector(velocity,h)
  bank+=h*13*(T.MathUtils.clamp(-.44*offset.x-.085*velocity.x,-.24,.24)-bank)
 }
 function project(cam){
  local.subVectors(source,cam.position).applyQuaternion(inv.copy(cam.quaternion).invert())
  const depth=Math.max(.32,-local.z)*2*Math.tan(cam.fov*Math.PI/360)
  return lens.set(.5+T.MathUtils.clamp(local.x/depth/cam.aspect,-.59,.59),
   .5+T.MathUtils.clamp(local.y/depth,-.59,.59),heat,Math.min(1,q/980))
 }
 return {reset,advance,project,offset,velocity,get heat(){return heat},get pressure(){return q},get bank(){return bank}}
}
