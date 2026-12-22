const portrait98=(()=>{
 const stock=ASSET("stock-0"),voice=ASSET("stock-1")
 const raw=(v,C)=>new C(decode127(v).buffer)
 for(const k in voice)voice[k]=raw(voice[k],Uint8Array)
 function speech(id){
  if(!voice[id]||activeVoice!==id||audioEl.ended||(audioEl.paused&&!(mode==="viewer"&&inspectionClock.stopped&&inspectionClock.resumeAudio)))return null
  const v=voice[id],t=Math.max(0,100*audioEl.currentTime+.65),j=Math.floor(t),u=t-j
  const get=(k,lead)=>((v[(j+lead)*3+k]||0)*(1-u)+(v[(j+1+lead)*3+k]||0)*u)/255
  return acting99.pose(id,audioEl.currentTime,get(0,0))||[get(0,0),get(1,2),get(2,3)]
 }
 const shapes={},muscles={},limit=x=>Math.max(0,Math.min(1,x||0))
 function insert(parent,key){
  if(!shapes[key]){
   const [a,b,c]=stock[key],pos=raw(a,Float32Array),colors=raw(c,Uint8Array),g=new T.BufferGeometry(),n=pos.length/4
   g.setAttribute('position',new T.BufferAttribute(pos.slice(0,n),3))
   g.setAttribute('color',new T.BufferAttribute(Float32Array.from(colors,v=>(v/255)**2.2),3))
   g.setIndex(new T.BufferAttribute(raw(b,Uint16Array),1));g.computeVertexNormals()
   g.morphAttributes.position=[1,2,3].map(j=>new T.BufferAttribute(pos.slice(j*n,(j+1)*n),3))
   g.morphAttributes.normal=g.morphAttributes.position.map(a=>{const t=new T.BufferGeometry();t.setIndex(g.index);t.setAttribute('position',a);t.computeVertexNormals();return t.attributes.normal})
   shapes[key]=g
  }
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:key==='Oral'?.51:.62,side:T.DoubleSide})
  const o=mesh(parent,shapes[key],m);o.name='Portrait98 '+key;return o
 }
 function skin(g,M,name){
  const data=muscles[name]??=raw(stock[name],Int8Array),n=data.length/4
  for(let k=0;k<4;k++){
   let a=new Int8Array(M*3);a.set(data.subarray(n*k,n*(k+1)))
   g.setAttribute('pose98'+k,new T.BufferAttribute(a,3,true))
  }
 }
 const rigs=new WeakMap()
 function oral(head,old,key,y,z,w){
  const o=insert(head,'Oral');o.position.set(0,y,z);o.scale.set(w,w,w)
  for(let p of old)p.layers.disableAll()
  const state={jaw:0,force:0}
  rigs.set(head,state)
  return (open,smile,round,force)=>{
   const v=o.morphTargetInfluences
   v[0]=state.jaw=limit(open);v[1]=key==='Marksman'?-.24-.12*open+.43*smile:key==='Phoenix'?limit(smile)-.11:limit(smile);v[2]=limit(round);state.force=limit(force)
   o.scale.x=w*(1+.099*v[1]-.21*v[2])
   o.position.z=z+.012*v[2]-.004*v[0]
   o.position.x=.0026*v[0]-.002*v[1]
   o.rotation.z=(key==='Light'?.029:-.022)*v[1]
  }
 }
 function margin(orbit,w,z){
  const o=insert(orbit,'Margin');o.scale.setScalar(w);o.position.z=z
  return (close,wide=0,squeeze=0)=>{
   const a=o.morphTargetInfluences
   a[0]=limit(close);a[1]=limit(wide)*(1-a[0]);a[2]=limit(squeeze)*(1-a[0])
   o.scale.y=w/Math.max(.05,orbit.scale.y)
   o.position.y=.0047*a[0]/Math.max(.05,orbit.scale.y)
  }
 }
 return {oral,margin,speech,skin,rigs,limit}
})()

