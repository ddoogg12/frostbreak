const primer39=(()=>{
 const groups=[],seen=new WeakSet(),dry=new T.Scene()
 dry.matrixWorldAutoUpdate=false
 let target=null,done=false,wait=0
 function add(root,all=false){
 if(done)return
 const objects=[]
 root.traverse(o=>{
 if(!o.material||Array.isArray(o.material)||(!all&&seen.has(o.material))||!o.geometry?.attributes?.position)return
 seen.add(o.material);objects.push(o)
 })
 if(all){for(let i=0;i<objects.length;i+=128)groups.push(objects.slice(i,i+128))}else if(objects.length)groups.push(objects)
 }
 function warm(){
 if(done||++wait%2!==0)return
 if(mode!=='intro'&&!(mode==='race'&&count>.42))return
 if(!groups.length){
 done=true;target?.dispose();target=null;return
 }
 target??=new T.WebGLRenderTarget(4,4,{colorSpace:T.SRGBColorSpace})
 const batch=groups.shift(),previous=renderer.getRenderTarget();for(const mesh of batch)if(mesh.userData.preflight107&&!mesh.geometry.boundingSphere)mesh.geometry.computeBoundingSphere()
 const flags=batch.map(o=>[o.visible,o.frustumCulled,o.layers.mask,o.isInstancedMesh?o.count:0])
 dry.fog=scene.fog;dry.environment=scene.environment
 dry.children=scene.children.filter(o=>o.isLight).concat(batch)
 try{
 for(const o of batch){
 o.visible=true;o.frustumCulled=false;o.layers.mask=1
 if(o.isInstancedMesh)o.count=1
 }
 renderer.setRenderTarget(target)
 renderer.render(dry,cam)
 }finally{
 renderer.setRenderTarget(previous)
 dry.children=[]
 batch.forEach((o,i)=>{
 const [v,c,m,n]=flags[i]
 o.visible=v;o.frustumCulled=c;o.layers.mask=m
 if(o.isInstancedMesh)o.count=n
 })
 }
 }
 
 let ready107=false
 function prepare107(){
  if(ready107)return
  const flagship=fleet.find(b=>b.z===3130).boat
  const old=groups.splice(0)
  done=false
  flagship.traverse(o=>{if(o.geometry)o.userData.preflight107=true})
  add(flagship,true)
  groups.push(...old)
  ready107=true
 }
 return {add,warm,prepare107}
})()

