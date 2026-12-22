const contact58=(()=>{
 const slots=[],bike=V(),old=V(),forward=V(),right=V(),up=V(),normal=V(),delta=V(),from=V(),to=V(),world=V(),inv=new T.Quaternion(),tmp=V(),turn=new T.Quaternion(),quat=new T.Quaternion()
 const sparks=[],history=[]
 let prev=-1,stamp=-1,dt=0,valid=false,auto=false,peak=null,lastKick=-5,force=0,lean=0,shake=0,clock58=0
 function reset(){
  prev=stamp=-1;lastKick=-5;force=lean=shake=clock58=0;peak=null
  slots.length=sparks.length=history.length=0
 }
 function begin(s,on){
  if(s<prev||time<stamp||s-prev>10)reset()
  dt=stamp<0?0:time-stamp
  valid=mode==='race'&&dt>0&&dt<.17&&prev>=0&&on===auto
  old.copy(bike);auto=on
  quat.copy(on?cam.quaternion:me.root.quaternion)
  forward.set(0,0,-1).applyQuaternion(quat);right.set(1,0,0).applyQuaternion(quat);up.set(0,1,0).applyQuaternion(quat)
  bike.copy(on?cam.position:me.root.position).addScaledVector(forward,on?2.65:.93).addScaledVector(up,on?-.68:1.08)
  if(!valid)old.copy(bike)
  prev=s;stamp=time;peak=null
 }
 function piece(id,p,q,root,radius,half,mass,wood){
  const slot=slots[id]||(slots[id]={last:V(),frame:-10})
  const scale=root.scale.x
  world.copy(p).multiplyScalar(scale).applyQuaternion(root.quaternion).add(root.position)
  if(slot.hit){
   const t=time-slot.at
   world.copy(slot.origin).addScaledVector(slot.v,(1-Math.exp(-.81*t))/.81)
   world.y-=12.6*t*t
   if(!wood&&radius>1.6&&t<.85){
    normal.subVectors(world,bike)
    const dist=normal.length(),need=radius*1.29+1.23-dist
    if(need>0){
     normal.normalize()
     if(valid){
      const correction=Math.min(need,dt*55)
      slot.origin.addScaledVector(normal,correction)
      world.addScaledVector(normal,correction)
      slot.v.addScaledVector(normal,Math.min(5,correction*7))
     }
    }
   }
   inv.copy(root.quaternion).invert()
   p.copy(world).sub(root.position).applyQuaternion(inv).multiplyScalar(1/scale)
   q.copy(slot.rotation).premultiply(turn.setFromAxisAngle(slot.axis,slot.spin*(1-Math.exp(-1.8*t))/1.8)).premultiply(inv)
   return
  }
  if(valid&&Math.abs(slot.frame+dt-time)<.0001){
   from.subVectors(slot.last,old);to.subVectors(world,bike)
   delta.subVectors(to,from)
   const speed2=delta.lengthSq()
   const u=clamp(-from.dot(delta)/Math.max(speed2,1e-9))
   const bound=1.14+radius*scale
   if(speed2>1e-8&&tmp.copy(from).addScaledVector(delta,u).lengthSq()<bound*bound){
    let h=-1
    if(half){
     inv.copy(root.quaternion).multiply(q).invert()
     from.applyQuaternion(inv);delta.applyQuaternion(inv)
     const steps=Math.min(28,Math.max(2,Math.ceil(Math.sqrt(speed2)/.44)))
     for(let j=0;j<=steps;j++){
      const f=j/steps
      normal.copy(from).addScaledVector(delta,f)
      normal.x-=clamp(normal.x,-half[0]*scale*.5,half[0]*scale*.5)
      normal.y-=clamp(normal.y,-half[1]*scale*.5,half[1]*scale*.5)
      normal.z-=clamp(normal.z,-half[2]*scale*.5,half[2]*scale*.5)
      if(normal.lengthSq()<=1.14*1.14){h=f;break}
     }
     inv.invert();normal.applyQuaternion(inv);delta.applyQuaternion(inv)
    }else{
     const rad=bound,proj=from.dot(delta),disc=proj*proj-speed2*(from.lengthSq()-rad*rad)
     if(disc>=0){h=clamp((-proj-Math.sqrt(disc))/speed2);normal.copy(from).addScaledVector(delta,h)}
    }
    if(h>=0){
     if(normal.lengthSq()<1e-6)normal.copy(delta).negate()
     normal.normalize()
     const closing=-delta.dot(normal)/dt
     if(closing>1.2){
      const rel=Math.min(140,closing),restitution=wood?.31:.56
      const impulse=(1+restitution)*rel/(1+mass/345)
      const side=clamp(normal.dot(right),-1,1),sign=side<0?-1:1
      const v=world.clone().sub(slot.last).multiplyScalar(1/dt).clampLength(0,128)
      const tangent=delta.clone().multiplyScalar(1/dt).addScaledVector(normal,closing)
      v.addScaledVector(normal,impulse).addScaledVector(tangent,-Math.min(.24,.26*impulse/(tangent.length()+.01)))
      if(!wood&&radius>1.6){
       const edge=Math.abs(side)>.12?sign:Math.sign(normal.dot(up))||1
       v.addScaledVector(Math.abs(side)>.12?right:up,edge*Math.min(27,impulse*.63)*(1-Math.abs(side)*.62))
      }
      const axis=normal.clone().cross(delta).normalize()
      if(axis.lengthSq()<.001)axis.copy(up)
      const energy=clamp(Math.sqrt(mass/66)*rel/58,.08,1)
      const hit=old.clone().lerp(bike,h).addScaledVector(normal,1.04)
      Object.assign(slot,{hit:true,origin:world.clone(),v,rotation:q.clone().premultiply(root.quaternion),axis,spin:Math.min(19,1.8+impulse*.19)/Math.max(.65,radius*.56),at:time})
      if(!peak||peak.energy<energy)peak={hit,side,sign,energy,wood,rel,id,normal:normal.clone()}
      history.push([+prev.toFixed(2),id,+side.toFixed(2),Math.round(rel),Math.round(v.x),Math.round(v.z)])
     }
    }
   }
  }
  slot.last.copy(world);slot.frame=time
 }
 function finish(){
  if(valid)clock58+=Math.min(.08,dt||0)
  if(peak&&clock58-lastKick>.135){
   const {hit,side,sign,energy,wood,rel,normal:n}=peak
   lastKick=clock58;force=Math.min(1,.15+.93*energy);lean=sign*(.34+.66*Math.abs(side))*force
   if(!auto){
    me.dx=clamp(me.dx-lean*5.8,-22,22)
    me.v*=1-.057*force
   }
   if(peak.magma){
    ears63.impact(.72);spatial34.impact58('surge60',side*.35,.87,1,0,-side*.23)
    spatial34.impact58('steam',side,.26*force,.79,.014,-side)
    spatial34.impact58('rip',side,.18*force,.68)
   }else spatial34.impact58(wood?'crunch':'glass',side,.22+.32*force,1.38-.49*force)
   spatial34.impact58('thump',side*.56,.17+.33*force,1.14-.42*force,.012)
   const seed=peak.id*2.4
   if(!peak.magma)for(let j=0;j<13+19*force;j++){
    const a=seed+2.4*j,r=4+11*sin(a*7)**2
    const vel=right.clone().multiplyScalar(r*cos(a)).addScaledVector(up,r*sin(a)+2).addScaledVector(n,rel*.32).addScaledVector(forward,rel*.47)
    sparks.push({pos:hit.clone(),vel,wood,a,t:time,r:.025+.058*sin(a*8)**2})
   }
  }
  const age=clock58-lastKick
  const wave=Math.exp(-age*13),bounce=Math.sin(age*41+.43)*wave
  shake=force*bounce
  if(lastKick>0&&age<.65){
   const amount=matchMedia('(prefers-reduced-motion: reduce)').matches?.27:1
   cam.position.addScaledVector(right,-.26*lean*bounce*amount).addScaledVector(up,-.19*shake*amount)
   cam.rotateZ(.094*lean*bounce*amount)
   cam.rotateX(-.048*shake*amount)
   cam.fov+=amount*force*wave*3.4
   if(!aboard)me.p.rotation.z+=lean*.21*bounce
  }
 }
 function dashKick(o){
  o.rotation.z+=.105*lean*shake;o.position.y-=.103*shake;o.position.z+=.14*shake
 }
 
 function magma(hit,side,energy,rel){
   peak={hit,side,sign:side<0?-1:1,energy,rel,id:5900,magma:true,normal:forward.clone()}
   history.push([+prev.toFixed(2),5900,+side.toFixed(2),Math.round(rel)])
 }
 return {begin,piece,finish,reset,sparks,history,dashKick,bike,old,right,up,forward,magma,get step(){return valid?dt:0}}
})()