const key107={value:new T.Vector4()};
const optics97=(()=>{
 const sculpt121=ASSET("sculpt-0")
 const data=ASSET("features-0")
 const bytes=s=>decode127(s)
 const lut=new T.DataTexture(bytes(data.profile),192,48)
 lut.minFilter=lut.magFilter=T.LinearFilter;lut.needsUpdate=true
 const sockets={Ice:[.437,.076],Light:[.46,.059],Phoenix:[.43,.098],Marksman:[.43,.06],Lava:[.314,.078],Flame:[.43,.025],Quake:[.34,.114]}
 function skin(g,m,name,W,M,a,h,f){
  portrait98.skin(g,M,name);if(name==="Marksman")m.defines={...m.defines,CHEEK98:1}
  const move98=new T.Vector3()
  let [b,k]=data[name],derm=new Uint8Array(M*4),keys=new Int8Array(M*3)
  derm.set(bytes(b));keys.set(new Int8Array(bytes(k).buffer))
  const tone121=new Uint8Array(M*4);tone121.set(bytes(sculpt121[name]))
  g.setAttribute('tone121',new T.BufferAttribute(tone121,4,true))
  g.setAttribute('derm97',new T.BufferAttribute(derm,4,true))
  g.setAttribute('keys97',new T.BufferAttribute(keys,3,true))
  let orbit;const act=new T.Vector3(),prior=m.onBeforeCompile,id=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>id+'dermis97'
  m.onBeforeCompile=(s,r)=>{
   prior.call(m,s,r)
   if(name==="Lava")orbit=s.uniforms.orbit92;Object.assign(s.uniforms,{key107,diff97:{value:lut},move98:{value:move98},act97:{value:act},socket97:{value:new T.Vector2(...sockets[name])},unit97:{value:W}})
   const io='varying vec4 tint121;varying vec4 d97;varying vec3 at97;uniform vec3 act97;uniform float unit97;\n'
   s.vertexShader=io+'attribute vec4 tone121;attribute vec4 derm97;attribute vec3 pose980,pose981,pose982,pose983;uniform vec3 move98;attribute vec3 keys97;\n'+s.vertexShader.replace('#include <project_vertex>',`
    at97=position/unit97;d97=derm97;tint121=tone121;
    float relief121=dot(tone121.xy-vec2(.50196),vec2(1.,min(1.,act97.x*.68+act97.z*.56)));
    transformed+=normal*unit97*(relief121/12.)*derm97.a;
    transformed+=unit97*(127./3000.)*(pose980+pose981*move98.x+pose982*move98.y+pose983*move98.z);
    #ifdef CHEEK98
    vec2 recess98=vec2(position.x/.13,(position.y+.257+.029*move98.x)/(.029+.036*move98.x));
    transformed.z-=.016*(1.-smoothstep(.38,1.36,length(recess98)))*smoothstep(.2,.32,position.z);
    #endif
    transformed+=normal*unit97*(127./3400.)*dot(keys97,act97);${name==='Quake'?'transformed.y+=unit97*zones80.x*fiber93.x*fiber93.x*(.032*act97.z+.052*act97.x+.022*act97.y);':''}
    #include <project_vertex>`)
   s.fragmentShader=io+`
    uniform vec4 key107;uniform sampler2D diff97;
    uniform vec2 socket97;
    float crease97(float dist,float w,float px){
     float t=dist/max(w,px);
     return (exp(-t*t*1.8)-.36*exp(-.5*(t+1.45)*(t+1.45)))*w/max(px,w);
    }
   `+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    vec2 st97=vec2(abs(at97.x),at97.y)-socket97;
    float x97=abs(at97.x),y97=st97.y+.009*sin(16.*at97.x);
    float px97=max(.0001,length(fwidth(at97.xy))*.63);
    float face97=d97.a*smoothstep(.16,.56,at97.z);
    float brow97=crease97(x97-.062-.127*y97-.014*sin(y97*13.),.016,px97)
     *smoothstep(.02,.19,y97)*(1.-smoothstep(.24,.49,y97));
    float band97=y97+.16*x97*x97-.024*sin(x97*9.);
    brow97+=(.65*crease97(band97-.46,.013,px97)+.43*crease97(band97-.56,.012,px97))*(1.-smoothstep(.36,.72,x97));
    float outer97=(crease97(y97+.1*st97.x,.011,px97)+.72*crease97(y97+.56*st97.x-.063,.012,px97))
     *smoothstep(.17,.28,st97.x)*(1.-smoothstep(.28,.423,st97.x));
    outer97+=.71*crease97(y97+.16-1.18*st97.x*st97.x,.019,px97)*(1.-smoothstep(.065,.24,abs(st97.x)));
    float smile97=crease97(x97-.262+.38*(at97.y+.34)+.048*sin(8.*at97.y),.021,px97)
     *smoothstep(-.8,-.56,at97.y)*(1.-smoothstep(-.38,-.24,at97.y));
    vec3 cell121=at97*vec3(179.,186.,193.);
    float pore121=fract(sin(dot(floor(cell121),vec3(43.77,71.15,81.13)))*3827.14);
    float grain121=(pore121-.5)*(1.-smoothstep(.001,.006,px97))*face97;
    float flush121=tint121.a*(.63+.37*act97.x);
    float beard121=face97*(1.-smoothstep(-.81,-.43,at97.y))*smoothstep(.13,.38,x97);
    diffuseColor.rgb*=vec3(1.014,.997,.986)+vec3(.096,-.045,-.046)*flush121-.24*tint121.b-.066*beard121+.085*grain121;
    roughnessFactor+=.084*grain121+.054*tint121.b-.065*flush121;
    float fold97=face97*dot(vec3(brow97,outer97,smile97),act97);
    vec3 dx97=dFdx(-vViewPosition),dy97=dFdy(-vViewPosition);
    vec3 cx97=cross(dy97,normal),cy97=cross(normal,dx97);
    float det97=dot(dx97,cx97);
    vec3 grad97=(cx97*dFdx(fold97)+cy97*dFdy(fold97))*sign(det97)/max(abs(det97),1.e-12);
    normal=normalize(normal+vec3(grain121*.043,grain121*.026,0.)+.0023*length(dx97)/px97*grad97);
    diffuseColor.rgb*=1.-fold97*vec3(.23,.29,.33);
    roughnessFactor=clamp(roughnessFactor-.053*face97*(.5+act97.x)+.08*d97.g,.32,1.);
    `).replace('#include <opaque_fragment>',`
    float blood97=d97.b*(.8+.24*act97.x+.23*act97.z);
    vec3 sss97=vec3(0.);
    #if NUM_DIR_LIGHTS > 0
    for(int i97=0;i97<NUM_DIR_LIGHTS;i97++){
     float nl97=clamp(dot(normal,directionalLights[i97].direction),-1.,1.);
     vec3 diffuse97=texture2D(diff97,vec2(.5+.5*nl97,d97.r)).rgb;
     float through97=max(-nl97,0.)*(1.-d97.r)*(1.-d97.r);
     sss97+=min(vec3(2.),directionalLights[i97].color)*((diffuse97-max(0.,nl97))*.29+through97*vec3(.52,.086,.024)*blood97);
    }
    #endif
    outgoingLight*=1.-.28*tint121.b;
    outgoingLight*=1.-d97.g*vec3(.12,.18,.21);
    float rim107=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
    float side107=smoothstep(-.42,.94,normal.x*key107.w+.23*normal.y);
    outgoingLight+=key107.rgb*(.11+rim107*.53)*(.12+.88*side107)*(1.-.51*d97.g);
    outgoingLight*=1.-.086*abs(key107.w)*d97.g;
    outgoingLight+=diffuseColor.rgb*(sss97+vec3(.064,-.009,-.019)*blood97)*(1.-.74*d97.g)*min(1.,d97.b*4.);
    #include <opaque_fragment>`)
  }
  const clamp=x=>Math.min(1,Math.max(0,x||0)),age=({Phoenix:.66,Flame:.44,Quake:1.08})[name]||.94
  return ()=>{
   const v=f.morphTargetInfluences||[],focus=clamp(name==='Quake'?v[0]:name==="Lava"?Math.max(a.x,orbit?.value.y||0):v[1]),mouth=clamp(name==='Quake'?v[3]:v[0])
   const blink=orbit?orbit.value.x:name==='Ice'?clamp(v[2]):name==='Quake'?clamp(v[1]):0
   const strain107=regular107()?ride107.tension(name):0
   act.set(age*clamp(.07+.29*strain107+.67*focus+.54*a.x+.29*a.y),age*clamp(.12+.34*strain107+.66*blink+.48*focus+.39*a.x+.34*a.y),age*clamp(.13+.21*strain107+.7*mouth+.31*a.x+.18*focus))
   const live98=portrait98.rigs.get(h)
   move98.set(live98?.jaw??mouth,clamp(.68*focus+.38*a.x+.25*a.y+(live98?.force||0))*(1-.61*(live98?.jaw??mouth)),clamp(.83*blink+.32*focus))
   act.z=clamp(.7*act.z+.33*move98.x)
  }
 }
 const clock={value:0}
 function locks(o,scale,seed){
  const g=o.geometry,n=g.attributes.position.count
  if(!g.attributes.tip97){
   const tip=new Float32Array(n*2)
   if(seed!=null){
    for(let i=0;i<n;i++){tip[i*2]=g.attributes.position.getY(i)+.5;tip[i*2+1]=seed}
   }else{
    const ix=g.index?.array;if(!ix)return o
    const p=Int32Array.from({length:n},(_,i)=>i),end=new Int32Array(n)
    function root(i){while(p[i]!==i)i=p[i]=p[p[i]];return i}
    for(let j=0;j<ix.length;j+=3){
     const a=root(ix[j]),b=root(ix[j+1]),c=root(ix[j+2])
     p[a]=p[b]=p[c]=Math.min(a,b,c)
    }
    for(let i=0;i<n;i++)end[root(i)]=i
    for(let i=0;i<n;i++){let k=root(i);tip[i*2]=Math.max(0,(i-k)/Math.max(1,end[k]-k)-.08);tip[i*2+1]=6.28*Math.sin(k*2.321)}
   }
   g.setAttribute('tip97',new T.BufferAttribute(tip,2))
  }
  const old=o.material,m=o.material=old.clone(),id=old.customProgramCacheKey()
  m.customProgramCacheKey=()=>id+'locks97'+scale
  m.onBeforeCompile=(s,r)=>{
   old.onBeforeCompile.call(m,s,r);s.uniforms.tick97=clock
   s.vertexShader='attribute vec2 tip97;uniform float tick97;\n'+s.vertexShader.replace('#include <project_vertex>',`
    float q97=tip97.y, t97=tip97.x;
    float flutter97=tick97*(4.7+1.13*cos(q97))+q97-2.9*t97;
    float gust97=sin(3.1*tick97-1.8*t97+.34*q97);
    transformed+=${scale.toFixed(5)}*t97*t97*vec3(.56*gust97+.39*sin(flutter97),.46*cos(flutter97*1.39),-.66+.47*gust97+.27*sin(flutter97*1.82));
    #include <project_vertex>`)
  }
  return o
 }
 return {skin,locks,clock}
})()

