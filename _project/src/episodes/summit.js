const summit76=(()=>{
const assets=ASSET("chest-0")
const origin=V(-234,9,-4280),stage=group(scene);stage.position.copy(origin);stage.visible=false
stage.userData.reflectionSkip35=true
let seed76=47832
const rand=()=>((seed76=Math.imul(seed76,1664525)+1013904223|0)>>>0)/4294967296
const pack=(s,type)=>new type(decode127(s).buffer)
const models={},coatMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.64})
function model(key){
 if(models[key])return models[key]
 const [v,f,c]=assets[key],g=new T.BufferGeometry(),col=Float32Array.from(pack(c,Uint8Array),x=>(x/255)**2.2)
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(pack(v,Int16Array),x=>x/1330),3))
 g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(new T.BufferAttribute(pack(f,Uint16Array),1));g.computeVertexNormals()
 return models[key]=g
}
function skin(parent,key){const o=mesh(parent,model(key),coatMat);o.name='WB76_'+key;return o}
const wb=part(stage,28,26.39,0),base=skin(wb,'Base'),body=skin(wb,'Chest'),head=skin(body,'Head')
const face77=head.geometry
{
 const p=face77.attributes.position,c=face77.attributes.color
 const weights=new Float32Array(p.count*3)
 const fiber93=new Float32Array(p.count*2)
 const join93=[];face77.userData.seam93=join93;let whisker93=0
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=Math.sign(x)
  const rgb=[c.getX(i),c.getY(i),c.getZ(i)].reduce((a,v)=>a*256+Math.round(255*v**(1/2.2)),0)
  if(rgb===0x6d1921&&y>.39)p.setXYZ(i,x*.96,y-.142,z-.055)
  if(rgb===0x292536)p.setXYZ(i,x*.875,y+.067,z*.87)
  if(rgb===0xfff8eb){
   
   // The Blender sweep has six sections per side with opposite winding.
   const j=whisker93%120
   fiber93[2*i]=Math.floor(j/20)*.2
   fiber93[2*i+1]=-k*Math.sin(j*2*Math.PI/20)
   if(j<20)p.setXYZ(i,0,y,z);else if(j>=60&&j<80)p.setXYZ(i,x+k*.025,y+.016,z-.018)
   if(j<20)join93.push(i);whisker93++
   weights[3*i]=1
  }else if(rgb===0xfff0d6){
   weights[3*i+1]=1
   // A shallow corneal cap sits almost flush with the upper eyelid.
   p.setXYZ(i,x,y,1.119+(z-1.122)*.82)
  }else if(rgb===0xb78331||(rgb===0x241624&&y>0&&y<.182&&Math.abs(x)<.445&&Math.abs(x)>.331&&z>1.16)){
   // Keep every vertex in the muscle and impact caches, retire the old protruding lenses.
   p.setXYZ(i,x,y,z-.31)
  }
  if(rgb===0x171625||rgb===0x292536)weights[3*i+2]=1
 }
 if(whisker93!==240)throw Error('Unknown moustache topology')
 face77.setAttribute('fiber93',new T.BufferAttribute(fiber93,2))
 face77.setAttribute('zones80',new T.BufferAttribute(weights,3))
 face77.computeVertexNormals()
 const n=face77.attributes.normal
 for(let j=0;j<20;j++){
  const a=join93[j],b=join93[20+(20-j)%20]
  const v=V(0,n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize()
  n.setXYZ(a,0,v.y,v.z);n.setXYZ(b,0,v.y,v.z)
 }
}
face77.morphTargetsRelative=true
face77.morphAttributes.position=assets.muscle.map(data=>new T.BufferAttribute(Float32Array.from(pack(data,Int16Array),x=>x/8000),3))
head.updateMorphTargets()
const stareWB93={value:new T.Vector2()}
const pores77=new T.DataTexture(pack(assets.pores,Uint8Array),256,256,T.RedFormat)
pores77.wrapS=pores77.wrapT=T.RepeatWrapping
pores77.magFilter=T.LinearFilter;pores77.minFilter=T.LinearMipmapLinearFilter;pores77.generateMipmaps=true;pores77.needsUpdate=true
head.material=coatMat.clone()
head.material.onBeforeCompile=shader=>{
 shader.uniforms.stareWB93=stareWB93;shader.uniforms.strain81=tension81;shader.uniforms.poreMap={value:pores77}
 shader.vertexShader='attribute vec2 fiber93;varying vec2 sweep93;attribute vec3 zones80;varying vec3 zone80;varying vec3 rest77;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrest77=position;zone80=zones80;sweep93=fiber93;')
 shader.fragmentShader='uniform vec2 stareWB93;varying vec2 sweep93;uniform float strain81;uniform sampler2D poreMap; varying vec3 zone80; varying vec3 rest77;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 uv77=rest77.xy+rest77.zz*vec2(.37,.14);
 float grain77=texture2D(poreMap,uv77*.94).r-.5;
 float flush77=texture2D(poreMap,uv77*.124).r-.5;
 float mask77=smoothstep(.09,.26,diffuseColor.r-diffuseColor.g);
 
 vec2 q80=vec2(abs(rest77.x),rest77.y);
 float x80=q80.x, y80=q80.y;
 float front80=smoothstep(.6,1.,rest77.z);
 float brow80=exp(-pow(abs(y80-.11-.31*(x80-.42))/.167,2.))*smoothstep(.048,.28,x80);
 float socket80=exp(-length((q80-vec2(.45,.11))*vec2(2.2,4.)));
 float nose80=exp(-length((q80-vec2(.23,-.2))*vec2(10.,3.)));
 float tuft80=exp(-abs(y80+.664-.115*x80)*7.);
 float cap80=smoothstep(.42,.62,y80);
 float shadow80=clamp(.44*brow80+.41*socket80+.65*nose80+.65*tuft80+.39*cap80,0.,.77)*front80;
 diffuseColor.rgb*=1.+mask77*(grain77*.29+flush77*vec3(.06,.19,.26));
 diffuseColor.rgb*=mix(vec3(1.),vec3(.81,.89,.99)*(1.-shadow80*vec3(1.,1.05,.79)),mask77);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.84,.965,1.12),zone80.r);
 
 float fan81=y80-.06+.19*(x80-.76);
 float crease81=(exp(-abs(fan81+.031*sin(x80*15.))*76.)+.62*exp(-abs(fan81+.08)*80.))*smoothstep(.61,.85,x80);
 float furrow81=exp(-abs(x80-.112-.24*(y80-.29))*68.)*smoothstep(.24,.45,y80);
 float stubble81=smoothstep(.72,1.,-y80)*(.39+grain77);
 float mask81=mask77*front80*(1.-zone80.r);
 float lid82=y80-.098-(x80-.46)*.214;
 float crease82=exp(-abs(lid82+.146+.033*sin(x80*9.))*68.)*smoothstep(.16,.51,x80)*(1.-smoothstep(.73,1.,x80));
 float nose82=exp(-abs(x80-.36+.79*(y80+.37))*38.)*smoothstep(.16,.46,-y80);
 diffuseColor.rgb*=1.-mask81*(.21+.17*strain81)*(.76*crease82+.49*nose82);
 
 diffuseColor.rgb*=1.-mask81*((.16+.32*strain81)*(crease81+furrow81)+.21*stubble81);
 diffuseColor.rgb*=1.+mask81*(.29*grain77+.19*flush77+vec3(.034,-.055,-.073)*strain81);

 float root93=sweep93.x;
 float across93=sweep93.y;
 float arc93=across93+.047*sin(7.*root93+4.7*across93)+.023*sin(4.1*root93-9.*across93)+.004*grain77;
 float line93=arc93*67.+sin(23.*arc93)*.73+sin(29.*root93)*.28;
 float broad93=sin(arc93*19.+.74*sin(arc93*7.)+root93*2.);
 float fade93=1.-smoothstep(1.25,3.8,fwidth(line93));
 float fiberLight93=.079*broad93+fade93*(.164*sin(line93)+.11*sin(line93*1.61+.26*sin(line93))+.127*grain77);
 float cast93=1.-smoothstep(.0,.198,root93);
 float under93=1.-smoothstep(-.78,.26,across93);
 vec3 keratin93=mix(vec3(.84,.94,.99),vec3(.36,.445,.63),under93)*(1.+fiberLight93);
 keratin93*=1.-.18*cast93-.11*smoothstep(.8,1.,root93);
 diffuseColor.rgb=mix(diffuseColor.rgb,keratin93,zone80.r);
 float lid93=y80-.144-.213*(x80-.5);
 float edge93=smoothstep(.02,.085,abs(lid93))+.38*smoothstep(.21,.36,abs(x80-.5));
 float shade93=1.-.54*smoothstep(-.012,.056,lid93)-.22*edge93;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.663,.588)*shade93,zone80.g);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.78,.83,.94)*(1.+grain77*.26),zone80.b);
 `)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 normal=normalize(normal+mask77*(dFdx(grain77)*normalize(dFdx(vViewPosition))+dFdy(grain77)*normalize(dFdy(vViewPosition)))*.18);

 vec3 stripe93=dFdx(vViewPosition)*dFdx(fiberLight93)+dFdy(vViewPosition)*dFdy(fiberLight93);
 normal=normalize(normal+.13*zone80.r*stripe93/max(.0001,length(fwidth(vViewPosition))));
 roughnessFactor=mix(roughnessFactor,.79,zone80.r);
 roughnessFactor=mix(roughnessFactor,.46,zone80.g);
`)
 .replace('#include <opaque_fragment>',`
 // A single iris projected onto the curved eye deforms with its existing blink.
 vec2 disc93=(q80-vec2(.416+sign(rest77.x)*stareWB93.x,.141+stareWB93.y))*vec2(12.15,11.72);
 float r93=length(disc93);
 float aa93=clamp(fwidth(r93),.022,.42);
 float theta93=atan(disc93.y,disc93.x+.00001);
 float radial93=.83+.17*sin(27.*theta93+2.*sin(theta93*11.))*(1.-smoothstep(.11,.31,aa93));
 float limbus93=1.-smoothstep(.72,.98,r93);
 float pupil93=smoothstep(.36-aa93*.51,.43+aa93*.51,r93);
 vec3 iris93=vec3(.012,.007,.011)+vec3(.16,.067,.018)*radial93*limbus93*pupil93*(.9-.52*disc93.y);
 vec2 spark93=(disc93-vec2(-sign(rest77.x)*.314,.258)-normalize(vViewPosition).xy*.33)*vec2(.95,1.16);
 iris93+=vec3(.98,.99,1.04)*exp(-dot(spark93,spark93)*48.);
 float center93=zone80.g*(1.-smoothstep(.95-aa93,1.+aa93,r93));
 outgoingLight=mix(outgoingLight,iris93,center93);
 outgoingLight*=1.-zone80.g*.31*smoothstep(.14,1.,disc93.y);
 outgoingLight+=zone80.g*vec3(.08,.094,.099)*exp(-abs(disc93.y+.72)*14.);
 vec2 film97=disc93+vec2(-sign(rest77.x)*.39,.27)-.38*normalize(vViewPosition).xy;
 outgoingLight+=zone80.g*vec3(.26,.36,.51)*(.84*exp(-dot(film97,film97)*65.)+.26*exp(-abs(disc93.y+.63)*12.));
 outgoingLight=mix(outgoingLight,1.6*(1.-exp(-outgoingLight*.754)),zone80.g+zone80.r);
 #include <opaque_fragment>
`)
}
surface90(head,4)
wb.scale.set(3.06,2.9,3.01);head.position.set(0,7.35,.26)
assets.Grip80=ASSET("grip-0")
const arms=[-1,1].map(k=>({k,up:skin(body,'Upper'),fore:skin(body,'Fore'),hand:skin(body,k<0?'Grip80':'Hand')}))
const tension81={value:0},pressure81={value:0},flex81=[]
function bind81(o,key,strength=1){
 const g=o.geometry,[d,curve]=assets.flex81[key]
 const base=g.attributes.position,offset=key==='Head'?4:0
 if(!g.userData.ready81){
  g.userData.ready81=true
  g.morphTargetsRelative=true
  const positions=g.morphAttributes.position ||= []
  for(const code of d)positions.push(new T.BufferAttribute(Float32Array.from(pack(code,Int16Array),n=>n/8000),3))
  // Use the actual deformed topology for shading, not just the undeformed normals.
  const tmp=new T.BufferGeometry().setIndex(g.index)
  g.morphAttributes.normal=positions.map(p=>{
   const q=base.array.map((n,i)=>n+p.array[i])
   tmp.setAttribute('position',new T.BufferAttribute(q,3));tmp.computeVertexNormals()
   const seamWB93=g.userData.seam93
   if(seamWB93){
    const a=tmp.attributes.normal
    for(let j=0;j<20;j++){
     const l=seamWB93[j],r=seamWB93[20+(20-j)%20]
     const n=V(0,a.getY(l)+a.getY(r),a.getZ(l)+a.getZ(r)).normalize()
     a.setXYZ(l,n.x,n.y,n.z);a.setXYZ(r,n.x,n.y,n.z)
    }
   }
   return new T.BufferAttribute(tmp.attributes.normal.array.map((n,i)=>n-g.attributes.normal.array[i]),3)
  })
  tmp.dispose()
 }
 o.updateMorphTargets()
 flex81.push({o,curve,offset,strength})
}
bind81(head,'Head');bind81(body,'Chest')
for(const arm of arms){
 bind81(arm.up,'Upper',arm.k<0?1:.54)
 bind81(arm.fore,'Fore',arm.k<0?1:.42)
}
function dermis81(torso,hand=false){
 const mat=coatMat.clone()
 mat.roughness=.56
 mat.customProgramCacheKey=()=>torso?'thorax81':hand?'palm82':'limb81'
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{map81:{value:pores77},load81:tension81,shock81:pressure81})
  s.vertexShader='attribute float tissue81;varying vec3 bind81; varying float skin81;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbind81=position;skin81='+ (torso?'tissue81;':'1.;'))
  s.fragmentShader='varying vec3 bind81;varying float skin81;uniform sampler2D map81;uniform float load81,shock81;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec3 b81=bind81;float r81=abs(b81.x),y81=b81.y;
  vec2 uv81=b81.xy+vec2(.45,-.22)*b81.z;
  float grain81=texture2D(map81,uv81*.61).r-.5;
  float tone81=texture2D(map81,uv81*.066).r-.5;
  float front81=smoothstep(.15,1.12,b81.z);
  float groove81=0.,scar81=0.,tendon81=0.;
  ${torso?`
   float mid81=exp(-abs(b81.x)*9.)*smoothstep(.43,1.4,y81)*(1.-smoothstep(4.5,5.25,y81));
   float fold81=exp(-abs(y81-3.44-.103*r81)*8.)*(1.-smoothstep(1.6,2.74,r81));
   float side81=smoothstep(2.17,3.14,r81)*smoothstep(3.5,5.02,y81);
   groove81=front81*(.45*mid81+.43*fold81+.36*side81+.21*exp(-abs(y81-5.22-.084*r81)*14.));
   float slash81=abs(r81-.91-(y81-4.3)*.68+.021*sin(y81*14.)+.009*sin(41.*r81));
   float thin81=abs(r81-1.79-(y81-4.34)*.49+.017*sin(y81*26.));
   float width81=.078+.023*sin(y81*13.)+.012*sin(y81*31.);
   float fade81=front81*(1.-smoothstep(.55,.98,abs(y81-4.33)));
   scar81=fade81*(1.-smoothstep(.01,width81,slash81)+.58*(1.-smoothstep(.012,.062,thin81)));
   groove81+=.35*fade81*exp(-abs(slash81-.008)*44.);
   float cord81=abs(r81-.49-.34*(y81-5.7));
   tendon81=front81*exp(-cord81*17.)*smoothstep(5.,5.6,y81);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.09,.051),.65*front81*(1.-smoothstep(.05,.123,length(vec2(r81-2.18,(y81-4.19)*1.34)))));
  `:`
   float vein81=abs(b81.x-.27-.17*sin(3.*y81+.65*sin(y81*5.))-.045*sin(14.*y81));
   float taper81=smoothstep(.12,1.,y81)*(1.-smoothstep(2.45,3.32,y81));
   tendon81=front81*exp(-vein81*31.)*taper81;
   groove81=.12*front81*taper81*exp(-abs(vein81-.045)*32.);
  `}
  ${hand?`
  float knuckle=exp(-abs(b81.x+.17)*3.5)*smoothstep(.72,1.13,b81.z);
  float line=abs(sin(6.56*(y81+.016)+.12*sin(b81.x*7.)));
  float sep=(1.-smoothstep(.02,.18,line))*smoothstep(.58,.96,b81.z);
  float fold=exp(-abs(b81.x-.196+.041*sin(y81*8.))*59.)+.56*exp(-abs(b81.x-.251+.035*sin(y81*7.))*95.);
  groove81=.3*sep+.27*fold*front81;
  tendon81=knuckle*.81;
  diffuseColor.rgb*=1.+knuckle*vec3(.084,-.072,-.102)*load81;
  `:``}
  vec3 skinCol81=diffuseColor.rgb*vec3(.84,.905,.966);
  skinCol81*=1.+.28*grain81+tone81*vec3(.13,.22,.26)+load81*vec3(.045,-.043,-.045);
  skinCol81*=1.-groove81*(.89+.21*load81);
  skinCol81*=1.+tendon81*(.13+.23*load81)+.072*shock81;
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(skinCol81,vec3(.29,.074,.046),scar81*.91),skin81);
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
  roughnessFactor=clamp(roughnessFactor+skin81*(.26*tone81-.105*load81+.076*scar81),.3,.75);`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  float ht81=grain81*.114+tendon81*.12+scar81*.21;
  normal=normalize(normal+skin81*(dFdx(ht81)*normalize(dFdx(vViewPosition))+dFdy(ht81)*normalize(dFdy(vViewPosition))));`)
 }
 return mat
}
const maskBody81=new Float32Array(body.geometry.attributes.position.count)
maskBody81.fill(1,0,14824)
body.geometry.setAttribute('tissue81',new T.BufferAttribute(maskBody81,1))
body.material=dermis81(true)
const armSkin81=dermis81(false)
for(const arm of arms)arm.up.material=arm.fore.material=armSkin81
arms[0].hand.material=dermis81(false,true)