const cube=new T.BoxGeometry(),rock=new T.IcosahedronGeometry(1,0),ball=new T.SphereGeometry(1,16,12),mats={};
function solid(p,g,c,x,y,z,w,h,d,lit=true){let k=c+'_'+lit,m=mats[k]??=lit?new T.MeshStandardMaterial({color:c,roughness:.58}):new T.MeshBasicMaterial({color:c});let o=mesh(p,g,m,x,y,z);o.scale.set(w,h,d);return o}
const box=(p,...a)=>solid(p,cube,...a),group=p=>{let o=new T.Group();p.add(o);return o};
const noiseData=new Uint8Array(512*512);let aseed=19;
for(let i=0;i<noiseData.length;i++){aseed=aseed*16807%2147483647;noiseData[i]=aseed%256}
const grain=new T.DataTexture(noiseData,512,512,T.RedFormat);
grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.generateMipmaps=true;grain.minFilter=T.LinearMipmapLinearFilter;grain.magFilter=T.LinearFilter;grain.needsUpdate=true;
const noiseCode=`
uniform sampler2D grain;
float nz(vec2 p){return texture2D(grain,p/512.).r;}
float mist(vec2 p){return nz(p)*.5+nz(p*2.13)*.25+nz(p*4.51)*.14+nz(p*9.28)*.075+nz(p*19.4)*.035;}`;
const horizon=new T.DataTexture(new Uint16Array(256*128*4),256,128,T.RGBAFormat,T.HalfFloatType);
for(let y=0;y<128;y++)for(let x=0;x<256;x++){
let h=(y-64)/64,w= Math.exp(-((x-48)**2+(y-76)**2)/16)*14+Math.exp(-((x-195)**2+(y-88)**2)/48)*4;
let c=h<-.03?[.036,.075,.13]:[.17,.36,.61].map((v,i)=>v+Math.exp(-h*8)*1.6+w*(1-i*.18));
horizon.image.data.set([...c,1].map(T.DataUtils.toHalfFloat),4*(y*256+x))}
horizon.mapping=T.EquirectangularReflectionMapping;horizon.needsUpdate=true;scene.environment=horizon;
let sky=mesh(scene,new T.SphereGeometry(1100,48,32),new T.ShaderMaterial({uniforms:{stage:{value:0},ash49:{value:new T.Vector3()},grain:{value:grain}},side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:noiseCode+`
uniform vec3 ash49;uniform float stage;varying vec3 v;
void main(){vec3 d=normalize(v);float a=distance(d,normalize(vec3(.17,.19,-1.)));
float h=smoothstep(-.065,.63,d.y);
vec3 col=mix(vec3(.96,.87,.74),vec3(.067,.215,.41),pow(h,.53));
vec2 uv=d.xz/max(.065,d.y+.12)*3.4;
float f=mist(uv+mist(uv*.57)*2.);
col=mix(col,mix(vec3(.94,.96,1.),vec3(.29,.4,.55),smoothstep(.41,.85,f)),smoothstep(.36,.66,f)*.84);
col=mix(col,vec3(.98,.58,.27)*(1.-.58*h),min(stage,1.)*.6);
col=mix(col,vec3(.83,.22,.06)*(1.-.9*h),max(stage-1.,0.)*.88);
col+=vec3(1.,.72,.36)*(.48*exp(-4.*a)+.52*exp(-18.*a)+1.-smoothstep(.019,.021,a));
// Layered ash shelf seen from below, with the wind moving the three depths
// independently; firelight scatters on the rough underside as the volley lands.
if(ash49.x>.0001){
 vec2 skyPlane=d.xz/(.32+max(0.,d.y));
 vec2 pos=skyPlane*2.78+cameraPosition.xz*.009;
 float tick=ash49.y*.063;
 vec2 wind=vec2(tick,tick*.23);
 float coarse=mist(pos*.69+wind*.27);
 float cover=mist(pos+vec2(coarse*2.3,coarse*.8)+wind);
 float bottom=mist(pos*1.97+3.8*cover+wind*1.4);
 float ash=.59*cover+.29*bottom+.12*coarse;
 float density=smoothstep(.29,.62,ash+.057*h);
 float detail=smoothstep(.29,.51,cover)*smoothstep(.4,.7,1.-bottom);
 vec3 gap=mix(vec3(.63,.265,.125),vec3(.112,.095,.165),smoothstep(0.,.67,d.y));
 vec3 cloud=mix(vec3(.167,.082,.073),vec3(.036,.025,.036),smoothstep(.4,.61,ash));
 float hot=exp(-pow(abs(d.x+.35*d.z+.15),1.45)*2.8);
 cloud+=vec3(1.,.229,.059)*(.043+.13*ash49.z)*hot*(.28+detail+.24*bottom);
 vec3 sky49=mix(gap,cloud,density);
 sky49+=vec3(.86,.32,.11)*(.21*exp(-3.4*a)+.7*exp(-13.*a))*(1.-.78*density);
 col=mix(col,sky49,ash49.x*smoothstep(-.145,.19,d.y)*.95);
}

gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}));
for(let i=0;i<65*5;i++)rand();
const ridgeMat=new T.ShaderMaterial({uniforms:{ridge95:{value:anatomy95.tex},grain:{value:grain},haze:{value:scene.fog.color}},vertexShader:`varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:noiseCode+`
uniform sampler2D ridge95;
varying vec3 wp;uniform vec3 haze;void main(){
vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
vec2 uv=vec2(wp.z+wp.x*.74,wp.y+wp.z*.22-wp.x*.29);
float g=mist(uv*.53),b=mist(uv*vec2(1.4,.19));
vec3 cliff95=texture2D(ridge95,uv*vec2(.035,.079)).rgb-.5;
 n=normalize(n+.33*cliff95);
 b=clamp(b+.16*cliff95.b,0.,1.);
float snow=smoothstep(.49,.65,n.y*.64+g*.59+wp.y*.003);
vec3 c=mix(vec3(.065,.12,.18)*(.42+b*1.36),vec3(.65,.79,.94)*(.42+g),snow);
c*=.53+max(0.,dot(n,normalize(vec3(.7,.47,-.42))))*1.18;
 if(wp.z< -3100.){
  float t49=smoothstep(3100.,3350.,-wp.z);
  vec3 clinker=mix(vec3(.036,.035,.042),vec3(.21,.128,.111),g);
  vec3 ash=mix(clinker,vec3(.39,.316,.29),snow*(.35+.39*b));
  c=mix(c,ash,t49*.87);
 }
float fog=length(cameraPosition-wp)*.006;
gl_FragColor=vec4(mix(c,haze,1.-exp(-fog*fog)),1.);
#include <colorspace_fragment>
}`});
let ranges=Array.from({length:5},(_,j)=>{let g=new T.IcosahedronGeometry(1,phoneMode?4:9),a=g.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i),r=1+.11*sin(x*21+j)*cos(z*12+y*14)+.054*sin(z*33+x*37);a.setXYZ(i,x*r*(1-y*.56),y*r,z*r*(1-y*.56))}return g});
function geo(a,c){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g}
let verts=[],cols=[];
function tri(a,b,c,col){verts.push(...a,...b,...c);let v=new T.Color(col);for(let j=0;j<3;j++)cols.push(v.r,v.g,v.b)}
function strip(s,e,l,r,h,col){let p=(u,v)=>[X(u)+v,Y(u)+h,-u];tri(p(s,l),p(s,r),p(e,l),col);tri(p(e,l),p(s,r),p(e,r),col)}
let pads=[];
const stream34=ASSET("stream-0"),cache34={};
function unpack34(id){
 if(cache34[id])return cache34[id];
 const [k,p,f]=stream34[id],bytes=s=>decode127(s).buffer;
 return cache34[id]=[Float32Array.from(new Int16Array(bytes(p)),x=>x/k),new Uint16Array(bytes(f))]
}
function sc34(id,obj){
 const g=obj.geometry||obj,a=g.attributes.position,[p]=unpack34(id);
 if(a.array.length!==p.length)throw Error(id+' topology');
 a.array.set(p);a.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();return obj
}
// V92. Use clip time so paused poses and playback match the same eye state.
 function blink92(t,phase){
  const x=(t+phase+8.4)%8.4
  const lid=(center,a,b)=>hill((x-center+a)/a)*(1-hill((x-center-.019)/b))
  return lid(1.09,.076,.134)+lid(4.49,.062,.125)+.76*lid(4.78,.059,.109)+lid(7.04,.072,.132)
 }
 function scan92(t){
  const x=(t+9.71)%9.71
  const look=(a,b)=>hill((x-a)/.071)*(1-hill((x-b)/.094))
  return .78*look(.88,1.64)-.44*look(2.62,3.15)-.93*look(5.12,6.33)+.62*look(7.95,8.3)+.047*sin(t*6.27)
 }
 const portrait91=(()=>{
 const library=ASSET("library-0"),cache=new Map()
 function geometry(id){
  if(!cache.has(id)){
   const d=library[id],g=new T.BufferGeometry()
   
   if(d.r){
    const unpack=(s,C)=>new C(decode127(s).buffer)
    g.setAttribute('position',new T.BufferAttribute(Float32Array.from(unpack(d.p,Int16Array),x=>x/28000),3))
    g.setAttribute('color',new T.BufferAttribute(Float32Array.from(unpack(d.c,Uint8Array),x=>x*x/65025),3))
    g.setAttribute('flow92',new T.BufferAttribute(unpack(d.r,Uint8Array),3,true))
    // Reconstruct strip triangles from the baked ring list. The touch LOD
    // retains every curl but samples alternate longitudinal rings.
    const shell=unpack(d.f,Uint16Array),step=phoneMode?2:1
    let count=shell.length
    for(const [,n,w] of d.grids)count+=6*w*Math.ceil(n/step)
    const idx=new Uint16Array(count);idx.set(shell)
    let write=shell.length
    for(const [a,n,w] of d.grids){
     for(let k=0;k<n;k+=step){
      const base=a+k*w,diff=Math.min(step,n-k)*w
      for(let j=0;j<w;j++){
       const c=base+j,b=base+(j+1)%w
       idx[write++]=c;idx[write++]=b;idx[write++]=b+diff
       idx[write++]=c;idx[write++]=b+diff;idx[write++]=c+diff
      }
     }
    }
    g.setIndex(new T.BufferAttribute(idx,1))

    // Keep a tangent down the middle of each bent lock. The Fourier
    // coordinates wrap without a visible seam at the back of a ring.
    if(id==='Gold'){
     const p=g.attributes.position,dir=new Int8Array(p.count*3)
     const v=new T.Vector3(),centroid=new T.Vector3()
     for(const [start,n,w] of d.grids){
      const mids=[]
      for(let i=0;i<=n;i++){
       const c=new T.Vector3()
       for(let j=0;j<w;j++)c.add(v.fromBufferAttribute(p,start+i*w+j))
       mids.push(c.multiplyScalar(1/w))
      }
      for(let i=0;i<=n;i++){
       centroid.subVectors(mids[Math.min(i+1,n)],mids[Math.max(0,i-1)]).normalize().multiplyScalar(127)
       for(let j=0;j<w;j++)centroid.toArray(dir,(start+i*w+j)*3)
      }
     }
     g.setAttribute('axis93',new T.BufferAttribute(dir,3,true))
    }
   }else{
    g.setAttribute('position',new T.Float32BufferAttribute(d.p,3));g.setAttribute('color',new T.Float32BufferAttribute(d.c,3))
    g.setIndex(d.f)
   }
   g.computeVertexNormals();cache.set(id,g)
  }
  return cache.get(id)
 }
 function coat(color,roughness){
  return new T.MeshStandardMaterial({color,roughness,vertexColors:true,side:T.DoubleSide})
 }
 function eye(){
  const m=coat(0xffffff,.23)
  m.onBeforeCompile=sh=>{
   sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 r91=reflect(-normalize(vViewPosition),normal);
    float pin91=pow(max(dot(r91,normalize(vec3(-.47,.59,.7))),0.),56.);
    
 float rim97=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 float sky97=smoothstep(.03,.19,r91.y)*(1.-smoothstep(.54,.74,r91.y));
 float spark97=pow(clamp(dot(r91,normalize(vec3(.63,.18,.74))),0.,1.),137.);
 outgoingLight+=vec3(1.1,1.04,.94)*pin91+vec3(.33,.47,.6)*spark97+vec3(.052,.091,.131)*sky97*(.51+rim97);
 
    #include <opaque_fragment>`)
  }
  return m
 }
 function face(o,key){
  const id={k11:'k',mh1:'mh',ah1:'ah'}[key]
  const shade=decode127(library.shadow[id])
  if(shade.length!==2*o.geometry.attributes.position.count)throw Error('Shadow topology '+key)
  o.geometry.setAttribute('sky91',new T.BufferAttribute(shade,2,true))
  const m=o.material,prior=m.onBeforeCompile,token=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>token+'sky91'+id
  m.onBeforeCompile=function(sh,r){
   prior.call(this,sh,r)
   sh.vertexShader='attribute vec2 sky91;varying float occl91;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    float az91=dot(normalize(modelMatrix[0].xyz),normalize(vec3(-.52,.81,.32)));
    occl91=mix(sky91.x,sky91.y,smoothstep(-.76,.76,az91));`)
   sh.fragmentShader='varying float occl91;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    outgoingLight*=1.-vec3(.42,.38,.32)*occl91;
    #include <opaque_fragment>`)
  }
  if(id==='mh')for(const h of o.parent.children){if(h.isMesh&&[0xffc43d,0xe9a333,0xffdf72].includes(h.material.color?.getHex()))h.visible=false}
  const hair=mesh(o.parent,geometry(id==='mh'?'Gold':'Locks'+id),coat(0xffffff,.51))
  hair.name='Hair Detail '+id;hair.scale.setScalar(id==='ah'?16:1);if(id==='ah')optics97.locks(hair,.009)
  if(id==='mh'||id==='k')strand92(hair,id)
 }
  // 92. A weighted bend from root to tip, plus local pitch/yaw follow-through.
 const hairWind92=new WeakMap()
 function strand92(o,id){
  const head=o.parent,m=o.material
  if(id==='k'){
   const base=head.getObjectByName('B45_Hair_paint')
   if(base)base.visible=false
  }
  const wind={value:new T.Vector4(0,0,0,0)},state={wind,pitch:0,yaw:0,elapsed:-1}
  hairWind92.set(head,state)
  const size=id==='k'?.08:1
  m.roughness=id==='k'?.84:.61
  m.customProgramCacheKey=()=>id+'fiber92v1'
  m.onBeforeCompile=function(sh){
   sh.uniforms.wind92=wind
   sh.vertexShader='attribute vec3 flow92;varying vec3 strandUV92;uniform vec4 wind92;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     strandUV92=flow92;
     float t92=flow92.y;
     float stiffness97=sin(flow92.z*63.4);float lag92=wind92.x*(4.5+.91*stiffness97)-2.63*t92+.46*sin(flow92.z*6.283)+position.x*1.3;
     vec3 waft92=vec3(.013*sin(lag92)+wind92.z,.009*cos(lag92*1.24)+.038*wind92.y+wind92.w,-.02-.015*sin(lag92*.84)-.092*wind92.y);
     waft92+=vec3(.017*sin(lag92*1.57),.011*cos(lag92*1.68),.013*sin(lag92*.83))*t92*(.7+.7*wind92.y);
     waft92*=1.+.21*stiffness97;
     transformed+=waft92*t92*t92*${size.toFixed(3)};
   `)
   sh.fragmentShader='varying vec3 strandUV92;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    float line92=36.*strandUV92.x+strandUV92.z*12.+.38*sin(strandUV92.y*7.);
    float vis92=1.-smoothstep(.63,2.94,fwidth(line92));
    float stria92=vis92*(sin(line92)+.43*sin(.68*line92));
    float crown92=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
    diffuseColor.rgb*=1.+.16*stria92;
    roughnessFactor=clamp(roughnessFactor+.065*stria92-.12*crown92,.36,.79);
   `)

   if(id==='mh'){
    sh.vertexShader='attribute vec3 axis93; varying vec3 lockAxis93;\n'+sh.vertexShader.replace('strandUV92=flow92;', 'strandUV92=flow92;lockAxis93=normalMatrix*axis93;')
    sh.fragmentShader=sh.fragmentShader.replace('1.+.16*stria92','1.+.055*stria92')
    sh.fragmentShader='varying vec3 lockAxis93;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      float shaft93=strandUV92.y;
      float seed93=6.28318*strandUV92.z;
      float strand93=strandUV92.x+.016*sin(shaft93*5.+seed93);
      float footprint93=fwidth(strand93);
      float fibril93=sin(47.*strand93+seed93)*(1.-smoothstep(.023,.085,footprint93))
                 +.67*cos(92.*strand93+2.*seed93)*(1.-smoothstep(.011,.037,footprint93))
                 +.45*sin(167.*strand93-3.*seed93)*(1.-smoothstep(.005,.021,footprint93));
      float tips93=smoothstep(.11,.64,shaft93);
      float shade93=.92+.071*sin(seed93*7.);
      diffuseColor.rgb*=mix(vec3(.62,.60,.69),vec3(1.04,1.025,1.21),tips93)*shade93*(1.+.165*fibril93);
      vec3 tangent93=lockAxis93*inversesqrt(max(dot(lockAxis93,lockAxis93),.0001));
      vec3 cross93=cross(normal,tangent93);
      normal=normalize(normal+.063*fibril93*cross93);
      roughnessFactor=.72+.041*fibril93;
    `).replace('#include <opaque_fragment>',`
      vec3 bright93=vec3(0.);
      #if NUM_DIR_LIGHTS > 0
       for(int i93=0; i93<NUM_DIR_LIGHTS; i93++){
        vec3 light93=directionalLights[i93].direction;
        vec3 sum93=light93+normalize(vViewPosition);
        vec3 half93=sum93*inversesqrt(max(dot(sum93,sum93),.0001));
        float alignment93=dot(tangent93,half93)+.061+.033*fibril93;
        float gloss93=exp(-148.*alignment93*alignment93);
        float edge93=clamp(dot(normal,light93)*.7+.28,0.,1.);
        bright93+=directionalLights[i93].color*gloss93*edge93;
       }
      #endif
      outgoingLight+=min(bright93,vec3(2.2))*vec3(.161,.144,.088)*tips93*(1.+.25*fibril93);
      #include <opaque_fragment>`)
   }
  }
 }
 function wind92(head,t,gust){
  const st=hairWind92.get(head)
  if(!st||!Number.isFinite(t))return
  const dt=t-st.elapsed,v=st.wind.value,r=head.rotation
  if(st.elapsed<0||dt<0||dt>.2){v.set(t,gust,0,0)}
  else if(dt>0){
   const a=Math.exp(-dt*13)
   v.set(t,v.y+(gust-v.y)*(1-a),clamp(v.z*a-.23*(r.y-st.yaw),-.074,.074),clamp(v.w*a-.18*(r.x-st.pitch),-.055,.055))
  }
  st.pitch=r.x;st.yaw=r.y;st.elapsed=t
 }

 return {geometry,coat,eye,face,wind92}
})()

