// V156: camera response runs in wall seconds, independently of slow choreography.
const dynamics156=(()=>{
 const previous=new T.Quaternion(), desired=new T.Quaternion()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const beats=[[674,1],[1774,-1],[2343,1],[2743,-1],[2892,1],[3299,1],[3651,-1],[3922,-1]]
 const finale=[[7.29,-1],[19.15,1],[26.65,-1],[31.5,1],[67.34,-1],[81.54,1],[96.84,-1],[112.58,1],[116.56,-1]]
 let station=-1,age=-1,elapsed=1,side=1,ready=false,ben=-1
 function reset(){station=age=ben=-1;elapsed=1;ready=false}
 function apply(s,dt){
  if(!regular107()||count>0){reset();return}
  const paused=mode==='pause'
  const q=epoch76<0?-1:harbourClock80(time-epoch76)
  const b=benStart<0?-1:time-benStart
  if(s<station-.01||s-station>12||q<age-.02||q-age>1)reset()
  if(!paused){
   elapsed+=dt
   const list=q<0?beats:finale,from=q<0?station:age,to=q<0?s:q
   if(from>=0)for(const [mark,sign] of list)if(from<mark&&mark<=to){elapsed=0;side=sign}
   if(ben>=0&&ben<14.78&&b>=14.78){elapsed=0;side=-1}
   station=s;age=q;ben=b
  }
  if(elapsed<.53){
   const h=elapsed,hit=(1-Math.exp(-h*72))*Math.exp(-h*10)*(1-hill((h-.32)/.21))
   const k=(reduced.matches?.12:1)*hit
   const snap=k*cos(24*h)
   cam.translateZ(k*(q>40?6.4:1.55))
   cam.translateX(-side*.44*snap);cam.rotateX(-.048*snap);cam.rotateZ(side*.037*k)
   cam.fov+=k*6.4
  }
  // Only catch abrupt turns. Let planned rolls and normal tracking pass unchanged.
  desired.copy(cam.quaternion).normalize()
  if(!ready){previous.copy(desired);ready=true}
  if(!paused)previous.rotateTowards(desired,(reduced.matches?2.75:4.15)*dt)
  cam.quaternion.copy(previous)
 }
 return {apply,reset}
})()
