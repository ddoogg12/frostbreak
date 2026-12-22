const ridePark=(()=>{
const steel=0x203443,brass=0xe8b253,ivory=0xf2ede0,wood=0x753521;
const span01=(s,a,b)=>hill((s-a)/(b-a)),bell=bellRide;
function batch(p,geo,material,n){
 let m=new T.InstancedMesh(geo,material,n);m.frustumCulled=false;m.count=0;p.add(m);return m}
const block=new T.Object3D(),paint=new T.Color();
function put(m,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 block.position.set(x,y,z);block.scale.set(w,h,d);block.rotation.set(rx,ry,rz);block.updateMatrix();
 m.setMatrixAt(m.count,block.matrix);m.setColorAt(m.count++,paint.setHex(c))}
function upload(m){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
const shipAt=1104,ship=group(scene),hull=group(ship),rigs=[],rags=[];
const oak=new T.MeshStandardMaterial({roughness:.67,metalness:.12}),planks=batch(hull,cube,oak,750);
const plank=(...args)=>put(planks,...args);
function rod(p,c,a,b,r){return span(tube(p,c,r,r,1,0,0,0,9),V(...a),V(...b))}
function circle(p,c,x,y,z,r,g){return solid(p,new T.TorusGeometry(r,g,8,30),c,x,y,z,1,1,1)}
// Tapered, flared planking and a raised bow
let vv=[],cc=[];
const profile=(i,u)=>{
 let x=i*2.1,a=Math.abs(i)/21,edge=Math.max(0,(a-.56)/.44);
 let w=10.6*(1-.96*edge*edge)*(.24+.76*Math.sqrt(u));
 return [x,-10+15*u+edge*edge*(5+2*u),w]};
function face(A,B,D,E,c){let color=paint.setHex(c);for(let h of [A,B,D,A,D,E]){vv.push(...h);cc.push(color.r,color.g,color.b)}}
for(let i=-21;i<21;i++){
 let [x,y,w]=profile(i,1),[X1,Y1,W]=profile(i+1,1);
 face([x,y,w],[X1,Y1,W],[X1,Y1,-W],[x,y,-w],i%2?0x966444:0xad7751);
 for(let k of [-1,1]){
 for(let j=0;j<20;j++){
 let pts=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([f,h])=>{let a=profile(f,h/20);a[2]*=k;return a});
 let color=j<7?(j%2?0x762b23:0x8c3931):j===7||j===17?brass:j===18?ivory:j<12?(j%2?0x152838:0x203648):j===19?steel:0xd6d4bc;
 face(...pts,color)
 }
 let tilt=Math.atan((Y1-y)/2.1),depth=Math.atan(k*(w-W)/2.1);
 plank(steel,x,y+1,k*w,.16,2,.16);
 plank(brass,x+1.05,(y+Y1)/2+2,k*(w+W)/2,Math.hypot(2.1,W-w,Y1-y)+.14,.21,.24,0,depth,tilt);
 if(i%2===0&&Math.abs(i)<15){
 plank(steel,x,1.4,k*10.32,2.74,2.2,.42);
 let cannon=tube(hull,0x13212b,.76,.81,4,x,1.43,k*11.2);cannon.rotation.x=PI/2;
 circle(hull,brass,x,1.43,k*13.16,.68,.13);
 plank(0x162934,x,-2,k*9.1,2.45,.84,.5)
 }
 }}
let skinGeo=geo(vv,cc);skinGeo.computeVertexNormals();mesh(hull,skinGeo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.58}));
for(let x=-32;x<=32;x+=4){plank(0x503222,x,5.2,0,.44,.24,19);for(let k of [-1,1])plank(steel,x,5.45,k*8,.65,.6,1.4)}
for(let x of [-34,34]){
 plank(steel,x,7,0,10,4,12);plank(0xe9d4a8,x,9,0,11,.46,13);
 for(let j=-2;j<=2;j++)plank(0xe7ba67,x+j*1.68,7.56,6.04,1,.89,.12)}
for(let k of [-1,1]){rod(hull,wood,[k*36,7,0],[k*53,15,0],.42);rod(hull,brass,[k*24,5,0],[k*53,15,0],.11)}
let cloth=document.createElement('canvas');cloth.width=768;cloth.height=512;
let cx=cloth.getContext('2d');cx.fillStyle='#ede7cd';cx.fillRect(0,0,768,512);cx.fillStyle='#134468';
cx.beginPath();cx.moveTo(115,98);cx.lineTo(310,143);cx.lineTo(384,204);cx.lineTo(458,143);cx.lineTo(653,98);cx.lineTo(483,187);cx.lineTo(384,284);cx.lineTo(285,187);cx.fill();
cx.font='bold 105px Georgia';cx.textAlign='center';cx.fillText('MARINE',384,407);
for(let j=0;j<768;j+=48){cx.fillStyle='#33231620';cx.fillRect(j,0,3,512)}
let banner=new T.CanvasTexture(cloth);banner.colorSpace=T.SRGBColorSpace;
let canvasMat=new T.MeshLambertMaterial({map:banner,side:T.DoubleSide});
for(let j=-1;j<=1;j++){
 let mast=part(hull,j*23,5,0);rigs.push({mast,j});
 let h=j?28:38;rod(mast,wood,[0,0,0],[0,h,0],.64);
 for(let k of [-1,1])rod(mast,0x39251f,[k*10,0,0],[0,h-4,0],.095);
 for(let level=0;level<2;level++){
 let w=(j?19:24)*(level?.8:1),dh=(h-6)*.5,top=h-4-level*dh;
 rod(mast,wood,[-w*.56,top,0],[w*.56,top,0],.32);
 let g=new T.PlaneGeometry(w,dh-.66,18,10),a=g.attributes.position;
 for(let n=0;n<a.count;n++){let u=a.getX(n)/w+.5,v=a.getY(n)/(dh-.66)+.5;
 a.setZ(n,3.7*sin(v*PI)*(.65+.35*sin(u*PI))+.19*cos(42*u));a.setY(n,a.getY(n)+.91*sin(u*PI)*(1-v))}
 g.computeVertexNormals();mesh(mast,g,canvasMat,0,top-dh/2,.42)}
 let flag=mesh(mast,new T.PlaneGeometry(11,5,14,3),new T.MeshBasicMaterial({color:0xe82d21,side:T.DoubleSide}),-5.5,h-1.2,0);rags.push(flag)
}
let anchor=part(hull,3,5,6);
rod(anchor,steel,[0,0,0],[0,3.6,0],.24);circle(anchor,brass,0,.38,0,.58,.16);
for(let k of [-1,1]){rod(anchor,steel,[0,3.6,0],[2*k,2.65,0],.23);spike(anchor,steel,[2*k,2.67,0],[2.15*k,1.69,0],.55)}
let wallGeo=new T.PlaneGeometry(166,1,75,35),wall=mesh(ship,wallGeo,breaker),wa=wallGeo.attributes.position;
wallGeo.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(wa.count*3),3));wall.frustumCulled=false;
const foam=batch(ship,rock,new T.MeshBasicMaterial({transparent:true,opacity:.78,depthWrite:false}),600);
const sprayCloud=[];
for(let j=0;j<26;j++){let mist=new T.Sprite(new T.SpriteMaterial({map:cloudMap,transparent:true,depthWrite:false,color:0xd1f8ff}));ship.add(mist);sprayCloud.push(mist)}
let shadow=mesh(scene,new T.PlaneGeometry(26,45,1,18),new T.MeshBasicMaterial({color:0x001426,transparent:true,opacity:.61,depthWrite:false,side:T.DoubleSide}));
// Object-space wet wood and frost remain attached as the hull rolls over.
function coat(material){
 material.onBeforeCompile=shader=>{
  shader.uniforms.iceMap={value:veins};shader.uniforms.salt={value:grain};shader.uniforms.progress=tideAt;
  shader.vertexShader='varying vec3 beamCoord;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    #ifdef USE_INSTANCING
    beamCoord=(instanceMatrix*vec4(position,1.)).xyz;
    #else
    beamCoord=position;
    #endif
  `);
  shader.fragmentShader='varying vec3 beamCoord;uniform sampler2D iceMap,salt; uniform float progress;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 panel=vec2(beamCoord.x+beamCoord.z*.08,beamCoord.y+beamCoord.z*.69);
   float woodNoise=texture2D(salt,panel*vec2(.002,.036)).r;
   float wetness=smoothstep(972.,1024.,progress);
   float pattern=texture2D(salt,panel*.00091).r*.6+texture2D(salt,panel*.0047).r*.28+woodNoise*.12;
   float freezeLine=progress-1043.-.35*beamCoord.y-.20*beamCoord.x;
   float coating=smoothstep(-6.,5.,freezeLine+22.*(pattern-.5));
   float crevice=texture2D(iceMap,panel*.046).r;
   diffuseColor.rgb*=.77+.34*woodNoise-.19*wetness;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.38,.78,.96)*(.25+.83*pattern),coating*(.13+.67*smoothstep(.3,.81,pattern)));
   diffuseColor.rgb+=vec3(.44,.76,.91)*crevice*coating*.61;
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=mix(roughnessFactor,.21+.26*pattern,wetness);`);
 };
}
fleet49.prototype.hull=hull;bay37.build(hull);coat(oak);coat(hull.children.find(o=>o.geometry===skinGeo).material);

const crestGeo=new T.PlaneGeometry(1,1,phoneMode?70:118,28);
const curtain=mesh(ship,crestGeo,frozen(true,true));
curtain.frustumCulled=false;curtain.renderOrder=1;
const sprayGeo=new T.BufferGeometry(),numDrops=phoneMode?1900:4900;
const drops=new Float32Array(numDrops*3);
for(let i=0;i<drops.length;i++)drops[i]=dice();
sprayGeo.setAttribute('position',new T.BufferAttribute(drops,3));
const plume=new T.Points(sprayGeo,new T.ShaderMaterial({
 uniforms:{clock:iceTime,travel:tideAt,origin:{value:V()},strength:{value:0},scalePx:{value:1}},
 transparent:true,depthWrite:false,vertexShader:`
 uniform float clock,travel,strength,scalePx;uniform vec3 origin;
 varying float alpha;
 void main(){
 float f=fract(position.x+clock*(.68+.48*position.z));
 float x=(position.y-.5)*85.;
 float h=sin(position.y*18.)*3.4+sin(position.y*44.)*1.4;
 vec3 pt=origin+vec3(x+sign(x)*f*5.,h+f*(13.+29.*position.z)-53.*f*f,position.z*3.+f*11.);
 vec4 view=modelViewMatrix*vec4(pt,1.);
 gl_Position=projectionMatrix*view;
 gl_PointSize=clamp(scalePx*(.05+.24*position.z)/max(1.,-view.z),1.,10.);
 alpha=strength*(1.-f)*.92;
 }`,fragmentShader:`
 varying float alpha;void main(){vec2 r=gl_PointCoord-.5;gl_FragColor=vec4(.87,.97,1.,alpha*(1.-smoothstep(.04,.25,dot(r,r))));}`}));
