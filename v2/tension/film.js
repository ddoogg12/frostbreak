import * as T from 'three'
import {flight} from './front.js'
const S=T.MathUtils.smoothstep,hz=90,dt=1/hz,begin=4.36,end=7.3
// Thin viscous layer on the view plane. Particle coordinates are in screen heights.
export function filmBake(hits,aspect,hit,soft){
 const particles=[],eye=new T.PerspectiveCamera(),prev=new T.Vector3()
 const frames=[],h=.091,metrics={fall:0,release:[],cold:0}
 let next=0
 for(let k=0;k<=Math.ceil((end-begin)*hz);k++){
  const t=begin+k*dt
  flight(t+hit,eye,soft)
  const wind=k?prev.distanceTo(eye.position)*hz:0
  prev.copy(eye.position)
  while(next<hits.length&&hits[next].age<=t){
   const e=hits[next++]
   if(!e.hot)continue
   for(let i=0;i<13;i++){
    const theta=i*2.4+next,r=.016*Math.sqrt(i),x=.43*e.local.x*aspect,y=.44*e.local.y
    particles.push({x:x+r*Math.cos(theta),y:y+r*Math.sin(theta),base:y,
     u:Math.cos(theta)*r*8,v:Math.sin(theta)*r*9,heat:1,grip:2.51+.44*Math.sin(next*5)+.08*Math.cos(i),free:false})
   }
  }
  for(let i=0;i<particles.length;i++){
   const a=particles[i]
   a.rho=0
   for(let j=0;j<particles.length;j++){
    const b=particles[j],x=b.x-a.x,y=b.y-a.y,r2=x*x+y*y
    if(i!==j&&r2<h*h)a.rho+=(1-Math.sqrt(r2)/h)**2
   }
  }
  for(let i=0;i<particles.length;i++){
   const a=particles[i]
   for(let j=0;j<i;j++){
    const b=particles[j],x=b.x-a.x,y=b.y-a.y,d2=x*x+y*y
    if(d2>=h*h||d2<1e-11||a.free!==b.free)continue
    const d=Math.sqrt(d2),w=1-d/h
    // Symmetric pressure, short-range cohesion, viscosity and heat diffusion.
    const visc=dt*w*(3+10*(1-Math.min(a.heat,b.heat)))
    const pressure=dt*w*(.68-2.6*w*(a.rho+b.rho-3.9))/d
    const du=pressure*x+visc*(b.u-a.u),dv=pressure*y+visc*(b.v-a.v)
    a.u+=du;b.u-=du;a.v+=dv;b.v-=dv
    const dq=dt*w*(b.heat-a.heat);a.heat+=dq;b.heat-=dq
   }
  }
  const frame=[]
  for(const a of particles){
   a.heat*=Math.exp(-dt*1.95/(.86+.048*a.rho))
   const solid=1-S(a.heat,.15,.52)
   if(!a.free&&solid>.76&&wind*wind>a.grip*a.grip){
    a.free=true;metrics.release.push(t+hit)
   }
   if(a.free){
    a.u+=dt*(a.x*8-1.25)*wind;a.v+=dt*(3.1+.32*Math.sin(a.x*40))*wind*wind
   }else{
    const drag=Math.exp(-dt*(6+28*solid))
    a.u*=drag;a.v=(a.v-dt*1.96)*drag
    metrics.fall=Math.max(metrics.fall,a.base-a.y)
    if(solid>.9)metrics.cold++
   }
   a.x+=a.u*dt;a.y+=a.v*dt
   frame.push(a.x,a.y,a.heat,a.free?1:0)
  }
  frames.push(Float32Array.from(frame))
 }
 return {frames,metrics}
}
export function filmSurface(){
 const width=192,height=128,data=new Uint8Array(width*height*4)
 const map=new T.DataTexture(data,width,height)
 map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true
 const cache=new WeakMap()
 function update(ride,t,aspect,hit,soft){
  data.fill(0)
  if(t>=begin&&t<end){
   let sim=cache.get(ride)
   if(!sim||sim.aspect!==aspect){
    sim={...filmBake(ride.hits,aspect,hit,soft),aspect};cache.set(ride,sim)
   }
   const f=(t-begin)*hz,k=Math.floor(f),a=sim.frames[k],b=sim.frames[k+1],mix=f-k
   const rx=.054*width/aspect,ry=.054*height
   for(let i=0;i<a.length;i+=4){
    const x=width*(.5+T.MathUtils.lerp(a[i],b[i],mix)/aspect),y=height*(.5+T.MathUtils.lerp(a[i+1],b[i+1],mix))
    for(let j=Math.max(0,Math.floor(y-ry));j<=Math.min(height-1,y+ry);j++){
     const dy=(j-y)/ry
     for(let l=Math.max(0,Math.floor(x-rx));l<=Math.min(width-1,x+rx);l++){
      const w=1-dy*dy-((l-x)/rx)**2
      if(w<=0)continue
      const s=(j*width+l)*4,d=w*w*113
      data[s]=Math.min(255,data[s]+d)
      data[s+1]=Math.min(255,data[s+1]+d*a[i+2])
      data[s+2]=a[i+3]*255
     }
    }
   }
  }
  map.needsUpdate=true
 }
 return {map,update}
}
