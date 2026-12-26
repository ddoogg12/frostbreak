// Select passes from actual launches. Rebuilding the list also handles scrubbing.
export function passes66(log,t){
 let side=1,pass=null,ready=1.3
 for(const e of log){
  if(e.type!=='cast'||e.t<ready||e.at-e.t<1.08)continue
  if(t<e.t)break
  ready=e.at+3.35
  if(t<e.at+1.4){pass=e;break}
  side=-side
 }
 return {side,pass}
}
