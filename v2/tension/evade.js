import * as T from 'three'
const V=T.Vector3,up=new V(0,1,0)
// Ballistic flight from the end of the launch to the ice barrier.
// Sample the same gravity solution for rendering, prediction and contact.
export function projectiles(chill){
 return chill.map(([end,x,y,z],i)=>{
  const start=30.4+.23*i,dt=end-start,g=3.5
  const origin=i===1?new V(.05,3.75,2.47):new V(-1.49-i*.43,5.24+i*.62,z*1.35)
  const v=new V(x,y,z).sub(origin).divideScalar(dt)
  v.y+=g*dt/2
  // Extra altitude fades to zero with continuous velocity before the rider pass.
  const height=[11,16,21][i],duration=[.48,.62,1.78][i]
  const apex=origin.clone();apex.y+=height
  return {start,end,origin:apex,sample(time,p,dir,velocity){
   const u=T.MathUtils.clamp(time-start,0,dt)
   p.copy(origin).addScaledVector(v,u).addScaledVector(up,-.5*g*u*u)
   dir.copy(v).addScaledVector(up,-g*u)
   const a=Math.max(0,1-u/duration)
   p.y+=height*a*a*(2.55-1.55*a)
   dir.y-=height*a*(5.1-4.65*a)/duration
   if(velocity)velocity.copy(dir)
   dir.normalize()
  }}
 })
}
export function pilot(){
 const offset=new V(),velocity=new V(),target=new V(),normal=new V(),axis=new V(),point=new V(),sep=new V(),right=new V(),pred=new V()
 const stats={ice:Infinity,fist:Infinity,bank:0}
 let bank=0,turn=0,score=0
 function reset(){
  offset.setScalar(0);velocity.setScalar(0);bank=turn=0
  stats.ice=stats.fist=Infinity;stats.bank=0
 }
 function check(r,kind,u){
  sep.subVectors(pred,point)
  const dist=sep.length()
  if(!u)stats[kind]=Math.min(stats[kind],dist-r)
  const need=r+.14-dist
  if(need<=0)return
  const weight=need*(1-u*2.7)
  if(weight<=score)return
  score=weight
  normal.copy(sep).divideScalar(dist||1)
  target.copy(offset).addScaledVector(normal,need)
 }
 function solve(t,h,route,index,pieces,fists,shift,speed,soft,enabled,wake){
  score=0;target.setScalar(0)
  for(let j=0;j<=22;j+=2){
   const u=h*j
   pred.copy(route[index+j]).add(offset).addScaledVector(velocity,u*.36)
    .addScaledVector(shift,Math.exp(-7*u)).addScaledVector(speed,u*Math.exp(-11*u))
   pred.addScaledVector(wake.offset,1-12*u*u).addScaledVector(wake.velocity,u*Math.exp(-6*u))
   for(const f of pieces){
    if(!f.big||t+u<=f.at||t+u>f.at+.94)continue
    const dt=Math.min(u,t+u-f.at)
    point.copy(f.p).addScaledVector(f.v,dt)
    point.y-=4.9*dt*dt
    check(f.r+.165,'ice',u)
   }
   for(const fist of fists){
    if(t+u<fist.start||t+u>fist.end+.19)continue
    fist.sample(t+u,point,axis)
    point.addScaledVector(axis,.25)
    for(let k=0;k<3;k++){
     check(k===2?.55:.73,'fist',u)
     point.addScaledVector(axis,-.56)
    }
   }
  }
  if(!enabled)return
  const gain=score?410:104
  velocity.addScaledVector(target.sub(offset),gain*h).multiplyScalar(Math.exp(-(score?29:17)*h)).clampLength(0,5.8)
  offset.addScaledVector(velocity,h)
  right.subVectors(route[index+1],route[index]).cross(up).normalize()
  const lean=T.MathUtils.clamp(-velocity.dot(right)*.12-offset.dot(right)*.74,-.67,.67)
  turn+=((soft?.13:1)*lean-bank)*360*h
  turn*=.79;bank+=turn*h
  stats.bank=Math.max(stats.bank,Math.abs(bank))
 }
 return {reset,solve,offset,stats,get bank(){return bank}}
}
