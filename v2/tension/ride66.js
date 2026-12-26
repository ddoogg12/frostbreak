// Select passes from actual launches. Rebuilding the list also handles scrubbing.
export function passes66(log,t){
 let side=1,pass=null,ready=1.3,lastEnd=-1,lastHot=-9
 for(const e of log){
  if(e.type!=='cast')continue
  const hot=e.name==='eruption'||e.name==='cross'
  const priority=hot&&e.t-lastHot>5&&e.t>lastEnd+.35&&e.t>1.3
  if(priority?e.at-e.t<.48:e.t<ready||e.at-e.t<1.08)continue
  if(t<e.t)break
  if(hot)lastHot=e.t
  lastEnd=e.at+1.4
  ready=e.at+3.35
  if(t<e.at+1.4){pass=e;break}
  side=-side
 }
 return {side,pass}
}
