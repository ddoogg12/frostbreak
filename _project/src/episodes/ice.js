const iceRun40=(()=>{
 const root=group(scene),lens=new T.PerspectiveCamera(),v=new T.Vector3(),aim=v.clone(),dummy=new T.Object3D()
 root.visible=false
 const keys=[[850,-86,51,965],[877,-109,52,917],[901,-145,32,892],[924,-161,8,937],[943,-169,-1.6,969],[962,-155,1,996],[979,-166,5,1022],[993,-162,14,1044],[1008,-151,54,1065],[1026,-125,100,1079],[1042,-90,92,1070],[1057,-61,53,1053],[1076,-43,5,1073],[1095,-42,4,1095]]
 function path(s,out){
 let i=1;while(i<keys.length-1&&keys[i][0]<s)i++
 const a=keys[Math.max(0,i-2)],b=keys[i-1],c=keys[i],d=keys[Math.min(keys.length-1,i+1)]
 const len=c[0]-b[0],u=clamp((s-b[0])/len),h=u*u*(3-2*u)
 for(let j=1;j<=3;j++)out.setComponent(j-1,(j===3?-1:1)*(b[j]+h*(c[j]-b[j])+len*u*(1-u)*((1-u)*(c[j]-a[j])/(c[0]-a[0])-u*(d[j]-b[j])/(d[0]-b[0]))))
 return out
 }
 const smooth=x=>clamp(x)**2*(3-2*clamp(x)),bell=(x,w)=>Math.exp(-(x*x)/(w*w))
 const surf=frozen(true)
 surf.uniforms.travel={value:0}
 surf.fragmentShader=surf.fragmentShader.replace('travel-1016.-(w.y*.58)+.26*(w.z+1090.)','(travel-924.)*2.3-w.y*.66+.83*(w.z+945.)').replace('1016.+w.y*.58-.26*(w.z+1090.)','924.+(w.y*.66-.83*(w.z+945.))/2.3')
 const walls=[],N=phoneMode?96:148,M=32
 for(const side of [-1,1]){
 const g=new T.PlaneGeometry(1,1,N,M),o=mesh(root,g,surf)
 o.frustumCulled=false
 walls.push(s=>{
 const pos=g.attributes.position
 for(let i=0;i<=N;i++){
 const z=921+i/N*171,depth=smooth((z-920)/35)*smooth((1092-z)/38)
 const phase=Math.min(s,924+(z-945)*.361)
 const shut=smooth((phase-871-(z-945)*.16)/55)
 const center=-162-3.6*Math.cos((z-965)*.107)
 const width=14+10*pass35(z,1032,1049,1076,1090)+31*(1-shut)+27*(1-depth)+2*sin(z*.18+side)
 const top=(40+43*depth+8*sin(z*.114+side)+3*sin(z*.443))*(.4+.6*shut)
 const arch=shut*depth*(1-smooth((z-1015)/36))
 for(let j=0;j<=M;j++){
 const t=j/M,curl=smooth((t-.54)/.46),ripple=sin(z*.46+7*t+side+phase*.08)*1.35+.62*sin(1.17*z-19*t)
 const x=center+side*(width+7*sin(t*3.14)-arch*19*curl+ripple+4*smooth((z-1032)/40))
 const y=-14+top*(1.17*t-.48*curl**2)+ripple*t*2
 pos.setXYZ((M-j)*(N+1)+i,x,y,-z+2*sin(t*6+z*.13+side))
 }
 }
 pos.needsUpdate=true;g.computeVertexNormals()
 })
 }
 const geo=new T.DodecahedronGeometry(1,0),p=geo.attributes.position
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.21*sin(19*x+8*y+17*z);p.setXYZ(i,x*f+.2*y,y*f,z*f)}
 geo.computeVertexNormals()
 const crystal=frozen(false)
 crystal.vertexShader=crystal.vertexShader.replace('modelMatrix*vec4(position','modelMatrix*instanceMatrix*vec4(position').replace('modelViewMatrix*vec4(position','modelViewMatrix*instanceMatrix*vec4(position').replace('normalMatrix*normal','normalMatrix*mat3(instanceMatrix)*normal')
 crystal.fragmentShader=crystal.fragmentShader.replace('float fog=dist','col=col*vec3(.7,1.,1.14)+vec3(.09,.23,.28)*(.3+rim);float fog=dist')
 const blocks=new T.InstancedMesh(geo,crystal,480)
 root.add(blocks);blocks.frustumCulled=false
 function put(x,y,z,w,h,d,r){
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(r,.73*r,-r*.42);dummy.updateMatrix()
 blocks.setMatrixAt(blocks.count++,dummy.matrix)
 }
 const gates=[[944,1,5.6],[962,-1,6],[979,1,5],[994,-1,4.3],[1006,1,5.9],[1017,-1,4.8]].map(([at,k,r])=>({at,k,r,c:path(at,new T.Vector3())}))
 function debris(s){
 blocks.count=0
 for(let j=0;j<84;j++){
 const k=j%2?1:-1,z=945+1.51*j,scale=smooth((s-921-(z-945)*.36)/10)
 if(!scale)continue
 put(-162+k*(15+6*sin(j*13)+12*pass35(z,1032,1049,1076,1090)),32+11*sin(.7*j)+19*smooth((z-1020)/34),-z,scale*3,scale*(8+6*sin(j*33)),scale*4,.41*sin(j*17))
 }
 for(const {at,k,r,c} of gates){
 const t=(s-at)/19
 if(t< -1.55||t>1)continue
 const phase=smooth((t+1.55)/.36)
 const x=c.x+k*(r*1.48+6*t+(at>=994&&at<=1017?5.7:0)),y=c.y-1-29*t-7*t*t,z=c.z+2*t
 put(x,y,z,r*phase,r*1.39*phase,r*.94*phase,k*t*1.62+at)
 for(let j=0;j<(phoneMode?23:48);j++){
 const a=j*11+at,b=(t+1.55),q=phase*(.09+.78*(.5+.5*sin(j*5))**4)
 put(x+sin(a)*b*6,y+sin(a*.41)*b*9+2.8,z+sin(j*4)*b*7,q,q*1.7,q*.8,a+t*4)
 }
 }
 blocks.instanceMatrix.needsUpdate=true
 }
 function update(s,on){
 root.visible=on&&s>828&&s<1104
 if(!root.visible)return
 surf.uniforms.travel.value=s
 for(const fn of walls)fn(s)
 debris(s)
 const a=pass35(s,898,938,1063,1085)
 if(a<=0)return
 path(s-ride84.back,v);path(s+11,aim)
 aim.z=Math.min(aim.z,v.z-11)
 aim.y=v.y+(aim.y-v.y)*.82+2.4*bell(s-954,32)
 const turn=smooth((s-1013)/31)
 aim.lerp(road(1100,0,10),turn)
 const bank=.38*bell(s-900,18)-.41*bell(s-943,10)+.47*bell(s-961,9)-.4*bell(s-980,9)+.53*bell(s-1006,12)-.54*bell(s-1037,15)+.26*bell(s-1060,9)
 lens.position.copy(v);lens.lookAt(aim);lens.rotateZ(bank)
 cam.position.lerp(v,a);cam.quaternion.slerp(lens.quaternion,a)
 cam.fov+=a*(76+12*bell(s-946,27)+14*bell(s-1002,14)+10*bell(s-1062,12)+11*smooth(1.4-cam.aspect)-cam.fov)
 if(s>908&&s<1064)zoneLabel.innerText=s<990?'빙결 해일　 /　 파도 사이':'빙결 해일　 /　 수직 탈출'
 }
 function sounds(cue,emit){
 if(cue(901))emit(-7,1,-10,880,3600,1.9,.33,true,9)
 if(cue(925)){emit(1,4,-6,6700,440,1.45,.56,true);emit(0,0,-4,129,36,1.2,.42)}
 for(const {at,k} of gates)if(cue(at-6)){emit(k*4,5,-6,3840,179,.67,.38,true,k*6);emit(k*3,2,-5,97,39,.42,.24)}
 if(cue(1018))emit(1,-4,-7,410,3200,1.5,.32,true)
 }
 primer39.add(root)
 return {update,sounds}
})()