function fleet49(host){
 const targets=[{x:-40,y:5,z:3672,at:3629},{x:34,y:6,z:3727,at:3684},{x:22,y:5,z:3788,at:3749},{x:62,y:6,z:3840,at:3798}]
 const fleetRoot=group(host),src=fleet49.prototype.hull
 fleetRoot.visible=false
 const flat=new T.MeshStandardMaterial({vertexColors:true,roughness:.68,metalness:.14,side:T.DoubleSide})
 const spars=[]
 // One shared indexed surface per half. Bake the bronze cannon rings, railings and planks.
 const pos=[],rgb=[],bins=[[],[]]
 const M=new T.Matrix4(),P=V(),C=new T.Color()
 function bake(o,m,color){
  const g=o.geometry,attr=g.attributes.position,paint=g.attributes.color,ids=g.index
  const start=pos.length/3
  for(let i=0;i<attr.count;i++){
   P.fromBufferAttribute(attr,i).applyMatrix4(m)
   if(paint)C.fromBufferAttribute(paint,i);else C.copy(color)
   pos.push(P.x,P.y,P.z);rgb.push(C.r,C.g,C.b)
  }
  for(let i=0;i<(ids?ids.count:attr.count);i+=3){
   const a=ids?ids.getX(i):i,b=ids?ids.getX(i+1):i+1,c=ids?ids.getX(i+2):i+2
   const k=+(pos[(a+start)*3]+pos[(b+start)*3]+pos[(c+start)*3]>=0)
   bins[k].push(a+start,b+start,c+start)
  }
 }
 for(const o of src.children){
  if(o.isGroup&&o.children.length===8){spars.push(o);continue}
  if(!o.isMesh)continue
  o.updateMatrix()
  if(o.isInstancedMesh){
   const tint=new T.Color()
   for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);o.getColorAt(i,tint);bake(o,M,tint)}
  }else bake(o,o.matrix,o.material.color)
 }
 const [spec57,packed57]=ASSET("spec-0")
 const sim57=new Int16Array(decode127(packed57).buffer)
 const chunks57=Array.from({length:56},()=>[])
 for(const bin of bins)for(let j=0;j<bin.length;j+=3){
   const a=bin[j],b=bin[j+1],c=bin[j+2],avg=d=>(pos[3*a+d]+pos[3*b+d]+pos[3*c+d])/3
   const x=avg(0),y=avg(1),z=avg(2),section=Math.min(13,Math.max(0,Math.floor(x/6.3+7)))
   const layer=y>4.84?3:y>-2.8&&Math.abs(z)>5?(z<0?1:2):0
   chunks57[section*4+layer].push(a,b,c)
 }
 const ids57=[],base57=[],tint57=[],rest57=[],tags57=[]
 for(let j=0;j<56;j++){
  const map=new Map()
  for(const old of chunks57[j]){
   if(!map.has(old)){
    map.set(old,tags57.length);tags57.push(j)
    for(let d=0;d<3;d++){base57.push(pos[3*old+d]);rest57.push(pos[3*old+d]-spec57[j][0][d]);tint57.push(rgb[3*old+d])}
   }
   ids57.push(map.get(old))
  }
 }
 const geo57=new T.BufferGeometry()
 geo57.setAttribute('position',new T.Float32BufferAttribute(base57,3))
 geo57.setAttribute('color',new T.Float32BufferAttribute(tint57,3))
 geo57.setAttribute('rel57',new T.Float32BufferAttribute(rest57,3))
 geo57.setAttribute('tag57',new T.Float32BufferAttribute(tags57,1));geo57.setIndex(ids57);geo57.computeVertexNormals()
 function link57(root,i,hull,mast,turret){
  const transforms=new Float32Array(56*16),map=new T.DataTexture(transforms,4,56,T.RGBAFormat,T.FloatType)
  const before=hull.onBeforeCompile
  hull.customProgramCacheKey=()=>'wreck57'
  hull.onBeforeCompile=shader=>{
   before(shader)
   shader.uniforms.parts57={value:map}
   shader.vertexShader='attribute vec3 rel57;attribute float tag57;uniform sampler2D parts57;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    float ty=(tag57+.5)/56.;
    mat4 wm=mat4(texture2D(parts57,vec2(.125,ty)),texture2D(parts57,vec2(.375,ty)),texture2D(parts57,vec2(.625,ty)),texture2D(parts57,vec2(.875,ty)));
    vec3 transformed=(wm*vec4(rel57,1.)).xyz;
   `)
  }
  hull.flatShading=true
  mesh(root,geo57,hull,0,0,0).frustumCulled=false
  const timber57=new T.BoxGeometry(1,1,1,4,2,9)
  const vertex57=timber57.attributes.position
  for(let n=0;n<vertex57.count;n++){
   const x=vertex57.getX(n),z=vertex57.getZ(n),y=vertex57.getY(n)
   vertex57.setX(n,x*(1-.11*Math.pow(Math.abs(x*2),8)*(.5+.49*sin(z*241+.7*sin(y*8)+4*x))))
  }
  timber57.computeVertexNormals()
  const oak57=new T.MeshStandardMaterial({roughness:.69})
  oak57.onBeforeCompile=sh=>{
    sh.uniforms.fiber57={value:grain}
    sh.vertexShader='varying vec3 wood57;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     wood57=position;
    `)
    sh.fragmentShader='uniform sampler2D fiber57;varying vec3 wood57;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec2 uv57=vec2(wood57.x,wood57.y+wood57.z);
     float rings=texture2D(fiber57,uv57*vec2(.019,.29)).r;
     float scratch=texture2D(fiber57,uv57*vec2(.26,.78)).r;
     float courses=fract((uv57.y+.5)*6.);
     float gap=min(courses,1.-courses);
     float metal=1.-smoothstep(.018,.026,abs(abs(wood57.x)-.335));
     float dry=.23+.68*rings+.25*scratch;
     float edge=smoothstep(.28,.52,abs(wood57.x)+.13*(rings-.5));
     diffuseColor.rgb*=dry*(.36+.64*smoothstep(.0,.047,gap));
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.044,.055,.06)*dry,metal);
     diffuseColor.rgb*=1.-.84*edge;
     diffuseColor.rgb+=vec3(.93,.085,.002)*pow(edge,3.)*smoothstep(.52,.9,scratch);
    `)
  }
  const planks=new T.InstancedMesh(timber57,oak57,92)
  root.add(planks);planks.frustumCulled=false
  const p=V(),q=new T.Quaternion(),m=new T.Matrix4(),d=V(),one=V(1,1,1),origin=V()
  const anchors=[...mast,turret]
  for(const a of anchors)root.add(a)
  for(let j=0;j<92;j++)planks.setColorAt(j,new T.Color(j<56?0x4c2a1b:j%3?0x9b5527:0xd2974c))
  const stride=368*7
  return f=>{
   const phase=clamp(14+f*1.56,0,88.99),frame=Math.floor(phase),w=phase-frame
   let off=frame*stride+i*92*7
   const get=n=>sim57[off+n]+w*(sim57[off+stride+n]-sim57[off+n])
   for(let j=0;j<92;j++,off+=7){
    p.set(get(0)/64,get(1)/64,get(2)/64)
    q.set(get(3),get(4),get(5),get(6)).normalize()
    if(f>0){
     const dims=spec57[j][1],r=.5*Math.hypot(...dims)
     contact58.piece(600+92*i+j,p,q,root,r,dims,Math.min(720,16*spec57[j][2]),true)
    }
    if(j<56)m.compose(p,q,one).toArray(transforms,j*16)
    if(j>=56&&j<60){
     const o=anchors[j-56]
     origin.set(0,j===59?-3.24:-spec57[j][1][1]/2-.25,0)
     o.position.copy(origin.applyQuaternion(q)).add(p)
     o.quaternion.copy(q)
     if(j===59)o.rotateY(-(i%2?1:-1)*1.26)
    }
    d.fromArray(spec57[j][1])
    if(j<56){
     if(j%4===0)d.set(d.x*.94,.66,d.z*.86)
     else if(j%4===3)d.multiplyScalar(.91)
     else d.set(d.x*.92,d.y*.86,.33)
     d.multiplyScalar(hill((f+1)/5))
    }else if(j<60)d.setScalar(0)
    m.compose(p,q,d);planks.setMatrixAt(j,m)
   }
   planks.instanceMatrix.needsUpdate=true;map.needsUpdate=true
  }
 }
 function charring(age){
  const mat=flat.clone()
  mat.customProgramCacheKey=()=>'burningKeel49'
  mat.onBeforeCompile=sh=>{
   sh.uniforms.duration49=age
   sh.vertexShader='varying vec3 hull49;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhull49=position;')
   sh.fragmentShader='uniform float duration49;varying vec3 hull49;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    float planks57=abs(fract(hull49.z*.83+.2*hull49.y)-.5);
    outgoingLight*=.74+.26*smoothstep(.0,.033,planks57);
    float timber49=sin(1.21*hull49.x+sin(2.1*hull49.z))+sin(4.*hull49.y+1.5*hull49.z);
    float burn49=length(hull49*vec3(1.,.57,.48))+1.3*timber49;
    float radius49=48.*(1.-exp(-1.92*max(0.,duration49)));
    float char49=1.-smoothstep(-1.,4.,burn49-radius49);
    float lit49=smoothstep(-.27,.035,duration49)*(1.-smoothstep(.15,.66,duration49));
    outgoingLight*=1.-char49*.88;
    outgoingLight+=vec3(1.61,.27,.016)*((1.-smoothstep(1.,7.,abs(burn49-radius49)))*(.26+.13*timber49)*smoothstep(0.,.12,duration49)+lit49*(1.-smoothstep(1.,38.,burn49)));
    #include <opaque_fragment>
   `)
  }
  return mat
 }
 // Separate pivots let the mainyard shear off while fore and aft masts ride the broken keel.
 
 function sparsOnFire(age){
  const fabric=canvasSails[0].clone()
  fabric.side=T.DoubleSide
  fabric.customProgramCacheKey=()=>'charredSail49'
  fabric.onBeforeCompile=sh=>{
   sh.uniforms.burnAge49=age
   sh.fragmentShader='uniform float burnAge49;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 u49=vMapUv;
    float heat49=burnAge49*2.08+.024*sin(u49.x*133.)+.043*sin(u49.y*41.+u49.x*22.)+.096*cos(u49.x*27.+u49.y*9.);
    float front49=min(length((u49-vec2(.35,.13))*vec2(.9,1.21)),length(u49-vec2(.76,.72))+.093)+.21-heat49;
    if(front49<0.)discard;
    diffuseColor.rgb=mix(vec3(.022,.009,.007),diffuseColor.rgb,smoothstep(.045,.22,front49));
    diffuseColor.rgb+=vec3(4.,.49,.015)*(1.-smoothstep(.012,.054,front49));
   `)
  }
  return fabric
 }
 const ships=targets.map(({x,y,z},i)=>{
  const root=part(fleetRoot,x,y-5, -z),k=i%2?1:-1
  root.rotation.order='YXZ';root.rotation.y=PI/2+[-.51,-.46,.06,-.08][i];root.scale.setScalar([.84,.86,.87,.88][i])
  const age49={value:-1},sailFabric=sparsOnFire(age49)
  const hull49=charring(age49)
  const aft=group(root),bow=group(root)
  const mast=spars.map((o,j)=>{
   const anchor=part(j===1?root:j===0?aft:bow,o.position.x,5,0)
   const rig=o.clone();rig.position.set(0,0,0);anchor.add(rig)
   for(const m of rig.children)if(m.geometry?.type==='PlaneGeometry'&&m.material.map)m.material=sailFabric
   rig.rotation.y=-PI/2+(j===0?.91:.37)*k+(j===0?[0,.43,-.58,.59][i]:0)
   combineRigid(rig)
   return anchor
  })
  gleam(root,0,7,0,0xff9e42,1,1);const flash=root.children[root.children.length-1]
  const turret=part(aft,-6,5.4,0)
  const blue=new T.MeshStandardMaterial({color:0x265484,roughness:.35,metalness:.31}),brass=new T.MeshStandardMaterial({color:0xdfa859,metalness:.63,roughness:.34}),black=new T.MeshStandardMaterial({color:0x111323})
  const cylinder=(parent,m,r,h,x,y,z)=>mesh(parent,new T.CylinderGeometry(r,r,h,24),m,x,y,z)
  cylinder(turret,blue,5.4,4,0,2,0)
  for(const y of [.38,3.85])cylinder(turret,brass,5.54,.28,0,y,0)
  mesh(turret,bulb,blue,0,4,0).scale.set(5.4,3.77,5.4)
  const battery=part(turret,0,4,1)
  battery.rotation.x=-.37
  for(const sign of [-1,1]){
   const x=sign*1.75
   cylinder(battery,blue,1.42,11,x,0,6).rotation.x=PI/2
   for(const z of [5,10.9])cylinder(battery,brass,1.54,.5,x,0,z).rotation.x=PI/2
   cylinder(battery,black,1.15,.13,x,0,11.49).rotation.x=PI/2
  }
  combineRigid(battery);combineRigid(turret)
  return {root,aft,bow,mast,flash,k,age49,turret,animate:link57(root,i,hull49,mast,turret)}
 })
 const temp=new T.Object3D(),pool=[]
 function batch(geo,mat,n){
  const o=new T.InstancedMesh(geo,mat,n);o.count=0;o.frustumCulled=false;fleetRoot.add(o);pool.push(o)
  o.instanceMatrix.setUsage(T.DynamicDrawUsage);return o
 }
 const board=batch(cube,new T.MeshStandardMaterial({roughness:.9}),240)
 const hot=batch(rock,new T.MeshBasicMaterial(),320)
 // Integrate a short column through each turbulent plume. Each sample
 // both radiates and absorbs the light behind it. Cool soot shadows the fire.
 const cloud50=batch(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:{grain:{value:grain}},transparent:true,depthWrite:false,
  vertexShader:`
   varying vec2 uv50;varying vec3 state50;varying float depth50;
   void main(){
    vec4 center=modelViewMatrix*instanceMatrix[3];
    vec2 radius=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
    center.xy+=position.xy*radius;
    depth50=-center.z;uv50=position.xy;state50=instanceColor;
    gl_Position=projectionMatrix*center;
   }`,
  fragmentShader:noiseCode+`
  varying vec2 uv50;varying vec3 state50;varying float depth50;
  void main(){
   vec2 uv=uv50;
   float rr=dot(uv,uv);
   if(rr>=1.)discard;
   float age=state50.x,seed=state50.y,heat=state50.z;
   vec2 q=uv*3.6+vec2(seed*93.,seed*61.-age*4.);
   vec2 curl=vec2(nz(q*1.32+age),nz(q*1.17-age+71.))-.5;
   vec2 w=q+1.4*curl;
   float fine=mist(w*2.1-vec2(0.,age*5.));fine+=.28*(nz(w*15.+age*2.)-.5);
   float halfD=sqrt(1.-rr);
   float trans=1.;vec3 tint=vec3(0.);
   const int count50=${phoneMode?3:5};
   for(int j=0;j<count50;j++){
    float z=halfD*(1.-(float(j)+.5)*2./float(count50));
    vec2 p=w+z*vec2(1.53,-.87);
    float n=.43*nz(p)+.27*nz(p*2.18+curl+age)+.30*fine;
    float d=1.-rr-z*z+(n-.55)*1.58;
    float mass=smoothstep(.04,.61,d)*smoothstep(.0,.32,1.-rr);
    float hot=heat*(.42+.59*d+.69*(n-.44)-.29*uv.y+.25*(fine-.5));
    float light=smoothstep(.28,1.06,hot);
    float alpha=1.-exp(-mass*halfD*6.1/float(count50));
    vec3 ash=mix(vec3(.014,.012,.016),vec3(.18,.16,.16),clamp(.26+uv.y*.42+z*.3+.68*(fine-.5),0.,1.));
    ash+=vec3(.37,.055,.005)*max(0.,heat*.63-.29*uv.y);
    vec3 fire=vec3(1.59,.086,.003)*smoothstep(.13,.78,light)+vec3(1.,.68,.12)*pow(light,5.)+vec3(.8,.59,.31)*smoothstep(1.05,1.71,hot);
    tint+=trans*alpha*(ash+fire);
    trans*=1.-alpha;
   }
   float alpha=(1.-trans)*smoothstep(.4,3.,depth50)*(1.-smoothstep(1.18,1.95,age));
   if(alpha<.008)discard;
   gl_FragColor=vec4(tint/max(.001,1.-trans),alpha);
   #include <colorspace_fragment>
  }`
 }),120)
 cloud50.renderOrder=2
 const center50=V(),q50=new T.Quaternion(),scale50=V()
 const local50=Array.from({length:120},()=>({p:V(),d:0}))
 let used50=0
 function puff50(x,y,z,r,h,t,seed,heat){
  if(t<0||t>=1.95||r<.02||used50>=120)return
  const o=local50[used50++]
  o.p.set(x,y,z);o.d=o.p.distanceToSquared(cam.position)
  o.r=r;o.h=h;o.t=t;o.seed=seed;o.heat=heat
 }
 const order50=[]
 function fill50(){
  order50.length=0
  for(let i=0;i<used50;i++)order50.push(local50[i])
  order50.sort((a,b)=>b.d-a.d)
  for(const o of order50){
   M.compose(o.p,q50,scale50.set(o.r,o.h,1))
   cloud50.setMatrixAt(cloud50.count,M)
   cloud50.setColorAt(cloud50.count++,C.setRGB(o.t,o.seed,o.heat))
  }
  used50=0
 }
 function plume50(i,j,dt,x,y,z){
  const power=(j?.73:1)*(i>=4?.66:1)
  for(let l=0;l<(j?6:10);l++){
   const a=l*2.4+j*7+i*19,u=dt-.016*l
   if(u<=0)continue
   const swell=1-Math.exp(-u*7),gust=sin(a*37)**2
   const r=(5.1+3.7*gust)*power*swell*(1+.57*u)
   const dx=power*(4+6*gust)*swell
   const lift=(8+13*sin(a*21)**2)*u+4*swell
   const temp=(1.51-.34*gust)*(1-hill((u-.15-.13*gust)/.87))
   puff50(x+dx*cos(a)+4*u,y+lift,z+dx*sin(a),r,r*(1+.28*sin(a)),u,a,temp)
  }
 }
 // Splinters travel ballistically from the magazine into the flight corridor.
 // Use a fixed intercept, so turning the camera never drags debris along with it.
 // A shattered spar, with open splintered ends, scorched grain and smouldering seams.
 const plank50=(()=>{
  const g=new T.BoxGeometry(1,1,1,8,6,2),a=g.attributes.position
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
   const tear=.09*sin(64*x+3*z)+.059*cos(96*x+5*z)
   a.setXYZ(i,x*(.91+y*.19),y+(Math.abs(y)>.48?tear+.15*x:.045*x),z+.044*sin(6*y+4*x))
  }
  g.computeVertexNormals()
  const wood=new T.MeshStandardMaterial({roughness:.92})
  wood.onBeforeCompile=sh=>{
   sh.vertexShader='varying vec3 plankP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nplankP=position;')
   sh.fragmentShader='varying vec3 plankP;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    float grain50=plankP.x+.37*plankP.z+.017*sin(8.*plankP.y+plankP.x*13.);
    float ridges50=sin(151.*grain50)*sin(54.*grain50+.8*plankP.y);
    float smoulder50=abs(plankP.y)+.071*sin(grain50*38.)+.035*ridges50;
    float band50=1.-smoothstep(.007,.042,abs(smoulder50-.403));
    outgoingLight*= (.89+.29*ridges50)*(1.-.84*smoothstep(.3,.44,smoulder50));
    outgoingLight+=vec3(1.,.113,.007)*band50*(.31+.23*ridges50)+vec3(.042,.009,.002);
    #include <opaque_fragment>`)
  }
  return batch(g,wood,24)
 })()
 function nearBeam50(i,f,x,y,z,at){
  const when=[14,11,15,18][i],t=f-2
  if(t<0||t>when+8)return
  const side=i%2?1:-1
  const [px,py]=[[-28.7,26.3],[-17.5,16.35],[46.2,36.8],[49,6.5]][i]
  const u=t/(when-2),q=(1-Math.exp(-.034*t))/(1-Math.exp(-.034*(when-2)))
  const tx=flying34?px:X(at+when),ty=flying34?py:Y(at+when)+3.25
  const bx=x+(tx+side*[.35,2.25,1.4,.47][i]-x)*q
  const by=y+2+(ty+[.72,1.14,-.03,1.51][i]-y-2)*q+8*u*(1-u)
  const bz=-z+(z-at-when-4.8)*q
  const rot=.21*(t-when+2)*side+i*1.61
  temp.position.set(bx,by,bz);temp.rotation.set(.48+.31*rot,.63*rot,1.29+rot)
  temp.scale.set(.34,2.65+.53*sin(11*i),.16)
  temp.updateMatrix()
  plank50.setMatrixAt(plank50.count,temp.matrix);plank50.setColorAt(plank50.count++,C.setHex(0x975023))
 }

 const shardGeo=new T.IcosahedronGeometry(1,0)
 const vertices50=shardGeo.attributes.position
 for(let j=0;j<vertices50.count;j++){
  const x=vertices50.getX(j),y=vertices50.getY(j),z=vertices50.getZ(j)
  vertices50.setXYZ(j,x*(.84+.33*y),y+.32*x-.26*z,z*(1-.41*y))
 }
 shardGeo.computeVertexNormals()
 const chip50=batch(shardGeo,new T.MeshStandardMaterial({roughness:.83,flatShading:true}),170)
 const streak50=batch(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending}),340)
 streak50.renderOrder=5
 for(const [batch50,low,high] of [[chip50,.52,1.62],[streak50,1.13,3.35],[board,1.2,3.9],[hot,.75,2.1],[plank50,1.1,2.72]]){
   const mat=batch50.material,base=mat.onBeforeCompile,signature=mat.customProgramCacheKey()
   mat.customProgramCacheKey=()=>signature+'Near50'+high
   mat.onBeforeCompile=function(sh,r){
    base.call(this,sh,r)
    sh.vertexShader=sh.vertexShader.replace('#include <project_vertex>','#ifdef USE_INSTANCING\n transformed*=smoothstep('+low+', '+high+',-(modelViewMatrix*instanceMatrix[3]).z);\n #endif\n #include <project_vertex>')
   }
 }
 const axis50=V(0,1,0),vec50=V(),spin50=new T.Quaternion()
 function spall50(i,s,x,y,z,at){
  const f=s-at
  if(f<0||f>42)return

  const arrivals=[15,12,17,18],lanes=[[-28.8,25],[-16.5,16.3],[44,35],[49,6.6]]
  const k=i%2?1:-1,when=arrivals[i],ax=flying34?lanes[i][0]:X(at+when),ay=flying34?lanes[i][1]:Y(at+when)+3.1
  for(let j=0;j<(phoneMode?104:158);j++){
   const a=j*2.39996+17*i,big=j<7,coal=j%4===0,wood=j<33&&!coal
   const lag=.3+4*sin(a*15)**2,t=f-lag
   if(t<0)continue
   const span=when-lag+4.6*sin(a*3.27),u=t/span
   if(u>2.3)continue
   const r=big?1.9+2.6*sin(4*a)**2:2.3+10*cos(a*1.51)**2
   const sx=x+cos(a)*3,sy=y+2+2*sin(a),sz=-z+4*sin(a*4)
   const tx=ax+cos(a)*r,ty=ay+sin(a)*r*.78,tz=-at-when-3.7+2*cos(a*7)
   const drag=(1-Math.exp(-.028*t))/(1-Math.exp(-.028*span))
   const rise=5+5*cos(34*a)**2
   const px=sx+(tx-sx)*drag,py=sy+(ty-sy)*drag+rise*u*(1-u),pz=sz+(tz-sz)*drag
   const fade=1-hill((u-1.38)/.91)
   if(py< -4||fade<.01)continue
   if(wood||coal){
    const size=(big?.12+.046*cos(a):.053+.084*cos(21*a)**2)*fade
    put(chip50,coal?0x41241c:j%2?0xa55626:0x56311b,px,py,pz,size,size*(coal?1.34:4.6),size*.68,a+t*(.16+.2*sin(a)))
    if(coal)put(bloom,0xff4907,px,py,pz,5*size,5*size,1,0)
    if(big&&j%2===0&&u<1.18){
     const rad=(.74+.57*sin(a)**2)*hill(t/2)*(1-hill((u-.7)/.48))
     puff50(px,py,pz,rad,rad*.83,u,a,.81)
    }
   }else{
    const size=(.006+.014*sin(13*a)**2)*fade
    vec50.set((tx-sx)/span,(ty-sy+rise*(1-2*u))/span,(tz-sz)/span+1)
    const length=Math.min(.71,.16*vec50.length())*fade
    M.compose(center50.set(px,py,pz),spin50.setFromUnitVectors(axis50,vec50.normalize()),scale50.set(size,length,size))
    streak50.setMatrixAt(streak50.count,M)
    streak50.setColorAt(streak50.count++,C.setRGB(1.6,.15+.71*cos(a)**2,.038))
   }
  }
  // Front of the hot gas rolls over the camera after the faster sparks.
  if(i===2&&renderer.capabilities.isWebGL2)return
  for(let l=0;l<6;l++){
   const a=2.4*l+i*5,age=(f-1.6*l)/(when+5)
   if(age<=0||age>1.47)continue
   const q=age*(1.25-.25*age),r=(3.1+1.8*sin(a)**2)*hill(age/.61)
   const targetX=ax+k*(4+2*cos(a)),targetY=ay+4.7*sin(a)+2
   puff50(x+(targetX-x)*q,y+(targetY-y)*q+9*q*(1-q),-z+(z-at-when-8)*q,r,r*1.15,age*1.33,a,1.22*(1-hill((age-.41)/.85)))
  }
 }
 const page=new T.PlaneGeometry(1,1)
 const vapor=batch(page,new T.MeshBasicMaterial({map:cloudMap,transparent:true,opacity:.72,depthWrite:false}),144)
 const bloom=batch(page,new T.MeshBasicMaterial({map:halo,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),80)
 vapor.renderOrder=1;bloom.renderOrder=3
 function put(o,c,x,y,z,w,h,d,roll){
  if(w<.01||o.count>=o.instanceMatrix.count)return
  temp.position.set(x,y,z);temp.scale.set(w,h,d)
  if(o.geometry===page){temp.quaternion.copy(cam.quaternion);temp.rotateZ(roll)}
  else temp.rotation.set(roll,roll*.61,roll*.46)
  temp.updateMatrix();o.setMatrixAt(o.count,temp.matrix);o.setColorAt(o.count++,C.setHex(c))
 }
 // Secondary powder stores. Positions are world-space, independent of the rider.
 const cascade64=(()=>{
  const root=group(fleetRoot)
  const timber=harborMaterial(512,1024,(c,r)=>{
   c.fillStyle='#643519';c.fillRect(0,0,512,1024)
   for(let j=0;j<2200;j++){
    let x=r()*512,y=r()*1224-200
    c.strokeStyle=j%3?'rgba(35,9,4,.31)':'rgba(255,184,95,.26)'
    c.lineWidth=.38+2.4*r();c.beginPath();c.moveTo(x,y)
    c.bezierCurveTo(x+7*r(),y+69,x-6*r(),y+133,x+4*r(),y+289*r());c.stroke()
   }
   for(let i=0;i<22;i++){c.fillStyle='#190a07a0';c.fillRect(i*24,0,1.7,1024)}
  })
  const steel=new T.MeshStandardMaterial({color:0x353437,metalness:.72,roughness:.48})
  const bronze=new T.MeshStandardMaterial({color:0xbf823c,metalness:.52,roughness:.43})
  const line=new T.MeshStandardMaterial({color:0x332317,roughness:1})
  const coal=new T.MeshBasicMaterial({color:0xff841d})
  const hullG=new T.BufferGeometry()
  hullG.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  hullG.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  hullG.setIndex(bins[0].concat(bins[1]));hullG.computeVertexNormals()
  function pole(o,mat,a,b,r,tip=r,n=10){
   const v=b.clone().sub(a),l=v.length(),mid=a.clone().lerp(b,.5)
   const obj=mesh(o,new T.CylinderGeometry(tip,r,l,n),mat,mid.x,mid.y,mid.z)
   obj.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return obj
  }
  const defs=[[-16,3666,3647,1],[15,3676,3657,-1],[-14,3728,3700,1]]
  const crews=batch(new T.SphereGeometry(1,7,5),new T.MeshStandardMaterial({roughness:.86}),420)
  const hulls=defs.map(([x,z,at,k],i)=>{
   const h=part(root,x,0,-z),ship=group(h),hinge=part(h,0,5.4,0)
   const body=mesh(ship,hullG,flat,0,0,0)
   body.rotation.y=PI/2;body.scale.set(.51,.83,.64)
   pole(ship,timber,V(0,3,0),V(0,5.6,0),1.28,1.12)
   const burn={value:-1},sail=sparsOnFire(burn)
   for(let l of [-1,1]){
    const rig=spars[l<0?0:2].clone();ship.add(rig)
    rig.position.set(0,4.1,l*14);rig.scale.setScalar(.53);rig.rotation.y=l*.29
    for(const c of rig.children)if(c.geometry?.type==='PlaneGeometry')c.material=sail
    combineRigid(rig)
   }
   const shaft=group(hinge)
   pole(shaft,timber,V(),V(0,34,0),1.18,.59,28)
   for(let j=0;j<13;j++){
    let y=1+2.64*j,r=1.21-y*.017
    pole(shaft,steel,V(0,y-.16,0),V(0,y+.16,0),r,r,24)
    for(let m=0;m<6;m++){
     const a=m*PI/3
     mesh(shaft,new T.IcosahedronGeometry(.095,0),bronze,r*cos(a),y,r*sin(a))
    }
    if(j%3===1)for(let m=0;m<4;m++){
     const t=y+.28+m*.108
     pole(shaft,line,V(0,t,0),V(0,t+.087,0),r+.025,r+.025,18)
    }
   }
   for(let sign of [-1,1]){
    pole(shaft,timber,V(0,29,0),V(sign*10,29,0),.42,.14)
    pole(shaft,line,V(sign*9.9,29,0),V(0,33.8,0),.073)
    pole(shaft,line,V(sign*9.9,29,0),V(0,23,0),.078)
    pole(shaft,line,V(sign*.98,10,0),V(sign*1.57,22,0),.069)
   }
   const rag=new T.PlaneGeometry(17.9,6.1,34,12),attr=rag.attributes.position
   for(let j=0;j<attr.count;j++){
    const a=attr.getX(j),b=attr.getY(j),v=.5-b/6.1
    attr.setXYZ(j,a,b+v*v*(1.5*sin(17*a)**6+.6*cos(a*4)),.42+1.2*sin(PI*v)+.28*v*sin(4*a))
   }
   rag.computeVertexNormals()
   mesh(hinge,rag,sail,0,25.7,.66)
   for(let j=0;j<19;j++){
    const a=2.4*j,x=1.03*sin(a),z=1.03*cos(a)
    pole(shaft,j%5?timber:coal,V(x,.2,z),V(x*1.45,-.6-1.2*sin(a*7)**2,z*1.45),.16,.013,5)
   }
   combineRigid(shaft)
   return {x,z,at,k,h,ship,hinge,burn}
  })
  const splinters=batch(cube,new T.MeshStandardMaterial({roughness:.89}),210)
  const flares=batch(rock,new T.MeshBasicMaterial(),390)
  const droplets=batch(page,new T.MeshBasicMaterial({map:cloudMap,transparent:true,depthWrite:false,opacity:.66}),123)
  const links=[[-40,8,-3672,3631],[ -16,6,-3666,3647],[34,8,-3727,3685]]
  function burning(i,s){
   const {x,z,at,k,h,ship,hinge,burn}=hulls[i],dt=s-at
   h.visible=dt> -86&&dt<88
   if(!h.visible)return
   const a=clamp((dt-.6)/(i===0?23.1:i===1?17.55:22)),roll=hill((dt-5)/39),sink=hill((dt-19)/55)
   const fall=1.66*(.13*a+.87*a*a)-.155*bellRide(dt-25,2.1)+.13*sink
   hinge.rotation.z=-k*fall;hinge.rotation.x=.032*k*sin(a*PI)
   hinge.position.y=5.4-5*sink
   ship.rotation.z=k*roll*.66;ship.rotation.x=roll*.21
   ship.position.y=-7*sink+.19*sin(s*.18+i)*(1-roll)
   burn.value=dt/64
   // A burning timber crosses the water and ignites the next magazine.
   const [lx,ly,lz,launch]=links[i]
   for(let j=0;j<5;j++){
    const t=(s-launch-.65*j)/(at-launch)
    if(t<0||t>=1)continue
    const px=lx+(x-lx)*t,py=ly+(6-ly)*t+(35+7*j)*t*(1-t),pz=lz+(-z-lz)*t
    put(flares,0xffad23,px,py,pz,.42,1.65,.43,4*t+j)
    put(bloom,0xff5008,px,py,pz,7,7,1,0)
    puff50(px,py,pz,1.1,1.4,.12,j+6,1.3)
   }
   // Deck crew sprint away from the fire, then lift and tumble in the blast.
   for(let j=0;j<10;j++){
    const t=clamp((dt+16-j*.52)/17),u=clamp((dt-.6-j*.22)/14)
    const side=j%2?1:-1,xx=x+side*(2.15+j%3+u*(7+4*sin(j*1.8))),zz=-z+(j<5?1:-1)*(2+j%5*1.8+t*5+u*8)
    const yy=5.14+Math.abs(sin(s*.85+j))*.12+u*(17+6*cos(j*4)-27*u),spin=u*(6+j*.28)
    if(yy<0)continue
    function limb(col,dx,dy,dz,r,l){
     temp.position.set(xx+dx*cos(spin)-dy*sin(spin),yy+dy*cos(spin)+dx*sin(spin),zz+dz)
     temp.rotation.set(.21+u*4,0,spin);temp.scale.set(r,l,r*.82);temp.updateMatrix()
     crews.setMatrixAt(crews.count,temp.matrix);crews.setColorAt(crews.count++,C.setHex(col))
    }
    limb(0xf1f4ed,0,0,0,.31,.48);limb(0xd1a07b,0,.55,0,.18,.21);limb(0xffffff,0,.74,0,.23,.1)
    for(let b of [-1,1]){
     const stride=b*.32*sin(s*.92+j)
     limb(0x18345b,b*.14,-.59,stride,.135,.39);limb(0xe9ebeb,b*(.32+u*.23),u*.35,-stride,.115,.34)
    }
   }
   if(dt<0)return
   for(let j=0;j<3;j++){
    const t=(dt-3.75*j)/29
    if(t<0||t>1.49)continue
    const zz=-z+[0,11,-14][j]
    plume50(i+4,j,t,x-4*k,5,zz)
    const w=(j?22:31)*bellRide(t-.119,.114)
    put(bloom,0xff8e32,x-2*k,7,zz,w,w,1,0)
   }
   for(let j=0;j<89;j++){
    const b=j*2.4,age=dt-4.6*sin(b*1.6)**2
    if(age<=0||age>32)continue
    const r=(1-Math.exp(-age*.051))*(9+17*cos(j*2.7)**2)
    const px=x+r*cos(b),py=5+age*(.84+1.22*sin(j*4.32)**2-.069*age),pz=-z+r*sin(b)
    if(py< -1)continue
    const w=.057+.145*sin(7*b)**2
    put(j%3?splinters:flares,j%3?0x623119:0xffb241,px,py,pz,w,w*(4+9*cos(b)**2),w,b+age*.38)
   }
   for(let j=0;j<24;j++){
    const q=clamp((dt-17-j*.19)/17),b=j*2.4,w=4*sin(q*PI)
    put(droplets,0xb9e2f0,x+k*(16+q*10)+5*sin(b),-1+q*(27-26*q),-z+8*cos(b),w,w*2,1,b)
   }
  }
  return s=>{
   root.visible=s>3561&&s<3788
   if(root.visible)for(let j=0;j<3;j++)burning(j,s)
  }
 })()

 function breakShip(i,s){
  const {root,aft,bow,mast,flash,k}=ships[i],{x,y,z,at}=targets[i]
  root.visible=z-s<190&&z-s>-47
  if(!root.visible)return
  const age=(s-at)/46,t=Math.max(0,age),split=hill(t/.93),sink=hill((t-.59)/1.83)
  ships[i].age49.value=age
  const shove=0
  const drift=1-hill((age+.24)/.25)
  root.position.set(x,y-5+.24*sin(time*1.5+i)*drift,-z)
  root.rotation.x=.024*sin(time*1.86+i)*drift
  ships[i].animate(s-at)
  const flashSize=59*bellRide(age-.078,.128)+10*hill((age+.31)/.3)*(1-sink)
  flash.scale.set(flashSize,flashSize,1)
  flash.visible=flashSize>.1
  if(age<=0)return
  spall50(i,s,x,y,z,at)
  // Splinter velocity and ballistic drag. Long beams wheel out of the spray, then fall under gravity.
  const drag=1-Math.exp(-t*1.24)
  for(let j=0;j<(phoneMode?64:106);j++){
   const a=j*2.399+i,wood=j%3===0,r=drag*(10+34*sin(j*11.14)**2),h=y+t*(10+38*sin(7.31*j)**2-31*t)
   if(h<-6)continue
   const size=wood?.12+.22*cos(43*j)**2:.04+.14*sin(j*1.1)**2
   const xx=x+shove*.5+r*cos(a),zz=-z+r*sin(a),rot=a+t*(6+sin(j*8)*6)
   put(wood?board:hot,wood?(j%2?0x482319:0x94512a):j%2?0xff5e09:0xffcc63,xx,h,zz,size,size*(wood?12:4),size*.87,rot)
   if(j%7===1)put(bloom,0xff670a,xx,h,zz,2,2,1,0)
  }
  // Staggered magazine detonations toward the bow, then boiling water and drifting soot.
  for(let j=0;j<3;j++){
   const dt=t-[0,.176,.328][j]
   if(dt<=0)continue
   const off=[0,-12,13][j],u=clamp(dt/1.15),base=y-6*sink,xx=x+shove+off*Math.cos(root.rotation.y),zz=-z-off*Math.sin(root.rotation.y)
   const pulse=(j===0?1:.71)*(1-(u*.89))*hill(dt/.08)
   const haloSize=pulse*(41+18*cos(dt*9))
   put(bloom,0xff7e19,xx,base+3,zz,haloSize,haloSize,1,0)
   if(!renderer.capabilities.isWebGL2||j>0)plume50(i,j,dt,xx,base,zz)
  }
  for(let l=0;l<20;l++){
   const a=l*2.4,pt=clamp((t-.09-.19*cos(a)**2)/1.18)
   const r=8+18*pt,h=-3+(23+41*sin(a*7)**2)*pt*(1-pt),w=sin(PI*pt)*(4+6*cos(a)**2)
   put(vapor,0xffe9df,x+shove+r*sin(a),h,-z+r*cos(a),w,2*w,1,.54*sin(a))
  }
 }
 function update(s){
  fleetRoot.visible=s>3475&&s<3890
  if(!fleetRoot.visible)return
  for(const p of pool)p.count=0
  for(let i=0;i<targets.length;i++)breakShip(i,s);cascade64(s)
  fill50()
  for(const p of pool){
   p.visible=p.count>0
   if(p.visible){p.instanceMatrix.needsUpdate=true;p.instanceColor.needsUpdate=true}
  }
 }
 cloud50.setColorAt(0,C.setRGB(1,1,1));primer39.add(fleetRoot)
 return {targets,update}
}