ship.add(plume);plume.frustumCulled=false;plume.renderOrder=3;
function surge(s,x,load){
 let hit=span01(s,963,1031)*(1-span01(s,1038,1067));
 curtain.visible=plume.visible=hit>.001;if(!curtain.visible)return;
 let top=hull.position.y-13+hit*29,lipZ=hull.position.z+15;
 let {position:p,uv}=crestGeo.attributes;
 for(let i=0;i<p.count;i++){
 let u=uv.getX(i),v=uv.getY(i),q=(u-.5)*96;
 let tilt=sin(u*18)*3.4+sin(u*44)*1.4+sin(u*102+time*5)*.61+sin(u*174-time*6)*.34;
 let h=top+tilt+Math.abs(q)*.13-4*cos(q*.12+time*2);
 p.setXYZ(i,x+q, h-(1-v)**1.5*36+2*sin(PI*v),lipZ+6*v*v+2.2*sin(u*16+v*5)+2*tilt*.26);
 }
 p.needsUpdate=true;crestGeo.computeVertexNormals();
 let uniforms=plume.material.uniforms;uniforms.origin.value.set(x,top,lipZ+6);
 uniforms.strength.value=hit;uniforms.scalePx.value=renderer.domElement.height;
}

function overturn(s){
 ship.visible=shadow.visible=s>740&&s<1164;if(!ship.visible)return;
 let load=span01(s,935,1041),roll=span01(s,1039,1092),drop=span01(s,1053,1098),past=span01(s,1146,1164),freeze=span01(s,1020,1062);
 let waveH=13+48*load,heave=sin(PI*load)*3;
 ship.position.set(X(shipAt),Y(shipAt),-shipAt);
 let x=-33+33*span01(s,940,1087);
 hull.position.set(x,1+49*load-37.8*drop+heave-22*past, -12+12*load);
 hull.rotation.order='YXZ';hull.rotation.set(PI*roll+.025*sin(time*3)*(1-roll),-.16*(1-roll),-.09*(1-roll)+.16*sin(PI*roll)-.24*past);
 for(let {mast,j} of rigs){
 let snap=span01(s,1064+2*j,1090+2*j);
 mast.rotation.x=snap*(PI*.5+.091)+.045*sin(4*time+j)*(1-snap);
 mast.rotation.z=j*.11*snap}
 anchor.rotation.z=sin((s-1030)*.072)*.42;
 for(let flag of rags){let pos=flag.geometry.attributes.position;for(let i=0;i<pos.count;i++)pos.setZ(i,1.22*sin(pos.getX(i)*.77+time*10)*(5.5-pos.getX(i))/11);pos.needsUpdate=true}
 for(let j=0;j<wa.count;j++){
 let u=wallGeo.attributes.uv.getX(j),v=wallGeo.attributes.uv.getY(j),q=(u-.5)*166;
 let arch=span01(s,1001,1062)*(1-span01(Math.abs(q),15,37));
 let y=-11+v*(waveH+6*sin(u*13)+2*sin(38*u))+2.1*sin(u*87+v*3+Math.min(s,1021+v*34)*.098)*v;
 let z=-35+22*v*v+9*sin(v*PI)*cos(u*5);
 wa.setXYZ(j,q,y+arch*(1-v)*47,z);
 let w=span01(v,.76,1);wallGeo.attributes.color.setXYZ(j,.06+.32*freeze+w*.5,.29+v*.31+w*.31,.44+v*.34+w*.22)}
 wa.needsUpdate=wallGeo.attributes.color.needsUpdate=true;wallGeo.computeVertexNormals();surge(s,x,load);
 foam.count=0;
 for(let j=0;j<550;j++){let f=(j*.618+time*.62)%1,side=sin(j*12.3),dx=side*69;
 let y=waveH-10+6*cos(j*13)+f*16-46*f*f;
 let z=-16+f*36+9*cos(j);
 if(j<200){dx=x+40*sin(j*15);y=hull.position.y+4-31*f*f;z=9*cos(j)+18*f}
 let r=(.04+.21*(.5+.5*sin(431*j)))*(.45+.55*freeze);put(foam,j%4?0xd2faff:0x7bbed9,dx,y,z,r,2.1*r,r,f*6,j,j+f)}
 upload(foam);
 for(let [j,o] of sprayCloud.entries()){o.position.set(sin(j*23)*78,waveH-10+5*cos(j*4),-12+sin(j)*8);o.scale.setScalar(16+9*sin(j));o.material.opacity=.34*load;if(j<18){let u=j/17,hit=span01(s,963,1031)*(1-span01(s,1038,1067));o.position.set(x+(u-.5)*88,hull.position.y-15+hit*29+sin(u*18)*3.4+3*cos(j*4+time*2),hull.position.z+19+4*sin(j));o.scale.setScalar(13+6*sin(j+time));o.material.opacity=.68*hit;o.material.rotation=.25*time+j;o.renderOrder=2}}
 let sh=shadow.geometry.attributes.position;
 shadow.material.opacity=.65*roll;for(let i=0;i<sh.count;i++){let z=shipAt+22*(i/2|0)/9-22;sh.setXYZ(i,X(z)+(i%2?13:-13),Y(z)+.12,-z)}sh.needsUpdate=true;shadow.frustumCulled=false
}
// Two opposing quays. Far attackers share instanced geometry, nearby fighters keep articulated physics.
const ports=group(scene),units=batch(ports,cube,oak,3700),heads=batch(ports,rock,oak,630),muzzles=batch(ports,rock,new T.MeshBasicMaterial(),210);
const shore=batch(ports,cube,oak,700),convoy=batch(ports,cube,oak,900),booms=batch(ports,rock,new T.MeshBasicMaterial(),140);
const wharves=[];
for(let i=0;i<22;i++)for(let side of [-1,1]){
 let z=52+i*43;wharves.push({z,side});
 let x=X(z)+side*20;
 put(shore,steel,x,-4.4,-z,13,9,46,0,yaw(z));
 put(shore,0x80736c,x,.26,-z,13,.46,45,0,yaw(z));
 for(let k of [-1,1])put(shore,0x343e48,x+side*5.5,.96,-z+k*14,2.6,1.3,7,0,yaw(z));
}
for(let j=0;j<34;j++){
 let k=j%2?1:-1,z=99+Math.floor(j/2)*60,x=X(z)+k*(74+17*sin(j*16));
 put(convoy,steel,x,-3,-z,14,10,39);
 put(convoy,k===1?wood:ivory,x,2,-z,15,3,41);
 for(let h of [-1,1]){
 put(convoy,wood,x,17,-z+h*10,.71,39,.71);
 for(let y of [15,27]){put(convoy,k===1?0x2c2433:ivory,x,y,-z+h*10,17,10,.25,0,-k*.42);put(convoy,brass,x,y+5,-z+h*10,19,.42,.54,0,-k*.42)}
 put(convoy,0xdf2517,x-3,35,-z+h*10,6,3,.31)}
}
function siege(s){
 ports.visible=s<1030;if(!ports.visible)return;
 units.count=heads.count=muzzles.count=booms.count=0;
 for(let {z,side} of wharves){
 if(z<s-25||z>s+213)continue;
 for(let i=0;i<13;i++){
 let a=z-19+3.13*i,phase=time*(6+.7*sin(i))+a*4,beat=sin(phase),base=X(a)+side*(19.7+2*sin(i*2.73+z));
 for(let k of [-1,1]){
 let x=base+k*(1.23-.33*beat),y=1.91+.1*cos(phase*2),c=k===1?ivory:i%2?0xa82418:0x271d30;
 put(units,c,x,y,-a,.66,1.15,.8,0,0,k*(.22+.22*beat));
 put(heads,0xe59a65,x-k*.22,y+.85,-a,.37,.41,.38);
 put(units,k===1?ivory:0x341a1a,x-k*.19,y+1.12,-a,.7,.21,.74);
 for(let h of [-1,1]){
 put(units,steel,x+h*.23,y-.87,-a+h*.15,.28,1.07,.34,0,0,h*.39);
 put(units,c,x-k*.51,y+.18+h*beat*.26,-a+h*.35,.93,.28,.29,0,0,k*beat*.52)}
 put(units,0xeaffff,x-k*1.19,y+.83,-a+.35,.105,1.73,.1,0,0,k*(.64+.89*beat));
 }
 if(beat>.91)put(muzzles,0xffcf55,base,2.7,-a,.54,.5,.47)
 }}
 for(let j=0;j<12;j++){
 let z=Math.floor(s/130)*130+j*22+80,k=j%2?1:-1,f=(time*.56+j*.217)%1;
 let x=X(z)+k*(63-126*f),y=6+34*4*f*(1-f);
 for(let n=0;n<6;n++)put(booms,n?0xff7821:0xfff5bd,x+k*n*1.26,y-n*1.22*(1-2*f),-z,.81-n*.11,.76-n*.1,.71-n*.08)}
 for(let m of [units,heads,muzzles,booms])upload(m)
}
const fort=group(scene),tower=group(fort),debris=batch(fort,cube,oak,180),rubble=batch(fort,rock,oak,130),fortFire=[];
fort.position.copy(road(804,24,-1));fort.rotation.y=yaw(804);
for(let h=0;h<6;h++){
 box(tower,0x9c9390,0,4+h*8,0,14,7.94,14);
 box(tower,steel,0,8+h*8,0,15,.84,15);
 for(let x of [-4,0,4])box(tower,0x14283b,x,4+h*8,7.1,2.1,4,.44)}
for(let j=-2;j<3;j++)box(tower,steel,j*3,50,6,2.3,4,2);
for(let n=0;n<6;n++)for(let k of [-1,1]){
 box(tower,steel,7*k,4+n*8,7,.53,8,.75);
 for(let j of [1,3,5])box(tower,brass,k*5,4+n*8+j*.32-1,7.39,1.86,.13,.3)}
let fireShip=fleet.find(o=>o.z===463&&o.k===1),flames=group(scene);
for(let i=0;i<20;i++){
 let f=mesh(i<10?fort:flames,bulb,fireMat);fortFire.push(f);gleam(f,0,0,0,0xff5711,2.75,2.5)}
