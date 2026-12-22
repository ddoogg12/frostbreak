const beam71=(()=>{
 const shapes=[],plane=new T.PlaneGeometry(1,1,1,1)
 for(let i=0;i<4;i++){
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,
   uniforms:{a71:{value:V()},b71:{value:V()},pulse71:{value:0},fade71:{value:0}},
   vertexShader:`
    uniform vec3 a71,b71; varying vec2 ray71;
    void main(){
     vec3 a=(viewMatrix*vec4(a71,1.)).xyz,b=(viewMatrix*vec4(b71,1.)).xyz;
     vec3 p=mix(a,b,uv.x);
     vec3 across=normalize(cross(b-a,(a+b)*.5)+vec3(.00001));
     float r=clamp(-p.z*.056+.54,.57,5.7);
     p+=across*position.y*r*2.;
     ray71=vec2(uv.x,position.y*2.);
     gl_Position=projectionMatrix*vec4(p,1.);
    }`,
   fragmentShader:`
    varying vec2 ray71;uniform float pulse71,fade71;
    void main(){
     float x=ray71.x,y=ray71.y;
     float d=abs(y)/(.67+.33*x);
     float streak=.5+.5*cos(31.*x-pulse71*25.);
     float core=1.-smoothstep(.041,.088,d);
     float gold=1.-smoothstep(.10,.235,d);
     float flare=exp(-5.*d*d);
     float edge=exp(-1100.*pow(abs(d-.31-.024*streak),2.));
     vec3 c=mix(vec3(1.,.36,.001),vec3(1.,.91,.005),gold);
     c=mix(c,vec3(1.,1.,.94),core);
     float alpha=clamp(.52*flare+.84*gold+.39*edge+.17*streak*flare,0.,1.);
     gl_FragColor=vec4(c,alpha*fade71*smoothstep(.0,.026,x));
     #include <colorspace_fragment>
    }`})
  mat.forceSinglePass=true
  const o=mesh(world,plane,mat);o.frustumCulled=false;o.renderOrder=23-i;o.visible=false;shapes.push(o)
 }
 const star=glint(world,0,0,0),flash=glint(world,0,0,0)
 for(const o of [star,flash]){o.visible=false;o.renderOrder=26;o.material.blending=T.NormalBlending}
  // Smooth diffraction spikes and a tight white core instead of solid polygons.
 const flareMap=(()=>{
  const c=document.createElement('canvas');c.width=c.height=256
  const ctx=c.getContext('2d'),pixels=ctx.createImageData(256,256)
  for(let j=0;j<256;j++)for(let i=0;i<256;i++){
   let x=(i-127.5)/128,y=(j-127.5)/128,r=Math.hypot(x,y)
   const X=Math.abs(x),Y=Math.abs(y)
   const rays=Math.exp(-85*Y-2*X)+Math.exp(-100*X-3*Y)+.61*Math.exp(-85*Math.abs(X-Y)-4*r)
   const white=Math.exp(-110*r*r)+.71*rays
   let k=4*(256*j+i)
   pixels.data.set([255,191+64*clamp(white+.4*Math.exp(-12*r*r)),245*clamp(white),
    255*clamp(1.7*Math.exp(-33*r*r)+.62*Math.exp(-6*r*r)+3*rays)*(1-hill((r-.72)/.28))],k)
  }
  ctx.putImageData(pixels,0,0)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map
 })()
 star.material.map=flash.material.map=flareMap

 const lamp=new T.PointLight(0xffd518,0,34,1.7)
 world.add(lamp);lightSlots39.register(lamp)
 return (t,nodes,times,j,p,e)=>{
  shapes.forEach(o=>o.visible=false);star.visible=flash.visible=false;lamp.intensity=0
  if(!nodes||e<.002)return
  for(let i=0;i<4&&j>=i;i++){
    const u=shapes[i].material.uniforms,idx=j-i
    const fade=i===0?e:e*(1-hill((t-times[idx+1])/.82))
    const a=nodes[idx],b=i===0?p:nodes[idx+1]
    if(fade<.01||a.distanceToSquared(b)<.005||t<times[0])continue
    u.a71.value.copy(a);u.b71.value.copy(b);u.fade71.value=fade;u.pulse71.value=t
    shapes[i].visible=true
  }
  const hit=bellRide(t-times[j],.095)+bellRide(t-3.17,.09)
  const size=clamp(.48*p.distanceTo(cam.position),1.52,26)
  star.visible=true;star.position.copy(p);star.scale.setScalar(size*(1+.65*hit)*e);star.material.rotation=.19*sin(6*t)
  flash.visible=true;flash.position.copy(nodes[j]);flash.scale.setScalar(size*hit*1.7*e);flash.material.rotation=t*4
  lamp.position.copy(p);lamp.intensity=e*(115+210*hit)
 }
})()

