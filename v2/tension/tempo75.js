// Integrate smooth velocity ramps analytically. Equal areas restore the
// original timeline at the end of each beat even after pause or scrubbing.
function ramp(x,a,b){
 if(x<a)return 0
 if(x>=b)return x-(a+b)*.5
 const u=(x-a)/(b-a)
 return (b-a)*u*u*u*(1-.5*u)
}
function ease(x,a,b){
 const u=Math.max(0,Math.min(1,(x-a)/(b-a)))
 return u*u*(3-2*u)
}
export function tempo75(shots){
 const beats=shots.filter(s=>s.clash)
 const windows=beats.map((s,i)=>({at:s.at,span:Math.min(1.12,80-s.at,(beats[i+1]?.at??82)-s.at)}))
 const out={time:0,rate:1,boost:0}
 return elapsed=>{
  out.time=elapsed;out.rate=1;out.boost=0
  for(const {at,span} of windows){
   if(at>elapsed)break
   if(span<.05||elapsed>=at+span)continue
   const x=(elapsed-at)/span
   const slow=.82,fast=slow*(.52-.035)/(.91-.52)
   out.time+=span*(-slow*ramp(x,0,.07)+(slow+fast)*ramp(x,.45,.59)-fast*ramp(x,.82,1))
   out.boost=ease(x,.45,.59)-ease(x,.82,1)
   out.rate=1-slow*(ease(x,0,.07)-ease(x,.45,.59))+fast*out.boost
   break
  }
  return out
 }
}