const broken=batch(scene,cube,oak,130);
function wreck(s){
 let a=span01(s,385,474),b=span01(s,723,801);
 fireShip.boat.rotation.x=.81*a;fireShip.boat.rotation.z=.04*sin(time*2)+1.19*a;fireShip.boat.position.y=-5-25*a*a;
 flames.visible=s>381&&s<512;flames.position.copy(road(463,25,-3-12*a));
 fort.visible=s>460&&s<855;
 tower.rotation.z=1.79*b;tower.position.y=-22*span01(s,771,797);
 for(let [j,f] of fortFire.entries()){
 let q=j<10?bell(s-775,31):bell(s-425,25);
 f.position.set(sin(j*48)*6,q*6+cos(j*3)*3,cos(j*5)*10);
 f.scale.setScalar(.01+q*(5+sin(7*time+j)*2));f.scale.y*=1.7}
 debris.count=rubble.count=0;
 if(b>0&&b<1)for(let j=0;j<93;j++){
 let q=clamp((b-j%8*.03)*1.17);
 put(debris,j%4?0x847567:steel,-3-q*(15+25*sin(j)),10+j%25+q*(18+j%13)-43*q*q,7*cos(j)+q*21*sin(7*j),.7+j%3,.7,1.4,j+q*5,j,q*10);
 put(rubble,0xa8b1b1,-q*32,6+q*(j%53)-62*q*q,q*19*cos(j),1,1.4,1.1)}
 upload(debris);upload(rubble);
 broken.count=0;broken.visible=s>720&&s<1075;
 if(broken.visible)for(let j=0;j<12;j++)for(let i=-2;i<=2;i++){
 let z=1015+j*3,q=clamp((s-980-j*2.55+sin(j+i*2)*5)/34),x=i*5.2;
 put(broken,(i+j)%2?0x5488a6:0x678eaa,X(z)+x+q*q*i*4,Y(z)-.55-43*q*q+q*6,-z+q*4*sin(j),5.17,1.04,3,.5*q*j,0,q*i*1.62)}
 upload(broken)
}
// Bind the rider's hands to the controls. Fingers curl around the cylindrical grips.
const mitts=[];pilot87.original=mitts;
for(let k of [-1,1]){
 let hand=part(dash,k*.748,-.51,-.96);hand.rotation.z=k*.16;mitts.push(hand);
 let shell=0x183149,leather=0x0d1520;
 const pad=(c,x,y,z,w,h,d)=>solid(hand,ball,c,x*k,y,z,w,h,d);
 pad(leather,0,.036,.042,.151,.109,.13);pad(shell,0,.089,.057,.138,.081,.099);
 for(let h=0;h<4;h++){
 let x=(h-1.5)*.063;
 pad(leather,x,.083,-.043,.036,.06,.081);
 pad(0x456579,x,.109,.005,.035,.041,.046);
 pad(leather,x,.009,-.074,.033,.089,.046);
 pad(leather,x,-.058,-.041,.033,.034,.062)}
 pad(leather,-.117,-.014,.054,.054,.052,.106).rotation.y=-k*.64;
 pad(0x54ffe5,-.005,.118,.109,.064,.016,.015);
 for(let n=-1;n<=1;n++){let armor=pad(0x52677a,.064*n,.138,.049,.031,.039,.081);armor.rotation.x=.31}
 for(let n of [-1,1]){let line=box(hand,0x63ffef,n*.087,.124,.099,.016,.02,.123,false);line.rotation.x=.57;line.rotation.y=-.21*n}
 pad(0x223c52,0,.065,.113,.105,.046,.054);
 let wrist=V(.04*k,.016,.12),back=V(.22*k,-.32,.48);
 let sleeve=tube(hand,shell,.17,.116,1,0,0,0,18);rigidLink(sleeve,wrist,back,wrist.distanceTo(back));
 for(let [alpha,c] of [[.06,leather],[.15,0x55f4e2],[.21,leather],[.32,0x4c6575]]){
 let r=.127+alpha*.047;rigidLink(tube(hand,c,r,r,1),wrist.clone().lerp(back,alpha),wrist.clone().lerp(back,alpha+.052),wrist.distanceTo(back)*.052)}}
let prior=0;
function horn(){
 if(!ac||muted)return;
 for(let t of [0,.59])for(let f of [80,121,160,243]){
 let o=ac.createOscillator(),g=ac.createGain(),now=ac.currentTime+t;
 o.type='triangle';o.frequency.setValueAtTime(f,now);o.frequency.exponentialRampToValueAtTime(.92*f,now+.58);
 g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.059,now+.09);g.gain.exponentialRampToValueAtTime(.0001,now+(t?1.6:.64));
 o.connect(g).connect(sonic89.sink);o.start(now);o.stop(now+1.72)}}
return function(s,ride){
 overturn(s);siege(s);wreck(s);
 if(mode==='race'&&s>prior){
 for(let [z,k,m] of [[389,1,0],[422,1,2],[743,1,0],[781,1,2],[963,-1,3],[993,0,2],[1026,-1,1],[1050,0,0],[1077,1,1],[1096,0,2],[1116,-1,0]])if(prior<z&&s>=z){if(m===3)horn();else clashSound(k,m)}}
 prior=s;
 let shade=bell(s-1105,14),impact=bell(s-1051,5)+bell(s-1098,4)+bell(s-792,4);
 if(ride){let duck=bell(s-1098,7),exit=bell(s-1121,12);cam.position.y-=.38*duck;cam.rotateX(.12*bell(s-1085,14)-.09*duck);cam.fov+=7*exit;cam.rotateZ(.047*exit)}
 cab.children[1].intensity=3-2.7*shade;cab.children[0].intensity=2-1.7*shade;
 if(ride){
 dash.position.y+=.044+.034*bell(s-1032,11)-.065*impact;dash.position.z-=.042*bell(s-1032,12);
 for(let [j,o] of mitts.entries())o.rotation.x=-.13*boosting()+.23*impact+.09*(j?1:-1)*me.dx/17;
 if(s>996&&s<1081){
 let front=cam.getWorldDirection(V()),pitch=Math.asin(clamp(front.y,-1,1)),target=.16-.68*bell(s-1027,11)+.52*bell(s-1058,17);
 cam.rotateX((target-pitch)*span01(s,996,1013)*(1-span01(s,1063,1081)))
 }
 cam.rotateX(.16*bell(s-997,16)+.19*bell(s-1074,12)+.42*bell(s-1090,17)+.16*bell(s-775,18));
 cam.rotateZ(.09*bell(s-1073,19)-.13*bell(s-1099,8)+impact*.03*sin(s*3));
 cam.position.y-=impact*.32;cam.fov+=8*impact+8*bell(s-1096,14)}
}
function boosting(){return clamp(me.v/sectorSpeed(me.s)/60-1)*3}
})();

