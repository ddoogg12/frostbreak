 // Points of pressure along the advancing fronts, in plaza coordinates.
 const fronts154=[[51.89,203],[52.82,223],[53.91,181],[55.02,229],[56.19,189]]
 const ramp154=(a,b,x)=>hill((x-a)/(b-a))
 const gl154=V(),dst154=V(),off154=V(),spin154=new T.Quaternion()
 function path154(t,p,to){
  const dip=Math.exp(-(((t-53.56)/.59)**2)),swing=Math.exp(-(((t-55.61)/.65)**2))
  p.set(241-88*dip-70*swing,89-57*dip+17*sin(t*3)-30*swing,203+53*sin((t-51.68)*1.53))
  to.set(37,32+7*sin(t*3),205+18*sin((t-51.68)*2.31))
 }
 function pass154(i,t,x,y,z,life,p,rock){
  const at=t+life
  path154(at,dst154,off154)
  off154.sub(dst154).normalize()
  const hand=i%2?1:-1
  dst154.addScaledVector(off154,rock?15:23)
  dst154.z+=hand*(rock?4.3:7.1)+2*cos(i*5)
  dst154.y+=rock?4*cos(i):2*sin(i*3)
  p.set((dst154.x-x)/life,(dst154.y-y)/life+54*life,(dst154.z-z)/life)
 }
 const floor154=batch149(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.93,flatShading:true}),580)
 const haze154=batch149(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:vapor,transparent:true,color:0xcbb8a4,depthWrite:false,opacity:.51,side:T.DoubleSide}),100)
 const foot154=batch149(new T.CircleGeometry(1,10),new T.MeshBasicMaterial({transparent:true,color:0x110e12,depthWrite:false,opacity:.34}),140)
 const crews154=cast122.map((m,i)=>batch149(m.geometry,m.material,i<3?140:280))
 const people154=tracks150.filter(a=>a[0]<216&&!a[3]).sort((a,b)=>a[0]-b[0]).slice(0,140)
 function post154(pair,origin,p){
  const row=Math.floor(pair/10)-3
  return p.set(34+(pair%10)*12.5+8.6*sin(pair*21)+10*sin(row*5),0,origin+row*22+10*cos(pair*13)+.15*pair)
 }
 const rubble154=[]
 for(let i=0;i<580;i++){
  const n=i%5,[t,z0]=fronts154[n],a=2.39996*i,d=9+105*((i*.618)%1),rnd=sin(i*16.1)
  post154(i,z0,gl154)
  const slab=i<150,x=i<70?gl154.x:17+cos(a)*d,z=i<70?gl154.z:z0+.72*d*sin(a)
  const at=t+Math.hypot(x-17,z-z0)/244+(i>=70&&slab?.23:0)
  const size=slab?6+2.7*rnd:.45+2.9*Math.pow(rnd,8)
  const v=V(27*cos(a)+36,33+69*sin(i*27)**2,45*sin(a))
  if(i>=150&&i<158)pass154(i,at,x,1,z,.65+.23*(i%3),v,true)
  floor154.setColorAt(i,tint149.set([0x767375,0x918985,0x6e727b,0x5c5a61,0x99999a][i%5]))
  rubble154.push({x,z,at,size,v,slab})
 }
 function fractures154(t){
  const show=t>=51.89&&t<85,active=t>=40&&t<60
  floor154.visible=show;haze154.visible=show&&t<58.6
  for(const m of [...crews154,foot154])m.visible=active
  if(show){
   floor154.count=haze154.count=0
   for(let i=0;i<580;i++){
    const {x,z,at,size,v,slab}=rubble154[i],h=t-at
    if(h<0)continue
    if(slab){
     const f=ramp154(0,.26,h),relax=ramp154(.28,1.02,h)
     const lift=f*(1.4+4*sin(i)**2)+9*f*(1-relax)
     put(floor154,floor154.count++,x+f*2*cos(i),-3+lift,z+f*3*sin(i),.51*sin(i)*f,i,.62*cos(i)*f,size,3,size*1.5)
     if(i<100&&h<1.58){
      const r=(7+24*h)*sin(h*1.988)
      put(haze154,haze154.count++,x+25*h,5+h*17,z+7*h*cos(i),0,1.57,i+.72*h,1.62*r,r,1)
     }
    }else{
     const y=1+h*(v.y-54*h)
     if(y<0)continue
     put(floor154,floor154.count++,x+h*v.x,y,z+h*v.z,i+6*h,h*3,7*h*sin(i),size,size*.58,size*1.35)
    }
   }
   floor154.instanceMatrix.needsUpdate=haze154.instanceMatrix.needsUpdate=true
  }
  if(!active)return
  if(!bytes150){for(const m of [...crews154,foot154])m.visible=false;return}
  foot154.count=0
  for(const m of arms153)m.count=0
  belts149.count=0;belts149.visible=true
  let count=0
  for(const [id,scale,start,launch,length,offset] of people154){
   const pair=id>>1,sign=id%2?-1:1,n=pair%5,[when,origin]=fronts154[n]
   const base=rubble154[pair],x=base.x-sign*4.6,z=base.z
   const delay=Math.hypot(x-17,z-origin)/244,at=when+delay+.067*sin(id)
   const h=t-at,hero=[4,35,66,97,128].includes(id)
   const k=scale*(hero?2.19:1.83)*ramp154(40,41.54,t)
   const pos=positions[0].set(x,1.04*k,z),dt=Math.max(0,h)
   const phase=t*(3.84+.42*(pair%5))+pair*1.77+(id%2)*3.14
   const strike=Math.max(0,sin(phase))**4,block=Math.max(0,-sin(phase))**3
   const sway=1-ramp154(-.08,.24,h),brace=ramp154(-.47,0,h)
   pos.x+=sign*(strike*2.3-1.52*block)*sway
   pos.z+=sway*(1.66*sin(phase*.63)+.88*sin(id*51))
   pos.y-=sway*k*(.1*block+.084*strike+.23*brace)
   if(h>0){
    if(hero){
     pass154(id,at,x,pos.y,z,.82,gl154,false)
     if(prev151<at+.69&&t>=at+.69&&t-prev151<.34)spatial34.emit(sign*1.4,.1,-1,920,97,.27,.19,true,-sign*2.3)
    }
    else gl154.set(52+53*sin(8*id)**2,49+58*cos(id*17)**2,(z-origin)*.84+22*sin(id))
    pos.addScaledVector(gl154,h);pos.y-=54*h*h
    const near=1-ramp154(4,23,pos.distanceTo(localCam))
    pos.z+=sign*near*7.8
    if(pos.y<-11)continue
   }
   if(pos.y<14)put(foot154,foot154.count++,pos.x,.18,pos.z,-1.571,0,0,k*.94,k*.44,1)
   const f=Math.min(length-1,dt*24),lo=Math.floor(f),a=offset+lo*66,b=lo<length-1?a+66:a
   spin154.setFromEuler(angle.set(dt*3.3*sin(id),dt*2.15,sign*dt*(2.8+sin(id))))
   for(let j=0;j<15;j++){
    const r=rotations[j].fromArray(bytes150,a+6+j*4).normalize()
    r.slerp(q1.fromArray(bytes150,b+6+j*4).normalize(),f-lo)
    if(sway)guard154(r,j,id,phase,strike,block,brace,sway)
    r.premultiply(spin154)
    if(j){
     const [parent,from,to]=pivots[j-1]
     positions[j].copy(from).applyQuaternion(rotations[parent]).sub(p1.copy(to).applyQuaternion(r)).multiplyScalar(k).add(positions[parent])
    }
    crews154[j<9?j:j-6].setMatrixAt(j<3?count:count*2+(j>=9?1:0),mp.compose(positions[j],r,unit.setScalar(k)))
   }
   const tailored=dress155(id,count,crews154,t,h)
   wield153(id,k,h*24,false,t)
   crews154[2].setColorAt(count,id%2?tint149.set(0xb47a50):white150)
   crews154[1].setColorAt(count,id%2?tint149.set([0x922229,0x543866,0x9d4e2a][id%3]):white150)
   if(!tailored&&id%2){
    unit.set(0,.094*k,0).applyQuaternion(rotations[0]).add(pos)
    belts149.setMatrixAt(belts149.count++,mp.compose(unit,rotations[0],p1.setScalar(k*1.56)))
   }
   count++
  }
  for(const [j,m] of crews154.entries()){m.count=count*(j<3?1:2);if(m.instanceColor)m.instanceColor.needsUpdate=true}
  for(const m of [...arms153,...crews154,foot154,belts149]){m.visible=m.count>0;m.instanceMatrix.needsUpdate=true}
 }
 function guard154(r,j,id,phase,hit,block,brace,sway){
  const gun=id%6===0,blade=id%2,arm=j>=9&&j<=11,leg=j===6||j===7||j===12||j===13
  let pitch=0,yaw=0,roll=0
  if(j<=2){pitch=.29*hit-.23*block+.32*brace;yaw=.27*cos(phase)-.48*hit;roll=.13*sin(phase)}
  if(arm){
   pitch=gun?-.41+.24*hit:blade?-1.02+1.36*hit-.5*block:-.66+.72*hit
   yaw=blade?.85*cos(phase):.18*sin(phase);roll=.31*sin(phase)-.6*brace
  }
  if(j>=3&&j<=5){pitch=gun?-.63:-.37-.89*block+.33*hit-.49*brace;yaw=-.42*cos(phase)}
  if(leg)pitch=(j>=12?1:-1)*(.31*sin(phase)+.23*hit)+(j===7||j===13?.39:-.3)*brace
  r.multiply(lean150.setFromEuler(angle.set(pitch*sway,yaw*sway,roll*sway)))
 }

 function ground149(t,H){
  const live=t<40
  for(const m of [...arms153,smoke149,foam149,slabs149,belts149]){m.visible=live;m.count=0}
  if(!live){
   if(dirty150&&cast122[1].instanceColor){
    for(let i=0;i<216;i++){cast122[1].setColorAt(i,white150);cast122[2].setColorAt(i,white150)};cast122[2].instanceColor.needsUpdate=true
    cast122[1].instanceColor.needsUpdate=true;dirty150=false
   }
   return
  }
  for(const m of [corps,...limbs]){m.visible=false;m.count=0}
  for(const m of [...cast122,...masses])m.count=0
  for(const {o,dust} of bursts)o.visible=dust.visible=false
  for(let i=0;i<12;i++){
   const [x,y,z,yaw,r]=fleet[i],sink=H(13+i*.71,19+i*.71)
   put(ships,i,231+42*(i%4),-4-sink*90,40+i*32,yaw+.68*sink,i*.44,sink*.66,r*(1-.9999*sink))
   put(shades,i,0,0,0,0,0,0,.00001)
  }
  crowd150(t)
  for(let i=0;i<172;i++){
   const plume=i<106
   const age=t-26.52-(i%26)*.209,life=age/4.41
   if(plume&&(life<0||life>1))continue
   const a=i*2.4+life*6.9,rad=8+life*7
   const w=plume?(8+life*14)*Math.sin(life*Math.PI)**.58:13*H(8,15)*(1-H(28,37))*(.8+.36*cos(i))
   if(w<.1)continue
   put(smoke149,smoke149.count++,plume?54+rad*cos(a):55+30*cos(i*4),plume?4+life*144:2.6,plume?206+rad*sin(a):206+105*sin(i*2),0,1.57,2*a,w,w,1)
  }
 }

 // All times use the unwarped voice clock. Reset from bind matrices on replay or seek.
