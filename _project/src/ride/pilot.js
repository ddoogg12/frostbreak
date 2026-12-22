const pilot87=(()=>{
 const rig=group(cab),hands=[],bands=[],shade=new T.Color(0xb6efff),coal=new T.Color(0x1c1112)
 const material=(hex,part,metal=.1)=>{
  const m=new T.MeshStandardMaterial({color:hex,roughness:.54,metalness:metal})
  bands.push([m,m.color.clone(),part]);return m
 }
 // Fit synthetic leather over a chain of finger bones. Each ring has two
 // influences at bends so the material stays continuous in an open/closed grip.
 const weave93=(()=>{
  const size=256,texels=new Uint8Array(size*size*4)
  let r=571
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
   r=(Math.imul(1664525,r)+1013904223)>>>0
   const cross=cos((i+j)*PI/4)*sin((i-j)*PI/4),c=(j*size+i)*4
   const h=162+65*(r/4294967296-.5)+28*cross+19*sin(i*PI/16)*sin(j*PI/16)+15*cos(PI*(j-i)/8)+9*cos(i*PI/16+j*PI/32)
   texels[c]=texels[c+1]=texels[c+2]=h;texels[c+3]=255
  }
  const t=new T.DataTexture(texels,size,size)
  t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true
  t.minFilter=T.LinearMipMapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true
  return t
 })()
 function leather93(color,delay,relief){
  const m=material(color,delay,.045)
  m.vertexColors=true;m.map=weave93;m.bumpMap=weave93;m.bumpScale=relief
  return m
 }
 const hide93=leather93(0x3b5368,.28,.00153),cloth93=leather93(0x243e58,.71,.00165)
 const edge=new T.MeshStandardMaterial({color:0x7ce6e0,roughness:.4,metalness:.25,emissive:0x2da89c})
 const blend93=(x,y,p)=>x+(y-x)*p
 const bell93=(d,w)=>Math.exp(-(d*d)/(w*w))
 const rounded93=x=>Math.sign(x)*Math.pow(Math.abs(x),.72)
 function builder93(){
  const vertices=[],triangles=[],rgb=[],uv=[],index=[],weight=[],loops=[]
  function surface(n,m,point,closed=false){
   const base=vertices.length/3;if(closed)for(let j=0;j<=n;j++)loops.push([base+j*(m+1),base+j*(m+1)+m])
   for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){
    const [x,y,z,r,g,b,a=0,l=0,f=0,v=j/n]=point(j/n,i/m,j,i)
    vertices.push(x,y,z);rgb.push(r,g,b);uv.push(i/m,v)
    index.push(a,l,0,0);weight.push(1-f,f,0,0)
    if(j<n&&i<m){
     const h=base+j*(m+1)+i
     triangles.push(h,h+m+1,h+1,h+1,h+m+1,h+m+2)
    }
   }
  }
  function geometry(bones){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
   if(bones){
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(index,4))
    g.setAttribute('skinWeight',new T.Float32BufferAttribute(weight,4))
   }
   g.setIndex(triangles);g.computeVertexNormals()
   // The UV seam is doubled, but it should never interrupt specular light.
   const p=g.attributes.position,n=g.attributes.normal,c=g.attributes.color
   const v=V(),w=V()
   for(const [a,b] of loops){
    v.fromBufferAttribute(n,a).add(w.fromBufferAttribute(n,b)).normalize()
    n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)
   }
   if(bones)for(let i=0;i<p.count;i++){
    // Share the local light field across the metacarpals and finger roots.
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    if(z>-.041||z<-.167||y<.005)continue
    const a=hill((y-.005)/.026)*hill((-z-.041)/.036)*(1-hill((-z-.112)/.053))
    v.fromBufferAttribute(n,i)
    w.set(.23*x/.11+.12*sin(108*x),1,-.047).normalize()
    v.lerp(w,.988*a).normalize();n.setXYZ(i,v.x,v.y,v.z)
    const tone=.82+.116*cos(x*109+PI)
    c.setXYZ(i,blend93(c.getX(i),tone*.874,.78*a),blend93(c.getY(i),tone,.78*a),blend93(c.getZ(i),tone*1.044,.78*a))
   }
   return g
  }
  return {surface,geometry}
 }
 // Anatomical length, radius, point of insertion and distance to each fold.
 function make93(k,palm,arm){
  const hand=builder93(),coat=builder93(),fingers=[],bones=[new T.Bone()]
  const links=[.433,.752]
  function digit(j){
   const thumb=j===4
   const x=thumb?-k*.083:k*[-.084,-.026,.032,.085][j]
   const y=thumb?-.022:[.009,.011,.009,.004][j]
   const z=thumb?.027:[-.082,-.091,-.083,-.058][j]
   const L=[.204,.224,.202,.144,.157][j],R=[.031,.032,.0305,.025,.039][j]
   const first=bones.length,chain=[]
   for(let i=0;i<3;i++){
    const b=new T.Bone()
    b.name='RideGlove'+(k>0?'R':'L')+'_'+j+'_'+i
    if(i===0)b.position.set(x,y,z)
    else b.position.z=-L*(links[i-1]-(i===1?0:links[0]))
    ;(i?chain[i-1]:bones[0]).add(b);bones.push(b);chain.push(b)
   }
   hand.surface(32,18,(u,v)=>{
    const t=u*1.169-.169,a=v*2*PI,cy=rounded93(sin(a)),cx=rounded93(cos(a))
    const back=Math.max(cy,0),front=Math.max(-cy,0)
    const bend=bell93(t-.435,.065)+.79*bell93(t-.748,.057)
    const fold=bell93(t-.427,.025)+bell93(t-.746,.021)
    const tip=Math.sqrt(Math.max(.00002,1-clamp((t-.82)/.18)**2))
    const r=R*tip*(1-.269*t+.032*bend+.051*bell93(t-.83,.115))
    const web=thumb?0:1-hill((t+.054)/.30),base=.26+.74*hill((t+.168)/.174),ry=r*base*(.997+.089*back*bend-.17*fold*front+.041*web)
    const seam=bell93(cy-.14,.105)
    const panel=back*back*(.51+.66*bell93(t-.285,.206)+.27*bell93(t-.645,.159))
    const fade=clamp((t+.16)/.27)
    let h=(.36+.64*fade)*(.47+.52*panel+.09*front)*(1-.27*fold-.37*seam-.27*bend*front)
    const seam2=bell93(cy-.41,.12)*(.65+.35*Math.sign(sin(104*t)))
    const patch=back*bell93(t-.21,.17)
    h*=.79+.076*sin(26*t+1.7*cx)+.58*seam2+.43*patch+.23*back*bell93(t-.58,.054)
    const nearest=t<.59?0:1,s=hill((t-links[nearest]+.105)/.21)
    const bridge=1-hill((t+.079)/.365)
    const rx=r*base*(1-.043*web)
    h=blend93(h,.65+.17*back,web)
    return [x*(.91+.09*base)+cx*rx,y+cy*ry-.004*t*t,z-L*t,h*.87,h,h*1.04,first+nearest,bridge>0?0:first+nearest+1,bridge>0?bridge:s,t*1.24]
   },true)
   return chain
  }
  for(let j=0;j<4;j++)fingers.push(digit(j))
  const thumb=digit(4)
  hand.surface(30,48,(u,v)=>{
   const a=2*PI*v,cx=rounded93(cos(a)),cy=rounded93(sin(a)),ac=Math.abs(cx)
   const pad=bell93(u-.54,.17),cap=Math.sqrt(Math.max(.001,1-clamp((u-.79)/.21)**2-clamp((.216-u)/.215)**2))
   const width=.078+.044*hill(u/.69)-.005*hill((u-.75)/.25)
   const ridges=.5+.5*cos(4.21*PI*cx+PI)
   const tendons=bell93(u-.73,.19)*ridges
   const z=.178-.301*u+.017*ac*ac*u+k*.011*cx*u
   const dorsal=hill(cy/.54)
   const stitch=bell93(u-.364-.092*ac,.019)*dorsal
   const vent=bell93(u-.613-.043*ac,.017)*dorsal
   const seam=bell93(ac-.813-.09*(1-u),.045)*dorsal
   const h=(.065-.023*hill((u-.25)/.6)+.007*tendons*dorsal+.004*pad+.002*stitch-.001*vent)*cap
   const light=(.44+.35*dorsal+.31*tendons+.11*pad)*(1-.45*seam-.31*vent-.17*bell93(u-.91,.068))
   return [cx*width*cap,cy*h,z,light*.84+.31*stitch,light+.28*stitch,light+.27*stitch,0,0,0,u*.59]
  },true)
  // Flatlock stitching and reinforced dorsal panel, part of the skin.
  function inset93(x,z,d){
   const u=clamp((.178-z)/.301)
   const a=Math.min(.99,Math.abs(x)/(.078+.044*hill(u/.69)))
   const y=(.065-.023*hill((u-.25)/.6)+.004*bell93(u-.54,.17))*Math.pow(1-Math.pow(a,2/.72),.36)
   return [x,y+d,z]
  }
  hand.surface(16,23,(u,v)=>{
   const x=(.5-v)*(.123+.04*u),z=.095-u*(.112-.022*Math.abs(v-.5)*2)-.024*Math.abs(v-.5)
   const edge=Math.min(1-u,u,v,1-v)
   const lift=-.009+.022*hill(edge/.12)
   const [a,b,c]=inset93(x,z,lift)
   const stripe=bell93(edge-.087,.028),sew=.28+.72*Math.max(0,cos(PI*13*(u+v)))
   const shade=.34+.44*hill(edge/.14)-.29*stripe+.094*cos(5*PI*v)+.13*sin(22*PI*v)
   return [a,b,c,shade*.82+.24*stripe*sew,shade+.29*stripe*sew,shade+.23*stripe*sew,0,0,0,u*.51]
  })
  for(const flank of [-1,1]){
   for(let j=0;j<9;j++)hand.surface(1,1,(u,v)=>{
    const z=.073-.0094*j-u*.0063
    const x=flank*(.047+.00153*j)-.0023*v
    const [a,b,c]=inset93(x,z,.0149)
    return [a,b,c,2.74,2.49,2.17]
   })
  }
  const glove=new T.SkinnedMesh(hand.geometry(true),hide93)
  glove.name='RideGlove93';glove.frustumCulled=false
  glove.add(bones[0]);palm.add(glove);glove.bind(new T.Skeleton(bones))
  // Gathered fabric over the wrist and sleeve instead of cylinder joints.
  coat.surface(53,28,(u,v)=>{
   const y=.73*u-.043,a=2*PI*v
   const pleat=(.0061*sin(69*y+sin(a*3+.4))+.0033*cos(112*y+sin(3*a-6*y)))*hill((y-.122)/.061)
   const band=hill((y-.037)/.016)*(1-hill((y-.119)/.015))
   const rim=bell93(y-.034,.011)+bell93(y-.126,.009)
   const stripe=bell93(Math.abs(sin(a+.49))-.19,.094)
   const radius=(.072+.064*hill(y/.57)+.016*band-.003*rim+pleat+.0019*cos(7*a+y*8))*(.01+.99*hill(u/.121))
   const light=(.62+.62*band+.76*stripe-.3*rim+pleat*20)*(.5+.5*hill(y/.143))
   return [cos(a)*radius,y,sin(a)*radius*.93,light*.85,light,light,0,0,0,u*1.65]
  },true)
  mesh(arm,coat.geometry(false),cloth93)
  const stripe=new T.CylinderGeometry(.0985,.098,.0058,32,1,true)
  const trim=mesh(arm,stripe,edge,0,.103,0);trim.scale.z=.93
  const stripe93=new T.BufferGeometry()
  const marks=[],cells=[]
  for(let i=0;i<=12;i++)for(let j=0;j<=1;j++){
   const x=(i-6)*.0064,z=.057-.33*Math.abs(x)+j*(.0034+.0015*(1-Math.abs(i-6)/6))
   marks.push(...inset93(x,z,.0157))
   const n=i*2
   if(i<12&&j===0)cells.push(n,n+1,n+2,n+1,n+3,n+2)
  }
  stripe93.setAttribute('position',new T.Float32BufferAttribute(marks,3));stripe93.setIndex(cells);stripe93.computeVertexNormals()
  mesh(palm,stripe93,edge)
  return {thumb,fingers}
 }
 const haze=document.createElement('canvas');haze.width=haze.height=96
 const ctx=haze.getContext('2d'),gradient=ctx.createRadialGradient(48,48,1,48,48,46)
 gradient.addColorStop(0,'#dfdfdfdd');gradient.addColorStop(.55,'#bebebe66');gradient.addColorStop(1,'#99999900')
 ctx.fillStyle=gradient;ctx.fillRect(0,0,96,96)
 const fogMap=new T.CanvasTexture(haze)
 for(const k of [-1,1]){
  const palm=group(rig),arm=group(rig),{thumb,fingers}=make93(k,palm,arm)
  const smoke=Array.from({length:6},()=>{const p=new T.Sprite(new T.SpriteMaterial({map:fogMap,transparent:true,depthWrite:false,color:0x766964}));rig.add(p);return p})
  hands.push({k,palm,fingers,arm,thumb,smoke})
 }
 let fly,wing,flame,air,prev=-1,prior=-1,beat=0,breath=0,fear=0,hot=0,chill=0,iceClock=-1,q=-1
 const core=new T.Quaternion(),local=V(),axisY=V(0,1,0)
 function watch(node,w){
  if(!node||w<=0)return 0
  local.copy(cam.position);node.worldToLocal(local)
  const pan=clamp(Math.atan2(local.x,Math.max(.001,local.z)),-.45,.45)
  const tilt=clamp(Math.atan2(local.y,Math.hypot(local.x,local.z)),-.32,.32)
  node.rotateY(.73*pan*w);node.rotateX(-.68*tilt*w)
  return pan*w
 }
 function rescue(b,fins,mat){
  fly=group(scene);fly.visible=false;fly.userData.reflectionSkip35=true;fly.add(b.node)
  b.node.visible=true;b.node.scale.setScalar(1);air=b.air
  wing=fins.map(f=>{const clone=f.clone(true);fly.add(clone);return clone})
  flame=mat.uniforms;primer39.add(fly)
 }
 function clear(){if(fly)fly.visible=false}
 function reset(){clear();prev=prior=-1;beat=breath=fear=hot=chill=0;iceClock=q=-1}
 const W=pass35
 function run(s,t){
  iceClock=t;q=epoch76<0?-1:harbourClock80(time-epoch76)
  const before=a=>prev>=0&&prev<a&&s>=a
  const sound=spatial34.emit
  const cold=s>953&&s<998
  chill=cold?(t<0?.12*hill((s-953)/20):hill((t+.12)/.96)*(1-hill((t-1.86)/.68))):0
  hot=W(s,1759,1776,1799,1855)+W(s,3905,3921,3952,4025)
  const danger=Math.max(W(s,2029,2061,2202,2238),W(s,906,960,1012,1110),W(s,1711,1760,1814,1852),W(s,2290,2338,2368,2414),W(s,3835,3903,3960,4003),W(q,10.8,12.3,13.35,14.9),W(q,17.1,18.85,22,24.5))
  const now=time+(s>=973&&s<=987&&t>=0?Math.min(t,2.62):s>987?2.62:0)
  const dt=clamp(now-prior,0,.12);prior=now
  if(mode==='race'&&count<=0){
   fear+=(danger-fear)*(1-Math.exp(-dt*4))
   if(fear>.08){
    const old=beat;beat+=dt*(1.1+fear*.87);breath+=dt*(.38+.26*fear)
    if(beat>=1){beat-=1;sound(0,-.65,-1,103,41,.225,.13*fear)}
    else if(old<.32&&beat>=.32)sound(0,-.65,-1,82,40,.17,.088*fear)
    if(breath>=1){breath-=1;sound(-.15,0,-1,510,1650,.64,.123*fear,true)}
    else if(breath-dt*(.38+.26*fear)<.42&&breath>=.42)sound(.15,0,-1,1270,330,.74,.115*fear,true)
   }
   if(before(986))sound(3,3,-4,2390,240,.83,.38,true,-3)
   if(before(996)){sound(0,-2,-1,105,31,.61,.32);sound(-5,-1,-3,440,4200,1.16,.56,true,5)}
   if(before(1020)||before(2374)||before(3959))sound(0,-1,-1,390,76,.15,.33,true)
  }
  prev=s
  if(s>976&&s<1068&&fly){
   const scoop=W(s,976,994,996,1015),lift=W(s,994,1007,1010,1032)
   cam.position.y+=4.6*W(s,976,983,984,991)-6.3*scoop+7.3*lift
   cam.rotateX(-.36*scoop+.18*lift);cam.rotateZ(-.19*scoop+.16*lift)
   cam.fov+=8*scoop;flightBlend=Math.min(flightBlend,.25)
   const enter=hill((s-977)/19),out=hill((s-1020)/45)
   fly.visible=true
   fly.position.set(21*(1-enter)-24*out,-11+7.6*enter+9*out+.42*sin(time*5),-14+6*enter-31*out).applyQuaternion(cam.quaternion).add(cam.position)
   fly.quaternion.copy(cam.quaternion);fly.rotateY(PI-.85*(1-enter)+.64*out)
   fly.rotateZ(-.54*(1-enter)+.33*out+.09*sin(time*5))
   fly.scale.setScalar(.92*hill((s-976)/7)*(1-hill((s-1051)/17)))
   air.t.value=time;air.shock.value=.62*lift
   flame.t.value=time;flame.blow.value=lift*.29;flame.spanAge.value=5
   for(let i=0;i<2;i++)wing[i].rotation.z=(i?1:-1)*(.28*sin(time*5)-.19*lift)
   zoneLabel.textContent=s<994?'빙결 해제　 /　 추락':s<1023?'마르코　 /　 긴급 구출':'불사조　 /　 빙벽 탈출'
  }
  if(q>11.3&&q<14.05)zoneLabel.textContent='흰수염　 /　 장도 방어'
  const reflex=W(s,966,973,974,985)* (t<0?1:1-hill((t-.12)/.69))+W(s,2336,2343,2344,2351)+W(q,18.68,18.93,19,19.32)
  cam.rotateX(-.077*reflex);cam.rotateZ(.056*reflex+.003*fear*sin(breath*2*PI))
 }
 function pose(auto,s){
  rig.visible=auto
  for(const o of api.original)o.visible=!auto
  if(!auto)return
  const t=iceClock,fit=clamp(eye.aspect*.78,.34,1)
  for(const [mat,base,delay] of bands){
   const cold=hill((chill-delay)*5),burn=hill((hot-delay*.78)*3.3)
   mat.color.copy(base).lerp(shade,.94*cold).lerp(coal,burn)
   mat.emissive.setRGB(.061*burn+.06*cold,.011*burn+.29*cold,.48*cold)
   mat.roughness=.57-.36*cold+.25*burn
  }
  edge.color.setHex(hot>.24?0xf78524:0x66fff4);edge.emissive.setHex(hot>.24?0xdc6a14:0x2da89c)
  for(const {palm,arm,thumb,k,fingers,smoke} of hands){
   const z=s-(k>0?1.18:0),hold=s>=973&&s<986&&t>=0
   const defend=Math.max(hold?(1-.46*hill((t-.15)/.52))*(1-hill((t-1.81)/.67)):s<973?W(z,961,972,973,982):0,W(z,2333,2343,2345,2364),W(z,1760,1773,1781,1793),W(z,3904,3916,3923,3932),W(q,11.82,12.5,12.63,13.13),W(q,18.57,18.92,19.07,19.68),W(z,2737,2743,2745,2753)*.48)
   const loose=Math.max(.72*W(z,2050,2063,2067,2085),.86*W(z,2141,2157,2176,2207),W(z,975,989,996,1018),W(z,1779,1793,1812,1836),W(z,3921,3932,3947,3960),W(q,7.08,7.54,7.94,8.44),W(q,18.99,19.46,20.23,20.96))
   const a=1-(1-defend)*(1-loose),lead=k<0?1:.73
   const tremor=.009*a*(1-chill)*sin(time*33+k)
   palm.position.copy(dash.localToWorld(local.set(k*.748,-.384,-.937)))
   palm.quaternion.copy(dash.quaternion);palm.rotateZ(k*.16)
   if(a>0){
    const f=defend/(loose+defend+.00001)
    const dx=k*(.465+.055*sin(time*4+k)-.23*f*lead)
    const dy=-.135+.055*sin(time*5+k)+f*(k<0?.18:.044)
    palm.position.lerp(local.set(dx*fit,dy+tremor,-.826-.055*k*f),a)
    core.setFromEuler(new T.Euler(.94+.36*f,-k*(.26+.43*f),k*(.36+.5*f),'ZXY'))
    palm.quaternion.slerp(core,a)
   }
   // Distance and scene clocks keep the reflex independent of frame rate.
   // The wrist yields first, then recovers with a smaller counter-movement.
   function burst(t){
    if(t<0||t>.92)return 0
    return Math.exp(-6.2*t)*Math.sin(16.4*t)*1.65
   }
   const offset=k>0?.032:0
   const shock=burst(q-18.84-offset)+.81*burst(q-12.48-offset)
    +.79*burst((z-2341)/26-offset)+.82*burst((z-1772)/27-offset)
    +.88*burst((z-3915)/16-offset)+.51*burst((z-2155)/28-offset)
    +.49*burst((z-2060)/34-offset)+.68*burst((z-2742)/24-offset)
    +.51*burst(q-7.4-offset)
   const drift=(1-.97*chill)*a
   const slip=drift*(.019*sin(time*2.33+.73*k)+.011*sin(3.9*time+1.61*k))
   const yield93=shock*drift
   // Project gravity into the cockpit as the horizon rolls.
   const tip93=(s>2136&&s<2210)?dive88.roll:0
   const bank93=drift*sin(tip93),rise93=drift*(1-cos(tip93))*.5
   palm.position.x+=fit*(-.053*bank93+.021*k*rise93)
   palm.position.y+=fit*(.042*rise93+.033*k*bank93)
   palm.rotateZ(-.136*bank93+.051*k*rise93)
   palm.position.x+=k*fit*(.055*yield93+.44*slip)
   palm.position.y+=fit*(-.058*yield93+.37*slip)
   palm.position.z+=fit*(.086*yield93+.91*slip)
   palm.rotateX(.182*yield93+.86*slip)
   palm.rotateY(k*(.122*yield93+.76*slip)+.056*drift)
   palm.rotateZ(k*(-.1*yield93+.45*slip))
   palm.scale.setScalar(fit);arm.scale.setScalar(fit)
   arm.position.copy(local.set(.004*k,-.008,.109).multiplyScalar(fit).applyQuaternion(palm.quaternion).add(palm.position))
   local.set(k*(.232+.208*a-.068*yield93),-.36-.23*a+.047*yield93,.55-.23*a-.03*yield93).normalize()
   arm.quaternion.setFromUnitVectors(axisY,local)
   const open93=hill((a-.05)/.81)
   thumb[0].rotation.set(-.94+.69*open93-.13*yield93,k*(2.43-1.355*open93+.035*yield93),k*.18*open93,'YXZ')
   thumb[1].rotation.x=-.61+.39*open93-.12*yield93
   thumb[2].rotation.x=-.92+.71*open93+.125*yield93
   for(let j=0;j<4;j++){
    const extend=hill((a-.044*j)/.79)
    const chain=fingers[j]
    const flex=(.082+.044*j+.038*sin(6*time+.89*j+.4*k)+(j===3?.042:0))*(1-.68*chill)
    const spread=(j-1.3)*(.146+.045*loose+.018*sin(time*4+k+.5*j))+.056*yield93*(j-1.5)+(j===3?.075:0)
    chain[0].rotation.order='YXZ'
    chain[0].rotation.y=-k*extend*spread
    chain[0].rotation.z=-.041*k*(j-1.5)*extend
    for(let h=0;h<3;h++){
     const grip=h===0?.904+.06*j:h===1?.996:.717
     const load=(h===0?-.194:h===1?.282:.174)*yield93*(.9+.06*j)
     const bend=flex*(h===1?1.45:h===2?.64:.81)+.074*rise93+.022*k*bank93
     chain[h].rotation.x=-blend93(grip,bend,extend)-load
    }
   }
   for(let j=0;j<smoke.length;j++){
    const m=smoke[j],u=(time*1.66+j/6)%1
    m.visible=hot>.12;if(!m.visible)continue
    m.position.copy(palm.position).add(local.set(.07*sin(6*u+j),.077+u*.42,.106+.066*u))
    m.scale.setScalar(.066+.24*u);m.material.opacity=.46*hot*sin(u*PI)
   }
  }
 }
 const api={original:[],watch,rescue,pose,reset,run,clear};return api
})()

