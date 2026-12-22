 const wardrobe155=[],hidden155=new T.Matrix4().makeScale(.00001,.00001,.00001)
 const skin155=new T.MeshStandardMaterial({vertexColors:true,roughness:.78,side:T.DoubleSide})
 skin155.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec4 reflex155;attribute vec3 morph155;attribute float part155;varying vec3 grain155;varying float fabric155;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   float ripple=sin(reflex155.y+position.x*8.+position.z*13.+position.y*5.);
   float cloth=step(8.5,part155);
   float weight=mix(reflex155.x,reflex155.z*(.72+.34*ripple),cloth);
   if(abs(part155-6.)<.1)weight=reflex155.w;
   vec3 transformed=position+morph155*weight;
   transformed.z+=cloth*length(morph155)*.28*sin(reflex155.y*1.41+position.x*13.);
   grain155=position;fabric155=cloth;
  `)
  shader.fragmentShader='varying vec3 grain155;varying float fabric155;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=grain155*122.;
   float rough=fract(sin(dot(floor(p*3.),vec3(24.,1.75,7.7)))*43758.5);
   diffuseColor.rgb*=.956+.085*rough+.041*fabric155*sin(p.x*3.)*cos(p.y*3.);
  `)
 }
 stream128.bind('tailor155',buf=>{
  if(wardrobe155.length)return
  let v=new DataView(buf),o=0
  const word=()=>{let w=v.getUint16(o,true);o+=2;return w}
  const signed=()=>{let w=v.getInt16(o,true);o+=2;return w/10000}
  for(let j=0;j<16;j++){
   const n=word(),f=word(),xyz=[],rgb=[],norm=[],delta=[],tag=[],idx=[]
   for(let i=0;i<n;i++){
    xyz.push(signed(),signed(),signed())
    for(let k=0;k<3;k++)norm.push(v.getInt8(o++)/127)
    for(let k=0;k<3;k++)rgb.push((v.getUint8(o++)/255)**2.2)
    delta.push(signed(),signed(),signed());tag.push(v.getUint8(o++))
   }
   for(let i=0;i<3*f;i++)idx.push(word())
   const geo=new T.BufferGeometry()
   geo.setIndex(idx)
   for(const [name,array] of Object.entries({position:xyz,normal:norm,color:rgb,morph155:delta,part155:tag}))geo.setAttribute(name,new T.Float32BufferAttribute(array,name==='part155'?1:3))
   geo.setAttribute('reflex155',new T.InstancedBufferAttribute(new Float32Array(108*4),4))
   const m=batch149(geo,skin155,108);m.count=0;m.visible=false;m.name='Tailor155.'+j;wardrobe155.push(m);bind157('Extras'+(j>>3)+'/'+j%8,m)
  }
 })
 const turn155=new T.Quaternion(),sight155=V(),cam155=V(),rot155=new T.Quaternion(),pt155=V(),scale155=V(),matrix155=new T.Matrix4()
 function dress155(id,index,src,t,h){
  if(!wardrobe155.length)return false
  src[1].getMatrixAt(index,matrix155);pt155.setFromMatrixPosition(matrix155)
  const dist=pt155.distanceTo(localCam)
  if(dist>(phoneMode?62:h>0?95:68))return false
  // Cull costly detail behind the lens or well outside its projected cone.
  cam155.subVectors(pt155,localCam)
  if(cam155.dot(dir)<dist*.46-14)return false
  const jolt=h>0?Math.exp(-h*1.8):0
  const panic=hill((h+.29)/.39)*(1-hill((h-1.1)/1.25))
  const jaw=clamp(.13+.18*sin(t*6+id)+panic*(.68+.19*cos(h*13+id)))
  const blink=Math.max(0,cos(3*t+id*91))**63
  const wind=.13+.11*sin(4*t+id)+.89*panic+.43*jolt
  for(let part=0;part<8;part++){
   const m=wardrobe155[part+(id%2)*8],leg=part>4?1:0,bone=part===0?2:part===1?1:3+(part-2)%3
   const base=src[bone],old=part<2?index:index*2+leg
   base.getMatrixAt(old,matrix155)
   if(!part){
    matrix155.decompose(pt155,rot155,scale155)
    sight155.subVectors(localCam,pt155).normalize().applyQuaternion(turn155.copy(rot155).invert())
    const yaw=clamp(Math.atan2(sight155.x,sight155.z),-1,1),pitch=clamp(-Math.asin(clamp(sight155.y,-1,1)),-.46,.46)
    const catchEye=(.33+.64*panic)*(1-hill((dist-30)/64))
    rot155.multiply(turn155.setFromEuler(angle.set(catchEye*pitch-.26*jolt,catchEye*yaw,.13*sin(t*7+id)*panic,'YXZ')))
    scale155.x*=1+.063*sin(id*43);scale155.y*=1+.051*cos(id*37)
    matrix155.compose(pt155,rot155,scale155)
   }
   base.setMatrixAt(old,hidden155)
   m.setMatrixAt(m.count,matrix155)
   m.geometry.attributes.reflex155.setXYZW(m.count++,jaw,t*(13+id%6)+id*2.3,wind,Math.max(blink,jolt,.42*jaw+.46*panic*Math.pow(Math.max(0,sin(t*14+id)),6)))
  }
  return true
 }

 function begin155(){for(const m of wardrobe155){m.visible=false;m.count=0}}
 function end155(){for(const m of wardrobe155)if(m.count){m.visible=true;m.instanceMatrix.needsUpdate=m.geometry.attributes.reflex155.needsUpdate=true}}

 function crowd150(t){
  for(const m of arms153){m.count=0;m.visible=true}
  let count=0
  if(!bytes150)return
  dirty150=true
  for(const [id,k,start,launch,length,offset] of tracks150){
   const age=t*24-start
   if(age>=length||launch&&age<0)continue
   const frame=Math.max(0,age),i=Math.floor(frame),w=frame-i
   const wood=id>=216,step=wood?10:66
   const a=offset+i*step,b=i<length-1?a+step:a
   const read=n=>(view150.getInt16(a+n,true)*(1-w)+view150.getInt16(b+n,true)*w)/32
   const pos=positions[0].set(read(0),read(2),read(4))
   if(launch){
    const spread=.21+.79*hill((pos.y-3)/66)
    pos.x=54+(pos.x-52)*spread;pos.z=206+(pos.z-206)*spread
   }
   const sway=hill(-age/18),phase=id*3.87+t*(3.2+.43*(id%5))
   const stab=Math.pow(Math.max(0,sin(phase)),3),flinch=Math.pow(Math.max(0,-sin(phase)),3)
   const alert=hill((t-6.3-.17*(id%13))/1.65),brace=hill((age+53)/35)*sway
   const side=id%2?-1:1
   if(!wood){
    pos.x+=sway*(side*(1.16+1.21*stab-.82*flinch)+.57*sin(phase*.51))
    pos.z+=sway*(.85*sin(phase*.78)+.87*alert*cos(id*47))
    pos.y-=sway*k*(.073*flinch+.13*stab+.13*brace)
   }
   for(let j=0;j<(wood?1:15);j++){
    const n=6+4*j,r=rotations[j].fromArray(bytes150,a+n).normalize()
    r.slerp(q1.fromArray(bytes150,b+n).normalize(),w)
    if(wood){
     slabs149.setMatrixAt(slabs149.count++,mp.compose(pos,r,unit.fromArray(k)))
     break
    }
    if(sway){
     guard154(r,j,id,phase,stab,flinch,brace,sway)
    }
    if(j){
     const [parent,from,to]=pivots[j-1]
     positions[j].copy(from).applyQuaternion(rotations[parent]).sub(p1.copy(to).applyQuaternion(r)).multiplyScalar(k).add(positions[parent])
    }
    const model=cast122[j<9?j:j-6]
    model.setMatrixAt(j<3?count:count*2+(j>=9?1:0),mp.compose(positions[j],r,unit.setScalar(k)))
   }
   if(wood)continue
   const tailored=dress155(id,count,cast122,t,age/24)
   wield153(id,k,age,launch,t)
   const pirate=id%2===1
   cast122[2].setColorAt(count,pirate?tint149.set(0xbf7957):white150)
   cast122[1].setColorAt(count,pirate?tint149.set([0x942128,0x532461,0x95421d][id%3]):white150)
   if(!tailored&&pirate){
    unit.set(0,.094*k,0).applyQuaternion(rotations[0]).add(pos)
    belts149.setMatrixAt(belts149.count++,mp.compose(unit,rotations[0],p1.setScalar(k*1.56)))
   }
   if(age>0&&Math.abs(pos.y-floorY)<5.5){
    const size=2.6+.8*sin(t*8+id)
    put(foam149,foam149.count++,pos.x,floorY+.38,pos.z,1.57,0,id,size,size,.25)
   }
   count++
  }
  for(const m of arms153){m.instanceMatrix.needsUpdate=true;m.visible=m.count>0}
  for(let j=0;j<cast122.length;j++){
   const m=cast122[j];m.count=count*(j<3?1:2);m.visible=count>0;m.instanceMatrix.needsUpdate=true
  }
  if(cast122[1].instanceColor)cast122[1].instanceColor.needsUpdate=true
  if(cast122[2].instanceColor)cast122[2].instanceColor.needsUpdate=true
  belts149.instanceMatrix.needsUpdate=slabs149.instanceMatrix.needsUpdate=true
 }
