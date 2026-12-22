const bay37=(()=>{
 const keys=[
 [1920,37,3],[1939,43,3],[1955,39,8],[1973,20,27],[1991,-10,36],
 [2012,-39,23],[2031,-53,3],[2045,-56,-5.64],[2059,-59,-5.88],
 [2080,-71,-5.83],[2107,-82,-5.86],[2126,-83,-5.76],[2140,-77,-5.49],
 [2154,-62,5],[2175,-36,32],[2190,-24,36],[2208,-16,23],[2226,-23,6.7],
 [2238,-25,5.96],[2255,-24,7.35],[2278,-21,14]]
 function point(s){
 let i=1;while(i<keys.length-3&&keys[i+1][0]<s)i++
 const a=keys[i-1],b=keys[i],c=keys[i+1],d=keys[i+2],l=c[0]-b[0],u=clamp((s-b[0])/l)
 function sample(n){return b[n]+(c[n]-b[n])*u*u*(3-2*u)+l*u*(1-u)*((1-u)*(c[n]-a[n])/(c[0]-a[0])-u*(d[n]-b[n])/(d[0]-b[0]))}
 return V(sample(1),sample(2),-s)
 }
 const lens=new T.PerspectiveCamera(),ships=[],root=group(scene)
 const mist=new T.InstancedMesh(rock,new T.MeshBasicMaterial({color:0xdaf8ff,transparent:true,opacity:.78,depthWrite:false}),phoneMode?72:152)
 root.add(mist);mist.frustumCulled=false
 const grain37=new T.Object3D()
 function build(hull){
 // Center lines offset from the spline, with the long axis aligned to the channel.
 for(const [x,z,heading,size] of [[4,1991,-.83,.74],[-66,1992,-.2,.81],[-71,2043,-.19,.79],[-39,2046,-.26,.84],[-93,2093,-.40,.87],[-61,2097,-.38,.73],[-97,2153,.41,.86],[-56,2140,.67,.67],[-104,2220,.97,1.08]]){
 const o=boats39.make(hull,ships.length,x,z,heading,size)
 o.position.set(x,-4.45,-z);o.rotation.order='YXZ';o.rotation.y=PI/2-heading;o.scale.setScalar(size)
 
 root.add(o);ships.push({o,z})
if(ships.length<=2)primer39.add(o)
 }
 }
 function run(s,on){
 root.visible=on&&s>1690&&s<2290
boats39.clock.value=time
 oceanMat.uniforms.bay.value=on?pass35(s,1940,1990,2190,2255):0
 if(!root.visible)return
 for(const {o,z} of ships){
 o.visible=z-s<257&&z-s>-66
 if(o.visible){o.position.y=-4.45+.38*sin(time*1.49+z);o.rotation.x=.043*sin(time*1.64+z);o.rotation.z=.019*cos(time*1.38+z)}
 }
 volley(s);
crew39(s);const q=pass35(s,1939,1960,2236,2255)
 if(!q){mist.visible=false;return}
 const p=dodge(s),ahead=dodge(s+8),back=dodge(s-8),low=pass35(s,2033,2047,2141,2155)
 p.y+=low*(.068*sin(time*8)+.045*cos(time*13))
 ahead.y+=low*.24+1.35*bellRide(s-2034,10)-2.4*bellRide(s-2185,13)
 const turn=Math.atan2(ahead.x-p.x,8)-Math.atan2(p.x-back.x,8)
 let bank38=0
 for(const [z,k] of strikes){
 const kick=bellRide(s-z+15,3.1)
 p.y+=.12*kick*sin(time*73)
 ahead.y+=.78*bellRide(s-z+11,7)
 bank38+=k*(.17*bellRide(s-z-4,6)-.18*bellRide(s-z+9,6))
 }
 lens.position.copy(p);lens.lookAt(ahead)
 lens.rotateZ(clamp(bank38+1.09*turn-.19*bellRide(s-1965,16)+.16*bellRide(s-2136,10),-.48,.48))
 cam.position.lerp(p,q);cam.quaternion.slerp(lens.quaternion,q)
 const speed=bellRide(s-2025,18)+bellRide(s-2158,16)
 cam.fov+=(78+speed*16+low*8+14*hill((1.05-cam.aspect)/.57)-cam.fov)*q
 flightBlend*=1-q
 mist.visible=low>.01
 if(mist.visible){
 const dir=ahead.clone().sub(p);dir.y=0;dir.normalize()
 for(let j=0;j<mist.count;j++){
 let f=(time*2.09+j*.618034)%1,k=j%2?1:-1,w=k*(.74+f*(1.6+.63*sin(j*14))),r=.009+.034*(.5+.5*sin(j*51))
 grain37.position.copy(p).addScaledVector(dir,2.8-4*f+.47*sin(j)).add(V(-dir.z*w,0,dir.x*w))
 grain37.position.y=-6.93+low*4*f*(1-f)*(1.05+.68*cos(j*21))
 grain37.scale.set(r,r*.68,r*3.25).multiplyScalar(low);grain37.rotation.y=Math.atan2(dir.x,dir.z);grain37.updateMatrix();mist.setMatrixAt(j,grain37.matrix)
 }mist.instanceMatrix.needsUpdate=true
 }
 if(s>=1960&&s<=2220)zoneLabel.innerText=s<2035?'야타의 거울　 /　 함대 돌파':s<2145?'함대 포격　 /　 수면 회피':'야타의 거울　 /　 전장 복귀'
 }
  // Each broadside uses a port index on the cloned hull. Distances advance at 30 m/s.
 const strikes=[[2053,-1],[2091,1],[2128,-1]]
 const firePlan=[
 // fire, land, source, port, target ship (negative for sea), strike index
 [1987,2010,2,-5,3],[1995,2018,3,-2,2],[2013,2035,2,4,-1,0],
 [2038,2058,5,-4,4],[2052,2074,5,1,-1,1],[2074,2095,4,5,5],
 [2089,2111,6,-5,-1,2],[2109,2131,7,2,6],[2136,2157,6,3,7]]
 function dodge(s){
 const p=point(s)
 for(const [z,k] of strikes){
 const a=bellRide(s-z,10)
 p.x-=k*2.25*a;p.y+=a*.67
 }
 return p
 }
 function sound38(cue,emit){
 for(const [fire,land,from,,to,n] of firePlan){
 let side=from%2?1:-1
 if(cue(fire)){emit(7*side,1,-9,141,31,.84,.56);emit(7*side,1,-9,1480,99,.94,.81,true)}
 if(cue(fire+6))emit(6*side,3,-8,1580,320,.62,.27,true,-5*side)
 if(cue(land)){
 const k=to<0?strikes[n][1]:-side
 emit(k*4,0,-7,105,32,.8,.39)
 emit(k*4,0,-6,to<0?3900:910,185,to<0?1.52:.76,.92,true,k*5)
 if(to<0)emit(k*2,1,-5,640,3610,1.3,.52,true,k*3)
 }
 }
 }
 const crossfire=group(root)
 
 function flash(parent){
 const g=group(parent);
 mesh(g,bulb,fireMat).scale.set(1.4,1.28,1.4)
 for(let i=0;i<5;i++){
 const plume=mesh(g,bulb,fireMat),a=i*2.4
 plume.position.set(.79*cos(a),.65*sin(a),.22*cos(a*3.9))
 plume.scale.set(.41,.49,1.48);plume.rotation.set(.61+i*1.31,.85+i*.61,i*.47)
 }
 gleam(g,0,0,0,0xff7817,11,11);gleam(g,0,0,0,0xffed94,19,2)
 return g
 }
 function smoke(parent,color){
 const puff=new T.Sprite(new T.SpriteMaterial({map:cloudMap,color,depthWrite:false,transparent:true}))
 parent.add(puff);return puff
 }
 const rounds=firePlan.map(([fire,land,from,index,to,n])=>{
 const g=group(crossfire),muzzle=flash(g),blast=flash(g)
 const shell=mesh(g,ball,new T.MeshStandardMaterial({color:0x201711,roughness:.46,emissive:0x541703}))
 shell.scale.setScalar(.61);gleam(shell,0,0,0,0xff7824,4,4)
 const trail=Array.from({length:9},(_,i)=>smoke(g,i<3?0xffba68:0xa08777))
 const source=V(),target=V()
 if(to<0){const [z,k]=strikes[n];target.copy(point(z));target.x+=k*1.46;target.y=-7}
 return {g,muzzle,blast,shell,trail,source,target,fire,land,from,index,to,n,started:false}
 })
 // Crew and splinters share two dynamic batches. Deck coordinates are transformed
// by the current roll of the hull, including the feet of every sailor.
const crew39=(()=>{
 const paint=new T.Color(),part=new T.Object3D(),combined=new T.Matrix4()
 function instances(geo,n){
 const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.76}),n)
 mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 root.add(mesh)
 return mesh
 }
 const crew=instances(new T.SphereGeometry(1,7,5),790),scraps=instances(cube,235)
 function push(type,ship,color,x,y,z,a,b,c,rx=0,ry=0,rz=0){
 if(type.count>=type.instanceMatrix.count)return
 part.position.set(x,y,z);part.scale.set(a,b,c);part.rotation.set(rx,ry,rz);part.updateMatrix()
 const m=ship?combined.multiplyMatrices(ship.matrix,part.matrix):part.matrix
 type.setMatrixAt(type.count,m);type.setColorAt(type.count++,paint.setHex(color))
 }
 const burns=[]
 for(let i=0;i<rounds.length;i++){
 const r=rounds[i];if(r.to<0)continue
 const ash=group(crossfire)
 const clouds=Array.from({length:10},(_,n)=>smoke(ash,n<4?0x3c3030:0x675d5b))
 const flame=mesh(ash,bulb,fireMat)
 gleam(flame,0,0,0,0xff6d12,4,3)
 burns.push({r,ash,clouds,flame})
 }
 return function(s){
 const live=flightMode()
 function flightMode(){return s>1935&&s<2230}
 crew.visible=scraps.visible=live
 if(!live)return
 crew.count=scraps.count=0
 for(let i=0;i<ships.length;i++){
 const {o,z}=ships[i]
 if(z<s-48||z>s+134)continue
 o.updateMatrix()
 const side=i%2?-1:1,coat=side>0?0xecebd9:0x793027,trousers=side>0?0x153957:0x242137
 for(let j=0;j<7;j++){
 const x=(j-3)*8.4,deck=5.27,rail=side*(8.11+.3*sin(27*j))
 const n=j+11*i,beat=.5+.5*sin(time*4.16+n*.71)
 let flinch=0
 for(const r of rounds)if(r.from===i||r.to===i)flinch=Math.max(flinch,bellRide(s-(r.from===i?r.fire:r.land)-6,9)*bellRide(x-4.2*r.index,14))
 const kneel=.36*beat+.61*flinch
 const hip=deck+1.21-.65*kneel,lean=side*(.18+.39*beat-.49*flinch),chest=hip+.6-.19*kneel
 for(let k of [-1,1]){
 push(crew,o,trousers,x+k*.24,deck+.56-.21*kneel,rail-k*.16,.195,.69-.19*kneel,.23,k*.22)
 push(crew,o,coat,x+k*.45,chest+.04,rail+lean+.33*side,.153,.56,.18,side*(.77+.6*beat),0,-k*.22)
 push(crew,o,0xba774a,x+k*.43,chest-.23,rail+lean+.76*side,.16,.22,.16,side*1.3)
 }
 push(crew,o,coat,x,chest,rail+lean,.51,.8,.36,lean*.74)
 push(crew,o,side>0?0x203a5e:0xc43826,x,hip+.07,rail,.48,.135,.42)
 push(crew,o,0xd69565,x,chest+.91,rail+1.54*lean,.32,.39,.32)
 push(crew,o,side>0?0xf9f5dc:0x301a1a,x,chest+1.17,rail+1.54*lean,.39,.2,.39)
 push(scraps,o,side>0?0x2e6784:0xc12212,x,chest+1.1,rail+1.54*lean+.2*side,.67,.091,.63)
 }
 }
 for(const {r,ash,clouds,flame} of burns){
 const t=(s-r.land)/30,k=r.to%2?-1:1
 ash.visible=t>=0&&t<2.9
 if(!ash.visible)continue
 ash.position.copy(r.target)
 const fade=1-hill((t-1.85)/1.04)
 flame.position.y=.98+.33*sin(32*t)
 flame.scale.set(1.9,2.74+1.14*sin(31*t),1.67).multiplyScalar(fade)
 for(let j=0;j<clouds.length;j++){
 let f=t*(.71+.38*sin(j*17)**2)-.056*j
 let c=clouds[j];c.visible=f>0;if(!c.visible)continue
 c.position.set(k*(.3+2*f)+1.36*sin(j*11),1.7+f*(8+2.7*sin(j*19)),f*(1.12+3.5*cos(37*j)))
 c.scale.setScalar(Math.min(10,2+7*f));c.material.opacity=.72*fade*(1-hill((f-.21)/2.1))
 }
 if(t>.84)continue
 for(let j=0;j<34;j++){
 const h=sin(j*61.7),u=t*(1+.45*cos(48*j)),v=r.target
 const w=.08+.08*Math.abs(h)
 push(scraps,null,j%3?0x4c2919:0xe4b45f,v.x+k*u*(4+3*sin(17*j)),v.y+(6+10*h)*u-15*u*u,v.z+u*9*cos(11*j),w,w,.41+.52*h*h,u*13+j,j*.62,t*17)
 }
 }
 for(const b of [crew,scraps]){
 b.visible=b.count>0
 if(b.count){b.instanceMatrix.needsUpdate=true;b.instanceColor.needsUpdate=true}
 }
 }
})()