function asset52(){
 return asset52.data||(asset52.data=ASSET("snout-0"))
}
function geo52(key){
 const d=asset52(),v=d[key]
 if(!Array.isArray(v))return v
 const raw=str=>decode127(str).buffer
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(raw(v[0])),a=>a/1024),3))
 g.setIndex(new T.BufferAttribute(new Uint16Array(raw(v[1])),1));g.computeVertexNormals()
 return d[key]=g
}
// Curling flame sheets, parameterised from the root to the dissolving tip.
function plume66(parent,blue,count,ground=false){
 const geo=new T.BufferGeometry(),pos=[],idx=[],uv=[]
 for(let j=0;j<count;j++)for(let k=0;k<=22;k++){
  let n=pos.length/3
  for(let side of [-1,1]){pos.push(side,k/22,j);uv.push((side+1)/2,k/22)}
  if(k)idx.push(n-2,n-1,n,n,n-1,n+1)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx)
 const mat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{t:{value:0},pressure:{value:0},grain:{value:grain}},
 vertexShader:`
 varying vec3 coord; varying vec3 sheet;uniform float t,pressure;
 void main(){
 float j=position.z,u=position.y,a=j*2.39996,h=fract(j*.618),f=t*(4.+h*3.)-u*7.+a;
 float wave=sin(f)+.46*sin(f*2.2+a),r;vec3 q,axis;
 ${blue?`
 float side=mod(j,2.)*2.-1.;
 float ang=-.83+2.57*h+u*(.95+pressure*.84)+.14*wave;
 r=3.+(7.+3.*pressure)*u+1.3*wave*u+mod(j,5.)*.76;
 q=vec3(side*r*cos(ang),r*sin(ang),3.4+pressure*3.-u*u*(9.+8.*h)+wave*u*1.9);
 axis=vec3(cos(ang)*side,sin(ang),.53*cos(f))*(1.58+1.46*h);
 `:ground?`
 r=u*(8.+10.*h)+.6*wave;
 q=vec3(cos(a)*r,1.+u*u*(3.+8.*h)+wave*u,sin(a)*r);
 axis=vec3(-sin(a),.4,cos(a))*3.;
 `:`
 r=(4.+3.*h+wave*.69)*(1.+u*.85);
 q=vec3(cos(a)*r,sin(a)*r*.89+u*u*5.,4.-u*(14.+17.*h)+2.*sin(a));
 if(j<12.){q.z+=9.;q.xy*=.58+.57*u;q.y+=1.;}
 axis=vec3(-sin(a),cos(a),.2)*(1.55+1.69*h);
 `}
 q+=axis*position.x*(.34+.92*sin(3.14*u))*(1.-u*u);
 sheet=q;coord=vec3(uv,j);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 }`,
 fragmentShader:noiseCode+`
 varying vec3 coord; varying vec3 sheet;uniform float t;
 void main(){
 float u=coord.y;vec2 p=vec2(coord.x*1.5+coord.z*3.,u*5.-t*3.6);
 float n=mist(p+mist(p*.61)*1.6);
 float d=1.-abs(coord.x*2.-1.+.32*(n-.5))-.64*u+(n-.55)*1.6;
 float alpha=smoothstep(.05,.64,d)*smoothstep(0.,.21,u)*(1.-smoothstep(.66,1.,u));
 vec3 col=${blue?'mix(vec3(.002,.14,.99),vec3(.01,1.12,1.53),smoothstep(.18,.79,d))':'mix(vec3(.92,.013,.001),vec3(1.6,.41,.001),smoothstep(.32,.94,d))'};
 col=mix(col,vec3(1.7,1.24,.29),smoothstep(.94,1.33,d));
 ${blue?'alpha*=.29+.71*smoothstep(1.,7.,length(sheet.xy-vec2(0.,3.)));alpha*=1.-.73*smoothstep(2.,10.,sheet.y)*smoothstep(-3.,6.,sheet.x);':''}gl_FragColor=vec4(col,alpha*.84);
 #include <colorspace_fragment>
 }`})
 let o=mesh(parent,geo,mat);o.frustumCulled=false
 return (t,p)=>{mat.uniforms.t.value=t;mat.uniforms.pressure.value=p}
}