// Contact motion solved in Blender. All added displacements use the bind pose.
const tissue82=(()=>{
 const packets=ASSET("fore-0"),list=[]
 for(const [object,name] of [[arms[0].hand,'Grip80'],[arms[0].fore,'Fore'],[arms[0].up,'Upper'],[body,'Chest'],[head,'Head']]){
  const [index,disp,scales,samples]=packets[name],ids=pack(index,Uint16Array),values=pack(disp,Int16Array),curve=pack(samples,Int16Array)
  const g=object.geometry,p=g.attributes.position,normal=g.attributes.normal,frame=new T.BufferGeometry().setIndex(g.index)
  const shapes=g.morphAttributes.position ||= [],ns=g.morphAttributes.normal ||= []
  const first=shapes.length,N=scales.length
  g.morphTargetsRelative=true
  for(let m=0;m<N;m++){
   const data=new Float32Array(p.array.length),gain=scales[m]/32760
   let a=m*ids.length*3
   for(let v of ids){let i=v*3;data[i]=gain*values[a++];data[i+1]=gain*values[a++];data[i+2]=gain*values[a++]}
   const q=p.array.map((x,j)=>data[j]+x)
   frame.setAttribute('position',new T.BufferAttribute(q,3));frame.computeVertexNormals()
   shapes.push(new T.BufferAttribute(data,3))
   ns.push(new T.BufferAttribute(frame.attributes.normal.array.map((x,j)=>x-normal.array[j]),3))
  }
  frame.dispose();object.updateMorphTargets()
  if(name==='Fore')arms[1].fore.updateMorphTargets()
  if(name==='Upper')arms[1].up.updateMorphTargets()
  list.push({object,first,N,curve})
 }
 return (t,b)=>{
  const f=clamp(t*60,0,1559.999),a=Math.floor(f),u=f-a
  for(const {object,first,N,curve} of list){
   const weights=object.morphTargetInfluences
   for(let j=0;j<N;j++){
    let i=a*N+j
    weights[first+j]=((1-u)*curve[i]+u*curve[i+N])/12000
   }
  }
  const hit=b(18.946,.074)
  head.morphTargetInfluences[1]=Math.min(.92,head.morphTargetInfluences[1]*.62+hit*.055)
  head.morphTargetInfluences[3]*=1-.61*b(18.927,.114)
 }
})()

