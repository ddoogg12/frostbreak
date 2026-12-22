 // Blender local rotations, sampled at 10 Hz with quaternion interpolation.
 const release156=(()=>{
  const data=new Int16Array(decode127(ASSET("release156")).buffer)
  const nodes=['spine','teachneck','cloak','teachface','teachjaw','shoulder-1','elbow-1','palm-1','shoulder1','elbow1','palm1','digit-1_0','digit-1_1','digit-1_2','digit-1_3','digit1_0','digit1_1','digit1_2','digit1_3']
  const stride=4*nodes.length,next=new T.Quaternion()
  return u=>{
   const x=clamp((u-12)*10,0,270),i=Math.min(269,Math.floor(x))
   for(let j=0;j<nodes.length;j++){
    const a=i*stride+4*j
    players[nodes[j]].quaternion.fromArray(data,a).normalize().slerp(next.fromArray(data,a+stride).normalize(),x-i)
   }
   const lift=hill((u-26.93)/.52)*(1-hill((u-32.36)/1.82))
   players.teachjaw.position.y-=.27*lift
  }
 })()