function hellhound49(hound){
 // Local +Z points at the rider. The existing head, jaw and their parent are the sockets.
 const jaw=hound.getObjectByName('hinge'),neck=group(hound),arms=[]
  const mane66=plume66(neck,false,47);
 const clock={value:0},bend={value:0},coal=0x210f14
 function firecoat(scale,cool,undulates=false){
  return new T.ShaderMaterial({uniforms:{t:clock,grain:{value:grain},scale:{value:scale},cool:{value:cool},bend},
   vertexShader:`
   varying vec3 p,v,n;
   uniform float t,bend;
   void main(){
    p=position;
    vec3 q=p;
    ${undulates?`
    float d=max(0.,-p.z-4.);
    float wave=t*3.4-d*.133;
    q.x+=d*(.28*sin(wave)+bend);
    q.y+=d*(.164*cos(wave*.87)-.071);
    q.xy+=normal.xy*.67*sin(3.2*wave+p.x*.4);
    `:''}
    vec4 mv=modelViewMatrix*vec4(q,1.);
    gl_Position=projectionMatrix*mv;v=-mv.xyz;n=normalize(normalMatrix*normal);
   }`,
   fragmentShader:noiseCode+`
   varying vec3 p,v,n;
   uniform float scale,cool,t;
   void main(){
    vec3 N=normalize(n),V=normalize(v);
    vec3 q=p*scale;
    float tm=t*1.33;
    vec2 uv=vec2(q.x+.29*q.z,q.y+.46*q.z);
    float sway=mist(uv*.42+vec2(.13*tm,.54*tm));
    uv+=vec2(sway*.81,tm*(.47+.17*sin(q.x*.74))+.43*sin(q.z*.57+tm));
    vec2 warp=vec2(mist(uv*.73),mist(.66*uv+42.));
    vec2 lava=uv+1.53*warp;
    float plates=mist(lava*1.18);
    float grit=nz(lava*24.);
    float crust=.56*plates+.23*mist(uv*3.3)+.21*sway+.032*(grit-.5);
    float seam=abs(crust-.49);
    float crack=1.-smoothstep(.004,.038,seam);
    float pool=smoothstep(.47,.63,crust);
    float heat=clamp(.11+pool*.72+crack*.65+.12*warp.x-.34*cool,0.,1.);

 float secondary90=1.-smoothstep(.002,.026,abs(plates-.47+.09*sin(17.*lava.y+3.*warp.x)));
 heat=clamp(heat*(.84+.16*grit)+.28*secondary90*(1.-pool)+.31*crack,0.,1.);

    float rim=pow(1.-clamp(abs(dot(N,V)),0.,1.),2.);
    vec3 dx=dFdx(v),dy=dFdy(v);
    vec3 rx=cross(dy,N),ry=cross(N,dx);
    float det=dot(dx,rx);
    float h=.19*plates+.021*grit-.052*crack-.018*secondary90;
    vec3 b=normalize(max(abs(det),.00000001)*N+sign(det)*(dFdx(h)*rx+dFdy(h)*ry));
    vec3 L=normalize(vec3(-.42,.57,.83));
    float spec=pow(max(dot(b,normalize(L+V)),0.),26.);
    vec3 rock=vec3(.044,.019,.014)*(.41+.67*max(0.,dot(b,L)))*(.53+grit);
    vec3 c=rock+vec3(1.,.004,.0003)*smoothstep(.095,.43,heat)+vec3(1.38,.096,.0007)*pow(heat,3.)+vec3(.87,.8,.029)*pow(heat,9.7);
    c+=vec3(.85,.31,.11)*spec+vec3(.56,.057,.004)*rim*(.41+grit);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 }
 const crust=firecoat(.68,.35),slate=firecoat(1.12,.86),stream=firecoat(.62,.11,true)
 const yellow=new T.MeshBasicMaterial({color:0xffd95c}),white=new T.MeshBasicMaterial({color:0xfffee4}),dark=new T.MeshStandardMaterial({color:coal,roughness:.86}),obsidian=new T.MeshStandardMaterial({color:0x26171e,roughness:.48,metalness:.18})
 const gem=new T.IcosahedronGeometry(1,1)
 function mass(parent,m,x,y,z,w,h,d,tilt=0,geo=gem){
  const o=mesh(parent,geo,m,x,y,z)
  o.scale.set(w,h,d);o.rotation.z=tilt;return o
 }
 function tip(parent,m,a,b,r){
  const o=spike(parent,coal,a,b,r);o.material=m;return o
 }
 for(const o of [...hound.children])if(o!==jaw&&o!==neck)hound.remove(o)
 jaw.clear();jaw.position.set(0,-2,2)
 mesh(hound,geo52('Skull'),crust,0,0,0)
 mesh(jaw,geo52('Jaw'),crust,0,0,0)
 const enamel=firecoat(1.23,.18)
 const layers=[]
 function flex53(parent,name,mat){
  const g=geo52(name)
  if(!g.morphAttributes.position){
   const raw=decode127(asset52()[name+'Flex'])
   g.morphAttributes.position=[new T.BufferAttribute(Float32Array.from(new Int16Array(raw.buffer),v=>v/1024),3)]
  }
  const o=mesh(parent,g,mat,0,0,0);layers.push(o)
 }
 const lip=firecoat(1.1,.39)
 lip.vertexShader='#include <morphtarget_pars_vertex>\n'+lip.vertexShader.replace('p=position;', 'vec3 transformed=position;\n#include <morphtarget_vertex>\np=transformed;')
 flex53(hound,'Snout',lip);flex53(jaw,'Chin',lip);flex53(jaw,'Gullet',lip)
 mesh(hound,geo52('IvoryHigh'),enamel,0,0,0);mesh(jaw,geo52('IvoryLow'),enamel,0,0,0)
 mass(hound,slate,0,1.24,13.28,2.54,1.29,1.38,0,bulb)
 const core=new T.ShaderMaterial({uniforms:{grain:{value:grain},t:clock},vertexShader:`varying vec3 pt;uniform float t;
 void main(){
   pt=position;
   vec3 p=pt;
   p.z-=2.43*pow(max(0.,pt.z),2.);
   p.y+=.084*sin(6.*pt.x+4.*pt.y+3.3*t);
   p.x+=.068*cos(7.*pt.y+3.*pt.z-3.6*t);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,fragmentShader:noiseCode+`
  varying vec3 pt;uniform float t;
  void main(){
    float r=length(pt.xy);
    vec2 p=pt.xy*(4.7/max(.32,r+.17));
    float depth=-log(.16+r);
    p+=vec2(.21*cos(4.*t+depth),.24*sin(3.*t-depth));
    float a=mist(p+vec2(.75*t,depth-1.9*t));
    float f=mist(p*1.85+2.7*a+vec2(.53*t,-2.7*t));
    float wave=.5+.5*sin(14.*depth+8.*a+5.*f-8.*t);
    float seam=1.-smoothstep(.008,.063,abs(f-.54));
    float h=.52*a+.27*f+.19*wave+.16*(1.-r);
    vec3 c=mix(vec3(.024,.002,.002),vec3(1.42,.012,.002),smoothstep(.41,.67,h));
    c+=vec3(.76,.22,.008)*seam+vec3(1.,.63,.07)*smoothstep(.69,.94,h);
    c+=vec3(1.94,.82,.24)*(1.-smoothstep(.01,.27,r+.12*f));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`})
 mass(hound,core,0,-3.84,3.68,5.85,4.86,2.14,0,new T.SphereGeometry(1,36,26))
 for(const k of [-1,1]){
  mass(hound,dark,k*3.72,2.97,6.3,2.71,.92,1.22,k*.54,bulb)
  mass(hound,yellow,k*4.04,3.03,7.12,1.96,.54,1.02,k*.5,bulb)
  mass(hound,white,k*4.06,2.99,7.72,1.36,.33,.58,k*.5,bulb)
  mass(hound,dark,k*1.15,1.3,14.51,.61,.33,.28,k*.36,bulb)
 }
 const tube=new T.CylinderGeometry(5.6,2.7,1,24,36,true)
 tube.rotateX(PI/2);tube.translate(0,0,-.5)
 const current=firecoat(.6,.68);current.side=T.DoubleSide;const tether=mesh(neck,tube,current,0,0,0)
 const rest=tube.attributes.position.array.slice();tether.frustumCulled=false
 hound.userData.extend52=(point,t)=>{
  const dest=hound.worldToLocal(point.clone()),attr=tube.attributes.position
  tether.visible=dest.length()>4
  if(!tether.visible)return
  const tangent=dest.clone().normalize()
  const across=V().crossVectors(tangent,Math.abs(tangent.y)>.95?V(1,0,0):V(0,1,0)).normalize(),vert=V().crossVectors(tangent,across)
  const rolloff=hill((t-78)/18)
  for(let i=0;i<attr.count;i++){
   const j=i*3,u=-rest[j+2],a=u*14-t*.16,b=sin(u*PI),r=1+.11*sin(a*2+rest[j])
   const radius=r*(1+.21*sin(a*1.6)+.11*cos(a*3.7+rest[j+1]))*(1-rolloff*u)
   const X=rest[j]*radius+3*b*sin(a*.59),Y=rest[j+1]*radius+b*(4.5*cos(a*.58)+3)
   attr.setXYZ(i,dest.x*u+across.x*X+vert.x*Y,dest.y*u+across.y*X+vert.y*Y,dest.z*u+across.z*X+vert.z*Y-4.4*(1-u)-Math.min(12,dest.length()*.17)*b)
  }
  attr.needsUpdate=true;tube.computeVertexNormals()
 }
 const visc55=new Int16Array(decode127(ASSET("viscosity-0")).buffer)
 const drops=new T.InstancedMesh(new T.SphereGeometry(1,9,7),new T.ShaderMaterial({
 vertexShader:`varying vec3 N,E;varying float heat;
 void main(){
  vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);
  E=-q.xyz;N=normalMatrix*mat3(instanceMatrix)*(normal/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz)));
  heat=instanceColor.x;gl_Position=projectionMatrix*q;
 }`,
 fragmentShader:`varying vec3 N,E;varying float heat;
 void main(){
 vec3 n=normalize(N),v=normalize(E);
 float rim=1.-abs(dot(n,v));
 float hot=heat*(.82+.21*n.y)-.31*rim;
 vec3 col=mix(vec3(.041,.002,.001),vec3(1.7,.018,.001),smoothstep(.18,.66,hot))+vec3(1.4,.71,.08)*pow(max(0.,hot),5.);
 col+=vec3(1.,.81,.52)*pow(max(0.,dot(n,normalize(v+vec3(-.45,.72,.41)))),32.);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}),420)
 drops.setColorAt(0,new T.Color(1,0,0));drops.count=0;drops.instanceMatrix.setUsage(T.DynamicDrawUsage);drops.frustumCulled=false;hound.add(drops)
 const temp=new T.Object3D(),color=new T.Color(),up53=V(0,1,0),vel=V(),a=V(),b=V(),q=V(),last53=V()
 function blob(x,y,z,r,vx,vy,vz,h){
  if(r<.008||drops.count>=420)return
  const len=vel.set(vx,vy,vz).length()
  temp.position.set(x,y,z);temp.scale.set(r,len+r,r)
  if(len>.0001)temp.quaternion.setFromUnitVectors(up53,vel.normalize());else temp.quaternion.identity()
  temp.updateMatrix();drops.setMatrixAt(drops.count,temp.matrix)
  drops.setColorAt(drops.count++,color.setRGB(h,0,0))
 }
 function cord(a,b,r,h){
  blob((a.x+b.x)*.5,(a.y+b.y)*.5,(a.z+b.z)*.5,r*.82,(a.x-b.x)*.65,(a.y-b.y)*.65,(a.z-b.z)*.65,h)
 }
 return function(s){
  const dt=s-3838,phase=viewRed?dt*1.45:dt
  const t=phase/27;clock.value=t;mane66(t,1)
  const key=Math.min(77.99,Math.max(0,phase<70?(phase-14)*.66:36.96+(phase-70)*1.61)),i=Math.floor(key),f=key-i,keys=asset52().angles
  const sample=n=>keys[i][n]*(1-f)+keys[i+1][n]*f
  jaw.rotation.x=sample(0);jaw.rotation.z=.042*sin(t*5)*sample(1)
  for(const obj of layers)obj.morphTargetInfluences[0]=sample(1)
  drops.count=0
  
  const ph=clamp(phase,0,131.99),tick=Math.floor(ph),frac=ph-tick
  let start=tick*840
  const read55=i=>(visc55[start+i]*(1-frac)+visc55[start+840+i]*frac)/512
  for(let j=0;j<14;j++){
   for(let l=0;l<15;l++,start+=4){
    q.set(read55(0),read55(1),read55(2))
    const r=read55(3)
    if(l<14&&r>.008){
     b.set(read55(4),read55(5),read55(6))
     cord(q,b,r,.79+.14*sin(l*.78+j+t*2))
    }else if(r>.008)blob(q.x,q.y,q.z,Math.min(.19,r),0,.052,0,.73)
   }
  }
  for(let j=0;j<(viewRed?204:48);j++){
   const k=j%2?1:-1,seed=sin(78.1*j+2),angle=j*2.4
   const age=(phase-77-13*sin(9*j)**2)/(13+10*cos(7*j)**2)
   if(age<0||age>=1)continue
   const u=age,r=(.045+.19*sin(4.2*j)**8)*(1-u*u)
   const x=2.53*k+u*(10*cos(angle)+k*3),y=-5.1+u*(14*sin(angle)+7)-12*u*u,z=8.5+seed*2+u*(10+7*seed)
   blob(x,y,z,r,.14*cos(angle),.19*(sin(angle)+.5-1.7*u),.17+.12*seed,1.08-.62*u)
  }
  for(let j=0;j<63;j++){
   const seed=sin(14.33*j),u=(phase-81-6*seed*seed)/11
   if(u<=0||u>=1)continue
   const ang=j*2.4,dx=cos(ang),dy=sin(ang),radius=.25+u*(3.5+seed)
   blob(dx*radius,-4.71+dy*radius+.91*u-u*u,6.3+u*(3+seed),(.026+.084*seed*seed)*(1-u),.11*dx,.12*dy,.094,.91-.45*u)
  }
  drops.instanceMatrix.needsUpdate=true;drops.instanceColor.needsUpdate=true
 }
}

function twin49(red49){
 const left49={};red49.free.visible=false
 for(const k of ['upper','lower','elbow']){left49[k]=red49[k].clone();red49.body.add(left49[k])}
 left49.punch=magmaFist(red49.body)
 for(const [k,g] of [[-1,red49.punch],[1,left49.punch]]){
  for(const o of [...g.children])if(o.isMesh&&!o.isInstancedMesh)g.remove(o)
  const m=mesh(g,geo52('Fist'),molten,0,0,0)
  m.rotation.x=PI/2;m.scale.set(-6*k,6,6)
  if(k===-1){
   const mat=molten.clone();mat.uniforms=molten.uniforms
   mat.fragmentShader=mat.fragmentShader.replace(')*3.1;',')*4.8;').replace('vec3 col=mix','vec3 col=mix').replace('gl_FragColor=vec4(col,1.);',`
    vec3 face=normalize(n);
    float occlusion=.52+.48*max(0.,dot(face,normalize(vec3(.35,.84,.61))));
    col*=occlusion;
    col+=vec3(.47,.16,.041)*pow(max(dot(face,normalize(normalize(v)+vec3(-.55,.67,.5))),0.),21.);
    gl_FragColor=vec4(col,1.);`)
   m.material=mat
  }
 }
 furnace65(red49);return left49
}
// Baked acting channels are sampled on course distance. Mouth keys use the
// playing audio element, so a delayed play or pause cannot advance a vowel.

function take65(rig,left,s,time,effect){
 const {pose,mouth,frames}=performance65
 const studio=viewRed
 const phase=studio?(time%4.6)/4.6:0
 const z=clamp(s-3168-(regular107()&&!studio?6.8*pass35(s,3261,3289,3290,3299):0),0,171.999),j=Math.floor(z)
 const frame=studio?phase*264:frames[j][1]+(frames[j+1][1]-frames[j][1])*(z-j)
 const i=Math.floor(frame),at=k=>pose[i][k]+(pose[i+1][k]-pose[i][k])*(frame-i)
 const {head,body,mantle}=rig
 const strain=at(18),heat=at(19),coil=at(16),drive=at(17)
 let line=studio?(frame<113?0:1):activeVoice===9?clips52.indexOf(tracks[9]):-1
 const t=studio?frame/30-(line===0?.337:3.905):audioEl.currentTime
 const keys=mouth[line]
 const u=clamp(t*60,0,155.999),n=Math.floor(u)
 const vowel=k=>keys&&t>=0&&t<2.6?keys[n][k]+(keys[n+1][k]-keys[n][k])*(u-n):0
 const jaw=vowel(0)
 body.rotation.set(at(0),at(1),at(2))
 head.rotation.set(at(3),at(4),at(5))
 mantle.rotation.x=.044+.34*drive+.09*coil+.038*sin(time*6)
 rig.plant(drive,coil)
 rig.express(time,strain,jaw)
 rig.lips65(strain,jaw,vowel(1),vowel(2))
 // Aim down toward the rider under the brim; suppress involuntary blinks on the two attack beats.
 const lock93=pass35(s,3170,3189,3290,3304)
 rig.orbit92.value.x*=1-.91*lock93
 rig.orbit92.value.z*=1-.81*lock93
 rig.orbit92.value.y=clamp(.23+.66*strain)
 const widen93=pass35(s,3253,3264,3282,3306)
 rig.reveal93(widen93)
 for(let k of [-1,1]){
  const {upper,lower,elbow,punch}=k<0?rig:left
  const a=k<0?6:11
  punch.position.set(k*at(a),at(a+1),at(a+2))
  punch.scale.setScalar(at(a+3))
  punch.rotation.set(at(a+4),-k*.13,-k*.28+.91*(at(a+3)-1)/2.22)
  lower.material=effect?molten:upper.material
  rigidArm(upper,lower,elbow,punch,V(k*14,18,1),V(k*(33+coil*4),1+coil*4,-9+drive*7),16.87,15.65)
 }
 rig.react50(time,Math.max(coil,drive),effect,left.punch)
 rig.cinders(time,effect?.22+.77*heat:0)
 rig.boil65(frame/30,effect?heat:0)
}
function furnace65(rig){
 const hand=rig.punch,base=hand.children.find(o=>o.isMesh&&!o.isInstancedMesh)
 const mat=base.material
 mat.uniforms={...mat.uniforms,pressure65:{value:0},beat65:{value:0}}
 mat.vertexShader='uniform float pressure65,beat65;\n'+mat.vertexShader.replace('vec4 p=modelViewMatrix*vec4(swollen,1.);',`
   float churn=sin(position.x*14.+beat65*6.)*sin(position.z*12.-beat65*7.+position.y*8.);
   swollen+=normal*pressure65*(.027*churn+.034*sin(position.y*6.+beat65*4.));
   vec4 p=modelViewMatrix*vec4(swollen,1.);`)
 mat.fragmentShader='uniform float pressure65,beat65;\n'+mat.fragmentShader.replace('vec3 face=normalize(n);',`
   float mantle65=mist(flow*1.86+vec2(beat65*.31,-beat65*.78));
   float channel65=1.-smoothstep(.008,.068,abs(mantle65-.5+.12*(a-.5)));
   float lava65=smoothstep(.395,.71,h+.23*pressure65-.18+.067*sin(beat65*6.));
   vec3 red65=mix(vec3(.016,.002,.003)+grit*.045,vec3(1.14,.015,.001),lava65);
   red65+=vec3(1.31,.285,.006)*pow(lava65,4.8)+vec3(1.8,.82,.054)*channel65*(.42+.56*seam);
   col=mix(col,red65,pressure65*.83);
   vec3 face=normalize(n);`)
 const droplets=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({roughness:.21,metalness:.29,emissive:0xa32301,emissiveIntensity:.42}),156)
 droplets.frustumCulled=false;droplets.visible=false;hand.add(droplets)
 const tr=new T.Object3D(),col=new T.Color(),axis=V(0,1,0),vel=V(),anchors=[]
 base.updateMatrix()
 for(let j=0;j<78;j++){
  const g=base.geometry,idx=(211*j+17)%g.attributes.position.count
  const p=V().fromBufferAttribute(g.attributes.position,idx).applyMatrix4(base.matrix)
  const normal=V().fromBufferAttribute(g.attributes.normal,idx).transformDirection(base.matrix)
  if(normal.dot(p)<0)normal.negate()
  anchors.push({p,normal})
 }
 function bead(p,r,v,h){
  if(r<.011)return
  tr.position.copy(p);tr.scale.set(r,r+v.length(),r);tr.quaternion.setFromUnitVectors(axis,v.normalize());tr.updateMatrix()
  droplets.setMatrixAt(droplets.count,tr.matrix)
  droplets.setColorAt(droplets.count++,col.setRGB(.19+1.53*h,.003+.48*h**4,.003+.023*h**5))
 }
 rig.boil65=(t,h)=>{
  mat.uniforms.pressure65.value=h;mat.uniforms.beat65.value=t
  droplets.visible=h>.12;droplets.count=0
  if(!droplets.visible)return
  for(let j=0;j<anchors.length;j++){
   const {p,normal}=anchors[j],a=2.4*j,phase=(t*(.93+.58*sin(a*7)**2)+j*.618)%1
   const size=(.18+.43*sin(11*a)**4)*h
   const r=size*Math.pow(Math.max(0,sin(PI*clamp(phase/.69))),.52)
   tr.position.copy(p).addScaledVector(normal,-.11+r*.52)
   bead(tr.position,r,vel.copy(normal).multiplyScalar(.042),.32+.59*phase)
   if(phase<.57)continue
   const f=(phase-.57)/.43
   tr.position.copy(p).addScaledVector(normal,(1.1+1.82*sin(a*3)**2)*f)
   tr.position.y+=f*(2.75-5.4*f);tr.position.z-=1.4*f*f
   bead(tr.position,size*.48*(1-f*f),vel.copy(normal).multiplyScalar(.15*h).addScaledVector(axis,.17-.57*f),1-.65*f)
  }
  droplets.instanceMatrix.needsUpdate=true
  if(droplets.instanceColor)droplets.instanceColor.needsUpdate=true
 }
}

function perform49(red49,left49,act,s,time,talk,effect=true){
 if(act===0)return take65(red49,left49,s,time,effect)
 red49.boil65(0,0);red49.lips65(0,0,0,0,true)
 const {head,body,mantle}=red49
  const volley=act===1
  const strike=act===0?3264:act===1?3556:3838
  const f=act===0&&!viewRed&&s>3248?(s<3299?-16+(s-3248)*14.68/51:Math.max(-1.32+(s-3299)*.64,s-3306)):s-strike,wind=pass35(f,-51,-19,-14,3),hit=pass35(f,-15,2,16,53)
  const rhythm=volley?pass35(f,-43,-15,34,61):0
  const clip=asset52().motion,frame=act*151+Math.max(0,Math.min(149.99,f+60)),i=Math.floor(frame)
  const at=n=>clip[i][n]+(clip[i+1][n]-clip[i][n])*(frame-i)
  body.rotation.set(at(0)*(act===0?.48:1),at(1),at(2))
  head.rotation.set(at(3)+.019*sin(4*time),at(4),at(5))
  mantle.rotation.x=.04+.34*hit+.068*sin(4*time)
  red49.plant(.74*hit,wind)
  if(volley){
   // Recoil follows each alternating cast and releases before the next hand launches.
   const beat=(s-3544)/9,side=Math.floor(beat)%2?-1:1
   const u=beat-Math.floor(beat)
   const kick=beat>=0&&beat<6?pass35(u,0,.24,.29,1):0
   body.rotation.x+=.044*kick
   body.rotation.z+=side*.062*kick
   head.rotation.z-=side*.035*kick
   mantle.rotation.x+=.08*kick
  }
  red49.express(time,Math.max(.39,hit,wind),Math.max(.94*talk,.88*bellRide(f-3,8)))
  if(!viewRed&&activeVoice===9&&!audioEl.paused&&!audioEl.ended&&clips52.indexOf(tracks[9])===(volley?2:3)){
   const [jaw,width,round]=acting99.pose(volley?123:124,audioEl.currentTime,1)
   red49.lips65(Math.max(.39,hit,wind),jaw,width,round)
  }
  for(let k of [-1,1]){
   const {upper,lower,elbow,punch}=k<0?red49:left49
   const j=k<0?6:11
   punch.position.set(k*at(j),at(j+1),at(j+2))
   const load54=k<0&&act===0&&effect?(viewRed?pass35(f,-28,-7,11,41):pass35(s,3235,3284,3306,3335)):0
   punch.scale.setScalar(at(j+3)*(1+1.23*load54))
   punch.rotation.set(at(j+4),-k*.13,-k*.28+.91*load54)
   lower.material=effect?molten:upper.material
   rigidArm(upper,lower,elbow,punch,V(k*14,18,1),V(k*(36-9*rhythm),1+6*rhythm,-9+19*rhythm),16.87,15.65)
  }
  red49.react50(time,Math.max(rhythm,wind,hit),effect,left49.punch)
  red49.cinders(time,effect?.45+.55*hit:0)
}

// Shared response for the ride, duel and inspection studio.
function furnace50(rig){
 const hands=[{value:new T.Vector4()},{value:new T.Vector4()}],chin={value:V()},brow={value:V()}
 const materials=new Set()
 rig.body.traverse(o=>{
  const m=o.material
  if(!m?.isMeshStandardMaterial||materials.has(m))return
  if(!m.userData.ink31 && !m.userData.surface49 && !m.vertexColors && ![0xf4bc56,0x363953,0x21716b].includes(m.color.getHex()))return
  materials.add(m)
  const skin=m.userData.ink31==='skin'
  const old=m.onBeforeCompile,key=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>key+'Furnace50'+skin
  m.onBeforeCompile=function(sh,r){
   old.call(this,sh,r)
   Object.assign(sh.uniforms,{palmA50:hands[0],palmB50:hands[1],chin50:chin,brow50:brow})
   sh.fragmentShader=`
    uniform vec4 palmA50,palmB50;
    uniform vec3 chin50,brow50;
    vec3 bounce50(vec4 lamp,vec3 view,vec3 n,vec3 base){
     vec3 d=(viewMatrix*vec4(lamp.xyz,1.)).xyz+view;
     float d2=max(dot(d,d),.001);
     vec3 l=d*inversesqrt(d2),v=normalize(view);
     float f=dot(n,l),wrap=clamp((f+.28)*.78,0.,1.);
     float spec=pow(max(0.,dot(n,normalize(v+l))),25.);
     float edge=pow(1.-clamp(dot(v,n),0.,1.),2.);
     vec3 radiant=vec3(1.,.157,.022)*(base+.085)*wrap;
     radiant+=vec3(1.,.336,.082)*(.18*spec+.13*edge*wrap);
     return radiant*(lamp.w*310./(124.+d2));
    }
   `+sh.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 neck50=(viewMatrix*vec4(chin50,1.)).xyz+vViewPosition;
    vec3 visor50=(viewMatrix*vec4(brow50,1.)).xyz+vViewPosition;
    float contact50=1.-.44*exp(-dot(neck50,neck50)*.03)-.28*exp(-dot(visor50,visor50)*.031);
    outgoingLight*=contact50;
    vec3 bounced50=bounce50(palmA50,vViewPosition,normal,diffuseColor.rgb)+bounce50(palmB50,vViewPosition,normal,diffuseColor.rgb);
    outgoingLight+=bounced50*${skin?'1.15':'.62'}*contact50;
    ${m.userData.surface49==='skin'?`
     float irisMask93=eyeBand92*cornea49*(1.-cover92);
     vec3 rim93=bounced50*min(1.,.32/max(.01,bounced50.r))*smoothstep(4.,7.,pupilD49)*.38;
     vec3 pupil93=iris49*(.68+.15*contact50)+rim93;
     outgoingLight=mix(outgoingLight,pupil93,irisMask93);
    ` : ''}
    #include <opaque_fragment>`)
  }
 }
 )
 // Two layers share a constrained mass grid, pinned along the shoulder seam.
 // One two-sided surface prevents lining poke-through at highly curved folds.
 const layers50=rig.mantle.children.filter(o=>o.geometry?.attributes.position.count===73*31)
 if(layers50.length===2){
  const [coat,lining]=layers50
  lining.visible=false
  const src=coat.material,m=src.clone()
  coat.material=m;m.side=T.DoubleSide;m.roughness=.92
  m.customProgramCacheKey=()=> 'JusticeWoven50'
  m.onBeforeCompile=function(sh,r){
   src.onBeforeCompile.call(this,sh,r)
   sh.vertexShader='varying vec2 uvHem50;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nuvHem50=uv;')
   sh.fragmentShader='varying vec2 uvHem50;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 panel50=uvHem50;
    float hem50=min(1.-panel50.y,min(panel50.x,1.-panel50.x)*1.43);
    float fold50=.82+.082*sin(panel50.x*65.+panel50.y*2.)+.065*cos(panel50.x*116.-panel50.y*6.);
    float piping50=1.-smoothstep(.001,.0035,abs(hem50-.012));
    vec3 dye50=gl_FrontFacing?vec3(1.):vec3(.056,.064,.123);
    outgoingLight*=mix(dye50,vec3(.78,.52,.23),.63*piping50)*fold50;
    #include <opaque_fragment>`)
  }
 }
 const sleeves50=[]
 rig.body.traverse(o=>{if(o.name==='looseSleeve50')sleeves50.push(o)})

 const panels=rig.mantle.children.filter(o=>o.geometry?.attributes.position.count===73*31&&o.visible).map(o=>{
  const g=o.geometry,a=g.attributes.position;a.setUsage(T.DynamicDrawUsage)
  return {g,a,rest:a.array.slice()}
 })
 const pts=[],links=[],delta=V(),drive=V(),pos=V();let oldStep=1/90
 if(panels.length)for(let j=0;j<=15;j++)for(let i=0;i<=18;i++){
  const n=pts.length,r=V().fromArray(panels[0].rest,3*(j*146+i*4))
  pts.push({r,p:r.clone(),prev:r.clone(),u:i/18-.5,v:j/15})
  function tie(m,k){links.push([pts[n],pts[m],r.distanceTo(pts[m].r),k])}
  if(i)tie(n-1,.87)
  if(j)tie(n-19,.97)
  if(j&&i)tie(n-20,.56)
  if(j&&i<18)tie(n-18,.55)
  if(j>=2)tie(n-38,.34)
 }
 let last=-99,previousYaw=0
 function wind(t,strength){
  if(t===last||!pts.length)return
  const reset=t<last||t-last>.18,dt=reset?1/60:Math.max(.001,t-last)
  const yaw=rig.body.rotation.y,twist=reset?0:clamp((yaw-previousYaw)/dt,-4,4)
  previousYaw=yaw;last=t
  for(let flap of sleeves50){
   const k=flap.parent.scale.x
   flap.rotation.set(.33-.37*pass35(me.s,3235,3262,3320,3340)+.29*strength+.14*sin(t*4.7+k)+.045*cos(9*t),.12+.1*sin(t*3.2),.35+.145*sin(t*4.3+1.32*k)+.15*strength-.52*pass35(me.s,3235,3262,3320,3340))
  }
  if(reset)for(const o of pts){o.p.copy(o.r);o.prev.copy(o.r)}
  const steps=reset?12:Math.min(12,Math.ceil(dt*75)),step=reset?1/90:dt/steps
  for(let sub=0;sub<steps;sub++){
   const now=t-(steps-1-sub)*step
   for(const {p,prev,r,u,v} of pts){
    if(!v)continue
    const phase=now*5.1-v*6.2+u*3.8,wave=sin(phase)+.5*cos(phase*1.77+u*8)
    const edge=u*u*4,pressure=(.59+strength)*v
    drive.set((wave*4.2+2.7*cos(now*2.8-v*4)+u*18-twist*2.6)*pressure,
      v*(3+strength*6+edge*3+2*wave),-(6+strength*6+wave*5+edge*4)*v)
    delta.subVectors(p,prev).multiplyScalar(Math.exp(-step*8)*(reset?1:step/oldStep))
    prev.copy(p);drive.add(r).sub(p)
    p.add(delta).addScaledVector(drive,step*step*105)
   }
   oldStep=step;for(let j=0;j<3;j++)for(const [a,b,length,k] of links){
    delta.subVectors(a.p,b.p)
    delta.multiplyScalar((1-length/Math.max(.001,delta.length()))*k*(b.v?.5:1))
    a.p.sub(delta);if(b.v)b.p.add(delta)
   }
  }
  for(let y=1;y<=30;y++)for(let x=0;x<=72;x++){
   const ix=Math.min(17,x>>2),iy=Math.min(14,y>>1),u=x/4-ix,v=y/2-iy,n=19*iy+ix
   pos.set(0,0,0)
   for(let j=0;j<4;j++){
    const item=pts[n+(j&1)+(j>>1)*19]
    pos.addScaledVector(delta.subVectors(item.p,item.r),((j&1)?u:1-u)*(j>1?v:1-v))
   }
   const i=y*73+x
   for(const {a,rest} of panels)a.setXYZ(i,rest[i*3]+pos.x,rest[i*3+1]+pos.y,rest[i*3+2]+pos.z)
  }
  const flutter70=rig.drive70?.(me.s,t);for(const {g,a} of panels){flutter70?.(a.array);a.needsUpdate=true;g.computeVertexNormals()}
 }
 rig.react50=(t,strength,on,left)=>{
  rig.lightWeight69=strength
  wind(t,strength)
  rig.head.localToWorld(chin.value.set(0,-9,5));rig.head.localToWorld(brow.value.set(0,2.8,8))
  for(let i=0;i<2;i++){
   const hand=i?left:rig.punch
   const lamp=hands[i].value
   if(!hand||!on){lamp.w=0;continue}
   hand.getWorldPosition(pos)
   lamp.set(pos.x,pos.y+2,pos.z+1,(2.4+strength*.77)*hand.scale.x*(.93+.093*sin(t*19+i)+.058*sin(43*t+i)))
  }
 }
}