// Linear-light camera pass. Reconstruct axial depth before compositing the cockpit.
// Blender Mantaflow gas. 96^3 simulation, averaged into 48^3 cells per time slice.
// Sparse scanlines are inflated once, never read back from the GPU during flight.
function plume51(){
 const gasAt=[3629,3684,3749,3798],origins=[[-40,5,-3672],[34,6,-3727],[22,5,-3788],[62,6,-3840]]
 if(!renderer.capabilities.isWebGL2)return ()=>{}
const packed51=new Uint8Array(4*144*144*192)























 function texture(buffer,x,y,z,tile=false){
  const tex=new T.Data3DTexture(buffer,x,y,z)
  tex.minFilter=tex.magFilter=T.LinearFilter
  if(tile)tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping
  tex.unpackAlignment=1;tex.needsUpdate=true
  return tex
 }






 const gas=texture(packed51,144,144,192);stream128.bind("gas51",buf=>{gas.image.data=new Uint8Array(buf);gas.needsUpdate=true;renderer.initTexture(gas)})
 const seed=new Uint8Array(32**3*4)
 let n=427
 for(let i=0;i<seed.length;i++){n=(Math.imul(n,1664525)+1013904223)>>>0;seed[i]=n>>>24}
 const turbulence=texture(seed,32,32,32,true)
 const fog=new T.WebGLRenderTarget(4,4,{depthBuffer:false})
 const quad=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const U={field:{value:gas},vort:{value:turbulence},sizes:{value:new T.Vector3()},eye51:{value:V()},origin51:{value:V()},frame51:{value:0},tangent:{value:new T.Vector2()},rotation51:{value:new T.Matrix3()},wind51:{value:V()},depth51:{value:null},fade51:{value:0},hero51:{value:0}}
 const vs='varying vec2 tex;void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}'
 const march=new T.ShaderMaterial({depthWrite:false,depthTest:false,uniforms:U,vertexShader:vs,fragmentShader:`
 precision highp sampler3D;
 varying vec2 tex;
 uniform sampler3D field,vort;
 uniform sampler2D depth51;
 uniform mat3 rotation51;
 uniform vec3 eye51,origin51,sizes,wind51;
 uniform float frame51,fade51,hero51;
 uniform vec2 tangent;
 vec3 brick51(float t){
   return vec3(mod(t,3.),mod(floor(t/3.),3.),floor(t/9.));
 }
 vec4 lookup51(vec3 p){
  vec3 coord=(clamp(p,0.,1.)*47.+.5)/48.;
  vec3 dims=vec3(3.,3.,4.);
  float t=floor(frame51);
  return mix(texture(field,(coord+brick51(t))/dims),texture(field,(coord+brick51(t+1.))/dims),fract(frame51));
 }
 void main(){
  vec3 v=vec3((tex*2.-1.)*tangent,-1.);
  vec3 dir=rotation51*normalize(v);
  vec3 rc=(eye51-origin51)/sizes+vec3(.5,.1,.5),rd=dir/sizes;
  vec3 low=(-rc)/rd,high=(1.-rc)/rd;
  vec3 a=min(low,high),b=max(low,high);
  float z=texture2D(depth51,tex).r;
  float depth=.1*length(v)/(1.-z*(1.-.1/1400.));
  float start=max(0.,max(a.x,max(a.y,a.z)));
  float end=min(depth,min(b.x,min(b.y,b.z)));
  if(end<=start){gl_FragColor=vec4(0.);return;}
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  const int steps=${phoneMode?28:52};
  float stepSize=min(2.8,(end-start)/float(steps));
  float dist=start+stepSize*jitter;
  float trans=1.;vec3 rgb=vec3(0.);
  for(int j=0;j<steps;j++){
   vec3 p=rc+dist*rd;
   p.xz-=wind51.xz*smoothstep(.06,.58,p.y);
   vec3 uv=p.xzy;
   vec3 adv=uv-vec3(0.,0.,frame51*.013);
   vec3 curl=texture(vort,adv*.42).xyz-.5;
   uv+=curl*.083;
   vec4 cell=lookup51(uv);
   if(cell.x>.018||cell.y>.025){
    vec4 eddy=texture(vort,adv*1.43+.098*curl);
    vec3 vein=texture(vort,adv*4.37+.072*eddy.xyz).xyz;
    float detail=.52*eddy.r+.22*vein.y+.26*texture(vort,adv*9.53+vein*.066).a;
    float fold=smoothstep(.26,.72,detail+.35*curl.x);
    float boundary=smoothstep(0.,.065,min(min(uv.x,1.-uv.x),min(min(uv.y,1.-uv.y),min(uv.z,1.-uv.z))));
    float density=cell.r*cell.r*(.12+1.84*fold);
    float fire=max(0.,cell.g*(.28+1.28*fold+.65*curl.z));
    float soot=clamp(1.2-1.03*fire,.09,1.);
    float extinction=(density*(.13+.37*soot)+fire*.08)*boundary*fade51;
    float opacity=1.-exp(-extinction*stepSize);
    float glow=cell.a*cell.a;
    vec3 scatter=mix(vec3(.0012,.0011,.0021),vec3(.125,.104,.095),cell.b*cell.b*fold)*(.4+.88*detail);
    scatter+=vec3(.47,.053,.004)*glow+vec3(.011,.002,.0007)*exp(-6.*p.y);
    float incandescent=smoothstep(.18,.93,fire);
    vec3 radiance=vec3(1.57,.088,.003)*incandescent+vec3(1.5,.75,.051)*pow(incandescent,3.)+vec3(1.,.77,.35)*smoothstep(.86,1.27,fire);
    rgb+=trans*opacity*(scatter*soot+radiance);
    trans*=1.-opacity;
    if(trans<.008)break;
   }
   dist+=stepSize;
  }
  float alpha=1.-trans;
  vec3 exposed=rgb/max(.001,alpha);
  exposed=1.-exp(-exposed*1.48);
  vec3 coated=pow(max(exposed,vec3(0.)),vec3(.4545));
  gl_FragColor=vec4(coated*alpha,alpha);
 }`})
 const layer=new T.ShaderMaterial({transparent:true,premultipliedAlpha:true,depthTest:false,depthWrite:false,uniforms:{plume:{value:fog.texture},pixel:{value:new T.Vector2()}},vertexShader:vs,fragmentShader:`
 varying vec2 tex;uniform sampler2D plume;uniform vec2 pixel;
 void main(){
  vec4 val=texture2D(plume,tex)*.5;
  val+=.125*(texture2D(plume,tex+pixel)+texture2D(plume,tex-pixel)+texture2D(plume,tex+vec2(pixel.x,-pixel.y))+texture2D(plume,tex+vec2(-pixel.x,pixel.y)));
  gl_FragColor=val;
 }`})
 // Position tracks from integrating the baked staggered velocity grids.
 const raw=atob(ASSET("grid-0")),track=new Uint16Array(Uint8Array.from(raw,ch=>ch.charCodeAt(0)).buffer)
 const count=phoneMode?430:960
 const bits=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2))
 bits.instanceCount=count
 const center=new T.InstancedBufferAttribute(new Float32Array(count*3),3).setUsage(T.DynamicDrawUsage)
 const prior=new T.InstancedBufferAttribute(new Float32Array(count*3),3).setUsage(T.DynamicDrawUsage)
 bits.setAttribute('head51',center);bits.setAttribute('tail51',prior)
 const sparkMat=new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
  uniforms:{...U,view51:{value:new T.Matrix4()},lens51:{value:new T.Matrix4()},opacity51:{value:fog.texture}},
  vertexShader:`
  attribute vec3 head51,tail51; uniform mat4 view51,lens51;
  uniform vec3 origin51,sizes,wind51;
  uniform float frame51,fade51;
  varying vec2 sprite;varying float power51,depth;varying vec2 screen51;
  vec3 getPos(vec3 cell){
   vec3 p=(cell.xzy-vec3(.5,.1,.5)+wind51*smoothstep(.06,.58,cell.z))*sizes;
   return (view51*vec4(p+origin51,1.)).xyz;
  }
  void main(){
   float index=float(gl_InstanceID);
   float seed=fract(index*.618034);
   vec3 p=getPos(head51);
   depth=-p.z;
   vec2 delta=(p-getPos(tail51)).xy;
   float radius=(.024+.081*seed*seed)*smoothstep(.28,2.4,depth);
   vec2 axis=normalize(delta+vec2(.0001));
   vec2 streak=axis*min(.52,radius*2.+length(delta)*.31);
   sprite=position.xy;
   vec4 clip=lens51*vec4(p,1.);
   screen51=.5+.5*clip.xy/max(.01,clip.w);
   p.xy+=streak*sprite.y+vec2(-axis.y,axis.x)*radius*2.*sprite.x;
   gl_Position=lens51*vec4(p,1.);
   power51=fade51*smoothstep(2.,10.,frame51)*(1.-smoothstep(14.+seed*23.,25.+seed*25.,frame51))*(.67+.85*seed);
  }`,
  fragmentShader:`
   uniform sampler2D opacity51,depth51;
   varying vec2 sprite;varying float power51,depth;varying vec2 screen51;
   void main(){
    float z=texture2D(depth51,screen51).x;
    if(depth>.1/(1.-z*(1.-.1/1400.)))discard;
    float tau=texture2D(opacity51,screen51).a;
    float s=exp(-6.*sprite.x*sprite.x-3.3*sprite.y*sprite.y);
    float amp=power51*(1.-smoothstep(12.,68.,depth))*(1.-tau*smoothstep(2.,28.,depth)*.94);
    gl_FragColor=vec4(vec3(1.,.17,.018)+vec3(1.,.6,.17)*s*s,s*amp);
   }`})
 const sparkQuad=new T.Scene(),sparks=new T.Mesh(bits,sparkMat);sparks.frustumCulled=false;sparkQuad.add(sparks)
 function glitter(frame){
  const f=Math.floor(frame),v=frame-f
  for(let j=0;j<count*3;j++){
   const k=f*2880+j
   const a=track[k],b=track[k+2880]
   center.array[j]=(a+v*(b-a))/65535
   prior.array[j]=(a+(v-1)*(b-a))/65535
  }
  center.needsUpdate=prior.needsUpdate=true
  sparkMat.uniforms.view51.value.copy(cam.matrixWorldInverse)
  sparkMat.uniforms.lens51.value.copy(cam.projectionMatrix)
  renderer.render(sparkQuad,ortho)
 }

 const plane=new T.Mesh(new T.PlaneGeometry(2,2),march);plane.frustumCulled=false;quad.add(plane)
 return function(s,depth,width,height,dry=false){
  let i=3;while(i>=0&&s<gasAt[i])i--
  if(i<0||s-gasAt[i]>55)return
  const u=s-gasAt[i],hero=i===2
  U.fade51.value=i===0?.89*pass35(u,0,4,13,27):i===3?pass35(u,0,3,14,26):i===2?pass35(u,0,3,43,54):.92*pass35(u,0,4,22,40)
  U.frame51.value=clamp(u*.87,0,frames-1.001)
  U.sizes.value.set(hero?129:i===3?90:66,hero?107:i===3?84:62,hero?145:i===3?99:68)
  U.origin51.value.fromArray(origins[i])
  U.wind51.value.set(i%2?-.058:.065,0,hero?.217:.10)
  U.eye51.value.copy(cam.position);U.rotation51.value.setFromMatrix4(cam.matrixWorld)
  const t=1/cam.projectionMatrix.elements[5];U.tangent.value.set(t*cam.aspect,t)
  U.depth51.value=depth
  const scale=Math.min(1,(phoneMode?375:696)/Math.max(width,height))
  const w=Math.round(width*scale),h=Math.round(height*scale)
  fog.setSize(w,h)
  layer.uniforms.pixel.value.set(.61/w,.61/h)
  plane.material=march;renderer.setRenderTarget(fog);renderer.render(quad,ortho)
  const preview=dry?new T.WebGLRenderTarget(4,4):null;plane.material=layer;renderer.setRenderTarget(preview);renderer.autoClear=false;renderer.render(quad,ortho);glitter(U.frame51.value);renderer.autoClear=true;if(dry){renderer.setRenderTarget(null);preview.dispose()}
 }
}

const warp74=` uniform float clock74,ratio74;
 vec2 lens74(vec2 uv74){
   float t74=clock74;
   if(t74<14.28||t74>15.81)return uv74;
   vec2 d74=(uv74-.5)*vec2(ratio74,1.);
   float center74=exp(-dot(d74,d74)*4.2);
   float flash74=smoothstep(14.28,14.86,t74)*(1.-smoothstep(14.97,15.81,t74));
   vec2 uvA=d74*vec2(7.,3.8)+vec2(.92,-4.6)*(t74-14.);
   float f=nz(uvA*.68)*.66+.34*nz(uvA*2.2);
   vec2 curl74=vec2(nz(uvA*1.46+f*2.),nz(uvA.yx*1.22-f*1.83))-.5;
   curl74+=.31*(vec2(nz(uvA*5.4+f),nz(uvA.yx*6.-f))-.5);
   float shock74=(length(d74)-2.5*(t74-14.71));
   vec2 wave74=normalize(d74+.0001)*.016*exp(-104.*shock74*shock74);
   return clamp(uv74+flash74*(wave74+curl74*vec2(.052,.029)*(.46+.71*center74))/vec2(ratio74,1.),.001,.999);
 }
`
const lens74U={clock74:{value:-1},ratio74:{value:1}}
function plume73(){

 if(!renderer.capabilities.isWebGL2)return ()=>{}
const packed51=new Uint8Array(4*144*144*288)























 function texture(buffer,x,y,z,tile=false){
  const tex=new T.Data3DTexture(buffer,x,y,z)
  tex.minFilter=tex.magFilter=T.LinearFilter
  if(tile)tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping
  tex.unpackAlignment=1;tex.needsUpdate=true
  return tex
 }






 const gas=texture(packed51,144,144,288);stream128.bind("gas73",buf=>{gas.image.data=new Uint8Array(buf);gas.needsUpdate=true;renderer.initTexture(gas)})
 const seed=new Uint8Array(32**3*4)
 let n=427
 for(let i=0;i<seed.length;i++){n=(Math.imul(n,1664525)+1013904223)>>>0;seed[i]=n>>>24}
 const turbulence=texture(seed,32,32,32,true)
 const fog=new T.WebGLRenderTarget(4,4,{depthBuffer:false})
 const quad=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const U={field:{value:gas},vort:{value:turbulence},sizes:{value:new T.Vector3()},eye51:{value:V()},origin51:{value:V()},frame51:{value:0},tangent:{value:new T.Vector2()},rotation51:{value:new T.Matrix3()},wind51:{value:V()},depth51:{value:null},fade51:{value:0},hero51:{value:0}}
 const vs='varying vec2 tex;void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}'
 const march=new T.ShaderMaterial({depthWrite:false,depthTest:false,uniforms:U,vertexShader:vs,fragmentShader:`
 precision highp sampler3D;
 varying vec2 tex;
 uniform sampler3D field,vort;
 uniform sampler2D depth51;
 uniform mat3 rotation51;
 uniform vec3 eye51,origin51,sizes,wind51;
 uniform float frame51,fade51,hero51;
 uniform vec2 tangent;
 vec3 brick51(float t){
   return vec3(mod(t,3.),mod(floor(t/3.),3.),floor(t/9.));
 }
 vec4 lookup51(vec3 p){
  vec3 coord=(clamp(p,0.,1.)*47.+.5)/48.;
  vec3 dims=vec3(3.,3.,6.);
  float t=floor(frame51);
  return mix(texture(field,(coord+brick51(t))/dims),texture(field,(coord+brick51(t+1.))/dims),fract(frame51));
 }
 void main(){
  vec3 v=vec3((tex*2.-1.)*tangent,-1.);
  vec3 dir=rotation51*normalize(v);
  vec3 rc=(eye51-origin51)/sizes+vec3(.5,.1,.5),rd=dir/sizes;
  vec3 low=(-rc)/rd,high=(1.-rc)/rd;
  vec3 a=min(low,high),b=max(low,high);
  float z=texture2D(depth51,tex).r;
  float depth=.1*length(v)/(1.-z*(1.-.1/1400.));
  float start=max(0.,max(a.x,max(a.y,a.z)));
  float end=min(depth,min(b.x,min(b.y,b.z)));
  if(end<=start){gl_FragColor=vec4(0.);return;}
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  const int steps=${phoneMode?32:60};
  float stepSize=min(2.8,(end-start)/float(steps));
  float dist=start+stepSize*jitter;
  float trans=1.;vec3 rgb=vec3(0.);
  for(int j=0;j<steps;j++){
   vec3 p=rc+dist*rd;
   p.xz-=wind51.xz*smoothstep(.06,.58,p.y);
   vec3 uv=p.xzy;
   vec3 adv=uv-vec3(0.,0.,frame51*.013);
   vec3 curl=texture(vort,adv*.42).xyz-.5;
   uv+=curl*.048;
   vec4 cell=lookup51(uv);
   if(cell.x>.018||cell.y>.025){
    vec4 eddy=texture(vort,adv*1.43+.098*curl);
    vec3 vein=texture(vort,adv*4.37+.072*eddy.xyz).xyz;
    float detail=.52*eddy.r+.22*vein.y+.26*texture(vort,adv*9.53+vein*.066).a;
    float fold=smoothstep(.26,.72,detail+.35*curl.x);
    float boundary=smoothstep(0.,.065,min(min(uv.x,1.-uv.x),min(min(uv.y,1.-uv.y),min(uv.z,1.-uv.z))));
    float density=cell.r*cell.r*(.12+1.84*fold);
    float fire=max(0.,cell.g*(.28+1.28*fold+.65*curl.z));
    float soot=clamp(1.2-1.03*fire,.09,1.);
    float extinction=(density*(.18+.69*soot)+fire*.06)*boundary*fade51;
    float opacity=1.-exp(-extinction*stepSize);
    float glow=cell.a*cell.a;
    vec3 scatter=mix(vec3(.0012,.0011,.0021),vec3(.064,.059,.062),cell.b*cell.b*fold)*(.4+.88*detail);
    scatter+=vec3(.47,.053,.004)*glow+vec3(.011,.002,.0007)*exp(-6.*p.y);
    float incandescent=smoothstep(.18,.93,fire);
    vec3 radiance=vec3(1.71,.104,.003)*incandescent+vec3(1.6,.67,.041)*pow(incandescent,3.)+vec3(1.,.77,.35)*smoothstep(.86,1.27,fire);
    rgb+=trans*opacity*(scatter*soot+radiance);
    trans*=1.-opacity;
    if(trans<.008)break;
   }
   dist+=stepSize;
  }
  float alpha=1.-trans;
  vec3 exposed=rgb/max(.001,alpha);
  exposed=1.-exp(-exposed*1.48);
  vec3 coated=pow(max(exposed,vec3(0.)),vec3(.4545));
  gl_FragColor=vec4(coated*alpha,alpha);
 }`})
 const layer=new T.ShaderMaterial({transparent:true,premultipliedAlpha:true,depthTest:false,depthWrite:false,uniforms:{...lens74U,grain:{value:grain},plume:{value:fog.texture},pixel:{value:new T.Vector2()}},vertexShader:vs,fragmentShader:'uniform vec4 grade107;uniform float exposure120;\n'+noiseCode+warp74+`
 varying vec2 tex;uniform sampler2D plume;uniform vec2 pixel;
 void main(){
  vec2 ref74=lens74(tex);vec4 val=texture2D(plume,ref74)*.5;
  val+=.125*(texture2D(plume,ref74+pixel)+texture2D(plume,ref74-pixel)+texture2D(plume,ref74+vec2(pixel.x,-pixel.y))+texture2D(plume,ref74+vec2(-pixel.x,pixel.y)));
  gl_FragColor=val;
 }`})
 const plane=new T.Mesh(new T.PlaneGeometry(2,2),march);plane.frustumCulled=false;quad.add(plane)
 return function(s,depth,width,height,dry=false){

  const u=s-14.56
  if(u<0||u>1.85)return
  U.fade51.value=dry?0:1.57*pass35(u,.068,.36,1.39,1.83)
  U.frame51.value=clamp(u*31,0,frames-1.001)
  U.sizes.value.set(45,47,58)
  U.origin51.value.set(-79,2,-3110)
  U.wind51.value.set(.015,0,-.229)
  U.eye51.value.copy(cam.position);U.rotation51.value.setFromMatrix4(cam.matrixWorld)
  const t=1/cam.projectionMatrix.elements[5];U.tangent.value.set(t*cam.aspect,t)
  U.depth51.value=depth
  const scale=Math.min(1,(phoneMode?390:836)/Math.max(width,height))
  const w=Math.round(width*scale),h=Math.round(height*scale)
  fog.setSize(w,h)
  layer.uniforms.pixel.value.set(.61/w,.61/h)
  plane.material=march;renderer.setRenderTarget(fog);renderer.render(quad,ortho)
  const preview=null;plane.material=layer;renderer.setRenderTarget(preview);renderer.autoClear=false;renderer.render(quad,ortho);renderer.autoClear=true;
 }
}


