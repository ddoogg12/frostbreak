const models76={},batches=[]
function batch(g,n,mat){
 const o=new T.InstancedMesh(g,mat,n);o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage)
 stage.add(o);o.setColorAt(0,new T.Color());o.count=0;batches.push(o);return o
}
for(const k of ['Marine','Officer','Arm','Boot','Steel'])models76[k]=batch(model(k),350,coatMat)
const shade=new T.Color(),parent=new T.Object3D(),scratch=new T.Matrix4()
function stamp(o,m,c=0xffffff){
 if(o.count>=o.instanceMatrix.count)return
 o.setColorAt(o.count,shade.setHex(c));o.setMatrixAt(o.count++,m)
}
function limb(name,x,y,z,ax,az,c){
 temp.position.set(x,y,z);temp.rotation.set(ax,0,az);temp.scale.setScalar(1);temp.updateMatrix()
 stamp(models76[name],scratch.multiplyMatrices(parent.matrix,temp.matrix),c)
}
let posesBase77;stream128.bind("posesBase77",b=>posesBase77=new DataView(b))

const units77=ASSET("units-0")
const segment77='PCHUFKTLBUFKTLB'.split('').map((k,i)=>i>=9?null:batch(model('R'+k),i<3?216:432,coatMat))
let poses79;stream128.bind("poses79",b=>poses79=new DataView(b))

const units79=[[1.7835289449617266,19.651390063639685],[1.8234713488444685,19.691619170277455],[1.6844796459004283,19.649268979036194],[1.7849956085905432,19.645548092926674],[1.9681094468757512,19.603520956089344],[1.6390598082169892,19.647177528956938],[1.662733777575195,19.63055485087805],[1.861166877411306,19.607628047329364],[1.5910430676862597,19.68280127596067],[1.641194745860994,19.623935713693612],[1.7301027468964458,19.65921666478378],[1.963396343253553,19.726266179438102],[1.6513532448932529,19.691797407965375],[1.646399599276483,19.571843083017736],[1.8406099913641811,19.56676754086411],[1.7432074436172844,19.557520830508462],[1.9380634159967305,19.577557563418864],[1.5811978059634566,19.499157724620275],[1.6182789484784008,19.555113628844794],[1.8421236160025,19.55072997980396],[1.9101970184966923,19.616688668815645],[1.9221128034219146,19.574936499274568],[1.6771330557391049,19.59477356732654],[1.6916682979092001,19.625289506855978],[1.5767774898931384,19.53331215742404],[1.9356680291518569,19.497082424660675],[1.861195750646293,19.52508355322433],[1.7133649268373847,19.53596993297165],[1.936828267686069,19.44272091996585],[1.8783869206532837,19.508193652790233],[1.684490470699966,19.46925027784803],[1.5587369402870537,19.474769582517403],[1.8993727893754841,19.515480005521805],[1.6767929154261947,19.540422788977647],[1.6510406534001232,19.55915644911675],[1.8693077757582068,19.59232968859709],[1.8034344924613834,19.474114545371172],[1.80740945097059,19.484127101606678],[1.9348697362467646,19.4004996603618],[1.6366008707508446,19.426075480094877],[1.6580368144437672,19.452415342443807],[1.53675996478647,19.35172603201565],[1.9400011567398905,19.356954843937476],[1.7221396627649666,19.43347305129692],[1.5822031928226352,19.42749077774198],[1.561367894373834,19.443365084965567],[1.6204583523795009,19.474722507248693],[1.7774475893005728,19.528321076306735],[1.8049570650979878,19.547173987304436],[1.8077566772326827,19.49923983996185],[1.9202647606655956,19.381412822761742],[1.5640480878576637,19.365461827260297],[1.7853218687698245,19.35269624148593],[1.8724497508630158,19.31105312560649],[1.6934438190981747,19.27122835920829],[1.8334645959362388,19.307545529269497],[1.5323210413381458,19.40210156624331],[1.901970552764833,19.37781618442306],[1.6640189651772381,19.466636666810768],[1.6872205510362983,19.50322066805367],[1.6049780203029513,19.543124557585788],[1.7128425204381348,19.44931144827131],[1.7860136364027859,19.415636154256433],[1.6568393906578422,19.2795380064879],[1.7923162431642412,19.292772369408205],[1.6715890913829208,19.22682093184825],[1.683451270274818,19.20926738340658],[1.9438445523008705,19.33566628748934],[1.5533591474220156,19.307074810492058],[1.8147337030991912,19.339594317945373],[1.5303553042933344,19.437575325083113],[1.539759473465383,19.49507705146871]]
const pirate79=[0x9c1521,0x40225f,0xeb7318,0x142d38,0x226b69]
// Reuse articulated body pivots; remove the marine visor and scarf on the opposing crew.
function freebooter79(key){
 const g=model(key).clone(),p=g.attributes.position,c=g.attributes.color
 const tint=new T.Color()
 for(let i=0;i<p.count;i++){
  const y=p.getY(i),z=p.getZ(i),x=p.getX(i)
  if(key==='RH'){
   if(c.getZ(i)>c.getX(i)*2&&y>.055){
    p.setZ(i,z*.51)
    tint.setHex(0x481822)
   }else if(y>.079&&c.getZ(i)>.52){
    tint.setHex(y>.2?0x4b1f24:0xd42b20)
    p.setY(i,y*.85+.022)
   }else continue
  }else{
   if(c.getZ(i)>c.getX(i)*2)tint.setHex(0x33221d)
   else continue
  }
  c.setXYZ(i,tint.r,tint.g,tint.b)
 }
 g.computeVertexNormals()
 return batch(g,36,coatMat)
}
const raiders79=[null,freebooter79('RC'),freebooter79('RH')]