// Relative vertex offsets and matching fingertip tracks were sampled in Hands93.blend.
const gesture93=(()=>{
 const poses=ASSET("poses-0"),models={}
 function prepare(i){
  if(models[i])return models[i]
  const name='Finger'+i,g=portrait91.geometry(name).clone(),p=g.attributes.position
  g.morphTargetsRelative=true;g.morphAttributes.normal=[];g.morphAttributes.position=[]
  for(const [data] of poses[name]){
   const u=new Int16Array(decode127(data).buffer)
   if(u.length!==p.array.length)throw Error('Fingertip topology mismatch')
   const delta=Float32Array.from(u,v=>v/62000)
   const temp=new T.BufferGeometry()
   temp.setAttribute('position',new T.BufferAttribute(Float32Array.from(p.array,(v,j)=>v+delta[j]),3));temp.setIndex(g.index)
   temp.computeVertexNormals()
   const normals=temp.attributes.normal
   for(let j=0;j<normals.array.length;j++)normals.array[j]-=g.attributes.normal.array[j]
   g.morphAttributes.normal.push(normals);g.morphAttributes.position.push(new T.BufferAttribute(delta,3))
  }
  models[i]=g;return g
 }
 const factors=[.44,.46,.72,.82,.85]
 function drive(hand,load,splay,beat,lock){
  for(let i=0;i<5;i++){
   const bone=hand.children[1+i],shape=bone.children[0],v=shape.morphTargetInfluences
   if(!v)continue
   const base=bone.userData.reference93??=bone.userData.tip.clone()
   const z=clamp(.073+factors[i]*load+.014*Math.sin(beat*4.2+i*.69)-.101*splay)
   const w=Math.min(3.99999,z*4*(i===1?1-lock:1))
   const lo=Math.floor(w),f=w-lo
   v.fill(0)
   if(lo)v[lo-1]=1-f
   v[lo]=f
   const tip=bone.userData.tip.copy(base),track=poses['Finger'+i]
   for(let j=0;j<4;j++)if(v[j]){
    const d=track[j][1];tip.x+=v[j]*d[0];tip.y+=v[j]*d[1];tip.z+=v[j]*d[2]
   }
  }
 }
 return {prepare,drive}
})()
function surface90(obj,unit){
 const mat=obj.material
 if(!mat.isMeshStandardMaterial||mat.userData.skin90)return
 mat.userData.skin90=true
 const old=mat.onBeforeCompile,key=mat.customProgramCacheKey()
 mat.customProgramCacheKey=()=>key+'skin90_'+unit
 mat.onBeforeCompile=function(sh,render){
  old.call(this,sh,render)
  sh.vertexShader='varying vec3 rest90;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrest90=position/'+unit.toFixed(1)+';')
  sh.fragmentShader=`varying vec3 rest90;
  float dots90(vec2 p){
   vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));h+=dot(h,h.yzx+19.19);
   return fract((h.x+h.y)*h.z);
  }
  float tissue90(vec2 p){
   vec2 i=floor(p),a=smoothstep(vec2(0.),vec2(1.),fract(p));
   return mix(mix(dots90(i),dots90(i+vec2(1,0)),a.x),mix(dots90(i+vec2(0,1)),dots90(i+1.),a.x),a.y)-.5;
  }
  `+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  vec2 st90=rest90.xy+rest90.z*vec2(.48,.29);
  float mask90=smoothstep(.024,.16,diffuseColor.r-diffuseColor.b);
  float detail90=1.-smoothstep(.002,.012,length(fwidth(st90)));
  float pore90=tissue90(st90*168.)*detail90;
  float warm90=tissue90(st90*13.)+.52*tissue90(st90*44.);
  vec3 dx90=dFdx(vViewPosition),dy90=dFdy(vViewPosition);
  vec3 grad90=dx90*(dFdx(pore90)/max(length(dx90),.00001))+dy90*(dFdy(pore90)/max(length(dy90),.00001));
  normal=normalize(normal+.19*mask90*grad90);
  diffuseColor.rgb*=1.+mask90*(warm90*vec3(.068,.137,.158)+.093*pore90);
  roughnessFactor=mix(roughnessFactor,clamp(.56+.13*warm90+.16*pore90,.4,.76),mask90*.73);
  `).replace('#include <opaque_fragment>',`
  
  float rim90=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
  float rim95=pow(rim90,3.)*mask90;
 outgoingLight+=vec3(.091,.026,.012)*rim95*(.39+.61*max(normal.y,0.));
 outgoingLight*=1.-mask90*.082*smoothstep(.02,.84,-normal.y);
 float wrap94=pow(max(0.,dot(normal,normalize(vec3(-.76,.56,.35)))),2.);
  outgoingLight+=mask90*diffuseColor.rgb*vec3(.049,.036,.019)*wrap94;
 
  outgoingLight+=mask90*rim90*rim90*diffuseColor.rgb*vec3(.21,.076,.044);
  #include <opaque_fragment>`)
 }
}
const acting70=(()=>{
 const data=ASSET("acting-0")
 const decode=(s,C)=>new C(decode127(s).buffer)
 const vector=([f,s])=>Float32Array.from(decode(s,Int16Array),x=>x*f)
 const keys=Object.fromEntries(Object.entries(data.keys).map(([name,arr])=>[name,arr.map(vector)]))
 function crowd(i){
  const [v,f]=data.crowd[i],g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(vector(v),3));g.setIndex(new T.BufferAttribute(decode(f,Uint16Array),1))
  g.computeVertexNormals();return g
 }
 // Keep the source morph indices and baked viseme channels unchanged.
 function driver(o,name){
  if(!o)throw Error('Absent actor '+name)
if(['k11','mh1','ah1'].includes(name)){surface90(o,name==='ah1'?16:1);portrait91.face(o,name)}
  const geo=name==="ah1"?o.geometry:(o.geometry=o.geometry.clone()),p=geo.attributes.position,arr=keys[name]
  if(arr[0].length!==p.array.length)throw Error('Rig mismatch '+name)
  const attrs=geo.morphAttributes.position??=[],base=attrs.length,orig=o.morphTargetInfluences?.slice()||[]
  if(name==="ah1")geo.morphTargetsRelative=true
  for(let d of arr){
   let q=p.clone()
   for(let i=0;i<d.length;i++)q.array[i]=d[i]+(geo.morphTargetsRelative?0:p.array[i])
   attrs.push(q)
   if(geo.morphAttributes.normal){
    const n=geo.attributes.normal.clone()
    if(geo.morphTargetsRelative)n.array.fill(0)
    geo.morphAttributes.normal.push(n)
   }
  }
  if(!base&&!geo.morphTargetsRelative){
    geo.morphAttributes.normal=attrs.map(x=>{const f=new T.BufferGeometry();f.setIndex(geo.index);f.setAttribute("position",x);f.computeVertexNormals();return f.attributes.normal})
  }
  o.updateMorphTargets()
  o.userData.original70=base
  orig.forEach((v,i)=>o.morphTargetInfluences[i]=v)
  return (a,b,c)=>{let v=o.morphTargetInfluences;v[base]=a;v[base+1]=b;v[base+2]=c}
 }
 function pick(root,n){let m;root.traverse(o=>{if(o.geometry?.attributes.position?.count===n&&!m)m=o});return m}
 function clip(x){
  let f=clamp(x+52,0,119.99),i=Math.floor(f)
  return data.action[i].map((v,j)=>v+(data.action[i+1][j]-v)*(f-i))
 }
 function gust(w,curve,t,gain,side=1){
  const a=.07*sin(t*3.15)+.052*cos(t*4.7)
  w(gain*(.18+.79*curve[3]+a),gain*(.58*curve[4]+.16*sin(t*2.9)),gain*(.58*curve[5]+.43*sin(t*6.71+side)+.25*cos(t*4.2)))
 }
 function light(r){
  const skin=['skin','paint'].map((name,i)=>driver(r.getObjectByName('B45_Head_'+name),'k'+(11+i)))
  const scalp92=r.getObjectByName('B45_Head_skin').parent
  const panels=[21,22,45,46].map((id,i)=>driver(r.getObjectByName('B45_Cape'+(i<2?-1:1)+(i%2?'_gold':'_paint')),'k'+id))
  return (z,t)=>{
   const beat=[1957,2244,2342,2511,2622,2745,2892,3051,3202,3327].reduce((a,b)=>Math.abs(z-a)<Math.abs(z-b)?a:b)
   const curve=clip((z-beat)*1.74),guard=pass35(z,2850,2885,2896,2920),wry=pass35(z,3154,3189,3271,3317)
   for(let w of skin)w(.57*curve[0]+.25*guard,.37*curve[1]+.51*wry,.39*curve[2]+.19*guard)
   portrait91.wind92(scalp92,t,curve[3])
   panels.forEach((w,i)=>gust(w,curve,t,.84+.1*guard,i<2?-1:1))
  }
 }
 function blue(r){
  const face=driver(r.head.getObjectByName('marco-face'),'mh1'),shirt=driver(pick(r.body,1336),'m72'),sash=driver(pick(r.body,132),'m77')
  return (s,t)=>{
   const duel=s>3900,curve=clip((s-(duel?3998:2892))*(duel?1.42:1.72))
   
   const reassure94=pass35(s,2662,2675,2682,2696)
   const brace94=pass35(s,2680,2695,2702,2716)
   const grin=duel?0:pass35(s,2856,2883,2897,2916),press=duel?pass35(s,3982,3994,4015,4029):.72*brace94
   if(reassure94+brace94>.001){
    r.head.rotation.y+=-.105*reassure94+.195*brace94
    r.head.rotation.x+=.034*reassure94-.131*brace94
    r.head.rotation.z-=.061*reassure94
    const p=r.mouth.geometry.attributes.position
    for(let j=0;j<p.count;j++){
     const x=p.getX(j)
     p.setY(j,p.getY(j)+(.026*x*x+.009*x)*reassure94/r.mouth.scale.y)
    }
    p.needsUpdate=true
    for(const eye of r.eyes){
     eye.scale.y*=1-.19*reassure94
     eye.children[1].position.x+=.008*reassure94-.009*brace94
     eye.children[1].position.y=.004*brace94
    }
   }else for(const eye of r.eyes)eye.children[1].position.y=0
   face(.68*curve[0]+.62*press,.71*grin+.21*curve[1]+.59*reassure94,.36*curve[2]+.31*press)
   r.mouth.scale.x+=.033*grin;r.teeth.scale.x+=.033*grin
   if(grin>.12){r.teeth.visible=true;r.teeth.scale.y+=.02*grin;r.mouth.scale.y+=.018*grin}
   for(let eye of r.eyes){eye.scale.y*=1-.34*grin-.23*press;eye.children[1].position.x+=.017*(grin-press);eye.userData.sync92()}
   portrait91.wind92(r.head,t,curve[3])
   gust(shirt,curve,t,1.18);gust(sash,curve,t+.11,1.47)
  }
 }
 function red(r){
  const face=driver(pick(r.head,9801),'ah1')
  return (s,t)=>{
   const beat=[3210,3272,3301,3557,3581,3605,3911,3996,4056].reduce((a,b)=>Math.abs(s-a)<Math.abs(s-b)?a:b)
   const curve=clip((s-beat)*(s>3940?2:1.38)),rage=pass35(s,3197,3241,3304,3343)+pass35(s,4019,4041,4057,4078)
   face(.63*curve[0]+.28*rage,.49*curve[1]+.25*rage,.55*curve[2]+.22*rage)
   const w=keys.ac1
   return (a)=>{
    const x=.59*curve[3],y=.32*curve[4]+.09*sin(t*3.11),z=.5*curve[5]+.29*sin(t*6.71)
    for(let i=0;i<a.length;i++)a[i]+=x*w[0][i]+y*w[1][i]+z*w[2][i]
   }
  }
 }
 return {light,blue,red,crowd}
})()

