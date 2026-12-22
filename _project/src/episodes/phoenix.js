const front35=(()=>{
 const root=new T.Group();root.userData.reflectionSkip35=true;scene.add(root)
 const pos=new T.Object3D(),color=new T.Color()
 function bank(g,m,n){const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(o);return o}
 const ice=bank(new T.OctahedronGeometry(1),new T.MeshStandardMaterial({roughness:.19,metalness:.18,flatShading:true}),160)
 const light=bank(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending}),220)
 const fog=bank(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:cloudMap,transparent:true,depthWrite:false,opacity:.32,side:T.DoubleSide}),54)
 const ring=bank(new T.RingGeometry(.91,1,48),new T.MeshBasicMaterial({transparent:true,opacity:.48,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false}),10)
 function put(b,p,x,y,z,c,rx=0,ry=0,rz=0){
 if(b.count>=b.instanceMatrix.count)return
 pos.position.copy(p);pos.scale.set(x,y,z);pos.rotation.set(rx,ry,rz);if(b===fog)pos.quaternion.copy(cam.quaternion)
 pos.updateMatrix();b.setMatrixAt(b.count,pos.matrix);b.setColorAt(b.count++,color.setHex(c))
 }
 function burst(z,x,age,id){
 if(age<0||age>1)return
 const base=road(z,x,.21),fade=Math.sin(PI*age),r=.61+age*24
 put(ring,base,r,r,1,0x84edff,-PI*.5)
 for(let i=0;i<19;i++){
 let a=2.4*i+id,d=(3+9*sin(i*11)**2)*age,sz=.07+.26*cos(i*17)**2
 let p=base.clone().add(V(d*cos(a),(.2+7*age+6*fade)*(1+.63*sin(i)),d*sin(a)))
 put(ice,p,sz*fade,sz*(1.5+3*sin(i)**2)*fade,sz*fade,i%3?0x85e0ff:0xf1ffff,age*12+i,a,age*6)
 if(i<7){
 const v=.38+age*12
 put(fog,base.clone().add(V(.56*r*cos(a),age*(2+5*sin(i)**2),r*.37*sin(a))),v,v,1,0xbeefff)
 }}
 }
 return s=>{
 root.visible=s>0&&s<4200;if(!root.visible)return
 for(let b of root.children)b.count=0
 const air=flying34&&s>89&&s<396
 if(air){
 for(let j=0;j<7;j++){
 let z=306+j*5.5,x=(j%2?1:-1)*(2.7+.77*j),u=hill((s-z+10)/18),h=u*(8+18*sin(j*7.8)**2)
 if(h<.01||z<s-41)continue
 let p=road(z,x,h*.36)
 put(ice,p,1.3*u,h*.75,1.62*u,0x55c9ff,.36,j*.19,(j%2?1:-1)*.42)
 put(light,p,.52*u,h*.77,.45*u,0x63eaff,.36,j*.19,(j%2?1:-1)*.42)
 burst(z,x,(s-z+5)/47,j)
 }
 const ramp=pass35(s,104,130,304,343)
 for(let i=0;i<32;i++){
 let f=(i*.618+time*.91)%1,k=i%2?1:-1
 const d=1+(1-f)*44,w=sin(f*PI)*ramp
 put(light,road(s+d,flight34(s+d,4)+k*(1.85+5*sin(i)**2),.19+.09*sin(i)),.039*w,.045*w,1.86*w,0xa8ecff,0,-yaw(s+d))
 }
 }
 for(let i=0;i<10;i++){
 let z=Math.floor(s/27)*27+27*i,k=i%2?1:-1;
 if(z<38||z>4175)continue
 k=Math.sin(z*3.71)>0?1:-1
 let t=(time*.43+z*1.731)%1,x=k*(14.8+1.1*sin(z))
 const warm=z>1700||i%3===0
 for(let j=0;j<10;j++){
 let a=j*2.4,r=t*(4+sin(z+j)*3.6)
 const p=road(z+r*cos(a),x+r*sin(a),.42+Math.max(0,t*(20+9*sin(a))-24*t*t))
 let b=(1-t)*.16
 put(light,p,b,3.15*b,b,warm?0xff982d:0xb3efff,a*.28,0,-k*1.62*t)
 }
 const sz=sin(t*PI)*(3+8*t)
 put(fog,road(z,x,1.2+4*t),sz,sz,1,warm?0xffad6a:0xc6edff)
 }
 for(let b of root.children){b.visible=b.count>0;b.instanceMatrix.needsUpdate=true;if(b.instanceColor)b.instanceColor.needsUpdate=true}
 }
})();

const front34=(()=>{
 const root=new T.Group(),dummy=new T.Object3D(),color=new T.Color();scene.add(root)
 function bank(geo,mat,count){
 const b=new T.InstancedMesh(geo,mat,count);b.frustumCulled=false;root.add(b);b.instanceMatrix.setUsage(T.DynamicDrawUsage);return b
 }
 const clock={value:0},smoke=bank(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
 transparent:true,depthWrite:false,uniforms:{clock},vertexShader:`
 uniform float clock; varying vec2 v; varying float seed;
 void main(){v=uv*2.-1.;seed=instanceMatrix[3].z*.42;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*p;}`,
 fragmentShader:`uniform float clock;varying vec2 v;varying float seed;
 float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,213.3)))*6741.2);}
 float n(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);}
 void main(){vec2 p=v*3.+seed-vec2(.12,.33)*clock;float f=.6*n(p)+.3*n(p*2.3)+.1*n(p*5.);
 float a=(1.-smoothstep(.13,.91,length(v)+.53*(.5-f)))*.49;
 gl_FragColor=vec4(mix(vec3(.038,.055,.086),vec3(.46,.405,.346),clamp(.73*f+.31*v.y,0.,1.)),a);
 #include <colorspace_fragment>
 }`}),36)
 const shard=bank(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false}),240)
 const flags=bank(new T.PlaneGeometry(6,3,12,5),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.78}),12)
 flags.material.onBeforeCompile=sh=>{sh.uniforms.waveTime=clock;sh.vertexShader='uniform float waveTime;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.z+=uv.x*(.69*sin(9.*uv.x+uv.y*2.+waveTime*5.+instanceMatrix[3].z)+.28*sin(16.*uv.x-waveTime*3.));transformed.y+=uv.x*(.32*sin(waveTime*4.+uv.x*6.)-.53);')}
 const mast=bank(new T.CylinderGeometry(.067,.14,1,7),new T.MeshStandardMaterial({color:0x504135}),12)
 function put(b,p,w,h,d,c,r=0,a=0){
 if(b.count>=b.instanceMatrix.count)return;
 dummy.position.copy(p);dummy.rotation.set(r,a,0);dummy.scale.set(w,h,d);dummy.updateMatrix();b.setMatrixAt(b.count,dummy.matrix);if(c)b.setColorAt(b.count,color.setHex(c));b.count++}
 return s=>{
 root.visible=s>=0;if(!root.visible)return;clock.value=time;
 for(const b of root.children)b.count=0;
 for(let j=Math.floor(s/41);j<=Math.floor(s/41)+8;j++){
 let z=j*41+12,k=j%2?1:-1,x=k*(19+5*sin(j*7)**2),y=9+3*cos(j*5);
 put(mast,road(z,x,y*.5),1,y,1);put(flags,road(z,x+k*2.94,y-1.55),1,1,1,k>0?0xe2eaf4:0x491925,0,k>0?.15:PI-.17)
 if(j%3===1)continue;
 for(let i=0;i<5;i++){
 let u=(time*.135+i*.2+j*.37)%1,r=(6+22*u)*sin(PI*u)**.55;
 put(smoke,road(z,x+k*(9+5*u+3*sin(6*u+j)),1+u*28),r,r,r)}
 for(let i=0;i<10;i++){
 let u=(time*.54+i*.1)%1;
 put(shard,road(z+i*.32,x+k*(8+3*cos(i*7+u)),.3+u*u*9),.24*(1-u),.76*(1-u),.19,0xff7427,.25)}
 }
 for(let j=Math.floor((s+26)/83)-1;j<=Math.floor((s+26)/83);j++){
 let u=(s+26-83*j)/63;if(u<0||u>1)continue;
 let k=j%2?1:-1;
 for(let i=0;i<16;i++){let t=u-i*.006;if(t<0)continue;
 let a=1-i/16;put(shard,road(j*83+21-9*t,k*(36-64*t),6+12*sin(PI*t)),.48*a,.48*a,.48*a,i?0xff731b:0xffefae)}
 }
 for(let j=0;j<(phoneMode?47:100);j++){
 let f=(j*.618+time*.11)%1;
 put(shard,road(s+f*73,14*sin(j*35+time*.23),.35+11*sin(j*17+time*.23)**2),.028,.058,.12,s<1800?0xa8edff:0xffb452,j)
 }
 for(const b of root.children){b.instanceMatrix.needsUpdate=true;if(b.instanceColor)b.instanceColor.needsUpdate=true}
 }
})();