const drops=phoneMode?165:370
 const foamMat=new T.MeshBasicMaterial({color:0xe0faff,transparent:true,opacity:.9,depthWrite:false})
 const coreGeo=new T.CylinderGeometry(.44,1,1,18,28,1,true)
 for(let j=0;j<coreGeo.attributes.position.count;j++){
 const v=coreGeo.attributes.position,x=v.getX(j),y=v.getY(j),z=v.getZ(j),r=.98+.24*sin(x*14+y*12)+.19*sin(y*37+z*15)
 v.setXYZ(j,x*r,y+.044*sin(z*24+x*13),z*r)
 }
 const churn=new T.ShaderMaterial({
 uniforms:{grain:{value:grain},clock:coastAge},transparent:true,depthWrite:false,
 vertexShader:`varying vec3 w;varying float top;
 void main(){
 vec4 pos=modelMatrix*vec4(position,1.);w=pos.xyz;top=position.y+.5;
 gl_Position=projectionMatrix*viewMatrix*pos;}`,
 fragmentShader:noiseCode+`
 varying vec3 w;varying float top;uniform float clock;
 void main(){
 vec2 p=vec2((w.x+.67*w.z)*3.3,w.y*1.1-clock*15.);
 float wave=mist(p*1.6);
 float fleck=mist(p*5.+wave*4.);
 float a=smoothstep(.20,.65,.56*wave+.44*fleck-.24*top*top);
 vec3 water=mix(vec3(.09,.39,.58),vec3(1.17,1.31,1.42),smoothstep(.22,.68,wave*.5+fleck*.5));
 gl_FragColor=vec4(water,a);
 #include <colorspace_fragment>
 }`})

 const spouts=strikes.map(([z,k],i)=>{
 const g=group(crossfire),shot=rounds.find(b=>b.n===i)
 g.position.copy(shot.target)
 const spray=new T.InstancedMesh(rock,foamMat,drops);spray.frustumCulled=false;g.add(spray)
 const veil=Array.from({length:17},()=>smoke(g,0xe3faff))
 const foam=mesh(g,new T.PlaneGeometry(1.75,1.75),new T.MeshBasicMaterial({map:cloudMap,color:0xd6fcff,transparent:true,side:T.DoubleSide,depthWrite:false}))
 foam.rotation.x=-PI/2;foam.position.y=.29
 const jets=Array.from({length:13},(_,j)=>{
 const o=mesh(g,coreGeo,churn)
 return o
 })
 return {g,spray,veil,foam,jets,land:shot.land}
 })
 const bead=new T.Object3D()
 function burst38(b,t){
 const {g,spray,veil,foam,jets}=b
 g.visible=t>0&&t<1.78;if(!g.visible)return
 foam.scale.setScalar(2+14*t);foam.material.opacity=.97*(1-hill(t/1.15))
 jets.forEach((o,j)=>{
 const a=j*2.4,u=Math.max(0,t-.016*(j%5)),v=51-2.5*j
 let h=Math.max(.001,u*(v-36*u)),r=.16+j*.014
 o.visible=h>.03
 o.scale.set(r*4,h,r*4)
 o.rotation.set(.034*j*cos(a),0,.034*j*sin(a))
 o.position.set(-.017*j*h*sin(a),h*.47-.22,.017*j*h*cos(a))
 })
 veil.forEach((o,j)=>{
 const u=Math.max(0,t-.014*j),h=u*(50-2.55*j-29*u)
 o.position.set(cos(2.4*j)*u*j*.49,h,sin(2.4*j)*u*j*.49)
 o.scale.setScalar(2.9+u*5.3);o.material.opacity=.91*hill(u*9)*(1-hill((u-.48)/.84))
 })
 for(let j=0;j<drops;j++){
 const u=Math.max(0,t-.17*(.5+.5*sin(j*59))),a=j*2.4,v=5+48*((j*.618)%1),r=u*(2+(.5+.5*cos(93*j))*(15-v*.23))
 const h=u*(v-29*u),w=(.036+.119*(.5+.5*sin(31*j)))*(1-hill((t-1.25)/.51))
 bead.position.set(cos(a)*r,h,sin(a)*r)
 bead.scale.set(w,w*(1+Math.abs(v-58*u)*.096),w)
 bead.rotation.set(.42*sin(a),a,.44*cos(a));bead.updateMatrix();spray.setMatrixAt(j,bead.matrix)
 }
 spray.instanceMatrix.needsUpdate=true
 }
 function port(id,i,out){
 const o=ships[id].o
 return o.localToWorld(out.set(i*4.2,1.43,id%2?-13.18:13.18))
 }
 function volley(s){
 crossfire.visible=s>1980&&s<2190
 if(!crossfire.visible){for(const b of rounds)b.started=false;return}
 for(const b of rounds){
 const {g,source,target,from,to,index,muzzle,blast,trail,shell,fire,land}=b
 g.visible=s>=fire&&s<land+28
 if(!g.visible){b.started=false;continue}
 if(!b.started){port(from,index,source);b.started=true}
 if(to>=0)port(to,index,target)
 const age=(s-fire)/30,u=clamp((s-fire)/(land-fire)),hit=(s-land)/30
 muzzle.position.copy(source);muzzle.visible=age<.26;muzzle.scale.setScalar(1.95*(1-hill(age/.26)))
 blast.visible=to>=0&&hit>=0&&hit<.54;blast.position.copy(target);blast.scale.setScalar(3.6*(1-hill(hit/.54)))
 shell.visible=s<land
 function arc(p,f){p.lerpVectors(source,target,f);p.y+=(to<0?9:14)*f*(1-f)}
 arc(shell.position,u)
 trail.forEach((o,j)=>{
 const f=clamp(u-.036*j)
 if(j<5){arc(o.position,f);o.scale.setScalar(.94+j*.26);o.material.opacity=.81*(1-hill(hit/.19))}
 else{
 o.position.copy(j>6&&hit>0&&to>=0?target:source)
 o.position.y+=age*(j-4)*1.14;o.position.x+=sin(j*21)*age*2.45
 o.scale.setScalar(1.6+age*4.6);o.material.opacity=.76*(1-hill(age/1.56))
 }
 })
 }
 for(const b of spouts)burst38(b,(s-b.land)/30)
 }

 function illuminate(s,slots){
 let n=0
 for(const r of rounds){
 if(!r.g.visible||n>=slots.length)continue
 const impact=s>=r.land,k=impact?bellRide(s-r.land,5):bellRide(s-r.fire,4.4)
 if(k<.015)continue
 const light=slots[n++]
 light.position.copy(impact?r.target:r.source);light.position.y+=1.45
 light.decay=1.66;light.distance=29
 light.intensity=(impact&&r.to<0?69:280)*k
 light.color.setHex(impact&&r.to<0?0x74dfff:0xff9429)
 }
 }
primer39.add(crossfire)
return {point,build,run,sound38,illuminate}
})()

