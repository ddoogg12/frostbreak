// Time is in seconds. The two agents share rules, not a turn sequence.
export const skills65={
 bird:['페잔트백',1.21,.81,.69,6,31],spear:['파르티잔',.7,.55,.49,4,18],
 ice:['아이스 에이지',1.32,.71,.88,5,38],punch:['아이스 글러브',.47,.27,.49,2,12],
 kick:['공중 발차기',.42,.27,.52,2.5,13],upper:['얼음 올려치기',.36,.25,.49,2,16],
 hound:['견신홍련',.89,.61,.64,5,28],meteor:['유성화산',1.13,.92,.74,6,34],
 eruption:['대분화',.8,.41,.76,3.4,30],cross:['마그마 주먹',.41,.27,.53,2,14]
}
export const zone77=name=>name==='upper'||name==='punch'||name==='kick'?'jaw':'body'
const moves=[['bird','spear','ice','punch','kick','upper'],['hound','meteor','eruption','cross']]
export const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n))
export const smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
export function battle65(seed){
 let rng,frame,agents,log,previous,spacing
 const random=()=>((rng=Math.imul(1664525,rng)+1013904223>>>0)/4294967296)
 function reset(){
  spacing=4.36;rng=seed>>>0;frame=0;log=[];previous=null
  agents=[0,1].map(i=>({i,energy:96,initiative:.38+random()*.7,style:random(),cool:{},last:'',move:null,
   ready:0,counter:0,defense:null,hit:null,score:0,seen:null,phase:random()*6.28}))
 }
 reset()
 const gap=()=>spacing
 function reposition(t){
  // Each fighter pressures at their preferred range, yielding ground after a hit.
  let desired=0
  for(const a of agents){
   const preferred=a.move?skills65[a.move.name][4]:5.6-2.8*a.style
   desired+=.5*preferred+.56*Math.sin(t*1.28+a.phase)
   if(a.hit&&t-a.hit.t<.72)desired+=a.hit.force
   if(a.defense?.type==='evade')desired+=.68
  }
  spacing+=(clamp(desired,2.25,6.6)-spacing)*.032
 }
 function pick(a,b,t,range,fast){
  let max=-Infinity,best
  for(const name of moves[a.i]){
   const [,wind,fly,,ideal,cost]=skills65[name]
   if(a.cool[name]>t||cost>a.energy||name===a.last)continue
   const close=ideal<3,exposed=b.move?.resolved
   const utility=1.55*random()-.26*Math.abs(range-ideal)+.55*(close?a.style:1-a.style)
    +(fast||exposed?.9/(wind+fly):0)+(a.energy>72?cost*.023:0)
    +(name==='ice'&&b.energy<40?.49:0)+(name==='hound'&&b.last==='upper'?.8:0)
   if(utility>max){max=utility;best=name}
  }
  return best
 }
 function attack(a,b,t,counter=false,meet=0){
  const range=gap(t),name=pick(a,b,t,range,counter)
  if(!name)return false
  const [,wind,fly,recovery,,cost]=skills65[name]
  const speed=(counter?.79:1)*(.92+.14*random())
  const at=meet||t+(wind+fly)*speed
  const launch=t+(at-t)*wind/(wind+fly)
  a.energy-=cost;a.last=name;a.cool[name]=at+1.1+cost*.067
  a.move={name,start:t,launch,at,end:at+recovery*speed,counter,side:random()<.5?-1:1}
  a.ready=a.move.end+.07+random()*.49;a.counter=0
  log.push({t,who:a.i,name,type:'cast',at,launch,counter})
  return true
 }
 function decide(a,b,t){
  if(a.move||a.defense||t<a.ready)return
  const m=b.move
  if(m&&!m.resolved){
   const left=m.at-t
   if(a.seen!==m){a.seen=m;a.read=t+.1+.16*random()}
   if(t<a.read)return
   if(left>.85&&a.energy>36&&random()<.27&&attack(a,b,t,true,m.at))return
   if(left>.45)return
   const canSlip=a.energy>15&&m.name!=='ice'&&random()<.36+.35*a.style
   const guard=a.energy>7&&random()<(a.i?.84:.74)
   const type=canSlip?'evade':guard?(a.i?'block':'shield'):'brace'
   a.defense={type,start:t,at:m.at,end:m.at+(canSlip?.29:.37),side:-m.side}
   log.push({t,who:a.i,name:type,type:'defense'})
   return
  }
  if(t<a.initiative)return
  const fast=a.counter>t
  if(!attack(a,b,t,fast))a.ready=t+.17
 }
 function resolve(a,b,t){
  const m=a.move
  if(!m||m.resolved||m.at>t)return
  const clash=b.move&&!b.move.resolved&&Math.abs(b.move.at-m.at)<.0001
  const type=clash?'clash':b.defense?.type||'hit'
  m.resolved=true
  if(clash)b.move.resolved=true
  const force=type==='evade'?0:clash?.71:type==='shield'||type==='block'?.29:1
  if(!clash&&force===1)a.score++
  if(clash)a.hit={t,force,name:b.move.name,type}
  b.hit={t,force,name:m.name,type,zone:zone77(m.name)}
  if(!clash&&b.move&&!b.move.resolved)b.hit.interrupted={...b.move}
  b.energy=Math.max(0,b.energy-(clash?4:type==='evade'?12:7))
  if(!clash){
   b.ready=t+(force===1?.71:.22)
   if(force<1)b.counter=t+.92
   else if(b.energy>=12){
    b.ready=t+.59
    b.counter=t+1.26
   }
   if(b.move&&!b.move.resolved)b.move=null
  }
  log.push(previous={t,who:a.i,name:m.name,type,force})
 }
 function step(){
  const t=++frame/60
  for(const a of agents){
   if(a.move&&t>=a.move.end)a.move=null
   if(a.defense&&t>=a.defense.end)a.defense=null
   a.energy=Math.min(100,a.energy+(a.move?6:14)/60)
  }
  reposition(t)
  resolve(agents[0],agents[1],t);resolve(agents[1],agents[0],t)
  const first=agents[0].counter>t?0:agents[1].counter>t?1:agents[0].ready<agents[1].ready?0:1
  decide(agents[first],agents[1-first],t);decide(agents[1-first],agents[first],t)
 }
 function advance(t){
  const to=Math.floor(clamp(t,0,80)*60+1e-6)
  if(to<frame)reset()
  while(frame<to)step()
  return {agents,log,previous,gap:gap(t),t}
 }
 return {advance}
}