let skyCamera41;// The quarterdeck and the fly-through use the same offshore origin.
// The jaws, flight lens and hot bore share one moving coordinate frame.
// The head of the pheasant and the front of the flame converge on a fixed point at sea.
const crossing44=(()=>{
 const root=group(scene),lens=new T.PerspectiveCamera(),hit=V(-126,23,-722)
 root.visible=false
 const nodes=[[535,-12,43,637],[573,-73,53,607],[600,-129,21,637],[617,-143,13,659],[636,-122,26,680],[652,-130,20,700],[667,-126,23,722],[682,-123,46,744],[703,-103,103,761],[722,-70,109,757],[748,-40,62,743],[786,-4,35,775]]
 function path(s){
 let i=1;while(i<nodes.length-1&&nodes[i][0]<s)i++
 const a=nodes[Math.max(0,i-2)],b=nodes[i-1],c=nodes[i],d=nodes[Math.min(nodes.length-1,i+1)],n=c[0]-b[0],u=clamp((s-b[0])/n),h=hill(u)
 const axis=j=>b[j]+(c[j]-b[j])*h+n*u*(1-u)*((1-u)*(c[j]-a[j])/(c[0]-a[0])-u*(d[j]-b[j])/(d[0]-b[0]))
 return V(axis(1),axis(2),-axis(3))
 }
 const shards=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial(),420),obj=new T.Object3D(),color=new T.Color()
 root.add(shards);shards.frustumCulled=false
 for(let i=0;i<420;i++)shards.setColorAt(i,color.setHex([0x88eaff,0xffb020,0xe6ffff,0xff5312][i%4]))
 const flames=[]
 for(let i=0;i<26;i++)flames.push(mesh(root,bulb,fireMat))
 const flash=group(root)
 gleam(flash,0,0,0,0xffdf95,39,33)
 gleam(flash,0,0,1,0xbaffff,66,9)
 flash.position.copy(hit)
 function run(s,on){
 root.visible=on&&s>545&&s<768
 if(!root.visible)return
 const h=(a,b)=>hill((s-a)/(b-a)),b=(a,w)=>Math.exp(-(((s-a)/w)**2)),w=pass35(s,550,591,721,768)
 const approach=h(601,652),split=h(653,681),burn=pass35(s,567,604,680,715)
 const eye=path(s),aim=path(s+13)
 aim.z=Math.min(eye.z-13,aim.z)
 aim.y=eye.y+.73*(aim.y-eye.y)+2
 const center=path(s+27).lerp(hit,h(609,650))
 const ice=center.clone().add(V(-33+11*approach-21*split,6*sin((s-580)*.065)*(1-approach)+4*split,-8*(1-approach)))
 const sun=center.clone().add(V(29-14*approach+23*split,4*cos(s*.11)*(1-approach)-3*split,1))
 const release=h(547,593)
 bird.position.lerp(ice,release);bird.rotation.order='YXZ'
 bird.rotation.y+=release*(.64+.87*approach-.42*split-bird.rotation.y)
 bird.rotation.z+=release*(.35*sin(s*.095)-bird.rotation.z)
 bird.scale.setScalar(1.6+approach*.38+.43*split)
 sunball.position.lerp(sun,h(587,612));sunball.scale.setScalar(.03+burn*(9+4.5*approach))
 const base=sunball.position
 for(let i=0;i<flames.length;i++){
 const f=i/26,angle=2.4*i+time*3,r=5+7*f
 const p=flames[i]
 p.position.copy(base).add(V(f*47,cos(angle)*r+f*f*16,sin(angle)*r-14*f))
 p.rotation.set(0,.27,-1.37+f*.56)
 p.scale.set(4.5-2*f,13+6*sin(i*7+time*5),4.3-1.5*f).multiplyScalar(burn)
 }
 clash.position.copy(hit);for(const o of embers)o.material.opacity*=.48;clash.rotation.y=0
 if(pressureFront.visible&&s>=652&&s<704){pressureFront.position.copy(hit);pressureFront.rotation.y=0}
 flash.scale.setScalar(.001+b(654,4)+.6*b(664,4))
 shards.count=0
 for(let i=0;i<420;i++){
 const k=i%2?1:-1,u=(i*.618+time*.78)%1,angle=i*2.4
 const f=(s-651-(i%11)*.88)/47
 let r=.14+.15*sin(i)**2
 if(i<224){
 if(f<=0||f>=1)continue
 const radius=3+Math.sqrt(f)*(15+19*sin(i*41)**2)
 obj.position.copy(hit).add(V(radius*cos(angle),radius*sin(angle)+f*34,(-16+42*sin(i*11))*f))
 r*=1.7*sin(PI*f)**.5
 }else{
 const dist=pass35(s,590,632,692,731)
 if(!dist)continue
 obj.position.copy(path(s+u*19)).add(V(k*(3+8*sin(i*11)**2),9*sin(angle+u*3),1))
 r*=dist*sin(u*PI)*.63
 }
 obj.scale.set(r,r*.7,r*(i<224?4:12));obj.rotation.set(i<224?angle:0,i<224?i:0,time+i)
 obj.updateMatrix();shards.setMatrixAt(shards.count++,obj.matrix)
 }
 shards.instanceMatrix.needsUpdate=true
 aim.lerp(center.clone().add(V(-6,0,0)),.82*pass35(s,573,600,637,649))
 aim.lerp(hit,pass35(s,637,651,655,665))
 aim.lerp(road(801,0,25),h(696,735))
 eye.y+=.26*b(664,5)*sin(time*73)
 lens.position.copy(eye);lens.lookAt(aim)
 lens.rotateZ(.39*b(583,17)-.52*b(617,11)+.43*b(637,10)-.14*b(652,7)+.56*b(682,13)-.52*b(714,19)+.16*b(745,14))
 cam.position.lerp(eye,w);cam.quaternion.slerp(lens.quaternion,w)
 cam.fov+=w*(89+8*b(609,18)-11*b(650,9)+16*b(675,13)+14*hill((1.27-cam.aspect)/.7)-cam.fov)
 flightBlend*=1-.94*w
 if(s>582&&s<743)zoneLabel.innerText=s<651?'페잔트 백 × 경화염　 /　 공중전':s<671?'얼음과 불꽃　 /　 충돌':'충격파 돌파　 /　 급상승'
 }
 primer39.add(root)
 return {run}
})()