const bellRide=(v,w)=>Math.exp(-(v*v)/(w*w));
// The instrument is a real face behind the tick marks. Bake the lettering once.
const instrument39=(()=>{
 const dial=document.createElement('canvas');dial.width=dial.height=512
 const c=dial.getContext('2d'),tau=PI*2
 c.translate(256,256)
 const metal=c.createRadialGradient(-44,-115,0,0,0,253)
 metal.addColorStop(0,'#325262');metal.addColorStop(.55,'#0b2130');metal.addColorStop(1,'#030815')
 c.fillStyle=metal;c.fillRect(-256,-256,512,512)
 c.strokeStyle='#637f88';c.lineWidth=4;c.beginPath();c.arc(0,0,241,0,tau);c.stroke()
 for(let i=-36;i<=36;i++){
 c.save();c.rotate(i*.035);c.fillStyle=Math.abs(i)>28?'#ff9a42':'#baf7ff';c.fillRect(-1.1,-211,2.2,i%4?6:13);c.restore()
 }
 c.textAlign='center';c.textBaseline='middle'
 c.font='bold 23px Arial';c.fillStyle='#c9fcff'
 for(let i=-3;i<=3;i++){c.save();c.rotate(i*.35);c.fillText(String((i+3)*50),0,-179);c.restore()}
 c.font='bold 17px Arial';c.fillStyle='#76c8d7';c.fillText('KM/H',0,-105)
 const glass=c.createLinearGradient(0,-205,0,-10)
 glass.addColorStop(0,'rgba(180,251,255,.21)');glass.addColorStop(1,'rgba(133,177,218,0)')
 c.fillStyle=glass;c.beginPath();c.arc(0,0,225,PI,2*PI);c.quadraticCurveTo(0,-161,-225,0);c.fill()
 const faceTex=new T.CanvasTexture(dial);faceTex.colorSpace=T.SRGBColorSpace
 const face=panelRide(new T.CircleGeometry(.213,48),new T.MeshBasicMaterial({map:faceTex}),0,-.68,-1.018,0)
 const needle=part(dash,0,-.68,-1.013)
 let tip=mesh(needle,new T.ConeGeometry(.009,.162,7),new T.MeshBasicMaterial({color:0xff7034}),0,.081,0)
 let chrome=new T.MeshStandardMaterial({color:0x6a8295,roughness:.28,metalness:.52})
 panelRide(new T.TorusGeometry(.221,.009,6,48),chrome,0,-.68,-1.03,0)
 const status=[]
 for(let k of [-1,1]){
 let rail=part(dash,.339*k,-.629,-1.059)
 rail.rotation.z=k*.38
 let vent=mesh(rail,cube,rubberRide,0,0,0);vent.scale.set(.19,.042,.01)
 for(let n=0;n<6;n++){
 let o=mesh(rail,cube,ledRide,k*(n-2.5)*.028,.001,.008)
 o.scale.set(.019,.022,.004)
 status.push(o)
 }
 for(const f of [-1,1]){
 let bolt=mesh(rail,new T.CylinderGeometry(.008,.008,.005,6),chrome,.11*f,0,.012);bolt.rotation.x=PI/2
 }
 }
 const red=new T.MeshBasicMaterial({color:0xff6c39}),dark=new T.MeshBasicMaterial({color:0x17313c})
 const bank=new T.Euler(0,0,0,'YXZ')
 let prevS=-100,prevT=-100,rate=0,lean=0,load=0
 return (hot,kick)=>{
 const s=me.s,t=hot?filmTime:time,dt=t-prevT,auto=flying34&&!hot
 if(dt===0&&auto&&s===prevS){dash.rotation.z=lean;dash.position.x=-.28*lean;dash.position.y+=load;return}
 const reset=dt<0||dt>.16||Math.abs(s-prevS)>13||!auto
 const alpha=reset?1:1-Math.exp(-12*Math.max(.001,dt))
 bank.setFromQuaternion(cam.quaternion,'YXZ')
 const pitch=auto?clamp(bank.x,-.7,.7):0
 const turn=auto?clamp(bank.z,-.55,.55):0
 const speed=me.v*3.6
 rate+=alpha*(speed-rate)
 lean+=alpha*((auto?-.22*turn-.0013*me.dx:-me.dx*.005)-lean)
 load+=alpha*((.015+.035*pitch+.02*Math.abs(turn))*(auto?1:0)-load)
 dash.position.y+=load;dash.rotation.z=lean
 dash.rotation.y=auto?lean*.29:0
 dash.position.x=auto?-.28*lean:0
 needle.rotation.z=1.05-clamp(rate/300)*2.1+.006*sin(t*61)
 const heat=auto&&(Math.abs(s-1768)<24||s>3210)
 for(let j=0;j<status.length;j++)status[j].material=(j%6)<2+clamp(rate/215)*4?(heat?red:ledRide):dark
 prevS=s;prevT=t
 }
})()