function detail49(rig){
 const obj={},mat49=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.74});
 const decode=(data,Type)=>new Type(decode127(data).buffer)
 for(const [name,anchor,coords,idx,cl,shout] of ASSET("bones-0")){
  let g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(Float32Array.from(decode(coords,Int16Array),x=>x/1024),3))
  g.setIndex(new T.BufferAttribute(decode(idx,Uint16Array),1))
  g.setAttribute('color',new T.BufferAttribute(Float32Array.from(decode(cl,Uint8Array),x=>(x/255)**2.2),3))
  if(shout)g.morphAttributes.position=[new T.BufferAttribute(Float32Array.from(decode(shout,Int16Array),x=>x/1024),3)]
  g.computeVertexNormals()
  const part=new T.Mesh(g,mat49);part.name=name;obj[name]=part
  ;(anchor==='Head'?rig.head:rig.body).add(part)
 }
 // Attach to the actual lit tip so wind and jaw motion have one origin.
 const cigar=rig.head.children.find(o=>o.isGroup&&Math.abs(o.position.x+2.34)<.001)
 const live={value:0},dust=new T.ShaderMaterial({
  uniforms:{tick:live},transparent:true,depthWrite:false,
  vertexShader:`uniform float tick;varying vec2 coord;varying float fade;varying float kind;
  void main(){
   float j=float(gl_InstanceID);kind=step(31.5,j)+step(42.5,j);
   float u=fract(j*.6180339+tick*(kind<.5?.56:1.12)+.13);
   vec3 p=vec3(0.);
   float rad=1.;
   if(kind<.5){
    float v=tick*1.6-7.*u;
    p=vec3(-2.3*u*u+.85*sin(v)*u,7.5*u,.35*cos(.7*v)*u);
    rad=.24+1.18*u;fade=.19*smoothstep(0.,.11,u)*(1.-smoothstep(.08,1.,u));
   }else if(kind<1.5){
    p=vec3(u*(-1.5+1.65*sin(j*7.3)),u*(1.5+2.*sin(j*1.1)),u*cos(j*1.13));
    rad=.055+.025*sin(j);fade=.93*(1.-u);
   }else{rad=1.12+.19*sin(7.*tick);fade=.67+.16*sin(11.*tick);}
   vec4 a=modelViewMatrix*vec4(p,1.);
   a.xy+=position.xy*rad*length(modelMatrix[0].xyz);
   coord=uv*2.-1.;gl_Position=projectionMatrix*a;
  }`,
  fragmentShader:`varying vec2 coord;varying float fade;varying float kind;
  void main(){float d=length(coord);
    float f=(1.-smoothstep(.04,1.,d))*fade;
    gl_FragColor=vec4(kind<.5?vec3(.56,.59,.63):mix(vec3(1.,.1,.001),vec3(1.,.69,.036),1.-smoothstep(0.,.58,d)),f);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`
 })
 if(cigar){
  const wisps=new T.InstancedMesh(new T.PlaneGeometry(2,2),dust,44)
  cigar.add(wisps);wisps.position.set(-6.75,-.66,4.78).setLength(8.13);wisps.frustumCulled=false
 }
 const prev=rig.express
 function delta65(o,key){
  const g=o.geometry,delta=decode(performance65[key],Int16Array)
  const pos=g.attributes.position.array
  if(delta.length!==pos.length)throw Error('Shape topology '+key)
  const attrs=g.morphAttributes.position||(g.morphAttributes.position=[])
  attrs.push(new T.BufferAttribute(Float32Array.from(pos,(v,i)=>v+delta[i]/4096),3))
  o.updateMorphTargets()
 }
 
 const openJaw=new T.BufferAttribute(Float32Array.from(decode(performance65.opening,Int16Array),x=>x/1024),3)
 obj.Clench.geometry.morphAttributes.position.push(openJaw)
 obj.Clench.updateMorphTargets()
 {
  const g=obj.Clench.geometry,c=g.attributes.color,p=g.attributes.position
  if(c)for(let i=0;i<p.count;i++){
   if(c.getZ(i)<.32||c.getY(i)<.48)continue
   const x=p.getX(i),seam=Math.pow(.5+.5*Math.cos(8.1*x+.28*Math.sin(x*3)),8),shade=.97-.19*seam-.08*Math.min(1,x*x/7)
   c.setXYZ(i,c.getX(i)*shade,c.getY(i)*shade,c.getZ(i)*shade*.97)
  }
 }
 
 delta65(obj.Clench,'rd');delta65(obj.Clench,'wd');delta65(obj.Brow,'gd')
 const teeth93=obj.Clench.geometry
 if(teeth93.attributes.position.count===751){
  const tone=teeth93.attributes.color
  for(let i=129;i<529;i++){
   const n=(i-129)%40,upper=n>=20,col=Math.floor((n%20)/4),v=n%4
   const edge=upper?3-v:v,outer=Math.abs(col-2)/2
   const k=(edge===3?.78:edge===0?.84:1)*(1-.152*outer**3)*(upper?1:.82)
   tone.setXYZ(i,tone.getX(i)*k,tone.getY(i)*k,tone.getZ(i)*k)
   for(const pos of [teeth93.attributes.position,...teeth93.morphAttributes.position]){
    const x=pos.getX(i),lip=Math.min(1,Math.abs(x)/3.59)
    const gap=(edge===3?.011+.021*lip+.009*outer**3:edge===2?.006:0)
    pos.setXYZ(i,x,pos.getY(i)+(upper?1:-1)*gap,pos.getZ(i)+.016*(1-outer**2)-.029*outer**2-.012*(edge===0||edge===3?1:0))
   }
  }
  teeth93.computeVertexNormals()
 }
 rig.lips65=(t,j,r,w,off=false)=>{
  if(cigar)cigar.visible=off
  obj.Brow.morphTargetInfluences[0]=.39*t
  if(!off)obj.Clench.morphTargetInfluences[0]=0
  obj.Clench.morphTargetInfluences[1]=j
  obj.Clench.morphTargetInfluences[2]=r*.84
  obj.Clench.morphTargetInfluences[3]=w
  obj.Clench.position.z=off?0:.075+.07*j
  obj.Furrows.position.y=-.13*j
 }
 rig.reveal93=amount=>{obj.Brow.position.y+=.093*amount};rig.express=(t,strain,voice)=>{
  rig.lips65(0,0,0,0,true);prev(t,strain,voice);live.value=t
  const active=clamp(strain*.9+.22),speak=clamp(voice)
  rig.orbit92.value.set(blink92(t,2.3),active,scan92(t+.85))
  obj.Brow.position.set(0,.116-.025*active,.14*active)
  obj.Clench.morphTargetInfluences[0]=speak
  obj.Clench.position.y=-.24*speak
  rig.teeth.visible=false
  rig.lips.visible=false
 }
 surface49(rig);furnace50(rig);return rig
}
function surface49(rig){
 const layer=(m,key,snippet)=>{
  if(!m||m.userData.surface49)return;
  m.userData.surface49=key;
  const old=m.onBeforeCompile
  m.customProgramCacheKey=()=> 'Admiral87'+key
  m.onBeforeCompile=function(sh,renderer){
   old.call(this,sh,renderer)
   if(key==='skin'){sh.uniforms.orbit92=rig.orbit92;sh.uniforms.gaze87=rig.gaze87;sh.fragmentShader='uniform vec3 orbit92;uniform vec2 gaze87;\n'+sh.fragmentShader}
   sh.vertexShader='varying vec3 tailor49;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntailor49=position;')
   sh.fragmentShader='varying vec3 tailor49;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',snippet+'\n#include <opaque_fragment>')
  }
 }
 rig.gaze87={value:new T.Vector2()};rig.orbit92={value:new T.Vector3()}
 const dermis=rig.head.children.find(o=>o.geometry?.attributes.position.count===9801)?.material
 const red=rig.body.children.find(o=>o.geometry?.attributes.position.count===451)?.material
 layer(dermis,'skin',`
 vec3 p49=tailor49;
 float temple49=abs(p49.x),face49=smoothstep(1.5,4.,p49.z);
 float cheek49=exp(-dot((vec2(temple49,p49.y)-vec2(3.36,-1.62))*vec2(.55,.71),(vec2(temple49,p49.y)-vec2(3.36,-1.62))*vec2(.55,.71)));
 float orbital49=smoothstep(-.55,1.42,p49.y);
 float skinMask65=smoothstep(.83,1.6,temple49)*(1.-smoothstep(-.65,.06,p49.y))*face49;
 float fold65=abs(temple49-1.76+.76*(p49.y+2.3));
 float muscle65=exp(-fold65*6.4)*smoothstep(-5.,-3.7,p49.y);
 vec3 spec65=normalize(normalize(vViewPosition)+normalize(vec3(-.65,.43,.73)));
 float perspire65=pow(clamp(dot(normal,spec65),0.,1.),37.);
 outgoingLight*=1.-skinMask65*(.31*muscle65+.105*cheek49);
 outgoingLight+=skinMask65*vec3(.32,.165,.072)*perspire65;

 float beard49=smoothstep(5.26,7.65,-p49.y+.43*temple49);
 vec3 px49=floor(p49*16.);
 float speck49=fract(52.982*fract(dot(px49,vec3(.06711056,.00583715,.11731))))-.5;
 float fall49=1.-smoothstep(.07,.15,length(fwidth(p49)));
 vec3 warm49=vec3(1.04,.92,.86)*(1.-.21*orbital49);
 warm49+=vec3(.09,-.08,-.058)*cheek49;
 warm49+=vec3(-.17,-.10,-.002)*beard49;
 outgoingLight*=mix(vec3(1.),warm49+.16*fall49*speck49*(.5+beard49),face49);
 outgoingLight+=vec3(.072,.024,.011)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 vec2 id49=vec2(abs(vMapUv.x-.5),.5-vMapUv.y)*512.;
 
 vec2 pupil49=id49-vec2(61.,-15.13)-(gaze87+vec2(3.7*orbit92.z,1.95*orbit92.y))*vec2(sign(vMapUv.x-.5),1.);
 float pupilD49=length(pupil49*vec2(1.,.94));
 float cornea49=1.-smoothstep(7.05,8.26,pupilD49);
 float lens49=exp(-pow(abs(pupilD49-4.54),2.)*.71)*(.52+.48*sin(atan(pupil49.x,pupil49.y)*19.));
 vec3 iris49=mix(vec3(.013,.007,.009),vec3(.20,.089,.024),.84*lens49);
 vec2 sun49=pupil49-vec2(-2.32*sign(vMapUv.x-.5),-.64);
 iris49+=vec3(1.21,.99,.77)*exp(-dot(sun49,sun49)*.334);
 iris49+=vec3(.28,.17,.12)*exp(-dot(pupil49-vec2(2.8,2.16),pupil49-vec2(2.8,2.16))*.6);
 
 float glint91=pow(max(0.,dot(reflect(-normalize(vViewPosition),normal),normalize(vec3(-.31,.45,.89)))),19.);
 iris49+=vec3(.17,.143,.1)*glint91*cornea49;
 iris49*=.85+.15*smoothstep(-5.,1.,pupil49.y);
 
 float eyeX92=clamp((id49.x-24.)/84.,0.,1.);
 float bottom92=-11.+16.*eyeX92-17.*eyeX92*eyeX92;
 float upper92=-11.-19.*eyeX92+3.*eyeX92*eyeX92;
 float lid92=mix(upper92,bottom92,clamp(orbit92.x+.064*orbit92.y+.031*sign(vMapUv.x-.5)*orbit92.y,0.,1.));
 float eyeBand92=smoothstep(21.,28.,id49.x)*(1.-smoothstep(105.,111.,id49.x))*smoothstep(upper92-3.,upper92,id49.y)*(1.-smoothstep(bottom92,bottom92+2.,id49.y))*face49;
 float cover92=1.-smoothstep(lid92-.6,lid92+.84,id49.y);
 float shade92=1.-smoothstep(lid92,lid92+6.,id49.y);
 outgoingLight=mix(outgoingLight,iris49,cornea49*eyeBand92);
 vec2 drop97=pupil49-vec2(3.,2.)-normalize(vViewPosition).xy*3.5;
 outgoingLight+=eyeBand92*vec3(.34,.43,.49)*(.73*exp(-dot(drop97,drop97)*.47)+.47*exp(-abs(id49.y-bottom92+1.)*1.4));
 outgoingLight*=1.-eyeBand92*shade92*.34;
 outgoingLight*=1.-.24*eyeBand92*exp(-abs(lid92-id49.y)*.39);
 outgoingLight+=vec3(.08,.057,.045)*eyeBand92*exp(-abs(bottom92-id49.y)*.8);
 vec3 lidColor92=vec3(.208,.082,.044)*(.55+.64*smoothstep(upper92,bottom92+1.,id49.y));
 lidColor92*=1.-.77*exp(-abs(id49.y-lid92)*.52);
 outgoingLight=mix(outgoingLight,lidColor92,cover92*eyeBand92);
 `)
 rig.body.traverse(o=>{
  const m=o.material
  if(!m?.isMeshStandardMaterial||m.userData.surface49)return
  const shade=m.color.getHex()
  if(shade!==0xb12932&&shade!==0x4f1120)return
  m.roughness=.59
  layer(m,'silk',`
   float edge49=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
   float weave49=1.-smoothstep(.033,.125,length(fwidth(tailor49)));
   float stitch49=sin(28.*tailor49.y+17.*tailor49.x)*sin(17.*tailor49.x-12.*tailor49.y);
   float fold49=.94+.06*sin(.87*tailor49.x-.53*tailor49.y);
   outgoingLight*=fold49+.13*stitch49*weave49;
   outgoingLight+=vec3(.146,.033,.028)*edge49;
  `)
 })
 layer(red,'suit',`
 float f49=1.-smoothstep(.021,.113,length(fwidth(tailor49)));
 
#ifdef OPEN_COLLAR96
float gate96=clamp((tailor49.y-8.95)/13.8,0.,1.);if(tailor49.z>1.8&&abs(tailor49.x)<4.8*gate96)discard;
#endif
float thread49=sin(tailor49.x*24.+tailor49.z*18.+tailor49.y*7.)*sin(tailor49.y*21.);
 float nap49=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 outgoingLight=outgoingLight*vec3(1.12,.91,.88)*(1.+.18*f49*thread49)+vec3(.081,.028,.017)*nap49;
 `)
}

// Four naval hulls broken at the keel. All transforms use course distance so replay and jumps agree.
// World-space swept contacts. The untouched fragments still follow their Bullet tracks.