// Shared contact in world space. Both beak and snout end at the same point.
function impact100(host,wing,dog){
 const data=ASSET("wing-0")
 const decode=(s,C=Float32Array)=>new C(decode127(s).buffer)
 const clock={value:0},flash={value:0}
 const feather=new T.BufferGeometry()
 feather.setAttribute('position',new T.BufferAttribute(decode(data.wing[0]),3))
 feather.setAttribute('barb',new T.BufferAttribute(decode(data.wing[2]),4))
 feather.setIndex(new T.BufferAttribute(decode(data.wing[1],Uint16Array),1));feather.computeVertexNormals()
 const frost=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{tm:clock,hit:flash},vertexShader:`
 attribute vec4 barb;varying vec4 uvp;varying vec3 N,E;uniform float tm;
 void main(){
  uvp=barb;
  vec3 p=position;
  float u=barb.x,t=tm*6.-2.5*u+.65*barb.z;
  p.y+=u*u*(1.3+.65*sin(6.*barb.z))*(.65*sin(t)+.22*cos(t*2.13+barb.z*5.));
  p.z-=.82*u*u*sin(t+.7);
  vec4 e=modelViewMatrix*vec4(p,1.);
  N=normalMatrix*normal;E=-e.xyz;gl_Position=projectionMatrix*e;
 }`,fragmentShader:`
 varying vec4 uvp;varying vec3 N,E;uniform float tm,hit;
 void main(){
  float d=abs(uvp.y),u=uvp.x;
  float fibre=42.*u-4.5*d+.8*sin(4.*u+uvp.z*6.)+uvp.z*8.;
  float rib=1.-smoothstep(.021,.096,d),graze=1.-abs(dot(normalize(N),normalize(E)));
  float stria=sin(fibre*6.283)*(1.-smoothstep(.28,.93,fwidth(fibre)));
  float edge=smoothstep(.79,1.,d);
  float shine=pow(max(0.,cos(8.*u+uvp.z*2.-tm*3.)),10.);
  vec3 color=mix(vec3(.011,.088,.19),vec3(.25,.79,1.12),.19+.62*u+.16*uvp.w+.08*uvp.z);
  color*=.57+.32*abs(normalize(N).y)+.13*stria;
  color+=vec3(.5,.83,1.)*(.44*edge+.45*rib+.15*shine+.51*pow(graze,3.));
  color+=hit*vec3(1.,.43,.17)*(.28+edge*.64);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`})
 for(const [k,o] of [...wing,...wings,...wings.map(([k,p])=>[k,iceberg.children[bird.children.indexOf(p)]])]){
  o.clear()
  const surface=mesh(o,feather,frost);surface.scale.x=k
 }
 // Preserve the baked snarl while transferring the Blender relief to both key positions.
 const parts=new Map(Object.keys(data).filter(k=>!['ice','wing'].includes(k)).map(k=>[geo52(k),k]))
 dog.traverse(o=>{
  const key=parts.get(o.geometry);if(!key)return
  const g=o.geometry=o.geometry.clone(),[ds,mask]=data[key],delta=decode(ds)
  for(const a of [g.attributes.position,...(g.morphAttributes.position||[])]){
   if(a.array.length!==delta.length)throw Error(key+' surface mismatch')
   for(let i=0;i<delta.length;i++)a.array[i]+=delta[i]
  }
  g.setAttribute('hot100',new T.BufferAttribute(decode(mask),1))
  g.computeVertexNormals()
  const old=o.material,m=o.material=old.clone();m.uniforms=old.uniforms
  m.vertexShader='attribute float hot100; varying float channel100;\n'+m.vertexShader.replace('vec3 q=p;',`
   channel100=hot100;
   vec3 q=p+normal*(.14*hot100*sin(t*6.+p.y*1.7+p.z*.81));`)
  m.fragmentShader='varying float channel100;\n'+m.fragmentShader.replace('gl_FragColor=vec4(c,1.);',`
    float river=smoothstep(.18,.92,channel100+.23*(plates-.46));
    float heat100=river*(.74+.26*sin(p.y*2.7+t*6.+p.z));
    c=mix(c*vec3(1.,.73,.57),rock+.016, .49*(1.-river)*(1.-pool));
    c+=vec3(1.82,.18,.003)*heat100+vec3(.82,.67,.11)*pow(heat100,4.);
    gl_FragColor=vec4(c,1.);`)
 })
 const stage=group(host)
 let seed=24041
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const temp=new T.Object3D(),q=new T.Quaternion(),v=V(),color=new T.Color()
 // One dynamic indexed batch for the contiguous glacier cells.
 const points=[],idx=[],attributes=[],cells=[]
 for(const [i,[mid,p,f]] of data.ice.entries()){
  const origin=V(...mid).add(V(-21,-3,-24)),base=points.length/3
  const loose=origin.y>-10&&origin.x>-25,amp=loose?1:.29
  const vel=V((5+rand()*13)*amp,(4+rand()*10)*amp,(rand()*18-5)*amp)
  if(origin.x>-15&&origin.z>-19&&origin.y>-6)vel.set(10+rand()*3,5+rand()*3,11+rand()*6)
  vel.x*=.56
  // The heavy inner shelf drops away, leaving the flight line between the two walls.
  vel.x=Math.min(vel.x,(-7-origin.x)*.74);if(origin.y>3&&origin.x>-14&&origin.z>-25){vel.set(9+2*rand(),16+rand()*3,7*rand());}
  vel.z*=.78
  const wait=origin.length()/86+.075*rand()
  const at=V(...mid)
  for(const a of p){points.push(...a);attributes.push(a[0]+at.x,a[1]+at.y,a[2]+at.z,rand()*.025+.62)}
  for(const tri of f)idx.push(...tri.map(x=>x+base))
  cells.push({origin,vel,base,count:p.length,wait,amp,spin:V(rand()-.5,rand()-.5,rand()-.5).normalize(),rate:(rand()+.47)*amp})
 }
 const geo=new T.BufferGeometry(),rest=new Float32Array(points)
 const pos=new T.BufferAttribute(rest.slice(),3).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',pos);geo.setIndex(idx);geo.computeVertexNormals()
 const norm=geo.attributes.normal,N0=norm.array.slice()
 geo.setAttribute('slab',new T.Float32BufferAttribute(attributes,4))
 const ice=new T.ShaderMaterial({uniforms:{hit:flash,tm:clock,grain:{value:grain}},side:T.DoubleSide,vertexShader:`
 attribute vec4 slab;varying vec3 v,n,p;uniform float tm;
 void main(){vec4 mv=modelViewMatrix*vec4(position,1.);v=-mv.xyz;n=normalMatrix*normal;p=slab.xyz;gl_Position=projectionMatrix*mv;}`,
 fragmentShader:noiseCode+`
 varying vec3 v,n,p;uniform float hit,tm;
 void main(){
 vec3 N=normalize(n),E=normalize(v);float rim=pow(1.-abs(dot(N,E)),2.);
 
 vec2 uv=p.xy+.48*p.z;
 float m=mist(uv*1.53),bub=nz(uv*38.);
 float y=p.y+.47*sin(.7*p.z)+.22*sin(2.*p.x)+m*2.;
 float crack=1.-smoothstep(.001,.014,abs(mist(uv*1.2+m)-.46));
 N=normalize(N+.085*vec3(m,bub,m-bub));
 float vein=pow(abs(sin(y*2.83+sin(y*5.)*.25)),18.);
 float depth=clamp(.49+.022*y+.15*N.y,.05,.99);
 vec3 c=mix(vec3(.012,.071,.158),vec3(.39,.75,.89),depth);
 c*=.72+.26*abs(dot(N,normalize(vec3(.45,.87,.24))))+.13*vein;
 c+=vec3(.52,.78,.94)*(.48*rim+.66*pow(abs(dot(N,normalize(E+vec3(.35,.8,.4)))),24.));
 
 c*=.29+.75*m+.085*bub;
 c+=vec3(.25,.56,.71)*crack*(.31+.61*m);
 c+=vec3(.27,.53,.73)*pow(max(0.,bub),13.);
 c+=vec3(1.,.56,.33)*hit*.55;
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})
 const berg=mesh(stage,geo,ice);berg.frustumCulled=false
 function fracture(t){
  for(const c of cells){
   const age=Math.max(0,t-c.wait)*1.18,u=age*age/(age+.067),drop=12*u*u*c.amp
   q.setFromAxisAngle(c.spin,u*c.rate)
   for(let j=c.base;j<c.base+c.count;j++){
    v.fromArray(rest,3*j).applyQuaternion(q).add(c.origin).addScaledVector(c.vel,u)
    pos.setXYZ(j,v.x,v.y-drop,v.z)
    v.fromArray(N0,3*j).applyQuaternion(q);norm.setXYZ(j,v.x,v.y,v.z)
   }
  }
  pos.needsUpdate=norm.needsUpdate=true
 }
 const ship=group(stage);ship.position.set(19,-10,-26);ship.rotation.y=-.62
 const ember100=new T.Color(1,.23,.04),pieces=[],wood=new T.MeshStandardMaterial({roughness:.73})
 wood.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 board100;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nboard100=position;')
  sh.fragmentShader='varying vec3 board100;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float grain100=sin(81.*board100.y+sin(board100.z*5.)+board100.x*8.);
  diffuseColor.rgb*=.87+.075*grain100+.048*sin(grain100*6.+board100.y*31.);
  `)
 }
 const block=(x,y,z,w,h,d,c,ry=0,rz=0,burst=1)=>{
  const from=V(x,y,z),pivot=new T.Quaternion().setFromEuler(new T.Euler(0,ry,rz)),heat=rand()
  const spin=V(rand()-.5,rand()-.5,rand()-.5).normalize()
  const loose=(z>3&&y>-.5)||y>8
  const strength=burst*(loose?.73+rand()*.57:.17)
  const delay=.27+.008*(18-z)+rand()*.125
  pieces.push({from,pivot,spin,heat,strength,delay,scale:V(w,h,d),c,
   speed:V(rand()*15-7,rand()*14+3,rand()*15-4),turn:rand()*3+.64})
 }
 const half=z=>6.7*Math.sqrt(Math.max(.05,1-(z/21)**2))
 for(let i=-9;i<=9;i++){
  const z=2*i,w=half(z),rise=.007*z*z
  for(const k of [-1,1]){
   const yaw=k*Math.atan((half(z+1)-half(z-1))*.5)
   for(let j=0;j<9;j++){
    const base=(j-3.4)*1.02
    const gun=j===5&&i%2===0
    block(k*(w-Math.max(0,3-j)*.55),base+rise,z,.53,.995,2.14,gun?0x101623:j===7?0xe7cd92:j===6?0xd9e3df:j===8?0x203a56:j>2?0x244366:0x522b21,yaw,j<4?-k*.46:0)
    if(gun)block(k*(w+.58),base+rise,z,1.55,.56,.62,0x22282d)
   }
   block(k*w,6.94+rise,z,.22,.19,2.25,0xf2d59d,yaw)
   block(k*w,6.24+rise,z,.16,1.43,.16,0x60432d)
  }
  block(0,5.24+rise,z,w*2,.63,2.04,0x93613b,0,0,.6)
 }
 for(let i=0;i<60;i++)block(rand()*10-5,5.6+rand(),rand()*19,.18+rand()*.2,.2,1+rand()*4.2,i%3?0x754322:0xe9b27a,.15*rand(),0,1.32)
 const board100=new T.BoxGeometry(1,1,1,3,2,1),ap=board100.attributes.position
 for(let i=0;i<ap.count;i++){
  const x=ap.getX(i),y=ap.getY(i),z=ap.getZ(i)
  ap.setZ(i,z*(1+.27*sin(x*19+3*y)*cos(y*4)))
 }
 board100.computeVertexNormals()
 const planks=new T.InstancedMesh(board100,wood,pieces.length);ship.add(planks);planks.frustumCulled=false
 planks.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const spars=[]
 for(const z of [-10,6]){
  const pole=part(ship,0,5.2,z),size=z>0?1:.83
  pole.scale.setScalar(size)
  tube(pole,0x472719,.29,.69,34,0,17,0)
  for(let j=0;j<3;j++)tube(pole,0xc19151,.58,.58,.52,0,2+j*3,0)
  const sails=[]
  for(const y of [14,25]){
   const boom=part(pole,0,y,0);boom.rotation.y=.18
   box(boom,0x573219,0,5,0,20,.38,.46)
   
   const strips=[]
   for(let j=0;j<6;j++){
    const cloth=new T.PlaneGeometry(19/6,10,5,10),p=cloth.attributes.position,uv=cloth.attributes.uv
    for(let i=0;i<p.count;i++){
     const x=p.getX(i)+(j-2.5)*19/6,y=p.getY(i)
     p.setXYZ(i,x,y-5+.53*(x*x/90-.8)*(1-y/5),cos(y*PI/10)*(1.54+.094*cos(x*2.6)))
     uv.setX(i,x/19+.5)
    }
    cloth.computeVertexNormals()
    strips.push(mesh(boom,cloth,canvasSails[0],0,5,0))
   }
   boom.userData.strips=strips;sails.push(boom)
   const rig=new T.BufferGeometry().setFromPoints([V(-10,5,0),V(0,9,0),V(10,5,0)])
   boom.add(new T.Line(rig,ropeM))
  }
  spars.push({pole,sails,z})
 }
 const plume=Array.from({length:34},(_,i)=>{
  const mist=new T.Sprite(new T.SpriteMaterial({map:cloudMap,depthWrite:false,color:i%3===0?0xc1efff:i%2?0x392d28:0x191622,transparent:true}))
  stage.add(mist);return mist
 })
 const sparks=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshBasicMaterial({color:0xffad40}),108)
 stage.add(sparks);sparks.frustumCulled=false
 const fire=group(stage);fire.position.set(9,-.2,-17)
 gleam(fire,0,0,0,0xff5918,38,33);gleam(fire,0,1,2,0xffe77a,18,21)
 const tongues=[]
 for(let i=0;i<13;i++){
  const o=mesh(fire,bulb,fireMat,5*sin(8*i),0,4*cos(i));tongues.push(o)
 }
 function wreck(t){
  for(const [i,p] of pieces.entries()){
   const u=Math.max(0,t-p.delay),f=u*u/(u+.055),h=f*p.strength
   temp.position.copy(p.from).addScaledVector(p.speed,h)
   temp.position.y-=13*f*h
   temp.scale.copy(p.scale)
   temp.quaternion.setFromAxisAngle(p.spin,h*p.turn).multiply(p.pivot)
   temp.updateMatrix();planks.setMatrixAt(i,temp.matrix)
   planks.setColorAt(i,color.setHex(p.c).multiplyScalar(.79+p.heat*.31).lerp(ember100,Math.max(0,1-Math.abs(u-.08)*4)*.41*(u>.002?1:0)))
  }
  planks.instanceMatrix.needsUpdate=planks.instanceColor.needsUpdate=true
  for(const {pole,sails,z} of spars){
   const u=Math.max(0,t-(z>0?.34:.54)),f=hill(u/1.38)
   pole.rotation.z=(z>0?1.51:-1.58)*f
   pole.rotation.x=(z>0?.24:.4)*f
   pole.position.y=5.2-2.8*u*u
   for(let i=0;i<2;i++){
    const w=Math.max(0,u-.33-i*.17)
    sails[i].rotation.x=w*(i?.88:-1.35);sails[i].rotation.z=w*(i?-.59:.56)
    sails[i].position.y=14+i*11-6*w*w
    for(const [j,o] of sails[i].userData.strips.entries()){
     const dt=Math.max(0,w-.12*randFixed(j)),k=j-2.5
     o.rotation.x=dt*(1.4+sin(j*6.85))+.04*sin(t*5+j*.39)
     o.rotation.z=dt*k*.5
     o.position.set(k*dt*4,5+dt*(6+3*sin(j)),dt*9*cos(j*4))
    }
   }
  }
  const u=Math.max(0,t-.32)
  fire.visible=u>0&&u<1.72
  fire.scale.setScalar(.01+.71*hill(u/.2)*(1-hill((u-.26)/1.01)))
  for(const [i,o] of tongues.entries()){
   const h=3+2*sin(i*13+u*7)
   o.position.y=u*4+h*.63;o.scale.set(2.34,h*(1.18+.34*cos(i+u*12)),2.6);o.rotation.z=u*.74*cos(i)
  }
  for(const [i,o] of plume.entries()){
   const left=i%3===0,a=Math.max(0,u-.014*(i%15))
   o.position.set((left?-12:11)+sin(i*7)*(3+8*a),-1+cos(i*8)*4+a*(9+4*sin(i)),(left?-13:-17)+sin(i*3.7)*(6+5*a))
   o.material.opacity=hill(a/.29)*.61*(1-hill((a-.51)/1.42))
   o.material.rotation=i+.55*a;o.scale.setScalar(3+10*a+4*randFixed(i))
  }
  sparks.visible=u>0&&u<1.65
  if(sparks.visible)for(let i=0;i<108;i++){
   const a=i*2.4,r=(11+13*randFixed(i))*u
   temp.position.set(9+cos(a)*r,u*19-15*u*u+sin(a)*r,-17+u*17*sin(i*6.17))
   temp.rotation.set(i,u*6,a);temp.scale.set(.058,.27,.061);temp.updateMatrix();sparks.setMatrixAt(i,temp.matrix)
  }
  sparks.instanceMatrix.needsUpdate=true
 }
 const randFixed=i=>.5+.5*sin(i*4.18)
 // Secondary ice spall leaves the separating faces and sweeps through the gap.
 const chips=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshStandardMaterial({roughness:.19,metalness:.23}),96)
 chips.frustumCulled=false;stage.add(chips)
 const glints=Array.from({length:96},(_,i)=>{
  chips.setColorAt(i,color.setHex([0x8fd2ee,0xbdedfc,0x4591ae,0xe6fbff][i%4]))
  return [rand(),rand(),rand(),rand(),rand()]
 })
 function spall(t){
  chips.visible=t>.21&&t<2.32
  if(!chips.visible)return
  for(let i=0;i<glints.length;i++){
   const [a,b,c,d,e]=glints[i],u=Math.max(0,t-.21-e*.42)
   temp.position.set(-14-5*a+(8+21*b)*u,-6+13*c+u*(9+13*a)-13*u*u,-12-17*d+(21*e-5)*u)
   const r=(.11+.36*a*a)*hill(u/.063)*(1-hill((t-1.45)/.87))
   temp.scale.set(.66*r,r*(1+2.4*b),r);temp.rotation.set(c+4*a*u,b-5*d*u,e*8-u*6)
   temp.updateMatrix();chips.setMatrixAt(i,temp.matrix)
  }
  chips.instanceMatrix.needsUpdate=true
 }

 let previous=-10
 return (s,fly,center,t)=>{
  clock.value=s<1586?s/30:t;flash.value=Math.exp(-Math.abs(t)*7)
  stage.visible=fly&&s>1592&&s<1766
  if(!stage.visible){previous=-10;return}
  stage.position.copy(center)
  stage.position.y-=46*(1-hill((s-1592)/38))
  if(previous<.21&&t>=.21&&t<.39)clashSound(-.86,1)
  if(previous<.34&&t>=.34&&t<.52)clashSound(.91,6)
  previous=t
  fracture(t);wreck(t);spall(t)
 }
}

