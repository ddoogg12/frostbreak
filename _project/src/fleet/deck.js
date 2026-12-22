const tide120=(()=>{
 const stage=summit76.stage,deck=group(stage),atlas=ASSET("atlas-0")
 const dummy=new T.Object3D(),white=new T.Color(),axis=V(0,0,1),eye=new T.PerspectiveCamera(),hidden=[]
 const calm=matchMedia('(prefers-reduced-motion: reduce)')
 Object.assign(atlas,ASSET("sailor-0"));function batch(name,count,rough=.74){
  const data=atlas[name],p=[],c=[]
  for(let i=0;i<data.length;i+=10){
   white.setHex(data[i])
   for(let j=1;j<=9;j+=3){p.push(data[i+j],data[i+j+1],data[i+j+2]);c.push(white.r,white.g,white.b)}
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals()
  const mat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:rough})
    if(/^(Rig|Pelvis|Jacket|Sailor)/.test(name)){
   const edges=new Map(),norm=g.getAttribute('normal'),v=V()
   for(let j=0;j<p.length;j+=3){
    const k=p[j]+','+p[j+1]+','+p[j+2]+','+c[j]
    if(!edges.has(k))edges.set(k,[])
    edges.get(k).push(j/3)
   }
   for(let ids of edges.values()){
    if(ids.length===1)continue
    const dirs=ids.map(i=>V().fromBufferAttribute(norm,i))
    ids.forEach((id,j)=>{
     v.set(0,0,0)
     for(const d of dirs)if(d.dot(dirs[j])>.42)v.add(d)
     v.normalize()
     norm.setXYZ(id,v.x,v.y,v.z)
    })
   }
  }
mat.customProgramCacheKey=()=>name;mat.onBeforeCompile=q=>{
   q.uniforms.grain={value:grain}
   q.vertexShader='varying vec3 wood120;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwood120=position;')
   q.fragmentShader=noiseCode+'\nvarying vec3 wood120;\n'+q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 st120=vec2(wood120.z+.7*wood120.x,wood120.y);
    float g120=mist(st120*vec2(2.,14.)+mist(st120*2.));
    diffuseColor.rgb*=.69+.48*g120+.18*mist(st120*.66);
    diffuseColor.rgb+=vec3(.055,.096,.13)*pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),3.);`)
   if(name==='Frigate'){
    q.vertexShader=q.vertexShader.replace('wood120=position;',`wood120=position;
     if(abs(instanceMatrix[3].x-17.)<.25 && position.y>9.95){transformed.y=9.95+(position.y-9.95)*.21;transformed.x*=mix(1.,.37,smoothstep(10.,12.,position.y));}
     if(position.y>10.&&position.y<36.&&abs(normal.z)>.58)transformed.z+=.095*sin(3.*position.x+position.y+clock121*3.);`)
    q.uniforms.clock121={get value(){return time}}
    q.vertexShader='uniform float clock121;\n'+q.vertexShader
    q.fragmentShader=q.fragmentShader.replace('#include <roughnessmap_fragment>',`
    vec3 point121=wood120;
    float top121=step(6.58,point121.y)*step(point121.y,7.07);
    float linen121=step(10.,point121.y);
    vec2 seam121=vec2(point121.z, mix(point121.y,point121.x,top121));
    float woodgrain121=mist(seam121*vec2(.64,10.)+mist(seam121*1.5)*.97);
    float wet121=1.-smoothstep(-1.,4.,point121.y+mist(seam121*.63)*1.92);
    float stripe121=abs(fract(seam121.y*1.96+.006*woodgrain121)-.5);
    float board121=smoothstep(.442,.49,stripe121)*(1.-smoothstep(.01,.19,fwidth(seam121.y)));
    float soot121=mist(point121.zy*.67+point121.xy*.32);
    float folds121=sin(point121.x*4.+point121.y*.34+sin(point121.y*.9)*.31);
    diffuseColor.rgb*=mix(vec3(.88,.83,.76)*(.72+.47*woodgrain121-.33*board121-.38*wet121),vec3(.97,.95,.91)*(.74+.33*soot121+.087*folds121),linen121);
    diffuseColor.rgb*=.88+.2*soot121;
    #include <roughnessmap_fragment>
    roughnessFactor=mix(.67-.39*wet121+.13*woodgrain121,.93,linen121);`)
   }
   if(name==='Serac')q.fragmentShader=q.fragmentShader.replace('#include <roughnessmap_fragment>',`
    vec2 stone=wood120.xy*vec2(19.,29.)+wood120.zy*vec2(34.,7.);
    float layers=mist(stone*.54+mist(stone*1.4)*1.85);
    float vein=mist(stone*vec2(.16,.056)+layers*.54);
    float frost=smoothstep(.29,.79,layers*.47+vein*.7+wood120.y*.22);
    vec3 deep=mix(vec3(.014,.069,.13),vec3(.14,.45,.56),vein);
    diffuseColor.rgb=mix(deep,vec3(.69,.87,.93),frost)*(.44+.91*mist(stone*1.9))+.16*diffuseColor.rgb;
    diffuseColor.rgb+=vec3(.21,.3,.34)*(1.-smoothstep(.008,.022,abs(vein-.46)))*frost;
    #include <roughnessmap_fragment>`)
  }
  const m=new T.InstancedMesh(g,mat,count);m.name=name;m.frustumCulled=false;deck.add(m);if(name!=='Watch')delete atlas[name];return m
 }
 function put(o,i,x,y,z,a,b,c,w,h=w,d=w){
  dummy.position.set(x,y,z);dummy.rotation.set(a,b,c,'YXZ');dummy.scale.set(w,h,d);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix);o.instanceMatrix.needsUpdate=true
 }
 const ships=batch('Frigate',12),ice=batch('Serac',110,.28),towers=batch('Citadel',6),troops=batch('Watch',72)
 const legs=new T.InstancedMesh(new T.CylinderGeometry(.085,.11,1,6),new T.MeshStandardMaterial({color:0x243853}),72*4)
 legs.frustumCulled=false;deck.add(legs)
 const shades=new T.InstancedMesh(new T.PlaneGeometry(),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;void main(){gl_FragColor=vec4(.015,.06,.09,.56*(1.-smoothstep(.04,.5,length(q))));}`}),12);shades.frustumCulled=false;deck.add(shades)
 const fleet=[[17,138,167,.04,1.54],[90,102,211,-.39,1.42],[10,65,269,.36,1.32],[102,40,314,-.97,1.55],[-26,40,360,1.58,1.19],[147,73,390,.47,1.72],[-120,29,234,-.52,1.81],[-208,58,167,1.32,1.83],[-157,24,412,.41,1.8],[169,63,129,2,1.5],[-228,48,-108,.55,1.39],[128,28,-219,.2,1.25]]
 // Local deck contact until the sailor crosses the gunwale. Cache position,
// angular contribution to velocity and orientation in the inertial frame.
const perShip=18,total=perShip*6,cap=total+72
const corps=batch('Watch',cap),limbs=['Limb0','Limb1','Limb2','Limb3','Boot','Hand'].map(n=>batch(n,cap*2))
const bone=V(0,1,0),Q=new T.Quaternion(),pt=V(),vec=V(),matrix=new T.Matrix4(),rot=new T.Quaternion()
const fleetRoll=t=>(.52*hill((t-22.84)/3.49)-.78*hill((t-27.14)/4.62)+.26*hill((t-32)/5.7))*(calm.matches?.5:1)
function shipPose(i,t){
 const [x,y,z,a,r]=fleet[i],up=hill((t-22)/4.9)*(1-hill((t-30)/6.7))*(1+.046*sin(t*2+i))
 const turn=up*(i%2?1:-1)*(.86+.22*sin(i+t)+.21*hill((t-25.6)/1.1))
 dummy.position.set(x,-5.7+up*y+sin(t*1.6+i),z)
 dummy.rotation.set(up*.31*cos(i*3+t),a+.19*up,turn,'YXZ')
 dummy.scale.setScalar(r);dummy.updateMatrix()
}
const shadowDeck=new T.InstancedMesh(shades.geometry,shades.material,total)
deck.add(shadowDeck);shadowDeck.frustumCulled=false
let cache122;stream128.bind("cache122",b=>cache122=new DataView(b))
const film122=ASSET("deck-0")
const cast122=['Pelvis','Jacket','Sailor',...Array.from({length:6},(_,j)=>'Rig'+j)].map((name,i)=>batch(name,216*(i<3?1:2)))
cast122.forEach((m,i)=>bind157('Deck/'+i,m))
const wPos=V(),wRot=new T.Quaternion(),q2=new T.Quaternion(),local=new T.Matrix4(),deckQ=new T.Quaternion(),worldQ=new T.Quaternion(),deckPos=V(),scale122=V()
const origin122=Array.from({length:6},(_,i)=>{
 shipPose(i,film122.meta[i*18][0]);return dummy.matrix.clone().invert()
})
const water122=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xd5f6ff,transparent:true,opacity:.67,depthWrite:false}),total*15)
water122.frustumCulled=false;deck.add(water122)
let lastCrew=-1
function playCrew(t,tilt){
 const {meta,frames,rate,grips,hits,splashes}=film122
 let n=0,countShadow=0,drops=0
 const cross=a=>lastCrew>0&&t-lastCrew<.18&&lastCrew<a&&t>=a&&mode==='race'
 if(t>25&&t<31){
  for(const [ship,a,b,when,speed] of hits)if(ship<3&&speed>4.6&&cross(when)){
   spatial34.emit(ship%2?-1:1,.2,-2,167,53,.14,Math.min(.17,speed*.011))
  }
  for(const [ship,i,when] of grips)if(ship<2&&cross(when)){
   spatial34.emit(ship?-1:1,-.2,-1,1330,245,.24,.073,true,ship?-2:2)
  }
  for(const when of [27.4,28.59])if(cross(when-.08))spatial34.emit(when<28?1:-1,.7,-.6,1950,220,.43,.34,true,when<28?4:-4)
 }
 lastCrew=t
 for(const [id,at,x,z] of splashes){
  const age=t-at
  if(age<0||age>1.06)continue
  for(let j=0;j<15;j++){
   const a=j*2.4+id,h=age*(7+7*Math.sin(a*4)**2)-13*age*age
   if(h<0)continue
   const r=.22*(1-age*.8)
   put(water122,drops++,x+age*4*Math.cos(a),-6+h,z+age*4*Math.sin(a),a*.3,a,.36,r,2*r,r)
  }
 }
 water122.visible=drops>0;water122.count=drops;water122.instanceMatrix.needsUpdate=true
 if(t>0&&t<36.1)for(let ship=0;ship<6;ship++){
  const age=t-meta[ship*18][0],frame=clamp(age*rate,0,frames-1.001),i=Math.floor(frame),u=frame-i
  if(age*rate>frames-1)continue
  ships.getMatrixAt(ship,local)
  const inverse=local.clone().invert()
  local.multiply(origin122[ship]);deckQ.setFromRotationMatrix(new T.Matrix4().extractRotation(local))
  const fade=hill((frames-1-frame)/10)
  for(let j=0;j<18;j++){
   const id=ship*18+j,k=meta[id][1],base=(id*frames+i)*150
   let seen=true
   for(let b=0;b<15;b++){
    const p=base+b*10
    const x=l=>(cache122.getInt16(l,true)*(1-u)+cache122.getInt16(l+150,true)*u)/32
    wPos.set(x(p),x(p+2),x(p+4))
    if(age<0)wPos.applyMatrix4(local)
    if(!b){
     if(wPos.y< -8.6){seen=false;break}
     deckPos.copy(wPos).applyMatrix4(inverse)
     if(Math.abs(deckPos.x)<6.8&&Math.abs(deckPos.z)<13&&deckPos.y>6&&deckPos.y<10){
      deckPos.y=6.81+3*(deckPos.z/26)**4
      dummy.position.copy(deckPos);dummy.rotation.set(-Math.PI/2,0,0);dummy.scale.set(2.1,1.63,1);dummy.updateMatrix()
      ships.getMatrixAt(ship,matrix);matrix.multiply(dummy.matrix);shadowDeck.setMatrixAt(countShadow++,matrix)
     }
    }
    for(let k=0;k<2;k++){
     const a=p+k*150+6
     ;(k?q2:wRot).set(cache122.getInt8(a),cache122.getInt8(a+1),cache122.getInt8(a+2),cache122.getInt8(a+3)).normalize()
    }
    wRot.slerp(q2,u);live124.human(id,b,wPos,wRot)
    if(age<0)wRot.premultiply(deckQ)
    matrix.compose(wPos,wRot,scale122.setScalar(k*fade))
    cast122[b<9?b:b-6].setMatrixAt(b<3?n:n*2+(b>=9?1:0),matrix)
   }
   if(seen)n++
  }
 }
 for(const [i,m] of cast122.entries()){m.count=n*(i<3?1:2);m.visible=n>0;m.instanceMatrix.needsUpdate=true}
  shadowDeck.count = countShadow;shadowDeck.visible=countShadow>0;shadowDeck.instanceMatrix.needsUpdate=true
}

const dummyBone=new T.Object3D(),A=V(),B=V(),C=V(),D=V(),angle=new T.Euler()
function stampBone(m,id,from,to,w){
 vec.copy(to).sub(from)
 dummyBone.scale.set(w,vec.length(),w);dummyBone.position.copy(from)
 dummyBone.quaternion.setFromUnitVectors(bone,vec.normalize());dummyBone.updateMatrix()
 m.setMatrixAt(id,dummyBone.matrix)
}
function sailor(id,p,q,r,phase,slip,fall,brace,lean){
 const bend=.09+.33*slip+.19*brace
 Q.setFromEuler(angle.set(bend+.12*sin(phase)*fall,lean*.24,lean,'YXZ')).premultiply(q)
 matrix.compose(p,Q,vec.setScalar(r));corps.setMatrixAt(id,matrix)
 for(let j=0;j<2;j++){
  const side=j?1:-1,l=id*2+j,cycle=sin(phase+side*1.57),wave=sin(phase*.77+side)
  A.set(side*.156,0,0).multiplyScalar(r).applyQuaternion(q).add(p)
  const crouch=.19+.34*slip+.22*brace+fall*(.43+.38*wave)
  B.set(side*.094,-.445*cos(crouch),.445*sin(crouch)+.085*cycle).multiplyScalar(r).applyQuaternion(q).add(A)
  C.set(side*.057,-.44*cos(crouch),-.44*sin(crouch)+.073*cycle).multiplyScalar(r).applyQuaternion(q).add(B)
  stampBone(limbs[0],l,A,B,r);stampBone(limbs[1],l,B,C,r)
  matrix.compose(C,q,vec.setScalar(r));limbs[4].setMatrixAt(l,matrix)
  A.set(.258*side,.55,0).multiplyScalar(r).applyQuaternion(Q).add(p)
  const reach=.32+.88*slip+.74*fall+.4*wave*(slip+fall)
  B.set(side*sin(reach),-cos(reach),.24+.33*cycle+.7*brace).normalize().multiplyScalar(.44*r).applyQuaternion(Q).add(A)
  C.set(side*sin(reach+.39),-cos(reach+.53)+fall*.62,.65+.43*wave+brace).normalize().multiplyScalar(.39*r).applyQuaternion(Q).add(B)
  stampBone(limbs[2],l,A,B,r);stampBone(limbs[3],l,B,C,r)
  D.copy(C).sub(B).normalize().multiplyScalar(r).add(C)
  stampBone(limbs[5],l,C,D,r)
 }
}
function crewTick(t,tilt){
 let n=0
 playCrew(t,tilt)
 if(t<22.7)for(let i=0;i<72;i++){
  troops.getMatrixAt(i,matrix);matrix.decompose(pt,rot,vec)
  const panic=hill((t-6.9-.64*sin(i))/1.62),hit=hill((t-19-.5*cos(i))/1.06)
  sailor(n++,pt,rot,2.14,t*(6+2*sin(i*2.9))+i*2.37,panic*.63,hit,i%4?0:panic,.11*sin(i+t*3.9))
 }

 troops.visible=legs.visible=false
 for(let o of [corps,...limbs]){o.count=o===corps?n:2*n;o.visible=n>0;o.instanceMatrix.needsUpdate=true}
}

 const rocks=[[118,161,135,34,62,47],[-3,119,209,22,52,42],[87,86,241,24,46,32],[2,49,303,21,45,25],[91,23,343,21,33,31],[2,12,388,28,44,38]]
 const {bird69,fins,wingMat}=scene.userData.phoenix120,phoenix=group(deck),{node,air}=bird69(),wings=fins.map(o=>o.clone(true))
 phoenix.add(node,...wings);node.visible=true;
 const legs125=node.children.filter(o=>Math.abs(o.position.y+.82)<.001&&Math.abs(o.position.z+.84)<.001);legs125.forEach(l=>l.userData.side126=Math.sign(l.position.x));node.scale.setScalar(1)
 const skull=node.getObjectByName('FlameSkull69'),beak=node.getObjectByName('FlameJaw69')
 const rim=new T.PointLight(0x42eaff,0,54,1.7);phoenix.add(rim);lightSlots39.register(rim)
 const spray=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:.63}),500)
 spray.frustumCulled=false;scene.add(spray)
  // Body roll from the debris strike gives way to a low pass and a loaded wingbeat.
 const foam125=new T.InstancedMesh(new T.SphereGeometry(1,6,4),new T.MeshBasicMaterial({color:0xc1f6ff,transparent:true,opacity:.75,depthWrite:false}),160)
 foam125.frustumCulled=false;deck.add(foam125)
 const droplet125=new T.Object3D()
 function rescue125(pos,dir,t,loss){
  const ease=(a,b)=>hill((t-a)/(b-a)),pulse=(a,w)=>Math.exp(-(((t-a)/w)**2))
  const load=pulse(31.48,.32),lift=ease(31.39,32.55)*(1-ease(32.55,34.63))
  const low=ease(29.92,31.33)*(1-ease(31.38,32.09))
  pos.y+=loss*(-2.95*low+18*lift)
  pos.x+=loss*(-4.3*low+3.6*lift)
  const safe=calm.matches?.2:1
  dir.y+=safe*loss*(-.26*pulse(30.3,.37)+.12*load+.32*pulse(31.95,.42)-.08*pulse(33.5,.55))
  dir.normalize();live124.pickup.frame(pos,dir,t)
  foam125.visible=t>30.77&&t<32.86&&loss>0
  if(!foam125.visible)return
  const spray=ease(30.77,31.35)*(1-ease(31.53,32.86))
  for(let i=0;i<160;i++){
   const f=(t*1.94+i*.618034)%1,sg=i%2?1:-1
   const r=(.016+.049*sin(12*i)**4)*spray*(1-f*f)
   droplet125.position.set(pos.x+sg*(.77+f*(1.6+2*sin(i)**2)), -5.78+f*(5.2+13*cos(i*17)**4)-7*f*f, pos.z+9-17*f+3.4*sin(i*5))
   droplet125.scale.set(r,r*(2.8-f),r*2)
   droplet125.rotation.set(-.83,0,-sg*.6)
   droplet125.updateMatrix();foam125.setMatrixAt(i,droplet125.matrix)
  }
  foam125.instanceMatrix.needsUpdate=true
 }

 const keys=[[22.86,46,143,-93,-46,-116,74,85,.07],[23.5,91,119,-70,-47,-96,97,88,.25],
 [24.6,114,114,4,-72,-39,142,78,-.11],[25.8,103,137,76,-52,-10,105,68,-.16],
 [26.58,60,145,120,-35,-20,48,63,.14],[27.03,42,132,141,-16,-12,29,73,.12],
 [27.41,35.6,119.8,155,-9,1,16,88,-.03],[27.68,37.2,119,171,-4,0,19,86,-.18],
 [28.05,46,114,194,9,-11,23,84,-.21],[28.38,54,100,210,6,-9,16,91,-.15],
 [28.6,55.2,90.9,220,6,-3,15,97,.05],[28.79,50,83,232,-4,-8,17,96,-.15],[29,48,75,251,-10,-56,62,96,-.34],
 [29.76,46,35,299,-4,-42,62,103,.27],[30.49,39,8,341,0,-19,61,101,.13],
 [31,40,1,371,0,-9,65,95,-.03],[31.47,43,-1.6,398,2,0,70,87,-.09],
 [32,44,2,432,3,14,75,82,.12],[33,49,31,493,11,35,64,91,.29],
 [34.5,88,104,557,40,39,50,95,.19],[36,148,137,564,55,1,-30,82,-.08],
 [37.9,212,147,459,11,-17,-65,74,-.2],[39.62,213,148,321,-35,-24,-64,69,-.07],
 [42,157,126,202,-76,-38,-84,61,0]]
 function path(t){
  let i=1;while(i<keys.length-1&&keys[i][0]<t)i++
  const a=keys[Math.max(i-2,0)],b=keys[i-1],c=keys[i],d=keys[Math.min(i+1,keys.length-1)],n=c[0]-b[0],u=clamp((t-b[0])/n)
  return b.map((x,j)=>x+(c[j]-x)*hill(u)+n*u*(1-u)*((1-u)*(c[j]-a[j])/(c[0]-a[0])-u*(d[j]-x)/(d[0]-b[0])))
 }
 const veil=group(scene),wisps=[]
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,63)
 g.addColorStop(0,'#fff');g.addColorStop(.42,'rgba(255,255,255,.47)');g.addColorStop(1,'rgba(255,255,255,0)')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128);const vapor=new T.CanvasTexture(canvas)
 for(let i=0;i<9;i++){
  let puff=new T.Sprite(new T.SpriteMaterial({map:vapor,depthWrite:false,transparent:true}))
  veil.add(puff);wisps.push(puff)
 }
 let last=-1,active=false,light=1