const lens70=new T.PerspectiveCamera(),launch70=V(),gaze70=V()
let track70=0,stamp70=-1
function transit70(s,bt){
 track70=0;beam71(0);escort71.visible=flying34&&s>2810&&s<3108
 if(s<2895||bt>=5.77){stamp70=-1;return}
 const t=bt<0?(s-2921)/30:bt
 const launch=rider.localToWorld(V(0,2.86,.02))
 if(t<-.59||stamp70<0||s<stamp70)launch70.copy(t<-.59?launch:road(2927,-10,16))
 stamp70=s
 const land=V(flying34?-73:X(3109)+14,13.6,-3109)
 const nodes=[launch70,road(2941,11,9),road(2965,-14,21),
 flying34?V(-42,14,-3008):road(2991,14,11),
 flying34?V(-84,26,-2991):road(3020,-18,25),
 flying34?V(-37,19,-3016):road(3053,13,10),
 flying34?V(-39,16,-3058):road(3080,-15,19),
 flying34?V(-92,20,-3047):road(3094,12,9),land]
 const times=[-.59,-.29,.04,.42,.86,1.41,1.99,2.56,3.17]
  const disappear=hill((t+.86)/.235),appear=hill((t-3.12)/.53)
 const phase=disappear*(1-appear)
 rider.visible=phase<.997
 if(phase>.09&&rider.visible){
   rider.updateWorldMatrix(true,false)
   dissolve69.phase69.value=phase;dissolve69.clock69.value=time
   dissolve69.intoLight69.value.copy(rider.matrixWorld).invert()
   rider.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.material.transparent){skin44.push([o,o.material]);o.material=shine44}})
 }
 let j=0;while(j<7&&t>=times[j+1])j++
 const q=clamp((t-times[j])/(times[j+1]-times[j]))
 const src=nodes[j],p=src.clone().lerp(nodes[j+1],q)
 // Light crosses the actual flight line, with the apex offset from the visor.
 if(j===4||j===6){
   const left=j===4,at=left?1.15:2.31,side=left?1:-1
   const near=flying34?broadside42.path(at):cam.position.clone()
   near.add(V(.23*side,left?.12:.36,-(left?2.8:2.15)))
   const sweep=V(side*4.1,left?-.97:.82,-.28)
   const edge=near.clone().sub(sweep),far=near.clone().add(sweep)
   if(t<at-.062)p.lerpVectors(src,edge,clamp((t-times[j])/(at-.062-times[j])))
   else if(t<at+.062)p.lerpVectors(edge,far,(t-at+.062)/.124)
   else p.lerpVectors(far,nodes[j+1],(t-at-.062)/(times[j+1]-at-.062))
 }
 const energy=pass35(t,-.865,-.59,3.29,3.85)
 if(t<-.59)p.copy(launch)
 if(t>3.17)p.lerp(launch,appear)
 const hot=energy*(.5+bellRide(q,.24)+.65*bellRide(t-3.21,.11))
 beam71(t,nodes,times,j,p,energy)
 if(j===4||j===6){
  const k=j===4?1:-1,dt=t-(j===4?1.15:2.31)
  const strength=pass35(dt,-.09,-.036,.069,.148)
  if(strength>.001){
   const d=V(k,k>0?-.237:.20,-.068),tail=p.clone().addScaledVector(d,-4.7)
   spark(tail,p,.28*strength,0xffcb0b)
   line(tail,p,.059*strength,0xfffada)
   for(let n=0;n<12;n++){
    const a=p.clone().addScaledVector(d,-(n%4)*.58)
    a.y+=.61*sin(4.5*n);a.z-=.34*cos(3*n)
    spark(a,a.clone().addScaledVector(d,-1.5-.9*sin(n)),.026*strength,0xffe117)
   }
  }
 }
 const near71=bellRide(t-1.15,.105)+bellRide(t-2.31,.105)
 if(t>-.59){
   const twist=1.2*t
   for(let i=0;i<21;i++){
    const a=2.4*i+twist,v=(i*.618+t*2.8)%1
    const h=p.clone().lerp(src,v*.67)
    const off=V(cos(a),sin(a),.21*sin(a*3)).multiplyScalar((.13+.94*v)*(1-.72*near71))
    h.add(off)
    spark(h,h.clone().lerp(src,.06+.14*v),(.15+.26*v)*energy,0xffe600)
   }
 }
  for(let i=0;i<4;i++){
  const a=i*PI/4+.16*t,ray=V(cos(a),sin(a),0).multiplyScalar(hot*(i%2?2.1:5.8)*(1-.85*near71))
  spark(p.clone().sub(ray),p.clone().add(ray),.47*energy,0xffe016)
 }
 if(t<-.55||t>2.91){
   const f=t<0?disappear:1-appear, power=t<0?energy:pass35(t,2.91,3.17,3.48,3.85)
   for(let i=0;i<82;i++){
    const a=i*2.399+time*2.92,dir=V(cos(a),.61*sin(i*9),sin(a))
    const mote=p.clone().add(V(0,(i%21-10)*(t<0?.72:.56),0)).addScaledVector(dir,.48+f*(1.8+7*sin(i*11)**2))
    spark(mote,mote.clone().addScaledVector(dir,.64+f*2),power*(.15+.18*cos(i*14)**2),i%3?0xffda09:0xfffbc1)
   }
 }
 goldFX.position.copy(p);goldFX.scale.set(22*hot*(1-.93*near71),14*hot*(1-.93*near71),1)
 if(t<3.58)zoneLabel.innerText='키자루　 /　 야타의 거울'
 gaze70.copy(p);track70=pass35(t,-.69,-.35,3.55,5.7)
}
aimLight70=()=>{
 if(!track70||!rider.parent.visible)return
 const age=benStart<0?-1:time-benStart, reveal=pass35(age,2.43,3.54,4.22,5.72);
 const point=gaze70.clone();point.z=Math.min(point.z,cam.position.z-11)
 if(reveal>0){
  const eye=rider.localToWorld(V(-1.3,3.59,6.55-2.43*hill((age-3.12)/1.03)))
  cam.position.lerp(eye,reveal);cam.position.y+=4.1*sin(PI*reveal)
  point.lerp(rider.localToWorld(V(.06,3.32,.46)),reveal)
  cam.fov+=reveal*(55+16*hill((1.23-cam.aspect)/.67)-cam.fov)
  flightBlend=Math.max(flightBlend,reveal)
 }
 lens70.position.copy(cam.position);lens70.lookAt(point)
 const graze=bellRide(age-1.15,.145)-bellRide(age-2.31,.136)
 cam.quaternion.slerp(lens70.quaternion,track70*(.52+.48*reveal)*(1-.97*Math.abs(graze)))
 cam.rotateZ(-.174*graze);cam.rotateX(-.057*Math.abs(graze));cam.fov+=9*Math.abs(graze)
 if(flying34&&age>3.02&&age<5.8){
   const w=pass35(age,3.02,3.69,4.46,5.77)
   const enemy=marksman.localToWorld(V(0,3.6,0))
   const face=kiz.head.getWorldPosition(V())
   const mid=enemy.clone().lerp(face,.58)
   cam.position.lerp(mid.clone().add(V(3,3,24+8*hill((1.3-cam.aspect)/.66))),w)
   lens70.position.copy(cam.position);lens70.lookAt(mid)
   cam.quaternion.slerp(lens70.quaternion,w)
 }
}

 function standoff(s,t){
 const ease=(a,b)=>hill((t-a)/(b-a)),window=(a,b,c,d)=>ease(a,b)*(1-ease(c,d));
 let enter=ease(1.74,2.98),aimGun=ease(3.42,5.85),answer=ease(6.91,7.56),out=ease(14.7,15.55),firePose=ease(11.48,12.93),recoil=bellRide(t-13.75,.155);
 let charge=window(3.47,3.99,4.15,4.64),stop=ease(4.12,4.57);
 let audio=localSpeech(16),voice=audio*window(5.94,6.13,7.78,7.95),reply=audio*window(8.76,8.91,11.96,12.14);
 
 if(t<16.81){
 zoneLabel.innerText=t<4.1?'키자루　 /　 재공격':t<8.09?'벤 베크만　 /　 움직이지 마':t<11.96?'키자루　 /　 대치':t<14.1?'벤 베크만　 /　 패왕색 패기':'섬광과 패기　 /　 충돌';
 caption.hidden=true}
 let to=V(flying34?-73:X(3109)+14,4.8+.32*sin(time*2),-3109);
 let launch=1;
 rider.position.copy(to);
 rider.rotation.y+=(-.29-.86*ease(4.12,6.41)-.17*firePose-rider.rotation.y)*launch;
 rider.scale.setScalar(5*(1-.38*launch)*(1-.001*out));





 const enemy=ship.localToWorld(marksman.position.clone());
 marksman.rotation.y=Math.atan2(to.x-enemy.x,to.z-enemy.z)-ship.rotation.y-.055;
 beck.animate(t-.98,voice);
 beck.alignWeapon(recoil);beck.pivot.rotation.x+=.042*firePose-.19*recoil;
 beck.torso.rotation.x-=.12*recoil;

 marksman.position.z=12+.07*recoil;
 const face=kiz.head,attackHand=kiz.hands[0].hand;
 const indexTip=attackHand.children[2];
 const tip=indexTip.localToWorld(indexTip.userData.tip.clone());
 charge+=window(11.64,13.39,14.39,14.89);beamTip.position.copy(rider.worldToLocal(tip.clone()));beamTip.scale.setScalar(charge*(.92+.06*sin(t*24)));
 chargeRing.rotation.z=time*.61;chargeRing.scale.setScalar(.55+.47*sin(PI*charge));
 const kEye=face.localToWorld(V(0,.055,.31)),bEye=beck.head.localToWorld(V(0,.072,.31));
 const muzzle=beck.gun.localToWorld(V(0,.116,2.24));
 acting99.focus(kiz,beck,muzzle,t)
 kEye.copy(face.localToWorld(V(0,.055,.31)))
 let kShot=rider.localToWorld(V(-1.79,4.24,4.57)),bWide=marksman.localToWorld(V(-6.6,5.35,9.4));
 let bClose=marksman.localToWorld(V(-1.54,4.04,3.1));
 let kClose=rider.localToWorld(V(-.62-.44*ease(7.46,8.71),4.13+.1*ease(7.12,7.8),2.09+.76*ease(7.93,8.79)-.63*ease(9.18,9.74)));
 let kWide=rider.localToWorld(V(-.66,4.06,3.9));
 let q=ease(5.36,6.91),back=ease(10.45,11.69),upright=hill((1.27-cam.aspect)/.79);
 let eyePos=kShot.lerp(bWide,aimGun).lerp(bClose,q).lerp(kClose,answer).lerp(kWide,back);
 let look=kEye.clone().lerp(tip,.43*charge).lerp(bEye.clone().lerp(muzzle,(.36-.23*q)*(1-.78*upright)),aimGun).lerp(kEye,answer); look.y-=answer*(.21+.13*back);
 eyePos.z+=8*(sin(PI*aimGun)+sin(PI*answer));
 eyePos.y+=3.2*sin(PI*aimGun)+2.3*sin(PI*answer);

 let weight=enter*(1-out);
 eyePos.addScaledVector(eyePos.clone().sub(look),.91*upright);
 const center=flying34?V(-79,9,-3109):road(3114,0,14.4);
 const exitPan=ease(11.76,13.41);
 const spanShot=Math.max(31,54/cam.aspect);
 eyePos.lerp(center.clone().add(V(1.4-12*upright,1.9+14*upright-3*ease(13.4,14.88),spanShot+3*ease(13.4,14.55))),exitPan);
 look.lerp(center,exitPan);
 let elevated=cam.position.clone();elevated.y+=9*sin(PI*enter);
 cam.position.lerpVectors(elevated,eyePos,weight);
 lens.position.copy(cam.position);lens.lookAt(look);
 cam.quaternion.slerp(lens.quaternion,weight);
 cam.fov+=(45+5*upright*(1-exitPan)+12*sin(PI*answer)+8*sin(PI*aimGun)+7*exitPan-cam.fov)*weight;
 if(t>11.42)crossfire(t,s,tip,muzzle,center,ease,window);
 else lastBlast=0;
 flightBlend=Math.max(flightBlend,weight)
 }

 const wingMat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clear131:{value:new T.Vector4(0,0,0,0)},fold93:{value:0},grain:{value:grain},t:{value:0},blow:{value:0},hit:{value:new T.Vector3()},spanAge:{value:0}},vertexShader:`
 attribute vec4 plume;uniform float t,spanAge,fold93;uniform vec3 hit; uniform vec4 clear131; varying vec4 view131; varying vec3 point131;
 varying vec2 a;varying vec4 shade;varying vec3 flow;
 void main(){
 a=uv;float u=a.y,k=plume.w,l=plume.z;
 vec3 p=position;
 
 // Let the primaries emerge together at the shoulder and fan out behind the portrait.
 float attach93=fold93*(1.-smoothstep(.016,.47,u));
 float root93=smoothstep(0.,.147,u);
 p.z=mix(p.z,-.64+.18*cos(plume.y)-1.42*plume.x+(p.z-1.)*root93*.36,attach93);
 p.y+=attach93*(.23+.37*root93+.17*sin(plume.y));
 p.x+=attach93*(.2*k+.13*sin(plume.y));
 float phase=t*4.2-3.6*u+.31*k-.93*plume.x;
 p.z+=u*(.81*sin(phase*1.22)+.18*cos(phase*2.32+plume.y));
 float wind=sin(phase)+.26*sin(phase*2.1+.4*plume.y);
 p.y+=u*(1.37+1.14*u)*wind+u*u*(.31*sin(t*8.1+plume.y-5.*u)+.16*sin(t*11.-u*16.));
 p.z+=u*u*(.75*sin(phase-1.7)+.44*sin(phase*1.86+plume.y));
 float d=length(vec2(k*1.26+p.x-hit.x,p.z-hit.z));
 float age=spanAge-d*.029;
 float response=smoothstep(-.04,.045,age)*exp(-max(0.,age)*5.3);
 float force=response*exp(-d*.12);
 p.y-=3.6*force*cos(age*13.);
 p.z+=.47*force*sin(11.*age+plume.y);
 shade=vec4(plume.y,l,force,response);
 flow=vec3(p.x*k,p.z,p.y);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); view131=vec4((viewMatrix*vec4(clear131.xyz,1.)).xyz,clear131.w);point131=(modelViewMatrix*vec4(p,1.)).xyz;
 }`,
 fragmentShader:noiseCode+`
 varying vec2 a;varying vec4 shade;varying vec3 flow;uniform float t,blow; varying vec4 view131; varying vec3 point131;
 void main(){
 float u=a.y,v=abs(a.x*2.-1.),edge=1.-v;
 float h=shade.x,layer=shade.y;
 vec2 q=vec2(a.x*2.7+h,u*9.4-t*(3.4+.51*sin(h)));
 float f=mist(q+vec2(.56*sin(u*12.-t*5.+h),.74*cos(q.x)));
 float wake=mist(vec2(flow.y*.56+f*2.,flow.x*.47-t*2.26));
 float curl=mist(vec2(a.x*5.+h+1.28*f,u*13.7-t*5.3));
 float flame=.61*wake+.39*curl;
 
 float barb93=sin(94.*u+9.*v+3.*sin(q.y+.67*h)+4.*curl);
 float filament93=(.5+.5*barb93)*(1.-smoothstep(.8,2.7,fwidth(94.*u+9.*v)));
 float cut=(1.-smoothstep(.58,.99,u))*.53+edge*.38+.74*flame-.51*smoothstep(.73,1.,v)*(1.04-.37*filament93)-.35*(1.-smoothstep(.0,.056,u));
 if(view131.w>0.){
   float depth=point131.z-view131.z;
   vec2 delta=point131.xy*(view131.z/min(-.001,point131.z))-view131.xy;
   float radial=length(delta*vec2(1.14,1.))/max(.01,-view131.z);
   cut-=1.6*smoothstep(.12,.87,view131.w)*smoothstep(-.18,.0,depth)*(1.-smoothstep(.22,.38,radial));
 }
 if(cut<.42)discard;
 float vein=exp(-v*13.)+.32*pow(.5+.5*sin(a.x*35.-u*62.+curl*6.),8.);
 float stream=smoothstep(.27,.77,f+.38*(wake-.55));
 vec3 col=mix(vec3(.001,.129,.31),vec3(.012,.95,1.17),stream);
 col*=.49+.45*edge+.126*layer+.22*filament93;
 col+=vec3(.006,.107,.161)*pow(max(0.,1.-v),3.)*(.64+.36*sin(22.*u-8.*t));
 col+=vec3(.09,.79,1.19)*(vein*.52+smoothstep(.6,.96,u)*flame+shade.w*.37);
 float gold=smoothstep(.586,.71,flame+.20*shade.z+.058*sin(12.*u-4.*t+h)+.067*edge);
 col=mix(col,vec3(2.28,1.16,.093),gold);
 col+=vec3(1.83,1.14,.46)*shade.z;
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});
 const fins=[];
 function wingRoots69(q,clearance=0){
 for(let [j,fin] of fins.entries()){
 const arm=marco.hands[j];
 arm.socket.visible=q===0;
 fin.position.set(1.26*arm.k,1.96,0);
 if(q>0)fin.position.lerp(guardian.worldToLocal(arm.socket.getWorldPosition(V())).add(V((-.085+.27*clearance)*arm.k,.25-.14*clearance,-.48*clearance)),q);
 }
 }
 for(let k of [-1,1]){
 let fin=part(guardian,1.26*k,1.96,0);fins.push(fin);
 let pos=[],uv=[],meta=[],ix=[];
 for(let layer=0;layer<3;layer++){
 let count=[23,19,14][layer];
 for(let j=0;j<count;j++){
 let a=j/(count-1),key=j*15.27+layer*3.16+k;
 let len=(11.37+9.5*sin(.19+2.64*a)+1.34*sin(key))*(1-.255*layer);
 for(let m=0;m<=20;m++)for(let n=0;n<=6;n++){
 let u=m/20,v=n/3-1,idx=pos.length/3;
 let breadth=(.44+.62*sin(PI*u)+.13*layer)*(1-.98*u**4);
 let reach=len*u+v*breadth*(a-.43)*1.52;
 let arch=2.24*sin(PI*u)-1.39*u*u+.32*v*v+.47*cos(a*5)-layer*.59+.095*sin(key);
 pos.push(k*reach,arch,3.49-a*7.4+(5.6-19*a)*u+v*breadth+.34*sin(key)*u);
 uv.push(n/6,u);meta.push(a,key,layer,k);
 if(m*n)ix.push(idx-8,idx-7,idx,idx-8,idx,idx-1)
 }}}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('plume',new T.Float32BufferAttribute(meta,4));g.setIndex(ix);mesh(fin,g,wingMat)
 }

 const trails=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({transparent:true,opacity:.69,depthWrite:false,blending:T.AdditiveBlending}),160);
 guardian.add(trails);trails.frustumCulled=false;
 const fireObj=new T.Object3D();
 for(let j=0;j<160;j++)trails.setColorAt(j,new T.Color(j%3?0x07b8ff:0xffef08));
 const armorGlow=flare(guardian,0,.4,-1,0x00b7ff,13,12);

 // Zoan form. Coordinates are in the existing wing root space; the beak is local +Z.
 const changeForm=(()=>{
 const blade34=new34('PhoenixFeather'),bladeMat34=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,opacity:.83,depthWrite:false,blending:T.AdditiveBlending});
 const feather34=new T.InstancedMesh(blade34,bladeMat34,56),pose34=new T.Object3D(),tint34=new T.Color();
 feather34.frustumCulled=false;guardian.add(feather34);
 for(let j=0;j<56;j++)feather34.setColorAt(j,tint34.setHex(j%7===1?0xffba38:j%3?0x108fff:0x7cffff))
 const light34=new T.PointLight(0x45dbff,0,24,2);light34.position.set(-1,.85,1.9);guardian.add(light34)
lightSlots39.register(light34);
 function scatter34(s,impact){
 light34.intensity=impact*345;feather34.count=0;
 for(let i=0;i<56;i++){
 const j=i%3,a=i*2.4,t=(s-[2745,2789,2822][j]-.12*(i%9))/23;
 if(t<=0||t>=1)continue;
 let r=Math.sqrt(t)*(5.3+5*sin(i*27)**2),k=[-4.7,4.38,-2.86][j];
 pose34.position.set(k*(1-t)+cos(a)*r,1.06+sin(a)*r*.53-5.7*t*t,1.28+t*(6.3+4*cos(i*7)**2))
 pose34.rotation.set(.53*sin(i+t*9),i+t*4,a+t*(i%2?5:-5))
 const f=(.88+.47*cos(i))*sin(PI*t)**.57;
 pose34.scale.set(1.53*f,1.91*f,f);pose34.updateMatrix();feather34.setMatrixAt(feather34.count++,pose34.matrix)
 }
 feather34.instanceMatrix.needsUpdate=true
 }

 const firebird=group(guardian),skull=part(firebird,0,1.02,3.14);
 const ivory=new T.MeshStandardMaterial({color:0xffdc65,emissive:0xcf6211,roughness:.42,metalness:.13,side:T.DoubleSide});
 const ember=new T.MeshBasicMaterial({color:0xffef80,side:T.DoubleSide});
 const abyss=new T.MeshBasicMaterial({color:0x031536,side:T.DoubleSide});
 const air={t:{value:0},shock:{value:0},grain:{value:grain}};
 const plumage=new T.ShaderMaterial({uniforms:air,side:T.DoubleSide,
 vertexShader:`
 varying vec3 ip,N,E;
 void main(){
 ip=position;N=normalMatrix*normal;vec4 eye=modelViewMatrix*vec4(position,1.);E=-eye.xyz;
 gl_Position=projectionMatrix*eye;
 }`,fragmentShader:noiseCode+`
 varying vec3 ip,N,E;uniform float t,shock;
 void main(){
 vec2 p=vec2(ip.x*3.2+ip.y*1.33+.3*sin(ip.z*4.+t*5.),ip.z*1.6+t*3.85+ip.y*.79);
 float swirl=mist(p+mist(p*.8+2.3)*2.);
 float fuel=mist(p*1.87+vec2(swirl*3.2,.6*swirl));
 float edge=pow(clamp(1.-abs(dot(normalize(N),normalize(E))),0.,1.),1.5);
 float heat=smoothstep(.22,.74,.66*swirl+.34*fuel);
 vec3 c=mix(vec3(.001,.18,.31),vec3(.016,.98,1.22),heat);
 c+=vec3(.05,.66,1.12)*(edge+.24*shock);
 c=mix(c,vec3(2.2,1.28,.08),smoothstep(.635,.74,swirl*.56+fuel*.44+.065*edge));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});
 function loft(parent,material,sections){
 // Each section carries station, keel height, width and thickness.
 const geo=new T.BufferGeometry(),v=[],indices=[];
 const M=22;
 for(let j=0;j<sections.length;j++){
 let [z,y,w,d]=sections[j];
 for(let i=0;i<M;i++){
 let a=i*PI*2/M;
 v.push(w*cos(a),y+d*sin(a),z);
 if(j>0){
 let k=j*M+i,l=j*M+(i+1)%M;
 indices.push(k-M,l-M,k,l-M,l,k)}
 }}
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(indices);geo.computeVertexNormals();
 return mesh(parent,geo,material)
 }