const collision99=(()=>{
 const root=group(scene),dog=magmaHound(root),snarl=hellhound49(dog),jaw=dog.getObjectByName('hinge')
 const hawk=bird.clone();root.add(hawk)
 // Raised orbital ridge and rearward ice crest make the bird legible in profile.
 const ridge=new T.MeshStandardMaterial({color:0xc4f5ff,roughness:.23,metalness:.14})
 const pupil=new T.MeshBasicMaterial({color:0x072139}),glint=new T.MeshBasicMaterial({color:0xd9fcff})
 hawk.children[1].scale.multiplyScalar(1.22)
 for(const side of [-1,1]){
  const eye=mesh(hawk,bulb,pupil,side*1.73,1.43,7.49);eye.scale.set(.31,.39,.55)
  mesh(hawk,bulb,glint,side*1.97,1.5,7.61).scale.set(.133,.169,.185)
  const lid=spike(hawk,0xffffff,[side*1.8,1.54,8.33],[side*2.26,2.51,4.68],.38);lid.material=ridge
  for(let j=0;j<4;j++){
   const crown=spike(hawk,0xffffff,[side*(.31+j*.29),2.16,6.6],[side*(1.85+j*.34),4.92-j*.74,1.42-j*.58],.57)
   crown.material=iceSkin
  }
 }
 const wing=wings.map(([side,o])=>[side,hawk.children[bird.children.indexOf(o)]])
 const engage100=impact100(root,wing,dog);const wave=group(root),lens=new T.PerspectiveCamera()
 const ice=0x94eaff,lava=0xff6321
 const rings=[ice,0xfff4c9,lava].map((color,i)=>{
  const mat=new T.MeshBasicMaterial({color,transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false})
  return mesh(wave,new T.TorusGeometry(1,.019-.004*i,6,96),mat)
 })
 const clouds=Array.from({length:32},(_,i)=>{
  const sprite=new T.Sprite(new T.SpriteMaterial({map:cloudMap,color:i%2?0xd2f7ff:0xffdbb5,transparent:true,depthWrite:false}))
  wave.add(sprite);return sprite
 })
 const shards=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshStandardMaterial({roughness:.21,metalness:.13}),156)
 const debris=new T.Object3D(),tint=new T.Color()
 for(let i=0;i<156;i++)shards.setColorAt(i,tint.setHex(i%2?ice:lava))
 shards.frustumCulled=false;wave.add(shards)
 gleam(wave,0,0,0,0xffbe62,36,34);gleam(wave,-1,0,1,0xaffbff,31,29)
 const [hot,cold]=wave.children.slice(-2)
 const fog=Array.from({length:16},(_,i)=>{
  const o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,color:i%2?0x28364d:0x4a3035,depthWrite:false,transparent:true}))
  root.add(o);return o
 })
 const center=V(),dir=V(),from=V(),tail=V(),offset=V()
 let prev=-1
 root.visible=false;primer39.add(root)
 return (s,fly,ride)=>{
  root.visible=ride&&s>1587&&s<1766&&finish===4200
  if(!root.visible){prev=-1;return}
  const tick=(s-1683)/30,step=(a,b)=>hill((s-a)/(b-a))
  const meet=step(1627,1683),close=step(1654,1683),breakup=step(1683,1696)
  if(fly)center.set(95,18,-1695);else center.copy(road(1719,0,13))
  if(fly){
   const w=pass35(s,1590,1646,1686,1717)
   from.set(99-6*meet,25-9*meet,-1570-(s-1620)*1.46)
   cam.position.lerp(from,w)
   lens.position.copy(cam.position);lens.lookAt(offset.copy(center).add(V(0,0,-31*step(1690,1707))))
   lens.rotateZ(.13*Math.sin((s-1620)*.085)*(1-close))
   cam.quaternion.slerp(lens.quaternion,w)
   cam.fov+=(62+13*(1-close)+17*breakup-cam.fov)*w
  }
  engage100(s,fly,center,tick);if(fly)sakazuki.position.x-=58*step(1587,1636)
  for(const [i,o] of fog.entries()){
   o.position.copy(center).add(V(18+11*sin(i*13),4+12*cos(i*.73)+tick*2,-12+3*sin(i*2.7)))
   o.scale.setScalar(34+11*sin(i*.76));o.material.opacity=.43*step(1620,1659)*(1-step(1678,1691))
  }
  if(s>1610){iceberg.visible=drake.visible=blast.visible=false}
  const growth=step(1597,1637)*(1-.97*breakup)
  hawk.visible=dog.visible=growth>.035
  if(hawk.visible){
   const reach=35*(1-meet)+7*(1-close)-3.5*breakup
   const a=1.04*growth,b=1.13*growth
   dir.set(.89,-.23*(1-close),.46).normalize()
   hawk.position.copy(center).addScaledVector(dir,-reach-11.9*a)
   hawk.lookAt(center);hawk.scale.setScalar(a)
   hawk.rotateZ(-.83+.32*close)
   for(const [k,o] of wing)o.rotation.z=k*(.25+.42*sin(tick*6)+.46*breakup)
   dir.set(-.81,.16*(1-close),.58).normalize()
   dog.position.copy(center).addScaledVector(dir,-reach-14.51*b)
   dog.position.y-=1.25*b;dog.lookAt(offset.copy(center).add(V(0,-1.25*b,0)))
   dog.scale.setScalar(b);snarl(3838+step(1599,1693)*81)
   jaw.rotation.x=.22+.48*step(1624,1674)-.39*step(1679,1686)
   tail.copy(dog.position).add(V(35,18,-40));dog.userData.extend52(tail,meet*64)
  }
  if(prev<1683&&s>=1683&&s<1690)clashSound(0,99)
  prev=s
  wave.visible=tick>=0&&tick<1.75
  if(wave.visible){
   wave.position.copy(center)
   const u=tick,fade=1-step(1698,1734)
   for(let i=0;i<3;i++){
    const r=Math.max(.003,u-i*.064)
    rings[i].scale.setScalar(.8+45*r)
    rings[i].position.z=r*28
    rings[i].rotation.set(.24*sin(i*3.2+r),.18*cos(i*4.1+r),0)
    rings[i].material.opacity=r<.005?0:.82*Math.exp(-2.4*r)
   }
   for(let i=0;i<32;i++){
    const o=clouds[i],a=i*2.4,R=(3+u*27)*(.63+.33*sin(i*8))
    o.position.set(cos(a)*R,sin(a)*R+6*u,5*sin(i*5)+u*17)
    o.scale.setScalar(6+u*17);o.material.rotation=i+u;o.material.opacity=.36*fade*(1-.87*step(1687,1696))
   }
   for(let i=0;i<156;i++){
    const theta=i*2.39996,r=(.48+u*(8+23*sin(i)**2))
    debris.position.set(cos(theta)*r,sin(theta)*r-9*u*u,u*(4+29*sin(i*4.12)**2))
    debris.rotation.set(theta+u*6,2*i+u*9,theta-u*3)
    const q=(.086+.32*cos(7*i)**2)*fade
    debris.scale.set(q,q*(1.5+3.6*sin(i)**2),q*.62);debris.updateMatrix();shards.setMatrixAt(i,debris.matrix)
   }
   shards.instanceMatrix.needsUpdate=true
   const pulse=Math.exp(-u*5.5)
   if(hot&&cold){hot.scale.setScalar(38*pulse);cold.scale.setScalar(34*pulse)}
   whiteout=Math.max(whiteout,.42*pulse)
   cam.position.z+=3.45*Math.sin(Math.min(1,u/.47)*PI)*Math.exp(-1.6*u)
   cam.rotateX(.038*Math.sin(u*34)*Math.exp(-u*5))
   cam.fov+=6*pulse
  }
  
  if(fly&&s>1686&&s<1747){
   const bank=pass35(s,1686,1704,1725,1747),a=step(1686,1714),b=step(1710,1732)
   from.set(93-2.2*sin(PI*a)+1.4*sin(PI*b),16+5.8*sin(PI*a)-3.2*sin(PI*b),-1666.36-(s-1686)*1.49)
   cam.position.lerp(from,bank)
   lens.position.copy(cam.position)
   lens.lookAt(offset.set(95+2.4*sin(PI*a)-2*sin(PI*b),16+3.9*sin(PI*a)-4*sin(PI*b),from.z-22))
   lens.rotateZ(-.18*sin(PI*a)+.21*sin(PI*b))
   cam.quaternion.slerp(lens.quaternion,bank)
   cam.fov+=bank*(76+11*sin(PI*b)-cam.fov)
  }
  if(s>1630&&s<1718)zoneLabel.innerText=s<1683?'페잔트백　×　견신홍련':'충격파　 /　 증기 돌파'
 }
})()

