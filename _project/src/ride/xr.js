const vr102=(()=>{
 const panel=$('vrPanel'),status=$('state102'),launch=$('launch102'),pair=$('pair102')
 let session=null,space,layer,pose,frameTarget=null,view=null,pending=false,preview=false,handle=0,origin=null,ready=false,held=false
 const base=new T.PerspectiveCamera(),center=new T.PerspectiveCamera(),size=new T.Vector2(),full=new T.Vector2(),offset=V(),q=new T.Quaternion(),v=V()
 const state=()=>!!session||preview
 const resetPose=()=>{origin=null}
 function next(){
  if(session){if(ready)handle=session.requestAnimationFrame(draw)}
  else handle=window.requestAnimationFrame(draw)
 }
 function leave(){
  if(frameTarget){renderer.setRenderTarget(null);renderer.properties.remove(frameTarget);frameTarget=null}
  session=null;layer=space=pose=view=origin=null;ready=pending=held=false
  document.body.classList.remove('vr102');prev=performance.now();home();resize();next()
 }
 function close(){if(session)session.end().catch(()=>{});else if(preview){preview=false;document.body.classList.remove('vr102');home()}}
 function start(){panel.close();document.body.classList.add('vr102');choose(4200,0,true);prev=performance.now()}
 $('xr102').onclick=async()=>{
  panel.showModal();launch.disabled=true;status.textContent='헤드셋 확인 중…'
  try{
   if(!isSecureContext||!navigator.xr||!await navigator.xr.isSessionSupported('immersive-vr'))throw Error()
   launch.disabled=false;status.textContent='WebXR 헤드셋 사용 가능'
  }catch{status.textContent='헤드셋을 찾지 못했습니다. 기기의 WebXR 브라우저에서 HTTPS로 열어 주세요. 여기서는 좌우 영상을 미리 볼 수 있습니다.'}
 }
 $('cancel102').onclick=()=>panel.close()
 pair.onclick=()=>{if(!pending){preview=true;start()}}
 window.addEventListener('keydown',e=>{if(preview&&e.key==='Escape'){e.stopImmediatePropagation();close()}},true)
 panel.addEventListener('cancel',e=>{if(pending)e.preventDefault()})
 launch.onclick=async()=>{
  if(pending)return
  pending=true;launch.disabled=pair.disabled=$('cancel102').disabled=true
  status.textContent='헤드셋에 연결 중…'
  let requested
  try{
   const promise=navigator.xr.requestSession('immersive-vr')
   audioStart();ac.resume()
   requested=await promise
   session=requested;window.cancelAnimationFrame(handle)
   session.addEventListener('end',leave,{once:true})
   const gl=renderer.getContext()
   await gl.makeXRCompatible()
   if(session!==requested)return
   layer=new XRWebGLLayer(session,gl,{antialias:false,alpha:false,depth:true,framebufferScaleFactor:phoneMode?.68:.9})
   session.updateRenderState({baseLayer:layer,depthNear:.1,depthFar:1400})
   const ref=await session.requestReferenceSpace('local')
   if(session!==requested)return
   space=ref;space.addEventListener('reset',resetPose)
   frameTarget=new T.WebGLRenderTarget(layer.framebufferWidth,layer.framebufferHeight)
   frameTarget.isXRRenderTarget=true;frameTarget.texture.colorSpace=T.SRGBColorSpace;frameTarget.scissorTest=true
   session.addEventListener('select',close)
   session.addEventListener('visibilitychange',()=>{if(session?.visibilityState!=='visible'&&mode==='race'){held=true;pause()}})
   start();ready=true;next()
  }catch(err){
   if(requested&&session===requested)await requested.end().catch(()=>{})
   status.textContent='연결할 수 없습니다. 권한과 브라우저를 확인하세요. ('+err.name+')'
  }finally{pending=false;launch.disabled=pair.disabled=$('cancel102').disabled=false}
 }
 function begin(now,frame){
  if(session){
   if(!frame||frame.session!==session||!ready)return false
   if(mode==='end'||mode==='intro'){close();return false}
   pose=frame.getViewerPose(space)
   if(!pose||!pose.views.length||session.visibilityState!=='visible'){
    if(mode==='race'){held=true;pause()}
    prev=now;next();return false
   }
   if(held){held=false;if(mode==='pause')pause();prev=now}
   if(!origin)origin=V().copy(pose.transform.position)
  }else if(frame)return false
  if(preview&&(!flying34||mode==='end'||mode==='intro')){preview=false;document.body.classList.remove('vr102')}
  return true
 }
 function place(t){
  offset.copy(t.position).sub(origin).applyQuaternion(base.quaternion)
  cam.position.copy(base.position).add(offset)
  cam.quaternion.copy(base.quaternion).multiply(q.copy(t.orientation))
  cam.updateMatrixWorld()
 }
 function track(s){
  if(!state()){flyby.hide();return}
  base.copy(cam,false)
  flyby(s)
  if(session)place(pose.transform)
 }
 function bind(){
  if(!view){renderer.setRenderTarget(null);return}
  const {x,y,width:w,height:h}=view
  if(session){
   frameTarget.viewport.set(x,y,w,h);frameTarget.scissor.copy(frameTarget.viewport)
   renderer.setRenderTargetFramebuffer(frameTarget,layer.framebuffer)
   renderer.setRenderTarget(frameTarget)
  }else{
   renderer.setRenderTarget(null)
   const r=renderer.getPixelRatio()
   renderer.setViewport(x/r,y/r,w/r,h/r);renderer.setScissor(x/r,y/r,w/r,h/r);renderer.setScissorTest(true)
  }
 }
 function stereo(s){
  center.copy(cam,false);renderer.getDrawingBufferSize(full)
  const half=Math.floor(full.x/2)
  for(let i=0;i<(session?pose.views.length:2);i++){
   const eye=session?pose.views[i]:null
   view=eye?layer.getViewport(eye):{x:i*half,y:0,width:half,height:full.y}
   if(!view)continue
   size.set(view.width,view.height);res.copy(size)
   cam.aspect=size.x/size.y
   if(eye){
    place(eye.transform);cam.projectionMatrix.fromArray(eye.projectionMatrix)
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
   }else{
    cam.position.copy(center.position);cam.quaternion.copy(center.quaternion)
    cam.translateX(i?.032:-.032);cam.fov=82;cam.updateProjectionMatrix();cam.updateMatrixWorld()
   }
   bind()
   if(!dive88.render(true))daylightPass(s)
  }
  view=null;res.copy(full);renderer.setRenderTarget(null)
  if(!session){renderer.setScissorTest(false);renderer.setViewport(0,0,full.x/renderer.getPixelRatio(),full.y/renderer.getPixelRatio())}
  cam.copy(center,false)
 }
 function finish(){
  cam.position.copy(base.position);cam.quaternion.copy(base.quaternion);cam.updateMatrixWorld()
  if(mode==='end'&&session)close()
 }
 const flyby=makeFlyby102()
 return {next,begin,track,bind,stereo,finish,get active(){return state()},get native(){return !!session},get eyeSize(){return view?size:null}}
})()
// Debris motion is relative to the vehicle path, never to an individual eye or headset turn.
function makeFlyby102(normal=false){
 const root=group(scene),axis=V(),a=V(),b=V(),d=V(),forward=V(0,0,1)
 root.visible=false
 const cues=[[656,687,0,-1],[1080,1102,0,1],[1690,1710,0,-1],[1701,1722,2,1],[1761,1782,2,-1],[2327,2345,1,1],[2580,2605,1,-1],[2675,2694,1,1],[2720,2743,1,-1],[2880,2895,1,1],[3102,3119,2,-1],[3298,3312,0,1],[3310,3328,0,-1],[3653,3665,2,1],[3665,3681,2,-1],[3911,3925,2,1]]
 const materials=[0x86e8ff,0xffe45f,0xff531e].map((c,i)=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i===0?.27:1.55,roughness:.31,flatShading:true}))
 if(normal)materials[0]=iceSkin;const shapes=[normal?fracture107():new T.OctahedronGeometry(1,0),new T.SphereGeometry(1,12,8),new T.DodecahedronGeometry(1)]
 const body=mesh(root,shapes[0],materials[0]),core=mesh(root,shapes[1],new T.MeshBasicMaterial({color:0xfffee2}))
 const tails=[0,1,2].map(i=>mesh(root,new T.ConeGeometry(1,1,8).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending})))
 let prev=-1
 const update=s=>{
  root.visible=false
  for(const [lo,hi,id,side] of cues){
   if(s<lo||s>=hi)continue
   const t=(s-lo)/(hi-lo),u=hill(t),fade=pass35(t,0,.16,.91,1)
   root.visible=true
   a.set(-side*4,id===1?4:2.5,-26);b.set(side*4.1,id===1?-1.18:.36,8)
   axis.subVectors(b,a).normalize()
   root.position.lerpVectors(a,b,u).applyQuaternion(cam.quaternion).add(cam.position)
   root.quaternion.setFromUnitVectors(forward,axis).premultiply(cam.quaternion)
   const r=[.22,.115,.25][id]*fade
   body.geometry=shapes[id];body.material=materials[id];body.scale.set(r,.82*r,r*(id===0?4.7:2))
   body.rotation.set(.1*cos(6*t),.16*sin(t*5),t*7)
   core.visible=id===1;core.scale.set(.078*fade,.078*fade,.44*fade);core.position.z=.09
   for(let i=0;i<3;i++){
    const m=tails[i],l=(id===1?7:3.3)*(1-i*.2)
    m.position.set(i*.08*sin(t*9),i*.085*cos(t*13),-l*.5)
    m.scale.set(r*(1+i*.5),r*(1+i*.5),l);if(normal&&id===0)m.material.color.setHex(0x94eaff);else m.material.color.copy(materials[id].color);m.material.opacity=fade*(.54-i*.18)
   }
   if(prev>=lo&&prev<lo+.63*(hi-lo)&&t>=.63&&mode==='race')spatial34.emit(side*2,.4,-3,id===1?4400:1050,160,.52,.23,true,side*4)
   break
  }
  prev=s
 }
 update.hide=()=>{root.visible=false;prev=-1}
 return update
}

function fracture107(){
 const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const k=.78+.18*sin(3*x+7*y+5*z)+.08*cos(11*y-13*z)
  p.setXYZ(i,x*k+.19*z,y*k-.11*x,Math.min(.61,z*k*1.39))
 }
 g.computeVertexNormals()
 return g
}
// Only the flat-screen attraction uses this timeline. Input, story and headset views stay independent.
function regular107(){return flying34&&!vr102.active&&(mode==='race'||mode==='pause')}