function loadBody81(t,b){
 const f=clamp(t*60,0,1559.999),i=Math.floor(f),u=f-i
 for(const {o,curve,offset,strength} of flex81){
  for(let k=0;k<3;k++)o.morphTargetInfluences[k+offset]=(curve[i][k]*(1-u)+curve[i+1][k]*u)*strength
 }
 tissue82(t,b)
 const flex=body.morphTargetInfluences
 const muscle95=anatomy95.drive(body,'Quake',flex[0]+.58*b(17.92,.54)+.65*b(6.61,.38),flex[1]+b(18.98,.122),t)
 if(!muscle95.bound){for(const arm of arms){muscle95.apply(arm.up,0);muscle95.apply(arm.fore,1)}muscle95.bound=true}
tension81.value=flex[0];pressure81.value=flex[1]
 const breath=.027*sin(3.64*t)*(1-flex[0])
 body.position.z=breath-.225*flex[1]+.082*flex[2]
 body.rotation.y+=.045*flex[1]-.019*flex[2]
 body.rotation.x+=breath*.21-.047*flex[1]+.014*flex[2]
 head.rotation.x+=-.068*head.morphTargetInfluences[5]+.029*head.morphTargetInfluences[6]
 head.rotation.z+=.023*b(18.99,.13)
 stareWB93.value.set(.026*(b(3.12,.29)-b(3.82,.46))-.029*b(17.85,.57),-.008*b(3.54,.52)+.002*b(17.52,.49))
 const eyelid=b(18.99,.067)+.68*b(7.095,.059)+.7*b(1.17,.078)
 head.morphTargetInfluences[1]=Math.min(.89,head.morphTargetInfluences[1]+eyelid*.55)
 head.morphTargetInfluences[3]*=1-.89*b(19,.105)
}