const rift43=(()=>{
 const root=group(scene),lens=new T.PerspectiveCamera()
 root.visible=false
 const keys=[[1532,44,62,1512],[1568,99,51,1496],[1590,117,34,1525],[1611,105,10,1555],[1631,90,21,1585],[1650,111,14,1614],[1668,102,29,1641],[1688,86,11,1671],[1707,101,19,1699],[1727,94,14,1729],[1742,92,15,1751],[1758,92,15,1775],[1795,92,15,1830.5],[1809,85,36,1845],[1826,54,51,1848],[1843,26,23,1844],[1868,9,16,1867]]
 function path(s){
 let i=1;while(i<keys.length-1&&keys[i][0]<s)i++
 const a=keys[Math.max(0,i-2)],b=keys[i-1],c=keys[i],d=keys[Math.min(keys.length-1,i+1)],n=c[0]-b[0],u=clamp((s-b[0])/n),h=hill(u)
 const axis=j=>b[j]+(c[j]-b[j])*h+n*u*(1-u)*((1-u)*(c[j]-a[j])/(c[0]-a[0])-u*(d[j]-b[j])/(d[0]-b[0]))
 return V(axis(1),axis(2),-axis(3))
 }
 const shell=magmaPlate.clone()
 shell.uniforms={...molten.uniforms,open43:{value:0}}
 shell.fragmentShader=shell.fragmentShader.replace('void main(){','uniform float open43;void main(){ vec3 p43=q/.163;if(p43.z<6.8 && length((p43.xy+vec2(0.,5.4))*vec2(.94,1.12))<open43*3.35)discard;')
 const skullParts=hunter.children.filter(o=>o.material===magmaPlate)
 const bore=new T.PlaneGeometry(1,1,64,72),bp=bore.attributes.position
 for(let i=0;i<bp.count;i++){
 const u=i%65/64,v=Math.floor(i/65)/72,a=u*2*PI
 const r=3.83+.34*sin(a*5+v*20)+.17*cos(a*9-v*35)+.23*sin(v*55)+1.05*hill((v-.73)/.27)
 bp.setXYZ(i,r*cos(a),-5.4+.85*r*sin(a),6.45-28*v)
 }
 bore.computeVertexNormals()
 const veins=molten.clone();veins.uniforms=molten.uniforms
 veins.vertexShader=veins.vertexShader.replace('n=normalMatrix*normal;', 'q=vec3(position.xy*.41,position.z*.48);n=normalMatrix*normal;')
 veins.fragmentShader=veins.fragmentShader.replace('gl_FragColor=vec4(col,1.);','col+=vec3(1.,.19,.008)*(.24+.76*seam)*(.55+.45*sin(q.z*3.6+t*8.+a*4.));gl_FragColor=vec4(col,1.);')
 const tunnel=mesh(hunter,bore,veins);tunnel.visible=false
 const ring=group(hunter);ring.visible=false
 for(let i=0;i<9;i++){
 const edge=mesh(ring,new T.TorusGeometry(3.63,.16+.11*sin(i*8),6,40),molten,0,-5.4,5.5-3*i)
 edge.scale.y=.83;edge.rotation.x=.12*sin(i*6.6);edge.rotation.y=.14*cos(i*7)
 }
 // The cheek columns follow both ends of the hinge without spanning the flight lane.
 const mane=group(hunter),columns=[]
 mane.visible=false
 for(const k of [-1,1]){
 for(let i=0;i<5;i++){
 const col=mesh(mane,bulb,molten,k*(4.28-.19*i),-5,2+i*1.6)
 columns.push({col,i,k})
 }
 for(let i=0;i<13;i++){
 const a=i*.49,r=6.6+cos(i*67)
 const flare=mesh(mane,bulb,molten,k*(r+1),-2+7*sin(a),-6-i*.43)
 flare.scale.set(2+sin(i*8),2.6,9+cos(i*7)*4)
 flare.rotation.y=-k*(.35+.27*cos(i*1.2));flare.rotation.x=.53*sin(a)
 }
 }
 gleam(mane,0,-5.4,-22,0xff9433,15,16)
 gleam(mane,0,-5.4,-21.8,0xffe2a3,8,9)

 const [exitGlow,coreGlow]=mane.children.slice(-2)
 const floor=mesh(root,new T.PlaneGeometry(148,372,60,120),molten,102,-4,-1630)
 floor.rotation.x=-PI/2
 const rockSkin=molten.clone();rockSkin.uniforms=molten.uniforms
 rockSkin.vertexShader=rockSkin.vertexShader.replace('n=normalMatrix*normal;', 'q=(modelMatrix*vec4(position,1.)).xyz*.105;n=normalMatrix*normal;')
 floor.material=rockSkin
 const ground=floor.geometry.attributes.position
 for(let i=0;i<ground.count;i++){
 const x=ground.getX(i),z=ground.getY(i)
 ground.setZ(i,1.05*sin(x*.29+z*.14)+.61*sin(z*1.32)-12*hill((Math.abs(z)-119)/62)-11*hill((Math.abs(x)-37)/32))
 }
 floor.geometry.computeVertexNormals()
 for(const side of [-1,1]){
 const g=new T.PlaneGeometry(1,1,132,23),pos=g.attributes.position
 for(let i=0;i<=132;i++){
 const s=1578+i*1.21,pt=path(s),width=12+24*pass35(s,1627,1650,1706,1736)+4*cos(i*.18)+24*(1-pass35(s,1580,1609,1699,1730))
 for(let j=0;j<=23;j++){
 const t=j/23,fold=2.8*sin(i*.45+side+t*4)+1.4*cos(i*1.6-t*5)+1.6*sin(t*17+side)
 const h=72+12*sin(i*.193+side)+4*sin(i*1.11)+6*side
 pos.setXYZ(j*133+i,pt.x+side*(width+fold+13*t*t),-13+h*t,pt.z+sin(t*9+i*.13)*3)
 }
 }
 g.computeVertexNormals()
 mesh(root,g,side<0?iceSkin:rockSkin)
 for(let i=0;i<28;i++){
 const s=1592+i*4.6,pt=path(s)
 const tooth=mesh(root,side<0?new T.OctahedronGeometry(1):bulb,side<0?iceSkin:molten,pt.x+side*(11+23*pass35(s,1627,1650,1706,1736)+5*sin(i*35)),pt.y+10*sin(i*6.8+side),pt.z)
 tooth.scale.set(2.9,7+5*cos(i*27),3.9);tooth.rotation.z=side*.48*sin(i*5)
 }
 }
 const sparks=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial(),300),obj=new T.Object3D()
 root.add(sparks);sparks.frustumCulled=false
 const tint=new T.Color()
 for(let i=0;i<300;i++)sparks.setColorAt(i,tint.setHex(i%3?0xffb52b:0xb3faff))
 function scatter(s){
 sparks.count=0
 for(let i=0;i<300;i++){
 const u=(i*.618034+time*(.77+.32*sin(i*3)))%1,angle=i*2.4+time*.8
 const inner=pass35(s,1748,1765,1795,1813)
 const d=(5+sin(i*51)*3)*(1-inner)+inner*(2.2+.7*cos(i))
 const src=path(s+u*(inner?11:26))
 obj.position.copy(src).add(V(d*cos(angle),d*sin(angle),3))
 const r=(.025+.055*sin(i*73)**2)*sin(PI*u)
 obj.scale.set(r,r,r*(5+13*inner));obj.rotation.set(.09*sin(i),.09*cos(i),angle)
 obj.updateMatrix();sparks.setMatrixAt(sparks.count++,obj.matrix)
 }
 sparks.instanceMatrix.needsUpdate=true
 }
 function run(s,on){
 root.visible=on&&s>1510&&s<1852
 const attack=on&&s>1700&&s<1807
 mane.visible=attack; tunnel.visible=ring.visible=attack&&s>1721
 throat.visible=!attack
 for(const o of skullParts)o.material=attack?shell:magmaPlate
 hinge.position.y=-2
 if(!on||s<1543||s>=1863)return
 const w=pass35(s,1543,1581,1811,1863),step=(a,b)=>hill((s-a)/(b-a)),pulse=(at,width)=>Math.exp(-(((s-at)/width)**2))
 const eye=path(s),target=path(s+12)
 target.z=Math.min(eye.z-10,target.z)
 target.y=eye.y+.73*(target.y-eye.y)+1.5
 if(root.visible)scatter(s)
 if(attack){
 const open=step(1721,1753)
 for(const {col,i,k} of columns){
 col.position.y=-2.1-open*(2.8+i*.14)
 col.scale.set(1.46-.22*i,2.7+open*(3.5+.25*i),1.76-.21*i)
 col.rotation.z=k*(.14+.065*sin(time*8+i))
 }
 exitGlow.material.opacity=.78*step(1720,1745)*(1-step(1784,1793))
 coreGlow.material.opacity=.99*step(1720,1745)*(1-step(1785,1794))
 hunter.visible=true;hunter.scale.setScalar(2.26*step(1700,1719))
 hunter.position.set(92+16*(1-step(1700,1741)),15+2.26*(2.4+3*open)+2*sin(s*.24)*(1-open),-1797.6+(s-1758)*.53)
 hunter.rotation.set(.12*(1-open),-.42*(1-step(1700,1748)),.12*sin(s*.19)*(1-open))
 hinge.position.y-=6.4*open;hinge.rotation.x=.12+.34*open
 shell.uniforms.open43.value=step(1722,1740)
 for(const link of moltenWake)link.visible=false
 const focus=V(92,15+(1-open)*6+4*pulse(1739,8),hunter.position.z+8)
 target.lerp(focus,pass35(s,1703,1736,1750,1758))
 target.y-=1.5*pass35(s,1750,1760,1789,1796)
 }
 target.lerp(road(1875,0,15),step(1804,1834))
 const bank=.41*pulse(1584,17)-.52*pulse(1630,12)+.57*pulse(1651,11)-.55*pulse(1687,12)+.36*pulse(1708,11)-.14*pulse(1740,12)+.55*sin((s-1758)*.15)*pass35(s,1756,1769,1794,1807)-.52*pulse(1815,16)
 lens.position.copy(eye);lens.lookAt(target);lens.rotateZ(bank)
 cam.position.lerp(eye,w);cam.quaternion.slerp(lens.quaternion,w)
 cam.fov+=w*(82-20*pulse(1724,13)+13*pulse(1767,11)+15*pulse(1797,10)+12*hill((1.3-cam.aspect)/.7)-cam.fov)
 flightBlend*=1-.92*w
 if(s>1580&&s<1822)zoneLabel.innerText=s<1700?'얼음과 마그마　 /　 협곡 비행':s<1759?'견신홍련　 /　 정면 돌진':s<1796?'견신홍련　 /　 화염 돌파':'화염 탈출　 /　 급상승'
 }
 primer39.add(root)
 return {run}
})()