function finale49(host){
 // Distances follow the course clock so pausing and restarting never desynchronise a fall.
 const root=group(host),wings=[],spans=[],chunks=[],beacons=[],ruins=[],fires=[]
 root.visible=false
 let seed=1949
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const ink=0x212838, gold=0xd0a05d,red=0x803127,light=0xe7d5b7
 const stone=harborMaterial(768,512,(c,r)=>{
  c.fillStyle='#392e2b';c.fillRect(0,0,768,512)
  for(let j=0;j<18;j++)for(let i=-1;i<13;i++){
   const x=(i+.5*(j%2))*64,y=j*28.5
   c.fillStyle='hsl(30,12%,'+(47+18*r())+'%)';c.fillRect(x,y,62,27)
   c.fillStyle='#ffe5be88';c.fillRect(x,y,61,2)
   c.fillStyle='#3c333a55';c.fillRect(x+59,y,3,27)
  }
  for(let i=0;i<440;i++){c.fillStyle='#24141b10';c.fillRect(r()*768,0,1+5*r(),512*r())}
 })
 const hot=new T.MeshBasicMaterial({color:0xff6b14,side:T.DoubleSide})
 const fireglass=harborMaterial(256,128,(c,r)=>{
  const grad=c.createLinearGradient(0,0,0,128)
  grad.addColorStop(0,'#471414');grad.addColorStop(.38,'#ee4810');grad.addColorStop(1,'#ffe293')
  c.fillStyle=grad;c.fillRect(0,0,256,128)
  for(let i=0;i<50;i++){c.fillStyle='#80000018';c.fillRect(r()*256,0,10,r()*96)}
  c.fillStyle='#201c24'
  for(let x=0;x<=256;x+=32)c.fillRect(x-3,0,6,128)
  for(let y=0;y<=128;y+=64)c.fillRect(0,y-3,256,6)
 })
 fireglass.emissiveMap=fireglass.map;fireglass.emissive.setHex(0xffad62)
 const clinker=basaltMat.clone()
 clinker.uniforms=basaltMat.uniforms
 clinker.vertexShader=clinker.vertexShader.replace('alt=position.y','alt=.83')
 clinker.fragmentShader=clinker.fragmentShader.replace('wp.x*.71+wp.z*.83,wp.y','wp.x*.68+wp.z*1.16,wp.y*1.5+wp.z*.13')
 function block(p,m,x,y,z,w,h,d){const v=mesh(p,cube,m,x,y,z);v.scale.set(w,h,d);return v}
 function eave(p,k,w,h,d){
  // A hipped roof, with a curved rising outer corner. Both halves move with the stonework.
  const g=new T.PlaneGeometry(1,1,24,20),a=g.attributes.position
  for(let i=0;i<a.count;i++){
   let u=a.getX(i)+.5,v=2*a.getY(i),t=Math.max(u,Math.abs(v))
   a.setXYZ(i,k*w*u,h+5.4*(1-t)**2+2.3*(u*v)**4,d*v)
  }
  g.computeVertexNormals();mesh(p,g,tiles)
  for(let j=0;j<12;j++){
   const u=(j+.5)/12,lip=h+2.3*u**4
   for(const side of [-1,1]){
    const edge=box(p,ink,k*w*u,lip-.33,side*d,w/11.6,1.03,1.1)
    edge.rotation.z=k*9*u**3/w
    box(p,gold,k*w*u,lip+.25,side*d,w/11.7,.19,1.14).rotation.z=edge.rotation.z
    box(p,red,k*w*u,lip-1.06,side*(d-1),.54,.68,3.5)
   }
  }
  box(p,ink,k*w,h+.56,0,1,1,d*2)
  tube(p,gold,.03,.62,3.4,k*w,h+3.9,d,6)
 }
 for(const k of [-1,1]){
  const p=part(root,-21,0,-4031)
  wings.push({k,p})
  block(p,stone,k*44,5,0,86,31,28)
  block(p,battlements,k*47,23,0,92,15,25)
  for(let i=0;i<9;i++){
   box(p,ink,k*(5+10*i),8,14.1,.94,34,1.5)
   box(p,gold,k*(5+10*i),21,15,1.31,1.03,.41)
   box(p,light,k*(5+10*i),31,11,5.5,2.6,3)
  }
  for(let h of [2,15,29.6]){
   box(p,ink,k*47,h,14,92,1.4,1.9)
   box(p,gold,k*47,h+.86,14,92,.22,2)
  }
  const plaque=harborMaterial(384,384,(c,r)=>{
   c.fillStyle='#dfd6b9';c.fillRect(0,0,384,384)
   for(let i=0;i<250;i++){c.fillStyle='#673d2310';c.fillRect(r()*384,0,r()*5,384*r())}
   c.strokeStyle='#172232';c.lineWidth=8;c.strokeRect(7,7,370,370)
   c.font='900 304px serif';c.fillStyle='#172232';c.textAlign='center';c.textBaseline='middle';c.fillText(k<0?'海':'軍',192,211)
  })
  mesh(p,new T.PlaneGeometry(21,21),plaque,k*14,15.3,15.4)
  for(const edge of [-1,1]){
   box(p,gold,k*14,15.3+edge*10.7,15.58,21.9,.56,.76)
   box(p,ink,k*14+edge*10.75,15.3,15.62,.44,22,.66)
  }
  for(let j=0;j<4;j++){
   const h=31+10*j,w=42-6*j,d=17-1.38*j
   block(p,battlements,k*w/2,h+4,0,w,8,d*1.52)
   box(p,red,k*w/2,h+1.16,.77*d,w,2.15,.94)
   for(let i=0;i<8;i++){
    const x=k*w*(i+.5)/8
    box(p,ink,x,h+4,.79*d,.39,8,.85)
    box(p,gold,x,h+1,.79*d,.77,.68,1.03)
   }
   eave(p,k,w+3,h+8,d)
  }
  for(let i=0;i<2;i++){
   let tower=part(p,k*(53+33*i),0,i?0:19)
   harborTower(tower,43-9*i)
  }
  // Fractured interior, charred in the recesses with veins of incandescent rock.
  for(let j=0;j<23;j++){
   const y=j*2.83-4,x=k*(.5+rnd()*1.08),d=j<12?14:11
   box(p,ink,x,y,0,2.72,3.1,2*d)
   for(let i=0;i<6;i++){
    const z=d*((i+.5)/3-1)
    const lava=mesh(p,rock,clinker,x-k*.95,y,z)
    lava.scale.set(1.1+rnd()*1.4,2.21,3.8);lava.rotation.set(sin(i+j),.28*sin(j*5),rnd())
    if((j+i)%4===0)block(p,hot,x-k*2.27,y,z,.23,.26,5.6).rotation.x=.62*sin(i*31+j)
   }
  }
  for(let i=0;i<7;i++){
   const h=i*8+1
   block(p,hot,-k*1.23,h,14.6,.52,9,.75).rotation.z=k*(i%2?.31:-.31)
   gleam(p,-k*1.29,h,15.2,0xff4507,10,16)
  }
  combineRigid(p,true)
  // Failing observation gallery, pivoted on its outer pier.
  let pier=part(root,-18+k*31,0,-4098)
  block(pier,stone,0,11,0,19,46,25)
  block(pier,battlements,0,36,0,21,14,24)
  harborTower(pier,48)
  combineRigid(pier,true)
  let wing=part(root,-18+k*31,46,-4098)
  spans.push({wing,k})
  block(wing,battlements,-k*15.5,0,0,31,7.8,14)
  eave(wing,-k,31,4,9)
  for(let j=0;j<7;j++){
   box(wing,red,-k*(2+j*4.4),-.3,7,.46,8,1.32)
   box(wing,ink,-k*(2+j*4.4),-4.18,0,1,1.5,16.7)
  }
  for(let z of [-6,6]){
   box(wing,ink,-k*15.5,-5.2,z,31,1,1.55)
   box(wing,gold,-k*15.5,-5.9,z,31,.4,1.2)
   for(let i=0;i<4;i++){
    box(wing,red,-k*(4+7.74*i),-2,z,.75,9.1,.76).rotation.z=(i%2?-1:1)*1.015
    box(wing,ink,-k*(7.9+7.67*i),-3,z,.41,5,.58)
   }
  }
  for(let i=0;i<5;i++){
   let lip=mesh(wing,rock,clinker,-k*.09,0,i*3-6)
   lip.scale.set(1.16,4.32,2.45)
  }
  // The upper keep rides the broken half-span. Nested eaves break the silhouette.
  for(let i=0;i<2;i++){
   let floor=part(wing,-k*(4+i*5),9+8*i,0),size=27-5*i
   block(floor,battlements,-k*size*.5,0,0,size,8,13)
   block(floor,fireglass,-k*size*.5,.25,6.61,size-.35,4.76,.22)
   box(floor,red,-k*size*.5,-2.33,6.85,size,.69,.92)
   for(let j=0;j<6;j++)box(floor,ink,-k*(.2+(size-.4)*j/5),0,6.7,.51,8,.91)
   eave(floor,-k,size,4,10)
  }
  for(let i of [0,1,3,4,6]){
   block(wing,fireglass,-k*(2+4.4*i),-.5,7.27,3.83,4.02,.2)
   box(wing,ink,-k*(2+4.4*i),-.5,7.48,.24,5,.24)
  }
  gleam(wing,-k*15,0,8,0xff4c0b,51,14)
  gleam(wing,-k*18,11,8,0xff7a07,38,28)
  combineRigid(wing,true)
  for(let j=0;j<7;j++){
   const z=4053+j*21+5*k,ht=[37,47,23,32,19,9,4][j]*(.78+.32*rnd())
   if(j===2)continue
   const x=-19+k*(j<2?34:30+rnd()*5)
   const base=part(root,x,0,-z)
   block(base,stone,0,ht*.5-6,0,16,ht+7,20)
   block(base,battlements,0,ht+1,0,17,8,19)
   block(base,fireglass,-k*8.61,ht+1,0,.24,3.7,17)
   block(base,fireglass,0,ht+1,9.61,15,3.75,.19)
   for(let i=0;i<4;i++)box(base,ink,-k*8.9,ht*.5,6*i-9,.9,ht+10,.72)
   for(let i=0;i<2;i++)box(base,ink,-k*8.8,ht-1.2+4.4*i,0,1.2,.44,20)
   let canopy=block(base,tiles,0,ht+5,0,19,1.82,20)
   canopy.rotation.z=k*(.19+.06*rnd())
   for(let i=0;i<10;i++){
    let b=mesh(base,rock,clinker,-k*(5+5*rnd()),rnd()*4,18*rnd()-9)
    b.scale.set(1+rnd()*3,3+6*rnd(),1+3*rnd())
    b.rotation.set(rnd(),rnd(),rnd())
   }
   combineRigid(base,true)
   ruins.push({base,k,z,ht,lean:rnd()*.11})
   fires.push({x:x-k*10,y:ht,z,base})
  }
 }
 // Staggered breaking fronts. Large fragments have a ballistic path, small cinders trail the pressure front.
 const dust=new T.InstancedMesh(rock,new T.MeshStandardMaterial({roughness:.91}),phoneMode?190:340)
 const sparks=new T.InstancedMesh(cube,new T.MeshBasicMaterial(),phoneMode?170:350)
 for(let inst of [dust,sparks]){root.add(inst);inst.frustumCulled=false;inst.instanceMatrix.setUsage(T.DynamicDrawUsage)}
 const xf=new T.Object3D()
 for(const [at,x,y,z] of [[3975,-21,22,4017],[3997,-21,37,4018],[4014,-21,9,4036],[4062,-18,43,4098],[4090,-18,37,4094],[4108,-33,21,4149],[4121,-1,30,4150],[4150,-29,14,4192]]){
  let flare=part(root,x,y,-z);gleam(flare,0,0,0,0xff3807,53,55);gleam(flare,0,0,0,0xffdd89,17,22)
  beacons.push({at,flare})
  for(let i=0;i<(phoneMode?52:98);i++){
   const k=i%2?1:-1,size=.16+1.26*rnd()**3
   chunks.push({at:at+18*rnd(),x:x+k*(2+12*rnd()),y:y+14*rnd()-7,z:-z+7*rnd(),vx:k*(rnd()*13-4),vy:4+rnd()*16,vz:7+15*rnd(),size,spin:2+6*rnd(),color:new T.Color([0x584039,0x281e22,0xb69875,0x713b27,0x8b8171][i%5])})
  }
 }
 const bolt=new T.Color(0xffb949),ember=new T.Color(0xff5310)
 function put(pool,c,x,y,z,w,h,d,r){
  if(pool.count>=pool.instanceMatrix.count)return
  xf.position.set(x,y,z);xf.scale.set(w,h,d);xf.rotation.set(r,.62*r,.34*r);xf.updateMatrix()
  pool.setMatrixAt(pool.count,xf.matrix);pool.setColorAt(pool.count++,c)
 }
 const ash=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:cloudMap,transparent:true,depthWrite:false,opacity:.61,side:T.DoubleSide}),130)
 ash.frustumCulled=false;root.add(ash)
 const gradients=[0xffab32,0xff4a03,0xbe3915,0x77362b,0x463639,0x3a3335,0x36343a,0x686467].map(c=>new T.Color(c))
 for(let inst of [dust,sparks,ash])inst.setColorAt(0,bolt)
 primer39.add(root)
 return function(s){
  root.visible=s>3780&&s<4201
  if(!root.visible)return
  const breakage=hill((s-3976)/45),shock=bellRide(s-3979,3),lean=hill((s-3990)/91)
  hot.color.setRGB(.21+3.4*breakage+6*shock,.042+.41*breakage+2*shock,.008+.07*breakage+.28*shock)
  for(let {p,k} of wings){
   p.position.x=-21+k*(.7+(flying34?11.1:18.7)*breakage+5*lean)
   p.position.y=-lean*15+.4*shock*k
   p.rotation.z=-k*(.067*breakage+.49*lean)
   p.rotation.x=.18*lean*k
   p.rotation.y=.09*k*breakage
  }
  fireglass.emissiveIntensity=1.28+.21*sin(time*11)+.22*sin(time*18)
  for(let {base,k,z,ht,lean} of ruins){
   base.visible=z>s-34&&z<s+143
   const drop=hill((s-z+48)/57)
   base.rotation.z=k*(lean-.04+.11*drop)
   base.rotation.x=drop*.32*sin(z)
   base.position.y=-ht*drop*drop*.42
  }
  ash.count=0
  for(let {x,y,z,base} of fires){
   if(!base.visible)continue
   for(let i=0;i<10;i++){
    const u=(time*.47+i*.1+z*.129)%1
    const edge=sin(PI*u),w=(12+16*u)*edge
    xf.position.set(x+cos(i*46)*3+u*u*8,y+base.position.y+u*(13+11*sin(i*32)**2),4*sin(i*75)-z)
    xf.scale.set(w*.81,w*1.26,1)
    xf.quaternion.copy(cam.quaternion);xf.rotateZ(1.4*u+.72*i)
    ash.setMatrixAt(ash.count,xf.matrix);ash.setColorAt(ash.count++,gradients[Math.floor(8*u)])
   }
  }
  for(let {wing,k} of spans){
   const t=clamp((s-4057-k*1.1)/61)
   wing.rotation.z=k*(.89*t*t)
   wing.position.y=46-19*t**4
   wing.position.z=-4098+32*t*t
   wing.rotation.x=.21*k*t*t
  }
  for(let {at,flare} of beacons)flare.scale.setScalar(.015+bellRide(s-at,6))
  dust.count=sparks.count=0
  for(let q of chunks){
   const t=(s-q.at)/34
   if(t<0||t>2.8)continue
   const x=q.x+q.vx*t,y=q.y+t*(q.vy-16*t),z=q.z+q.vz*t
   if(y< -10||z>10-s)continue
   put(dust,q.color,x,y,z,q.size,q.size*.74,q.size*1.36,q.spin*t)
   put(sparks,q.spin>5?bolt:ember,x+sin(q.spin)*3*t,y+4*t,z+3*t,.075,.076,1.88*(1-t/3),.2*q.spin)
  }
  for(let inst of [dust,sparks,ash]){inst.visible=inst.count>0;if(inst.visible){inst.instanceMatrix.needsUpdate=true;inst.instanceColor.needsUpdate=true}}
 }
}


