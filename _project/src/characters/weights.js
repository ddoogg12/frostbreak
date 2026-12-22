// V158: Blender Armature evaluations in performer space, layered over the existing
// weapon/limb IK. A fourth byte holds the weight-averaged delay of the joint.
const bind157=(()=>{
 const source=ASSET("skin158"),bound=new WeakSet(),queue=[],actors=[],buffers=new Map()
 // Seconds per attack phase before contact / after contact, then additive strength.
 const cadence={Ice:[1.19,.96,.46],Flame:[.86,.92,.44],Light:[.69,.74,.51],Phoenix:[.96,1.2,.52],
  Lava:[1.24,1.32,.43],Quake:[1.36,1.5,.39],Marksman:[1.04,.8,.36],Sengoku:[1.3,1.42,.49],
  Teach:[1.44,1.37,.47],Newgate:[1.32,1.56,.41]}
 const stages={
  Ice:[235,570,674,910,1024,1774],Flame:[674],Lava:[1024,1774,3299,3556,3651,3838,3959,4031,4056],
  Light:[2035,2343,2370,2710,2743,2892,3016,3074],Phoenix:[2743,2798,2892,3959,4029],
  Marksman:[],Quake:[],Teach:[],Sengoku:[],Newgate:[]
 }
 const duel={Teach:[6.37,13.96,19.4,23.6,27.48,33.5,44.87,50.55,52.02,53.53,55.09,56.86,62.21,66.88,72.58,76.58],
  Sengoku:[41.43,44.87,51.8,52.91,53.93,55.55,56.86],Newgate:[61.56,66.88,72.58,76.58]}
 const quake=[1.1,6.84,13.73,18.94,21.04],salvo=[3958,3966,4028,4036,4056],ben=[3.89,13.78,14.78]
 function register(name,root){
  if(!root||bound.has(root))return
  bound.add(root);queue.push([name,root])
 }
 const header=`
 attribute vec4 load157;
 vec3 unpack157(float p){
   return (mod(floor(p/vec3(1.,256.,65536.)),256.)-127.)/127.;
 }
 uniform vec3 phase157;
 uniform mat4 basis157;
 vec3 weighted157(float phase,float strength){
   float t=phase-load157.w*.104;
   float coil=smoothstep(-.52,-.20,t)*(1.-smoothstep(-.20,-.041,t));
   float drive=smoothstep(-.206,-.033,t)*(1.-smoothstep(-.033,.107,t));
   float settle=smoothstep(.001,.109,t)*(1.-smoothstep(.109,.377,t));
   return (unpack157(load157.x)*coil+unpack157(load157.y)*drive+unpack157(load157.z)*settle)*strength;
 }
 `
 function material(src,phase,root,instanced,texture){
  const m=src.clone(),old=src.onBeforeCompile,key=src.customProgramCacheKey()
  if(src.isShaderMaterial)m.uniforms=src.uniforms
  m.customProgramCacheKey=()=>key+'joint157'+Number(instanced)+(texture?'tex':'attr')
  m.onBeforeCompile=function(s,r){
   old.call(this,s,r)
   s.uniforms.phase157={value:phase};s.uniforms.basis157={value:root.matrixWorld}
   let v=s.vertexShader
   if(instanced===2){
    // The physics solver supplies the pose for every body. Use the residual
    // skinning only, so a detached or tumbling limb retains its collision frame.
    v=v.replace('#include <project_vertex>',`transformed+=weighted157(.23*sin(phase157.z*5.+float(gl_InstanceID)*2.4),phase157.y*.082);
     #include <project_vertex>`)
   }else if(instanced){
    v=v.replace('#include <project_vertex>',`transformed+=weighted157(-.06+.14*sin(reflex155.y*.35),phase157.y*(.16+.21*min(1.,reflex155.z)));
     #include <project_vertex>`)
   }else{
    const offset='(mat3(viewMatrix)*mat3(basis157)*weighted157(phase157.x,phase157.y))'
    if(v.includes('#include <project_vertex>')){
     const chunk=T.ShaderChunk.project_vertex.replace('gl_Position =', 'mvPosition.xyz += '+offset+'; gl_Position =')
     v=v.replace('#include <project_vertex>',chunk)
    }else if(v.includes('gl_Position=projectionMatrix*vec4(-P,1.);')){
     v=v.replace('gl_Position=projectionMatrix*vec4(-P,1.);','P-='+offset+';gl_Position=projectionMatrix*vec4(-P,1.);')
    }
   }
   if(texture){
    s.uniforms.poseTex157={value:texture}
    s.vertexShader=header.replace('attribute vec4 load157;', 'uniform highp sampler2D poseTex157;\n#define load157 texelFetch(poseTex157,ivec2(gl_VertexID%256,gl_VertexID/256),0)\n')+v
   }else s.vertexShader=header+v
  }
  return m
 }
 function install(key,root){
  const [family,index]=key.split('/')
  const part=Number(index??-1),name=family
  if(!source[name])return
  const [meta,size,encoded]=source[name]
  if(!buffers.has(name)){buffers.set(name,new Int8Array(decode127(encoded).buffer));source[name][2]=null}
  const raw=buffers.get(name),phase=new T.Vector3(-1,0,0),mats=new Map(),all=[]
  root.traverse(o=>all.push(o))
  let count=0,total=0
  const used=new Set()
  for(const [idx,n,off,label] of meta){
   if(part>=0&&idx!==part)continue
   const fits=o=>o?.isMesh&&!used.has(o)&&o.geometry.attributes.position?.count===n&&o.name===label
   let m=part<0?all[idx]:root
   if(part<0&&!fits(m))m=all.find(fits)
   if(!m||!m.isMesh||m.geometry.attributes.position.count!==n)continue
   used.add(m)
   const src=m.material
   if(src.isShaderMaterial&&!src.vertexShader.includes('vec4(-P,1.)'))continue
   // Dynamic sleeves may have a smaller ring count on phones. Keep their live IK.
   let g=m.geometry
   if(g.userData.bound157||g.type!=='BufferGeometry'&&!m.isInstancedMesh){
    const original=g
    g=m.geometry=g.clone()
    if(original.attributes.position.usage===T.DynamicDrawUsage)g.attributes.position=original.attributes.position
   }
   g.userData.bound157=true
   // Each RGB triple is exactly representable as one highp float (24 bits).
   // The existing face material already uses most vertex attribute locations.
   const values=new Float32Array(n*4)
   for(let i=0,k=off*10;i<n;i++,k+=10){
    const j=i*4
    values[j]=8355711+raw[k]+256*raw[k+1]+65536*raw[k+2]
    values[j+1]=8355711+raw[k+4]+256*raw[k+5]+65536*raw[k+6]
    values[j+2]=8355711+raw[k+7]+256*raw[k+8]+65536*raw[k+9]
    values[j+3]=raw[k+3]/127
   }
   // Facial shading can occupy all 16 vertex slots. Use a vertex texture there.
   if(g.attributes.zones80||Object.keys(g.attributes).length>=14){
    if(!renderer.capabilities.isWebGL2)continue
    const h=Math.ceil(n/256),texels=new Float32Array(h*1024)
    texels.set(values)
    const tex=new T.DataTexture(texels,256,h,T.RGBAFormat,T.FloatType)
    tex.needsUpdate=true
    m.material=material(src,phase,root,false,tex)
    count++;total+=n;continue
   }
   g.setAttribute('load157',new T.BufferAttribute(values,4))
   if(!mats.has(src))mats.set(src,material(src,phase,root,part<0?0:name.startsWith('Extras')?1:2))
   m.material=mats.get(src)
   count++;total+=n
  }
  if(part>=0)phase.y=size
  actors.push({name,root,phase,size,count,total})
 }
 function frame(s){
  while(queue.length){
   const [name,o]=queue.shift()
   install(name,o)
  }
  const age=epoch76<0?-1:harbourClock80(time-epoch76)
  for(const a of actors){
   const {name,phase,size}=a
   if(name.startsWith('Extras')||name.startsWith('Road')||name==='Deck'||name==='QuakeCrowd'){phase.z=time;continue}
   let marks=stages[name],clock=s,rate=28,gain=.53
   if(duel[name]){marks=duel[name];clock=time-epoch76-40;rate=1;gain=.54}
   else if(name==='Quake'||age>=0&&name==='Lava'){marks=quake;clock=age;rate=1;gain=.41}
   else if(name.startsWith('Crew')){marks=salvo;gain=name==='Crew0'?.6:.34}
   else if((name==='Marksman'||name==='Light')&&benStart>=0&&time-benStart<16.82){marks=ben;clock=time-benStart;rate=1;gain=.32}
   let dt=10
   for(const t of marks){const d=(clock-t)/rate;if(Math.abs(d)<Math.abs(dt))dt=d}
   // Ease into the contact lock so the authored hand and FX still meet.
   const profile=cadence[name]
   if(profile){gain=profile[2];dt/=profile[dt<0?0:1]}
   const lock=1-.93*Math.exp(-dt*dt/.0025)
   phase.set(dt,size*gain*lock,0)
  }
 }
 return Object.assign(register,{frame,stats:()=>actors.map(a=>[a.name,a.count,a.total,a.phase.x])})
})()
