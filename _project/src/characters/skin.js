const skin96=(()=>{
 const necks=new WeakMap(),joints=new WeakMap(),raw=ASSET("necks-0"),stats={},origin=new WeakMap(),sources=new Map()
 const colors={Ice:0xc0845f,Light:0xc28b64,Lava:0xb67853,Phoenix:0xe5ad84,Marksman:0xc28b66,Quake:0xd68a67,Flame:0xe49863}
 const oldCount={Ice:196,Light:468,Lava:164,Phoenix:12720,Marksman:504,Quake:16754,Flame:4400}
 const unpack=(s,C=Float32Array)=>new C(decode127(s).buffer)
 function input(name){
  if(sources.has(name))return sources.get(name)
  const d=raw[name]
  for(const k of ['p','link','basis'])d[k]=unpack(d[k])
  for(const k of ['src','idx','body'])if(d[k])d[k]=unpack(d[k],Uint16Array)
  sources.set(name,d);return d
 }
 function install(root,name,activity){
  const d=input(name)
  let f
  root.traverse(o=>{if(!f&&o.isMesh&&(o.geometry.attributes.position?.count===d.num||origin.get(o.geometry)?.name===name))f=o})
  if(!f)throw Error('No face '+name)
  let chest=name==='Quake'?root:root.children.find(o=>o.geometry?.attributes.position?.count===oldCount[name])
  if(!chest)throw Error('No chest '+name)
  const base=origin.get(f.geometry)||{geo:f.geometry,mat:f.material,name},face=base.geo,torso=chest.geometry
  const head=name==='Quake'?f:f.parent
  const lift={Ice:.88,Light:.105,Lava:1.65,Phoenix:.099,Marksman:.064,Quake:.554,Flame:.83}[name]
  const elevation=()=>{
   head.position.y=d.h[0][1]+lift*(1.+.24*activity.x-.43*activity.y)
  }
  necks.set(root,elevation);elevation()
  const scale=new T.Vector3(...d.h[1]),center=new T.Vector3(...d.h[0])
  const bind=new T.Matrix4().compose(center,new T.Quaternion(),scale),inv=bind.clone().invert()
  const g=new T.BufferGeometry(),att=(n,p,k=3)=>g.setAttribute(n,new T.BufferAttribute(p,k))
  const extra=name==='Quake'?d.num-4104:0,M=d.src.length+extra
  const src=new Int32Array(M).fill(-1),bsrc=src.slice(),pos=new Float32Array(M*3),info=new Float32Array(M*4),muscle=new Float32Array(M*3)
  const v=new T.Vector3(),col=new T.Color(colors[name]),paint=new Float32Array(M*3)
  const ix=Array.from(d.idx)
  if(extra){
   const t=face.index.array
   for(let j=0;j<t.length;j+=3)if(t[j]>=4104)for(let k=0;k<3;k++)ix.push(t[j+k]-4104+d.src.length)
  }
  for(let i=0;i<M;i++){
   const j=i<d.src.length?d.src[i]:i-d.src.length+4104
   if(i<d.src.length)v.fromArray(d.p,i*3).applyMatrix4(inv)
   else v.fromBufferAttribute(face.attributes.position,j)
   v.toArray(pos,3*i)
   if(j<d.num){src[i]=j;continue}
   const t=4*i
   col.toArray(paint,3*i)
   if(j>=d.part){
    const h=(j-d.part)*3,u=d.link[h],s=Math.min(1,Math.max(0,(u-.065)/.865))
    info[t]=1-s*s*(3-2*s)
    info[t+1]=1-Math.min(1,Math.max(0,(u-.66)/.34))**2
    info[t+2]=d.link[h+1]-.34*u*u
    info[t+3]=d.link[h+2]
    v.fromArray(d.basis,h).divide(scale).toArray(muscle,3*i)
   }else{
    info[t]=info[t+1]=1
    if(d.body){
     const id=bsrc[i]=d.body[j-d.num],c=torso.attributes.color
     if(c)v.fromBufferAttribute(c,id).toArray(paint,3*i)
    }
   }
  }
  // Sample the belly of the masseter below the cheek, leaving the lip line untouched.
  const W={Ice:6.356,Lava:7.59,Marksman:.437,Phoenix:.389,Light:.373,Flame:6.64,Quake:1.243}[name]
  for(let j=0;j<d.src.length;j++)if(src[j]>=0){
   const q=3*j,x=pos[q]/W,y=pos[q+1]/W,z=pos[q+2]/W
   const mark=Math.exp(-(((Math.abs(x)-.676)/.201)**2+((y+.625)/.34)**2+((z-.36)/.59)**2))
   muscle[q]=W*.034*mark*Math.sign(x);muscle[q+1]=W*.011*mark;muscle[q+2]=W*.008*mark
   info[4*j+3]=-.21*mark
  }
  for(const [key,a] of Object.entries(face.attributes)){
   if(key==='position'||key==='normal')continue
   const k=a.itemSize,ar=new a.array.constructor(k*M)
   for(let i=0;i<M;i++)if(src[i]!==-1)for(let j=0;j<k;j++)ar[i*k+j]=a.array[src[i]*k+j]
   g.setAttribute(key,new T.BufferAttribute(ar,k,a.normalized))
  }
  att('position',pos);att('band96',info,4);att('contract96',muscle);att('dye96',paint)
  g.setIndex(ix);g.computeVertexNormals()
  if(extra)for(let i=d.src.length;i<M;i++)v.fromBufferAttribute(face.attributes.normal,src[i]).toArray(g.attributes.normal.array,i*3)
  g.morphTargetsRelative=true
  const targets=[],normals=[],links=[]
  function copyDelta(a,original,ids,relative,body,normal){
   const result=new Float32Array(M*3)
   if(a)for(let i=0;i<M;i++){
    const j=ids[i];if(j<0)continue
    for(let k=0;k<3;k++){
     const u=3*j+k,r=body?d.h[1][k]:1
     result[i*3+k]=(a.array[u]-(relative?0:original.array[u]))*(normal?r:1/r)
    }
   }
   const out=new T.BufferAttribute(result,3);out.name=a?.name||'';return out
  }
  function morph(geo,ids,body){
   for(const [j,p] of (geo.morphAttributes.position||[]).entries()){
    targets.push(copyDelta(p,geo.attributes.position,ids,geo.morphTargetsRelative,body,false))
    normals.push(copyDelta(geo.morphAttributes.normal?.[j],geo.attributes.normal,ids,geo.morphTargetsRelative,body,true))
    if(body)links.push(j)
   }
  }
  morph(face,src,false)
  const count=targets.length
  if(d.body){
   morph(torso,bsrc,true)
   for(let k=0;k<2;k++)if(torso.attributes['def95'+k]){
    targets.push(copyDelta(torso.attributes['def95'+k],null,bsrc,true,true,false))
    normals.push(copyDelta(null,null,bsrc,true,true,true));links.push(-1-k)
   }
  }
  if(targets.length){g.morphAttributes.position=targets;g.morphAttributes.normal=normals}
  const saved=f.morphTargetInfluences?.slice()||[]
  f.geometry=g;origin.set(g,base);f.updateMorphTargets()
  for(let i=0;i<count;i++)f.morphTargetInfluences[i]=saved[i]||0
  if(name==='Quake'){
   const keep=torso.index.array.filter(x=>x>=14824)
   torso.setIndex(new T.BufferAttribute(keep,1))
  }else{
   chest.visible=false
   if(name==='Flame')for(let o of root.children)if(o.position.y===21&&o.scale.y===9)o.visible=false
  }
  // Keep update callbacks on their live material when the performance has
  // additional passes (phoenix combustion, hot-face reflections, speech).
  if(name==='Lava'){
   const jacket=root.children.find(o=>o.geometry?.attributes.position?.count===451)
   if(jacket){
    const j=jacket.geometry.attributes.position
    for(let i=0;i<j.count;i++){
     const h=j.getY(i),x=j.getX(i),z=j.getZ(i)
     if(h<19)continue
     const top=Math.max(0,(h-20)/3)
     if(top>0)j.setXYZ(i,x*(1.-.28*top),h-.71*top,z*(1.-.21*top))
    }
    jacket.geometry.computeVertexNormals()
    jacket.material.defines={...jacket.material.defines,OPEN_COLLAR96:1}
   }
   const under=root.children.find(o=>o.geometry?.attributes.position?.count===493)
   if(under)under.visible=false
   joints.set(f,{src,basePosition:face.attributes.position.array.slice(),rest:pos.slice(),g})
  }
  const prior=base.mat,material=f.material=prior.clone()
  const id=prior.customProgramCacheKey(),U={frame96:{value:new T.Matrix4()},nrm96:{value:new T.Matrix3()},effort96:{value:activity},bind96:{value:bind},rad96:{value:d.rad}}
  material.customProgramCacheKey=()=>id+'skin96'+name
  material.side=T.DoubleSide
  if(name==='Ice'&&portraitPaint.has(prior))portraitPaint.set(material,portraitPaint.get(prior))
  material.onBeforeCompile=(s,r)=>{
   prior.onBeforeCompile.call(material,s,r)
   Object.assign(s.uniforms,U)
   const varying='varying vec4 vBand96; varying vec3 vColor96,vBody96; uniform vec2 effort96; uniform float rad96;\n'
   s.vertexShader=varying+'attribute vec4 band96;attribute vec3 contract96,dye96;uniform mat4 frame96,bind96;uniform mat3 nrm96;\n'+s.vertexShader
    .replace('#include <defaultnormal_vertex>',`
     objectNormal=normalize(mix(objectNormal,nrm96*objectNormal,band96.x));
     #include <defaultnormal_vertex>`)
    .replace('#include <project_vertex>',`
     vBand96=band96;vColor96=dye96;vBody96=(bind96*vec4(position,1.)).xyz;
     float twist96=clamp(frame96[0].z,-.85,.85);
     float pull96=effort96.x+.46*effort96.y+.53*max(0.,twist96*sign(position.x));
     transformed+=contract96*pull96;
     // Lift unevenly as the leading shoulder braces, and shorten the
     // jaw-side tendon while the opposite side turns into stretch.
     float side96=sign(position.x);
     float belt96=band96.x*(1.-band96.x)*4.;
     transformed.y+=rad96*belt96*(.047*effort96.x-.067*twist96*side96);
     transformed.x+=rad96*belt96*side96*.035*effort96.y;
     float base96=band96.x;
     transformed=mix(transformed,(frame96*vec4(transformed,1.)).xyz,base96);
     transformed.y-=rad96*effort96.y*.094*base96*(1.-base96);
     #include <project_vertex>`)
   s.fragmentShader=varying+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
    float skin96=vBand96.y;
    vec3 dye=vColor96;
    ${name==='Phoenix'? `vec2 pt94=vec2(abs(vBody96.x),vBody96.y);
    float v94=max(pt94.x-.046,abs(pt94.y-.549)-.422);
    float e94=abs(length((pt94-vec2(.52*0.,.83))*vec2(.52,1.))-.219)-.019;
    float f94=abs(length((pt94-vec2(0.,.52))*vec2(.55,1.))-.218)-.019;
    float mark94=min(v94,min(max(e94,pt94.y-.811),max(f94,pt94.y-.426)));
    float wid94=.65*max(fwidth(mark94),.001);
    dye=mix(dye,vec3(.008,.023,.111),(1.-smoothstep(-wid94,wid94,mark94))*smoothstep(.12,.27,vBody96.z));`:''}
    ${name==='Quake'?`float scar96=abs(abs(vBody96.x)-.91-(vBody96.y-4.3)*.68+.021*sin(vBody96.y*14.)+.009*sin(vBody96.y*41.));
    float slash96=(1.-smoothstep(.01,.078,scar96))*(1.-smoothstep(.55,.98,abs(vBody96.y-4.33)))*smoothstep(.15,1.12,vBody96.z);
    dye=mix(dye,vec3(.28,.09,.051),.69*slash96);
    dye*=1.-.16*exp(-abs(vBody96.y-3.44-.103*abs(vBody96.x))*8.)*smoothstep(.2,1.14,vBody96.z);`:''}
    vec3 xyz96=vBody96/rad96;
    float front96=smoothstep(.1,.7,xyz96.z);
    float cord96=exp(-pow(abs(abs(xyz96.x)-.18-.49*(xyz96.y-${({Lava:3.76,Ice:5.56,Phoenix:5.31,Light:4.79,Flame:5.24,Marksman:5.07,Quake:5.72})[name].toFixed(2)}))*6.7,2.));
    float throat96=exp(-abs(xyz96.x)*6.7);
    float tend96=smoothstep(.02,.15,vBand96.x)*(1.-smoothstep(.81,1.,vBand96.x));
    float sc96=abs(xyz96.x);
    float clav96=exp(-pow(abs(xyz96.y-${({Lava:3.25,Ice:5.31,Phoenix:4.73,Light:4.34,Marksman:4.72,Quake:5.12,Flame:4.69})[name].toFixed(2)}-.21*sc96)*11.,2.));
    float neckShade96=tend96*(.085*exp(-abs(xyz96.x)*9.)-.039*sc96);
    float noise96=sin(xyz96.x*473.+sin(xyz96.y*427.))*sin(xyz96.y*329.+xyz96.z*235.);
    float pit96=max(0.,.11*throat96+.14*cord96)*front96*tend96;
    float notch96=.11*exp(-abs(abs(xyz96.x)-.5)*8.)*tend96;
    dye*=1.+.009*noise96-.12*clav96*front96-neckShade96+.46*notch96-pit96*(.84+.64*effort96.x);
    float tendon96=vBand96.z+vBand96.w*effort96.x;
    dye*=1.+tendon96*vec3(.76,.98,1.09);
    diffuseColor.rgb=mix(diffuseColor.rgb,dye,skin96);
    #include <roughnessmap_fragment>`).replace('#include <lights_physical_fragment>',`
    roughnessFactor=mix(roughnessFactor,.63-.072*effort96.x,skin96);
    #include <lights_physical_fragment>`)
    .replace('#include <opaque_fragment>',`
     float clench96=max(0.,-vBand96.w)*effort96.x;
     outgoingLight*=vec3(1.+clench96*.12,1.-clench96*.16,1.-clench96*.22);
     float facing96=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
     float throatShade96=skin96*(1.-smoothstep(.18,.86,vBand96.x))*(.54+.46*front96);
     outgoingLight*=1.-throatShade96*vec3(.17,.23,.26);
     float below96=1.-smoothstep(.0,.45,vBand96.x);
     float oc96=skin96*(.29*below96+.085*tend96+pit96);
     outgoingLight*=1.-oc96*vec3(.88,1.,1.07);
     outgoingLight+=skin96*diffuseColor.rgb*vec3(.13,.046,.022)*pow(1.-facing96,2.);
     #include <opaque_fragment>`)
  }
  const drive97=optics97.skin(g,material,name,W,M,activity,head,f);
  const old=f.onBeforeRender
  f.onBeforeRender=function(...args){
   old.apply(this,args)
   drive97(); U.frame96.value.copy(head.matrix).invert().multiply(bind)
   U.nrm96.value.getNormalMatrix(U.frame96.value)
   for(let j=0;j<links.length;j++){
    const k=links[j];f.morphTargetInfluences[count+j]=k<0?activity.getComponent(-1-k):chest.morphTargetInfluences[k]
   }
  }
  stats[name]={verts:M,tris:ix.length/3,shapes:targets.length}
 }
 function pull(obj,driver){
  const o=joints.get(obj);if(!o)return
  const a=o.g.attributes.position,b=o.g.attributes.normal
  for(let j=0;j<o.src.length;j++){
   const i=o.src[j];if(i<0)continue
   const k=3*i,h=j*3
   for(let l=1;l<=2;l++)a.array[h+l]=o.rest[h+l]+driver.attributes.position.array[k+l]-o.basePosition[k+l]
   if(driver.attributes.position.array[k+2]>2.2)b.setXYZ(j,driver.attributes.normal.getX(i),driver.attributes.normal.getY(i),driver.attributes.normal.getZ(i))
  }
  a.needsUpdate=b.needsUpdate=true
 }
 function rebind(m,base){
  const o=joints.get(m.obj)
  if(!o||m.modes.length!==o.basePosition.length*m.n)throw Error('incompatible rig '+m.id)
  const fresh=new Int16Array(base.length*m.n)
  for(let j=0;j<m.n;j++)for(let i=0;i<o.src.length;i++)if(o.src[i]>=0){
   const k=o.src[i]*3+j*o.basePosition.length
   fresh.set(m.modes.subarray(k,k+3),j*base.length+3*i)
  }
  return m.modes=fresh
 }
 return {install,stats,pull,rebind,lift:o=>necks.get(o)?.()}
})()