function combust69(actor){
 const heat={value:0},clock={value:0},inv={value:new T.Matrix4()}
 const map=new Map()
 actor.traverse(o=>{
  if(!o.isMesh||!o.material?.isMeshStandardMaterial)return
  let old=o.material
  if(!map.has(old)){
   let m=old.clone(),fn=old.onBeforeCompile,id=old.customProgramCacheKey()
   m.customProgramCacheKey=()=>id+'|Plasma69'
   m.onBeforeCompile=function(shader,renderer){
    fn.call(this,shader,renderer)
    Object.assign(shader.uniforms,{burn69:heat,clock69:clock,inv69:inv})
    shader.fragmentShader='uniform float burn69,clock69; uniform mat4 inv69;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 p=(inv69*vec4(cameraPosition-vViewPosition*mat3(viewMatrix),1.)).xyz;
     float q=sin(8.*p.y+6.*p.x-clock69*6.)+.65*cos(15.*p.z+10.*p.y-clock69*8.);
     float edge=burn69-abs(p.y-3.22)*.21+q*.095;
     if(edge>.51)discard;
     float a=smoothstep(-.14,.23,edge);
     vec3 fire=mix(vec3(.002,.37,.98),vec3(.04,1.19,1.31),smoothstep(-1.,1.,q));
     fire=mix(fire,vec3(1.51,1.06,.13),smoothstep(1.17,1.52,q));
     outgoingLight=mix(outgoingLight,fire,a);
     #include <opaque_fragment>`)
   }
   map.set(old,m)
  }
  o.material=map.get(old)
 })

return {heat,clock,inv}
}
let makeMarco66,bird69,warmBird69,syncBlue69;