const gas73=plume73();
const gas51=plume51();let primed51=false,gasDepth51,gasWidth51,gasHeight51;
// A splash stays in helmet coordinates even while the pilot banks.
const visor63=(()=>{
 const stage=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const layers=[],pt=V(),inv=new T.Quaternion(),lastPoint=V()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const zones=[[3299,21,25,-3326],[3629,-40,8,-3672],[3684,34,8,-3727],[3749,22,7,-3788],[3798,62,8,-3840],[3916,0,0,0]]
 let last=-1,base=-1,hit=-1,best=Infinity,side=0,vert=0,age=100,flash=0
 const heat=new T.Vector4(),surface=new T.PlaneGeometry(2,2)
 for(let i=0;i<3;i++){
  const U={grain:{value:grain},origin:{value:new T.Vector2()},aspect:{value:1},life:{value:0},seed:{value:0},scale63:{value:1}}
  const mesh=new T.Mesh(surface,new T.ShaderMaterial({uniforms:U,transparent:true,depthTest:false,depthWrite:false,
   vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:noiseCode+`
    varying vec2 st;uniform vec2 origin;uniform float aspect,life,seed,scale63;
    void main(){
     vec2 pos=(st-.5)*vec2(aspect,1.);
     float t=life;
     vec2 start=origin;
     float wind=smoothstep(.05,.96,t);
     start.x+=wind*(origin.x*.56+.17*sin(seed*12.));
     start.y-=t*t*.26;
     vec2 p=(pos-start)/scale63;
     float angle=sin(seed*3.7)*.84*(1.-wind);
     p=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p;
     p.x*=1.07+.21*cos(seed*4.2);
     p.x+=.019*sin(18.*p.y+seed+t*2.6)+.041*p.y;
     vec2 flow=p*vec2(6.,4.)+vec2(seed,t*.58);
     float grain63=mist(flow);
     float fine=mist(flow*3.52+grain63);
     vec2 q=p;
     q.y-=clamp(q.y,0.,.26*t);
     q.y*=.87;
     float radius=(.185+.09*exp(-t*5.))*smoothstep(0.,.072,t);
     float angle63=atan(q.y,q.x);
     float fingers=pow(.5+.5*cos(7.*angle63+seed+grain63*4.),5.);
     float edge=radius-length(q)+.157*(grain63-.49)+.048*(fine-.5)-.24*max(p.y,0.)+.14*fingers*exp(-t*5.);
     float tail63=max(0.,p.y);
     float ribbon=.031-abs(p.x+.043*sin(p.y*14.+seed))-.044*tail63;
     edge=max(edge,min(ribbon,min(.59*t-tail63,p.y)));
     
     vec2 cell=p*vec2(8.,6.);
     float rnd=nz(floor(cell)+seed);
     vec2 loc=fract(cell)-.5;
     loc.y*=.67;
     float drops=(.18*rnd-length(loc))*.119;
     if(rnd>.53&&length(p)<.32+.29*rnd)edge=max(edge,drops);
     edge-=.23*smoothstep(.52,1.24,t);
     if(edge<-.068)discard;
     float glaze=smoothstep(-.004,.004,edge);
     float h=grain63*.57+.43*fine+.27-.59*t;
     float skin=smoothstep(.0,.065,edge);
     h-=.058*(1.-skin);
     float crack=exp(-abs(fine+.19*grain63-.58)*57.);
     vec3 c=mix(vec3(.042,.014,.016)+fine*.065,vec3(1.,.062,.002),smoothstep(.28,.51,h));
     c+=vec3(.96,.65,.045)*smoothstep(.52,.85,h)+vec3(1.,.31,.008)*crack*(1.-smoothstep(.28,.9,t));
     c+=vec3(1.,.36,.013)*exp(-abs(edge)*86.)*(1.-smoothstep(.15,.77,t));
     float curvature=length(q)-.064*grain63;
     vec3 n=normalize(vec3(dFdx(curvature),dFdy(curvature),.00068));
     c+=vec3(1.,.44,.068)*exp(-abs(edge-.013)*117.)*(1.-smoothstep(.11,.58,t));
     c+=vec3(1.,.86,.59)*pow(max(dot(n,normalize(vec3(-.49,.63,.57))),0.),25.)*.69;
     float halo=.53*exp(-abs(edge)*46.)*exp(-t*3.);
     float cooling=1.-smoothstep(.31,.97,t);
     float heatFloor=cooling*(.74+.23*fine);
     c.r=max(c.r,heatFloor);
     c.g=clamp(c.g,.038*cooling,c.r*.57);
     c.b=min(c.b,.16*c.r);
     gl_FragColor=vec4(c+vec3(1.,.14,.012)*halo,max(glaze,halo)*smoothstep(0.,.043,t)*(1.-smoothstep(.57,1.05,t)));
    }`}))
  mesh.frustumCulled=false;mesh.renderOrder=i;stage.add(mesh);mesh.visible=false
  layers.push({mesh,U,at:-100})
 }
 function reset(){last=base=hit=-1;flash=0;heat.set(0,0,0,0);for(const o of layers)o.at=-100}
 const track=V()
 let trackS=-1,trackSize=0
 function fist(s,p,r){
   const size=r/Math.max(.3,p.distanceTo(cam.position))
   if(s!==trackS||size>trackSize){trackSize=size;track.copy(p);trackS=s}
 }
 function begin(s){
  if(s<last||s-last>15||s<3250||s>3975)reset()
  best=Infinity;last=s
  inv.copy(cam.quaternion).invert()
  heat.z=flash=0;base=-1
  for(const [z,x,y,d] of zones){
   const dt=s-z
   if(dt< -29||dt>36)continue
   base=z;age=dt
   pt.set(x,y+Math.max(0,-dt)*(z===3299?.21:1.95),d).sub(cam.position).applyQuaternion(inv)
   const f=.5/Math.tan(cam.fov*Math.PI/360)/Math.max(1,-pt.z)
   heat.set(z===3916?.5:clamp(.5+pt.x*f/cam.aspect,.08,.92),z===3916?.51:clamp(.5+pt.y*f,.14,.86),pass35(dt,-28,-2,5,29),dt*.42)
   flash=bellRide(dt-1.2,2.44)
   break
  }
  if(trackS===s){
   if(base===-1)heat.w=s*.42;
   pt.copy(track).sub(cam.position).applyQuaternion(inv)
   const f=.5/Math.tan(cam.fov*Math.PI/360)/Math.max(.5,-pt.z)
   const k=hill((trackSize-.06)/.31)*hill((-pt.z+.5)/4)
   heat.x+=(clamp(.5+pt.x*f/cam.aspect,.08,.92)-heat.x)*k
   heat.y+=(clamp(.5+pt.y*f,.09,.92)-heat.y)*k
   heat.z=Math.min(1.27,heat.z*(1.-k)+k*1.27)
  }
 }
 function parcel(p,r){
  if(age<5||age>40||base<0)return
  pt.copy(p).sub(cam.position).applyQuaternion(inv)
  if(pt.z>=-.18||pt.z< -5.1) return
  const score=pt.x*pt.x+pt.y*pt.y+.15*pt.z*pt.z-r*1.9
  if(score<best){best=score;lastPoint.copy(pt)}
 }
 function finish(s){
  if(mode!=='race')return
  if(base<0){cam.fov+=heat.z*4*visor63.soft;return}
  if(heat.z>0){
   const reducedScale=reduced?.22:1
   const speed=pass35(age,-13,0,4,15)
   cam.fov+=reducedScale*(4.6*speed+2.7*flash)
   cam.rotateX(-.025*flash*reducedScale)
   cam.rotateZ((heat.x-.5)*.108*flash*reducedScale)
  }
  if(base===hit||age<0)return
  const direct=best<6.25
  const due=base===3299?19:base===3916?7.8:14
  if(!direct&&age<due)return
  hit=base
  side=direct?clamp(lastPoint.x*.31,-.44,.44):clamp((heat.x-.5)*cam.aspect,-.33,.33)
  vert=direct?clamp(lastPoint.y*.23,-.23,.27):.08
  if(Math.abs(side)<.118)side=(side<0?-1:1)*(.129+.14*sin(base*1.2)**2)
  const k=base===3916?.68:direct?1:.79
  for(let i=0;i<3;i++){
   const o=layers[i];o.at=s+i*.79
   o.U.seed.value=base%37+12.3*i
   o.U.origin.value.set(i===0?side:i===1?-side*1.62:side*1.95,i===0?vert:i===1?.21*sin(base*5.):.28*cos(base))
   o.U.scale63.value=[1.12,.57,.45][i]*k*(.94+.17*sin(base+i))*Math.min(1,cam.aspect*1.14)
  }
  spatial34.impact58('steam',side,.29*k,1.63)
 }
 function render(s){
  let active=false
  for(const o of layers){
   const t=(s-o.at)/(base===3299?22:17)
   o.mesh.visible=t>=0&&t<1.16
   if(o.mesh.visible){active=true;o.U.aspect.value=cam.aspect;o.U.life.value=t}
  }
  if(!active)return
  const saved=renderer.autoClear;renderer.autoClear=false;renderer.render(stage,eye);renderer.autoClear=saved
 }
 return {heat,fist,begin,parcel,finish,render,reset,get flash(){return flash},get soft(){return reduced?.26:1}}
})()

