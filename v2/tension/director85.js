import {battle65} from './combat65.js'
import {MathUtils} from 'three'
const S=MathUtils.smoothstep
export const duration85=48
// Lock the encounters to the flight corridor. AI selects the secondary passes.
export function director85(seed){
 const ai=battle65(seed).advance(80).log.filter(e=>e.type==='cast')
 const pick=(who,list)=>ai.find(e=>e.who===who&&list.includes(e.name))?.name||list[0]
 const cues=[],events=[]
 function cast(i,name,start,launch,at,kind='pass'){
  const m={name,start,launch,at,end:at+.76,side:i?1:-1,counter:false}
  cues.push([i,m])
  events.push({type:'cast',who:i,name,t:start,launch,at})
  if(kind!=='silent')events.push({t:at,who:i,name,type:kind,force:kind==='clash'?1:0})
 }
 cast(0,'ice',2.1,4.35,6.52)
 cast(1,'meteor',5.6,7.45,9.63)
 cast(0,'spear',8.78,10.32,11.78)
 cast(1,'hound',11.6,12.86,14.21)
 cast(0,pick(0,['punch','upper','kick']),13.79,14.54,15.04)
 cast(1,'eruption',15.86,18.04,19.4,'silent')
 cast(0,'punch',16.88,18.47,19.4,'clash')
 cast(1,'meteor',31.15,32.67,34.94)
 cast(0,pick(0,['ice','spear']),33.82,35.62,37.23)
 cast(1,pick(1,['hound','meteor']),36.17,37.73,39.17)
 cast(1,'eruption',40,42.44,44.12,'silent')
 cast(0,'bird',39.42,41.82,44.12,'clash')
 events.sort((a,b)=>a.t-b.t)
 const agents=[0,1].map(i=>({i,phase:i*2.46})),log=[]
 function advance(t){
  log.length=0
  let previous=null
  for(const e of events){
   if(e.t>t)break
   log.push(e)
   if(e.type==='clash')previous=e
  }
  for(const a of agents){
   a.move=null
   a.hit=previous?{...previous,force:.73,zone:'body'}:null
  }
  for(const [i,m] of cues)if(t>=m.start&&t<m.end){
   agents[i].move=m;m.resolved=t>=m.at
  }
  const gap=8-3.45*(S(t,12,14)-S(t,15.1,17.8))-1.15*S(t,15,18)-.25*S(t,38,42)
  return {t,agents,gap,log,previous,ride85:true}
 }
 return {advance,events}
}
// Seconds, world XYZ, heading (0 towards -Z), pitch, roll and vertical FOV.
const route=[
 [0,-7,14,128,.13,-.35,0,65],[2,1,1.1,101,.06,-.07,-.22,90],
 [3.5,5,-.13,82,-.22,.07,.21,87],[5,1,.48,68,.2,.27,.34,79],
 [6.1,-1,3.4,62,.79,.21,-.32,89],[7.4,1.4,8,58,2.22,-.69,-.51,84],
 [8.7,2,5.7,54,2.76,-.32,.27,89],[9.65,-.45,3.25,56,2.22,.25,.46,99],
 [10.3,-1,3.86,58,1.74,.07,-.22,85],[11.42,.25,4.3,58.55,1.63,.12,-.42,92],
 [12,-.2,3.52,59.12,2.39,.04,.13,94],[13.7,1.04,4.87,59.25,4.39,-.12,-.36,86],
 [14.4,.28,3.95,57,3.72,.08,.35,94],[15.3,.32,5.04,54.4,3.04,-.28,.14,79],
 [16.7,-1.54,3.28,52.6,2.92,.15,-.19,73],[18.46,.31,4.21,55.1,3.23,.02,.14,80],
 [19.27,.11,4.68,55.16,3.15,.02,.06,82],[19.4,.08,4.62,55.35,3.15,.02,.04,81],
 [19.81,1.37,5.68,51.8,3.42,.36,-.52,108],[20.45,2.9,7.2,43,5.26,-.13,-.81,99],
 [21.24,.4,4.45,36,6.18,-.13,.27,96],[21.54,.02,4,34,6.27,-.045,.08,94],
 [22.25,-.74,3.7,29,6.37,.09,-.29,92],[22.89,.61,4.31,25,6.14,-.08,.38,98],
 [23.45,0,3.85,22,6.3,-.13,.09,95],[24.12,-.86,2.76,17,6.4,-.43,-.35,95],
 [24.8,-.35,-1.12,11,6.62,-.75,-.49,103],[25.76,3,-7,4,7.08,-.34,-.38,87],
 [27,9,-9,1,7.79,.17,.08,70],[28.7,18,-5.5,4,8.55,.63,.32,82],
 [29.6,23,-1.12,9,8.83,.81,.46,96],[30.73,25.5,10,16,9.48,.49,.64,101],
 [32.43,25.5,19,30,10.16,-.51,.17,84],[34.65,16,11,44,10.29,-.34,-.49,94],
 [36,8,5.8,50,10.15,-.16,-.22,84],[37.25,2.55,3.31,54.9,9.75,.19,.31,91],
 [38.78,-.65,4.56,57.33,10.55,.03,-.43,93],[39.84,-.37,3.29,60.6,11.87,.14,-.21,90],
 [41,1.32,4.37,64,12.55,-.04,.12,73],[42.8,-.68,4.46,61.8,12.65,-.09,.29,84],
 [44.12,.04,4.64,59.52,12.57,0,0,97],[44.75,.6,6.31,54,12.48,.51,-.58,107],
 [46.1,-3,26,43,11.54,.18,-.45,94],[48,-9,57,44,9.13,-1.02,.03,71]]
export function path85(t,out){
 let i=0
 while(i<route.length-2&&route[i+1][0]<t)i++
 const a=route[Math.max(i-1,0)],b=route[i],c=route[i+1],d=route[Math.min(i+2,route.length-1)]
 const h=c[0]-b[0],u=MathUtils.clamp((t-b[0])/h,0,1)
 for(let k=1;k<8;k++)out[k]=b[k]+(c[k]-b[k])*u*u*(3-2*u)+h*u*(1-u)*((1-u)*(c[k]-a[k])/(c[0]-a[0])-u*(d[k]-b[k])/(d[0]-b[0]))
 return out
}
