;
const decode127=s=>Uint8Array.fromBase64?Uint8Array.fromBase64(s):Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let impactBus152;
const stream128=(()=>{
 const manifest=STREAM_MANIFEST, callbacks=new Map(),names=['키자루','아카이누','흰수염']
 const ready=[false,false,false],events=[]
 const ui=document.createElement('div')
 ui.style.cssText='position:fixed;bottom:8vh;left:50%;transform:translateX(-50%);background:#051926f2;padding:12px 18px;color:white;border-left:3px solid #65ffea;z-index:10001;max-width:90vw;white-space:nowrap;font-size:14px'
 ui.hidden=true;document.body.append(ui)
 let worker,busy=-1,pending=null,failed=false,blocked=-1
 function show(){
  const id=pending?.id??blocked
  ui.hidden=id<0
  if(id<0)return
  ui.replaceChildren(names[id]+(failed?' 데이터를 받지 못했어. ':' 구간 준비 중… '))
  function button(title,cb){
   const el=document.createElement('button');el.textContent=title;el.onclick=cb
   el.style.cssText='font-size:13px;padding:6px 10px;margin-left:10px'
   ui.append(el)
  }
  if(failed)button('다시 시도',()=>{failed=false;show();pump()})
  if(pending)button('취소',cancel)
 }
 function cancel(){pending=null;blocked=-1;show()}
 function fail(error){
  console.error('stage load failed',busy,error)
  worker?.terminate();worker=null;busy=-1;failed=true;show()
 }
 function pump(){
  if(failed||busy!==-1)return
  let id=pending?.id??blocked
  if(id<0||ready[id])id=ready.indexOf(false)
  if(id<0){worker?.terminate();worker=null;callbacks.clear();return}
  busy=id
  try{
   worker??=new Worker('WORKER_FILE')
   worker.onerror=e=>fail(e.message)
   worker.onmessage=({data:{key,buf,id,error}})=>{
    if(error)return fail(error)
    if(key){
     try{callbacks.get(key)?.(buf)}catch(e){fail(e.message)}
     return
    }
    ready[id]=true;busy=-1
    events.push([id,performance.now(),me.s])
    if(blocked===id)blocked=-1
    if(pending?.id===id){const cb=pending.cb;pending=null;show();cb()}
    show();pump()
   }
   worker.postMessage({id,...manifest[id]})
  }catch(e){fail(e.message)}
 }
 function defer(s,cb){
  const id=s>=4100?2:s>=3100?1:s>=1650?0:-1
  if(id<0||ready[id]){cancel();return false}
  pending={id,cb};show();pump();return true
 }
 function block(s){
  const id=s>=4100?2:s>=3120?1:s>=1700&&s<3120?0:-1
  if(id<0||ready[id])return false
  if(blocked!==id){blocked=id;events.push(['wait',performance.now(),s]);show();pump()}
  return true
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest('button')
  if(!button||!['cast3','voices'].includes(button.id)||ready[0])return
  e.stopImmediatePropagation()
  defer(1800,()=>button.click())
 },true)
 return {start:pump,cancel,bind:(k,fn)=>callbacks.set(k,fn),ready,events,block,defer}
})()