let aimLight70;const broadside42=(()=>{
 const deck=part(scene,-66,5,-3051),camera=new T.PerspectiveCamera()
 deck.visible=false
 const iron=0x202c39,oak=0x70452d,rail=0xd1a054,paint=0x294c69
 const slab=(c,...args)=>box(deck,c,...args)
 slab(paint,0,-5.8,0,18,11,94)
 slab(iron,0,-.45,0,18.6,.76,94.3)
 const wood=document.createElement('canvas');wood.width=512;wood.height=1024
 const g=wood.getContext('2d')
 let seed=32;const random=()=>((seed=seed*16807%2147483647)/2147483647)
 g.fillStyle='#39281d';g.fillRect(0,0,512,1024)
 for(let i=0;i<16;i++){
 const x=32*i,delta=Math.floor(random()*220)
 for(let j=-1;j<4;j++){
 const y=delta+j*256
 g.fillStyle=['#b57d50','#c68f60','#ad734d','#c98e59'][Math.floor(random()*4)]
 g.fillRect(x+1,y+1,30,254)
 for(let k=0;k<44;k++){
 g.fillStyle=random()<.6?'#3d221516':'#fff5c91b'
 g.fillRect(x+1+random()*29,y+random()*170,random()*1.35,random()*85)
 }
 for(let u of [6,26])for(let v of [8,248]){g.fillStyle='#563625';g.beginPath();g.arc(x+u,y+v,1.65,0,7);g.fill()}
 }
 }
 const tex=new T.CanvasTexture(wood);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(2,6);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const boards=mesh(deck,new T.PlaneGeometry(18.3,94),new T.MeshStandardMaterial({map:tex,roughness:.59}))
 boards.rotation.x=-PI/2
 function strut(a,b,r,c){
 const v=b.clone().sub(a),mid=a.clone().lerp(b,.5)
 const pole=tube(deck,c,r,r,v.length(),mid.x,mid.y,mid.z,8)
 pole.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())
 }
 for(const k of [-1,1]){
 slab(rail,9.04*k,-1.58,0,.24,.37,94)
 const gap=k<0?6:0;slab(iron,8.9*k,.27,gap,.51,.57,94-gap*2)
 slab(oak,8.9*k,1.62,gap,.4,.28,94-gap*2)
 slab(rail,8.9*k,1.77,gap,.28,.07,94-gap*2)
 for(let j=-15+gap*2/3;j<=15;j++)slab(paint,8.9*k,.96,j*3,.25,1.5,.29)
 for(let j=-4;j<=4;j++){
 if(k<0&&j===-4)continue;const z=j*10+k*1.5
 slab(oak,6.36*k,.66,z,3.4,1.16,2.32)
 for(const l of [-1,1])for(const m of [-1,1]){
 tube(deck,iron,.52,.52,.25,6.36*k+l, .53,z+m*1.22).rotation.x=PI/2
 }
 const cannon=tube(deck,iron,.55,.84,6.7,7.58*k,2.16,z,16)
 cannon.rotation.z=-k*1.4
 for(const l of [-1,1])tube(deck,rail,.79,.79,.16,7.58*k+l*2.48,2.16+k*l*.43,z).rotation.z=-k*1.4
 solid(deck,ball,iron,4.4*k,1.63,z,.78,.78,.78)
 }
 for(let z of [-29,7,34]){
 const x=5.55*k
 tube(deck,oak,.22,.55,23,x,11.5,z)
 for(let y of [.6,1.3,8,13,19])tube(deck,iron,.62,.62,.31,x,y,z)
 strut(V(x,16,z),V(k*8.7,1,z+11),.089,iron)
 strut(V(x,16,z),V(k*8.7,1,z-11),.089,iron)
 strut(V(x,11,z),V(-x,11,z),.17,oak)
 if(k===1){
 for(let y of [11.7,12.25,12.8])slab(0xe9dcc4,0,y,z,10.9,.55,.52)
 for(let l of [-1,1])strut(V(0,14,z),V(5.5*l,19,z),.09,iron)
 }
 }
 }
 for(let z of [-39,-16,19,43]){
 slab(iron,0,.045,z,5.6,.08,2.7)
 for(let i=-8;i<=8;i++)slab(oak,.31*i,.105,z,.19,.055,2.46)
 }
 combineRigid(deck);primer39.add(deck)
 const keys=[[0,-36,11,2922],[1.1,-58,28,2970],[1.95,-67,9,3002],[2.46,-68.2,6.58,3019],[3.22,-64.1,6.19,3041],[4,-67.65,6.41,3066],[4.62,-65,7.3,3087],[5.32,-69,16,3104],[6,-74,17,3111],
 [10.5,-52,17,3092],[11.5,-57,16,3073],[12.42,-66,7.3,3061],[13.15,-66.2,6.8,3073],[13.82,-68,7.7,3086],[14.1,-71,7.35,3091],[14.54,-76.4,6.57,3098],[14.91,-78.9,7.17,3105.6],[15.12,-79.2,9.1,3110.3],[15.38,-78,15.7,3118],[15.96,-68,58,3140],[16.75,-37,103,3150],[17.36,-15,80,3150],[18.22,6,39,3144],[19.14,20,9,3154],[20.4,21,15,3184]]
 function path(t){
 let i=1;while(i<keys.length-1&&keys[i][0]<t)i++
 const a=keys[Math.max(0,i-2)],b=keys[i-1],c=keys[i],d=keys[Math.min(keys.length-1,i+1)],n=c[0]-b[0],u=clamp((t-b[0])/n),h=hill(u)
 const coord=j=>b[j]+(c[j]-b[j])*h+n*u*(1-u)*((1-u)*(c[j]-a[j])/(c[0]-a[0])-u*(d[j]-b[j])/(d[0]-b[0]))
 return V(coord(1),coord(2),-coord(3))
 }
  // Continuous planked forecastle. Each piece starts at its original position;
 // time of failure, impulse and rotation depend on distance from the breach.
 const destroy72=(()=>{
 const root=part(deck,-13,0,-58),pieces=[],pose=new T.Object3D()
 let state=72519
 const rnd=()=>((state=Math.imul(1664525,state)+1013904223|0)>>>0)/4294967296
 const timber=new T.MeshStandardMaterial({roughness:.79,vertexColors:false})
 timber.onBeforeCompile=sh=>{
   sh.vertexShader='varying vec3 wood72;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwood72=position;')
   sh.fragmentShader='varying vec3 wood72;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 v=wood72;
   float u=v.x*61.+v.y*27.+sin(v.z*8.+v.x*7.);
   float fleck=fract(sin(dot(floor(v*vec3(84.,18.,14.)),vec3(13.1,91.,6.)))*127.41);
   float ring=sin(3.2*u+sin(7.*v.z+u*.61));
   diffuseColor.rgb*=.89+.12*ring+.09*sin(.38*u)+.12*fleck;
   diffuseColor.rgb*=1.-.34*smoothstep(.43,.5,abs(v.x));
   `)
 }
 const make=(geo,mat,n)=>{
  const o=new T.InstancedMesh(geo,mat,n);o.count=0;o.frustumCulled=false
  o.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(o);return o
 }
 const planks=make(new T.BoxGeometry(1,1,1,3,1,2),timber,660)
 const steel=make(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({metalness:.47,roughness:.54}),180)
 const shards=make(new T.TetrahedronGeometry(.81),timber,410)
 const sparks=make(new T.OctahedronGeometry(.8),new T.MeshBasicMaterial({toneMapped:false}),260)
 const browns=[0x9e6642,0xc58652,0xbb7542,0x88512d,0xbb8557,0xd99c66]
 function add(m,x,y,z,w,h,l,col,special=0){
  const d=Math.hypot(x,z),force=1/(1+d*.089),mass=m===steel?.28:1
  const v=V(x/(d+.6)*15+8*rnd()-4,14+rnd()*22,z/(d+.6)*15+9*rnd()-4).multiplyScalar(force*mass)
  const start=14.23+d*.039+rnd()*.105+(m===steel?.12:0)
  const id=m.count++
  m.setColorAt(id,new T.Color(col))
  pieces.push({m,id,x,y,z,w,h,l,start,v,spin:V(rnd()*8-4,rnd()*6-3,rnd()*9-4).multiplyScalar(force),special})
 }
  // Bullet body tracks, Blender Z-up converted to game coordinates on export.
 const oak73=(()=>{
 const thermal74=ASSET("thermal-0"),exposures=[],clock={value:-1}
 const [boards,encoded]=ASSET("boards-0")
let tracks;stream128.bind("deck",b=>{tracks=new Int16Array(b);sample75(0)})
 const geom=new T.BufferGeometry(),verts=[],cols=[],grainCoords=[],ranges=[]
 const tones=[0x9f6743,0xb57547,0x895039,0x96633f,0xb17a4b,0x724531]
 for(const [x,z,w,len,i,a,b] of boards){
   const pts=[],c=new T.Color(tones[i%tones.length])
   for(let k=0;k<a.length;k++){
    const X=w*(k/(a.length-1)-.5)*.995
    for(const Z of [-len/2+a[k]+.005,len/2+b[k]-.005])
      for(const H of [-.144,.144])pts.push([X,H,Z])
   }
   const face=(p,q,r,s,cut=1)=>{
    for(const id of [p,q,r,p,r,s]){
     const [X,Y,Z]=pts[id]
     const burn=thermal74[ranges.length],end=burn[Z<0?0:2],middle=burn[1]
     exposures.push(.78*end[0]+.22*Math.min(end[0]+.2,middle[0]),.78*end[1]+.22*middle[1])
     verts.push(X,Y,Z);grainCoords.push((X+x)/.53,Y/.29,(Z+z)*.3)
     cols.push(c.r*cut,c.g*cut,c.b*cut)
    }
   }
   const n=pts.length,start=verts.length/3
   face(0,2,3,1,.6);face(n-4,n-3,n-1,n-2,.6)
   for(let l=0;l<n-4;l+=4){
    face(l,l+1,l+5,l+4,1.45);face(l+1,l+3,l+7,l+5)
    face(l+3,l+2,l+6,l+7,1.45);face(l+2,l,l+4,l+6,.47)
   }
   ranges.push([start,verts.length/3])
 }
 const attr=a=>new T.Float32BufferAttribute(a,3)
 const gpu75=renderer.capabilities.isWebGL2
 const pos=attr(verts),local=gpu75?null:attr(verts)
 const matrices=new Float32Array(boards.length*8)
 const transforms=new T.DataTexture(matrices,2,boards.length,T.RGBAFormat,T.FloatType)
 if(gpu75){
  const ids=new Float32Array(pos.count)
  ranges.forEach(([l,h],i)=>ids.fill(i,l,h))
  geom.setAttribute('body75',new T.BufferAttribute(ids,1))
 }
 geom.setAttribute('position',pos);geom.setAttribute('color',attr(cols));geom.setAttribute('oakUV',attr(grainCoords));geom.setAttribute('burn74',new T.Float32BufferAttribute(exposures,2))
 geom.computeVertexNormals()
 const norm=geom.attributes.normal,source=gpu75?null:norm.clone()
 pos.setUsage(T.DynamicDrawUsage);norm.setUsage(T.DynamicDrawUsage)
 const mat=new T.MeshStandardMaterial({roughness:.81,vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=sh=>{
   sh.uniforms.burnTime74=clock;sh.uniforms.grain={value:grain}
   sh.vertexShader='attribute vec2 burn74; varying vec2 exposure74;attribute vec3 oakUV; varying vec3 board73;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nboard73=oakUV;exposure74=burn74;')
   if(gpu75){
    sh.uniforms.transforms75={value:transforms}
    sh.vertexShader=`
    attribute float body75;
    uniform highp sampler2D transforms75;
    vec3 rotate75(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
    `+sh.vertexShader.replace('#include <beginnormal_vertex>',`
    #include <beginnormal_vertex>
    vec4 q75=texelFetch(transforms75,ivec2(0,int(body75)),0);
    objectNormal=rotate75(q75,objectNormal);
    `).replace('#include <begin_vertex>',`
    #include <begin_vertex>
    transformed=rotate75(q75,transformed)+texelFetch(transforms75,ivec2(1,int(body75)),0).xyz;
    `)
   }
   sh.fragmentShader=noiseCode+'\nuniform float burnTime74;varying vec2 exposure74;varying vec3 board73;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 p73=board73;
    float strand=p73.x*67.+p73.y*14.+1.5*sin(2.1*p73.z+p73.x)+sin(p73.z*6.3+3.1*p73.x);
    float wood=.83+.15*sin(strand)+.12*sin(strand*2.34)+.08*sin(strand*4.7)+.09*sin(strand*.38+p73.z);
    float fissure=fract(sin(dot(floor(p73*vec3(88.,65.,3.)),vec3(17.1,13.8,9.34)))*3568.34);
    diffuseColor.rgb*=wood*(.75+.41*fissure);
    float age74=burnTime74-exposure74.x;
    float dose74=exposure74.y;
    vec2 g74=vec2(strand*.183,p73.z*5.3+.18*sin(strand*.23));
    float fleck74=mist(g74*1.38)+.27*mist(g74*6.1);
    float elapsed74=age74+.34*(fleck74-.6)+.032*sin(strand*.77);
    float char74=smoothstep(-.035,.155,elapsed74)*smoothstep(.02,.64,dose74);
    float edge74=abs(fract(g74.x+.47*mist(g74*1.9))-.5);
    float split74=abs(fract(g74.y*.85+.85*mist(g74*1.16))-.5);
    float crack74=1.-smoothstep(.006,.057,min(edge74,split74*1.41));
    float ember74=smoothstep(.44,.78,mist(g74*.68+fleck74)+.15*fissure)*char74*(1.-smoothstep(.26,.99,age74))*(.65+.35*sin(24.*age74+g74.y));
    float front74=exp(-50.*pow(abs(elapsed74-.092),2.))*smoothstep(.05,.52,dose74);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008,.005,.004)*(.17+1.15*fleck74)*(1.-.72*crack74),char74);
    diffuseColor.rgb*=1.-.48*front74;

    `).replace('#include <emissivemap_fragment>',`
     #include <emissivemap_fragment>
     totalEmissiveRadiance+=vec3(1.,.073,.003)*(.065*front74+ember74*(.018+2.3*crack74))
       +vec3(1.,.54,.089)*smoothstep(.4,.93,ember74*crack74);
   `)
 }
 const mesh73=new T.Mesh(geom,mat);mesh73.frustumCulled=false;root.add(mesh73)
 const rot=new T.Quaternion(),end=new T.Quaternion(),v=V(),offset=V()
 let prev=-1;sample75(0);return sample75
 function sample75(t){if(!tracks)return;
   clock.value=t;const index=clamp((t-14.18)*40,0,87.999)
   if(prev===index)return;prev=index
   const f=Math.floor(index),u=index-f
   for(let j=0;j<boards.length;j++){
    const a=(f*boards.length+j)*7,b=a+boards.length*7
    for(let k=0;k<3;k++)offset.setComponent(k,(tracks[a+k]*(1-u)+tracks[b+k]*u)/256)
    rot.fromArray(tracks,a+3).normalize().slerp(end.fromArray(tracks,b+3).normalize(),u)
    if(gpu75){rot.toArray(matrices,j*8);offset.toArray(matrices,j*8+4);continue}
    const [lo,hi]=ranges[j]
    for(let k=lo;k<hi;k++){
     v.fromBufferAttribute(local,k).applyQuaternion(rot).add(offset);pos.setXYZ(k,v.x,v.y,v.z)
     v.fromBufferAttribute(source,k).applyQuaternion(rot);norm.setXYZ(k,v.x,v.y,v.z)
    }
   }
   if(gpu75)transforms.needsUpdate=true;else pos.needsUpdate=norm.needsUpdate=true
 }
 })()