// A flake approaches in perspective, sticks to the windscreen, cools and lifts away.
const cinders74=(()=>{
 const world=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2))
 const count=phoneMode?342:573,life=[],hits=[]
 let seed=75323
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 for(let j=0;j<count;j++){
  const patch=j<13,hot=!patch&&j%4===0
  const x=random()*.986+.007,y=random()*.994+.003
  const edge=Math.hypot((x-.5)*1.6,y-.5)
  const sz=(patch?.074+.116*random():hot?.007+.019*random()**3:.003+.025*random()**5)*(.57+Math.min(.75,edge))
  const at=(hot?14.64:14.79)+(.17+.58*random())*(hot?.83:1)
  const stay=.14+.74*random()+edge*(patch?2.2:1.12)
  hits.push(x,y,sz,random())
  life.push(at,stay,patch?2:hot?1:0,random())
 }
 geo.instanceCount=count
 geo.setAttribute('hit74',new T.InstancedBufferAttribute(new Float32Array(hits),4))
 geo.setAttribute('life74',new T.InstancedBufferAttribute(new Float32Array(life),4))
 const u={tick:{value:0},aspect74:{value:1},grain:{value:grain}}
 const mat=new T.ShaderMaterial({uniforms:u,transparent:true,depthTest:false,depthWrite:false,premultipliedAlpha:true,vertexShader:`
 attribute vec4 hit74,life74;
 uniform float tick,aspect74;
 varying vec2 p;varying vec4 state74;varying float opacity74;
 void main(){
  float age=tick-life74.x,seed=hit74.w;
  vec2 aspect=vec2(aspect74,1.);
  vec2 pt=(hit74.xy-.5)*aspect;
  float flight=clamp(-age*(4.2+seed*4.),0.,1.);
  float peel=smoothstep(life74.y,life74.y+.27,age);
  float veil=step(1.5,life74.z);
  float angle=seed*17.+flight*3.+peel*2.1;
  vec2 dir=normalize(pt+vec2(.001,.1));
  vec2 wind=vec2(.22*pt.x,-.61+pt.y*.28);
  float fade=(1.-smoothstep(17.03,17.74,tick))*(1.-peel);
  vec2 center=pt/(1.+flight*4.3)+(peel+.032*max(age,0.))*wind;
  vec2 unit=position.xy;
  p=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*unit;
  vec2 span=unit*hit74.z;
  span+=dir*dot(dir,unit)*hit74.z*flight*5.*(1.-veil);
  gl_Position=vec4((center+span*(1.-.73*flight))*2./aspect,0.,1.);
  opacity74=fade*(1.-smoothstep(.25,1.,flight))*mix(1.,smoothstep(0.,.11,age),veil);
  state74=vec4(age,life74.z,seed,life74.w);
 }`,fragmentShader:noiseCode+`
 varying vec2 p;varying vec4 state74;varying float opacity74;
 void main(){
  if(opacity74<.002)discard;
  float age=state74.x,seed=state74.z;
  vec2 uv=p*3.7+seed*246.;
  float n=mist(uv),v=mist(uv*4.2+n);
  float r=length(p*vec2(1.,1.+state74.w*.78));
  float d=r+.76*(n-.5)+.55*(v-.5);
  if(state74.y>1.5){
   float a=(1.-smoothstep(.14,.94,r))*(.095+.27*smoothstep(.33,.67,n+.58*(v-.5)))*opacity74;
   gl_FragColor=vec4(vec3(.068,.044,.032)*a,a);return;
  }
  float body=1.-smoothstep(.143,.54,d);
  float fire=state74.y*exp(-max(0.,age)*mix(3.,6.,seed));
  float heat=fire*(.86+.13*sin(78.*age+seed*734.));
  vec3 soot=mix(vec3(.044,.028,.017),vec3(.24,.227,.22),v*v);
  vec3 col=soot*body+vec3(1.,.176,.019)*heat*(2.3*body+.64*exp(-4.*r*r));
  col+=vec3(1.,.83,.35)*body*smoothstep(.24,.77,heat)*(n+.5);
  gl_FragColor=vec4(col,body*.92)*opacity74*mix(.53+.35*seed,1.,fire);
 }`})
 const screen=new T.Mesh(geo,mat);screen.frustumCulled=false;world.add(screen)
 return tick=>{
   if(tick<14.41||tick>17.74)return
   u.tick.value=tick;u.aspect74.value=cam.aspect
   renderer.autoClear=false;renderer.render(world,lens);renderer.autoClear=true
 }
})()