const blade=skin(body,'Blade'),up=V(0,1,0),temp=new T.Object3D()
function link(o,a,b){
 o.position.copy(a);o.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize())
}
// Two-sided mantle, attached to the shoulder line, trailing the weapon swing.
const clothG=new T.PlaneGeometry(1,1,34,32),clothP=clothG.attributes.position
const canvas=document.createElement('canvas');canvas.width=canvas.height=512
const cx=canvas.getContext('2d');cx.fillStyle='#f0ebdf';cx.fillRect(0,0,512,512)
cx.fillStyle='#cc963a';cx.fillRect(0,491,512,7)
cx.strokeStyle=cx.fillStyle='#281630';cx.lineWidth=17;cx.lineCap='round'
for(let k of [-1,1]){
 cx.beginPath();cx.moveTo(256-75*k,82);cx.lineTo(256+75*k,218);cx.stroke()
}
cx.beginPath();cx.arc(256,144,41,0,2*PI);cx.fill()
cx.fillRect(234,159,44,35);cx.fillStyle='#eeeada'
for(let k of [-1,1]){cx.beginPath();cx.arc(256+k*16,139,9,0,2*PI);cx.fill()}
cx.beginPath();cx.arc(256,109,64,.14,PI-.14);cx.lineWidth=8;cx.strokeStyle='#eeeada';cx.stroke()
const print=new T.CanvasTexture(canvas);print.colorSpace=T.SRGBColorSpace
const cape=mesh(body,clothG,new T.MeshStandardMaterial({map:print,side:T.BackSide}));cape.frustumCulled=false
mesh(body,clothG,new T.MeshStandardMaterial({color:0x771832,side:T.FrontSide})).frustumCulled=false
function cloth(t,force){
 for(let j=0;j<=32;j++)for(let i=0;i<=34;i++){
  const u=i/17-1,v=j/32,q=sin(16*u+v*3+1.3*sin(t*3-7*v))
  clothP.setXYZ(j*35+i,u*(3.64+v*2.38)+v*v*(.71*sin(t*4)+force*3.8),5.69-v*(14.23-5.2*force*v)+v*.56*sin(t*4+u*5),-1.03-v*(3.3+force*6.2)+q*(.24+.31*v)+1.07*u*u)
 }
 clothP.needsUpdate=true;clothG.computeVertexNormals()
}
function actor(t,h,b,w){
 const j=clamp(t*30,0,779.999),a=Math.floor(j),P=assets.pose[a].map((n,i)=>n+(assets.pose[a+1][i]-n)*(j-a))
 const turn=h(9,12.8),charge=w(16,18.18,18.31,18.88),hit=h(18.31,18.88),release=h(20.85,22.5)
 wb.position.y=26.39+64*(1-h(0,1.09))
 wb.position.x=28+8*charge-4.3*hit+4*release;wb.position.z=-6+6*turn
 wb.rotation.y=-.23-.77*turn-.14*hit
 body.rotation.set(P[0]+.014*sin(t*4),P[1],P[2],'YXZ')
 body.position.y=-1.41*b(1.1,.22)-.43*charge
 for(let l=0;l<4;l++)head.morphTargetInfluences[l]=assets.faceKeys[a][l]*(1-j+a)+assets.faceKeys[a+1][l]*(j-a)
 const yell=w(17.03,17.39,17.98,18.41)
 head.morphTargetInfluences[3]=Math.min(1,head.morphTargetInfluences[3]+yell*(.74+.21*sin(t*13.8))+.24*b(19.14,.24))
 head.morphTargetInfluences[1]*=.84-.54*yell
 const clench80=.61*b(3.24,.19),open80=b(3.76,.29)
 head.morphTargetInfluences[0]=Math.min(1,head.morphTargetInfluences[0]+.26*clench80)
 head.morphTargetInfluences[1]=Math.min(1,head.morphTargetInfluences[1]+.2*clench80)
 head.morphTargetInfluences[3]=Math.min(1,head.morphTargetInfluences[3]+.57*open80)
 if(activeVoice===17||activeVoice===18||activeVoice===20)
  head.morphTargetInfluences[3]=Math.min(1,.05+.93*lip130(18,1.82,5.94)+.84*lip130(20,.34,1.68)+.7*lip130(20,2.09,3.06))
 head.rotation.set(.18-.044*open80-.066*yell-.21*h(2.44,3.72)+.12*hit,-P[1]*.54-.18*turn,-P[2]*.7)
 loadBody81(t,b)
 if(regular107()){
  const pressure=b(6.84,.35)+b(18.61,.41),echo=b(19.14,.32)*sin(25*(t-18.93))
  head.rotation.x+=.068*pressure-.036*echo;body.rotation.z+=.023*echo
  head.rotation.y-=.087*w(15.9,16.75,18.6,19.22)
  head.morphTargetInfluences[0]=clamp(head.morphTargetInfluences[0]+.32*pressure)
  body.morphTargetInfluences[0]=clamp(body.morphTargetInfluences[0]+.16*pressure+.052*echo)
 }
 if(flying34)pilot87.watch(head,.74*(w(2.3,2.95,3.79,4.4)+w(10.32,10.79,11.16,11.63)))
 for(const {k,up:upper,fore,hand} of arms){
  const pack81=body.morphTargetInfluences, start=V(3.19*k,4.72+.115*pack81[0]+.085*pack81[1],k<0?.192*pack81[0]-.27*pack81[1]:.06*pack81[2]),i=k>0?3:6
  const chain=solveBones(start,V(...P.slice(i,i+3)),V(8*k,1,-4),3.56,3.58)
  link(upper,start,chain.mid);link(fore,chain.mid,chain.end)
  hand.position.copy(chain.end);hand.quaternion.setFromUnitVectors(V(0,0,1),chain.end.clone().sub(chain.mid).normalize())
  hand.scale.setScalar(k<0?1+.49*hit:1);
 }
 blade.position.copy(arms[1].hand.position)
 const sweep=h(6.44,7.27),back=h(8.2,10.8),stick=h(11.48,12.68),draw=h(14.05,15.84)
 blade.rotation.set(.19+.62*h(4,5.6)-.67*sweep+.61*back-.63*stick,-.27+.58*draw,-.28-1.01*h(4.2,6.35)+2.87*sweep-2.61*back+3.08*stick-2.28*draw,'YXZ')
 cloth(t,.15+(regular107()?.23*b(19.47,1.1)+.085*sin(t*4.2):0)+.59*b(7.32,.82)+.55*b(12.82,.68)+.77*w(18.5,19.29,20.8,22.3))
 wb.position.x+=8.7*w(20.38,20.95,21.64,23.05)
 wb.updateMatrixWorld(true)
 const contact78=w(18.39,18.87,20.58,21.51)
 if(contact78>0){
  const q=body.getWorldQuaternion(new T.Quaternion()).invert()
  const dir78=V(-.97,-.06,.23).normalize().applyQuaternion(q)
  arms[0].hand.quaternion.slerp(new T.Quaternion().setFromUnitVectors(V(0,0,1),dir78),contact78*.78)
  arms[0].hand.updateMatrixWorld(true)
 }
}
const loc=(o,x=0,y=0,z=0)=>o.localToWorld(V(x,y,z)).sub(origin)
const {red49:red,left49:left}=crater39
const leg=red.root.getObjectByName('UpperLeg.R'),boot=red.root.getObjectByName('Foot.R')
// All positions in the stored fields are relative to their own mesh, before skin shading.
const impact83=(()=>{
 const models=[],nodes=[],packets=ASSET("packets-0")
 red.root.traverse(o=>{if(!o.name.startsWith('Hair Detail '))nodes.push(o)})
 for(const [key,[positions,scales,samples]] of Object.entries(packets)){
  const obj=nodes[+key],modes=pack(positions,Int16Array),weights=pack(samples,Int16Array)
  const n=scales.length,buffer=new Float32Array(n)
  models.push({obj,modes,weights,scales,n,buffer,id:+key})
 }
 let working=false
 function clear(){
  if(!working)return
  for(let m of models)if(m.source){m.obj.geometry=m.source;m.source=null}
  working=false
 }
 function deform(t,goal,kick){
  if(t<18.68||t>=19.99)return
  working=true
  const f=clamp((t-18.4)*120,0,191.999),i=Math.floor(f),u=f-i
  for(const m of models){
   const {obj,n,scales,buffer,weights}=m;let modes=m.modes
   const g=m.source=obj.geometry,base=g.attributes.position.array
   if(!m.clone)m.clone=g.clone()
   const target=m.clone.attributes.position
   if(modes.length!==n*base.length)modes=skin96.rebind(m,base)
   target.array.set(base)
   for(let j=0;j<n;j++){
    const k=i*n+j,w=(weights[k]*(1-u)+weights[k+n]*u)/16384
    if(Math.abs(w)<.00002)continue
    const a=w*scales[j]/32760
    for(let l=0,s=j*base.length;l<base.length;l++)target.array[l]+=a*modes[s++]
   }
   if(m.id===104){
    // Advect only the molten envelope up to the contact plane. Do not pull
    // the whole root towards the opponent to make up for the compression.
    const mtx=obj.matrixWorld.elements,v=target.array
    let leading=-100
    for(let l=0;l<v.length;l+=3)leading=Math.max(leading,v[l]*mtx[0]+v[l+1]*mtx[4]+v[l+2]*mtx[8])
    const advance=clamp(goal.x+origin.x+.68-mtx[12]-leading,-.84,4.5)*pass35(t,18.814,18.878,19.68,19.98)
    for(let l=0;l<v.length;l+=3)v[l+1]+=advance*hill((base[l+1]+1.97)/2.41)/Math.max(4,mtx[4])
   }
   target.needsUpdate=true;m.clone.computeVertexNormals();obj.geometry=m.clone
  }
 }
 return {clear,deform}
})()
const rain83=(()=>{
 const [coords,attrs]=ASSET("props-0"),P=pack(coords,Int16Array),props=pack(attrs,Float32Array),count=props.length/3
 const g=new T.IcosahedronGeometry(1,2),shape=new T.InstancedBufferAttribute(new Float32Array(count*3),3)
 g.setAttribute('molten83',shape)
 const shader=new T.ShaderMaterial({uniforms:{grain:{value:grain}},
  vertexShader:`attribute vec3 molten83; varying vec3 heat;varying vec3 nd;varying vec3 local;
  void main(){heat=molten83;local=position;
  vec3 nrm=normalize(mat3(instanceMatrix)*normal);
  nd=normalMatrix*nrm;
  vec3 q=position*(.92-.23*position.y+.17*sin(7.*position.x+molten83.z+3.*position.y)*cos(position.z*5.));
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(q,1.);}`,
  fragmentShader:noiseCode+"varying vec3 heat;varying vec3 nd;varying vec3 local;\nvoid main(){\n vec3 n=normalize(nd);\n vec2 uv=vec2(local.x+.62*local.z,local.y+.226*local.x)*vec2(1.28,2.52)+heat.z;\n float plate=mist(uv+vec2(mist(uv*.92+heat.z),mist(uv*1.31)));\n float grain=nz(uv*17.);\n float glow=.41*plate+.24*mist(uv*2.2)+.084*grain+.52*heat.x;\n float split=1.-smoothstep(.021,.086,abs(plate-.506+.065*grain));\n float fres=pow(1.-abs(n.z),2.);\n float light=clamp((glow-.313)*1.29,0.,1.);\n float hot=smoothstep(.32,.84,light);\n vec3 rock=vec3(.029,.002,.004)+vec3(.088,.009,.003)*plate;\n vec3 fire=mix(rock,vec3(1.04,.015,.0008),smoothstep(.33,.64,light));\n fire+=vec3(.85,.38,.004)*pow(hot,3.)+vec3(.85,.45,.1)*pow(light,10.);\n fire+=vec3(1.52,.46,.024)*split*heat.x*heat.x;\n fire*=.68+.32*clamp(dot(n,normalize(vec3(.54,.8,.25)))+.4,0.,1.);\n fire+=vec3(.22,.024,.005)*fres*heat.x;\n gl_FragColor=vec4(fire,1.);\n #include <colorspace_fragment>\n}\n"
 })
 const mesh83=new T.InstancedMesh(g,shader,count)
 stage.add(mesh83);mesh83.visible=false;mesh83.frustumCulled=false
 const trail83=V(),prev83=V(),pose=new T.Object3D(),up=V(0,1,0),dir=V(),anchor=V()
 function load(v,k,i,u){
  const j=(k*count+i)*3,h=j+count*3
  return v.set(P[j]+(P[h]-P[j])*u,P[j+1]+(P[h+1]-P[j+1])*u,P[j+2]+(P[h+2]-P[j+2])*u).multiplyScalar(1/190)
 }
 return (t,goal)=>{
  const dt=t-18.865
  mesh83.visible=dt>0&&dt<1.482
  if(!mesh83.visible)return
  anchor.copy(goal);mesh83.count=0
  const f=dt*60,k=Math.floor(f)
  for(let i=0;i<count;i++){
   const a=dt-props[i*3],life=props[3*i+2]
   if(a<=0||a>=life)continue
   load(pose.position,k,i,f-k)
   load(dir,k+1,i,0).sub(pose.position)
   const radius=props[3*i+1]*(.52+.105*cos(i*6.53))*(.7+.3*hill(a/.023))*(1-hill((a/life-.63)/.37))
   // Keep a viscous filament while neighbouring particles remain in contact.
   const groupIndex=i%13
   const temp83=trail83
   const dist=groupIndex?temp83.copy(pose.position).sub(prev83).length():100
   const connect=groupIndex>0&&dist>0.1&&dist<2.26&&a<.29&&a>0
   const len=connect?.57*dist:radius*(1.13+1.48*Math.exp(-a*3))
   if(connect)dir.copy(temp83)
   prev83.copy(pose.position)
   if(connect)pose.position.addScaledVector(temp83,-.51)
   pose.scale.set(radius,len+radius*.61,radius*(.57+.17*sin(i*23)))
   if(dir.lengthSq()>.00000001)pose.quaternion.setFromUnitVectors(up,dir.normalize())
   pose.position.add(anchor);pose.updateMatrix()
   shape.setXYZ(mesh83.count,1.03-.9*a/life,radius,13.5*i+.45*a)
   mesh83.setMatrixAt(mesh83.count++,pose.matrix)

  }
  shape.needsUpdate=true;mesh83.instanceMatrix.needsUpdate=true
 }
})()