function new34(id){
 const [p,f]=unpack34(id),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setIndex(new T.BufferAttribute(f,1));g.computeVertexNormals();return g
}

function rideHeight(s){
 if(s<=1014||s>=1050)return Y(s);
 let u=(s-1014)/36;
 return Y(1014)+(Y(1050)-Y(1014))*u*u+6*u*(1-u)}
const verge=group(scene);for(let s=-60;s<4400;s+=2){
if(s>=1014&&s<1050)continue;
strip(s,s+2,-13,13,0,s<1800?(s%8?0x355875:0x385d7a):s<3000?(s%8?0x473352:0x604468):(s%8?0x421f27:0x573034));
for(let k of [-1,1]){
for(let x of [3.2,9.6])strip(s,s+2,k*x,k*x+.05,.017,0x799aac);
strip(s,s+2,12*k,13*k,.03,s%16<8?(s<1800?0x6899b0:s<3000?0xffcf38:0xff4422):0xffecd4);strip(s,s+2,11.7*k,11.88*k,.04,0x85deff);
if(s%24===0){let p=group(verge);p.position.set(X(s)+13*k,Y(s),-s);box(p,0x13283e,0,.75,0,.45,1.5,.65);box(p,0x66ffff,0,1.55,0,.54,.27,.75,false)}
}
if(s%8===0)strip(s,s+4,-.06,.06,.035,0xd5e4e6);
if(s>=4198&&s<=4200)for(let x=-12;x<12;x+=2)strip(s,s+2,x,x+2,.06,(x+s)%4?0xffffff:0x101823);
}
combineRigid(verge,true);verge.remove(...verge.children.filter(o=>o.isGroup));
for(let s=150,i=0;s<4150;s+=184,i++){let x=[-5,6,0,-7,5,-3,7,0][i%8];pads.push({s,x});strip(s,s+10,x-2.5,x+2.5,.08,0x017c91);for(let j=0;j<3;j++){let u=s+j*3;for(let k of [-1,1])tri([X(u)+x+2.4*k,Y(u)+.13,-u],[X(u+2.7)+x,Y(u+2.7)+.13,-u-2.7],[X(u+1)+x,Y(u+1)+.13,-u-1],0xcaffff)}}
const mirror=new T.WebGLRenderTarget(640,360),refcam=cam.clone(),res=new T.Vector2();
const front={value:-200};const surfaceUniforms={value:null};const asphalt=mesh(scene,geo(verts,cols),new T.ShaderMaterial({side:T.DoubleSide,uniforms:{stone95:{value:anatomy95.tex},grain:{value:grain},burstAt:{value:new T.Vector3(0,0,-50)},refl:{value:mirror.texture},melt:{value:new T.Vector4(0,0,0,0)},surge:front,fractures:surfaceUniforms,res:{value:res},haze:{value:scene.fog.color}},vertexShader:`
attribute vec3 color;varying vec3 wp,tint;
void main(){wp=position;tint=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:noiseCode+`
uniform sampler2D stone95;
varying vec3 wp,tint;uniform vec3 burstAt;uniform vec4 melt;uniform float surge;uniform sampler2D refl,fractures;uniform vec2 res;uniform vec3 haze;
void main(){
float dist=length(cameraPosition-wp);
vec2 p=wp.xz;
float scratches=nz(p*vec2(124.,12.)),rough=mist(p*vec2(3.,.67));
vec2 uv=gl_FragCoord.xy/res;
uv.y=1.-uv.y+(rough-.5)*.051+(scratches-.5)*.032;
vec3 ref=texture2D(refl,uv).rgb;
float frost=mist(p*.45);
vec3 c=tint;
if(max(max(c.r,c.g),c.b)<.55 && c.g<.39){
c=c*.23+vec3(.04,.068,.09)*smoothstep(.36,.79,frost);
vec2 spread=vec2(.0013+.006*rough,.002+.009*frost);
vec3 gloss=.36*ref+.16*(texture2D(refl,uv+spread).rgb+texture2D(refl,uv-spread).rgb+texture2D(refl,uv+vec2(-spread.x,spread.y)).rgb+texture2D(refl,uv+vec2(spread.x,-spread.y)).rgb);
float facing=clamp(abs(cameraPosition.y-wp.y)/max(.1,dist),0.,1.);
float fresnel=pow(1.-facing,3.);
float iceMask=1.-smoothstep(1780.,1860.,-wp.z);
c+=vec3(.024,.077,.113)*iceMask*(.28+frost);
c=mix(c,mix(ref,gloss,iceMask),mix(.27+.26*smoothstep(7.,64.,dist),.12+.31*fresnel+.09*(1.-rough),iceMask));
c*=.53+scratches*.58+rough*.34;
if(wp.z>-1800.){float br=texture2D(fractures,p*.022).r; c+=vec3(.46,.73,.85)*br*(.09+.38*smoothstep(.4,.78,frost));c+=vec3(.029,.058,.082)*pow(frost,2.);}
}else{c=mix(c,ref,.19);}
if(burstAt.z>-.9&&burstAt.z<2.2&&abs(wp.z-burstAt.y)<80.){
 vec2 q=wp.xz-burstAt.xy;
 float t=burstAt.z,r=length(q)+2.3*(rough-.5)+.87*(frost-.5);
 float beam=smoothstep(-.88,-.02,t)*(1.-smoothstep(.03,.84,t));
 float heat=smoothstep(-.06,.28,t)*(1.-smoothstep(1.,2.2,t));
 vec3 aurora=mix(vec3(.98,.004,.018),vec3(1.,.86,.01),smoothstep(-2.,2.,q.x+rough*2.-1.));
 float front=abs(r-29.*max(0.,t-.08));
 float cracks=texture2D(fractures,p*.028).r;
 c+=aurora*beam*(.47+frost)*exp(-.064*abs(q.x)-.23*abs(q.y));
 c+=heat*aurora*((.98+1.6*cracks)*exp(-.56*front)+(.12+1.46*cracks)*exp(-.053*r));
 c+=vec3(1.,.77,.44)*heat*exp(-2.34*front);
 }
if(wp.z< -730.&&wp.z> -1200.){
float r=length(vec2(wp.x-12.,wp.z+1087.))+18.*(frost-.5)+5.*(rough-.5);
float ring=surge-r;
float veins=texture2D(fractures,p*.038).r;
vec3 glaze=mix(vec3(.016,.16,.29),vec3(.59,.91,.98),frost*.55+rough*.32+veins);
c=mix(c,glaze,.53*smoothstep(-3.,4.,ring));c+=vec3(.72,.98,1.)*(1.-smoothstep(.1,9.,abs(ring)));}
if(wp.z< -1170.&&wp.z> -1800.){
float m=smoothstep(1170.,1360.,-wp.z)*(1.-smoothstep(1710.,1800.,-wp.z));
c+=m*mix(vec3(.06,.27,.39),vec3(.76,.077,.009),smoothstep(-4.,4.,wp.x+frost*3.))*(.18+.86*pow(frost,3.)+.38*texture2D(fractures,p*.034).r);}
if(melt.w>0. && wp.z< -1740. && wp.z> -1818.){
 float along=-wp.z-melt.y;
 float dx=wp.x-melt.x-.14*along;
 float ragged=(frost-.5)*4.+(rough-.5)*1.6;
 float edge=min(along-.069*dx*dx,9.3-abs(dx))+ragged;
 edge=min(edge,wp.z+1811.+ragged);float wet=smoothstep(-4.,.4,edge)*melt.w;
 float crack=texture2D(fractures,p*.049).r;
 float boiling=mist(vec2(dx*.54,along*.37+melt.z*1.8)+2.2*rough);
 float heat=clamp(.45*rough+.89*boiling+.39*crack-.008*max(0.,along)+.092-.28*smoothstep(2.57,3.6,melt.z),0.,1.);
 float glow=smoothstep(.43,.88,heat);
 vec3 crust=vec3(.025,.014,.017)+.12*ref;
 vec3 lava=crust+vec3(1.9,.105,.004)*glow+vec3(1.,.69,.07)*pow(glow,5.);
 vec3 brine=ref*.72+vec3(.025,.072,.086)+vec3(.45,.18,.046)*boiling;
 c=mix(c,brine,wet);
 c=mix(c,lava,melt.w*smoothstep(-.6,.76,edge));
 c+=melt.w*(vec3(1.3,.29,.029)*exp(-1.4*abs(edge)) + vec3(1.6,.39,.044)*crack*exp(-.26*abs(edge)));
}
vec3 r95=texture2D(stone95,p*vec2(.081,.041)).rgb-.5;
 vec3 gaze95=normalize(cameraPosition-wp);
 float wet95=pow(1.-abs(gaze95.y),3.)*(1.-smoothstep(48.,123.,dist));
 vec3 n95=normalize(vec3(.24*r95.r,1.,.24*r95.g));
 float shine95=pow(max(0.,dot(reflect(-gaze95,n95),normalize(vec3(.17,.29,-1.)))),80.);
 c*=1.+(.064*r95.b+.075*r95.r)*wet95;
 c+=wet95*(.24*shine95*vec3(1.,.86,.67)+vec3(.004,.015,.026))*(1.-melt.w);
float fog=dist*.005;
gl_FragColor=vec4(mix(c,haze,1.-exp(-fog*fog)),1.);
#include <colorspace_fragment>
}`}));
function reflectRoad(s){
renderer.getDrawingBufferSize(res);
mirror.setSize(Math.floor(res.x*.32),Math.floor(res.y*.32));
let n=new T.Vector3(0,1,Y(s+1)-Y(s)).normalize(),delta=cam.position.clone().sub(road(s,0,0)),d=cam.getWorldDirection(new T.Vector3()).reflect(n);
refcam.position.copy(cam.position).addScaledVector(n,-2*delta.dot(n));
refcam.up.set(0,1,0).applyQuaternion(cam.quaternion).reflect(n).negate();refcam.lookAt(d.add(refcam.position));refcam.projectionMatrix.copy(cam.projectionMatrix);
shelf100.visible=asphalt.visible=water.visible=false;renderer.setRenderTarget(mirror);
 const skipped=[];
 for(const o of scene.children)if(o.visible&&o.userData.reflectionSkip35){skipped.push(o);o.visible=false}
 try{renderer.render(scene,refcam)}finally{for(const o of skipped)o.visible=true;renderer.setRenderTarget(null);water.visible=true;shelf100.visible=flying34;asphalt.visible=!flying34}}

const gates100=group(scene),shelf100=group(scene);
for(const [start,end] of [[-84,315],[348,525],[550,753],[800,937],[1080,1805],[1925,2160],[2290,2430],[2540,2650],[2800,2940],[3170,3430],[3490,3850],[3890,4270]]){
 const v=[],c=[],idx=[];
 for(let z=start;z<=end;z+=3){
 let n=v.length/3;
 for(let j=-6;j<=6;j++){
 const a=j/6,side=Math.sign(a),d=z+1.3*sin(j*46+z*2)+a*8*cos(start)+14*sin(j*.94+start)*Math.exp(-Math.min(z-start,end-z)/14);
 const x=X(d)+a*(49+14*sin(d*.05+side)+7*cos(d*.21+side*3)+5*sin(d*12))+12*cos(d*.04);
 const edge=hill((Math.abs(x-X(d))-12)/21);
 const y=Y(d)-.025+edge*(sin(d*.2+j)*.92+.34*cos(d+j*5))-(Math.abs(j)==6||z===start||z+3>end?10:0);
 v.push(x,y,-d);let k=.9+.08*cos(j*54+d*7);c.push(.2*k,.35*k,.48*k);
 if(z>start&&j>-6){let i=n+j+6;idx.push(i-14,i-13,i,i-14,i,i-1)}
 }}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(idx);mesh(shelf100,g,asphalt.material)
}
shelf100.visible=false;
for(let s of [50,1800,3000,4200]){let p=group(gates100);p.position.set(X(s),Y(s),-s);for(let k of [-1,1]){box(p,0x152940,k*13,5,0,1,10,1);box(p,0x84fffa,k*12.9,6,.6,.25,7,.2,false)}box(p,0x142941,0,10,0,27,1.4,1);for(let i=-12;i<=12;i++)box(p,s===4200&&i%2?0x182036:0x65fff1,i,10,.54,.76,.65,.1,false)}
for(let skip=0;skip<71*531;skip++)rand();
const scenery=[];
for(let k of [-1,1])for(let i=0;i<125;i++){
let s=i*36,z=-s,x=k*(160+rand()*130);const ridge=mesh(scene,ranges[i%5],ridgeMat,x,-15,z);ridge.scale.set(102,46+rand()*139,114);scenery.push([ridge,530]);if(k<0&&s>=2800&&s<3330)ridge.position.x-=125; if(s>=3430&&s<=3810&&k<0){ridge.position.x-=99;ridge.scale.y*=.46}
if(i%3===0&&Math.abs((s%1200)-351)>60&&Math.abs((s%1200)-686)>60&&Math.abs((s%1200)-1026)>60){let p=group(scene);scenery.push([p,455]);p.position.set(X(s)+k*(64+rand()*35),-7,z);p.rotation.y=k*.4;
solid(p,rock,0x22314a,0,0,0,11,10,38);box(p,0xc8ced4,0,6,0,14,3,45);box(p,0x445678,0,10,3,8,8,11);box(p,0xe7e3ce,0,15,3,10,3,12);box(p,0x17263d,0,24,3,.6,22,.6);box(p,0xeb5234,4,33,3,8,4,.25);for(let j of [-1,1])box(p,0x283b52,-5*k,10,16*j,13,1.3,1.3).rotation.z=-k*.28}
}
const sheet=document.createElement('canvas');sheet.width=sheet.height=1024;
let ct=sheet.getContext('2d'),seedIce=7327;
const dice=()=> (seedIce=seedIce*16807%2147483647)/2147483647;
function crack(x,y,a,len,width){
ct.lineWidth=width;ct.strokeStyle='rgba(255,255,255,'+(.35+dice()*.6)+')';ct.beginPath();ct.moveTo(x,y);
let forks=[];
for(let i=0;i<len;i++){
a+=(dice()-.5)*.76;let step=4+12*dice();x+=step*cos(a);y+=step*sin(a);ct.lineTo(x,y);
if(width>.49&&dice()<.18)forks.push([x,y,a+(dice()>.5?1:-1)*(.42+dice()),(len-i)*.52,width*.52])}
ct.stroke();for(let p of forks)crack(...p)}
ct.fillStyle='black';ct.fillRect(0,0,1024,1024);
for(let j=0;j<118;j++)crack(dice()*1024,dice()*1024,dice()*6.28,4+dice()*29,.45+dice()**4*2.6);
for(let i=0;i<33000;i++){ct.fillStyle='rgba(245,255,255,'+dice()*.55+')';ct.fillRect(1024*dice(),1024*dice(),1,1)}
const veins=new T.CanvasTexture(sheet);veins.wrapS=veins.wrapT=T.RepeatWrapping;veins.anisotropy=4;surfaceUniforms.value=veins;
const iceTime={value:0},iceDist={value:0};
// Shared world-space lighting for the open ocean, breaker, and glacial ice.
const tideAt={value:0},brine={value:new T.Color(0x127fa0)};
const marineLight=`
vec3 sunDir=normalize(vec3(.17,.19,-1.));
vec3 daylight(vec3 ray){
 float h=smoothstep(-.03,.64,ray.y);
 float glare=max(0.,dot(ray,sunDir));
 return mix(vec3(.51,.66,.71),vec3(.065,.17,.33),h)+vec3(1.,.84,.65)*(pow(glare,22.)*.39+pow(glare,380.)*2.2);
}
float turbulence(vec2 p){return nz(p)*.55+nz(p*2.23)*.28+nz(p*5.13)*.17;}
`;
const marineParams=()=>({haze:{value:scene.fog.color},grain:{value:grain},veins:{value:veins},clock:iceTime,travel:tideAt,baseTint:brine});
let sea=new T.PlaneGeometry(840,600,phoneMode?128:240,phoneMode?100:180);sea.rotateX(-PI/2);
const oceanMat=new T.ShaderMaterial({uniforms:{...marineParams(),sea95:{value:anatomy95.tex}},vertexShader:`
uniform float clock;
varying vec3 w,N;
varying float crest;uniform float bay;
void swell(vec2 dir,float k,float a,float rate,inout vec3 d,inout vec2 slope){
 float phase=dot(w.xz,dir)*k+clock*rate;
 d+=a*vec3(dir.x*.64*cos(phase),sin(phase),dir.y*.64*cos(phase));
 slope+=dir*k*a*cos(phase);
}
void main(){
 w=(modelMatrix*vec4(position,1.)).xyz;
 vec3 d=vec3(0.);vec2 slope=vec2(0.);
 swell(vec2(.6,.8),.13,1.19,1.13,d,slope);
 swell(vec2(-.28,.96),.21,.69,1.43,d,slope);
 swell(vec2(.96,.28),.32,.41,1.77,d,slope);
 swell(vec2(-.8,.6),.49,.23,2.2,d,slope);
 float shelter=1.-.81*bay*(1.-smoothstep(12.,39.,length(w.xz-cameraPosition.xz)));
 d*=shelter;slope*=shelter;w+=d;crest=d.y;N=vec3(-slope.x,1.,-slope.y);
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,fragmentShader:noiseCode+marineLight+`
uniform sampler2D sea95;
uniform vec4 berths[9];uniform float bay;uniform float clock;uniform vec3 haze,baseTint;varying vec3 w,N;varying float crest;
void main(){
 vec3 V=normalize(cameraPosition-w);
 vec2 p=w.xz*.48+vec2(.41,.87)*clock;
 float broad=turbulence(p*.39);
 vec2 rip=vec2(turbulence(p+2.*broad),turbulence(p.yx*vec2(1.57,3.)-clock*1.3))-.5;
 
 vec2 cap90=p*vec2(6.2,13.4)+rip*3.2+vec2(-clock*2.6,clock);
 float near90=1.-smoothstep(20.,135.,length(cameraPosition-w));
 vec2 wave90=vec2(nz(cap90),nz(cap90.yx+17.))-.5;
 vec3 n=normalize(N+vec3(rip.x,0.,rip.y)*.49+vec3(wave90.x,0.,wave90.y)*near90*.24);
 vec3 cap95=texture2D(sea95,w.xz*.081+vec2(clock*.022,-.037*clock)+rip*.03).rgb-.5;
 n=normalize(n+near90*.32*vec3(cap95.r,0.,cap95.g));
vec3 ray=reflect(-V,n);
 float fres=.033+.89*pow(1.-clamp(dot(n,V),0.,1.),4.);
 vec3 col=mix(baseTint*vec3(.19,.28,.34),baseTint*.94,smoothstep(-1.6,2.7,crest+broad-.6));
 col=mix(col,daylight(ray),fres);

 col+=near90*(vec3(.42,.345,.24)*pow(clamp(dot(ray,sunDir),0.,1.),192.)+vec3(.009,.051,.062)*max(0.,crest*.32+cap95.b));
float scatter90=pow(max(0.,dot(-V,sunDir)),4.)*smoothstep(-1.,2.,crest);
 col+=vec3(.012,.19,.15)*scatter90+vec3(.46,.38,.24)*pow(max(dot(ray,sunDir),0.),56.)*(.54+.46*broad);

 float f=mist(p*1.75+rip);
 float white=smoothstep(1.85,2.37,crest+1.85*(f-.45)+.41*broad);
 col=mix(col,vec3(.76,.89,.96)*(.48+f),white*(.82+.18*smoothstep(.2,.62,nz(cap90*1.4))));
 col+=vec3(4.,3.7,3.)*pow(max(dot(ray,sunDir),0.),760.);
  // Project the nine hulls onto the local waves. Direction vectors contain inverse scale.
 if(bay>.001){
 float edge=90.,silhouette=90.,k=0.;
 vec2 reflected=w.xz+ray.xz*clamp(5./max(.14,ray.y),1.,20.);
 for(int i=0;i<9;i++){
 vec4 h=berths[i];
 vec2 crossDir=vec2(-h.w,h.z);
 vec2 p0=w.xz-h.xy;
 float along=abs(dot(p0,h.zw));
 float pinch=max(0.,(along-24.)/20.);
 float beam=abs(dot(p0,crossDir));
 float nearest=max(along-44.,beam-8.4*(1.-pinch*pinch));
 edge=min(edge,nearest);
 vec2 p1=reflected-h.xy;
 float mask=max(abs(dot(p1,h.zw))-39.,abs(dot(p1,crossDir))-10.);
 if(mask<silhouette){silhouette=mask;k=mod(float(i),2.);}
 }
 float shelter=1.-smoothstep(-2.,7.,edge);
 vec3 paint=mix(vec3(.11,.17,.21),vec3(.081,.051,.04),k);
 float mirror=(1.-smoothstep(-2.,3.,silhouette+4.*rip.y))*.67;
 col=mix(col,paint*(.65+.5*broad),mirror*bay);
 col*=1.-.62*shelter*bay;
 float chop=mist(w.xz*1.78-rip+clock*.39);
 float foamLine=(1.-smoothstep(.1,2.9,abs(edge+.84*sin(clock+w.x*.4)+.56*rip.x)))*smoothstep(.38,.61,chop);
 col=mix(col,vec3(.59,.83,.88),foamLine*bay);
 }

float fog=length(cameraPosition-w)*.006;
 gl_FragColor=vec4(mix(col,haze,1.-exp(-fog*fog)),1.);
 #include <colorspace_fragment>
}`});
oceanMat.uniforms.bay={value:0};oceanMat.color=brine.value;
let water=mesh(scene,sea,oceanMat,0,-7,-180);
function frozen(wave,lip=false){return new T.ShaderMaterial({
side:T.DoubleSide,transparent:lip,depthWrite:!lip,uniforms:marineParams(),vertexShader:`
varying vec3 w;varying vec2 uv0;varying vec3 norm;
void main(){w=(modelMatrix*vec4(position,1.)).xyz;uv0=uv;norm=normalMatrix*normal;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:noiseCode+marineLight+`
uniform float travel,clock;uniform vec3 haze;uniform sampler2D veins;varying vec3 w,norm;varying vec2 uv0;
void main(){
 vec3 V=normalize(cameraPosition-w);
 float dist=length(cameraPosition-w);
 vec3 n=normalize(cross(dFdx(w),dFdy(w)));
 vec3 smoothN=normalize(norm*mat3(viewMatrix));
 if(dot(smoothN,n)<0.)smoothN=-smoothN;
 vec2 p=vec2(w.x+.81*w.z,w.y+.16*w.z-.09*w.x);
 float eddy=mist(p*.113);
 vec2 warp=vec2(eddy,turbulence(p.yx*.234))-.5;
 vec2 q=p+warp*1.46;
 float shards=turbulence(q*1.16);
 float edge=travel-1016.-(w.y*.58)+.26*(w.z+1090.)+24.*warp.x+9.*(shards-.5);
 float ice=${wave?'smoothstep(-6.,6.,edge)':'1.'};
 float bloom=${wave?'exp(-.03*edge*edge)':'0.'};
 float t=${wave?'min(travel,1016.+w.y*.58-.26*(w.z+1090.))*.032':'0.'};
 vec2 stream=q*vec2(.81,.24)+vec2(.25,2.3)*t;
 float strand=mist(stream+warp*1.9);
 float spume=turbulence(stream*3.7+strand*2.3);
 float pores=nz(q*14.);
 vec2 slope=vec2(strand,spume)-.5;
 n=normalize(mix(n,smoothN,${wave?'(.87-.46*ice)':'.18'})+vec3(slope.x,shards-.5,slope.y)*(.56-.30*ice));
 vec3 ray=reflect(-V,n);
 float rim=pow(1.-clamp(dot(n,V),0.,1.),3.);
 float height=smoothstep(-9.,49.,w.y+eddy*13.);
 float light=clamp(.52+dot(n,sunDir)*.43,.14,1.);
 vec3 deep=vec3(.002,.025,.057);
 vec3 seaBlue=mix(deep,vec3(.014,.30,.34),height*(.28+.84*strand));
 vec3 sub=mix(vec3(.003,.047,.11),vec3(.081,.49,.64),smoothstep(.27,.83,eddy*.46+shards*.32+strand*.22));
 vec2 refr=q*.018+n.xy*.031;
 float cracks=texture2D(veins,refr).r;
 float buried=texture2D(veins,refr*1.93+V.xy*.053+warp*.024).r;
 vec3 iceBlue=sub*(.65+.58*height)+vec3(.26,.74,.93)*(.31*buried+cracks*.79+.27*pow(strand,3.));

 vec2 shift90=refract(-V,n,.763).xy*.048;
 float depth90=texture2D(veins,refr+shift90+.012*warp).r;
 float edge90=abs(texture2D(veins,refr+vec2(.0016,-.001)).r-cracks);
 iceBlue*=exp(-vec3(.69,.31,.15)*(.34+buried+.48*shards));
 iceBlue+=vec3(.105,.39,.54)*depth90*(1.-cracks)+vec3(.67,.87,.99)*edge90*light;
 iceBlue+=vec3(.09,.25,.29)*pow(max(0.,1.-abs(strand-eddy)*6.),4.)*shards;

 vec3 col=mix(seaBlue,iceBlue,ice)*(.43+light);
 col=mix(col,daylight(ray),.045+.56*rim);
 float froth=.44*strand+.29*spume+.18*eddy+.09*pores;
 float white=${lip?'smoothstep(.36,.67,froth+uv0.y*.19)':wave?'smoothstep(.58,.81,froth+.23*smoothstep(31.,52.,w.y+10.*warp.x))':'smoothstep(.54,.79,froth+.36*max(0.,n.y))'};
 col=mix(col,vec3(.74,.88,.96)*(.36+.61*light+.32*spume),white);
 col+=vec3(.51,.94,1.)*bloom*(.25+shards*.75)+vec3(2.4,2.2,1.9)*pow(max(0.,dot(ray,sunDir)),145.);
 float fog=dist*(.0046+.003*exp(-abs(w.y)*.14));
 float opacity=${lip?'smoothstep(965.,1001.,travel)*(1.-smoothstep(1042.,1066.,travel))*smoothstep(.01,.39,uv0.y)*smoothstep(0.,.16,min(uv0.x,1.-uv0.x))*(1.-smoothstep(.86,1.08,uv0.y-.21*warp.x))*(.69+.29*white)':'1.'};
 gl_FragColor=vec4(mix(col,haze,1.-exp(-fog*fog)),opacity);
 #include <colorspace_fragment>
}`})}

const breaker=frozen(true),iceSkin=frozen(false);
let cliffs=Array.from({length:9},(_,i)=>{
let g=new T.IcosahedronGeometry(1,7),a=g.attributes.position;
for(let j=0;j<a.count;j++){let x=a.getX(j),y=a.getY(j),z=a.getZ(j),r=.91+.07*sin(19*x+17*z+i)+.123*sin(i+z*7+x*5)+.055*cos(z*27+y*9);
a.setXYZ(j,x*r+.2*y*sin(i),Math.min(.63+i*.036,y)*r+.18*x*cos(i)+.07*sin(z*9+i),z*r)}
g.computeVertexNormals();return g});
const vaporCanvas=document.createElement('canvas');vaporCanvas.width=vaporCanvas.height=256;let vc=vaporCanvas.getContext('2d');
for(let m=0;m<420;m++){let a=dice()*6.28,r=98*Math.sqrt(dice()),x=128+r*cos(a),y=128+r*sin(a),g=vc.createRadialGradient(x,y,0,x,y,12+dice()*21);g.addColorStop(0,'rgba(255,255,255,'+(.55*(1-r/98))+')');g.addColorStop(1,'rgba(255,255,255,0)');vc.fillStyle=g;vc.fillRect(x-33,y-33,66,66)}
let cloudMap=new T.CanvasTexture(vaporCanvas),fogBanks=[];
for(let i=0;i<76;i++){let b=new T.Sprite(new T.SpriteMaterial({map:cloudMap,color:0xe8faff,transparent:true,depthWrite:false}));scene.add(b);fogBanks.push(b)}
function hazeFX(s){tideAt.value=s;water.position.z=-Math.round((s+158)/(600/sea.parameters.heightSegments))*(600/sea.parameters.heightSegments);
iceDist.value=begins[3]<0?Math.min(820,s):Math.min(1300,924+(spellAge(3)-2.13)*134);breaker.uniforms.clock.value=time;
for(let j=0;j<fogBanks.length;j++){
let b=fogBanks[j],side=j%2?1:-1,crest=j<38,z=crest?1020+j*4.6:j*30-1140;
b.visible=z>s-18&&z<s+335&&s<1240;if(!b.visible)continue;
let q=clamp((s-695)/239)*clamp((z-1020)/35)*clamp((1200-z)/39);
let drift=sin(time*.65+j*43),size=22+12*cos(j*7);
b.position.set(X(z)+side*(crest?16:25)+5*drift,crest?q*(44+5*sin(j*.3))-7:-3+drift*2,-z);
b.scale.set(size*1.86,size*(crest?1:.66),1);b.material.opacity=crest?.23*q:.38;b.material.rotation=drift*.28}
}

let waves=[],spray=[];
for(let k of [-1,1]){
let a=[],c=[],idx=[],data=[];
for(let i=0;i<=150;i++)for(let j=0;j<=30;j++){
let s=1030+i*1.1+rand()*.19,t=j/30,r=rand(),n=data.length;
data.push({s,t,r,base:X(s),f:clamp((s-1020)/38)*clamp((1200-s)/38)});a.push(0,0,0);c.push(0,0,0);if(i*j)idx.push(n,n-1,n-31,n-1,n-32,n-31)}
let g=geo(a,c);g.setIndex(idx);let o=mesh(scene,g,breaker);o.frustumCulled=false;waves.push({g,k,data,o});
for(let i=0;i<1680;i++)rand()
}
function swell(s,t,r,f,k,base,out,i){
let ice=clamp((me.s-1006-(s-1090)*.26-32*t+7*r)/20),rise=clamp((me.s-695)/239);rise=rise*rise*(3-2*rise);
let curl=clamp((t-.55)/.45),q=(1-ice)*sin(time*3+s*.09+t*6),h=rise*f;
out.setXYZ(i,base+k*(26+(1-f)*55+(1-rise)*55+13*sin(t*PI)-curl*curl*29*hill((s-1105)/32)+(r-.5)*(.34+.31*ice)+q*2+sin(s*.41+t*11)*.59),-9+h*(80*t-39*curl**3+sin(s*.07)*5+r*.55+q*3),-s);return ice}
function ocean(){
for(let {g,k,data,o} of waves){o.visible=me.s>645;if(!o.visible||o.userData.done&&me.s>1140)continue;o.userData.done=me.s>1140;let {position:p,color:c}=g.attributes;for(let i=0;i<data.length;i++){let {s,t,r,f,base}=data[i],v=swell(s,t,r,f,k,base,p,i),w=t>.94||r>.977?1:0;c.setXYZ(i,.003+.41*v+w*.52,.045+.22*t+.49*v+w*.39,.23+.25*t+.55*v+w*.25)}p.needsUpdate=true;g.computeVertexNormals()}
for(let {s,r,k,o,j} of spray){let h=clamp((me.s-695)/239)*clamp((s-1020)/38)*clamp((1200-s)/38),ice=clamp((me.s-932-(s-1030)*.39)/100);o.position.x=X(s)+k*(j*22+60*(1-h));o.position.y=-10+h*(53+sin(s*.07)*5+12*r+sin(time*4+s)*(1-ice)*6);o.scale.set(.22+r*.43,.65+ice*r*9,.26+r*.42);o.rotation.z=k*(.3+j*.6)}
}
let bikes=[],dark=0x0b1425;
const glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=128;
const gc=glowCanvas.getContext('2d'),gradient=gc.createRadialGradient(64,64,0,64,64,64);
for(let [r,a] of [[0,1],[.18,.72],[.45,.23],[1,0]])gradient.addColorStop(r,'rgba(255,255,255,'+a+')');
gc.fillStyle=gradient;gc.fillRect(0,0,128,128);const halo=new T.CanvasTexture(glowCanvas);
function gleam(parent,x,y,z,c,w,h){let q=new T.Sprite(new T.SpriteMaterial({map:halo,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));q.position.set(x,y,z);q.scale.set(w,h,1);parent.add(q)}
const alloy=new T.MeshStandardMaterial({color:0x68768b,metalness:.88,roughness:.27}),rubber=new T.MeshStandardMaterial({color:0x080e19,roughness:.42,metalness:.36}),carbon=new T.MeshStandardMaterial({color:0x131d28,roughness:.68}),pearl=new T.MeshStandardMaterial({color:0xe5f0fa,metalness:.36,roughness:.19}),cyan=new T.MeshBasicMaterial({color:0x84fbff}),red=new T.MeshBasicMaterial({color:0xff2a14});
const nozzle=new T.CylinderGeometry(1,.84,1,24).rotateX(PI/2),rim=new T.TorusGeometry(1,.09,6,32),bulb=new T.SphereGeometry(1,phoneMode?14:22,phoneMode?10:16);
// Batch only rigid siblings. Keep animated fingers, brows, face surfaces and exhaust independent.
function combineRigid(parent,deep=false,exclude=[],cache=null){
 const bins=new Map(),skip=new Set(exclude);
 parent.updateWorldMatrix(true,true);
 const inverse=parent.matrixWorld.clone().invert();
 function collect(o){
 if(!o.isMesh||o.isInstancedMesh||o.children.length||o.material.transparent||skip.has(o)||!o.visible||o.geometry.attributes.color||!o.geometry.attributes.normal)return;
 if(!bins.has(o.material))bins.set(o.material,[]);
 bins.get(o.material).push(o)}
 if(deep)parent.traverse(collect);else parent.children.forEach(collect);
 let index=0;
 for(const [mat,items] of bins){
 if(items.length<2)continue;
 let g=cache?.[index];
 if(!g){
 let pos=[],norm=[],uv=[],ix=[],p=new T.Vector3(),a=new T.Matrix4(),n=new T.Matrix3();
 for(let o of items){
 a.multiplyMatrices(inverse,o.matrixWorld);n.getNormalMatrix(a);
 let {position:P,normal:N,uv:U}=o.geometry.attributes,base=pos.length/3;
 for(let i=0;i<P.count;i++){
 p.fromBufferAttribute(P,i).applyMatrix4(a);pos.push(p.x,p.y,p.z);
 p.fromBufferAttribute(N,i).applyNormalMatrix(n);norm.push(p.x,p.y,p.z);
 uv.push(U?U.getX(i):0,U?U.getY(i):0)}
 let I=o.geometry.index;
 for(let i=0;i<(I?I.count:P.count);i++)ix.push(base+(I?I.getX(i):i))}
 g=new T.BufferGeometry();g.setIndex(ix);
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeBoundingSphere();
 if(cache)cache[index]=g}
 mesh(parent,g,mat);for(let o of items)o.removeFromParent();index++}
}
const racerShell=[];

function bike(color,i){
let root=group(scene),p=group(root),fire=[],paint=new T.MeshStandardMaterial({color,metalness:.39,roughness:.22});
function shape(parent,geo,m,x,y,z,w,h,l,rx=0,rz=0){let o=mesh(parent,geo,m,x,y,z);o.scale.set(w,h,l);o.rotation.set(rx,0,rz);return o}
let shadow=mesh(root,new T.PlaneGeometry(5,7),new T.MeshBasicMaterial({map:halo,transparent:true,opacity:.96,color:0x000814,depthWrite:false}),0,.16,0);shadow.rotation.x=-PI/2;
let hull=(...a)=>shape(p,bulb,...a);
hull(rubber,0,-.08,0,.59,.49,2.03);hull(paint,0,.16,-1.14,.62,.49,1.56);hull(carbon,0,.31,.29,.44,.28,.95);
hull(paint,0,.23,1.14,.46,.154,.87,-.13);
shape(p,cube,red,0,.26,1.93,.62,.061,.075);gleam(p,0,.26,2,0xff2005,1.36,.45);
for(let k of [-1,1]){
let pod=group(p);pod.position.set(k*.76,-.07,.33);pod.rotation.y=k*.035;
shape(pod,bulb,rubber,0,0,-.2,.46,.43,1.78);
shape(pod,bulb,paint,0,.099,-.44,.472,.386,1.64);
shape(pod,bulb,alloy,0,.14,.1,.36,.35,1.16);
shape(pod,bulb,paint,0,.16,.07,.34,.35,1.11);
shape(pod,cube,pearl,0,.501,.13,.08,.013,.64);
shape(pod,bulb,rubber,k*.34,.31,.58,.065,.49,.62,-.55,-k*.46);
shape(pod,bulb,paint,k*.36,.36,.62,.055,.46,.6,-.55,-k*.46);
shape(pod,nozzle,alloy,0,0,1.14,.376,.376,.58);
shape(pod,nozzle,rubber,0,0,1.355,.34,.34,.22);
for(let z of [.99,1.14,1.28,1.465])shape(pod,rim,alloy,0,0,z,.35,.35,.48);
shape(pod,rim,cyan,0,0,1.49,.239,.239,.58);
shape(pod,bulb,cyan,0,0,1.48,.155,.155,.16);
gleam(pod,0,0,1.69,0x00ceff,1.56,1.56);
fire.push(shape(pod,bulb,new T.MeshBasicMaterial({color:0x42dbff,transparent:true,opacity:.54,depthWrite:false,blending:T.AdditiveBlending}),0,0,1.55,.15,.15,.52));
hull(carbon,k*.34,.38,-.22,.186,.21,.57,.35);hull(rubber,k*.38,.19,.29,.166,.2,.49,-.15);
hull(carbon,k*.407,.85,-.49,.133,.14,.4,-.78);hull(paint,k*.38,1.05,-.62,.171,.155,.208,.42);
hull(rubber,k*.425,.73,-.78,.124,.124,.38,-.27);
}
hull(carbon,0,.76,-.43,.38,.63,.283,-.79);
shape(p,new34('Rider'),paint,0,.875,-.174,.348,.411,.138,-.78);for(let k of [-1,1])hull(pearl,.244*k,.863,-.104,.027,.281,.058,-.78);
for(let j=0;j<5;j++)hull(rubber,0,.684+j*.078,.12-j*.076,.177-j*.011,.053,.076,-.78);
hull(rubber,0,1.18,-.84,.205,.24,.189);
shape(p,new34('Pilot'),pearl,0,1.385,-.94,.312,.324,.36,.21);
hull(rubber,0,1.382,-.96,.319,.149,.361,.14);
hull(paint,0,1.403,-.923,.092,.329,.362,.21);
shape(p,cube,red,0,1.385,-.59,.186,.025,.028);
combineRigid(p,true,[],racerShell);bikes.push({root,p,fire,i})}
;[0xff5024,0xffcc16,0xb852ff,0x14ffc1,0xff3166,0x2190ff,0xfafafa,0xb2ff11].forEach(bike);
const me=bikes[0],keys={};let mode='intro',time=0,count=0,flash=0,rank=8,muted=false,ac,gain,engine,wind;
// Filter the mixed explosion tails together with engine and battle audio.