const breast69=plumage.clone()
 breast69.uniforms=air
 breast69.fragmentShader=plumage.fragmentShader.replace('gl_FragColor=vec4(c,1.);',`
  vec2 m=vec2(ip.x,(ip.z-.68)*.85);
  float spoke=min(max(abs(m.x)-.09,abs(m.y)-.94),max(abs(m.y-.22)-.081,abs(m.x)-.83));
  float curve=max(abs(length(m-vec2(0.,.31))-.7)-.092,m.y-.36);
  float brand=1.-smoothstep(-.028,.034,min(spoke,curve)+.023*sin(7.*m.y+t*3.));
  c=mix(c,vec3(.003,.036,.14),brand*(1.-smoothstep(-.81,-.33,ip.y))*.91);
  gl_FragColor=vec4(c,1.);`)
 sc34('PhoenixBody',loft(firebird,breast69,[[-6.1,1.55,.02,.04],[-4.4,1.34,.75,.64],[-2.6,.69,1.42,1.05],[-.6,.28,2.08,1.64],[.63,.21,2.18,1.85],[1.67,.28,1.84,1.69],[2.3,.46,1.37,1.33],[3.31,.84,.88,.93],[3.87,1,.18,.22]]));
sc34('PhoenixHead',loft(skull,plumage,[[-1.87,.38,.22,.2],[-.9,.32,.93,1.13],[0,.23,1.22,1.23],[.6,.03,1.18,1.09],[1.16,-.19,.87,.78],[1.48,-.29,.32,.42]]));
 // Beak hook, dark gape, lower mandible and swept eye rims.
skull.name='FlameSkull69';const billRoot69=part(skull,0,0,.31)
 billRoot69.scale.set(.84,.82,.66)
 sc34('PhoenixBill',loft(billRoot69,ivory,[[.76,-.28,.82,.44],[1.43,-.32,.76,.46],[2.07,-.48,.52,.35],[2.56,-.71,.31,.29],[2.79,-.97,.13,.27],[2.73,-1.27,.024,.045]]));
 loft(billRoot69,abyss,[[.79,-.69,.52,.15],[1.37,-.79,.685,.1],[2.21,-.92,.38,.102],[2.64,-1.04,.04,.087]]);
 const jaw=part(billRoot69,0,-.81,.71);jaw.name='FlameJaw69'