function foe(t,h,b,w){
 impact83.clear()
 const pinch=w(18.849,18.924,18.956,19.22),strain=b(18.9,.039),echo=b(19.156,.092)
 const kick=b(18.983,.076)-.41*b(19.129,.073)+.153*b(19.265,.11)
 const jaw83=b(19.005,.071)-.43*b(19.113,.099)
 const hip83=b(19.051,.1)-.36*b(19.212,.117)
 const wind=w(9.28,10.02,10.56,11.68),lift=w(11.3,12.5,14.1,15.27),load=w(15.53,17.67,18.1,18.83),drive=w(18.12,18.88,20.92,22.81)
 red.root.visible=t>3.95&&t<25.3
 red.root.scale.setScalar(.564);red.root.rotation.set(0,1.08+.21*drive,0)
 red.root.position.copy(origin).add(V(-64+33*h(10.89,12.58)+5*drive-9*load,23.5,4-4*h(11.25,12.45)))
 red.plant(.62*drive-.22*hip83,.49*load+.32*hip83);leg.rotation.x=-1.04*lift
 red.body.rotation.set(-.23*wind-.16*lift+.28*drive-.123*kick,.5*load-.23*drive+.129*kick,.13*wind-.094*kick,'YXZ')
 red.head.rotation.set(.12*lift-.16*drive-.144*jaw83,-.24*load+.18-.13*jaw83,-.07*wind+.097*jaw83)
 red.mantle.rotation.x=.3+.63*wind+.49*drive+.087*sin(5*t)
 red.mantle.rotation.x+=.23*b(19.089,.117)-.11*b(19.36,.16)
 red.express(time,.52+.48*drive+.15*jaw83,clamp(.19+.7*load+.53*b(18.757,.115)-.17*b(18.987,.069)+.39*echo))
 if(activeVoice===20){const jaw130=lip130(20,3.44,4.13);red.lips65(.7+.23*jaw83,.04+.86*jaw130,.56*jaw130,.08*jaw130)}
 else  if(t>18.42&&t<20.05)red.lips65(.7+.23*jaw83,.062+.47*b(18.737,.097)+.35*echo,.55+.34*jaw83,.09*echo)
 for(const [k,r] of [[-1,red],[1,left]]){
  r.punch.position.set(17*k,2,7)
  if(k<0){
   r.punch.position.set(-14-8*load+11*drive,3+16*load+17*drive,11-17*load+20*drive-3.74*kick)
   r.punch.scale.setScalar(.73+1.17*load+1.21*drive)
  }else r.punch.scale.setScalar(.63)
  r.punch.rotation.set(.86-.79*drive,-.2,.18*k)
  r.lower.material=k<0?molten:r.upper.material
  rigidArm(r.upper,r.lower,r.elbow,r.punch,V(k*14,18,1),V(32*k,1,-8),16.87,15.65)
 }
 red.root.updateMatrixWorld(true)
 const goal=loc(arms[0].hand,0,0,1.28);goal.x-=8.7*w(20.38,20.95,21.64,23.05)
 const knuckle=loc(red.punch)
 const aim=goal.clone().add(V(-8.4-.93*kick-.33*hip83,.1-.43*strain,.32*pinch)).sub(knuckle)
 if(t>=18.1&&t<18.88){
  const redLock=red.root.position.clone().add(aim)
  red.root.position.copy(origin).add(V(-40,23.5,0)).lerp(origin.clone().add(V(-25.97,18.46,4.87)),h(18.1,18.88))
  red.root.position.lerp(redLock,h(18.775,18.88))
 }else{
  red.root.position.y+=aim.y*drive;red.root.position.x+=aim.x*drive-8*w(20.38,20.95,21.64,23.05);red.root.position.z+=aim.z*drive
 }
 red.root.updateMatrixWorld(true)
 const goalBody=red.body.worldToLocal(goal.clone().add(origin))
 red.punch.quaternion.slerp(new T.Quaternion().setFromUnitVectors(V(0,0,1),goalBody.sub(red.punch.position).normalize()),drive)
 red.root.updateMatrixWorld(true)
 impact83.deform(t,goal,kick)
 red.boil65(t,.87*w(17.35,18.53,19.19,20.16)+.12*pinch)
 rain83(t,goal)
 red.react50(time,.4+.6*drive+.26*strain,true,left.punch);red.cinders(time,.22+.74*drive)
 const foot=loc(boot,0,-3,2)
 if(lift>.01){
  const local=body.worldToLocal(foot.clone().add(origin)).sub(blade.position)
  const align=w(11.78,12.58,14.09,14.89)
  // Distance along the rigid shaft, including blade curvature. Offset the
  // grip instead of scaling the steel when the boot arrests the blade.
  const along=Math.sqrt(Math.max(.01,local.lengthSq()-.63*.63))
  const grip80=align*clamp(15.75-along,-7.7,7.7)
  const anchor80=V(-.63,15.75-grip80,0).normalize()
  const lock80=new T.Quaternion().setFromUnitVectors(anchor80,local.clone().normalize())
  blade.quaternion.slerp(lock80,align)
  blade.position.addScaledVector(up.clone().applyQuaternion(blade.quaternion),-grip80)
 }
 return {foot,goal}
}
const land=group(stage)
const sigil=document.createElement('canvas');sigil.width=256;sigil.height=256
const mark=sigil.getContext('2d');mark.font='900 99px serif';mark.fillStyle='#1d2431';mark.textAlign='center'
mark.fillText('正',128,108);mark.fillText('義',128,208)
const ink76=new T.MeshBasicMaterial({map:new T.CanvasTexture(sigil),transparent:true,depthWrite:false,side:T.DoubleSide})
const marks=Array.from({length:7},()=>mesh(stage,new T.PlaneGeometry(1.88,2.57),ink76))
const navy=document.createElement('canvas');navy.width=256;navy.height=512
const emblem=navy.getContext('2d')
emblem.fillStyle='#1e3c51';emblem.fillRect(0,0,256,512)
emblem.strokeStyle='#efda94';emblem.lineWidth=9;emblem.strokeRect(12,11,232,486)
emblem.fillStyle='#e7eef0';emblem.font='bold 166px serif';emblem.textAlign='center';emblem.fillText('海',128,219);emblem.fillText('軍',128,415)
const flag=new T.MeshStandardMaterial({map:new T.CanvasTexture(navy)})