segment77.slice(0,9).forEach((m,i)=>bind157('QuakeCrowd/'+i,m))
raiders79.slice(1).forEach((m,i)=>bind157('QuakeCrowd/'+(i+1),m))
const q77=new T.Quaternion()
function rotation77(q,j,poses77){
 return q.set(poses77.getInt8(j+6),poses77.getInt8(j+7),poses77.getInt8(j+8),poses77.getInt8(j+9)).normalize()
}
function rag77(t,field=false){
 const poses77=field?poses79:posesBase77, armyUnits=field?units79:units77, count=armyUnits.length
 const f=clamp((t-(field?19:7))*24,0,field?144:168),i=Math.min(field?143:167,Math.floor(f)),u=f-i,stride=count*150
 function coord(j){return ((1-u)*poses77.getInt16(j,true)+u*poses77.getInt16(j+stride,true))/64}
 for(let n=0;n<count;n++){
  const [k,arrival]=armyUnits[n],start=i*stride+n*150,x=coord(start),y=coord(start+2),z=coord(start+4)
  if(Math.abs(x)>145||z>135||!inView80(x,y,z,3.37*k))continue
  if(y<11)cast(x,z,k*(1.13+.33*hill(y/7)),k*.67)
  const sway=.045*sin(t*4+n*13)*hill((arrival-t)*4)
  temp.scale.setScalar(k)
  for(let a=0;a<15;a++){
   const j=start+a*10
   temp.position.set(coord(j)+sway*(coord(j+2)-y),coord(j+2),coord(j+4))
   rotation77(temp.quaternion,j,poses77).slerp(rotation77(q77,j+stride,poses77),u)
   const piece=a>=9?a-6:a, pirate=field&&n%2
   const tint=pirate&&(piece===1||piece===3)?pirate79[n%5]:n%3?0xffffff:0xd1e3ff
   temp.updateMatrix();stamp((pirate&&raiders79[piece])||segment77[piece],temp.matrix,tint)
  }
 }
}
// Harbour keep. The unbroken wall and its debris share the same masonry UVs.
function keep79(){
 let seed=7993
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const atlas=document.createElement('canvas');atlas.width=1536;atlas.height=1152
 const ctx=atlas.getContext('2d')
 function fill(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 fill(0,0,1536,1152,'#68747c')
 for(let y=0;y<1152;y+=18)for(let x=-24*(y/18%2);x<1536;x+=48){
  const l=153+Math.floor(31*r())
  fill(x,y,47,17,'rgb('+l+','+(l+7)+','+(l+9)+')')
  fill(x,y,47,1,'#ccd0c9')
 }
 for(let y of [0,120,466,678,890,1110]){
  fill(0,y,1536,46,'#52616a');fill(0,y,1536,25,'#ccc9bb');fill(0,y,1536,6,'#ebe4d5')
  for(let x=10;x<1536;x+=48)fill(x,y+26,24,12,'#899498')
 }
 for(let x=0;x<1536;x+=128){
  fill(x,120,23,1032,'#616f74');fill(x,120,13,1032,'#ded9c6')
  for(let y of [64,540,752,964])for(let dx of [36,76]){
   const h=y<100?40:92
   fill(x+dx,y,28,h,'#dad3c4');fill(x+dx+1,y,26,h-4,'#202f3d');fill(x+dx+4,y+8,20,h-14,'#3c5059')
   fill(x+dx+13,y,3,h,'#1c2634');fill(x+dx,y+h*.41,27,4,'#1c2634')
  }
 }
 fill(395,160,746,300,'#53606b');fill(404,165,728,282,'#e0d7bd')
 ctx.font='900 253px serif';ctx.textAlign='center';ctx.fillStyle='#142939'
 ctx.fillText('海',585,394);ctx.fillText('軍',951,394)
 for(let x of [230,1190]){
  fill(x,145,110,484,'#142e48');fill(x+9,149,4,476,'#dfae5d');fill(x+97,149,4,476,'#dfae5d')
  ctx.fillStyle='#f3e5bd';ctx.font='bold 77px serif';ctx.fillText('正',x+55,326);ctx.fillText('義',x+55,426)
 }
 for(let i=0;i<8900;i++)fill(r()*1536,r()*1152,1+r()*2,2+r()*79,'rgba(33,32,29,.078)')
 const image=ctx.getImageData(0,0,1536,1152)
 for(let i=0;i<image.data.length;i+=4){
  const n=(r()-.5)*39
  for(let j=0;j<3;j++)image.data[i+j]+=n
 }
 ctx.putImageData(image,0,0)
 const texture=new T.CanvasTexture(atlas);texture.colorSpace=T.SRGBColorSpace
 // 60 Hz local-space rigid transforms. The model's initial shape is the fracture atlas.
 const data80=ASSET("collapse-0");let frames80;stream128.bind("collapse",b=>frames80=new Int16Array(b))
 function decode80(str){
  const s=atob(str),bytes=new Uint8Array(s.length)
  for(let j=0;j<s.length;j++)bytes[j]=s.charCodeAt(j)
  return new Int16Array(bytes.buffer)
 }
 const chunks=data80.p, stride=chunks.length*7
 const points=[],uv=[],colors=[],kind=[],depth=[],rest=[]
 const vi=V(),rot=new T.Quaternion(),matrix=new T.Matrix4(),one=V(1,1,1)
 const vec=V(),prev=V(),axis=V(0,1,0)
 const iron=batch(new T.CylinderGeometry(1,1,1,6),570,new T.MeshStandardMaterial({roughness:.63,metalness:.4}))
 // Local Z follows the timbers. Surface patterns stay locked to the Blender body.
 function roofSurface80(glazed){
  const mat=new T.MeshStandardMaterial({roughness:glazed?.49:.86,metalness:glazed?.12:.025,vertexColors:true,side:T.DoubleSide})
  mat.customProgramCacheKey=()=>glazed?'cap80':'timber80'
  mat.onBeforeCompile=s=>{
   s.uniforms.grain={value:grain}
   s.vertexShader='varying vec3 billet80;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbillet80=position;')
   s.fragmentShader=noiseCode+'\nvarying vec3 billet80;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 wood80=vec2(billet80.x+.89*billet80.y,billet80.z);
    vec2 fibre80=wood80*vec2(32.,9.);
    float broad80=nz(fibre80*.36);
    float warped80=wood80.x+.056*broad80+.015*sin(16.*wood80.y);
    float grain80=nz(vec2(warped80*99.,wood80.y*23.));
    float chip80=nz(wood80*vec2(67.,234.));
    float shade80=mix(.54+grain80*.64+chip80*.31,.56+.56*chip80+.32*broad80,${glazed?'1.':'0.'});
    float split80=smoothstep(.79,.95,grain80+.12*broad80);
    float height80=.014*grain80+.009*chip80-.019*split80;
    diffuseColor.rgb*=shade80*(1.-.45*split80);
    diffuseColor.rgb+=vec3(.027,.026,.021)*smoothstep(.76,.97,chip80);
   `).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec3 tx80=normalize(dFdx(vViewPosition)+vec3(1.e-8)),ty80=normalize(dFdy(vViewPosition)+vec3(1.e-8));
    normal=normalize(normal+19.*(tx80*dFdx(height80)+ty80*dFdy(height80)));
   `)
  }
  return mat
 }
 // Create reusable profiles only once. Split lengths and cut edges break the comb silhouette.
 function section80(rows,solid=true){
  const p=[],c=[]
  function tri(a,b,d,g){
   for(const v of [a,b,d]){p.push(v[0],v[1],v[2]);const k=g*(v[3]??1);c.push(k,k,k)}
  }
  for(let j=1;j<rows.length;j++){
   const lo=rows[j-1],hi=rows[j]
   for(let i=0;i<lo.length-(solid?0:1);i++){
    const n=(i+1)%lo.length,g=j===1?.72:1
    tri(lo[i],lo[n],hi[n],g);tri(lo[i],hi[n],hi[i],g)
   }
  }
  if(solid)for(let i=2;i<rows[0].length;i++){
   const a=rows[0],b=rows[rows.length-1]
   tri(a[0],a[i],a[i-1],1.25);tri(b[0],b[i-1],b[i],1.38)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  g.computeVertexNormals()
  return g
 }
 const cedar80=roofSurface80(false),porcelain80=roofSurface80(true)
 function joist80(broken){
  const outline=[[-.5,-.36],[-.41,-.5],[-.22,-.5],[-.1,-.49],[.06,-.5],[.16,-.48],[.43,-.48],[.5,-.41],[.5,.4],[.41,.5],[-.42,.5],[-.5,.39]]
  return section80([-.5,-.45,.42,.5].map((z,i)=>outline.map(([x,y],j)=>{
   const splinter=broken&&i===3?[.001,-.031,.069,-.056,.009,.084,-.03,.017,-.024,.023,.003,-.017][j]:0
   return [x*(i===3?.94:1),y,z+splinter,j<2||j===11?.55:1]
  })))
 }
 const timber=batch(joist80(false),3400,cedar80)
 const torn80=batch(joist80(true),2700,cedar80)
 const caps80=[]
 for(let n=0;n<7;n++){
  const base=-.5+n/7
  for(const [dz,rgb,rad] of [[.001,.36,.435],[.117,.99,.475],[.125,1.33,.50],[.141,.87,.49]]){
   const row=[]
   for(let i=0;i<=6;i++){
    const a=PI*i/6
    row.push([rad*cos(a),rad*1.9*sin(a),base+dz,rgb*(.71+.28*sin(a))])
   }
   caps80.push(row)
  }
 }
 const slate80=batch(section80(caps80,false),1000,porcelain80)
 const boltGeo80=new T.CylinderGeometry(.48,.5,1,7)
 const pin80=batch(boltGeo80,2600,new T.MeshStandardMaterial({roughness:.56,metalness:.62}))
 const coinGeo80=new T.CylinderGeometry(.44,.50,1,12);coinGeo80.rotateX(PI/2)
 const coin80=batch(coinGeo80,980,new T.MeshStandardMaterial({roughness:.49,metalness:.34}))
 let cedarSeed80=8130
 const knot80=()=>((cedarSeed80=Math.imul(cedarSeed80,1664525)+1013904223>>>0)/4294967296)
 // Long shots use the original low-poly boxes and a simplified six-sided ceramic shell.
 const timberFar80=batch(cube,2750,new T.MeshStandardMaterial({roughness:.82}))
 const slateFar80=batch(section80([-.5,.5].map(z=>[0,1,2,3,4].map(j=>[.49*cos(j*PI/4),.89*sin(j*PI/4),z,1])),false),660,porcelain80)

 const grit=batch(new T.DodecahedronGeometry(1),820,new T.MeshStandardMaterial({roughness:.93,flatShading:true}))
 const dustTexture=new T.CanvasTexture(shadowTex80())
 function shadowTex80(){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=96
  const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(48,48,1,48,48,48)
  g.addColorStop(0,'rgba(26,21,27,.85)');g.addColorStop(.45,'rgba(27,25,35,.57)');g.addColorStop(1,'rgba(29,26,33,0)')
  ctx.fillStyle=g;ctx.fillRect(0,0,96,96);return canvas
 }
 const contact=batch(new T.PlaneGeometry(2,2),510,new T.MeshBasicMaterial({map:dustTexture,transparent:true,opacity:.55,depthWrite:false}))
 const list=[],nearRods=[]
 function vertex(p,v,type,shade,rim){
  const x=p.c[0]+v.x,y=p.c[1]+v.y,z=p.c[2]+v.z
  points.push(v.x,v.y,v.z);rest.push(x,y,z);uv.push((x+60)/120,y/90)
  kind.push(type);colors.push(shade,shade,shade);depth.push(rim)
 }
 for(const p of chunks){
  p.center=V(...p.c);p.q=new T.Quaternion();p.radius=Math.cbrt(p.vol)*.74
  p.start=points.length/3
  if(p.roof){
   const [style,x,y,z]=p.roof
   const add=(c,i,j,k,w,h,d,geo=timber)=>list.push([p,c,V(i,j,k),V(w,h,d),geo])
   if(style===1){
    add(0x988573,0,0,0,x,y,z)
    for(let j=1.72;j<x-.8;j+=3.42){
     add(0x29282a,j-x*.5,.3,z*.5,1.66,y*.66,.26)
     add(0x715d47,j-x*.5,.2,z*.5+.17,.23,y*.74,.24)
     add(0xc2b99f,j-x*.5,-y*.31,z*.5+.16,2.36,.36,.61)
    }
   }else{
    if(style!==3){
     const thick=style===2?y:2.99
     add(0x43352d,0,.04,0,x,thick*.72,z-.16)
     add(0x261e1e,0,-.39*thick,-2.7,x,.47,.81)
     add(0x876442,0,-.36*thick,3.25,x,.43,.66)
     for(let j=.61;j<x-.23;j+=1.48){
      const cut=knot80()<.41?1.64+knot80()*2.53:.32*knot80()
      const pos=j-x*.5
      add(knot80()<.5?0x6f4830:0x8d6346,pos,-.44*thick,-cut*.5,.74,.67,z-.37-cut,torn80)
      if(cut<1.4)add(0x46312a,pos,-.45*thick,z*.5-.97,.83,.75,.54)
      for(const d of [-2.7,2.33])add(0x6c5f45,pos,-.44*thick-.34,d,.215,.12,.215,pin80)
     }
    }
    if(style!==2){
     const y0=style===3?-.08:1.51
     const count=Math.max(2,Math.round(x/1.26)),width=x/count
     for(let i=0;i<count;i++){
      const pos=-x*.5+width*(i+.5),gap=knot80(),cut=gap<.28?1.8+3.4*knot80():.61*knot80()
      const d=z-.27-cut,off=-cut*.5
      const nib=gap<.22?.72+.31*gap:1
      add(knot80()>.54?0x725139:0x533b2e,pos,y0-.12,off,width*.996,.24,d,torn80)
      add(0x2b4148,pos,y0+.025,off-d*(1-nib)*.5,width,.14,d*nib-.15)
      add([0x34505b,0x41606a,0x547481,0x3d515c][Math.floor(knot80()*4)],pos,y0+.07,off-d*(1-nib)*.5,width*.91,.42,(d-.09)*nib,slate80)
      if(nib===1){
       add(0x364850,pos,y0+.215,d*.5+off,width*.76,.69,.14,coin80)
       add(0xa7874d,pos,y0+.215,d*.5+off+.084,width*.32,.29,.064,coin80)
      }
      for(const cross of [-3.32,1.22])add(0x524337,pos,y0-.39,cross,.185,.11,.185,pin80)
     }
     for(const cross of [-3.32,1.22])add(0x73492d,0,y0-.28,cross,x,.22,.38)
    }
   }

  }else{
   const verts=p.v.map(v=>V(...v))
   for(const [type,...face] of p.f){
    const center=V();for(const i of face)center.add(verts[i])
    center.multiplyScalar(1/face.length)
    const shade=type===0?1:.48+.29*r()
    for(let i=0;i<face.length;i++){
     const a=verts[face[i]],b=verts[face[(i+1)%face.length]]
     const distance=vi.copy(a).sub(center).cross(vec.copy(b).sub(center)).length()/Math.max(.001,a.distanceTo(b))
     vertex(p,center,type,shade,Math.min(distance,2));vertex(p,a,type,shade,0);vertex(p,b,type,shade,0)
     if(type===0&&a.distanceTo(b)>1.6&&(r()<.15||p.h>=0)){
      const n=p.h>=0?3:1
      for(let k=0;k<n;k++){
       const start=a.clone().lerp(b,(k+.18+.56*r())/n);start.z-=.36+.66*r()
       const end=start.clone().addScaledVector(V(b.y-a.y,a.x-b.x,.8-r()).normalize(),.38+1.26*r())
       end.z+=.58*r()-.29
       nearRods.push([p,start,end])
      }
     }
    }
   }
  }
  p.end=points.length/3
 }
 const geometry=new T.BufferGeometry(),pos=new T.Float32BufferAttribute(rest,3)
 pos.setUsage(T.DynamicDrawUsage);geometry.setAttribute('position',pos)
 for(const [key,size,arr] of [['color',3,colors],['uv',2,uv],['cut80',1,kind],['stone80',3,rest],['rim80',1,depth]])geometry.setAttribute(key,new T.Float32BufferAttribute(arr,size))
 const stoneBytes80=pack(ASSET("stone-0"),Uint8Array)
const rubbleMap80=new T.DataTexture(stoneBytes80,256,256,T.RGBAFormat)
rubbleMap80.wrapS=rubbleMap80.wrapT=T.RepeatWrapping
rubbleMap80.generateMipmaps=true
rubbleMap80.anisotropy=2
rubbleMap80.minFilter=T.LinearMipmapLinearFilter
rubbleMap80.magFilter=T.LinearFilter
rubbleMap80.needsUpdate=true
const masonry=new T.MeshStandardMaterial({map:texture,roughness:.91,vertexColors:true,flatShading:true,side:T.DoubleSide})
masonry.onBeforeCompile=s=>{
 s.uniforms.aggregate80={value:rubbleMap80}
 s.uniforms.break80={get value(){return epoch76<0?0:Math.max(0,Math.min(1,(time-epoch76-19.87)/.82))}}
 const vars='varying vec3 quarry80; varying vec2 tag80;\n'
 s.vertexShader=vars+'attribute vec3 stone80; attribute float cut80,rim80;\n'+s.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 quarry80=stone80;tag80=vec2(cut80,rim80);`)
 s.fragmentShader=vars+'uniform sampler2D aggregate80; uniform float break80;\n'+s.fragmentShader
 .replace('#include <color_fragment>',`
 #include <color_fragment>
 // Use rest coordinates for the rock projection. The chips turn with the slabs.
 vec3 wall80=abs(cross(dFdx(quarry80),dFdy(quarry80)));
 vec2 plane80=wall80.z>=max(wall80.x,wall80.y)?quarry80.xy:(wall80.x>=wall80.y?quarry80.zy:quarry80.xz);
 vec4 fines80=texture2D(aggregate80,plane80*.37);
 vec4 rocks80=texture2D(aggregate80,mat2(.8,-.6,.6,.8)*plane80*.113);
 vec4 grit80=texture2D(aggregate80,plane80*1.56);
 float rimChip80=(1.-smoothstep(.006,.21,tag80.y+.31*(rocks80.a-.5)+.12*(fines80.a-.5)));
 float exposed80=step(.5,tag80.x);
 float back80=step(1.5,tag80.x);
 float wear80=rimChip80*mix(break80,1.,exposed80);
 float value80=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
 vec3 aggregateColor80=(fines80.rgb*.55+rocks80.rgb*.45)*(.63+.98*grit80.r);
 vec3 core80=aggregateColor80*vColor.rgb*(.89-.29*back80);
 core80+=wear80*vec3(.111,.104,.093);
 vec3 shell80=diffuseColor.rgb*(.81+.48*fines80.r);
 shell80*=.84+.16*smoothstep(.04,.81,value80);
 shell80=mix(shell80,aggregateColor80*.89,wear80*.63);
 diffuseColor.rgb=mix(shell80,core80,exposed80);
 // Concrete height in game units. Scale down noisy slopes at a distance.
 float height80=mix(.034*sqrt(value80)+.009*fines80.a,
                  .11*rocks80.a+.052*fines80.a+.015*grit80.a,exposed80)-.029*wear80;`)
 .replace('#include <normal_fragment_maps>',`
 #include <normal_fragment_maps>
 vec3 dx80=-dFdx(vViewPosition),dy80=-dFdy(vViewPosition);
 vec3 tx80=cross(dy80,normal),ty80=cross(normal,dx80);
 float area80=dot(dx80,tx80);
 vec3 slopes80=sign(area80)*(tx80*dFdx(height80)+ty80*dFdy(height80))/max(1e-8,abs(area80));
 normal=normalize(normal-slopes80*min(1.,.78/max(.0001,length(slopes80))));`)
}

 const wall=mesh(stage,geometry,masonry);wall.frustumCulled=false
 const loose=[],puffs=[]
 function burst(event){
  const [time,x,y,z,vx,vy,vz,strength]=event
  const at=V(x,y,z),speed=V(vx,vy,vz)
  const count=Math.floor(3+strength*12)
  for(let j=0;j<count;j++){
   const impulse=V(r()-.5,r()-.24,r()-.47).normalize().multiplyScalar(3+19*r()*strength)
   impulse.addScaledVector(speed,.59+.34*r())
   loose.push({at,v:impulse,t:time+.07*r(),s:.068+(j%4?.22:.67)*r()*strength,seed:r()*11})
  }
  const obj=new T.Sprite(new T.SpriteMaterial({map:cloudMap,depthWrite:false,transparent:true,color:r()<.36?0x635957:0xb9aea3}))
  stage.add(obj);obj.visible=false
  puffs.push({obj,at,v:speed.multiplyScalar(.28),t:time,scale:strength*(.78+.48*r()),phase:r()*6})
 }
 for(const event of data80.spray)burst(event)
 // Sample contact-local secondary dust, using relative impact speed to drive
 // the expansion. Intact stone stays opaque and blocks the backwards jet.
 const jets=[]
 for(const [t,x,y,z,vx,vy,vz,force] of data80.hits){
  for(let i=0;i<9;i++){
   const a=i*2.4,side=i%2===0
   const o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,transparent:true,depthWrite:false,color:side?0xfce9cc:0x514842}))
   stage.add(o);o.visible=false
   jets.push({o,t:t+r()*.055,at:V(x,y,z),v:V(vx,vy,vz).multiplyScalar(.68),dir:V(cos(a),sin(a),r()-.3).multiplyScalar(4+5*r()),side,phase:a,force})
  }
  for(let i=0;i<48;i++){
   const a=i*2.4,k=.16+r()*.87
   loose.push({t:t+r()*.035,at:V(x,y,z),v:V(vx+(r()-.5)*27,vy+31*k*cos(a),vz+29*k*sin(a)),seed:r()*12,s:.082+.28*r()})
  }
 }
 function contactJets(t){
  for(const {o,t:begin,at,v,dir,force,side,phase} of jets){
   const d=t-begin,end=side?.43:.96
   o.visible=d>0&&d<end
   if(!o.visible)continue
   const u=d/end
   o.position.copy(at).addScaledVector(v,d*(1-.42*u)).addScaledVector(dir,Math.sqrt(d)*force)
   o.position.y-=3*d*d
   o.scale.setScalar((2+9*Math.sqrt(u))*force)
   o.material.rotation=phase+.73*u
   o.material.opacity=(side?.58:.44)*hill(u*10)*(1-hill((u-.23)/.77))
  }
 }
 // Two measured stone contacts share the same mantle of simulated 3D dust.
 const volume80=(()=>{
  if(!renderer.capabilities.isWebGL2)return ()=>{}
  const density80=ASSET("density-0")
  const n=phoneMode?19:35
  const points=[],indices=[]
  for(let i=0;i<n;i++){
   const z=((i+.5)/n-.5)*1.35
   for(const [x,y] of [[-.68,-.68],[.68,-.68],[.68,.68],[-.68,.68]])points.push(x,y,z)
   const k=i*4;indices.push(k,k+1,k+2,k,k+2,k+3)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(indices)
  function newVolume(event){
   const [start,x,y,z,vx,vy,vz]=event
   const center=V(x,y,z),speed=V(vx,vy,vz)
   const bank=[0,1].map(()=>{
    const tex=new T.Data3DTexture(new Uint8Array(48**3),48,48,48)
    tex.format=T.RedFormat;tex.unpackAlignment=1;tex.minFilter=tex.magFilter=T.LinearFilter
    return tex
   })
   function sample(f){
    const tex=bank[f%2]
    if(tex.userData.frame===f)return tex
    const b=tex.image.data,s=atob(density80[f])
    let off=0
    b.fill(0)
    for(let i=0;i<s.length;){
     let a=s.charCodeAt(i++)
     if(a===0)off+=s.charCodeAt(i++)|(s.charCodeAt(i++)<<8)
     else b[off++]=a
    }
    tex.userData.frame=f;tex.needsUpdate=true
    return tex
   }
   const u={first80:{value:sample(0)},last80:{value:sample(1)},age80:{value:0},blend80:{value:0},alpha80:{value:0},pitch80:{value:40/n}}
   const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:`
    varying vec3 fragment80;
    void main(){
     mat3 axes=mat3(modelViewMatrix);
     vec3 p=vec3(dot(position,normalize(axes[0])),dot(position,normalize(axes[1])),dot(position,normalize(axes[2])));
     fragment80=p;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    uniform highp sampler3D first80,last80;
    uniform float age80,blend80,alpha80,pitch80;
    varying vec3 fragment80;
    float rho80(vec3 p){
     float a=mix(texture(first80,p).r,texture(last80,p).r,blend80);
     return a*a;
    }
    void main(){
     vec3 p=vec3(fragment80.x,-fragment80.z,fragment80.y);
     float border=max(abs(p.x),max(abs(p.y),abs(p.z)));
     if(border>.5)discard;
     vec3 q=p+.5;
     float v=rho80(q);
     if(v<.0025)discard;
     vec3 key=vec3(.018,.038,.05);
     float tau=rho80(q+key)*1.7+rho80(q+key*2.55)*1.1;
     float scatter=exp(-tau*2.55);
     vec3 dust=mix(vec3(.098,.082,.08),vec3(.79,.72,.62),scatter);
     dust+=vec3(.65,.58,.42)*exp(-age80*8.);
     float opacity=(1.-exp(-v*pitch80*2.7))*alpha80*(1.-smoothstep(.41,.5,border));
     gl_FragColor=vec4(dust,opacity);
     #include <colorspace_fragment>
    }`})
   const body=mesh(stage,geo,mat)
   body.visible=false
   return t=>{
    const age=t-start
    body.visible=age>=0&&age<.73
    if(!body.visible)return
    const frame=Math.min(18.999,age*26),i=Math.floor(frame)
    u.first80.value=sample(i);u.last80.value=sample(i+1)
    u.blend80.value=frame-i;u.age80.value=age
    u.alpha80.value=hill(age/.052)*(1-hill((age-.34)/.39))
    body.position.copy(center).addScaledVector(speed,.38*(1-Math.exp(-age*3.28)))
    body.scale.setScalar(22+age*9)
    body.rotation.z=1.45*age+(x>0?1.66:-.24)
   }
  }
  const columns=data80.hits.map(newVolume)
  return t=>{for(const update of columns)update(t)}
 })()

 // Probe the actual animated silhouettes in the direction of the sun. The
 // wider secondary rays approximate penumbra and ambient occlusion on the visor.
 const cover80=(()=>{
  const ray=new T.Ray(),box=new T.Box3(),inv=new T.Quaternion(),test=V(),tmp=V()
  const sunDirection=V(.17,.29,-1).normalize(),origin80=V()
  const directions=[sunDirection]
  for(let i=0;i<8;i++)directions.push(sunDirection.clone().add(V(.13*cos(.785*i),.13*sin(.785*i),0)).normalize())
  const queries=new Uint8Array(directions.length)
  for(const piece of chunks){
   if(piece.roof)piece.extent=V(...piece.roof.slice(1)).multiplyScalar(.5)
   else piece.vertices=piece.v.map(v=>V(...v))
   piece.size=piece.roof?piece.extent.length():Math.max(...piece.vertices.map(v=>v.length()))
  }
  function intersects(p){
   if(p.roof){
    box.max.copy(p.extent);box.min.copy(p.extent).negate()
    return ray.intersectsBox(box)
   }
   const v=p.vertices
   for(const ids of p.f){
    for(let j=3;j<ids.length;j++){
     if(ray.intersectTriangle(v[ids[1]],v[ids[j-1]],v[ids[j]],false,test))return true
    }
   }
   return false
  }
  let prev=-1
  return t=>{
   if(t<20.74||t>23.56){shadow80.level=0;shadow80.release=0;prev=-1;return}
   origin80.copy(cam.position).sub(origin)
   queries.fill(0)
   let direct=0,solid=0
   for(const p of chunks){
    const delta=tmp.copy(p.center).sub(origin80),far=delta.dot(sunDirection),r=p.size
    if(far< -r)continue
    const dist2=delta.lengthSq()
    if(dist2<530&&far>0)solid+=Math.min(1,r*r/Math.max(1,dist2))*Math.max(0,1-dist2/530)
    if(dist2-far*far>(r+.215*far)**2||direct===9)continue
    inv.copy(p.q).invert()
    ray.origin.copy(origin80).sub(p.center).applyQuaternion(inv)
    for(let j=0;j<9;j++){
     if(queries[j])continue
     ray.direction.copy(directions[j]).applyQuaternion(inv)
     if(intersects(p)){queries[j]=1;direct++}
    }
   }
   const dt=prev<0?0:clamp(t-prev,0,.08)
   const next=clamp(.68*direct/9+.46*(1-Math.exp(-solid*.57)))*hill((t-20.74)/.33)*(1-hill((t-22.66)/.85))
   shadow80.level+=(next-shadow80.level)*(1-Math.exp(-dt*18))
   shadow80.release=Math.max(shadow80.release*Math.exp(-dt*5.4),Math.max(0,shadow80.level-next))
   prev=t
  }
 })()

shadow80.probe=cover80; const qNext=new T.Quaternion()
 let last=-1
 function rotation(q,offset){
  return q.set(frames80[offset+3],frames80[offset+4],frames80[offset+5],frames80[offset+6]).normalize()
 }
 function draw(t){
  const f=clamp((t-data80.start)*data80.fps,0,data80.n-1),i=Math.min(data80.n-2,Math.floor(f)),u=f-i
  const staticPose=last===f
  const coord=j=>(frames80[j]+u*(frames80[j+stride]-frames80[j]))/64
  if(!staticPose){
   for(let n=0;n<chunks.length;n++){
    const p=chunks[n],j=i*stride+n*7
    if(last>=0&&f>0&&last<f&&t<p.at-.06)continue
    if(f===0){p.center.fromArray(p.c);p.q.identity()}
    else{
     p.center.set(coord(j),coord(j+1),coord(j+2))
     rotation(p.q,j).slerp(rotation(qNext,j+stride),u)
    }
    if(!p.roof){
     matrix.compose(p.center,p.q,one)
     for(let k=p.start;k<p.end;k++){
      vi.fromArray(points,k*3).applyMatrix4(matrix)
      pos.setXYZ(k,vi.x,vi.y,vi.z)
     }
    }
   }
   pos.needsUpdate=true
  }
  last=f

  const uTile=clamp((t-21.14)/1.02)
  vi.copy(view80.center)
  for(const p of chunks)if(p.roof){
   p.show80=inView80(p.center.x,p.center.y,p.center.z,p.size+1.84)
   const r=p.near80?47:39
   p.near80=p.show80&&t>20.79&&p.center.distanceToSquared(vi)<r*r
  }
  for(const [p,color,offset,size,bucket] of list){
   if(!p.show80||(!p.near80&&(bucket===pin80||bucket===coin80)))continue
   temp.position.copy(offset).applyQuaternion(p.q).add(p.center)
   temp.quaternion.copy(p.q);temp.scale.copy(size);temp.updateMatrix()
   stamp(p.near80?bucket:bucket===slate80?slateFar80:timberFar80,temp.matrix,color)
  }
  for(const p of chunks){
   if(p.center.y>p.radius*4+5||Math.abs(p.center.x)>132||p.center.z<-113)continue
   const radius=p.radius*1.48
   temp.position.set(p.center.x-p.center.y*.23,.27,p.center.z+p.center.y*.38)
   temp.rotation.set(-PI/2,0,0);temp.scale.set(radius*1.1,radius,1);temp.updateMatrix();stamp(contact,temp.matrix)
  }
  volume80(t);contactJets(t)
  if(t<19.42){for(const {obj} of puffs)obj.visible=false;return}
  for(const [p,a,b] of nearRods){
   if(t<p.at+.096||!inView80(p.center.x,p.center.y,p.center.z,p.size+3))continue
   vec.copy(b).sub(a).applyQuaternion(p.q)
   temp.position.copy(a).applyQuaternion(p.q).add(p.center).addScaledVector(vec,.5)
   temp.scale.set(.061,vec.length(),.061)
   temp.quaternion.setFromUnitVectors(axis,vec.normalize())
   temp.updateMatrix();stamp(iron,temp.matrix,0x503930)
  }
  for(const {at,v,t:begin,s,seed} of loose){
   const d=t-begin
   if(d<0||d>2.54)continue
   temp.position.copy(at).addScaledVector(v,d)
   temp.position.y-=15.33*d*d
   if(temp.position.y<0||!inView80(temp.position.x,temp.position.y,temp.position.z,1.9))continue
   temp.rotation.set(seed+d*6.8,d*seed,d*3.7)
   const k=s*(1-hill((d-1.94)/.6))
   temp.scale.set(k,k*.58,k*1.4)
   temp.updateMatrix();stamp(grit,temp.matrix,seed<4?0x585560:0x9e9289)
  }
  for(const {obj,at,v,t:begin,scale,phase} of puffs){
   const d=t-begin
   obj.visible=d>0&&d<3.5
   if(!obj.visible)continue
   obj.position.copy(at).addScaledVector(v,1-Math.exp(-d))
   obj.position.y=Math.max(1.3,obj.position.y+d*3.7)
   obj.position.x+=d*(1.8+sin(phase)*3.5)
   obj.material.rotation=phase+d*.26
   obj.scale.setScalar((3+19*Math.sqrt(d)+d*5)*scale)
   obj.material.opacity=.54*hill(d/.19)*(1-hill((d-.29)/3.21))
  }
 }
 return draw
}
const collapse79=keep79()

// Cull whole rigs against the current camera after the cinematic rail and bank.
 const view80={center:V(),q:new T.Quaternion(),tmp:V(),x:0,y:0,dx:0,dy:0}
 function prepare80(){
  const v=view80
  v.center.copy(cam.position).sub(origin);v.q.copy(cam.quaternion).invert()
  v.y=Math.tan(cam.fov*PI/360);v.x=v.y*cam.aspect
  v.dx=Math.sqrt(1+v.x*v.x);v.dy=Math.sqrt(1+v.y*v.y)
 }
 function inView80(x,y,z,r){
  const v=view80,p=v.tmp.set(x,y,z).sub(v.center).applyQuaternion(v.q)
  return p.z<r&&Math.abs(p.x)+p.z*v.x<r*v.dx&&Math.abs(p.y)+p.z*v.y<r*v.dy
 }
 const ranks=Array.from({length:144},(_,i)=>{
 const x=8-i%12*6.5+rand()*3,z=12+Math.floor(i/12)*5.6+rand()*2.9
 const d=Math.hypot(x-21,z)
 return {x,z,d,k:rand(),r:rand(),seed:i*4.53,delay:7.02+d*.023}
})
function army(t,h,b,w){
 rag77(t);rag77(t,true)
 for(let i=144;i<151;i++){
 const high=i>=144,j=i-147
 const {x,z,d,k,r,seed,delay}=high?{x:-49+j*5,z:52+j*2,d:1,k:.9,r:.2,seed:i,delay:9.64+.066*j}:ranks[i]
 const age=Math.max(0,t-delay),wind=high?Math.max(0,t-19.54-j*.065):0
 if(!high&&age>3.24)continue
 const speed=21+23*k,air=high?0:Math.min(age,2.99)
 const dx=high?-8*hill(age*.91)-6*hill(wind*1.2):speed*air*(x-21)/d
 const dz=high?4*hill(age)+10*hill(wind):speed*air*z/d
 const height=high?0:(24+26*r)*air-16.2*air*air
 if(height< -5)continue
 const panic=high?Math.min(1,(age>0?1.23*b(age-.42,.4):0)+(wind>0?1.1*b(wind-.29,.42):0)):hill(age*5)
 const march=sin(9*t+seed)
 const size=high?2.46:1.21+.38*k
 parent.position.set(x+dx-.77*sin(3*t+seed),height+1.36*size+(high?0:Math.abs(march)*.26),z+dz)
 parent.rotation.set(.12+air*(2+3*k)+panic*(high?-.78:-.84),high?2.25:Math.atan2(21-x,-z)+air*3*r,air*(k-.5)*8+.12*panic,'YXZ')
 if(height<15)cast(parent.position.x,parent.position.z,1.58*size,.91*size);parent.scale.setScalar(size);parent.updateMatrix()
 if(high){
   const mark=marks[i-144];mark.position.set(0,.814,-.412).applyMatrix4(parent.matrix)
   mark.quaternion.copy(parent.quaternion);mark.rotateY(PI);mark.rotateX(.53)
  }
  stamp(high?models76.Officer:models76.Marine,parent.matrix,i%3?0xffffff:0xc6d9ff)
 for(let a of [-1,1]){
  limb('Boot',.199*a,0,0,PI+(high?.13:march*.54)*a+panic*(.32+.89*r)*a,(-.18-.22*panic)*a)
  const ax=high?2.72-panic*1.38:2.08+.65*march*a-1.54*panic,az=-a*(.43+.55*panic+.26*sin(t*6+seed))
  limb('Arm',.477*a,1.16,0,ax,az)
  if(a>0)limb('Steel',.477*a,1.16,0,ax,az)
 }
 }
}
const plain=new T.MeshBasicMaterial({toneMapped:false}),iceChunks=batch(new T.DodecahedronGeometry(1),380,new T.MeshStandardMaterial({roughness:.56})),glint=batch(new T.CylinderGeometry(1,1,1,5),2400,plain)
const lines=batch(new T.CylinderGeometry(1,1,1,4),740,new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:.42,blending:T.AdditiveBlending}))
function segment(a,b,r,c,m=glint){
 const d=b.clone().sub(a),len=d.length()
 if(len<.002||r<.0008)return
 temp.position.lerpVectors(a,b,.5);temp.scale.set(r,len,r);temp.quaternion.setFromUnitVectors(up,d.normalize());temp.updateMatrix();stamp(m,temp.matrix,c)
}
function cracks(p,R,opacity,seed){
 for(let i=0;i<13;i++){
  const a=i*2.4+seed,X=cos(a),Y=sin(a),Z=.45*sin(i*71)
  let v=p
  for(let j=1;j<=7;j++){
   const u=j/7,aa=2.16*i+seed*5+j*7.52,l=(.016+.06*u)*R*sin(aa)
   const m=p.clone().add(V(X*R*u-l*Y,Y*R*u+l*X,Z*R*u+.038*R*cos(aa)))
   const thick=opacity*(1.1-u)*(.054+.0024*R)
   segment(v,m,thick,0xf5ffff);segment(v,m,thick*3.2,0x4bdfff,lines)
   if(j%2)segment(m,m.clone().add(V(X*.17*R+l,Y*.08*R-l,l)),thick*.42,0xc3faff)
   v=m
  }
 }
}
const fogs=Array.from({length:68},(_,j)=>{
 const o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,transparent:true,depthWrite:false,color:0xd6effa}));stage.add(o);return o
})
const debris=Array.from({length:360},(_,j)=>({j,a:rand()*6.28,r:rand(),u:rand(),k:rand()}))
function blast(t,at,p,mode){
 const age=t-at;if(age<0||age>3.62)return
 for(const {j,a,r,u,k} of debris){
  const dt=age-r*.36;if(dt<0)continue
  const radial=(.4+u)*dt*(mode===1?35:25)
  const x=cos(a)*radial,y=(mode===2?sin(a)*radial:(14+32*r)*dt)-dt*dt*12
  const z=mode===1?dt*33:mode===2?(k-.28)*53*dt:sin(a)*radial
  const v=p.clone().add(V(x,y,z))
  if(v.y< -1)continue
  if(j%3===0){
   const scale=(.21+1.73*k*k)*(mode===2?.65:1)*(1-hill((dt-2.18)/1.1))
   temp.position.copy(v);temp.scale.set(scale*.69,scale*1.25,scale);temp.rotation.set(a+dt*5,r*dt*8,k+dt*7);temp.updateMatrix()
   stamp(iceChunks,temp.matrix,j%4?0x4d6372:0xd9f6ff)
  }else{
   const col=mode===2&&x<0?0xff5421:0xdafaff
   segment(v,v.clone().lerp(p,.19),.018+.038*k,col,lines)
  }
 }
 for(let j=0;j<fogs.length;j++){
  const o=fogs[j],a=2.4*j,u=j/68,dt=age-.48*u;if(dt<0)continue
  const r=(6+dt*30)*(.57+.65*u)
  o.visible=true
  o.position.copy(p).add(V(r*cos(a),mode===2?sin(a)*r:dt*(3+13*u),mode===1?dt*34+6*sin(a):mode===2?dt*(u-.35)*20:sin(a)*r))
  o.material.color.setHex(mode===2?(cos(a)<0?0xd6462b:0xb8dffa):0xe3ebed)
  o.material.opacity=(mode===1?.34:.52)*hill(dt/.13)*(1-hill((dt-.47)/1.86))
  o.scale.setScalar(6+dt*17+u*8)
 }
}
// Fracture develops along the plane bisecting the two fists, then sweeps over the rider.
const plasma=new T.ShaderMaterial({uniforms:{grain:{value:grain},elapsed76:{value:0}},transparent:true,side:T.DoubleSide,depthWrite:false,
 vertexShader:`varying vec2 region;void main(){region=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:noiseCode+`
 varying vec2 region;uniform float elapsed76;
 void main(){
 float t=elapsed76;
 vec2 p=region;
 float r=length(p);float theta=atan(abs(p.y),abs(p.x)+.0001);
 vec2 s=vec2(r*6.-t*8.,theta*12.);
 float f=mist(s*.57);
 float flow=mist(s+2.74*f);
 float filament=mist(s*vec2(1.25,4.73)+2.4*flow);
 float side=p.x+(mist(vec2(p.y*7.-t*1.3,t*4.))-.5)*.065;
 float core=exp(-abs(side)*67.);
 float voids=smoothstep(.36,.71,flow+.16*filament);
 float limit=1.-smoothstep(.53,1.,r+.26*(.5-f)+.17*(.5-flow));
 float heat=smoothstep(.17,.81,.42*f+.49*flow+.32*filament);
 vec3 lava=mix(vec3(.097,.001,.007),vec3(1.04,.003,.006),heat);
 lava+=vec3(1.,.15,.012)*pow(heat,4.)+.4*vec3(.96,.08,0.)*voids;
 vec3 cold=mix(vec3(.012,.052,.23),vec3(.055,.41,1.),heat);
 cold+=vec3(.74,.92,1.)*pow(heat,3.7);
 float split=smoothstep(-.015,.015,side);
 vec3 col=mix(lava,cold,split);
 float fan80=smoothstep(.88,1.44,t)*(1.-smoothstep(1.88,2.16,t));
 col=mix(col,mix(vec3(1.,.003,.006),vec3(.001,.26,.97),split)*(.47+.85*heat),.75*fan80);
 float beam=pow(filament,6.)*5.;
 col+=core*vec3(2.5,2.1,1.89)+beam*mix(vec3(.93,.27,.03),vec3(.62,.95,1.),split);
 float alpha=limit*clamp(.18+.38*fan80+.54*heat+.31*voids+core*.7+beam*.21,0.,1.);
 alpha*=(.21+.78*smoothstep(.91,1.58,t))*smoothstep(.04,.44,t)*(1.-smoothstep(2.04,2.66,t));
 gl_FragColor=vec4(col,alpha);
 #include <colorspace_fragment>
 }`})
const boundary=mesh(stage,new T.PlaneGeometry(2,2),plasma)
boundary.renderOrder=1
const shadowTex=document.createElement('canvas');shadowTex.width=shadowTex.height=128
const sh=shadowTex.getContext('2d'),grad=sh.createRadialGradient(64,64,0,64,64,64)
grad.addColorStop(0,'rgba(9,18,38,.88)');grad.addColorStop(.43,'rgba(14,28,46,.51)');grad.addColorStop(1,'rgba(9,18,40,0)')
sh.fillStyle=grad;sh.fillRect(0,0,128,128)
const shadows=batch(new T.PlaneGeometry(2,2),165,new T.MeshBasicMaterial({map:new T.CanvasTexture(shadowTex),transparent:true,depthWrite:false}))
function cast(x,z,w,h){
 temp.position.set(x,.19,z);temp.scale.set(w,h,1);temp.rotation.set(-PI/2,0,0);temp.updateMatrix()
 stamp(shadows,temp.matrix)
}

const lights=[0xff4417,0x8bdfff].map(c=>{
 const o=new T.PointLight(c,0,94,1.58);stage.add(o);lightSlots39.register(o);return o
})
const dome=(color,hot)=>{
 const mat=new T.ShaderMaterial({uniforms:{grain:{value:grain},clock76:{value:0},force76:{value:0},hot:{value:hot},col:{value:new T.Color(color)}},depthWrite:false,transparent:true,side:T.DoubleSide,
 vertexShader:`varying vec3 normal76,eye76,p76;
 void main(){p76=position;normal76=normalMatrix*normal;vec4 v=modelViewMatrix*vec4(position,1.);eye76=-v.xyz;gl_Position=projectionMatrix*v;}`,
 fragmentShader:noiseCode+`
 varying vec3 normal76,eye76,p76;
 uniform float clock76,force76,hot;uniform vec3 col;
 void main(){
 vec3 q=normalize(p76);float t=clock76;
 float edge=1.-abs(dot(normalize(normal76),normalize(eye76)));
 vec2 g=vec2(atan(q.y,q.x)*2.7+q.z*2.,q.z*6.-t*4.);
 float v=mist(g+mist(g*.6)*3.);
 float f=mist(g*2.2+v*5.+t);
 float veins=pow(1.-abs(f-.52),24.);
 float rim=pow(edge,2.1);
 float glow=(hot>.5?smoothstep(.32,.73,v+f*.27):.19+.57*rim);
 float a=clamp((glow*.55+rim*.94+veins*.37)*force76,0.,1.);
 vec3 c=col*(.24+1.33*glow+veins*.69)+vec3(1.,.94,.79)*(.73*rim+veins*.39);
 if(hot>.5)c+=vec3(1.,.42,.03)*smoothstep(.53,.76,v);
 if(col.r>.85&&col.g>.48){float contour=smoothstep(.13,.84,edge);
  float highlight=smoothstep(.0,.82,sin(atan(q.y,q.x)*3.+clock76*4.+q.z*2.));
  c=mix(vec3(1.31,1.11,.7),mix(vec3(.023,.12,.224),vec3(.68,1.,1.4),highlight),contour);
  a=force76*(.16+.49*contour+.12*veins);}gl_FragColor=vec4(c,a);
 #include <colorspace_fragment>
 }`})
 return mesh(stage,new T.SphereGeometry(1,48,32),mat)
}
const ball76=dome(0xffedbe,0),blue=dome(0x48bdff,0),fire=dome(0xfe2112,1)
function glow(o,t,p,x,y,z,a){
 o.visible=a>.003
 if(!o.visible)return
 o.position.copy(p);o.scale.set(x,y,z)
 o.material.uniforms.clock76.value=t;o.material.uniforms.force76.value=a
}
const halo76=new T.Sprite(new T.SpriteMaterial({map:halo,color:0xe8ffff,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
stage.add(halo76)
function flare(p,width,a){
 halo76.visible=true;halo76.position.copy(p);halo76.scale.setScalar(width);halo76.material.opacity=a
}
const gates=Array.from({length:6},(_,j)=>{
 const q=mesh(stage,new T.TorusGeometry(1,.012,6,96),new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,color:j%2?0xa4edff:0xfff6de}))
 return q
})
function shock(t,p,dt,scale){
 gates.forEach((o,i)=>{
  let a=dt-i*.079;o.visible=a>0&&a<1.67
  if(!o.visible)return
  o.position.copy(p);o.position.z+=a*(26+4*i)
  o.scale.setScalar(scale*(.6+Math.pow(a,.72)*46));o.rotation.x=i%3===1?1.26:.21*sin(i*51)
  o.material.opacity=.48*(1-hill(a/1.67))
 })
}
// Shared fracture vertices along each ray. Adjacent cells remain joined until the
// secondary pressure front liberates them. Edge distances are measured in pixels.
function fracture78(){
 const positions=[],edge=[],centres=[],spin=[],angles=[],rings=[]
 let state=781
 function rnd(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}
 const N=21
 for(let i=0;i<N;i++)angles.push(2*PI*(i+.71*rnd())/N)
 for(let r of [0,1.5,3.4,5.6,8.2,12,17.4,24,34,49,70]){
  rings.push(angles.map(a=>{
   const theta=a+.165*(rnd()-.5),d=r*(.84+.32*rnd())
   return V(d*cos(theta),d*sin(theta),r?.18*rnd()+.044*d*sin(theta*3):0)
  }))
 }
 for(let j=1;j<rings.length;j++)for(let i=0;i<N;i++){
  const k=(i+1)%N,A=rings[j-1][i],B=rings[j][i],C=rings[j][k],D=rings[j-1][k]
  const cells=j===1?[[A,B,C]]:rnd()<.32?[[A,B,C],[A,C,D]]:[[A,B,C,D]]
  for(const poly of cells){
   const p=V();for(const v of poly)p.add(v)
   p.multiplyScalar(1/poly.length)
   const x=rnd()-.5,y=rnd()-.5,z=rnd()
   for(let m=0;m<poly.length;m++){
    const a=poly[m],b=poly[(m+1)%poly.length]
    for(let v of [p,a,b]){
     positions.push(v.x,v.y,v.z);centres.push(p.x,p.y,p.z);edge.push(v===p?1:Math.abs(a.length()-b.length())<.3*Math.max(a.length(),b.length())&&z<.73?.38:0)
     spin.push(x,y,z)
    }
   }
  }
 }
 const geo=new T.BufferGeometry()
 for(const [key,list,count] of [['position',positions,3],['edge78',edge,1],['pivot78',centres,3],['spin78',spin,3]])geo.setAttribute(key,new T.Float32BufferAttribute(list,count))
 const u={frame78:{value:null},clock78:{value:0},res78:{value:new T.Vector2()}}
 const mat=new T.ShaderMaterial({uniforms:u,transparent:true,side:T.DoubleSide,depthWrite:false,extensions:{derivatives:true},vertexShader:`
 uniform float clock78;
 attribute vec3 pivot78,spin78;attribute float edge78;
 varying vec3 sp;varying float e,dt,r,front;
 mat2 turn(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}
 void main(){
  float t=clock78;sp=spin78;e=edge78;r=length(pivot78.xy);
  front=t*46.-length(position.xy)-.4*sp.z;
  dt=max(0.,t-1.36-.008*r-.22*sp.z);
  vec3 v=position-pivot78;
  v.yz=turn(dt*sp.y*5.)*v.yz;v.xz=turn(dt*sp.x*6.)*v.xz;
  v+=pivot78;
  v.xy+=normalize(pivot78.xy)*dt*(3.+sp.z*10.);
  v.z+=dt*(9.+sp.z*24.);v.y-=dt*dt*6.;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
 }`,fragmentShader:`
 uniform sampler2D frame78;uniform vec2 res78;uniform float clock78;
 varying vec3 sp;varying float e,dt,r,front;
 void main(){
  float px=e/max(fwidth(e),.00001);
  float vis=smoothstep(0.,1.6,front)*(1.-smoothstep(.46,1.06,dt));
  if(vis<.001)discard;
  vec2 uv=gl_FragCoord.xy/res78;
  vec2 delta=sp.xy*(.029+.033*sp.z+.049*dt+.033*exp(-px*.58))*vec2(res78.y/res78.x,1.);
  vec3 col=texture2D(frame78,clamp(uv+delta,.002,.998)).rgb;
  col.r=texture2D(frame78,clamp(uv+delta*1.09,.002,.998)).r;
  col.b=texture2D(frame78,clamp(uv+delta*.91,.002,.998)).b;
  float edge=exp(-px*.83);
  float flash=exp(-front*.14)+pow(max(0.,cos(sp.z*32.+clock78*6.+dt*11.)),12.);
  col*=1.+sp.y*.23;
  col*=1.-(.22+.34*smoothstep(.88,1.7,clock78))*exp(-abs(px-1.52)*1.33);
  col+=vec3(.58,.91,1.)*(edge*(.28+.63*flash)+flash*.14);
  gl_FragColor=vec4(col,vis*min(1.,.22+.19*edge+dt*.38+.29*smoothstep(.91,1.56,clock78)));
  #include <colorspace_fragment>
 }`})
 mat.forceSinglePass=true
 const shards=mesh(stage,geo,mat)
 shards.frustumCulled=false;shards.renderOrder=8;shards.visible=false
 const zero=new T.Vector2()
 shards.onBeforeRender=(renderer,scene,camera)=>{
  const target=renderer.getRenderTarget()
  if(!target)renderer.getDrawingBufferSize(u.res78.value)
  else u.res78.value.set(target.width,target.height)
  const {x,y}=u.res78.value
  let tex=u.frame78.value
  if(!tex||tex.image.width!==x||tex.image.height!==y){
   if(tex)tex.dispose()
   tex=u.frame78.value=new T.FramebufferTexture(x,y)
   tex.colorSpace=T.SRGBColorSpace
   tex.minFilter=tex.magFilter=T.LinearFilter
  }
  renderer.copyFramebufferToTexture(zero,tex)
 }
 return shards
}
const shards78=fracture78()

// Blender-baked double-sided stress ribbons, with a local front-arrival coordinate.
const quake80=(()=>{
 const data=ASSET("vortex-0")
 function field(name){
  const [pos,ix,uv]=data[name],g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix)
  const mat=new T.ShaderMaterial({extensions:{derivatives:true},transparent:true,depthWrite:false,side:T.DoubleSide,
   uniforms:{pulse80:{value:new T.Vector4()}},
   vertexShader:`varying vec2 arc80;
   void main(){arc80=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 arc80;uniform vec4 pulse80;
   void main(){
    float u=arc80.y, d=abs(arc80.x*2.-1.)*(1.+pulse80.w*.27*sin(7.*u+pulse80.z*4.));
    float phase=pulse80.z;
    float aa=min(.45,.84*fwidth(arc80.x));
    float edge=1.-smoothstep(.36,.84,d);
    float vein=1.-smoothstep(.066-aa,.26+aa,d);
    float reach=pulse80.x-u;
    float split=smoothstep(-.026,.017,reach);
    float impulse=exp(-abs(reach)*13.);
    float charge=pulse80.w;
    float wave=.5+.5*sin(phase*11.-u*8.);
    vec3 color=mix(vec3(.012,.106,.241),vec3(.002,.039,.083),charge);
    color+=vec3(.014,.36,.81)*(.49+.77*wave)*exp(-3.25*d)*(1.-charge);
    color=mix(color,mix(vec3(.93,1.39,1.93),vec3(1.44,1.19,.75),charge),max(vein,charge*(1.-smoothstep(.3,.55,d))));
    color+=vec3(.69,.93,1.)*impulse*edge;
    float center80=(1.-smoothstep(.01,.12,u))*(1.-charge);
    color+=vec3(.35,.62,.7)*center80;
    float a=split*pulse80.y*edge*(.54+.23*wave+.38*vein+.3*impulse);
    a*=mix(1.,.83+.23*sin(4.8*u+phase*3.),charge);
    gl_FragColor=vec4(color,min(1.,a));
    #include <colorspace_fragment>
   }`})
  mat.forceSinglePass=true
  const o=mesh(stage,g,mat);o.renderOrder=10;o.visible=false
  return o
 }
 const vortex=field('Vortex'),rupture=field('Rupture')
 function curve(frame,i){
  const n=clamp(frame,0,137.999),j=Math.floor(n)
  return data.curves[j][i]+(data.curves[j+1][i]-data.curves[j][i])*(n-j)
 }
 function reset(){vortex.visible=rupture.visible=false}
 function charge(t,p,r,alpha,frame){
  const rot=curve(frame,1)
  vortex.position.copy(p);vortex.scale.setScalar(r)
  vortex.rotation.set(.41*rot,rot,.78*rot,'XZY')
  vortex.material.uniforms.pulse80.value.set(1.3,alpha,t,1)
  vortex.visible=alpha>.005
 }
 function tear(t,p,r,dt,alpha,turn){
  rupture.position.copy(p);rupture.scale.set(r,r,r*.68);rupture.rotation.z=turn
  rupture.material.uniforms.pulse80.value.set(curve(104+dt*61,2),alpha,t,0)
  rupture.visible=alpha>.005
 }
 return {reset,charge,tear,curve}
})()

function action(t,h,b,w,foot,goal){
 quake80.reset()
 for(const o of fogs)o.visible=false
 shards78.visible=false;halo76.visible=false
 for(const o of [fire,ball76,blue,...gates])o.visible=false
 for(const l of lights)l.intensity=0
 const tip=loc(blade,-.63,15.75,0),sweep=w(4.32,6.01,7.03,7.53),stop=w(11.27,12.28,12.74,13.44)
 const pull=w(16.39,18.37,18.92,19.65);boundary.visible=false
 if(sweep+stop+pull>.001){
  const fist=t>15, P=fist?loc(arms[0].hand,0,0,.57):tip
  const power=sweep+stop+pull,frame=fist?(t-16.39)*48:(t-(t<9?4.32:11.27))*(t<9?42:78)
  const R=(fist?5.94:9.62)*quake80.curve(frame,0)
  const force=power*(1-(fist?h(18.72,19.16):t<9?h(6.93,7.16):h(12.43,12.86)))
  glow(ball76,t,P,R,R,R,(fist?.31:.93)*force)
  quake80.charge(t,P,R,force*(fist?.52:1),frame)
  flare(P,3.25*R,(fist?.13:.47)*force);lights[1].position.copy(P);lights[1].intensity=594*force
 }
 if(t<4.7){
  blast(t,1.04,V(26,1,-6),0);shock(t,V(28,1,-6),t-1.04,.72)
 }else if(t<11.93){
  let age=t-7.02,at=V(16,9,6)
  if(age>0){
   blast(t,7.02,at,1)
   let force=w(7,7.21,8.22,9.51)
   const spread=h(7.02,7.63)
   const nexus=V(-12,57,-7).lerp(V(8,17,16),spread).add(V(-age*11,0,age*7))
   quake80.tear(t,nexus,43+age*13,age,w(7.02,7.075,7.42,8.21),.11)
   if(age<.5)flare(nexus,24+age*20,.53*b(7.16,.16))
   shock(t,at,age,1.33)
   gates.forEach((o,i)=>{o.material.opacity*=(i%2?.14:.61)*(1-h(7.34,8.12))})
   const breeze=w(8.71,9.4,10.68,11.81)
   for(let j=0;j<117&&breeze>.001;j++){
    const v=(j*.617+age*1.64)%1,P=V(21-v*103,1+(j*19%27),33+v*44+j%12)
    segment(P,P.clone().add(V(-22,1,10)),(.026+.08*(j%5)/4)*breeze,0xf2feff,lines)
   }
  }
 }else if(t<16.29){
  blast(t,12.58,foot,0);shock(t,foot,t-12.58,.9);for(const mist80 of fogs)if(mist80.visible)mist80.material.opacity*=.27;for(const gate80 of gates)if(gate80.visible)gate80.material.opacity*=.59
  if(t>=12.58){
   quake80.tear(t,foot,27,t-12.58,w(12.58,12.67,13.5,14.44),-.27)
   flare(foot,26,.42*b(12.84,.30))
  }
 }else{
  const age=t-18.88,energy=w(18.82,19.07,20.54,21.84)
  const P=goal.clone(),hot=loc(red.punch)
  lights[0].position.copy(hot).add(V(1,4,6));lights[0].intensity=1710*w(16.29,17.7,20.55,22.35)
  lights[1].position.copy(P).add(V(2,3,5));lights[1].intensity=209*pull+energy*(370+935*h(19.75,20.45))
  if(age<0)return
  const wave=h(20.28,21.17),R=1.2+8*h(18.88,19.64)+35*wave
  // Keep the silhouette of both fists readable through the initial compression.
  glow(blue,t,loc(arms[0].hand,0,0,.34),5.65,5.4,5.62,(.16+.22*h(19.9,20.37))*energy)
  glow(fire,t,hot,8.3,7.49,7,.19*energy)
  boundary.visible=true;boundary.position.copy(P);boundary.position.z+=3
  boundary.scale.set(R*(.75+.63*h(19.96,20.48)),R*1.47,1);plasma.uniforms.elapsed76.value=age
  shards78.visible=age<2.85
  shards78.position.copy(P);shards78.position.z+=4.6+2*h(18.89,19.64)+10*wave
  shards78.material.uniforms.clock78.value=age
  const plane80=P.clone().add(V(-.29,0,7.75+1.5*wave))
  quake80.tear(t,plane80,12.6+7.3*h(19.15,20.31),age,w(18.88,18.95,19.96,20.63),-.15)
  for(let i=0;i<42;i++){
   const a=2.4*i,u=(age*(1+.54*cos(i*12))+.039*i)%1
   const r=u*(7+16*energy),side=cos(a)<0
   const v=P.clone().add(V(r*cos(a),r*sin(a)-6*u*u,2+u*(8+8*sin(i))))
   segment(v,v.clone().lerp(P,.12),(.013+.072*(1-u))*energy,side?0xff7710:0xd9ffff)
  }
  flare(plane80,6+23*h(19.73,20.54),.5*energy+.49*b(18.96,.066)+.55*b(20.54,.13))
  if(age<.4)shock(t,P,age,.69)
  blast(t,20.21,P,2)
  if(t>20.36){
   const dt=t-20.36
   shock(t,P,dt,1.14)
   for(let i=0;i<104;i++){
    const q=i*2.4,r=(i%19+3)*1.47,v=(i*.617+dt*1.39)%1
    const st=P.clone().add(V(r*cos(q),r*sin(q)+dt*17,48-104*v))
    segment(st,st.clone().add(V(2*cos(q),-1,5+v*11)),.067*energy,cos(q)<0?0xff5407:0x9ae9ff,lines)
   }
  }

 }
}
// Path and look targets are continuous. The contact points come from the rigs.
const keys=[
 [0,147,61,124,20,42,0,76],[1.16,38,9,92,28,23,0,82],[2.24,15,31,39,26,39,-4,62],[3.38,21,48,11,27,47,-5,43],[4.08,20,47,14,27,47,-5,48],
 [5.54,54,41,45,33,44,-3,75],[6.48,58,25,52,23,40,-3,86],[7.05,2,10,72,26,32,0,82],[7.94,-16,8,69,8,8,24,85],[8.88,-37,14,79,-25,16,39,86],
 [9.67,-58,7,74,-47,5,52,73],[10.44,-73,13,60,-57,16,18,75],[11.41,-32,14,81,0,29,2,78],[12.66,0,13,55,0,22,1,75],
 [13.94,-4,9,31,0,22,1,84],[14.83,-16,23,50,-19,32,0,68],[15.98,-15,42,17,-40,48,6,53],[16.92,-4,38,49,1,38,0,82],
 [17.72,3,42,19,28,40,-2,55],[18.45,-4,36,49,0,33,2,66],[18.93,0,34,24,0,32,0,60],[19.37,3,33,21,0,33,0,66],[19.97,-1,32,34,0,33,0,77],
 [20.41,-3,19,41,0,29,2,85],[20.84,0,31,9,0,39,-19,98],[21.16,1,43,-9,0,68,-57,96],[21.61,2,87,-49,5,116,-81,94],[22.17,18,126,-83,0,115,-119,89],[22.86,46,143,-93,0,27,-19,85],
 [24.2,138,96,-36,201,10,46,88],[25.4,211,25,93,239,10,94,83],[26,232,12,110,240,4,80,74]]
function path(t){
 let j=1;while(j<keys.length-1&&keys[j][0]<t)j++
 const a=keys[Math.max(0,j-2)],b=keys[j-1],c=keys[j],d=keys[Math.min(keys.length-1,j+1)],n=c[0]-b[0],u=clamp((t-b[0])/n)
 return b.map((x,i)=>x+(c[i]-x)*hill(u)+n*u*(1-u)*((1-u)*(c[i]-a[i])/(c[0]-a[0])-u*(d[i]-x)/(d[0]-b[0])))
}
const eye=new T.PerspectiveCamera()
let last=-1,next130=0
const voice=17
tracks.length=voice+4;for(let i=0;i<4;i++)stream128.bind("quake"+i,b=>tracks[voice+i]=new TextDecoder().decode(b))
function run(){
 const age120=epoch76<0?-1:harbourClock80(time-epoch76),t=regular107()?Math.min(age120,23.88):age120
 stage.rotation.z=0;stage.updateMatrix();stage.userData.channel(regular107())
 stage.visible=t>=0&&t<26&&(mode==='race'||mode==='pause')
 if(!stage.visible){if(last>=0){impact83.clear();red.boil65(0,0);leg.rotation.x=0;last=-1}return}
 const h=(a,c)=>hill((t-a)/(c-a)),b=(m,r)=>Math.exp(-(((t-m)/r)**2)),w=(a,b,c,d)=>pass35(t,a,b,c,d)
 for(let o of batches)o.count=0
 actor(t,h,b,w)
 const {foot,goal}=foe(t,h,b,w);sonic89.duel(head,red.head)
 cast(wb.position.x,wb.position.z,18*h(.5,1.05),10)
 if(red.root.visible)cast(red.root.position.x-origin.x,red.root.position.z-origin.z,16,9)
 action(t,h,b,w,foot,goal)
 
 const [,x,y,z,tx,ty,tz,lens]=path(t),amount=w(0,1.16,23.94,26)
 const target=V(tx,ty,tz)
 target.lerp(loc(head,0,0,1),w(2.35,3,4.18,5.54))
 target.lerp(loc(blade,0,14,0),.36*w(4.91,5.96,6.51,6.98))
 target.lerp(foot,.78*w(11.99,12.64,14.03,14.75))
 target.lerp(loc(red.head,0,0,3),w(15,15.83,16.15,16.88))
 target.lerp(loc(head),.82*w(17.05,17.69,17.87,18.34))
 target.lerp(goal,.94*w(18.22,18.84,20.31,20.98))
 if(t>7.02&&t<22.91){
  const fault=hill((t-7.02)/1.84),hit=h(18.86,19.59)
  for(let j=0;j<18;j++){
   const a=2.4*j
   let old=V(11, .074,5)
   for(let n=1;n<10;n++){
    const len=(6+3*sin(j))*n*fault*(1+.4*hit)
    const m=V(11+len*cos(a)+1.96*sin(n*19+j),.086,5+len*sin(a)+1.56*cos(j*71+n))
    segment(old,m,fault*(.19+.39*hit)*(1-n/11),0x334963)
    old=m
   }
  }
  glint.instanceMatrix.needsUpdate=true;glint.instanceColor.needsUpdate=true;glint.visible=true
 }
 const tremor=.38*b(21.39,.28)+.39*b(1.14,.29)+.74*b(7.25,.45)+.65*b(12.71,.26)+.92*b(19.13,.43)+1.24*b(21.02,.49)
 eye.position.copy(origin).add(V(x+tremor*sin(61*t),y+tremor*sin(47*t),z))
 const close78=w(18.47,18.88,20.14,21.31)
 eye.position.addScaledVector(V(.55,1,6),b(21.79,.25))
 eye.position.addScaledVector(V(1.5,0,0),b(21.26,0.135))
 eye.position.addScaledVector(V(-1,0.55,0.5),b(21.41,0.11))
 eye.position.addScaledVector(V(6,3,6),b(21.86,0.23))
 eye.position.addScaledVector(V(-1.55,0.2,0.65),b(21.255,0.115))
 eye.position.addScaledVector(V(0.52,0,0.36),b(21.45,0.12))
 eye.position.addScaledVector(V(-1.41,0,0),b(21.59,0.105))
 eye.position.addScaledVector(V(-0.44,-0.37,-0.29),b(21.875,0.12))
 eye.position.addScaledVector(goal.clone().sub(V(0,33,0)),close78)

 // Keep the visor outside the knuckles, chest and boot on the three closest passes.
 const dodge=b(8.53,.22),duck=b(9.30,.203),lastPass=b(9.65,.17)
 eye.position.x-=.74*dodge+.93*duck+.46*lastPass
 eye.position.y+=.31*dodge+.37*duck-.29*lastPass
 const charge80=w(4.71,5.74,6.18,6.8)
 if(charge80>0){
  const tip80=loc(blade,-.63,15.75,0)
  const framing80=tip80.clone().add(V(-4,-1,0))
  eye.position.lerp(tip80.clone().add(origin).add(V(13,-3,28)),charge80)
  target.lerp(framing80,charge80)
 }
 if(flying34){
   const cover=w(11.18,12.23,13.26,14.51)
      if(t>=11.37&&t<13.71){
    const src=loc(red.punch,0,0,4),impact=loc(blade,0,11.2,0)
    const draw=w(11.39,11.65,12.65,13.5),age=t-12.56
    const span=impact.clone().sub(src),inward=span.clone().normalize()
    for(let n=0;n<65;n++){
     let u=clamp((t-11.38)/1.18-.006*n)
     const pt=src.clone().addScaledVector(span,u)
     pt.y+=4*sin(PI*u)
     const r=(1.82-.022*n)*draw*(1-h(12.56,12.94))
     pt.x+=sin(n*11+7*t)*r*.63;pt.z+=cos(n*5+8*t)*r*.68
     segment(pt,pt.clone().addScaledVector(inward,1.1+.68*cos(n)),r*.66,n%4===0?0xffbd36:n%3?0xf7360a:0x801406)
    }
    if(age>0){
     for(let n=0;n<114;n++){
      const theta=n*2.4,k=sin(n*1.31)**2,p=impact.clone()
      const dir=V(22*cos(theta),6+19*sin(theta),4+23*k).multiplyScalar(.35+.7*k)
      p.addScaledVector(dir,age);p.y-=16*age*age
      segment(p,p.clone().addScaledVector(dir,.09),(.025+.14*k)*draw,n%3?0xff7924:0xffed96,lines)
     }
     whiteout=Math.max(whiteout,.22*b(12.61,.084))
    }
   }
const guard=loc(blade,0,9.3,0)
   eye.position.lerp(guard.clone().add(origin).add(V(4,-4.4,16)),cover*.87)
   target.lerp(guard.clone().lerp(foot,.56),cover*.96)
 }
 const focus81=w(16.86,17.57,17.86,18.37)
 if(focus81>0){
  const face=loc(head,0,-.28,.73)
  target.lerp(face,focus81)
  eye.position.lerp(face.clone().add(origin).add(V(-9,.32,10.5)),focus81*.86)
 }
 const arc81=w(18.71,19.05,19.34,20.17)
 target.lerp(loc(red.body,-5,22,3),.31*arc81)
 target.y+=11.2*b(6.86,.144)
 if(flying34){
  const lift=w(19.14,19.88,20.24,20.91)
  eye.position.addScaledVector(V(-3.2,9,3.7),lift)
  eye.position.y+=4.5*w(7.12,7.59,7.89,8.31)
 }
 eye.lookAt(target.add(origin))
 eye.rotateZ(.18*b(21.2,.14)-.135*b(21.42,.12)+.16*b(21.63,.16)-.078*dodge+.099*duck-.079*lastPass)
 eye.rotateZ(.31*b(1.22,.63)-.21*b(5.83,.64)+.46*b(8.64,.87)-.19*b(10.6,.69)+.067*tremor*sin(41*t)+.12*b(19.5,.43)-.69*b(21.62,.65)+.39*b(23.72,.71))
 cam.position.lerp(eye.position,amount);cam.quaternion.slerp(eye.quaternion,amount)
 cam.fov+=(lens-cam.fov-19*charge80-10*focus81-1.3*arc81)*amount
 prepare80()
 collapse79(t);army(t,h,b,w);shadow80.probe(t)
 for(let o of batches){o.visible=o.count>0;o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true}
 whiteout=Math.max(whiteout,.21*b(7.13,.086)+.19*b(12.62,.09)+.24*b(18.91,.059)+.39*b(20.86,.094))
 sky.material.uniforms.ash49.value.x*=1-amount;sky.material.uniforms.stage.value*=1-amount;sun.color.lerp(new T.Color(0xfff3df),amount)
 scene.fog.color.lerp(new T.Color(0xa1c4de),amount);coast80(t,amount)
 zoneLabel.textContent=t<4?'흰수염　 /　 에드워드 뉴게이트':t<9?'흔들흔들　 /　 지진파':t<12?'해군 본부　 /　 후폭풍':t<15?'장도 저지':t<21?'지진과 마그마　 /　 정면충돌':'충격파 돌파　 /　 급상승'
 if(last<0||t<last)next130=0
 const cues130=[0,4.24,12.14,14.99]
 if(mode==='race'&&t>=cues130[next130]){
   while(t>=cues130[next130+1])next130++
   const waiting=next130>0&&activeVoice===voice+next130-1&&!audioEl.ended&&!audioEl.error&&t<cues130[next130]+.32
   if(time-epoch76<39.7&&!waiting)speak(voice+next130++)
 }
 last=t
}
const prepared95=anatomy95.drive(body,'Quake',0,0,0)
for(const arm of arms){prepared95.apply(arm.up,0);prepared95.apply(arm.fore,1)}
prepared95.bound=true
primer39.add(stage,true);run.stage=stage;
return run
})()

// One simulation tick, two projections. Nothing in the headset pose feeds back into the ride path.