sc34('PhoenixJaw',loft(jaw,ivory,[[0,-.04,.58,.2],[.55,-.16,.64,.28],[1.12,-.26,.41,.169],[1.89,-.34,.047,.05]]));
 const ankles=[];
 for(let k of [-1,1]){
 let eye=part(skull,.673*k,.125,1.088);eye.rotation.y=.55*k;eye.rotation.z=.18*k;
 const rim=new T.MeshBasicMaterial({color:0x008698})
 const lens=new T.MeshBasicMaterial({color:0x27d5d6})
 ell(eye,rim,0,.06,-.014,.609,.59,.115)
 ell(eye,lens,0,.06,.018,.551,.53,.109)
 ell(eye,abyss,0,0,.104,.418,.109,.049);
 ell(eye,ember,0,-.01,.127,.392,.078,.044);
 ell(eye,abyss,-.065*k,.015,.157,.078,.074,.032);
 bar(eye,rim,[-.39*k,.055,.173],[.52*k,.122,.096],.042,.009);
 bar(eye,rim,[-.61*k,.014,.03],[-.48*k,.035,.095],.055,.04);
 ell(billRoot69,abyss,k*.392,-.173,1.813,.082,.032,.064);
 bar(skull,ember,[k*.681,-.74,1.09],[k*1.17,-.524,-.38],.063,.006);
 let leg=part(firebird,.97*k,-.82,-.84);ankles.push(leg);
 ell(leg,plumage,0,-.23,-.19,.47,.72,.66);
 bar(leg,ivory,[0,-.33,-.45],[.31*k,-1.12,-.99],.233,.136);
 for(let i=-1;i<=1;i++){
 let tip=part(leg,.31*k,-1.1,-.99);tip.rotation.y=i*.45;
 loft(tip,ivory,[[-.12,0,.084,.06],[.04,.02,.13,.14],[.48,.016,.098,.088],[.69,-.068,.076,.071],[.76,-.23,.029,.024]]);
 }
 }
 // Unbroken ribbons advect away from brow, cheek, breast and tail. One draw for each rig segment.
 const flame=new T.ShaderMaterial({side:T.DoubleSide,uniforms:air,transparent:true,depthWrite:false,
 vertexShader:`
 varying vec2 a;varying vec2 tag;attribute vec3 trail;uniform float t,shock;
 void main(){
 a=uv;tag=trail.xy;vec3 p=position;
 float u=a.y,s=trail.x,phase=u*7.3-t*4.9+s;
 float reach=trail.z;
 p.xy+=vec2(sin(phase*.86+s)+.21*cos(phase*2.6),cos(phase)+.28*sin(phase*2.3))*(reach*.073+.12)*u*u;
 p.y+=shock*u*u*.79;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,fragmentShader:noiseCode+`
 uniform float t,shock;varying vec2 a,tag;
 void main(){
 float v=a.x*2.-1.,u=a.y;
 vec2 q=vec2(v*1.72+tag.x,u*6.5-t*(3.55+.69*sin(tag.x)));
 float n=mist(q+mist(q*1.4)*1.48);
 float f=(1.-abs(v))*.5+n*.76-.43*u;
 float alpha=smoothstep(.245,.59,f)*smoothstep(0.,.13,u)*(1.-smoothstep(.73,1.,u));
 vec3 c=mix(vec3(.005,.36,1.37),vec3(.03,1.45,1.56),smoothstep(.36,.8,f));
 c=mix(c,vec3(2.,1.22,.095),smoothstep(.67,.79,n+tag.y*.21+.05*shock));
 gl_FragColor=vec4(c,alpha*.94);
 #include <colorspace_fragment>
 }`});
 function fan(parent,create){
 const v=[],uv=[],tag=[],ix=[];
 create((x,y,z,ex,ey,ez,w,key,gold,slope)=>{
 let start=v.length/3;
 for(let j=0;j<=18;j++)for(let i=0;i<=4;i++){
 let u=j/18,q=i*.5-1,r=w*(.53+.58*sin(PI*u))*(1-u*u)*q;
 v.push(x+(ex-x)*u+r*cos(slope),y+(ey-y)*u+sin(PI*u)*w+r*sin(slope),z+(ez-z)*u);
 uv.push(i*.25,u);tag.push(key,gold,Math.abs(ez-z));
 let a=start+j*5+i;
 if(i*j)ix.push(a-6,a-5,a,a-6,a,a-1)
 }});
 let g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('trail',new T.Float32BufferAttribute(tag,3));
 g.setIndex(ix);let fl=mesh(parent,g,flame);fl.frustumCulled=false;
 }
 fan(skull,ribbon=>{
 for(let i=-4;i<=4;i++){
   const a=i/4;
   ribbon(.57*a,1.02,1.04,a*1.35,4.3-2.16*Math.abs(a),-1.23+.47*sin(i*4),.46,5.4*i,1.54,.32*a)
 }
 for(let i=-6;i<=6;i++){
   const a=i/6;
   ribbon(a*.81,-.49,1.07,a*2.54,-1.48+.48*sin(i*2),-1.76,.45,6.6*i,.23,1.08*a)
 }
 for(let i=-5;i<=5;i++){
 let k=i/5;
 ribbon(k*.93,.68,.57,k*2.7,3.8-1.7*Math.abs(k),-5+2.11*sin(i*12),.6,i*8.5,.87,i*.29);
 }
 for(let k of [-1,1])for(let i=0;i<6;i++){
 ribbon(.96*k,.48-.24*i,.93,k*(3.54-i*.21),1.18-.58*i,-3.97+sin(i*7),.58,4*k+i,+(i===2),k*1.23)
 }});
 fan(firebird,ribbon=>{
 for(let i=-7;i<=7;i++){
 let a=i/7;
 ribbon(a,1.14,-2.42,a*8.94,-3.87+2.27*cos(i*5.8),-22.4+7.8*Math.abs(a)+sin(i*9.1)*4.96,1.22,i*7.7,+(i%3===0),i*.53)
 }
 for(let i=0;i<23;i++){
 let a=i*.89;
 ribbon(1.88*cos(a),.37+1.48*sin(a),1.49,3.42*cos(a),.78+3.17*sin(a),-6.45+2.2*cos(i*4.61),.85,i*3.8,+(i%4===0),a+1.57)
 }});
 bird69=()=>({node:firebird.clone(true),air});warmBird69();
pilot87.rescue(bird69(),fins,wingMat);scene.userData.phoenix120={bird69,fins,wingMat};
 const gleamBurst=flare(guardian,0,.3,1,0xbaffff,25,24);
 return (s,impact)=>{
scatter34(s,impact);
 let band=(a,b,c,d)=>hill((s-a)/(b-a))*(1-hill((s-c)/(d-c)));
 let form=flying34?band(2496,2520,2641,2667)+(regular107()?band(2726,2742,2825,2842):band(2704,2723,2825,2842)):band(2585,2610,2641,2667)+band(2716,2737,2825,2842);
 let burst=sin(form*PI);
 phoenix.visible=form<.997;
 phoenix.scale.setScalar(2.01);blue69.clock.value=time;blue69.heat.value=-.53+1.83*form;
 phoenix.position.y=-4.65;
 gleamBurst.material.opacity=burst;
 gleamBurst.position.z=1+2.9*burst;
 firebird.visible=form>.22;
 if(!firebird.visible)return;
 air.t.value=time;air.shock.value=impact;
 firebird.scale.setScalar(hill((form-.13)/.63));
 firebird.position.y=.17*cos(time*4.7)-.32*impact;
 firebird.rotation.x=.085*sin(time*3.9)+.084*impact;
 let glance=band(2580,2603,2645,2676),above=band(2750,2792,2815,2835);
 skull.rotation.set(.06+.19*impact+.086*cos(time*4.1)+.92*above,.58*glance-.21+.29*sin((s-2755)*.061)+.29*above,-.09*cos(time*2.9));
 jaw.rotation.x=.082+.35*impact+.06*sin(time*6.5);
 for(let [i,leg] of ankles.entries())leg.rotation.x=.25*sin(time*3.7+i)-.17*impact;
 }
 })();


 const goldFX=flare(world,0,0,0,0xffef08,1,1),coolFX=flare(world,0,0,0,0x00eaff,1,1);
  
 const faceMask94={value:new T.Vector4(0,0,0,0)}
 const quanta=new T.InstancedMesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{faceMask94},
 transparent:true,blending:T.AdditiveBlending,depthWrite:false,
 
 vertexShader:`varying vec2 q;varying vec3 tint;varying vec4 eye94;uniform vec4 faceMask94;
 void main(){q=uv*2.-1.;tint=instanceColor;
 vec4 eyePos94=viewMatrix*vec4(faceMask94.xyz,1.);
 eye94=vec4(eyePos94.xy,eyePos94.z,faceMask94.w);
 vec4 p=viewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
 vec3 axis=(viewMatrix*instanceMatrix)[1].xyz;
 vec2 dir=normalize(axis.xy+vec2(.0001));
 p.xy+=position.y*dir*length(axis)+position.x*vec2(dir.y,-dir.x)*length(instanceMatrix[0].xyz);
 
 eye94.xy-=p.xy*(eye94.z/min(-.001,p.z));
 gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec2 q;varying vec3 tint;varying vec4 eye94;void main(){
 float d=dot(q,q);float l=exp(-4.8*d)+1.65*exp(-26.*d);
 
 float suppress94=eye94.w*(1.-smoothstep(.68,1.48,length(eye94.xy*vec2(1.16,1.))));
 gl_FragColor=vec4((tint*l+vec3(.66,.68,.69)*exp(-57.*d))*(1.-.975*suppress94),1.);
 #include <colorspace_fragment>
 }`}),580);
 quanta.setColorAt(0,new T.Color());quanta.frustumCulled=false;world.add(quanta);
 function spark(a,b,width,c){
 let d=b.clone().sub(a);if(width<=.0005||d.lengthSq()<.00001||quanta.count>=580)return;
 obj.position.lerpVectors(a,b,.5);obj.scale.set(width,d.length()*1.06,width);
 obj.quaternion.setFromUnitVectors(upAxis,d.normalize());obj.updateMatrix();
 quanta.setMatrixAt(quanta.count,obj.matrix);quanta.setColorAt(quanta.count++,tint.setHex(c))
 }

 const beams=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,6),new T.MeshBasicMaterial(),600);
 beams.frustumCulled=false;world.add(beams);
 const obj=new T.Object3D(),upAxis=V(0,1,0),tint=new T.Color();
 function line(a,b,w,c){
 let d=b.clone().sub(a),h=d.length();if(h<.001||w<=.001)return;
 obj.position.lerpVectors(a,b,.5);obj.scale.set(w,h,w);obj.quaternion.setFromUnitVectors(upAxis,d.normalize());obj.updateMatrix();
 beams.setMatrixAt(beams.count,obj.matrix);beams.setColorAt(beams.count++,tint.setHex(c))}
 const hits=Array.from({length:3},()=>flare(world,0,0,0,0xffef08,1,1));
 const hoops=Array.from({length:7},(_,i)=>mesh(world,new T.TorusGeometry(1,.018,5,64),i%2?lit:blue));
 // Independent offshore air route. Distance stays on the original dialogue and strike clock.
const sky41=(()=>{
 const nodes=[[2420,-15,11],[2444,-20,9],[2488,-62,56],[2523,-112,75],[2554,-130,47],[2580,-112,23],[2612,-133,53],[2639,-106,82],[2668,-111,69],[2694,-138,31],[2720,-126,51],[2745,-105,68],[2769,-89,50],[2789,-98,37],[2810,-88,54],[2826,-70,49],[2850,-46,21],[2875,-43,12]]
 function path(z){
 let i=1;while(i<nodes.length-1&&nodes[i][0]<z)i++
 const [a,b,c,d]=[nodes[Math.max(0,i-2)],nodes[i-1],nodes[i],nodes[Math.min(nodes.length-1,i+1)]]
 const n=c[0]-b[0],u=clamp((z-b[0])/n),h=u*u*(3-2*u)
 function axis(j){return b[j]+(c[j]-b[j])*h+n*u*(1-u)*((1-u)*(c[j]-a[j])/(c[0]-a[0])-u*(d[j]-b[j])/(d[0]-b[0]))}
 const swing=pass35(z,2525,2560,2629,2658),u85=(z-2540)*.081
 return V(axis(1)+swing*10*sin(u85),axis(2)+swing*(9+10*cos(u85)),-z)
 }
 function frame(s){
 if(!flying34||s<=2435||s>=2863)return null
 const h=(a,b)=>hill((s-a)/(b-a)),pulse=(z,w)=>Math.exp(-(((s-z)/w)**2))
 const mix=pass35(s,2435,2475,2830,2863),eye=path(s)
 const vel=path(s+6).sub(path(s-6)).multiplyScalar(1/12)
 const roll=.4*pulse(2478,27)-.56*pulse(2543,17)+.56*pulse(2580,13)-.58*pulse(2611,15)+.49*pulse(2643,16)-.52*pulse(2693,14)+.35*pulse(2724,11)-.41*pulse(2766,12)+.31*pulse(2792,11)-.39*pulse(2821,11)
 const lock=pass35(s,2704,2738,2826,2844),face=pass35(s,2655,2678,2693,2712)
 const j=s<2767?0:s<2805?1:2,at=[2745,2789,2822][j],side=[-1,1,-1][j]
 const hit=pulse(at,2.3),knock=pulse(at+4,3.4)
 const k=eye.clone().add(V(vel.x*23+21*Math.cos((s-2490)*.031),14+vel.y*18+10*sin(.052*s),-72))
 const ally=eye.clone().add(V(-15+30*h(2546,2602)-21*h(2625,2668)+17*h(2696,2714)+vel.x*7,3+4*sin((s-2500)*.066)+vel.y*6,-12-12*pulse(2575,18)-8*pulse(2630,13)))
 ally.y-=21*(1-h(2494,2530))
 const ride=pass35(s,2513,2556,2629,2659)
 ally.lerp(eye.clone().add(V(.64*sin(s*.08),-6.35+.39*sin(time*4.4),-10.6)),ride)
 
 // Fly close alongside, then let the expanding wings carry the gaze out.
 const follow93=h(2660,2696)
 ally.lerp(eye.clone().add(V(-.67+.76*follow93,-3.65+.12*follow93,-4.65+.18*follow93)),face)
 ally.lerp(eye.clone().add(V(3.9-7.6*h(2751,2783)+6.3*h(2793,2818),1.2-.75*hit+1.4*knock,-12+3.6*hit-3*knock)),lock)
 return {s,h,pulse,mix,eye,vel,roll,k,ally,face,lock,hit,knock,at,side}
 }
 function position(f){
 const {s,h,face,roll,hit,lock,ally,vel}=f
 guardian.visible=s>2493
 guardian.position.copy(ally)
 guardian.scale.setScalar(h(2493,2525)*(.78+.22*lock+.21*face+.11*hit))
 const bank=roll*.75+.18*sin(time*4.6)-.28*hit*f.side
 const mount=pass35(s,2513,2556,2629,2659)
 guardian.scale.multiplyScalar(1-.12*mount)
 guardian.rotation.set(-.31*vel.y*(1-lock)*(1-face)+.16*hit,Math.PI*(1-h(2627,2662))+.45*sin(.065*s)*(1-face)*(1-lock),bank*(1-face),'YXZ');guardian.rotation.y+=(PI-guardian.rotation.y)*mount;guardian.rotation.x*=1-.77*mount

 }
 function camera(f){
 const {s,h,mix,eye,vel,roll,k,ally,face,lock,hit,knock,pulse}=f
 const look=eye.clone().add(V(vel.x*12,vel.y*11+3,-22))
 look.lerp(k,.26*(1-h(2490,2535)))
 look.lerp(ally,.47*pass35(s,2498,2532,2708,2732))
 const mount=pass35(s,2513,2556,2629,2659)
 look.lerp(eye.clone().add(V(vel.x*3,-3.9+vel.y*1.4,-15)),mount)
 look.lerp(phoenix.localToWorld(V(0,4.1,.26)),face)
 const point=guardian.localToWorld(V(-4.7+9.08*h(2753,2781)-7.24*h(2795,2817),1,1.26))
 look.lerp(ally.clone().lerp(point,.44+.28*hit),lock)
 look.lerp(guardian.position,h(2826,2850))
 eye.y-=knock*.65;eye.z+=knock*1.48
 lens.position.copy(eye);lens.lookAt(look)
 lens.rotateZ(roll*(1-face)*(.98-.45*lock)+.047*hit*sin(time*71))
 cam.position.lerp(eye,mix);cam.quaternion.slerp(lens.quaternion,mix)
 cam.fov+=mix*(83+7*Math.abs(vel.y)-(39-4*hill((1.06-cam.aspect)/.65))*face-9*hold34(s)+11*knock+14*hill((1.25-cam.aspect)/.68)-cam.fov)
 flightBlend=Math.max(flightBlend,.91*face,.54*lock)
 if(s>=2498&&s<2826)zoneLabel.innerText=s<2724?'마르코　 /　 편대 비행':'불사조 마르코　 /　 광탄 방어'
 }
 return {path,frame,position,camera}
})()

 const seaRoute=[V(1,20,-1998),V(-65,9,-2052),V(-73,4,-2116),V(-53,21,-2184),V(-21,6,-2251)];const streetRoute=[road(1994,6,1),road(2078,-19,14),road(2160,19,8),road(2220,-11,18),road(2282,2,3)];
 // Reuse the same animated hierarchies and materials in the inspection room.
 const inspectBtn=document.createElement('button');
 inspectBtn.id='cast3';inspectBtn.textContent='빛의 전투 3D';redBtn.after(inspectBtn);
 const inspector=document.createElement('section');inspector.id='inspection';inspector.hidden=true;
 inspector.innerHTML='<header><b>인물</b><nav></nav></header><footer><nav></nav><small>드래그로 회전　·　휠이나 두 손가락으로 확대</small></footer>';
 document.body.append(inspector);
 const room=setupStudio(new T.Scene()),focusLens=portrait;
 const models=[rider,phoenix,guardian,marksman];
 const nav=inspector.querySelectorAll('nav');
 const names=['키자루','마르코','불사조','벤 베크만'];
 const demos=['광탄 발사','공중 반격','광탄 방어','조준'];
 let who=0,framing=0,active=null,restore=null;
 function release(){
 if(!active)return;
 restore();active=restore=null;
 }
 function mount(node){
 release();
 const old=node.parent,slot=old.children.indexOf(node),memo=[];
 node.traverse(o=>memo.push([o,o.position.clone(),o.rotation.clone(),o.scale.clone(),o.visible]));
 room.add(node);active=node;
 restore=()=>{
 old.add(node);old.children.pop();old.children.splice(slot,0,node);
 for(const [o,p,r,z,w] of memo){o.position.copy(p);o.rotation.copy(r);o.scale.copy(z);o.visible=w}
 };
 node.visible=true;node.position.set(0,0,0);node.rotation.set(0,0,0);node.scale.setScalar(1);
 }
 function frameFigure(i,f){
 frameBar.classList.toggle("wing",i===2);
 inspectionClock.reset();who=i;framing=f;angle=f===2?[.17,-.43,-.24,.46][i]:i===3?-.25:.11;dist=100;dragX=null;
 mount(models[i]);audioEl.pause();activeVoice=-1;
 
 for(let [index,bar] of [...nav].entries())for(let [j,b] of [...bar.children].entries())b.setAttribute('aria-pressed',String(index?j===f:j===i));
 nav[1].children[3].style.display=i===0?'':'none';
 if(f===3){angle=.37;speak(16);audioEl.currentTime=4.4;inspectionClock.syncVoice()}
 nav[1].children[2].textContent=demos[i];document.activeElement?.blur();
 if(f===2&&i!==2){
 speak([6,15,7,16][i]);
 if(i===3)audioEl.currentTime=4.38;inspectionClock.syncVoice();
 }
 }
 for(let [id,list] of [names,['얼굴','전신','동작','베크만 대치']].entries())for(let [i,name] of list.entries()){
 const b=document.createElement('button');b.textContent=name;nav[id].append(b);
 b.onclick=()=>frameFigure(id?who:i,id?i:0)
 }
 inspectBtn.onclick=()=>{
 if(mode!=='intro')return;
 clearRunInput();mode='viewer';inspectionClock.open(true);
 for(let el of [btn,redBtn,replay,inspectBtn,$('intro'),$('guide'),$('choices'),$('voices'),$('sound'),viewRide])el.hidden=true;
 $('home').hidden=inspector.hidden=false;$('home').innerText='닫기';
 frameFigure(0,0)
 };
 function renderFigure(){restore44();rider.visible=true;
 const saved=time,t=inspectionClock.tick();
 const bird=who===2,full=framing===1,demo=framing===2;
 const fit=Math.min(1,cam.aspect),u=demo?(t%4.25):0;
 const attack=hill((u-.25)/.81)*(1-hill((u-2.58)/.79));
 time=t;
 let y=full||demo?2.36:4.16,d=full||demo?13.4:3.91,offset=0;
 if(who===0){
 beamTip.visible=false;
 play46(demo?2420+u*30:1790);
 for(let [j,leg] of legs.entries()){leg.rotation.set((j?1:-1)*(.054+.27*attack),0,j?.071:-.071);heels[j].visible=false;
 palms[j].visible=attack>.01;palms[j].scale.setScalar(attack*(1.81+.16*sin(t*8)));palms[j].material.rotation=.13*sin(5*t)}
 if(framing===3){
 
 const media=activeVoice===16&&audioEl.currentTime>=4.4&&!audioEl.error;
 if(media&&!inspectionClock.stopped&&!audioEl.ended)inspectionClock.elapsed=audioEl.currentTime-4.4;
 const at=Math.min(11.55,5.38+(media?audioEl.currentTime-4.4:t));
 play46(2921+at*30);y=3.98;d=4.74+4.32*(1-fit);
 }
 if(framing===3)acting99.focus(kiz,beck,beck.gun.getWorldPosition(V()),.98+audioEl.currentTime)
 if(demo){y=2.47;d=13.4}
 }else if(who===1){
 active.visible=true;
 wingRoots69(0);marco.pose(.084+.83*attack,0,localSpeech(15));
 marco.body.rotation.set(.03*sin(t*2),-.47*attack,-.41*attack);
 marco.legs[0].rotation.set(.14+.37*attack,0,-.1);
 marco.legs[1].rotation.set(-1.56*attack,0,.2+1.11*attack);
 marco.knees[1].rotation.x=.13+1.29*bellRide(u-.71,.24)+.89*bellRide(u-2.96,.31);
 active.rotation.z=-.16*attack;blue69.heat.value=-1;if(!demo&&!full){y=4.34;d=4.34}else if(full){d=13.95;y=2.55}
 }else if(bird){
 const impact=demo&&inspectionClock.effects?bellRide(u-1.16,.21)+bellRide(u-2.05,.19)+bellRide(u-2.76,.25):0;
 wingRoots69(0);changeForm(2742,impact);trails.visible=false;
 wingMat.uniforms.fold93.value=0;wingMat.uniforms.t.value=t;wingMat.uniforms.blow.value=impact;wingMat.uniforms.spanAge.value=demo?u%1:0;
 for(let [j,fin] of fins.entries()){fin.scale.set(1,1,1);fin.rotation.set(.02,0,(j?1:-1)*(.27+.23*sin(t*3.2)+.27*impact))}
 
 active.rotation.x=full?.47:demo?.17:.033;
 y=full?2.1:demo?1.42:.41;offset=full?0:3.6;
 d=full?84/cam.aspect+12:demo?31-3*attack:13.89;
 }else{
 if(demo&&activeVoice===16&&audioEl.currentTime>7.68)audioEl.pause();
 beck.animate(demo?1.62+Math.min(4,t*1.47):6.8,localSpeech(16));
 if(!demo){beck.pivot.rotation.set(0,0,0);beck.alignWeapon(0,true)}
 if(!full&&!demo){y=4.27;d=3.86}
 if(demo){d=13.58;y=2.52}
 }
 
 if(who===1&&!demo)marco.plantFeet();
 focusLens.aspect=cam.aspect;focusLens.updateProjectionMatrix();
 d*=dist*.01*(bird&&full?1:full?1+(1-fit)*.1:1+(1-fit)*.59);if(innerHeight<=470&&!bird)d*=1.08;
 focusLens.position.set(sin(angle)*d*cos(inspectPitch),y+d*sin(inspectPitch),cos(angle)*d*cos(inspectPitch)+offset);
 focusLens.lookAt(0,y,offset);
 try{renderInspection(room,focusLens)}finally{time=saved}
 }
 castRoom={render:renderFigure,close(){release();inspector.hidden=true;inspectBtn.hidden=false;dragX=null}};

 let previous=0;
 return (s,ride)=>{
 if(!world.userData.warm39){
 anatomy95.drive(torso,'Light',0,0,0,legs)
 anatomy95.drive(marco.body,'Phoenix',0,0,0,marco.legs)
 anatomy95.drive(beck.torso,'Marksman',0,0,0)
world.userData.warm39=true;primer39.add(rider,true);primer39.add(guardian);primer39.add(world)
 }
restore44();rider.visible=true;for(const p of gazers87)p.position.x=p.userData.x87;const benTime=benStart<0?-1:time-benStart;
 beamTip.visible=benTime>=0&&(benTime<5||benTime>11.4); showdown.visible=false;
 world.visible=finish===4200&&s>=1790&&(benTime<0||benTime<16.82)&&s<3200;
 if(!world.visible){previous=s;return}
 let h=(a,b)=>hill((s-a)/(b-a)),windowed=(a,b,c,d)=>h(a,b)*(1-h(c,d));
 let side=windowed(1812,1870,1921,1990),dash=h(1975,2216),kick=windowed(2280,2350,2367,2425);
 let descend=h(2625,2728),protect=windowed(2620,2717,2825,2854),exit=h(2820,2950);
 let impact=bellRide(s-2745,10)+.62*bellRide(s-2789,10)+.85*bellRide(s-2822,9);
 let track=(d,x,y)=>road(s+d,me.x+x,y);const air41=sky41.frame(s);
 zoneLabel.innerText=s<1975?'해군 대장　 /　 키자루':s<2250?'01　 /　 야타의 거울':s<2428?'02　 /　 광속 발차기':s<2660?'03　 /　 야사카니의 곡옥':'불사조 마르코　 /　 공중전';
 caption.hidden=true;beams.count=0;quanta.count=0;faceMask94.value.w=0;
 for(let a of hoops)a.visible=false;for(let a of hits)a.scale.setScalar(0);
 if(mode==='race')for(let at of [1820,1975,2050,2120,2212,2342,2510,2622,2695,2745,2789,2822,2892]){
 if(previous<at&&s>=at&&s-previous<90){
 if(at===1975||at===2050||at===2120||at===2212)continue;
 if(at===2892){tone(76,.65);clashSound(0,0)}else if(at===2342||at>=2745&&at<=2822){clashSound(at===2342?-1:0,0);tone(93,.69)}
 else {tone(at<2300?1180+at%7*120:640,.54);clashSound(sin(at),2)}
 }}
 previous=s;
 const run=V(X(s+2)-X(s),0,-2).normalize(),right=V(-run.z,0,run.x);
 let anchor=road(s,me.x,.19);
 const beside=anchor.clone().addScaledVector(run,3.4).addScaledVector(right,-3.7);
 rider.position.copy(beside);rider.position.y+=.14*sin(time*6);
 let scale=1.13*h(1805,1858);
 if(s>1935){
 let j=Math.min(3,Math.floor(dash*4)),u=dash*4-j;
 const route=flying34?seaRoute:streetRoute;let dest=route[j].clone().lerp(route[j+1],u);
 if(flying34&&s<2216){
 const point44=z=>bay37.point(z+19).add(V((Math.floor((z-1975)/26)%2?1:-1)*7,5+3*cos(z*.09),0))
 const leg44=clamp((s-1975)/26,0,10),base44=1975+26*Math.floor(leg44)
 const last=point44(base44),next=point44(base44+26)
 const packet=last.clone().lerp(next,leg44%1)
 const amount=windowed(1963,1985,2188,2216)
 dest.lerp(packet,amount)
 // Trace the incoming leg as well, so a bounce leaves a fading V.
 const legIndex=Math.floor(leg44),progress=leg44-legIndex;
 const reflected=amount*(1-hill(progress/.58));
 const incoming=point44(base44-26)
 if(legIndex>0&&reflected>.001){
   incoming.lerp(last,hill(progress/.61))
   line(incoming,last,.056*reflected,0xfff590)
   spark(incoming,last,.54*reflected,0xffcd08)
   for(let r=0;r<12;r++){
      const angle=r*PI/6+.38*progress
      const vector=V(cos(angle),sin(angle),.5*cos(3*angle)).multiplyScalar((r%3===0?3.2:1.2)*(1+progress*4))
      const flick=last.clone().addScaledVector(vector,progress*1.2)
      spark(flick,flick.clone().addScaledVector(vector,1-progress),reflected*(r%3===0?.31:.17),r%2?0xffdb05:0xfffa95)
   }
 }
 line(last,packet,.052*amount,0xffffb6);
 spark(last,packet,.58*amount,0xffdc0e)
 spark(last.clone().lerp(packet,.76),packet,.94*amount,0xffec39)
 }
 rider.position.lerp(dest,h(1935,1975));
 scale*=1-.68*sin(PI*u);
 for(let n=0;n<8;n++){
 let f=(time*2.35+n*.125)%1;
 let a=track(1+26*f,(n%2?1:-1)*(3+4*f),.24+f*4);
 line(a,a.clone().add(V(-sin(n),1,-5)),.045*sin(PI*f)*sin(PI*dash),0xffff88)
 }
 for(let i=0;i<4;i++){
 if(i>j)break;let b=i===j?dest:route[i+1];
 const fade69=(1-h(2216,2243))*(flying34?1-windowed(1961,1982,2216,2262):1-hill((dash*4-i-1)*1.34));
 line(route[i],b,.055*fade69,0xfff8aa);
 spark(route[i],b,.61*fade69,0xffdf08)
 }}
 if(s>=2216){
 rider.position.lerp(track(17-7*kick,-7+2*kick,1.4+1.2*sin(PI*h(2245,2380))),h(2216,2278));
 scale+=1.27*h(2216,2280);
 rider.position.lerp(track(57,10+13*sin((s-2425)*.012),22+7*sin(time*1.9)),h(2367,2490));
 scale+=2.6*h(2367,2500)}
 if(air41)rider.position.lerp(air41.k,air41.mix);scale*=1-h(3185,3210);rider.scale.setScalar(scale);
  // Only the light packet traverses the reflected segments. The returning figure is assembled at the destination.
 const kickTime69=s-(regular107()?5.18:3.65)*windowed(2311,2335,2335.6,2342)+2.65*windowed(2345,2352,2352,2368)
 const key45=name=>sample45(kickTime69,name),phase45=key45("phase"),light45=key45("luminance")
 rider.visible=phase45<.998&&(s<1962||s>=2237)
 if(s>1944&&s<2267){
 const arrive=s>=2216
 const focus=rider.position.clone().add(V(0,2.3*scale,0))
 const amount=arrive?windowed(2216,2230,2252,2267):windowed(1944,1952,1964,1984)
 const flow=arrive?h(2216,2255):1-h(1944,1969)
 for(let i=0;i<96&&amount>.001;i++){
 const a=i*2.4+time*1.65+flow*1.93,r=(1-flow)*(4+11*sin(i*4.7)**2)+.4
 const dir=V(cos(a),sin(i*16.3)*.8,sin(a))
 const p=focus.clone().addScaledVector(dir,r).add(V(0,(i%17-8)*.26*scale,0))
 spark(p,p.clone().addScaledVector(dir,.38+3.1*(1-flow)),(.12+.12*sin(i*31)**2)*amount,i%3?0xffec12:0xfffdd5)
 }
 const hot=windowed(1944,1965,2234,2256)*(1-.56*windowed(2227,2237,2254,2267))
 const center=focus.clone().lerp(rider.position,windowed(1965,1983,2216,2238))
 for(let i=0;i<4;i++){
 const a=i*PI/4+.12*sin(time*3),d=V(cos(a),sin(a),0).multiplyScalar((i%2?2:5)*hot)
 spark(center.clone().sub(d),center.clone().add(d),.36*hot,0xfff149)
 }
 dissolve69.phase69.value=phase45
 dissolve69.clock69.value=time
 rider.updateWorldMatrix(true,false)
 dissolve69.intoLight69.value.copy(rider.matrixWorld).invert()
 if(rider.visible&&(phase45>.24||light45>.87))rider.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.material.transparent){skin44.push([o,o.material]);o.material=shine44}})
 rider.scale.setScalar(scale)
 }

 rider.lookAt(air41?air41.eye.x:cam.position.x,rider.position.y,cam.position.z);
 play46(benTime<0?Math.min(kickTime69,2921):2921+30*benTime);



  // Palm focus, expanding optical rings, then light only until the packet reaches its destination.
 const charge44=key45("gather")
 if(charge44>0){

















 const a=kiz.hands[0].hand.getWorldPosition(V()),b=kiz.hands[1].hand.getWorldPosition(V())
 const p=a.lerp(b,.5)
 focus44.copy(p)
 const u=windowed(1919,1942,1952,1966)
 for(let i=0;i<40;i++){
 const ring=q=>p.clone().add(V(cos(q),sin(q),.1*cos(q)).multiplyScalar(.18+1.73*h(1933,1957)))
 spark(ring(i*PI/20),ring((i+1)*PI/20),.069*u,0xffec1f)
 if(i%5===0){
 const d=V(cos(i*PI/20),sin(i*PI/20),0)
 spark(p,p.clone().addScaledVector(d,(1.6+sin(i*9)**2)*u),.14*u,0xffe90c)
 }
 }
 }
 if(s>1967&&s<2225){
 const d=flying34?bay37.point(s+10).sub(bay37.point(s+19)).normalize():V(0,0,1)
 const head=rider.position.clone(),tail=head.clone().addScaledVector(d,8.2)
 const pulse=windowed(1967,1988,2204,2225)
 spark(head,tail,1.3*pulse,0xffdf00)
 line(head,tail,.19*pulse,0xffffb9)
 for(let i=0;i<5;i++){
 const ang=i*1.257+time*7
 spark(head,tail.clone().add(V(.86*cos(ang),.86*sin(ang),0)),.29*pulse,0xffec03)
 }
 }

 const cannon=windowed(2450,2481,2822,2858);
 for(let i=0;i<2;i++){
 palms[i].visible=cannon>.01;
 palms[i].scale.setScalar(cannon*(1.83+.23*sin(11*time+i)));
 palms[i].material.rotation=.19*sin(4*time)+i*.16;
 heels[i].visible=kick>.02||benTime>=0||dash>0&&dash<1;
 heels[i].scale.setScalar((i?(2.55-2.23*windowed(2336,2340,2343,2348)):.7)*kick+(benTime>0?.74+.14*sin(time*4+i):sin(dash*PI)*1.8));
 heels[i].material.rotation=time*.67}
 glintPoint.material.rotation=time*.56;
 if(benTime>=0){
 let glow=hill(benTime/1.29)*(1-hill((benTime-14.87)/1.15));
 for(let j=0;j<33;j++){
 let u=(j*.618+time*.63)%1,a=j*2.4+time*.85;
 let p=V((flying34?-36:X(3109)+14)+(1.31+2.68*u)*sin(a),4.65-5*u,-3109+(1.12+2.7*u)*cos(a));
 spark(p,p.clone().add(V(.08*sin(a),.37+1.44*u,0)),.16*glow*sin(PI*u),0xffef08)}
 }
 const curl69=windowed(2850,2880,2884,2893);
 marco.pose(1-.58*curl69,.13*curl69,localSpeech(s>2840?15:13));skyAct70(s,time);
 for(let [j,o] of fins.entries())o.scale.x=.2+.8*h(2570,2657);
 let counter=0;
 if(mode==='race'&&!audioEl.paused&&s<2920){
 const id=activeVoice;
 
 if(id===13||id===14||id===15){
   const hold99=regular107()?pass35(s,2660,2689,2881,2891):pass35(s,2682,2699,2870,2888)
   acting99.glance(kiz.eyes,kiz.head,marco.head.getWorldPosition(V()),hold99,time,true)
   acting99.glance(marco.eyes,marco.head,kiz.head.getWorldPosition(V()),hold99,time,false)
 }
 if(id===15||id===14||id===7||id===13||id===6){
 // The dialogue before the kick ends before the next cue, even during a boost.
 const tempo=id===14?(regular107()?1.04:1.31):id===13?.97:1;
 const target=clamp(tempo*me.v/30,.82,id===14?1.75:1.32);
 if(Math.abs(audioEl.playbackRate-target)>.024)audioEl.playbackRate=target;
 }}
 marco.legs[1].rotation.set(-1.24*counter,0,.87*counter);
 marco.legs[0].rotation.x=.41+.58*counter+.18*sin(time*3);marco.legs[0].rotation.z=-.18;marco.legs[1].rotation.z+=.22;marco.body.rotation.z=.13*sin(time*3.1)-.23*impact;marco.body.rotation.y=.43*counter;marco.knees[0].rotation.x+=.57;
 phoenix.rotation.x=-.26*protect+.64*counter;
 if(s>=(flying34?2493:2575)&&s<2970)for(let j=0;j<160;j++){
 let u=(time*(.61+.19*cos(j))+j*.618)%1,r=2.21+u*(2+14*(j%13)/13);
 let a=j*5.3+u*1.6;
 fireObj.position.set(cos(a)*r,.8+sin(a)*(.87+r*.24)+u*1.4,-3.4*u+.85*cos(j));
 fireObj.rotation.set(.38,a*.1,a-1.57);
 let width=(.068+.142*sin(j*26)**2)*sin(PI*u);
 fireObj.scale.set(width,width*(2+3*u),width);fireObj.updateMatrix();trails.setMatrixAt(j,fireObj.matrix)}
 trails.instanceMatrix.needsUpdate=true;trails.material.opacity= (.59-.48*windowed(2654,2697,2710,2737))*(1-.98*portrait131(s));
  const coil=key45("wind"),drive=key45("swing"),snap45=key45("snap")
 const recover=key45("fold"),whip=key45("pivot")
 if(s>2282&&s<2395){



















 const plant69=windowed(2293,2326,2336,2341), land69=windowed(2349,2358,2359,2378)
 const pivot69=whip*windowed(2312,2337,2346,2360)
 rider.position.add(V(-.46*plant69+1.28*drive-.26*land69,.62*drive-.31*plant69-.22*land69,-1.06*coil+2.83*drive-1.15*recover))
 rider.rotateY(.105*plant69-.13*pivot69+.065*land69)
 torso.rotateY(-.18*plant69+.21*pivot69-.12*land69)
 torso.rotateZ(.065*plant69-.1*snap45+.06*land69)
 torso.rotateX(.081*plant69-.087*drive+.11*land69)
 }
marco.knees[1].rotation.x*=1-counter;let foot=kiz.knees[1].localToWorld(V(0,-1.05,.27));
 goldFX.position.copy(s<1840?track(6,2,.26):s<2270?rider.position:foot);
 let shine=s<1840?4*h(1790,1810)*(1-h(1826,1840)):s<2267?windowed(1944,1964,2244,2267)*(9+8*sin(dash*4*PI)**2+12*bellRide(s-2243,9)):1.4*coil+1.5*bellRide(s-2343.25,.94);
 if(s>1919&&s<1953){goldFX.position.copy(focus44);shine=5*light45}if(s>2215&&s<2267){goldFX.position.y+=2.2*scale;shine=18*light45}
 goldFX.scale.set(shine*2,shine,1);
 if(s<1980)for(let i=0;i<14;i++){
 let p=beside.clone().addScaledVector(right,.07*i-.45);p.y+=.14*i+.21;
 line(p,p.clone().addScaledVector(run,-(1+4*sin(i*37)**2)),.018*scale,0xffef08)}
 if(s>2280&&s<2450){

 // Model-space history is sampled by clip time, independent of browser frame rate.
 const trail45=windowed(2334,2340,2345,2352)
 if(trail45>0){
 const toe45=z=>{
 const t=clamp(z-2320,0,43),j=Math.floor(t)
 return rider.localToWorld(shoePath45[j].clone().lerp(shoePath45[j+1],t-j))
 }
 let prev45=toe45(kickTime69)
 for(let i=1;i<=16;i++){
 const q=i/16,p=toe45(kickTime69-9*q),w=(1-q)*trail45
 spark(prev45,p,.42*w,0xffdf12)
 line(prev45,p,.033*w,0xfffcaa)
 prev45=p
 }
 }
 const peak=windowed(2342,2343.75,2344.15,2348)
 for(let j=0;j<7&&peak>0;j++){
 let prev=foot
 const a=j*(2*PI/7)+.21*(s-2342)
 for(let i=1;i<=7;i++){
 const r=i*(.68+.34*sin(j*18)**2)*peak,ang=a+sin(13*i+7*j+Math.floor(time*21))*.21
 const p=foot.clone().add(V(cos(ang)*r,sin(ang)*r,.35*r*sin(j*7)))
 line(prev,p,.03*peak,0xffff8a);spark(prev,p,.19*peak,0xffe003)
 prev=p
 }
 }

 const hit44=.7*bellRide(s-2344.8,1.53),target44=track(2,9,3.2)
 const ray44=foot.clone().lerp(target44,h(2340,2346))
 line(foot,ray44,.21*hit44,0xffef20);spark(foot,ray44,.42*hit44,0xffef00)
 for(let i=0;i<34;i++){
 const a=i*2.4,d=V(cos(a),sin(a),sin(i*11)),v=clamp((s-2341)/16)
 const p=foot.clone().addScaledVector(d,v*(4+8*sin(i*17)**2))
 spark(p,p.clone().addScaledVector(d,2.4),.21*sin(PI*v),0xffe827)
 }}
 guardian.visible=s>=2575&&s<2970;
 changeForm(s,impact);


 guardian.position.copy(track(42-33*descend-2.22*bellRide(s-2745,8.8)+exit*40-4.46*windowed(2760,2805,2827,2865),-27*(1-descend)+exit*14,26-18.4*descend-.57*bellRide(s-2745,8.7)+exit*39+2.25*windowed(2760,2805,2827,2865)-.92*impact));
 
 guardian.rotation.x=0;
 guardian.rotation.y=yaw(s)+counter*1.86;guardian.rotation.z=.51*(1-descend)-.33*exit+.04*sin(time*4);
 guardian.scale.setScalar(h(2575,2630)*(1+counter*.93));
 if(air41&&s<2844)sky41.position(air41);
 let flap=.18*sin(time*4.4)*(1-protect)+.086*impact-.22*protect+.47*exit;
 fins[0].rotation.z=-flap;fins[1].rotation.z=flap;
  // World-space contact: the inside of the forearm blocks the descending heel.
 const strike=2892,load=h(2825,2844),dive=h(2842,2886),turn=.32*h(2850,2879)+.68*h(2871,2891),extend=h(regular107()?2887.6:2883,2892);
 const brace69=windowed(2872,2891,2893,2904),spring69=windowed(2892,2895,2896,2906);
 const recoil=.49*h(2893,regular107()?2897:2902)+.51*h(2896,2924), tuck69=windowed(2861,2880,2883,2891);
 const follow=windowed(2826,2851,2895.2,2904.4);
 const collision=road(2923,0,15.6),yawHit=yaw(2923);
 const basis=V(cos(yawHit),0,-sin(yawHit)),upHit=V(0,1,0);
 const attacker=marco.knees[1],guard=kiz.hands[1];
 for(let fin of fins){fin.scale.z=1;fin.scale.y=1;fin.rotation.y=0;fin.rotation.x=0}
 if(s>2825&&benTime<1.4){
 const brace=h(2844,2873);




 rider.rotation.y+=brace*(yawHit+.44-rider.rotation.y)-.19*brace69+.39*spring69;
 rider.rotateZ(.11*brace69+.24*spring69);
 rider.rotateX(-.23*spring69);



 const arm=guard.lower.localToWorld(V(0,.095,.13));
 let settle=collision.clone().sub(arm).addScaledVector(basis,-27*recoil).add(V(0,-7*recoil,-17*recoil));
 rider.position.addScaledVector(settle,h(2825,2869));
 marco.legs[1].rotation.set(-.95*load-.46*tuck69+.91*extend-.55*recoil,-.18*tuck69,-.19*turn+.14*tuck69);
 marco.body.rotation.y=.36*tuck69-.21*extend+.41*recoil;
 marco.legs[0].rotation.set(.52+.79*turn+.47*extend-.75*recoil,0,-.72*turn+.25*recoil);
 attacker.rotation.x=.18+1.47*turn+.71*tuck69-1.58*extend+.86*recoil;
 marco.knees[0].rotation.x=.81+.66*turn-.39*extend-.33*recoil;
 phoenix.rotation.x=-.33-.82*load+.93*turn+.28*extend-.26*recoil;
 marco.body.rotation.z=-.21*load-.56*turn+.36*extend+.10*recoil;
 const bank69=s<2844?guardian.quaternion.clone():null, size69=guardian.scale.x;
 guardian.rotation.set(-.28*load+.07*turn,yawHit-.57*load+.79*turn,-.44*load-1.62*turn+2.42*recoil,'YXZ');
 if(bank69)guardian.quaternion.slerp(bank69,1-load);
 guardian.scale.setScalar(size69*(1-load)+2.01*(1+.20*turn)*load);
 marco.head.rotation.y+=.37*tuck69+.25*extend-.33*recoil;
 marco.head.rotation.x+=.24*tuck69-.16*extend+.25*spring69;
 let wind=road(2869,-5,12),crest=road(2910,14,28);
 if(air41)guardian.position.copy(air41.ally);guardian.position.lerp(wind,load);
 guardian.position.lerp(crest,dive);
 guardian.position.y+=4.5*sin(PI*dive);
 const heel=attacker.localToWorld(V(0,-1.18,.16));
 const offset=collision.clone().sub(heel).addScaledVector(basis,22*recoil).add(V(0,14*recoil,-11*recoil));
 // Blend the heel into the forearm constraint in world space. No limb scaling.
 const p69=clamp((s-2874)/18);
 guardian.position.addScaledVector(offset,p69*p69*(1.9-.9*p69));
 if(s>2874&&s<2902){
 const end69=attacker.localToWorld(V(0,-1.18,.16)), trail69=windowed(2876,2885,2892,2899);
 const history=heelSamples69, last=history[history.length-1];
 if(last&&(s<last.s||s-last.s>4))history.length=0;
 if(!history.length||s-history[history.length-1].s>.24)history.push({s,p:end69});
 while(history.length&&s-history[0].s>8)history.shift();
 let tip=end69;
 for(let i=history.length-1;i>=0;i--){
 const mark=history[i],w=trail69*(1-(s-mark.s)/8);
 if(tip.distanceToSquared(mark.p)>.0001){
 spark(tip,mark.p,.37*w,0x08baff);
 line(tip,mark.p,.044*w,0x8bffff);
 tip=mark.p;
 }
 }
 }else heelSamples69.length=0;
 if(s>2924)guardian.scale.multiplyScalar(1-h(2924,2967));
 const fold=windowed(2826,2845,2851,2866);
 for(let [i,fin] of fins.entries()){
 let sheath=windowed(2826,2842,2870,2884);fin.rotation.x=-.98*sheath;fin.scale.y=1-.7*sheath;fin.rotation.y=(i?1:-1)*(.68*sheath-.44*turn+.22*recoil);fin.scale.z=1-.85*windowed(2825,2836,2896,2925);
 fin.scale.x=(1-.68*turn+.49*recoil)*(1-.78*sheath)}
 zoneLabel.innerText=s<2892?'불사조 마르코　 /　 공중 반격':'마르코 × 키자루　 /　 충격파';
 }

 wingRoots69(s>=2967?0:h(2825,2841),windowed(2881,2889,2895,2901));
 
 wingMat.uniforms.fold93.value=Math.max(air41?pass35(s,2640,2666,2700,2725):0,portrait131(s));
 if(air41&&s>=2649&&s<2718)for(const arm of marco.hands)arm.socket.visible=false
 wingMat.uniforms.t.value=time;wingMat.uniforms.blow.value=impact;
 let contact=s<2786?0:s<2819?1:2;
 let wingContact=[-4.7,4.38,-2.86][contact];
 wingMat.uniforms.hit.value.set(wingContact,1.4,1.26);
 wingMat.uniforms.spanAge.value=(s-[2745,2789,2822][contact])/30;
 let focus=air41?guardian.localToWorld(V(wingContact,1,1.26)):track(9,0,5.6-impact);
 coolFX.position.copy(focus);coolFX.scale.setScalar(protect*(4+8*impact));
 if(s>2480&&s<2845){
 if(air41&&regular107()&&s>=2655&&s<2844)rescue112.cast(s,air41,rider,kiz,guardian,marco,fins)
 const muzzles=kiz.hands.map(({hand})=>hand.localToWorld(V(0,.1,.17)));
 const salvo=windowed(2495,2524,2820,2843)*(regular107()?1-.97*pass35(s,2697,2715,2818,2834):1);
 const protect93=Math.max(air41?air41.face:0,portrait131(s))
 const sight93=protect93>0?marco.head.getWorldPosition(V()).sub(air41?.eye||cam.position).normalize():null
 const ray93=V(),tmp93=V()
 if(sight93){
  const center94=marco.head.localToWorld(V(0,.058,.19))
  faceMask94.value.set(center94.x,center94.y,center94.z,protect93)
 }
 
 for(let i=0;i<78;i++){
 let f=(time*(.88+.32*sin(i*17))+i*.618)%1,k=i%2?1:-1;
 let dest=track(5+29*sin(i*28)**2,k*(2+17*sin(i*7)**2),.32);
 if(i%3!==0)dest.lerp(focus.clone().add(V(11*sin(i*13),1+sin(i*56),-7*cos(i*4))),protect);
 if(air41){
 const {eye,vel}=air41
 dest=eye.clone().add(V(k*(4+sin(i*8)**2*26),sin(i*11)*24,-3+sin(i*21)*10))
 if(i%3!==0)dest.lerp(focus.clone().add(V(10*sin(i*13),sin(i*56),-4*cos(i*4))),protect)
 }
 let muzzle=muzzles[i%2],a=muzzle.clone().lerp(dest,f),b=muzzle.clone().lerp(dest,Math.min(1,f+.12));
 
 let beam93=salvo
 if(sight93){
  // Attenuate only the streaks aligned with the eyes during the close-up.
  let da=ray93.copy(a).sub(air41?.eye||cam.position).normalize().dot(sight93)
  let db=tmp93.copy(b).sub(air41?.eye||cam.position).normalize().dot(sight93)
  let dc=ray93.add(tmp93).normalize().dot(sight93)
  beam93*=1-.963*protect93*hill((Math.max(da,db,dc)-.921)/.052)
 }
 spark(a,b,1.23*beam93,0xffef08);spark(b,b.clone().lerp(a,.22),.71*beam93,0xffff88);
 if(f>.87){let r=(f-.87)*35;for(let j=0;j<3;j++)spark(dest,dest.clone().add(V(r*sin(i+j*5),r*cos(j),r*cos(i+j*5))),.206*salvo,j?0xffef08:0xffffff)}
 }
 for(let [i,o] of hoops.entries()){
 let a=(s-(s<2789?2745:s<2822?2789:2822)-i*2.6)/25;o.visible=i===0&&a>0&&a<1&&protect>.1;if(!o.visible)continue;
 o.position.copy(guardian.localToWorld(V(wingContact,.78,1.26)));o.rotation.x=1.21+.21*sin(i);o.rotation.y=.08*i;o.scale.setScalar(.25+13*a)}
 for(let i=0;i<114;i++){
 let f=(time*1.48+i*.618)%1,k=i%2?1:-1;
 let a=V(k*(.7+f*(5+12*sin(i)**2)),f*(2.7*cos(i*7)-4*f),f*13);
 let p=focus.clone().add(a);spark(p,p.clone().addScaledVector(a,.11),.23*impact*(1-f),i%3?0x58edff:0xffef08)}
 }
  // Three intercepted bolts split into hot fragments across the underside.
 for(let [j,at] of [2745,2789,2822].entries()){
 let q=(s-at)/26;
 if(q<-.78||q>1||regular107()&&j>0&&s<2818)continue;
 let k=[-1,1,-.36][j];
 let hit=guardian.localToWorld(V([-4.7,4.38,-2.86][j],1.28-impact*.64,1.26)),a=air41?kiz.hands[j%2].hand.localToWorld(V(0,.1,.17)):track(25,15*k,35),b=hit.clone().lerp(a,clamp(-q*1.34));
 let reach=hill((q+.78)/.24)*(1-hill((q+.01)/.22));
 spark(a,b,1.32*reach,0xffef08);spark(b,b.clone().lerp(a,.21),.94*reach,0xffef08);
 if(j===0){
 const strength=windowed(2733,2741,2745.2,2748),front=hit.clone().add(V(0,-.78,1.15));
 const beam=front.clone().add(air41?V(-5,6,-8):V(-6,8,1.41)),tip=front.clone().lerp(beam,clamp((2745-s)/5));
 if(strength>.001){
 line(beam,tip,.122*strength,0xffc01e);spark(beam,tip,.41*strength,0xffc523)
 const star=bellRide(s-2745.02,1.53);
 for(let k=0;k<8;k++){
 const r=PI*.25*k+.13,dir=V(cos(r),sin(r),-.21),end=front.clone().addScaledVector(dir,(k%2?1.21:2.3)*star);
 spark(front,end,.154*star,0xffc90c)
 }
 }
 }

 let glow=hits[j];glow.position.copy(hit);glow.scale.set(10*bellRide(q,.21),7*bellRide(q,.17),1);
 // A bolt breaks on the camera-facing edge of the moving wing.
 if(air41){
 const t=s-at,center=hit.clone().add(V(0,-.43,1.62))
 const flash41=Math.exp(-t*t/4.2)
 const entry=center.clone().add(V(k*6,7,-3))
 const tip=center.clone().lerp(entry,clamp(-t/7))
 const burn=windowed(at-9,at-5,at+.1,at+1.6)
 line(entry,tip,.095*burn,0xfff6a4);spark(entry,tip,.61*burn,0xffdb22)
 glow.position.copy(center);glow.scale.set(7*flash41,5*flash41,1)
 if(t>-.8&&t<13){
 const a=clamp((t+.8)/13.8),r=.13+Math.sqrt(a)*6.9
 for(let i=0;i<36;i++){
 const angle=i*PI/18
 const rim=u=>center.clone().add(V(r*cos(u),r*.8*sin(u),a*2.2+.14*sin(u*5+t)))
 const p=rim(angle)
 spark(p,rim(angle+PI/18),.18*(1-a),i%4?0x56edff:0xffde37)
 if(i%2===0){
 const dir=V(cos(angle),sin(angle),.4+.5*sin(i*7))
 const start=center.clone().addScaledVector(dir,a*(3+8*sin(i*41)**2))
 const end=start.clone().addScaledVector(dir,(.64+sin(i*5)**2*2.4)*(1-a))
 spark(start,end,.16*(1-a),0xffc720);line(start,end,.024*(1-a),0xfffa88)
 }
 }
 }
 }

 if(q>0)for(let v=0;v<31;v++){
 let ang=v*2.4,len=1.6+q*(6+7*sin(v*9)**2),dir=V(cos(ang),-.32*sin(v*6)**2-.22*q,sin(ang));
 let src=hit.clone().addScaledVector(dir,len);
 spark(src,src.clone().addScaledVector(dir,1.68*(1-q)),.32*(1-q),v%3?0xffef08:0x9bffff)
 }
 }
 if(flying34&&s>=1976&&s<=2840){
 for(const [z,k] of dodges36){
 if(s<z-28||s>z+8)continue
 const u=hill((s-z+28)/8)*(1-hill((s-z-1)/7))
 const gate=air41?sky41.path(z).add(V(k*1.9,1.05,0)):z>=1960&&z<2220?bay37.point(z).add(V(k*1.85,1.24,0)):road(z,flight34(z,4)+k*1.68,flight34(z,3)+3.18);
 const dir=air41?gate.clone().sub(kiz.hands[k>0?1:0].hand.localToWorld(V(0,.1,.17))).normalize():V(-k*.39,-.34,.855).normalize()
 const tip=gate.clone().addScaledVector(dir,(s-z)*1.82)
 const tail=tip.clone().addScaledVector(dir,-13.7)
 line(tail,tip,.118*u,0xffd420);spark(tail,tip,.7*u,0xffc50a)
 spark(tip,tip.clone().addScaledVector(dir,1.8),1.5*u,0xfff169)
 for(let j=-1;j<=1;j+=2)spark(tip,tip.clone().add(V(1.83*j,.24*j,0)),.196*u,0xffe224)
 }}

quanta.instanceMatrix.needsUpdate=true;if(quanta.instanceColor)quanta.instanceColor.needsUpdate=true;beams.instanceMatrix.needsUpdate=true;if(beams.instanceColor)beams.instanceColor.needsUpdate=true;
 let attention=flying34?windowed(2395,2424,2431,2453):windowed(2395,2440,2510,2590),pan=side*.96+.53*kick+.983*attention;
 let close=windowed(1840,1885,1917,1964);
 let align=windowed(2630,2675,2718,2738);
 let comeback=0;
 cam.position.lerp(rider.localToWorld(V(0,3.98,2.14)),close*.87);
 cam.position.lerp(rider.localToWorld(V(0,3.42,3.69)),attention*.955);cam.position.lerp(rider.localToWorld(V(-4.9,2.78,5.9)),comeback*.88);
 if(pan>.001){
 let look=rider.localToWorld(V(0,2.86+1.29*side+.72*attention,.18));look.lerp(foot,kick*.5);
 lens.position.copy(cam.position);lens.lookAt(look);cam.quaternion.slerp(lens.quaternion,pan)}
 let portraitWeight=flying34?windowed(2654,2685,2697,2717):windowed(2654,2697,2710,2737);flightBlend=Math.max(flightBlend,.94*portraitWeight,.89*close,.92*attention);cam.fov+=hill((1.19-cam.aspect)/.81)*(14*close+14*portraitWeight+8*attention+10*protect);
 cam.position.lerp(phoenix.localToWorld(V(0,3.92,2.83)),portraitWeight*.93);
 if(align+comeback>.01){
 let point=phoenix.localToWorld(V(0,3.11+1.02*portraitWeight,.2)).lerp(rider.localToWorld(V(0,3,.45)),.54*comeback);
 lens.position.copy(cam.position);lens.lookAt(point);cam.quaternion.slerp(lens.quaternion,Math.max(.58*align,.98*portraitWeight)+.82*comeback)}
 cam.rotateX(protect*(.32+.4*windowed(2760,2805,2827,2865))*(1-portraitWeight)+.019*impact*sin(time*58));cam.rotateZ(.044*impact*sin(time*39)-kick*.078);
 cam.fov+=6*side+9*protect+impact*6-23*portraitWeight-13*close-17*attention;
 // Track the near wing from below, then let the blast throw the view down the fairway.
 if(s>2731&&s<2770){
 const dive=windowed(2731,2742,2748,2770),lock=hold34(s),rebound=bellRide(s-2751,3.5),shock=bellRide(s-2745.45,.78);
 const impactPoint=guardian.localToWorld(V(-4.7,1.28-impact*.64,1.26));
 const narrow=hill((1.16-cam.aspect)/.68);
 const near=track(-1.22-3.85*narrow-.64*rebound,-.77*dive,2.18-.42*rebound);
 const target=guardian.localToWorld(V(0,.49,.96)).lerp(impactPoint,(.21+.34*lock)*(1-.43*narrow));
 target.y+=1.04*lock;target.lerp(track(16,0,3.15),.53*rebound);
 cam.position.lerp(near,dive*.92);
 lens.position.copy(cam.position);lens.lookAt(target);cam.quaternion.slerp(lens.quaternion,dive);
 cam.rotateZ(dive*(-.092*lock+.069*rebound+.025*shock*sin(time*107)))
 cam.fov+=dive*(75+14*narrow-6*lock+15*rebound-cam.fov);
 whiteout=Math.max(whiteout,.21*shock);
 flightBlend=Math.max(flightBlend,dive*.57)
 }

  if(s>2825&&s<2950){
 let toe=attacker.localToWorld(V(0,-1.18,.16));
 let hip=phoenix.localToWorld(V(0,2.58,0));
 let aim=hip.clone().lerp(toe,.15+.37*turn).lerp(collision,.23*turn);
 let shoulder=hip.clone().addScaledVector(basis,5-3*turn).add(V(0,-5.7+10*turn,20+6*turn));
 shoulder.lerp(collision.clone().addScaledVector(basis,3.2-1.6*extend).add(V(0,1.4,18.5)),.88*turn);
 cam.position.lerp(shoulder,follow);
 lens.position.copy(cam.position);
 const lock69=windowed(2883,2892,2894,2899);
 const framing69=collision.clone().lerp(marco.head.getWorldPosition(V()),.29*lock69);
 lens.lookAt(aim.lerp(framing69,h(2880,2892)));
 cam.quaternion.slerp(lens.quaternion,follow);
 cam.rotateZ(-.135*sin(PI*dive)*follow);
 cam.fov+=follow*(2-14*turn)+5*bellRide(s-2887,4);
 flightBlend=Math.max(flightBlend,follow,.61*windowed(2825,2830,2844,2850));
 cam.rotateX(.25*bellRide(s-2898,5)*h(2892,2899));
 let speed=windowed(2831,2845,2882,2893);
 for(let i=0;i<46;i++){
 let k=i%2?1:-1,f=(time*1.94+i*.618)%1;
 let p=hip.clone().addScaledVector(basis,k*(.6+5*f)*sin(i*14)).add(V(0,cos(i*13)*(1+f*3),f*17));
 spark(p,p.clone().add(V(0,1,2+f*3)),speed*(1-f)*.28,i%6?0x00cfff:0xffef08)}
 if(s>=strike){
 let q=(s-strike)/27,shock=bellRide(s-2893,2.8);
 if(q<1){
 shockRide(s,q*.76,true);
 const transit=hill(q/.53);
 let destination=road(s,me.x,2.22);
 pressureFront.position.lerpVectors(collision,destination,transit);
 pressureFront.position.z+=Math.max(0,q-.53)*90;
 pressureFront.rotation.y=yaw(s);
 
 if(ride)ride[0]+=shockPower*1.47;
 }
 whiteout=Math.max(whiteout,.39*shock);
 let flare=hits[0];flare.position.copy(collision);flare.scale.set(22*shock,14*shock,1);
 for(let i=0;i<95;i++){
 let a=i*2.39996,r=(2+q*37)*(.52+.48*cos(i*23)**2);
 let d=V(cos(a),sin(a),.51*sin(i*3));
 let p=collision.clone().addScaledVector(d,r);
 spark(p,p.clone().addScaledVector(d,3.2),(.32+.22*h(2893,2896))*(1-h(2895,2911)),i%2?0x18dfff:0xffef08)}
 }
 }

 if(benTime<0)transit70(s,benTime);if(benTime>=0){standoff(s,benTime);transit70(s,benTime);beams.instanceMatrix.needsUpdate=quanta.instanceMatrix.needsUpdate=true;if(beams.instanceColor)beams.instanceColor.needsUpdate=true;if(quanta.instanceColor)quanta.instanceColor.needsUpdate=true}else lastBlast=0;
  if(flying34&&s>1910&&s<1965)skyCamera41=()=>{
 const weight=windowed(1910,1937,1949,1965)
 const high69=windowed(1923,1939,1944,1955)
 const eye=rider.localToWorld(V(.52+.43*high69,3.16+1.72*high69,4.27-.58*high69))
 lens.position.copy(eye);lens.lookAt(focus44.clone().lerp(kiz.head.getWorldPosition(V()),.24+.055*high69))
 cam.position.lerp(eye,weight);cam.quaternion.slerp(lens.quaternion,weight)
 cam.fov+=weight*(55-cam.fov);flightBlend=Math.max(flightBlend,weight)
 }
 if(s>=2206&&s<2426){const kickLens47=()=>{
 const strike44=h(2274,2313)
 const weight=windowed(2206,2232,2404,2426)
 const chest=rider.localToWorld(V(0,2.48,0))
 const eye=chest.clone().add(V(4.4,1.2,13.5)).lerp(chest.clone().add(V(-4.5,-.48,13.37)),strike44)

 const chamber=windowed(2290,2336,2344,2378)
 const rush=windowed(2338.9,2342.25,2342.74,2353)
 const recoil47=bellRide(s-2345.6,2.2)
 const target=chest.clone().lerp(foot,.28*drive);target.y+=.54*windowed(2286,2306,2315,2331)
 const sight=rider.localToWorld(V(.29,2.67+.15*windowed(2295,2316,2324,2336),.46))
 
 const start=rider.localToWorld(V(2.28-.57*coil,2.47+.33*drive,4.48-.29*coil))
 eye.lerp(start,.79*chamber)
 const impactEye=rider.localToWorld(shoePath45[22].clone().add(V(.12,.035,1.025)))
 eye.lerp(impactEye,rush)
 const k69=clamp(kickTime69-2320,0,43),j69=Math.floor(k69)
 const heel69=rider.localToWorld(shoePath45[j69].clone().lerp(shoePath45[j69+1],k69-j69))
 target.lerp(sight,chamber).lerp(heel69,.17*coil+.23*windowed(2336,2340,2341,2343)).lerp(heel69,.92*rush)
 const after69=Math.max(0,s-2342.2),kickShake69=after69*Math.exp(-.58*after69)
 eye.x+=.53*recoil47+.24*kickShake69*sin(after69*2.37)
 eye.y-=.5*recoil47+.29*kickShake69*sin(after69*2.02)
 eye.z+=1.26*recoil47

 const coast69=h(2365,2416)
 eye.lerp(rider.localToWorld(V(0,3.12,4.85)),coast69)
 target.lerp(rider.localToWorld(V(0,3.15,.19)),coast69)
 lens.position.copy(eye);lens.lookAt(target);lens.rotateZ(-.07*coil+.16*drive-.06*recover);lens.rotateZ(.084*rush-.17*recoil47)
 cam.position.lerp(eye,weight);cam.quaternion.slerp(lens.quaternion,weight)
 cam.fov+=weight*(59+5*drive+12*rush+17*recoil47+16*hill((1.3-cam.aspect)/.68)-cam.fov)
 flightBlend=Math.max(flightBlend,weight*.8)
 };if(flying34)skyCamera41=kickLens47;else if(s>=2280&&s<2380){const saved47=cam.position.clone(),q47=cam.quaternion.clone(),fv=cam.fov; kickLens47();const diff=1-windowed(2280,2320,2358,2380);cam.position.lerp(saved47,diff);cam.quaternion.slerp(q47,diff);cam.fov+=(fv-cam.fov)*diff}}

 sonic89.cast(kiz.head,marco.head);if(flying34&&s>1810&&s<2340){
   const lock=pass35(s,1810,1842,1900,1955)+pass35(s,2250,2282,2314,2340)
   const see=()=>{const pan=pilot87.watch(kiz.head,.79*lock)
    for(const o of gazers87){
      o.position.x=o.userData.x87+.022*pan
      const d=o.morphTargetDictionary
      if(d?.SideGlance!==undefined)o.morphTargetInfluences[d.SideGlance]*=1-lock
    }
   }
   if(skyCamera41){const capture=skyCamera41;skyCamera41=()=>{capture();see()}}else see()
  }
 if(air41)skyCamera41=()=>sky41.camera(air41);whiteout=Math.max(whiteout,.115*impact,.18*bellRide(s-2343.7,.93));
 };
})();

// Preserve the seat and carry momentum beyond the timing line, without advancing race logic.
const flyout39=(()=>{
 let elapsed=0
 const last=new T.PerspectiveCamera(),view=new T.PerspectiveCamera()
 let lastS=0
 return (s,dt,effects)=>{
 if(!flying34||mode!=='end'){
 elapsed=0
 if(flying34&&mode==='race'){
 if(s<1&&count>0){
 const k=hill(count/2.4)
 cam.position.add(V(-1.12*k,3.25*k,3.74*k));cam.rotateX(-.21*k);cam.rotateZ(-.038*k)
 cam.fov+=7*k
 flightBlend=Math.max(flightBlend,k)
 }
 last.position.copy(cam.position);last.quaternion.copy(cam.quaternion);last.fov=cam.fov;lastS=s
 }else if(!flying34)lastS=0
 return effects
 }
 if(lastS<4150)return effects
 elapsed+=dt
 const coast=1-Math.exp(-elapsed*1.67),at=lastS+35*coast,up=hill(elapsed/1.35)
 me.root.visible=false
 view.position.copy(road(at,0,2.2+up*5.1))
 view.lookAt(road(at+15,0,2.28+up*11))
 cam.position.lerpVectors(last.position,view.position,hill(elapsed/.067))
 cam.quaternion.slerpQuaternions(last.quaternion,view.quaternion,coast)
 cam.fov=last.fov+(62-last.fov)*coast
 flightBlend=.62*up
 return [0,0]
 }
})()

// Final harbour. Local coordinates are centred on the fault line.
// Let the rider see the fragments diverge. Rejoin the race clock over the ocean.
function harbourClock80(age){
 return age-.56*hill((age-20.83)/1.65)+.56*hill((age-22.48)/2.32)
}

const shadow80={level:0,release:0,probe:null}