const anatomy95=(()=>{
 const D=ASSET("anatomy-0"),tex=new T.DataTexture(decode127(D.map),256,256)
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipMapLinearFilter;tex.magFilter=T.LinearFilter
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true;delete D.map
 const originals=new WeakMap(),tracks=new WeakMap(),stats={}
 function radius(name,channel,s,k=0){
  const a=D[name+'Bulge'][k][channel],t=Math.min(15.999,Math.max(0,s*16)),i=t|0
  return a[i]+(a[i+1]-a[i])*(t-i)
 }
 const heights={Ice:24,Flame:22,Light:1.21,Phoenix:1.24,Lava:22,Marksman:1.54,Quake:5.86}
 function setup(root,name,legs){
  const state=new T.Vector2(),H=heights[name],data=D[name]
  const stats95=stats[name]??={meshes:0,verts:0,max:0,impact:0}
  function apply(o,limb=-1){
   if(!o?.isMesh||o.isInstancedMesh||!o.material?.isMeshStandardMaterial||o.material.transparent||o.geometry.attributes.tailorRest)return
   const base=o.geometry.attributes.position
   if(!base||base.count<8||base.usage===T.DynamicDrawUsage||!o.geometry.attributes.normal)return
   const local=o!==root&&limb<0
   if(local)o.updateMatrix()
   const inverse=local?new T.Matrix3().setFromMatrix4(o.matrix).invert():null
   const p=new T.Vector3(),q=new T.Vector3(),delta=[0,1].map(()=>new Float32Array(base.count*3))
   let active=false,lo=Infinity,hi=-Infinity
   if(limb>=0)for(let i=0;i<base.count;i++){lo=Math.min(lo,base.getY(i));hi=Math.max(hi,base.getY(i))}
   for(let i=0;i<base.count;i++){
    p.fromBufferAttribute(base,i)
    if(limb>=0){
     let f=(p.y-lo)/Math.max(.0001,hi-lo)
     if(name!=='Quake')f=1-f
     for(let k=0;k<2;k++){
      const r=.67*radius(name,limb,f,k)
      q.set(p.x*r,0,p.z*r).toArray(delta[k],3*i)
     }
     active=true;continue
    }
    if(local)p.applyMatrix4(o.matrix)
    const z=p.y/H
    if(z<=0||z>=1.08)continue
    const a=(Math.atan2(p.x,p.z*1.65)/(2*Math.PI)+1)%1*32,b=Math.min(23.999,z*24)
    const j=a|0,h=b|0,t=a-j,u=b-h,id=h*32+j,id2=h*32+((j+1)%32)
    const gain=Math.min(1,z*6,(1.08-z)*3.6,Math.hypot(p.x,p.z)*4/H)
    for(let k=0;k<2;k++){
     const d=data[k]
     for(let c=0;c<3;c++)q.setComponent(c,((1-u)*((1-t)*d[id][c]+t*d[id2][c])+u*((1-t)*d[id+32][c]+t*d[id2+32][c]))*H*gain*(k?.44:.82))
     if(local)q.applyMatrix3(inverse)
     q.toArray(delta[k],3*i)
    }
    active=true
   }
   if(!active)return
   stats95.meshes++;stats95.verts+=base.count
   const g=o.geometry=o.geometry.clone(),prev=originals.get(o.material)||o.material,m=o.material=prev.clone();originals.set(m,prev)
   // Blend normal deltas, preserving the original authored hard edges.
   const tmp=new T.BufferGeometry();tmp.setIndex(g.index)
   const normals=d=>{
    const v=new T.BufferAttribute(Float32Array.from(base.array,(x,i)=>x+(d?d[i]:0)),3)
    tmp.setAttribute('position',v);tmp.computeVertexNormals();return tmp.attributes.normal.array.slice()
   }
   const n=normals()
   for(let i=0;i<2;i++){
    const a=normals(delta[i])
    g.setAttribute('def95'+i,new T.BufferAttribute(delta[i],3))
    g.setAttribute('norm95'+i,new T.BufferAttribute(Int8Array.from(a,(v,j)=>Math.round(Math.max(-1,Math.min(1,v-n[j]))*127)),3,true))
   }
   const token=prev.customProgramCacheKey()
   m.customProgramCacheKey=()=>token+'fascia95'
   m.onBeforeCompile=(s,r)=>{
    prev.onBeforeCompile.call(m,s,r)
    s.uniforms.flex95={value:state}
    s.vertexShader='attribute vec3 def950,def951,norm950,norm951;uniform vec2 flex95;\n'+s.vertexShader
     .replace('#include <defaultnormal_vertex>','objectNormal=normalize(objectNormal+norm950*flex95.x+norm951*flex95.y);\n#include <defaultnormal_vertex>')
     .replace('#include <project_vertex>','transformed+=def950*flex95.x+def951*flex95.y;\n#include <project_vertex>')
    s.fragmentShader='uniform vec2 flex95;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor-.047*flex95.x+.018*flex95.y,.18,1.);')
   }
  }
  if(name==='Quake')apply(root)
  else for(const o of root.children){
   if(o.userData.linkLength||/Elbow|elbow|flowSleeve|eruption|Wrist|Sleeve/.test(o.name)||o.geometry?.type==='CylinderGeometry'&&o.geometry.parameters.height===1)continue
   if(name==='Lava'&&o.geometry?.type==='LatheGeometry'&&o.geometry.parameters.points?.at(-1).y<=.51)continue
   apply(o)
  }
  for(const o of legs||[]){
   for(const child of o.children)if(child.isMesh)apply(child,2)
   for(const knee of o.children)if(knee.name.startsWith('LowerLeg'))for(const child of knee.children)apply(child,3)
  }
  skin96.install(root,name,state);bind157(name,name==='Phoenix'||name==='Light'?root.parent.parent.parent:root.parent);const result={state,stats95,apply};tracks.set(root,result);return result
 }
 function drive(root,name,effort,recoil,clock,legs){
  let tr=tracks.get(root)||setup(root,name,legs)
  const e=Math.min(1,Math.max(0,effort)),h=Math.min(1,Math.max(0,recoil))
  tr.state.set(.074+.055*Math.sin(3.24*clock)+.86*e*(1-.36*h),h)
  skin96.lift(root);tr.stats95.max=Math.max(tr.stats95.max,e);tr.stats95.impact=Math.max(tr.stats95.impact,h)
  return tr
 }
 const sky=new T.Color().fromArray(D.Winter[0]),fire=new T.Color().fromArray(D.Fire[0])
 const wash=new T.DirectionalLight(0xffffff,0)
 scene.add(wash)
 const v=new T.Vector3(),w=new T.Vector3()
 for(const [p,a] of [[v,D.Winter],[w,D.Fire]])p.set(a[2][0],a[2][2],-a[2][1]).normalize()
 function light(s,shade,flash,heat,cover){
  let warm=Math.max(0,Math.min(1,heat*.78+flash*.59+cover*.28))
  wash.color.copy(sky).lerp(fire,warm)
  wash.position.copy(v).lerp(w,warm).normalize()
  wash.intensity=(.123*D.Winter[1]+.54*D.Fire[1]*warm)*(1-.84*shade)
 }
 return {tex,radius,drive,stats,light}
})()

let seed=1234;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
const {sin,cos,PI}=Math,clamp=(a,b=0,c=1)=>Math.max(b,Math.min(c,a)),X=s=>(33*sin(s/98)+16*sin(s/59))*(1-hill((s-1160)/190)+hill((s-1730)/190)),hill=v=>(v=clamp(v),v*v*(3-2*v)),Y=s=>22*(hill((s-937)/76)-hill((s-1013)/49))+3*sin(s/67)+1.6*sin(s/39),yaw=s=>-Math.atan(X(s+1)-X(s));
function mesh(p,g,m,x=0,y=0,z=0){let o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);return o}
// The first frame of the heavy scenes previously paid for shader compilation.
// During the menu/countdown, pre-draw representatives of their materials in an isolated target.