const daylightPass=(()=>{
 const size=new T.Vector2(),sceneQuad=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const target=new T.WebGLRenderTarget(2,2,{depthTexture:new T.DepthTexture(2,2),colorSpace:T.SRGBColorSpace});
 const hemi=scene.children.find(c=>c.isHemisphereLight),dir=V(.17,.19,-1).normalize();
 const uniforms={gravity140:{get value(){return gravity140.value}},core140:{get value(){return core140.value}},exposure120:{value:1},grade107:{value:new T.Vector4()},station:{value:0},flood:{value:0},flowClock:{value:0},grain:{value:grain},thickness:{value:bowWave.texture},shock:{value:0},waveAge:{value:0},frame:{value:target.texture},depthTex:{value:target.depthTexture},px:{value:new T.Vector2()},source:{value:new T.Vector2()},aspect:{value:1},crossing:{value:0},shade:{value:0},pulse:{value:0},hullDist:{value:0},sunVis:{value:0},ice:{value:0}};
 Object.assign(uniforms,lens74U);uniforms.heat63={value:visor63.heat};uniforms.flash63={value:0};uniforms.soft63={value:visor63.soft};uniforms.rideFX={value:new T.Vector4()}
 uniforms.dustCover80={value:new T.Vector2()};uniforms.clashAge78={value:-1};uniforms.drift39={value:new T.Vector2()}
const mat=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,vertexShader:`
 varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:'uniform vec4 grade107;uniform float exposure120;\n'+noiseCode+warp74+`
 varying vec2 st; uniform vec4 gravity140;uniform vec2 core140;
 uniform float station,flood,flowClock;uniform sampler2D thickness,frame,depthTex;
 uniform vec2 px,source;
 uniform float aspect,crossing,shade,pulse,hullDist,sunVis,ice,shock,waveAge;
  // Beads stay on the visor while the scene moves behind them. Airflow carries the larger ones outwards.
 uniform vec4 heat63;uniform float flash63,soft63;uniform vec4 rideFX;
 uniform vec2 dustCover80;uniform float clashAge78;uniform vec2 drift39;
 vec3 bead39(vec2 uv,float cells,float tick,float seed){
 vec2 grid=(uv-.5)*vec2(aspect,1.)*cells;
 grid+=vec2(seed*13.,.21*tick);
 vec2 id=floor(grid);
 vec2 rnd=texture2D(grain,(id+vec2(seed,74.)+.5)/512.).rr;
 rnd.y=texture2D(grain,(id.yx+vec2(117.,seed)+.5)/512.).r;
 vec2 point=fract(grid)-vec2(.16)-.65*rnd;
 point.x-=.071*sin(tick*2.5+34.*rnd.y);
 point.y+=.062*sin(27.*rnd.x-tick*2.);
 point.y*=.83;
 float r=.024+.196*pow(rnd.y,2.);
 vec2 v=point/r;
 float radial=dot(v,v);
 float keep=smoothstep(.38,.65,rnd.x);
 return vec3(v,(1.-smoothstep(.65,1.23,radial))*keep);
 }

float rangeAt(vec2 uv){float z=texture2D(depthTex,uv).r;return .1/(1.-z*(1.-.1/1400.));}
 float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
 float contact(vec2 stepUV,float d){
 float dd=d-rangeAt(st+stepUV);
 return smoothstep(.015,.09,dd)*(1.-smoothstep(.13,1.35,dd));
 }
 void main(){
 vec2 warped74=lens74(st);vec2 offsetUV=st-.5;float radial=length(offsetUV*vec2(aspect,1.));
 vec2 bend=(st-warped74)+offsetUV*shock*(.037+.027*sin(31.*radial-21.*waveAge));
 if(gravity140.x>0.){
 vec2 d140=st-core140;d140.x*=aspect;
 float rr=length(d140);
 float v140=gravity140.x*.036/(.15+rr*rr);
 bend+=vec2((d140.x-.45*d140.y)/aspect,d140.y+.45*d140.x)*v140;
 bend+=offsetUV*.068*gravity140.w*sin(37.*radial-18.*gravity140.y);
 }

 vec3 c=texture2D(frame,st-bend).rgb;
 if(shock>.002){
 c.r=texture2D(frame,st-bend*1.24).r;c.b=texture2D(frame,st-bend*.78).b;
 c+=shock*mix(vec3(.024,.116,.19),vec3(.21,.063,.015),smoothstep(.22,.78,st.x))*(.34+radial);
 }
 vec3 n=texture2D(frame,warped74+vec2(0.,px.y)).rgb,s=texture2D(frame,warped74-vec2(0.,px.y)).rgb;
 vec3 e=texture2D(frame,warped74+vec2(px.x,0.)).rgb,w=texture2D(frame,warped74-vec2(px.x,0.)).rgb;
 float gx=abs(lum(e-w)),gy=abs(lum(n-s));
 float blend=smoothstep(.045,.32,max(gx,gy))*.36;
 c=mix(c,(n+s+e+w)*.25,blend);
 float d=rangeAt(st);
 vec2 delta=source-st;float r=length(delta*vec2(aspect,1.));
 float farMask=smoothstep(16.,94.,d);
 vec2 b=px*clamp(99./max(d,.1),1.5,9.);
 float ao=contact(vec2(b.x,0.),d)+contact(vec2(-b.x,0.),d)+contact(vec2(0.,b.y),d)+contact(vec2(0.,-b.y),d);
 vec2 diag95=px*clamp(225./max(d,.1),2.,18.);
 float ao95=contact(diag95,d)+contact(-diag95,d)+contact(vec2(-diag95.x,diag95.y),d)+contact(vec2(diag95.x,-diag95.y),d);
 c*=1.-(.094*ao+.045*ao95)*(1.-farMask);
 float layer95=1.-smoothstep(55.,175.,d);
 c*=1.+.082*layer95*(smoothstep(.02,.56,lum(c))-.57);
 c+=layer95*vec3(.001,.003,.007)*(1.-smoothstep(.02,.23,lum(c)));
 // The moving hull casts a broad penumbra on the ice and traffic, not on the distant sky.
 float localZ=d-hullDist;
 float roof=(1.-smoothstep(10.,22.,abs(localZ+3.)))*crossing;
 float shelter=max(roof,shade*(1.-smoothstep(8.,52.,d)));
 c*=mix(vec3(1.),vec3(.092,.153,.227),shelter);
 c*=mix(vec3(1.),vec3(.44,.55,.68),shade);
 float scatter=0.;
 if(sunVis>.002&&r<1.38){
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
 for(int i=0;i<${phoneMode?8:16};i++){
 float f=(float(i)+jitter)/${phoneMode?'8.':'16.'};
 vec2 u=st+delta*f;
 float z=rangeAt(u);
 scatter+=smoothstep(42.,230.,z)*(.38+.62*f);
 }
 scatter*=${phoneMode?'0.125':'0.0625'};
 }
 float sun=sunVis*scatter*exp(-5.3*r);
 vec3 gold=vec3(1.,.78,.46);
 float rays=sun*(.12+ice*.19+1.1*pulse)*(.22+.78*smoothstep(1.,40.,d));
 c+=gold*rays;
 c+=gold*(.24+2.3*pulse)*sunVis*farMask*exp(-14.*r);
 c+=gold*pulse*(.021+.23*exp(-6.*r))*(.16+.84*smoothstep(1.,16.,d));
 c*=1.+pulse*(.47+farMask*.26);
 if(flood>0.){
 vec2 uv=st;
 float t=flowClock;
 float field=texture2D(thickness,uv).r;
 vec2 off=vec2(.005,.008);
 vec2 slope=vec2(texture2D(thickness,uv+vec2(off.x,0.)).r-texture2D(thickness,uv-vec2(off.x,0.)).r,
 texture2D(thickness,uv+vec2(0.,off.y)).r-texture2D(thickness,uv-vec2(0.,off.y)).r);
 vec2 p=vec2(uv.x*aspect,uv.y)*5.+slope*.38-vec2(0.,t*2.8);
 float a=mist(p*1.6+vec2(mist(p*.73),mist(p*.53-7.))*2.7);
 float vein=mist(4.3*p+a*3.1);
 float core=clamp(.83*a+.57*vein+.08*field-.33,0.,1.);
 vec3 crust=vec3(.038,.005,.003)+vec3(.24,.024,.009)*vein;
 vec3 hot=crust+vec3(1.62,.079,.002)*smoothstep(.34,.71,core)+vec3(2.7,1.22,.11)*pow(core,5.);
 hot+=vec3(.97,.26,.038)*length(slope)*1.45;
 hot+=vec3(.68,.135,.008)*(1.-smoothstep(.01,.056,abs(vein-.54)))*core;
 hot+=vec3(.84,.23,.015)*smoothstep(.45,.68,vein)*(1.-smoothstep(.16,.36,field));
 float surge=smoothstep(1773.,1779.,station)*(1.-smoothstep(1781.,1788.,station));
 c=mix(c,hot,max(surge,flood*smoothstep(.089,.4,field+.34*(a-.5))));
 }
 if(station>2620. && station<2930.){
 float wing=smoothstep(2620.,2710.,station)*(1.-smoothstep(2840.,2920.,station));
 float pass=exp(-pow(abs(station-2882.)*.061,2.));
 c*=mix(vec3(1.),vec3(.33,.54,.72),wing*(1.-smoothstep(.32,.95,st.y)));
 c+=pass*vec3(.45,.26,.12)*smoothstep(.21,.87,st.y);
 }
  if(clashAge78>0.&&clashAge78<3.15){
   vec2 d=st-vec2(.5,.51);
   float r=length(d*vec2(aspect,1.));
   float t=clashAge78;
   float wave=exp(-abs(r-2.75*t)*15.)+.91*exp(-abs(r-2.47*(t-1.62))*10.);
   float speed=smoothstep(1.43,1.99,t)*(1.-smoothstep(2.24,3.13,t))*smoothstep(.15,.88,r);
   vec2 shift=d*(.126*wave+.108*speed);
   vec3 warp=texture2D(frame,st-shift).rgb;
   warp.r=texture2D(frame,st-1.17*shift).r;
   warp.b=texture2D(frame,st-.81*shift).b;
   c=mix(c,warp,min(.79,.87*wave+.25*speed));
   c+=wave*vec3(.19,.23,.29);
  }
  if(rideFX.x>.001){
 float run=flowClock*1.8;
 vec3 rain=bead39(st,8.,run,7.);
 vec3 spray39=bead39(st,22.,run*1.6,61.);
 if(spray39.z>rain.z)rain=spray39;
 float wet=rideFX.x*rain.z*smoothstep(.065,.31,radial);
 wet*=.49+.5*smoothstep(-.43,.25,offsetUV.x*rideFX.y);
 vec2 slope39=rain.xy;
 float glint=pow(max(0.,dot(slope39,vec2(-.47,.88))),4.);
 vec3 refracted=texture2D(frame,st-slope39*vec2(.014/aspect,.014)).rgb;
 refracted+=vec3(.64,.93,1.)*(1.38*glint+.082);
 c=mix(c,refracted,clamp(wet,0.,.95));
 }
 // Restrict velocity streaks to the peripheral image, preserving character closeups.
 if(rideFX.z>.01&&radial>.24){
 vec2 line39=(offsetUV+.36*drift39)*rideFX.z*.024*smoothstep(.24,.71,radial);
 vec3 streak=texture2D(frame,st-line39).rgb+texture2D(frame,st-line39*.52).rgb;
 c=mix(c,streak*.5,.40*smoothstep(.24,.63,radial));
 }
 if(rideFX.w>.005){
 vec2 uv=st+vec2(.0029*sin(st.y*49.+flowClock*21.+4.*mist(st*15.)),.0014*sin(st.x*155.+flowClock*11.))*rideFX.w;
 c=mix(c,texture2D(frame,uv).rgb,.45*rideFX.w*(1.-smoothstep(.46,.88,st.y)));
 c+=vec3(.23,.031,.001)*rideFX.w*(1.-smoothstep(0.,.54,st.y));
 }
  if(heat63.z>.001){
  vec2 h=(st-heat63.xy)*vec2(aspect,1.);
  float near=heat63.z;
  float focus=exp(-dot(h,h)*3.1);
  vec2 flow=h*vec2(9.,4.6)-vec2(.33,1.47)*heat63.w;
  float hot=mist(flow);
  vec2 dist=vec2(mist(flow*1.85+hot*3.),mist(flow.yx*1.17-hot*2.))-.5;
  vec2 warp63=dist*vec2(.061/aspect,.026)*near*(.24+1.38*focus)*soft63;
  float blur=clamp(near*(.43+.81*focus),0.,.96);
  vec3 image63=texture2D(frame,clamp(st+warp63,.002,.998)).rgb;
  c=mix(c,image63,blur);
  c+=near*(focus+.18)*vec3(.23,.028,.001)*(.23+hot);
  c+=vec3(.31,.128,.038)*flash63*(.39+focus);
 }

 if(station>3160.){
  float f49=smoothstep(3160.,3210.,station);
  float flare49=clamp(rideFX.w,0.,1.);
  vec3 light49=vec3(0.);
  if(flare49>.025){
   vec2 bend=vec2(.010,.017)*(.91+flare49*.5);
   for(int j=0;j<6;j++){
    float angle49=1.04719755*float(j);
    vec2 sample49=vec2(cos(angle49),sin(angle49))*bend;
    vec3 a49=texture2D(frame,st+sample49).rgb;
    light49+=max(vec3(0.),a49-.55)*vec3(1.,.55,.25);
   }
  }
  c+=light49*.113*flare49;
  float aperture51=smoothstep(3784.,3791.,station)*(1.-smoothstep(3792.,3802.,station));
  vec2 sun51=st-vec2(.73,.41+.018*(station-3787.));
  float gleam51=exp(-dot(sun51,sun51)*5.);
  c+=aperture51*(vec3(.47,.23,.088)*gleam51*(.24+1.31*c)+c*.68);
  
  float gray49=dot(c,vec3(.21,.72,.07));
  vec3 cool49=vec3(.007,.015,.027)*(1.-smoothstep(.0,.135,gray49));
  vec3 grade49=vec3(1.03,.977,.954);
  c=mix(c,c*grade49+cool49,f49*.9);
 }

if(dustCover80.x+dustCover80.y>.001){
    float shade80=dustCover80.x*(1.-smoothstep(4.,36.,d));
    c*=mix(vec3(1.),vec3(.38,.45,.55),shade80);
    c*=1.-.13*dustCover80.x;
    float glitter80=exp(-dot(st-source,st-source)*4.8);
    c+=vec3(.46,.37,.24)*dustCover80.y*glitter80*(.25+c);
   }
   // Highlight shoulder with retained warm whites.
 if(grade107.x>0.){
    vec2 ray107=st-.5;float r107=dot(ray107,ray107);
    float l107=dot(c,vec3(.2126,.7152,.0722));
    c*=mix(vec3(.94,.99,1.045),vec3(1.05,1.012,.965),smoothstep(.04,.7,l107));
    c=mix(vec3(l107),c,1.065);
    c+=grade107.y*vec3(.055,.095,.13)*r107;
    c+=grade107.z*mix(vec3(.17,.56,.9),vec3(1.,.25,.038),grade107.w)*(.054+r107*.32);
    c*=1.-r107*(.08+.39*grade107.y);c*=exposure120;
    c=max(c,vec3(0.));
   }
   vec3 peak=max(c-.68,0.);
 c=min(c,vec3(.68))+.32*(1.-exp(-peak*3.125));
 vec2 edge=st-.5;c*=1.-dot(edge,edge)*(.24+.48*shade);
 if(gravity140.y>0.){
 float tt=gravity140.y,force=gravity140.x,tube=gravity140.z;
 vec2 u=(st-.5)*vec2(aspect,1.);
 c=mix(c,c*vec3(.41,.32,.59)+vec3(.015,.005,.044)*length(c),force);
 c*=1.-force*.55*smoothstep(.16,1.,length(u));
 if(tube>0.){
   vec2 v=u+.042*vec2(sin(tt*2.1),cos(tt*2.7));
   float r=max(.001,length(v)),a=atan(v.y,v.x),z=.31/(.08+r);
   float q=a+tt*1.26+z*1.93;
   vec2 p=vec2(cos(q),sin(q))*(2.7+z)+vec2(tt*.82,z*4.+tt*3.);
   float m=mist(p),f=mist(2.7*p+3.*m);
   float ribbon=pow(.5+.5*sin(12.*q+5.*m+1.6*f),5.);
   float streak=pow(.5+.5*cos(a*123.+.4*z),12.)*pow(.5+.5*sin(6.*z+tt*25.+a*17.),8.);
   vec3 gas=mix(vec3(.13,.023,.31),vec3(.075,.46,.88),f*f);
   gas*= (.15+1.36*ribbon)*m*m+.04*f+.65*streak;
   gas+=vec3(.75,.34,.96)*pow(.5+.5*cos(15.*z+16.*tt+1.8*m),20.)*.16;
   gas*=smoothstep(.025,.28,r);
   gas+=vec3(.8,.89,1.)*smoothstep(36.,39.,tt)*exp(-r*max(.2,16.-6.*(tt-37.)));
   c=mix(c,gas,tube);
 }
 c+=gravity140.w*vec3(.38,.61,.84)*(.4+.6*exp(-5.*radial));
 }
 if(gravity140.y>48.){
 float surge=smoothstep(48.4,50.48,gravity140.y)*(1.-smoothstep(50.63,52.4,gravity140.y));
 c*=mix(vec3(1.),vec3(.56,.41,.76),surge);
 c+=vec3(.021,.008,.088)*surge*radial;
 }

 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});
 sceneQuad.add(new T.Mesh(new T.PlaneGeometry(2,2),mat));
 let lamp=V();
 const canReadDepth=renderer.capabilities.isWebGL2||renderer.extensions.has('WEBGL_depth_texture');
 return function(s){
 const ramp=(lo,hi)=>hill((s-lo)/(hi-lo));
 const station=-cam.position.z;
 const shade=rampAt(1084,1099)*(1-rampAt(1111,1119));
 function rampAt(a,b){return hill((station-a)/(b-a))}
 const pulse=rampAt(1113,1120)*Math.exp(-Math.max(0,station-1120)/11);
 const ice=1-ramp(1230,1450);
 const pass=ramp(1064,1092)*(1-ramp(1120,1153));
 const blastAge=benStart<0?-99:time-benStart;const burst=bellRide(blastAge-14.89,.36)+.55*bellRide(blastAge-15.73,.21);sun.position.set(.17,.29,-1);sun.intensity=2.55-.68*shade+1.75*pulse+.55*burst-1.28*pass35(blastAge,13.41,14.11,15.58,16.3);
 hemi.intensity=.79-.25*shade+.15*pulse+.39*burst-.36*pass35(blastAge,13.45,14.11,15.6,16.3);hemi.groundColor.setHex(0x486995).lerp(new T.Color(0xff2205),burst);
 cab.children[0].intensity=2-1.69*shade+1.25*pulse;
 cab.children[1].intensity=3-2.84*shade+4.6*pulse;
 cab.children[1].color.setHex(0xb6efff).lerp(new T.Color(0xffe6ae),pulse);
 const rise49=crater39.pulse(s),murk49=pass35(s,3250,3480,4133,4198)
 cab.children[0].groundColor.setHex(0x3568aa)
 if(s>3160){
  hemi.intensity*=1.-.29*murk49;sun.intensity*=1.-.36*murk49
  hemi.groundColor.lerp(new T.Color(0xff6d30),.32*murk49+.62*rise49)
  cab.children[0].intensity*=1.-.29*murk49
  rimRide.intensity+=8.2*rise49
  cab.children[0].groundColor.setHex(0x3568aa).lerp(new T.Color(0xff5a12),.47*murk49+.52*rise49)
 }

 anatomy95.light(s,shade,burst+1.32*bellRide(s-4157,1.45),rise49,murk49)
 hemi.intensity*=.91;sun.intensity*=.96
if(!canReadDepth){renderer.render(scene,cam);return}
 const cover80=epoch76>=0&&time-epoch76<26?shadow80.level:0,open80=epoch76>=0&&time-epoch76<26?shadow80.release:0
 uniforms.exposure120.value=tide120.light;uniforms.grade107.value.copy(ride107.grade);uniforms.dustCover80.value.set(cover80,open80)
 cab.children[0].intensity*=1-.51*cover80
 cab.children[1].intensity*=1-.81*cover80
 cab.children[1].intensity+=open80*1.87
 uniforms.clashAge78.value=epoch76<0?-1:time-epoch76-18.88;uniforms.flash63.value=visor63.flash;uniforms.station.value=s;uniforms.flood.value=flying34?0:bowWave.draw(s);uniforms.flowClock.value=time;
const fx=uniforms.rideFX.value;fx.set(0,0,0,0)
 if(flying34){
 const wet=(z,len)=>pass35(s,z-6,z+1,z+3,z+len)
 const left=wet(2053,26)+wet(2128,41),right=wet(2091,28)
 const chill=(flying34?.42*wet(952,31)+.2*wet(996,17):0)+.73*wet(1096,42)+.35*wet(1063,29)
 const slide=bellRide(s-2029,18)+bellRide(s-2157,18)+bellRide(s-2216,10)
 const heat=bellRide(s-1768,18)+crater39.heat(s)
 const rush=bellRide(s-309,15)+bellRide(s-1052,17)+heat+.76*slide+.58*bellRide(s-2789,13)
 fx.set(left+right+chill,right-left,Math.min(1,rush)*(1-flightBlend),heat*.85)
 uniforms.drift39.value.set(clamp(me.dx*.019,-.6,.6),.18*slide)
 }
 if(vr102.eyeSize)size.copy(vr102.eyeSize);else renderer.getDrawingBufferSize(size);target.setSize(size.x,size.y);
 cam.updateMatrixWorld();
 lamp.copy(dir).transformDirection(cam.matrixWorldInverse);
 const vis=hill((-lamp.z-.15)/.52);
 lamp.applyMatrix4(cam.projectionMatrix);
 uniforms.source.value.set(.5+.5*lamp.x,.5+.5*lamp.y);
 uniforms.sunVis.value=vis*(1-.85*hill((blastAge-11.7)/1.5)*(1-hill((blastAge-15.4)/1.2)))*(1-.92*shade)*(1-hill((Math.max(Math.abs(lamp.x),Math.abs(lamp.y))-.93)/.37));
 uniforms.px.value.set(1/size.x,1/size.y);uniforms.aspect.value=cam.aspect;
 uniforms.hullDist.value=1104-station;uniforms.crossing.value=pass;
 uniforms.shock.value=shockPower;uniforms.waveAge.value=shockPhase;uniforms.shade.value=shade;uniforms.pulse.value=pulse;uniforms.ice.value=ice;
 renderer.setRenderTarget(target);renderer.render(scene,cam);vr102.bind();renderer.render(sceneQuad,lens);gasDepth51=target.depthTexture;gasWidth51=size.x;gasHeight51=size.y;
 }
})();

