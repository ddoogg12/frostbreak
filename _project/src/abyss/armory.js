 function batch149(g,material,count){
  const m=new T.InstancedMesh(g,material,count);root.add(m);m.frustumCulled=false;return m
 }
 const smoke149=batch149(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:vapor,color:0x100e19,transparent:true,side:T.DoubleSide,depthWrite:false,opacity:.96}),172)
 const foam149=batch149(new T.TorusGeometry(1,.064,5,26),new T.MeshBasicMaterial({color:0x514565}),216)
 const slabs149=batch149(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.93}),248)
 const belts149=batch149(new T.CylinderGeometry(.228,.224,.143,10),new T.MeshStandardMaterial({color:0xba2821}),216)
 const tint149=new T.Color()
 for(let j=0;j<248;j++)slabs149.setColorAt(j,tint149.set([0x75695c,0x957146,0x988c83,0x676574,0x4a3931][j%5]))
 // Static weapon parts are merged by type. The 15-body rig drives their grip.
 function armory153(type){
  const xyz=[],rgb=[]
  function piece(geo,col,x,y,z,angle=0){
   geo.rotateX(angle);geo.translate(x,y,z)
   const c=new T.Color(col),p=geo.attributes.position,a=geo.index
   for(let n=0;n<(a?a.count:p.count);n++){
    const i=a?a.getX(n):n
    xyz.push(p.getX(i),p.getY(i),p.getZ(i));rgb.push(c.r,c.g,c.b)
   }
   geo.dispose()
  }
  function bar(color,z,w,len,h,y=0,r=0){piece(new T.BoxGeometry(w,h,len),color,0,y,z,r)}
  const wood=0x63361e,iron=0x27303a,silver=0xc6dae4,gold=0xe0a13a
  if(type===0){
   bar(wood,-.32,.128,.91,.17,-.04,-.12);bar(iron,.68,.108,1.49,.126,.092)
   bar(gold,.19,.145,.08,.21);bar(gold,1.19,.122,.062,.16,.085)
   bar(iron,1.41,.13,.076,.14,.095)
  }else if(type===1){
   bar(wood,.33,.078,2.68,.078)
   bar(gold,1.63,.12,.14,.12)
   piece(new T.ConeGeometry(.142,.67,5),silver,0,0,2,1.571)
  }else{
   bar(wood,0,.078,.55,.078);bar(gold,.19,.15,.066,.38)
   if(type===2){
    bar(silver,.65,.052,.89,.148);bar(silver,1.3,.043,.46,.125,.046,-.21)
    bar(silver,1.61,.032,.23,.079,.137,-.4)
   }else{
    bar(wood,.51,.081,1.38,.082);bar(iron,1.13,.197,.36,.56)
    bar(silver,1.12,.115,.56,.23,-.33)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals()
  return batch149(g,new T.MeshStandardMaterial({vertexColors:true,metalness:.35,roughness:.46,side:T.DoubleSide}),216)
 }
 const arms153=[0,1,2,3].map(armory153),weaponQ153=new T.Quaternion(),grip153=V(),twist153=new T.Quaternion(),axis153=V(0,1,0)
 function wield153(id,k,age,launch,t){
  const type=id%2?(id%6===1?3:2):(id%6===0?0:1),m=arms153[type]
  const gesture=sin(id*9+t*(3.3+id%3)),cut=hill(-age/11)
  grip153.copy(positions[11])
  weaponQ153.copy(rotations[11]).multiply(twist153.setFromAxisAngle(Xaxis,(type===0?.27:-.36)+cut*.37*gesture))
  if(launch||age>=0){
   const dt=age/24
   const lose=hill((dt-.3)/.63)
   weaponQ153.multiply(twist153.setFromAxisAngle(axis153,lose*dt*(3.4+sin(id))))
   grip153.x+=lose*(2+4*sin(id));grip153.y-=lose*dt*dt*2;grip153.z+=lose*5*cos(id)
  }
  m.setMatrixAt(m.count++,mp.compose(grip153,weaponQ153,unit.setScalar(k)))
 }

 const tracks150=ASSET("tracks-0")
 let bytes150,view150
 stream128.bind('physics150',buf=>{bytes150=new Int8Array(buf);view150=new DataView(buf)})
 const white150=new T.Color(0xffffff),lean150=new T.Quaternion()
 let dirty150=false
