const ride107=(()=>{
 const calm=matchMedia('(prefers-reduced-motion: reduce)'),grade=new T.Vector4(),w=pass35
 const world=group(scene),local=group(world),fleet=group(world)
 world.visible=false;world.userData.reflectionSkip35=true
 const heat=V(),sunset=V(1,.3,.055),cool=V(.15,.6,1),gold=V(1,.83,.22)
 const pulse=(t,p,width)=>Math.exp(-(((t-p)/width)**2))
 let last=-1,lastQ=-1,slow=0,quality=0,pressure=0,weight=0,force=0,wasOn=false
 const reset=()=>{near.hide();world.visible=false;grade.set(0,0,0,0);key107.value.set(0,0,0,0);last=lastQ=-1;weight=force=slow=quality=pressure=0;wasOn=false}
 // Ease into a short crest. Keep the dive itself fast and retain water-contact stations.
 function rate(s){
  if(calm.matches)return 1
  return 1-.55*w(s,2026,2036,2040,2049)-.53*w(s,2165,2177,2184,2196)
   +.12*w(s,2048,2053,2058,2069)+.17*w(s,2196,2203,2213,2224)
 }
 const hits=[[674,30,2.8,1],[1685,30,2.65,-1],[1774,30,2.2,1],[2343,12,1.4,1],[2743,9,1.95,-1],[2892,12,3.4,1],[3299,16,2.7,-1],[3651,10,2.5,1],[3922,30,3,-1]]
 // Each entry carries the fragment's side. The head moves toward the clear gap.
 const gaps=[[1073,22,-1,0],[1098,24,1,0],[1706,18,-1,0],[1722,18,1,1],[2352,18,-1,2],[2688,25,1,2],[3109,8,-1,1],[3311,13,1,0],[3325,14,-1,0],[3661,10,-1,1],[3675,15,1,1],[3933,15,-1,3]]
 const quakeGaps=[[21.32,.53,-1,4],[21.8,.68,1,4]]
 const tmp=new T.Object3D()
 const surface=[iceSkin,new T.MeshStandardMaterial({color:0x874325,roughness:.83,flatShading:true}),new T.MeshBasicMaterial({color:0xfff5ae}),new T.MeshStandardMaterial({color:0x8f1c08,emissive:0xff3203,emissiveIntensity:.95}),new T.MeshStandardMaterial({color:0x807873,roughness:.87,flatShading:true})]
 const shapes=[fracture107(),new T.BoxGeometry(),new T.SphereGeometry(1,10,6),new T.DodecahedronGeometry(),new T.IcosahedronGeometry()]
 const debris=new T.InstancedMesh(shapes[0],surface[0],40)
 debris.instanceMatrix.setUsage(T.DynamicDrawUsage);debris.frustumCulled=false;local.add(debris)
 const glint=new T.Sprite(new T.SpriteMaterial({map:cloudMap,color:0xffec76,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));local.add(glint)
 const near=makeFlyby102(true)
 let qt=-1
 function move(s){
  qt=epoch76<0?-1:harbourClock80(time-epoch76)
  const k=calm.matches?.19:1
  let dx=0,dy=0,dz=0,roll=0,pitch=0,yaw=0,zoom=0
  weight=force=pressure=0
  function drop(a,b,c,d,h){
   if(s<a||s>d)return
   const up=w(s,a,b,b+.02,d),tip=hill((s-b)/(c-b)),fall=w(s,b,c,c+1,d),catchup=w(s,c,d-3,d-2,d)
   const float=up*(1-tip),release=up*tip
   weight+=float;force+=fall
   dy+=h*up*(1-.52*tip)-1.15*catchup
   dz+=1.85*float-1.47*release
   pitch+=.116*float-.141*fall+.108*catchup
   roll+=.051*float-.065*fall
   zoom+=-8*float+10*fall-3*catchup
  }
  drop(2022,2039,2051,2057,7.7);drop(2160,2182,2207,2227,11)
  drop(1793,1813,1826,1845,5.1);drop(3112,3129,3141,3155,6.8)
  function shove(t,r,side){
   if(t<0||t>1.15)return
   const body=w(t,0,.134,.159,.67),neck=w(t,.048,.21,.25,.71),settle=w(t,.5,.78,.8,1.15)
   dz+=r*(body-.36*settle);dx+=side*r*.18*(body-settle)
   dy+=r*(.18*body-.23*neck+.14*settle)
   pitch+=.067*neck-.048*settle;roll+=.067*side*(neck-.81*settle)
   zoom+=4.2*body-2.8*settle;pressure=Math.max(pressure,body)
  }
  if(qt<0){
   for(const [at,t,r,side] of hits)shove((s-at)/t,r,side)
   if(benStart>=0)shove(time-benStart-14.78,2.7,-1)
  }else{shove(qt-18.86,3.6,1);shove(qt-20.92,2.5,-1)}
  local.visible=false
  for(const [at,len,side,id] of qt>=0?quakeGaps:gaps){
   const t=((qt>=0?qt:s)-at)/len
   if(t<=-.69||t>=.6)continue
   const pass=w(t,-.45,-.04,.035,.55),bank=w(t,-.48,-.21,-.18,.16)-.68*w(t,.04,.28,.32,.59)
   dx-=side*pass*1.16;dy-=pass*.52;roll+=side*.149*bank
   pitch+=.048*bank;yaw-=side*.051*pass;zoom+=2.8*pass
   if(t<.29)scatter(t,side,id,at)
  }
  // Let the flight rig pass the fragments. Looking around happens later.
  local.position.copy(cam.position);local.quaternion.copy(cam.quaternion)
  if(dy)cam.position.y+=k*dy
  cam.translateZ(k*dz);cam.translateX(k*dx)
  cam.rotateY(k*yaw);cam.rotateZ(k*roll);cam.rotateX(k*pitch)
  cam.fov+=k*clamp(zoom,-10,Math.max(0,119-cam.fov))
  near(s)
 }
 function scatter(t,side,id,at){
  local.visible=debris.visible=true;glint.visible=id===2||id===3
  debris.material=surface[id];debris.geometry=shapes[id];debris.count=phoneMode||quality?21:40
  for(let i=0;i<debris.count;i++){
   const f=i*5.47+at,u=t+(i?.16*sin(f*4):0),large=i===0
   const x=large?side*(.82-3.4*u):sin(f)*(3.7+2.8*u)+side*.44
   const y=large?.43-1.8*u-2*u*u:cos(7*f)*2.8-3*u-6*u*u
   const z=u*31-1.75-(i?.96*cos(f):0)
   const radius=(large?.52:.026+.114*sin(f*5)**6)*w(t,-.69,-.33,.12,.29)
   tmp.position.set(x,y,z)
   tmp.rotation.set(id===2?0:f+u*4,id===2?.16*side:f*.87-u*3,f*2+u*5)
   tmp.scale.set(radius*(id===2?.24:.87),radius*(id===1?.46:.61),radius*[1.84,4.28,5.5,1.13,1.44][id])
   tmp.updateMatrix();debris.setMatrixAt(i,tmp.matrix)
   if(large&&glint.visible){glint.position.copy(tmp.position);glint.scale.setScalar(5*radius);glint.material.color.setHex(id===2?0xffea45:0xff5a0b)}
  }
  debris.instanceMatrix.needsUpdate=true
 }
 // Offshore batteries. Reuse four hulls and a shared pool of smoke and tracer sprites.
 const attacks=[[68,-16,134,1],[344,-63,630,-1],[581,-161,680,1],[942,-188,1078,1],[1288,-45,1389,-1],[1607,58,1778,1],[1906,-9,1971,-1],[2186,5,2277,1],[2510,-87,2623,1],[2850,-5,2953,-1],[3238,-25,3347,-1],[3624,31,3691,1],[3850,34,3951,1]]
 const boats=[]
 for(let i=0;i<4;i++){
  const boat=boats39.make(null,10+i,0,0,0,1)
  boat.rotation.order='YXZ';fleet.add(boat);boats.push(boat)
 }
 const smoke=[],rounds=[]
 for(let i=0;i<12;i++){
  const p=new T.Sprite(new T.SpriteMaterial({map:cloudMap,transparent:true,depthWrite:false,rotation:i*2.2}))
  fleet.add(p);smoke.push(p)
 }
 for(let i=0;i<3;i++){
  const r=mesh(fleet,shapes[2],new T.MeshBasicMaterial({color:0xffdf90}));rounds.push(r)
  const fire=new T.Sprite(new T.SpriteMaterial({map:cloudMap,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:0xff7822}))
  r.add(fire);fire.scale.set(10,10,1)
 }
 function volley(s){
  fleet.visible=false
  for(const [at,x,z,side] of attacks){
   const u=(s-at)/30
   if(u< -2||u>3.1)continue
   fleet.visible=true
   const blend=w(u,-2,-1.04,2.17,3.1)
   for(let j=0;j<4;j++){
    const o=boats[j]
    o.visible=j<2||(!quality&&!phoneMode)
    if(!o.visible)continue
    const m=j%2?-1:1,f=hill((u-.48)/1.9)*(j===0?1:0)
    o.position.set(x+(j%2?side*92:0)+31*Math.floor(j/2),-5.4+.39*sin(time*1.7+j)-f*8-49*(1-blend),-z-55*Math.floor(j/2)-j*6)
    o.scale.setScalar(.8-j*.085)
    o.rotation.set(.06*sin(time*1.7+j)+m*.48*f,1.05+.75*m+.41*j,.045*cos(time+j)-f*.18,'YXZ')
   }
   for(let j=0;j<3;j++){
    const t=u-j*.19+.8,r=rounds[j];r.visible=t>=0&&t<1.31
    if(!r.visible)continue
    const h=t/1.31
    r.position.set(x+side*92*(1-h),6+46*h*(1-h)+j*1.44,-z-6+6*h+j*4-3)
    r.scale.set(2.7,.39,.39);r.rotation.z=side*(2*h-1)*.52
   }
   for(let j=0;j<smoke.length;j++){
    const p=smoke[j],t=u-.51-(j%3)*.19
    p.visible=t>0&&t<2.57
    if(!p.visible)continue
    const f=hill(t/2.57),h=1-hill(t/.68)
    p.position.set(x+5*sin(j*4+t)-t*6,5+t*(6+2*cos(j))+j*.38,-z+cos(j)*7+2)
    p.scale.setScalar((7+13*sin(j)**2+18*f)*hill(t/.21))
    p.material.color.setRGB(.064+2.8*h,.055+.66*h*h,.059+.056*h)
    p.material.opacity=.72*blend*(1-f)
   }
   if(last<at+15.3&&s>=at+15.3&&s-last<5){
    spatial34.emit(-side*16,2,-34,113,28,1.62,.64)
    spatial34.emit(-side*13,1,-29,1200,70,1.27,.6,true)
   }
   return
  }
 }
 function tension(name){
  const s=me.s
  switch(name){
   case 'Ice':return w(s,786,815,958,978)+w(s,1351,1405,1669,1688)
   case 'Light':return w(s,2302,2326,2343,2358)+w(s,3010,3028,3042,3068)
   case 'Phoenix':return w(s,2660,2713,2751,2777)+w(s,2860,2877,2891,2910)
   case 'Marksman':return w(s,2937,2968,3067,3095)
   case 'Lava':return w(s,1420,1470,1644,1685)+w(s,3170,3231,3294,3309)+w(s,3558,3590,3645,3674)+w(qt,14,16.5,19.2,20)
   case 'Quake':return w(qt,5,6.6,7.6,8.6)+w(qt,15,18.1,19.6,20.8)
   default:return w(s,512,540,662,686)
  }
 }
 function update(s,dt,on){
  if(!on){if(wasOn){near.hide();reset()}return}
  wasOn=world.visible=true
  if(last>s||count>0){last=s;lastQ=qt}
  // Hysteresis prevents oscillation between reflection rates.
  if(mode==='race'&&count<=0&&dt>.001){
   slow=clamp(slow+(dt>.024?dt:-dt*.31),0,1)
   if(slow>.36)quality=1
   else if(slow<.04)quality=0
  }
  volley(s)
  const crossing=z=>last>=0&&s-last<5&&last<z&&s>=z
  for(const [at,len,side,id] of qt>=0?quakeGaps:gaps){
   const lead=at-len*.18
   if(qt>=0?lastQ>=0&&lastQ<lead&&qt>=lead:crossing(lead)){
    spatial34.emit(side*1.4,.54,-3,id===1?1380:5200,id===2?1080:233,.42,.31,true,side*4)
    spatial34.emit(side*1.6,.37,-2,id===2?1320:284,id===2?390:66,.28,.12,false,side*3)
   }
  }
  if(crossing(1686)||crossing(2893)||crossing(3106)||crossing(3652)||(qt>=18.93&&lastQ>0&&lastQ<18.93)){
   spatial34.emit(.04,.8,-1,94,29,.81,.56)
   ears63.impact(.74)
  }
  if(crossing(2043)||crossing(2190)||crossing(1819)||crossing(3134)){
   spatial34.emit(-2.4,-2,-3,270,2810,.86,.32,true,-3)
   spatial34.emit(2.4,-3,-2,205,1950,.74,.29,true,3)
  }
  const cold=s<1645||s>2630&&s<2890,light=s>=1825&&s<3113&&!cold
  const pulse107=pressure+.6*pulse(s,958,18)+.52*pulse(s,1684,6)+.8*pulse(s,3106,3)
  heat.copy(cold?cool:light?gold:sunset).multiplyScalar(.23+.16*sin(time*5)**2+.62*pulse107)
  key107.value.set(heat.x,heat.y,heat.z,cold?-1:1)
  grade.set(1,Math.min(1,force+.5*weight),pulse107,cold?0:1)
  last=s;lastQ=qt
 }
 return {reset,rate,move,update,grade,tension,period:()=>quality?(phoneMode?6:4):(phoneMode?3:2)}
})()

// V108-112: passenger rescue. World-space ship and pilot, separate from manual and headset modes.
const rescue112=(()=>{
 const root=group(scene),hull=group(root),solidDeck=group(hull),effects=group(root),arch=group(root)
 root.userData.reflectionSkip35=true;root.visible=false
 const w=pass35,H=(s,a,b)=>hill((s-a)/(b-a)),bell=(x,r)=>Math.exp(-((x/r)**2))
 const gold=0xffc130,bronze=0x945537,iron=0x25232b,beam=0x482317
 const X0=-119,Z0=-2756
 hull.position.set(X0,0,Z0)
 const lens=new T.PerspectiveCamera(),pos=V(),goal=V(),tmp=V(),head=V(),muzzle=V(),mark=V(),look=V(),dest=V()
 const unit=new T.Object3D(),zAxis=V(0,0,1)
 const gentle=matchMedia('(prefers-reduced-motion: reduce)')
 let prev=-1,primed=false
 const rate=s=>1-.72*w(s,2748,2756,2818,2833)-.36*w(s,2697,2707,2720,2734)
 function prepare(){if(!primed){primer39.add(root,true);primed=true}}
 function reset(){root.visible=false;prev=-1}
 function visibility(s){root.visible=regular107()&&s>2655&&s<2852;if(!root.visible)prev=-1}
 const B=(...args)=>box(solidDeck,...args)
 const lamp=new T.MeshBasicMaterial({color:0xffde85})
 const glows=[]
 function glow(p,x,y,z,col,r){
  const m=new T.SpriteMaterial({map:cloudMap,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:col})
  const o=new T.Sprite(m);p.add(o);o.position.set(x,y,z);o.scale.setScalar(r);return o
 }
 // Hand-built gun deck with ribs, port holes, hanging lamps, tackles and a breakaway roof.
 const tex=document.createElement('canvas');tex.width=512;tex.height=128
 const ctx=tex.getContext('2d');ctx.fillStyle='#915631';ctx.fillRect(0,0,512,128)
 for(let i=0;i<440;i++){
  const y=(i*37.65)%128;ctx.strokeStyle=i%4?'#29160c35':'#ffce9050';ctx.lineWidth=.45+(i%6)*.16;ctx.beginPath()
  for(let x=0;x<=512;x+=8)ctx.lineTo(x,y+sin(x*.017+i)*1.2+sin(x*.046+i)*.44)
  ctx.stroke()
 }
 ctx.fillStyle='#271219';for(let y of [0,126])ctx.fillRect(0,y,512,2)
 for(let x of [9,503])for(let y of [10,118]){ctx.beginPath();ctx.arc(x,y,3,0,PI*2);ctx.fill()}
 const map=new T.CanvasTexture(tex);map.colorSpace=T.SRGBColorSpace
 const wood=new T.MeshStandardMaterial({map,roughness:.87}),plank=(p,x,y,z,l,h,b)=>{let o=mesh(p,cube,wood,x,y,z);o.scale.set(l,h,b);return o}
 
 const roof=[],falls=[],guns=[]
 for(let j=0;j<62;j++){
  const z=-j-1
  for(let i=-1;i<=1;i++)plank(solidDeck,6.3*i,-.3,z,6.28,.58,.99)
  if(j<38||j>53)for(const k of [-1,1]){
   const length=9.5-(j<4?(3.8-j)*(.74+.52*sin(j*14+k)):0)
   plank(solidDeck,k*(9.5-length*.5),9.62,z,length,.43,.992)
  }else for(const k of [-1,1]){
   const o=plank(hull,k*4.75,9.62,z,9.5,.43,.998)
   roof.push({o,k,j})
  }
 }
 for(const k of [-1,1]){
  B(0x162b39,k*9,-3.1,-31,1.3,8,63);B(0xeaebde,k*9.2,1.2,-31,1.2,2.2,63)
  B(beam,k*9,7.7,-31,1.4,3.7,63);B(0xf4d492,k*9.2,9,-31,1.26,.45,63)
  B(0x78442e,k*9,11.3,-31,.24,.23,62)
  for(let j=0;j<12;j++){
   let z=-2.5-5.05*j
   B(beam,k*9,4.32,z,1.25,4.4,2.6)
   B(bronze,k*7.97,4.66,z,.69,9.32,.67)
   B(beam,k*6.65,7.89,z,.65,4,.68).rotation.z=k*.91
   B(beam,k*9,10.42,z,.23,1.85,.25)
   if(j%2===1){
    const c=group(solidDeck);c.position.set(k*6.3,1,z+2.4);guns.push({c,k,z:z+2.4,j})
    box(c,bronze,0,0,0,3.2,.89,1.47)
    for(let m of [-1,1])for(let n of [-1,1])tube(c,iron,.48,.48,.22,m*1.06,-.42,n*.8).rotation.x=PI/2
    tube(c,iron,.53,.73,6.7,.85*k,1.26,0).rotation.z=-k*1.43
    for(let m of [-1,0,1])tube(c,bronze,.78,.78,.19,k*(m*1.88+.79),1.26+.25*m,0).rotation.z=-k*1.43
   }else{
    const x=k*5.05
    B(iron,x,8.17,z,.1,1.93,.1)
    mesh(solidDeck,cube,lamp,x,6.87,z).scale.set(.42,.74,.42)
    for(let m of [-1,1])B(iron,x,6.87+m*.42,z,.66,.13,.66)
    glows.push(glow(solidDeck,x,6.86,z+.08,0xff8b27,4.4))
   }
  }
  
  for(let i=0;i<14;i++){
   const x=k*(6.6-i*.085)
   B(i===1||i===7?0xc69348:i%3?0x243648:0x233143,x,-.48-i*.49,.92-i*.06,6.05+i*.16,.47,.44)
  }
  for(let i=0;i<15;i++){
   const a=plank(solidDeck,k*(6.2+.68*sin(i*7)),.24+i*.63,.67,5.2+.68*cos(i*1.9),.58,.58)
   a.rotation.z=.185*sin(i*12+k);a.rotation.y=.24*sin(i*6.4)
  }
  for(let j=0;j<15;j++){
   const z=-j*4-1
   B(iron,k*7.82,2.35,z,.12,.17,4.1)
   B(0xb08350,k*7.8,6.14,z,.14,.17,4.1)
   B(iron,k*9.25,10.4,z,.2,1.7,.23)
   for(let h=0;h<3;h++)B(0x705439,k*9.24,10+h*.47,z,.16,.082,4.1)
   if(j%2){
    const x=k*5.5
    tube(solidDeck,bronze,.68,.68,1.62,x,.82,z,10)
    for(let h of [.18,.82,1.44])tube(solidDeck,iron,.708,.708,.084,x,h,z,10)
   }
  }
  for(let i=0;i<8;i++)plank(solidDeck,k*(7.52+.4*sin(i*4)),i+1,.05,4.55+sin(i*3),.95,.62).rotation.y=.19*sin(i)
  B(0x172d40,k*6.04,-3.4,.24,7.21,6.77,1.5)
 }
 B(0x172732,0,-5.6,-31,17.8,3.4,62);B(beam,0,4.68,-62,18,9.5,1)
 for(let j=0;j<12;j++){
  const z=-2-j*5
  if(j<7||j>10)B(beam,0,8.96,z,17,.65,.76)
  if(j>=2&&j<8){
   const k=j%2?1:-1,p=group(hull);p.position.set(7*k,8.5,z)
   box(p,beam,-k*5,0,0,10,.58,.66);box(p,bronze,-k*5,.37,0,10,.15,.7)
   falls.push({p,k,j})
  }
 }
 // Twin masts straddle the open hatch.
 for(let z of [-14,-57]){
  tube(solidDeck,beam,.22,.73,34,0,26,z)
  for(let y of [23,34]){
   B(beam,0,y+4.2,z,24,.36,.37)
   let sail=mesh(solidDeck,new T.PlaneGeometry(22,8.2,16,6),canvasSails[z===-14?0:1],0,y,z)
   const a=sail.geometry.attributes.position;for(let j=0;j<a.count;j++)a.setZ(j,1.16*cos(a.getY(j)*.38)+.13*sin(a.getX(j)*2))
   sail.geometry.computeVertexNormals()
  }
  for(let k of [-1,1])for(let i=0;i<3;i++){
   let a=V(k*8.8,10,z+i*2),b=V(0,36-i*3,z),d=b.clone().sub(a)
   let o=mesh(solidDeck,new T.CylinderGeometry(.054,.054,d.length(),5),new T.MeshBasicMaterial({color:0x241d21}))
   o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())
  }
 }
 
 combineRigid(solidDeck,true)
 const blasts=[]
 for(let i=0;i<3;i++){
  const p=group(hull),k=i===1?-1:1,z=-12-i*12
  p.position.set(k*7,3,z)
  const fire=glow(p,0,0,0,0xff8f20,7)
  const smoke=[]
  for(let j=0;j<7;j++){
   const m=new T.SpriteMaterial({map:cloudMap,transparent:true,depthWrite:false,rotation:j,opacity:.5})
   const cloud=new T.Sprite(m);p.add(cloud);smoke.push(cloud)
  }
  blasts.push({p,k,z,fire,smoke})
 }
 const powder=new T.InstancedMesh(shapes112(),new T.MeshBasicMaterial({color:0xffd990,transparent:true,opacity:.77}),175)
 function shapes112(){return new T.OctahedronGeometry(1)}
 powder.frustumCulled=false;hull.add(powder)
 const holes=[]
 for(let i=0;i<2;i++){
  const o=group(hull);for(let n=0;n<13;n++){const row=plank(o,.17*sin(n*3),n*.65-3.9,0,6.8+.84*sin(n*2),.64,.56);row.rotation.z=.022*sin(n*2)};box(o,iron,1.1,0,.35,.22,8,.14);combineRigid(o,true)
  holes.push(o)
 }
 const wave=glow(hull,0,3,.9,0xffae47,14)

 // A shell of separate, flexing vanes, sharing a single draw call.
 const verts=[],idx=[],info=[]
 for(let k of [-1,1])for(let j=0;j<27;j++){
  const start=verts.length/3
  for(let i=0;i<=20;i++){
   for(let edge of [-1,1]){verts.push(k,j,i/20);info.push(edge,j/26,k)}
   const a=start+2*i
   if(i)idx.push(a-2,a-1,a,a-1,a+1,a)
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('strand',new T.Float32BufferAttribute(info,3));g.setIndex(idx)
 const U={value:new T.Vector4()}
 const wings=mesh(arch,g,new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{motion:U},
 vertexShader:`
 attribute vec3 strand;uniform vec4 motion;varying vec4 v;
 void main(){
 float wing=strand.z,j=strand.y,t=position.z,a=strand.x;
 float phase=motion.y*10.+j*12.+wing;
 float wave=.14*sin(phase+8.*t)+.08*cos(phase*1.7+19.*t);
 float arc=t*(1.1+1.12*motion.x);
 float width=(.12+.46*sin(3.14159*pow(t,.75)))*(1.-smoothstep(.84,1.,t));
 float x=1.13+sin(arc)*(10.2-7.98*motion.x)+(.31+wave)*t;
 float y=1.19+(j-.5)*(3.+8.4*t)+sin(arc)*.5+wave*t+a*width;
 float z=(1.-cos(arc))*(1.7+5.94*motion.x)+.28*sin(phase+t*5.)+.56*t*sin(44.*j);
 x-=motion.x*pow(abs(j-.5)*2.,1.6)*2.1*t;
 x+=a*.16*sin(j*6.)+motion.z*wave;
 v=vec4(t,a,j,wing);gl_Position=projectionMatrix*modelViewMatrix*vec4(wing*x,y,z,1.);
 }`,
 fragmentShader:`
 varying vec4 v;uniform vec4 motion;
 void main(){
 float p=motion.y*13.-v.x*27.+v.z*61.+v.w;
 float flame=sin(p+v.y*5.)*.38+.18*cos(p*2.8-v.y*7.)+.44;
 float f=abs(v.y+.13*sin(p*1.2));
 float rib=1.-smoothstep(.01,.115,f);
 float edge=1.-smoothstep(.55,.94,f);
 vec3 c=mix(vec3(.006,.086,.6),vec3(.025,.97,1.),clamp(.27+flame*.66+edge*.26,0.,1.));
 c+=vec3(.43,.64,.53)*rib+vec3(.26,.55,.64)*motion.z*flame;
 c=mix(c,vec3(1.,.89,.22),smoothstep(.94,1.,sin(p*.24))*rib);
 gl_FragColor=vec4(c,motion.w*(.32+.52*edge)*(.75+.25*flame)*(1.-smoothstep(.92,1.,v.x)));
 }`}))
 wings.frustumCulled=false
 const shot=mesh(effects,new T.SphereGeometry(1,16,10),new T.MeshBasicMaterial({color:0xfff4a4,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false,fog:false}))
 const halo=glow(effects,0,0,0,0xffba13,7)
 const ray=mesh(effects,new T.CylinderGeometry(.07,.22,1,8),new T.MeshBasicMaterial({color:0xffde43}))
 const spall=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false}),96)
 spall.frustumCulled=false;effects.add(spall)
 for(let i=0;i<96;i++)spall.setColorAt(i,new T.Color(i%3?0xffcd38:0x2affe9))
 const rings=[0,1].map(i=>mesh(effects,new T.TorusGeometry(1,.019,6,60),new T.MeshBasicMaterial({transparent:true,depthWrite:false,color:i?0x56e8ff:0xfff499})))
 const frag=new T.InstancedMesh(cube,new T.MeshStandardMaterial({color:0x9c5835,roughness:.91}),144)
 frag.frustumCulled=false;frag.instanceMatrix.setUsage(T.DynamicDrawUsage);hull.add(frag)
 const spray=[]
 for(let i=0;i<18;i++){
  const o=glow(hull,0,0,0,i%3?0x9ddfff:0xffb867,4);spray.push(o)
 }
 const lamp112=new T.PointLight(0xff952e,0,19,1.74);hull.add(lamp112);lightSlots39.register(lamp112)
 const flight=[
 [2700,-138,34,-2700,-109,66,-2766,-.25,79],
 [2716,-126,49,-2716,-106,70,-2766,.1,63],
 [2733,-112,63,-2733,-106,69,-2766,.07,73],
 [2741,-106,66,-2741,-106,67,-2751,-.09,79],
 [2745,-106,66,-2743,-106,67,-2750,-.03,77],
 [2749,-108,67,-2737,-106,67,-2750,.21,94],
 [2754,-112,61,-2727,-110,55,-2752,.39,96],
 [2760,-116,44,-2723,-118,10,-2757,.15,89],
 [2766,-120,18,-2733,-119,3,-2756,-.31,99],
 [2771,-120,6,-2747,-118,4,-2760,-.21,100],
 [2775,-118.5,4.5,-2758,-118,4,-2772,.09,90],
 [2781,-116.8,3.8,-2770,-119,4,-2781,.19,91],
 [2787,-120.5,3,-2780,-121,4,-2794,-.24,87],
 [2793,-120.9,3.6,-2791,-118,6,-2800,-.12,94],
 [2797,-119.4,5,-2797,-118,13,-2805,.16,83],
 [2800,-118,9,-2800,-115,20,-2806,.33,94],
 [2805,-114,26,-2803,-108,39,-2814,.48,101],
 [2811,-101,47,-2809,-87,55,-2824,.25,94],
 [2820,-77,55,-2820,-72,55,-2831,-.23,88],
 [2835,-57,37,-2835,-52,35,-2849,-.19,83]]
 function curve(s){
  let j=0;while(j<flight.length-2&&s>flight[j+1][0])j++
  const a=flight[Math.max(0,j-1)],b=flight[j],c=flight[j+1],d=flight[Math.min(flight.length-1,j+2)],l=c[0]-b[0],u=clamp((s-b[0])/l)
  function f(i){return b[i]+(c[i]-b[i])*hill(u)+l*u*(1-u)*((1-u)*(c[i]-a[i])/(c[0]-a[0])-u*(d[i]-b[i])/(d[0]-b[0]))}
  pos.set(f(1),f(2),f(3));goal.set(f(4),f(5),f(6));return [f(7),f(8)]
 }
 function cast(s,f,rider,kiz,guardian,marco,fins){
  const a=w(s,2695,2710,2746,2760),shield=w(s,2732,2741,2752,2769),save=w(s,2797,2808,2816,2830)
  curve(s)
  if(a){
   rider.position.lerp(tmp.set(-106,52,-2762),a)
   rider.rotation.y*=1-a
   acting99.glance(kiz.eyes,kiz.head,pos,a,time,true)
   pilot87.watch(kiz.head,.82*a)
  }
  head.copy(kiz.head.getWorldPosition(tmp));muzzle.copy(kiz.hands[0].hand.localToWorld(tmp.set(0,.1,.17)))
  if(s<2704)acting99.glance(marco.eyes,marco.head,f.eye,w(s,2655,2672,2694,2704),time,false)
  const pass=w(s,2695,2707,2731,2742)
  guardian.position.x-=31*pass
  if(shield){
   guardian.position.lerp(tmp.set(-106+1.5*H(s,2745,2750),64.9+3.9*H(s,2746,2756),-2754+.86*bell(s-2746,2.4)),shield)
   guardian.rotation.z*=1-shield
   guardian.rotation.x+=shield*.18*bell(s-2746,1.8)
   for(let i=0;i<2;i++)fins[i].rotation.y+=(i?1:-1)*shield*.35
  }
  guardian.visible=guardian.visible&&!(s>2767&&s<2797)
  if(save)guardian.position.lerp(tmp.copy(pos).add(look.set(6*sin((s-2811)*.19),4.5,-13)),save)
  mark.copy(guardian.position)
  const lock=w(s,2705,2711,2747,2756),close=w(s,2734,2744,2746,2752)
  effects.visible=!!lock;arch.visible=shield>0||save>0
  arch.position.copy(guardian.position);arch.position.z+=3.7*close;arch.position.y+=.29
  U.value.set(close,time+.09*(s-2740),bell(s-2745,1.9),shield+.52*save)
  if(!lock)return
  const charge=w(s,2705,2719,2745,2747),travel=H(s,2718,2742),flare=bell(s-2745,.94)
  dest.set(-109,68.6,-2753.6)
  shot.position.lerpVectors(muzzle,dest,travel)
  const r=(.36+1.67*charge+1.97*flare)*lock
  shot.scale.setScalar(r*(1-.84*H(s,2742.9,2745)));halo.position.copy(shot.position);halo.scale.setScalar(7*r);halo.material.opacity=lock;halo.position.z+=1.8
  tmp.subVectors(shot.position,muzzle)
  ray.position.lerpVectors(muzzle,shot.position,.5)
  ray.scale.set(2.7*charge,tmp.length(),2.7*charge)
  if(tmp.lengthSq()>.0001)ray.quaternion.setFromUnitVectors(look.set(0,1,0),tmp.normalize())
  spall.visible=s>2742&&s<2753
  if(spall.visible){
   for(let i=0;i<96;i++){
    const angle=i*2.4,u=clamp((s-2742.8-(i%7)*.34)/6)
    const reach=u*(6+9*sin(i*3.4)**2)
    const v=.062*w(u,0,.14,.66,1)
    unit.position.copy(dest).add(tmp.set(cos(angle)*reach,sin(angle)*reach-2*u*u,u*(8+7*cos(i))))
    unit.scale.set(v*19,v,v);unit.rotation.set(0,-.34,angle)
    unit.updateMatrix();spall.setMatrixAt(i,unit.matrix)
   }
   spall.instanceMatrix.needsUpdate=true
  }
  for(let i=0;i<2;i++){
   const o=rings[i],t=(s-2745-i*.68)/6.7;o.visible=t>0&&t<1
   if(o.visible){o.position.copy(dest);o.position.z+=19*t;o.scale.setScalar(1+17*t);o.material.opacity=.87*(1-t)}
  }
 }
 function breach(s){
  const t=(s-2797)*.12
  for(let j=0;j<2;j++){
   const o=holes[j],u=H(s,2764,2775),k=j?-1:1
   o.position.set(k*(3.4+8*u),4.55-6*u,.72+4*sin(PI*u));o.rotation.set(.95*u,k*u*1.54,u*k*1.23);o.visible=u<1
  }
  wave.material.opacity=.88*bell(s-2766,1.8)
  powder.visible=s>2770&&s<2807
  if(powder.visible){
   for(let i=0;i<175;i++){
    const a=(s*.17+.618*i)%1
    unit.position.set(5.6*sin(i*4.7+a*.67),8.8*(1-a),-56*(i*.3721%1))
    unit.scale.set(.012,.096,.012);unit.rotation.set(.2,i,.22*cos(i))
    unit.updateMatrix();powder.setMatrixAt(i,unit.matrix)
   }
   powder.instanceMatrix.needsUpdate=true
  }
  for(const [i,b] of blasts.entries()){
   const u=(s-2775.4-i*5.9)/11
   b.p.visible=u>0&&u<1
   if(!b.p.visible)continue
   const flame=bell(u-.102,.14)
   b.fire.scale.setScalar(11*flame);b.fire.material.opacity=flame
   for(let j=0;j<b.smoke.length;j++){
    const o=b.smoke[j]
    o.position.set(-b.k*(u*(3+sin(j))+sin(3*j)),1.6*sin(j)+2*u,cos(j*7)*2.15)
    o.scale.setScalar((2.3+4*u)*H(u,0,.14))
    o.material.color.setRGB(.22+1.9*flame,.18+.46*flame,.17+.03*flame)
    o.material.opacity=.58*w(u,0,.12,.26,1)
   }
  }
  for(const {c,k,j} of guns)c.position.x=k*(6.3-.78*bell(s-2775-j*2.3,1.9))
  hull.visible=s>2700&&s<2837
  if(!hull.visible)return
  hull.position.y=-40*(1-H(s,2700,2718))+.13*sin(time*3)-42*H(s,2820,2837)
  hull.rotation.z=.016*sin(time*3.3)+.052*bell(s-2783,3.1)-.035*bell(s-2799,1.8)
  for(const {o,j,k} of roof){
   const u=clamp(t-.016*Math.abs(j-44)-.058*sin(j*4+k),0,2)
   o.position.set(k*(4.75+u*(6+2*cos(j))),9.62+u*(9+4*sin(j))-4*u*u,-j-1+u*3*cos(j*3))
   o.rotation.set(u*2.1*sin(j),u*.89*k,u*k*(1.2+sin(j)))
   o.visible=u<1.85
  }
  for(const {p,k,j} of falls){
   const u=H(s,2767+j*2.37,2775+j*2.37)
   p.rotation.z=k*u*(1.05+.3*sin(j));p.rotation.y=.26*sin(u*PI)
  }
  frag.visible=s>2764&&s<2818
  let n=0
  if(frag.visible)for(let i=0;i<144;i++){
   const entry=i<42,f=i*2.399,k=i%2?1:-1
   const u=entry?(s-2766)*.085-.09*(i%7):t-.054*(i%6)
   if(u<0||u>2)continue
   const x=entry?k*(4.8-6*u)+1.3*cos(f):cos(f)*(1.8+u*(3+7*sin(i)**2))
   const y=entry?6.4+2*sin(i)+3*u-6*u*u:9.7+(9+10*sin(f*8)**2)*u-8*u*u
   const z=entry?2-u*10-3*sin(f):-44+sin(f)*(6+8*u)
   unit.position.set(x,y,z);unit.rotation.set(f+u*6,f*3-u*4,u*7)
   unit.scale.set(.1+.2*sin(i)**2,.11,.3+1.39*cos(i)**6);unit.scale.multiplyScalar(w(u,0,.07,1.6,2));unit.updateMatrix();frag.setMatrixAt(n++,unit.matrix)
  }
  frag.count=n;frag.instanceMatrix.needsUpdate=true
  const kick=bell(s-2798,2.7),broad=bell(s-2785,2.65)
  lamp112.position.set(5*broad,4+9*kick,-clamp((s-2773)*1.72,0,45))
  lamp112.intensity=22+126*kick+100*broad
  for(let i=0;i<glows.length;i++)glows[i].material.opacity=.46+.13*sin(s*2+i)
  for(let j=0;j<spray.length;j++){
   const o=spray[j],fire=j%3===0,u=fire?t:(s-2770)*.074-.07*(j%8)
   o.visible=u>0&&u<1.7;if(!o.visible)continue
   o.position.set(5*sin(j*4),fire?8+u*7:1.4+u*1.9,-(fire?44:3)+4*cos(j)-4*u)
   o.scale.setScalar((fire?8:5)*(u+.2));o.material.opacity=.48*w(u,0,.13,.36,1.68)
  }
 }
 function fly(s){
  if(s<2694||s>2843){prev=s;return}
  breach(s)
  const [roll,fov]=curve(s),mix=w(s,2694,2713,2813,2834),recoil=bell(s-2749,2.9)
  const k=gentle.matches?.26:1
  if(s<2739){
   look.copy(head).lerp(muzzle,H(s,2711,2723)).lerp(shot.position,H(s,2718,2727))
   goal.lerp(look,w(s,2699,2712,2733,2739)*.9)
  }
  if(s>2803)goal.lerp(mark,w(s,2803,2809,2815,2822)*.51)
  const shock=bell(s-2774,1.4)+bell(s-2799,1.6)+recoil
  lens.position.copy(pos);lens.lookAt(goal)
  lens.rotateZ(k*(roll+shock*.052*sin(s*3.2)))
  lens.rotateX(k*shock*.043*sin(s*4.6))
  cam.position.lerp(pos,mix);cam.quaternion.slerp(lens.quaternion,mix)
  cam.fov+=mix*(fov-cam.fov)
  const cue=z=>prev>=0&&prev<z&&s>=z&&s-prev<6&&mode==='race'
  const emit=spatial34.emit
  if(cue(2708))emit(2,2,-5,440,1880,1.11,.22)
  if(cue(2725))emit(-1,1,-6,5500,460,.85,.34,true,.4)
  if(cue(2737))emit(-6,4,-3,490,4700,.82,.52,true,6)
  if(cue(2745.3)){emit(0,1,-2,126,28,1.22,.63);ears63.impact(.8)}
  if(cue(2756))emit(1,-4,-2,176,3500,1.52,.41,true,-2)
  if(cue(2766)){emit(0,1,-12,148,32,1.25,.77);emit(-3,1,-11,2450,130,1.3,.69,true,3)}
  if(cue(2773)){emit(-2,2,-2,1400,85,.68,.59,true,3);emit(0,0,-2,93,38,.73,.55)}
  for(let j=0;j<5;j++)if(cue(2777+4*j)){
   let d=j%2?-1:1;emit(4*d,2,-3,970,138,.55,.31,true,-2*d);emit(d*4,-1,-2,141,48,.46,.26)
  }
  if(cue(2797)){emit(0,3,-2,99,30,1.3,.62);emit(3,4,-3,900,3600,1.22,.49,true,-4)}
  if(cue(2805))emit(-5,2,-3,4700,520,1.21,.36,true,6)
  prev=s
  if(mix>.4)zoneLabel.textContent=s<2728?'빛의 표적':s<2751?'불사조의 날개':s<2774?'충격파　 /　 추락':s<2798?'군함 내부　 /　 선체 붕괴':'갑판 돌파　 /　 재비상'
 }
 return {rate,prepare,reset,visibility,cast,fly}
})()