for(let j=-10;j<=14;j+=3){
  const inset=Math.max(0,-j-5)
  for(let i=0;i<4;i++)add(steel,-6.5+7*i+(1.5-i)*inset*.46,-.46,j,6.98-.69*inset,.62,.47,0x403b39)
 }
 for(let i=0;i<6;i++)for(let j=0;j<4;j++)add(steel,-8+4.84*i,-1.07,-7.1+6*j,.47,.61,5.98,0x1e2a36)
 for(const x of [-9.9,17.8])for(let j=-4;j<15;j+=3){
  add(steel,x,.88,j,.21,1.66,.21,0x233343)
  add(planks,x,1.71,j,.24,.18,3.03,0x98532e)
  add(steel,x,-2.47,j,.53,4.82,3.03,0x293848)
 }
 for(let j=0;j<9;j++)add(steel,-8+3*j,-2.69,-7.6-Math.min(4,Math.min(j,8-j)*1.6),3.05,5,.52,0x233849)
 for(let i=0;i<180;i++){
  const x=13*rnd()-6,z=14*rnd()-7
  add(shards,x,.13,z,.04+rnd()*.17,.05+rnd()*.12,.22+1.45*rnd()**3,browns[i%6],1)
 }
 for(let i=0;i<245;i++)add(sparks,rnd()*12-6,.27,rnd()*10-5,.025,.038,.24+rnd()*.75,i%3?0xffb632:0xff4722,2)
 for(let o of pieces)if(o.special){
   o.start+=.12+.15*rnd()
   o.v.multiplyScalar(.85+1.16*rnd());o.v.z+=14*rnd()
   o.spin.multiplyScalar(3.6)
 }
 const lamp=new T.PointLight(0xff7e19,0,47,1.7);lamp.position.set(0,3.1,0);root.add(lamp);lightSlots39.register(lamp);primer39.add(root)
  let last=-9
 return t=>{
  if(t===last||(t<14.1&&last<14.1&&last!==-9)||(t>17.4&&last>17.4))return
  last=t;oak73(t)
  lamp.intensity=430*bellRide(t-14.26,.13)+865*bellRide(t-14.89,.23)+540*bellRide(t-15.37,.47)
  for(const o of pieces){
   const {m,id,x,y,z,w,h,l,v,start,spin,special}=o
   const age=Math.max(0,t-start)
   if(special&&(!age||age>2.25)){pose.scale.setScalar(0)}
   else{
    const life=special?1-hill((age-1.31)/.94):1
    pose.scale.set(w*life,h*life,l*life)
    const tm=Math.min(age,3.6),fly=special===2?(1-Math.exp(-1.9*tm))/.95:tm
    const drop=special===2?4:13
    pose.position.set(x+v.x*fly,y+fly*v.y-drop*tm*tm,z+fly*v.z)
    pose.rotation.set(spin.x*tm,spin.y*tm,spin.z*tm)
    if(special===2)pose.quaternion.setFromUnitVectors(V(0,0,1),V(v.x,v.y-8*tm,v.z).normalize())
   }
   pose.updateMatrix();m.setMatrixAt(id,pose.matrix)
  }
  for(const m of [planks,steel,shards,sparks])m.instanceMatrix.needsUpdate=true
 }
 })()

 function run(s,on){
 const t=benStart<0?-10:time-benStart
 deck.visible=on&&s>2795&&s<3250;if(deck.visible)destroy72(t)
 if(!on||t<0||t>19.8)return
 const w=pass35(t,0,1.16,4.56,6.02)+pass35(t,10.87,12.47,18.15,19.8)
 if(!w)return
 const h=(a,b)=>hill((t-a)/(b-a)),b=(a,r)=>Math.exp(-(((t-a)/r)**2))
 const eye=path(t),target=path(t+.46)
 target.y=eye.y+(target.y-eye.y)*.68+1
 target.z=Math.min(eye.z-10,target.z)
 target.lerp(V(-87,16,-3117),h(3.88,5.48)*(1-h(6,8)))
 target.lerp(V(-79,9,-3109),pass35(t,10,11.6,14.65,15.09))
 target.lerp(eye.clone().add(V(1.6,16,-16)),pass35(t,15.02,15.38,15.87,16.4)*.75)
 target.lerp(V(X(3176),12,-3176),h(16.45,17.73))
 const burst=b(14.98,.21),thrust=b(15.6,.56)
 eye.y+=4.2*b(11.93,.27)+.76*b(14.83,.23);eye.x+=.14*sin(time*79)*burst;eye.y+=.16*sin(time*53)*burst
 camera.position.copy(eye);camera.lookAt(target)
 camera.rotateZ(.41*b(1.12,.7)-.29*b(2.48,.42)+.32*b(3.24,.42)-.3*b(4.04,.39)+.32*b(11.89,.54)-.21*b(13.16,.5)+.076*burst*sin(time*63)+.76*thrust-.51*b(17.21,.77)+.18*b(18.36,.44))
 cam.position.lerp(eye,w);cam.quaternion.slerp(camera.quaternion,w)
 cam.fov+=w*(79+8*b(3.2,1.1)+12*b(14.13,.43)+19*thrust+13*b(18,.64)+11*hill((1.22-cam.aspect)/.66)-cam.fov)
 flightBlend*=1-w*.94
 if(t>1.34&&t<4.1)zoneLabel.innerText='군함 갑판　 /　 저공 비행'
 if(t>15&&t<18.7)zoneLabel.innerText='섬광 돌파　 /　 급상승'
 }
 return {run,path}
})()