const ice=new T.MeshStandardMaterial({color:0x99bac9,roughness:.36,metalness:.14})
ice.onBeforeCompile=s=>{
 s.uniforms.grain={value:grain}
 s.vertexShader='varying vec3 shelf76;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nshelf76=position;')
 s.fragmentShader=noiseCode+'\nvarying vec3 shelf76;\n'+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec2 uv76=shelf76.xz*.53;
 float veins76=mist(uv76*.22);
 float seams76=abs(fract(veins76*4.+.22*mist(uv76))-.5);
 diffuseColor.rgb*=.53+.65*veins76+.36*mist(uv76*4.)-.37*(1.-smoothstep(.006,.024,seams76));
 `)
}
// Local sea and a broken ring of basalt, ice and harbour fortifications.
// All distances below are expressed in summit-stage units.
const coast80=(()=>{
 let seed=80329
 const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const tau=Math.PI*2,port=group(stage)
 const phase={value:0},weight={value:0}
 const shore=a=>150+11*sin(3*a)+8*cos(7*a)+4*sin(13*a)+2*sin(21*a)
 const N=192,bank=[],floe=[],shades=[]
 function tri(a,b,c,color){
  bank.push(...a,...b,...c)
  const t=new T.Color(color)
  for(let i=0;i<3;i++)shades.push(t.r,t.g,t.b)
 }
 const coast=Array.from({length:N},(_,i)=>{
  const a=i*tau/N,d=shore(a)+3*(R()-.5)
  return [[d,0],[d+5+R()*4,-1-R()*2],[d+12+R()*11,-8-R()*3]].map(([v,y])=>[v*cos(a),y,v*sin(a)])
 })
 for(let i=0;i<N;i++){
  const a=coast[i],b=coast[(i+1)%N]
  floe.push(0,0,0,...b[0],...a[0])
  for(let j=0;j<2;j++){
   tri(a[j],b[j],a[j+1],j?0x477c8d:0x91b4be)
   tri(b[j],b[j+1],a[j+1],j?0x315467:0x839eae)
  }
 }
 const shelf=new T.BufferGeometry()
 shelf.setAttribute('position',new T.Float32BufferAttribute(floe,3));shelf.computeVertexNormals()
 mesh(stage,shelf,ice)
 // Layered fjord silhouettes. Keep the east transit lane clear.
 const xEast=(a,rad)=>rad*cos(a)>115&&rad*sin(a)<290
 const relief=(x,z)=>sin(.14*x+.081*z)*1.84+cos(.137*z-.059*x)*2.2+sin(.49*x-.28*z)*1.14+cos(.19*x+.39*z)*.85
 function subdivide(a,b,c,tint,n=2){
  if(!n)return tri(a,b,c,tint)
  function midway(l,m){
   const x=(l[0]+m[0])*.5,z=(l[2]+m[2])*.5
   return [x+relief(x,z),.5*(l[1]+m[1])+1.7*relief(z,x),z+relief(-x,z)]
  }
  const ab=midway(a,b),bc=midway(b,c),ca=midway(c,a)
  subdivide(a,ab,ca,tint,n-1);subdivide(ab,b,bc,tint,n-1);subdivide(bc,c,ca,tint,n-1);subdivide(ab,bc,ca,tint,n-1)
 }
 for(let i=0;i<54;i++){
  const a=tau*(i+R())/54,rad=330+R()*250
  if(xEast(a,rad))continue
  const x=cos(a)*rad,z=sin(a)*rad,span=50+R()*48,H=13+R()*43
  const bases=[],mid=[],top=[x+R()*26-13,H,z+R()*22-11]
  for(let j=0;j<11;j++){
   const t=j*tau/11,d=span*(.73+.38*R())
   bases.push([x+d*cos(t),-16,z+d*sin(t)])
   mid.push([x+d*cos(t)*.48,H*(.23+.45*R()),z+d*sin(t)*.48])
  }
  for(let j=0;j<11;j++){
   const k=(j+1)%11
   subdivide(bases[j],bases[k],mid[j],0x374f63);subdivide(mid[j],bases[k],mid[k],0x436074)
   subdivide(mid[j],mid[k],top,R()>.43?0x96b2bd:0x5b7586)
  }
 }
 const terrain=new T.BufferGeometry()
 terrain.setAttribute('position',new T.Float32BufferAttribute(bank,3))
 terrain.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 terrain.computeVertexNormals()
 const cliff=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide,roughness:.96})
 cliff.onBeforeCompile=s=>{
  s.uniforms.grain={value:grain}
  s.vertexShader='varying vec3 headland80;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nheadland80=position;')
  s.fragmentShader=noiseCode+'\nvarying vec3 headland80;\n'+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  vec2 crag80=vec2(headland80.x*.8-headland80.z,headland80.y*.71+headland80.z*.26);
  float snow80=smoothstep(11.,42.,headland80.y+28.*(mist(crag80*.08)-.42)); 
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.66,.73),snow80*.69);
  diffuseColor.rgb*=.39+mist(crag80*.68)*1.24;`)
 }
 const gap120=terrain.getAttribute('position').clone()
 for(let i=0;i<gap120.count;i++){
  const fade=hill((gap120.getZ(i)-214)/76)*(1-hill((Math.abs(gap120.getX(i)-48)-91)/98))
  gap120.setY(i,gap120.getY(i)-95*fade)
 }
 const full120=terrain.getAttribute('position')
 stage.userData.channel=on=>terrain.setAttribute('position',on?gap120:full120)
 mesh(stage,terrain,cliff)
 // The sea is lower than the ice, but descends into the old sea at the race exit.
 const marine=new T.ShaderMaterial({uniforms:{grain:{value:grain},tilt120:{get value(){return regular107()?1:0}},phase80:phase,amount80:weight},vertexShader:`
 uniform float tilt120,phase80;varying vec3 sea80;varying vec3 point80;
 void main(){
  sea80=position;
  sea80.y-=14.*smoothstep(143.,242.,sea80.x)*(1.-tilt120);
 sea80.y+=tilt120*smoothstep(170.,250.,length(sea80.xz))*(sin(sea80.z*.11+phase80*2.6)+.71*sin(sea80.x*.22+phase80*2.2+sea80.z*.15)+.4*sin(sea80.x*.4+phase80*3.7));
  point80=(modelMatrix*vec4(sea80,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(point80,1.);
 }`,fragmentShader:noiseCode+`
 varying vec3 sea80;varying vec3 point80;uniform float phase80,amount80,tilt120;
 void main(){
  vec2 p=sea80.xz;
  float range80=length(cameraPosition-point80);
  float t=phase80;
  float a=atan(p.y,p.x);
  float shore=length(p)-(163.+11.*sin(3.*a)+8.*cos(7.*a)+4.*sin(13.*a)+2.*sin(21.*a));
  vec2 uv=p*vec2(.28,.77);
  float sw=mist(uv*.43+t*.42);
  float wave=mist(uv+sw*3.-vec2(t*.83,t*1.16));
  float chops=mist(uv*2.7+wave*4.+t);
  vec3 view=normalize(cameraPosition-point80);
  float fres=pow(clamp(1.-view.y,0.,1.),3.);
  vec3 col=mix(vec3(.011,.076,.117),vec3(.082,.24,.31),sw*.41+wave*.64);
  col+=vec3(.016,.093,.102)*exp(-max(0.,shore)*.038);
  float foam=1.-smoothstep(1.,16.,shore+8.*(sw-.58));
  col+=vec3(.36,.59,.67)*foam*smoothstep(.29,.69,chops+.19*wave);
  col+=vec3(.37,.43,.42)*smoothstep(.68,.84,wave*.37+chops*.73);
  float sparkle=pow(max(0.,dot(reflect(-view,normalize(vec3(.54*(wave-.5),1.,chops-.5))),normalize(vec3(.17,.19,-1.)))),55.);
  col+=sparkle*vec3(1.,.74,.49);
  col=mix(col,vec3(.3,.47,.57),fres);
  col=mix(col,vec3(.35,.54,.66),smoothstep(190.,690.,range80));
  col+=tilt120*vec3(.56,.74,.78)*smoothstep(.675,.8,chops*.47+wave*.42+sw*.23);
  float exit80=(1.-tilt120)*smoothstep(148.,211.,sea80.x+19.*(sw-.5));
  vec3 ash80=mix(vec3(.36,.11,.083),vec3(.41,.54,.64),amount80*.76);
  col=mix(col,ash80*(.65+.69*wave),exit80*.92*(1.-smoothstep(200.,400.,range80)));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`})
 const seaGeo=new T.PlaneGeometry(2100,2100,50,2);seaGeo.rotateX(-Math.PI/2)
 const ocean120=mesh(stage,seaGeo,marine,0,-6.1,0)
 const surge120=new T.PlaneGeometry(2100,2100,300,340);surge120.rotateX(-Math.PI/2)
 // Horizon haze terminates the ocean before the distant shell of the shared sky.
 const mistMat=new T.ShaderMaterial({uniforms:{amount80:weight,grain:{value:grain}},transparent:true,depthWrite:false,side:T.BackSide,
 vertexShader:`varying vec3 ray80;void main(){ray80=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:noiseCode+`
 varying vec3 ray80;uniform float amount80;
 void main(){
  vec3 d=normalize(ray80);
  float n=mist(d.xz*31.+d.y*12.);
  float mask=1.-smoothstep(-.11,.22,d.y+.073*(n-.5));
  gl_FragColor=vec4(mix(vec3(.35,.54,.66),vec3(.54,.68,.73),smoothstep(-.16,.09,d.y)),mask*amount80);
  #include <colorspace_fragment>
 }`})
 const dome80=mesh(stage,new T.SphereGeometry(744,32,24),mistMat)
 dome80.renderOrder=-800
 // Frozen rubble at the tide line and low defensive piers.
 for(let i=0;i<350;i++){
  const a=R()*tau,d=shore(a)+4+R()*49
  if(cos(a)>.74&&sin(a)>0)continue
  const scale=1+R()*R()*9
  solid(port,rock,i%3?0x9fbac2:0x476073,d*cos(a),-5.3,d*sin(a),scale,scale*(.19+.58*R()),scale*(.65+.42*R())).rotation.y=a*4
 }
 for(let i=0;i<22;i++){
  const a=1.16+i*.128,d=shore(a)-7
  const x=d*cos(a),z=d*sin(a)
  box(port,0x546875,x,3,z,8,7,18).rotation.y=-a
  box(port,0xb2b4a8,x,7,z,8.6,1,18.3).rotation.y=-a
  if(i%4===0){
   tube(port,0x526578,6,7,16,x,7,z,10)
   tube(port,0x283a48,6.4,6.5,2,x,15,z,10)
   tube(port,0xa8b7b5,6.7,6.7,.8,x,16,z,10)
   tube(port,0x3d515c,.2,.29,12,x,21,z,5)
   box(port,0x8f2b29,x+3,25,z,6,3,.2)
  }
 }
 // Drop a soft, broken contact shadow onto the ice below the fortress.
 const shadeCanvas=document.createElement('canvas');shadeCanvas.width=256;shadeCanvas.height=128
 const ctx=shadeCanvas.getContext('2d')
 ctx.fillStyle='#23334a'
 for(let i=0;i<800;i++){
  const x=R()*210+23,y=63+(R()+R()+R()-1.5)*32
  ctx.beginPath();ctx.globalAlpha=.064;ctx.arc(x,y,4+R()*12,0,tau);ctx.fill()
 }
 const shadeMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(shadeCanvas),opacity:.65,transparent:true,depthWrite:false})
 const shade=mesh(stage,new T.PlaneGeometry(164,116),shadeMat,0,.042,-57)
 shade.rotation.x=-Math.PI*.5
 combineRigid(port)
 return (t,amount)=>{
  ocean120.geometry=regular107()?surge120:seaGeo;phase.value=regular107()?time-epoch76:t;weight.value=amount
  shadeMat.opacity=.53+.3*hill((t-20.3)/2.24)

  stage.userData.dome=dome80;dome80.position.copy(cam.position).sub(origin)
 }
})()

for(let i=-9;i<=9;i++){
 const x=i*14,z=-91+.002*x*x,H=18+14*rand()
 if(Math.abs(i)<4)continue
 box(land,0x8196a5,x,H*.5,z,14.2,H,16)
 box(land,0xdde1da,x,H,z,14.4,1.8,16.4)
 for(let j=0;j<4;j++)box(land,0x233240,x-5+3.4*j,H-5,z+8,1.6,3,.5)
 if(i%3===0){
  tube(land,0x81939f,8.2,9.5,48,x,23,z+7,18)
  for(let h of [19,39,47])tube(land,0xe0e6e3,9,9,1.42,x,h,z+7,18)
  tube(land,0x212a3a,.17,.18,14,x,54,z+7,7)
  box(land,0xf5f7e7,x+3,59,z+7,6,3,.23)
 }
}
for(let i=0;i<125;i++){
 let k=i%2?1:-1
 const X=k*(97+rand()*48),Z=-85+rand()*155
 if(k>0&&Z>4)continue
 solid(land,rock,i%3?0x8abbd3:0xcbdfeb,X,2,Z,6+rand()*13,7+rand()*37,6+rand()*12).rotation.z=k*.32
}
combineRigid(land)