// A ride clock independent of race distance. Do not replay crossing triggers on recoil.
// Final inertial pass in the flight frame, before the rider looks around.
// Separate clocks keep the physical beats aligned through slow time and pause.
const flight101=(()=>{
 const gentle=matchMedia('(prefers-reduced-motion: reduce)')
 let back,x,y,pitch,bank,yaw,lens
 function hit(t,strength,side){
  if(t<0||t>1.05)return
  // Rapid compression followed by a small, damped overshoot.
  const impulse=pass35(t,0,.116,.142,.56)-.11*pass35(t,.42,.62,.64,.96)
  const lag=pass35(t,.045,.203,.217,.64)-.23*pass35(t,.49,.71,.73,1.05)
  const force=strength*impulse,head=strength*lag
  back+=force;x+=side*force*.13;y+=.17*force-.075*head
  pitch+=.021*head-.011*force;bank+=side*(.023*head-.008*force)
  lens+=.83*force-.35*head
 }
 function slip(u,dx,dy){
  if(u<=0||u>=1)return
  const w=pass35(u,0,.41,.47,1),roll=pass35(u,0,.27,.32,.64)-.53*pass35(u,.47,.73,.77,1)
  x+=dx*w;y+=dy*w;bank-=dx*roll*.093;yaw+=dx*(.034*w-.019*roll)
  pitch+=dy*(.049*roll-.026*w);lens+=2.4*w
 }
 return (s,freeze)=>{
  back=x=y=pitch=bank=yaw=lens=0
  const q=epoch76<0?-1:harbourClock80(time-epoch76),deck=benStart<0?-1:time-benStart
  if(q>=0){
   hit(q-7.12,2.4,-1);hit(q-18.87,2.8,1);hit(q-20.87,3.3,-1)
   slip((q-21.13)/.72,1.55,-.68);slip((q-21.57)/.91,-1.83,.85)
  }else{
   hit((s-674)/30,2.3,1);hit(freeze,1.4,-1)
   slip((s-1062)/38,1.8,-.58);slip((s-1090)/44,-2.2,1.1)
   hit((s-1685)/30,8.7,-1)
   slip((s-1697)/25,1.35,-.44);slip((s-1710)/28,-1.54,-.85)
   hit((s-1774)/30,2.3,-1);hit((s-2343.5)/12,1.3,1)
   hit((s-2742)/8,1.8,1);hit((s-2892)/10,2.85,-1)
   hit(deck-14.77,3.5,-1);slip((deck-15.05)/.89,1.66,-.72)
   hit((s-3299)/16,3.95,1);slip((s-3304)/17,-1.5,-.63);slip((s-3316)/21,1.93,.82)
   hit((s-3651)/10,3.7,-1);slip((s-3656)/13,1.32,-.72);slip((s-3666)/20,-2.25,.7)
   hit((s-3922)/30,2.8,-1)
  }
  const k=gentle.matches?.22:1
  if(s<900&&freeze<0){
   const glide=pass35(s,0,32,840,900)
   x+=glide*.39*sin(s*.035);y+=glide*.18*sin(s*.057);bank+=glide*.031*cos(s*.035)
  }
  cam.translateZ(k*back);cam.translateX(k*x);cam.translateY(k*y)
  cam.rotateY(k*yaw);cam.rotateX(k*pitch);cam.rotateZ(k*bank)
  if(lens)cam.fov+=k*clamp(lens,-3,Math.max(0,117-cam.fov))
 }
})()