const culled=[],refOnly=[];let mobileFrame=0;
if(phoneMode){
 
 $('tools').querySelector('#pause').setAttribute('aria-label','일시 정지');
 for(let button of document.querySelectorAll('[data-key]'))button.onpointerup=button.onpointercancel=()=>keys[button.dataset.key]=0;
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!vr102.native){for(let k in keys)keys[k]=0;if(mode==='race')pause()}});
}
let prev=performance.now(),clock=0;
// Sunbreak — all cues share the race camera and moving road frame.
let castRoom=null;
// Instanced broadside smoke, ballistic trails, torn pennants and windblown cinders.
// Backlit ejecta and the advancing fracture under the rider.
// Bolts converge on a fixed gate. The player goes just under or to one side.
const dodges36=[[2010,1],[2056,-1],[2134,1],[2217,-1],[2314,1],[2464,-1],[2503,1],[2539,-1],[2572,1],[2609,-1],[2642,1],[2723,-1],[2777,1],[2816,-1]];
const flightLens36=new T.PerspectiveCamera()
function ride36(s){
 if(s<1646||s>2893)return
 const narrow=hill((1.08-cam.aspect)/.64)
 const magma=pass35(s,1646,1709,1794,1848)
 const light=pass35(s,1958,2009,2309,2340)+pass35(s,2369,2391,2394,2413)+pass35(s,2431,2453,2648,2682)
 const wings=pass35(s,2699,2718,2730,2743)+pass35(s,2749,2765,2823,2851)
 const strike=pass35(s,2847,2867,2876,2892)
 const mix=Math.max(magma,light,wings,.6*strike)
 if(!mix)return
 const eye=road(s,flight34(s,4),2.16+flight34(s,3)),aim=road(s+14,flight34(s+14,4),2.21+flight34(s+14,3))
 const climb=(flight34(s+5,3)-flight34(s-5,3))*.1
 const roll=(flight34(s+7,4)-flight34(s-7,4))/14
 const near=pass35(s,1723,1750,1764,1788),up=bellRide(s-1762,9),dive=bellRide(s-1807,15)
 if(magma>0){
 const head=road(1787-(s-1755)*.82,1.4,5.1)
 aim.lerp(head,near*.69)
 aim.y+=1.47+up*3-dive*.9
 }
 if(light>0)aim.y+=1.4+1.1*bellRide(s-2558,12)
 if(wings>0){
 const look=pass35(s,2711,2727,2736,2744)+pass35(s,2750,2767,2786,2804)+pass35(s,2807,2820,2826,2842)
 aim.lerp(road(s+8,me.x,8.2),look*.81)
 }
 if(strike>0)aim.lerp(road(2923,0,15.6),strike)
 flightLens36.position.copy(eye);flightLens36.lookAt(aim);
 let bank=clamp(roll*.81,-.39,.39)-.137*up+.12*dive
 flightLens36.rotateZ(bank)
 cam.position.lerp(eye,mix);cam.quaternion.slerp(flightLens36.quaternion,mix)
 cam.fov+=(79+14*narrow+Math.min(15,Math.abs(climb)*13)+6*up-cam.fov)*mix
 flightBlend*=1-.79*mix
}

// Finale. The longitudinal coordinate drives timing only — the rider leaves the causeway over the fissure.
// Twin breakers. The race distance is the cue clock, independent of the flight's XYZ.
