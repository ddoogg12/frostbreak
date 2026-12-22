// Road skirmishes. Pose local rigs, then batch all visible parts by shape.
const crossing=(()=>{
const ink=0x181321,navy=0x123664,ivory=0xfff5dc,brass=0xffb537,blue=0x2079c2;
const flesh=[0xf3ad78,0x995132,0xda8051,0xffcc97],fabric=[0xa82733,0x412051,0x124951,0x963725,0x303645],hair=[0x311e23,0x121422,0x692f1e,0xdaa039];
let toon=inkSurface(new T.MeshStandardMaterial({roughness:.8})),ice=new T.MeshPhongMaterial({transparent:true,opacity:.39,depthWrite:false,shininess:100}),glow=new T.MeshBasicMaterial();
function batch(geo,n,mat=toon){
 let m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;m.count=0;m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m);return m}
const oval=batch(new T.SphereGeometry(1,10,7),4200),taper=batch(new T.CylinderGeometry(1,.67,1,10),2400),point=batch(new T.ConeGeometry(1,1,8),1800),facet=batch(new T.OctahedronGeometry(),900,glow),glass=batch(new T.OctahedronGeometry(),400,ice);
const farOval=batch(new T.SphereGeometry(1,6,4),4200),farBody=batch(new T.CylinderGeometry(1,.72,1,6),2400);
const profiles34=['MarineFace','PirateFace','MarineCoat','PirateCoat'].map((id,i)=>batch(acting70.crowd(i),112));
const cuts70=Array.from({length:5},(_,i)=>batch(acting70.crowd(i+4),256))
const batches=[farOval,farBody,...cuts70,...profiles34,oval,taper,point,facet,glass],shade=new T.Color(),tmp=new T.Object3D();
profiles34.forEach((m,i)=>bind157((i%2?'RoadPirate':'RoadMarine')+'/'+(i>>1),m))
// Both factions share these five limb meshes and the same joint coordinates.
cuts70.forEach((m,i)=>bind157('RoadMarine/'+[3,4,5,2,6][i],m))
function stamp(m,matrix,col){m.setMatrixAt(m.count,matrix);m.setColorAt(m.count++,shade.setHex(col))}
function piece(parent,geo,c,x,y,z,w,h,d,rz=0,rx=0){
 let p=part(parent,x,y,z);p.scale.set(w,h,d);p.rotation.set(rx,0,rz);p.batch=geo;p.paint=c;return p}
function rig(index,m){
 let root=new T.Group(),pelvis=part(root,0,1.54,0),chest=part(pelvis,0,.09,0),face=part(chest,0,1.39,.05),limbs=[];
 let style=index%5,skin=flesh[(index+Number(m))%4],shirt=m?0xf4f8ff:fabric[style],pants=m?navy:style===1?0xc5ae94:0x32283d,trim=m?blue:[0xcd1e34,brass,0x17a997,0xe74820,0x7960c1][style],mane=hair[index%4];
 const o=(p,...v)=>piece(p,oval,...v),b=(p,...v)=>piece(p,taper,...v),tip=(p,...v)=>piece(p,point,...v);
 let width=m?.94:.95+.08*(index%4);
 chest.scale.x=width;
piece(chest,profiles34[m?2:3],shirt,0,0,0,1,1,1);

 b(chest,skin,0,1.14,0,.165,.4,.163);
 o(chest,skin,0,.86,.213,.27,.282,.123);
 b(pelvis,pants,0,-.045,0,.388,.38,.287);
 for(let i=0;i<3;i++)b(pelvis,i===1?ink:trim,0,.025+i*.07,0,.405,.093,.306,.045);
 o(pelvis,brass,0,.097,.301,.097,.079,.023);
 if(!m){
 o(chest,skin,0,.56,.232,.181,.403,.094);
 for(let j=0;j<4;j++)o(chest,brass,.29,.32+j*.142,.252,.024,.024,.025)
 }else{
 b(chest,blue,0,.99,-.082,.54,.162,.285);
 tip(chest,navy,.03,.598,.341,.089,.53,.036,3.09);
 o(chest,blue,0,.875,.355,.081,.067,.048)}
 // angular jaw, cheekbones, eyelids, eyebrows, ears and nose
 o(face,mane,0,.111,-.051,.316,.319,.299);
piece(face,profiles34[m?0:1],skin,0,0,0,1,1,1);

 tip(face,skin,0,-.053,.305,.055,.169,.07,-.06,.09);
 o(face,ink,0,-.163,.264,.112,.034+.017*(index%3),.017,.056*sin(index));
 o(face,ivory,0,-.149,.279,.101,.013+.009*(index%2),.009,.056*sin(index));
 for(let k of [-1,1]){
 o(face,skin,k*.286,-.009,0,.056,.098,.065);
 o(face,ivory,k*.117,.011,.273,.088,.045,.024,k*.27);
 o(face,ink,k*.097,.011,.298,.021,.033,.007);
 o(face,ink,k*.124,.068,.286,.111,.016,.016,k*(.23+.14*sin(index)));
 o(face,mane,k*.252,.099,.118,.055,.156,.094,k*.21);
 if(!m){
 o(face,brass,k*.301,-.114,.028,.032,.054,.032);
 if(style!==2)tip(face,mane,k*.105,-.119,.285,.047,.245,.041,-k*2.03);
 for(let h=0;h<3;h++)tip(face,mane,k*(.24+h*.034),.02-h*.069,-.119,.104,.457,.104,k*2.73,.34)}
 o(chest,m?blue:brass,k*.232,.895,.299,.049,.285,.039,-k*.77);
 if(!m)o(chest,trim,k*.223,.563,.287,.053,.466,.052,-k*.18);
 let arm=part(chest,k*.533,.881,0),elbow=part(arm,0,-.553,0),hand=part(elbow,0,-.554,0),thigh=part(pelvis,k*.205,0,0),knee=part(thigh,0,-.718,0);
 o(arm,m?shirt:skin,0,-.084,0,.22,.228,.234);
 piece(arm,cuts70[3],skin,0,-.316,0,.165,.307,.171);
 piece(elbow,cuts70[0],skin,0,-.246,0,.158,.54,.152);
 b(elbow,m?navy:0x422530,0,-.421,0,.143,.183,.14);
 b(elbow,brass,0,-.38,0,.149,.034,.144);
 o(hand,skin,0,0,0,.132,.153,.145);
 o(hand,skin,-k*.094,.007,.062,.068,.105,.079);
 piece(thigh,cuts70[1],pants,0,-.317,0,.209,.688,.213);
 o(thigh,pants,0,-.597,0,.17,.237,.181);
 piece(knee,cuts70[2],0x2a2127,0,-.322,0,.168,.663,.162);
 b(knee,0x583b30,0,-.114,0,.193,.156,.198);
 piece(knee,cuts70[4],0x211923,0,-.655,.101,.156,.14,.273);
 limbs.push({arm,elbow,hand,thigh,knee})}
 if(m){
 o(face,shirt,0,.287,-.015,.36,.227,.349);
 b(face,shirt,0,.211,0,.355,.163,.358);
 o(face,navy,0,.137,.301,.346,.045,.256,0,.1);
 for(let k of [-1,1])o(face,blue,k*.07,.263,.349,.085,.019,.018,k*.36)
 }else{
 o(face,trim,0,.232,-.015,.359,.208,.349);
 b(face,trim,0,.18,0,.359,.123,.347,.077);
 if(style===1||style===4){o(face,ink,0,.319,0,.55,.287,.362);for(let k of [-1,1])o(face,ink,k*.377,.302,0,.323,.122,.344,k*.53)}
 if(style!==3)tip(face,mane,0,-.28,.124,.209,.362,.155,PI,-.23);
 o(face,ivory,0,.295,.354,.082,.079,.019);
 for(let k of [-1,1]){o(face,ink,k*.034,.294,.375,.023,.027,.011);o(face,ivory,0,.228,.373,.104,.014,.013,k*.58)}
 for(let j=0;j<2;j++)tip(face,trim,-.1,.162-j*.09,-.57,.085,.74,.057,.27,-1.85-j*.28)
 }
  const eyes35=face.children.filter(v=>v.scale.x===.088||v.scale.x===.021&&v.scale.y===.033),cloth35=[];
 if(index>=16){
 const piping=(...args)=>{const v=o(...args);v.userData.trim35=true;return v}
 for(const k of [-1,1]){
 piping(face,ivory,k*.094,.022,.306,.009,.01,.006);
 piping(face,0x683c2b,k*.281,-.013,.057,.029,.059,.012);
 piping(chest,m?navy:0x472021,k*.265,.806,.306,.027,.389,.023,-k*.54);
 piping(chest,m?blue:brass,k*.436,.966,.144,.128,.032,.157,-k*.22);
 const l=limbs[k===1?1:0]
 piping(l.arm,m?blue:trim,0,-.199,0,.188,.047,.195);
 piping(l.knee,0x34242a,.05*k,-.578,-.04,.166,.064,.168)
 }
 for(let r=0;r<3;r++)piping(chest,brass,.089,.3+r*.126,.285,.029,.03,.024)
 const band=piping(face,m?navy:trim,.135,.125,-.4,.093,.37,.043,-.23);cloth35.push(band);
 if(!m){cloth35.push(piping(face,trim,.045,.092,-.43,.064,.435,.049,.43))}
 }

let sword=part(limbs[1].hand,0,0,0);
 b(sword,0x422330,0,0,0,.042,.51,.042);
 o(sword,brass,0,.22,0,.222,.052,.113);
 b(sword,0xa3c8e4,0,.917,0,.085,1.43,.032,-.036);
 tip(sword,0xe3fcff,.084,1.767,0,.087,.398,.032,-.26);
 b(sword,ivory,-.046,.949,.018,.019,1.384,.016,-.037);
 let pieces=[];root.traverse(p=>{if(p.batch){p.updateMatrix();p.matrixAutoUpdate=false;pieces.push(p)}});
 return {root,pelvis,chest,face,sword,limbs,pieces,m,eyes35,cloth35}}
const pool=Array.from({length:36},(_,n)=>[rig(n,false),rig(n,true)]);
// Sample paired poses once per phase, then instance the local transforms on the two flanks.
const ranks35=(()=>{
 const cube35=batch(new T.BoxGeometry(1.56,1,1.5),3000),round35=batch(new T.IcosahedronGeometry(1,0),3000)
 const shade35=batch(new T.PlaneGeometry(1,1),400,new T.MeshBasicMaterial({map:halo,transparent:true,color:0x041226,opacity:.76,depthWrite:false,side:T.DoubleSide}))
 batches.push(cube35,round35,shade35)
for(const v of [cube35,round35,shade35,farOval,farBody])v.userData.reflectionSkip35=true;
 const poses=Array.from({length:7},(_,i)=>[rig(i,true),rig(i,false)]),matrix=new T.Matrix4(),loc=new T.Object3D()
 function feet(x,y,z,r){
 if(shade35.count>=400)return
 loc.position.set(x,y+.064,z);loc.rotation.set(-PI/2,0,0);loc.scale.set(r,1.27*r,1);loc.updateMatrix()
 shade35.setMatrixAt(shade35.count++,loc.matrix)
 }
 for(const pair of poses)for(const a of pair){
 a.lod=a.pieces.filter(v=>v.scale.y>.205||v.scale.x>.25||v.parent===a.sword)
 }
 function update(s){
 const length=phoneMode?149:209
 for(let [i,pair] of poses.entries()){
 for(const a of pair){
 duelPose(a,a.m?1:-1,50+i*2.19,PI*.5,0,0,0,1);
 a.root.position.y-=Y(-a.root.position.z);a.root.updateMatrixWorld(true)
 }}
 for(let j=Math.floor((s-22)/7.5);j<=(s+length)/7.5;j++){
 const z=j*7.5+1.45*sin(j*11.45)
 if(z<35||z>4181||z>1001&&z<1133)continue
 for(let k of [-1,1]){
 const n=j*2+(k>0?1:0),pair=poses[(n*5+Math.floor(j/4))%7]
 let offset=9.53+.82*sin(n*4.51),angle=.98+.54*cos(j*3.39+k)
 if(z>1150&&z<1800)offset+=1.4
 const p=road(z,k*offset,0),swing=bellRide(s-308,18)*bellRide(z-324,34)+bellRide(s-2747,12)*bellRide(z-2753,25)
 loc.position.copy(p);loc.rotation.set(0,angle+k*.15*sin(time*2+n),-k*.42*swing,'YXZ')
 loc.scale.setScalar(.87+.13*sin(n*31));loc.updateMatrix()
 for(const a of pair){
 for(const v of a.lod){
 const dest=v.batch===taper||v.batch===point||cuts70.includes(v.batch)?cube35:round35
 if(dest.count>=dest.instanceMatrix.count)continue
 matrix.multiplyMatrices(loc.matrix,v.matrixWorld)
 if(profiles34.includes(v.batch)){
 const head=v.parent===a.face;
 matrix.multiply(head?skullMat:chestMat)
 }
 stamp(dest,matrix,v.paint)
 }
 if(z<s+85)feet(p.x+k*.09,p.y,p.z+(a.m?1.26:-1.26),2.46)
 }
 }}
 }
 const skullMat=new T.Matrix4().makeScale(.307,.324,.31),chestMat=new T.Matrix4().makeScale(.59,.71,.41).setPosition(0,.62,0)
 return {feet,update}
})();

let rows=[];for(let n=0;n<64;n++)rows.push({z:58+n*17.45,x:(n%2?1:-1)*(n%4===0?4:7.4+1.84*sin(n*3.8)),n});
for(let j=0;j<147;j++){let z=1815+j*16.18;rows.push({z,n:j+80,x:(j%2?1:-1)*(6.3+2.35*sin(j*2.15))})}
let lastSlash=-10,prevID=0,last=-99,center=0,mid=0;
function fx(g,c,x,y,z,w,h,d,rz,rx=0){tmp.position.set(x,y,z);tmp.rotation.set(rx,0,rz);tmp.scale.set(w,h,d);tmp.updateMatrix();stamp(g,tmp.matrix,c)}
const down=V(0,-1,0),rise=V(0,1,0);
function reachRig(top,lower,delta,pole,length){
 const {mid,end}=solveBones(V(),delta,pole,length,length,.142,2.93);
 top.quaternion.setFromUnitVectors(down,mid.clone().normalize());
 lower.quaternion.setFromUnitVectors(down,end.sub(mid).normalize()).premultiply(top.quaternion.clone().invert())
}
function center39(z){
 const offset=flight34(z,4)
 if(z<2190||z>2255)return offset
 const track=bay37.point(z).x-X(z)
 return track+(offset-track)*hill((z-2236)/19)
}
function duelPose(actor,k,n,angle,z,cx,id,when){
 let {root,pelvis,chest,face,sword,limbs,m}=actor;
 let speed=1.29+.31*sin(n*7.3),cycle=time*speed+n*.379,beat=cycle%1;
 const close35=n>=4000&&n<4030;
 if(close35){
 // Blades meet just up-track of the rider, with the next pair already drawing back.
 cycle=3.46+(me.s-z+5)/(48+8*sin(n*31))+(n%2);beat=cycle-Math.floor(cycle)
 }
 let lead=(Math.floor(cycle)%2===0?1:-1)===k;
 let prep=bellRide(beat-.238,.111),cut=easeIce((beat-.26)/.19),release=easeIce((beat-.52)/.39);
 let drive=cut*(1-release),rebound=bellRide(beat-.535,.066),brace=easeIce((beat-.18)/.245)*(1-release);
 let force=lead?drive:brace,shift=lead?.62*drive-.19*prep-.095*rebound:-.17*rebound+.14*brace;
 let yawD=angle+(m?PI:0),right=cos(yawD),forward=sin(yawD),bias=sin(time*2.6+n)*.08;
 let cp=road(z,cx,.04),r=1.91-shift;
if(close35)r+=.085+.52*bellRide(z-me.s,2.36);
 const parting=close35&&z>1700?bellRide(z-me.s,4.2):0
 r+=.57*parting
 root.position.copy(cp).addScaledVector(V(forward,0,right),-r);
 root.position.y=Y(-root.position.z)+.04;
 root.rotation.order='YXZ';root.rotation.set(0,yawD,0);
 let size=(m?.97:1.04)+.075*sin(n*27+k);root.scale.setScalar(size);
 pelvis.position.set(.07*sin(cycle*PI),1.432-.162*force-.066*prep+.02*cos(beat*PI*2),0);
 pelvis.rotation.set(.026,.12-.19*force,.035*sin(cycle*PI));
 chest.rotation.set(.12+(lead?.284:-.047)*force-.1*prep-.115*rebound,.14+.45*prep-.52*force,-.09+.16*force+bias);
 face.rotation.set(-chest.rotation.x*.92-.06,-chest.rotation.y*.86,-chest.rotation.z*.7);
 const evade=bellRide(z-me.s,4.6)*(close35?1:0),flinch=bellRide(beat-.48,.065)

 if(close35||Math.abs(z-me.s)<22){
 const blink=bellRide(beat-.523,.043)
 for(let [index,v] of actor.eyes35.entries()){
 v.scale.y=(index%2?.033:.045)*(1-.91*blink);v.updateMatrix()
 }
 for(const [i,v] of actor.cloth35.entries()){
 v.rotation.x=-.32-.26*force+.23*sin(time*8+n+i)
 v.rotation.z=.16*sin(time*5+i+.53*n)+.19*k*evade;v.updateMatrix()
 }
 }
 chest.rotation.z+=k*(.082*rebound+.13*evade)
 chest.rotation.y+=k*(.137*prep-.115*rebound)
 face.rotation.y+=k*(.106*sin(cycle*PI*2+.62)+.49*evade)
 face.rotation.x+=-.106*flinch+.11*prep+.15*evade
 pelvis.position.y-=.085*rebound+.11*evade

 let plant=easeIce((beat-.18)/.24)*(1-easeIce((beat-.6)/.32)),back=easeIce((beat-.47)/.22)*(1-easeIce((beat-.71)/.29));
 for(let h=0;h<2;h++){
 let l=limbs[h],j=h?1:-1;
 let step=h?plant:back,footZ=(h?.46:-.45)+(lead?(h?.63:.22):h?.07:-.28)*step-shift;
 let lift=(lead||!h)?.135*4*step*(1-step):.02;
 let delta=V(j*.31,.14+lift,footZ).sub(pelvis.position).applyQuaternion(pelvis.quaternion.clone().invert()).sub(l.thigh.position);
 reachRig(l.thigh,l.knee,delta,V(.24*j,0,1),.718);
 let grip=h?V(.55+.3*prep-.34*force,.57+(lead?.75*prep+.11*force:.49*force),.51-.44*prep+.55*force):V(-.53-.38*force,.59+.22*prep,.51+.22*prep-.61*force);
 reachRig(l.arm,l.elbow,grip.sub(l.arm.position),V(j,-.93,-.49),.553)
 }
 let hand=limbs[1].hand;hand.updateWorldMatrix(true,false);
 let height=2.64+.38*sin(Math.floor(cycle)*4.17+n);
if(close35)height=2.59+.19*sin(n*4.24);
 let target=cp.clone().add(V(.11*cos(angle),height,.11*-sin(angle)));
 if(close35)target.copy(cp).add(V(0,height,0));
let to=target.clone().sub(hand.getWorldPosition(V())).normalize();
 let idle=V(-.36+.61*prep,.67,.76-(lead?1.57:.37)*prep).normalize().applyQuaternion(root.quaternion);
 let contact=easeIce((beat-.255)/.184)*(1-easeIce((beat-.498)/.27));
 if(parting>.001)idle.lerp(V(.47*k,1,.15),parting).normalize()
 let blade=idle.lerp(to,contact*(1-parting)).normalize().applyQuaternion(hand.getWorldQuaternion(new T.Quaternion()).invert());
 sword.quaternion.setFromUnitVectors(rise,blade);
 if(!close35&&!m&&when<0&&beat>=.433&&beat<.543){
 let f=clamp((beat-.433)*9.1);
 for(let j=0;j<9;j++)fx(facet,j%2?0xffb128:0xfffce0,target.x+sin(j*7)*f*.74,target.y+cos(j*7)*f*.67-.24*f*f,target.z+sin(j)*.4*f,.031,.31*(1-f*.8),.032,-j*7);
 if(z-me.s<29&&z>me.s+2&&time-lastSlash>.89){clashSound(clamp(cx/8,-1,1),1);lastSlash=time}
 }
}
// One scene unit is about half a metre. All impulses and contacts use world coordinates.
const C=FrostCannon,cv=p=>new C.Vec3(p.x,p.y,p.z),world=new C.World({gravity:new C.Vec3(0,-19.62,0),allowSleep:true});
world.broadphase=new C.SAPBroadphase(world);world.broadphase.axisIndex=2;
world.solver.iterations=10;
Object.assign(world.defaultContactMaterial,{friction:.34,restitution:.18,contactEquationStiffness:3e6,contactEquationRelaxation:3});
const physRot=new T.Quaternion(),slabs=new Map(),live=new Map(),unit=V(1,1,1),workMat=new T.Matrix4(),spray=[];
let priorTime=-1,acc=0,rumble=0,panKick=0,heard=-1,fullCount=0;
function roadPhysics(s){
 let lo=Math.floor((s-16)/4),hi=lo+36;
 for(let [j,b] of slabs)if(j<lo||j>hi){world.removeBody(b);slabs.delete(j)}
 for(let j=lo;j<=hi;j++)if(!slabs.has(j)){
 let z=j*4+2;if(z>1014&&z<1050)continue;let dy=Y(z+2)-Y(z-2),ang=Math.atan2(dy,4);
 let ground=new C.Body({mass:0,shape:new C.Box(new C.Vec3(13,.66,Math.hypot(4,dy)/2+.032)),collisionFilterGroup:1,collisionFilterMask:2});
 ground.quaternion.setFromEuler(ang,0,0);
 ground.position.set(X(z),(Y(z+2)+Y(z-2))*.5-.66*cos(ang),-z-.66*sin(ang));
 slabs.set(j,ground);world.addBody(ground)}
}
function discard(a){
 let rag=live.get(a);if(!rag)return;
 for(let joint of rag.joints)world.removeConstraint(joint);
 for(let b of rag.bones)world.removeBody(b);
 if(rag.full)fullCount--;live.delete(a)
}
function advance(s,reset){
 if(reset||time<priorTime){for(let pair of pool)for(let a of pair)a.wasHit=false;for(let a of live.keys())discard(a);acc=rumble=panKick=0;heard=-1;spray.length=0}
 let elapsed=priorTime<0?0:clamp(time-priorTime,0,.12);priorTime=time;
 rumble=Math.max(0,rumble-elapsed);if(!live.size)return;
 roadPhysics(s);acc+=elapsed;
 while(acc>=1/90){world.step(1/90);acc-=1/90}
 for(let [actor,rag] of live){
 let body=rag.bones[0],loc=body.position,dist=loc.distanceTo(cv(road(s,me.x,2.1)));
 if(!rag.passed&&dist<3.8&&loc.z<=-s+.6){
 rag.passed=true;let side=clamp((loc.x-X(s)-me.x)/2,-1,1);
 rumble=Math.max(rumble,.16);panKick=side;
 if(time-heard>.19){clashSound(side,2);heard=time}}
 if(loc.z> -s+11||loc.y<Y(s)-17||time-rag.start>5)discard(actor)}
}
function launch(actor,n,id,contact,dir,power){
 let {root,pelvis,chest,face,limbs}=actor;
 let full=fullCount<(phoneMode?9:16)&&Math.abs(contact.x-X(-contact.z))<9.5;
 if(full)fullCount++;
 let rag={full,bones:[],joints:[],bindings:[],start:time,passed:false,n,id},nodes=new Map();
 live.set(actor,rag);root.updateMatrixWorld(true);
 let size=root.scale.x,weight=0;
 function link(node,mass,y,r,h,d,parent,angle,twist){
 let p=node.localToWorld(V(0,y,0)),rot=node.getWorldQuaternion(new T.Quaternion()).normalize();
 let body=new C.Body({mass,position:cv(p),shape:node===face?new C.Sphere(r*size):new C.Box(new C.Vec3(r*size,h*size,d*size)),collisionFilterGroup:2,collisionFilterMask:1,angularDamping:.44,linearDamping:.052,sleepSpeedLimit:.26,sleepTimeLimit:.42});
 body.quaternion.copy(rot);world.addBody(body);weight+=mass;rag.bones.push(body);
 let bind={body,inv:new T.Matrix4().compose(p,rot,unit).invert(),mat:new T.Matrix4()};nodes.set(node,bind);rag.bindings.push(bind);
 if(parent){
 let anchor=cv(node.getWorldPosition(V())),axis=body.vectorToWorldFrame(new C.Vec3(0,1,0));
 let joint=new C.ConeTwistConstraint(parent,body,{pivotA:parent.pointToLocalFrame(anchor),pivotB:body.pointToLocalFrame(anchor),axisA:parent.vectorToLocalFrame(axis),axisB:new C.Vec3(0,1,0),angle,twistAngle:twist,collideConnected:true});
 world.addConstraint(joint);rag.joints.push(joint)}
 body.addEventListener('collide',e=>{
 let speed=Math.abs(e.contact.getImpactVelocityAlongNormal());
 if(speed<4.6||time-rag.start<.09||time-(rag.bounce??-1)<.14)return;
 rag.bounce=time;let p=body.position,z=-p.z;
 if(spray.length<22)spray.push({time,x:p.x,y:Y(z)+.09,z:p.z,v:body.velocity.clone(),speed});
 if(Math.abs(z-me.s)<15&&time-heard>.23){heard=time;clashSound(clamp((p.x-X(z)-me.x)/7,-1,1),2)}
 });
 return body}
 let hips=link(pelvis,full?15:76,full?0:.18,.36,full?.22:1.26,.29);
 if(full){
 let torso=link(chest,27,.59,.43,.56,.285,hips,.53,.42);
 link(face,6,0,.323,0,0,torso,.49,.39);
 for(let limb of limbs){
 let upper=link(limb.arm,3.1,-.276,.164,.279,.164,torso,1.44,.85);
 link(limb.elbow,2.1,-.302,.132,.32,.133,upper,1.03,.29);
 let thigh=link(limb.thigh,7.6,-.355,.181,.352,.18,hips,1.09,.55);
 link(limb.knee,4.4,-.381,.157,.394,.162,thigh,.84,.24)}
 }else{
 hips.addShape(new C.Sphere(.34*size),new C.Vec3(0,1.37*size,0));
 hips.addShape(new C.Sphere(.29*size),new C.Vec3(0,-1.31*size,0))}
 for(let piece of actor.pieces){
 let node=piece;while(node&&!nodes.has(node))node=node.parent;
 let binding=nodes.get(node)||nodes.get(pelvis);
 piece.bound=binding;piece.offset=new T.Matrix4().multiplyMatrices(binding.inv,piece.matrixWorld)}
 if(id===1){
 let {aim,ray}=actor.aim,score=Infinity;
 for(let b of rag.bones){
 let p=V().copy(b.position),along=p.clone().sub(aim).dot(ray),nearest=aim.clone().addScaledVector(ray,along);
 let error=nearest.distanceTo(p)+.13*Math.abs(along);
 if(error<score){score=error;contact.copy(nearest)}
 }}
 let hit=cv(contact),best=rag.bones.reduce((a,b)=>a.position.distanceSquared(hit)<b.position.distanceSquared(hit)?a:b);
 let offset=hit.vsub(best.position);if(offset.length()>.36)offset.scale(.36/offset.length(),offset);
 let kick=cv(dir),pointShare=full?.165:.68;
 for(let b of rag.bones)b.applyImpulse(kick.scale(power*b.mass*(1-pointShare)));
 best.applyImpulse(kick.scale(power*weight*pointShare),offset);
}
function drawBody(actor,rag){
 for(let b of rag.bindings)b.mat.compose(b.body.position,physRot.copy(b.body.quaternion),unit);
 for(let v of actor.pieces)stamp(v.batch,workMat.multiplyMatrices(v.bound.mat,v.offset),v.paint)
}
function aimSpear(actor,n,age){
 let base=actor.root.position;
 if(!actor.aim||actor.aim.n!==n||age<actor.aim.age-.05){
 let aim=base.clone().add(V(.26*sin(base.z),1.72+.75*cos(base.x+base.z),0));
 let ray=aim.clone().sub(firstHand.getWorldPosition(V())).normalize();
 if(ray.y>-.24)ray.set(ray.x,-.5,ray.z).normalize();
 actor.aim={n,age,aim,ray}}
 let {aim,ray}=actor.aim;actor.aim.age=age;
 let w=(age<0?age*103:Math.min(1.65,age*30))-4.75;
 tmp.position.copy(aim).addScaledVector(ray,w);
 tmp.quaternion.setFromUnitVectors(rise,ray);
 tmp.scale.set(.27,4.75,.33);tmp.updateMatrix();stamp(facet,tmp.matrix,0x9ceeff)
}
function strikeForce(actor,id,n,x,z,k){
 let base=actor.root.position,side=base.x-X(-base.z);
 let origin=id===1?firstHand.getWorldPosition(V()):id===2?road(center+76,mid-5,10):road(center+9,mid,0);
 let axis=base.clone().sub(origin),dist=axis.length(),angle=yaw(-base.z);
 let height=id===1?1.14+1.06*(.5+.5*sin(base.x*1.67+base.z*.81)):id===2?clamp(1.1+Math.abs(side-mid)*.13,1.1,2.55):.65;
 let contact=base.clone().add(V(.27*sin(base.z*3),height,.16*cos(base.x)));
 let right=V(cos(angle),0,-sin(angle)),forward=V(sin(angle),0,cos(angle));
 let dir=contact.clone().sub(origin).normalize(),power;
 if(id===1){
 // The downward lance breaks against the deck, adding an upward impulse from below.
 contact.copy(actor.aim.aim);dir.copy(actor.aim.ray);dir.y=Math.max(.21,.38+.18*cos(base.x+base.z));
 dir.addScaledVector(forward,.49);power=10+4.2*sin(base.z*1.4+base.x)
 }else if(id===2){
 let span=side-mid,falloff=Math.exp(-span*span/134);
 let gust=V(0,0,1).applyQuaternion(bird.quaternion);dir.copy(forward).lerp(gust,.47).addScaledVector(right,.067*span-.24);
 dir.y=.105+.29*falloff*falloff;power=8+10*falloff
 }else{
 dir.copy(axis);dir.y=0;dir.normalize().addScaledVector(forward,.29);dir.y=.48;power=7+6*Math.exp(-dist/14)
 }
 launch(actor,n,id,contact,dir.normalize(),power)
}
// Shock fronts use race time once released. Neither the camera nor bike steering sets a victim's trajectory.
const fronts=[[2.81,1256.3,-4,19],[3.24,1269.2,6,21],[7.28,1390.4,0,27],[17.76,1698,0,51]].map(([at,z,x,r],i)=>{
 let rings=[0,1].map(side=>{
 let o=mesh(scene,new T.RingGeometry(.957,1,96),new T.MeshBasicMaterial({color:side?0xffb153:0xadfaff,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));
 o.visible=false;o.rotation.x=-PI/2;return o});
 return {at,z,x,r,rings,stamp:-1,speed:i===3?96:79,origin:road(z,x,.23)}
});
const warRows=[];
for(let j=0;j<61;j++){
 let z=1167+10.14*j+1.8*sin(j*3.4);
 if(z<1640)warRows.push([z,(j%2?1:-1)*(j%5===0?3.45:7.42+1.8*cos(j))])
}
warRows.push([1248,-1.2],[1255,3.3],[1276,-3.3],[1383,2.2],[1393,-3.6],[1642,-7],[1651,4],[1662,-4],[1671,8],[1681,-8],[1688,5.8],[1693,-3.3],[1698,8],[1701,-1.35],[1706,-7],[1710,-2],[1713,6],[1719,1],[1726,-6],[1733,5],[1740,-3],[1747,7]);
warRows.push([1758,-5],[1764,3.1],[1769,-2.6],[1773,4.2],[1778,-4],[1783,2.3],[1789,6.7]);
warRows.sort((a,b)=>a[0]-b[0]);
function propagate(s){
 for(let f of fronts){
 let since=(s-1150)/30-f.at;
 if(since<0||time<f.stamp)f.stamp=-1;
 else if(f.stamp<0)f.stamp=time-Math.min(.10,since*30/Math.max(12,me.v));
 f.age=f.stamp<0?-1:time-f.stamp;
 for(let [j,m] of f.rings.entries()){
 let radius=(f.age-.034*j)*f.speed;
 m.visible=f.age>=0&&radius>0&&radius<f.r*1.14;
 if(!m.visible)continue;
 m.position.copy(f.origin);m.position.y+=j*.14+.03*radius;
 m.rotation.x=-PI/2+Math.atan(Y(f.z+1)-Y(f.z));
 m.scale.setScalar(radius);m.material.opacity=.85*(1-easeIce(radius/f.r))
 }
 }
 for(let [i,[z,x]] of warRows.entries()){
 if(z<s-14||z>s+127)continue;
 fight(pool[i%24],x,z,1100+i,4,-1)
 }
}
function pressure(actor,f,n){
 let foot=actor.root.position,flat=foot.clone().sub(f.origin);flat.y=0;
 let dist=flat.length(),falloff=1-.63*clamp(dist/f.r);
 let contact=foot.clone().add(V(.23*cos(foot.z),1.85+.53*sin(foot.x*3+foot.z),.21*sin(foot.x)));
 // The wake from the descending dragon carries the radial blast down the straight.
 let forward=V(sin(yaw(f.z)),0,cos(yaw(f.z)));
 let dir=flat.normalize().multiplyScalar(.56).addScaledVector(forward,f.r>30?1.12:.78);
 dir.y=.23+.3*(.5+.5*sin(foot.x+foot.z*4));
 let power=(f.r>30?21:14)*falloff;
 launch(actor,n,4,contact,dir.normalize(),power)
}

// Replace the old placeholders on nearby ships with the same articulated rigs used ashore.
const boarders39=(()=>{
 const teams=Array.from({length:4},(_,i)=>[rig(i+7,false),rig(i+7,true)])
 const m=new T.Matrix4(),offset=new T.Matrix4(),t=new T.Matrix4(),local=new T.Matrix4(),pose=new T.Matrix4()
 return s=>{
 if(!flying34)return
 for(const {boat,k,z} of fleet){
 const distance=z-s
 if(z===3130||!boat.visible||distance>122||distance< -31)continue
 boat.updateMatrix()
 for(let end of [-1,1]){
 const n=(end>0?2:0)+(k===1?1:0),pair=teams[n]
 const origin=road(z,0,.04)
 offset.makeTranslation(-origin.x,-origin.y,-origin.z)
 local.makeTranslation(-k*4.4,9.42,end*11)
 pose.makeScale(1.38,1.38,1.38)
 m.copy(boat.matrix).multiply(local).multiply(pose).multiply(offset)
 for(let a of pair){
 duelPose(a,a.m?1:-1,588+n,.08*end,z,0,0,.1)
 a.root.updateMatrixWorld(true)
 for(const p of a.pieces){
 if(distance>32&&(p.userData.trim35||Math.max(p.scale.x,p.scale.y,p.scale.z)<.18))continue
 const batch=p.batch===oval?farOval:p.batch===taper?farBody:p.batch
 if(batch.count>=batch.instanceMatrix.count)continue
 stamp(batch,t.multiplyMatrices(m,p.matrixWorld),p.paint)
 }
 }
 }
 }
 }
})()

function fight(pair,x,z,n,id,t){
 let angle=n>=4000?PI*.5+.17*sin(n*3.93):1.44+.72*sin(n*8.43),cx=x+.13*sin(time*2.5+n);
 let lag=id===2?-.004*(z-center):.006*(z-center),when=t-lag-.015*Math.abs(x)-.06*sin(n);
 for(let actor of pair){
 let {root,pelvis,chest,face,sword,limbs,pieces,m}=actor,k=m?1:-1;

 let age=when-(m?.091:0),hit=age>=0,iceLock=id===3&&(!m||n%3===0);
 let wave;
 if(id===4){
 if(actor.lastN!==n||actor.lastID!==4||!actor.wasHit){
 duelPose(actor,k,n,angle,z,cx,id,-1);
 for(let f of fronts){
 if(f.age<0||f.age>1.1)continue;
 let radius=root.position.distanceTo(f.origin);
 if(radius<=f.r&&radius<=f.age*f.speed){wave=f;actor.thrown=time;break}
 }
 if(!wave&&meltState.w>.05&&z>1750){
 let contact=channelFlow.contact(actor,root.position);if(contact){wave={lava:true,...contact};actor.thrown=time
 }}
 hit=!!wave
 }else hit=true;
 age=hit?time-actor.thrown:-1
 }
 let rag=live.get(actor);
 if(rag&&(rag.n!==n||rag.id!==id||!hit)){discard(actor);rag=null}
 let fresh=actor.lastN!==n||actor.lastID!==id||!actor.wasHit;
 if(id===4&&wave){actor.launch=root.position.clone();if(wave.lava){
 let d=wave.dx,side=Math.sign(d||k),impact=root.position.clone().add(V(-.18*side,.61+.32*sin(n+k),-.21));
 let dir=V(side*(.19+.045*Math.abs(d))-.12,.41+.19*cos(n*5+k),1).normalize();
 launch(actor,n,4,impact,dir,clamp(6+.71*wave.speed-.35*Math.abs(d)+1.3*sin(n*3+k),8,23));
 if(time-heard>.19){clashSound(clamp(d/8,-1,1),2);heard=time}
 }else pressure(actor,wave,n)}
 else if(id!==4&&(!hit||fresh)){
 duelPose(actor,k,n,angle,z,cx,id,age);
 if(id===1&&age>-.39)aimSpear(actor,n,age);
 if(hit){actor.launch=root.position.clone();if(!iceLock)strikeForce(actor,id,n,x,z,k)}
 }
 actor.lastID=id;actor.lastN=n;actor.wasHit=hit;
 if(hit&&!iceLock){if(live.has(actor))drawBody(actor,live.get(actor))}
 else{root.updateMatrixWorld(true);let far=z-me.s>(phoneMode?17:29);
 for(let v of pieces){
 if(far&&Math.max(v.scale.x,v.scale.y,v.scale.z)<.205||v.userData.trim35&&z-me.s>17)continue;
 stamp(far&&v.batch===oval?farOval:far&&(v.batch===taper||cuts70.includes(v.batch))?farBody:v.batch,v.matrixWorld,v.paint)
 }}
 let loc=root.position;
 if(!hit&&z-me.s<64)ranks35.feet(loc.x,loc.y,loc.z,2.68);
 if(m&&n>=4000&&!hit&&z-me.s<9&&z-me.s>1.3&&!pair[0].wasHit){
 const a=pair[0].sword,b=pair[1].sword;
 const h1=a.localToWorld(V(0,.24,0)),h2=b.localToWorld(V(0,.24,0));
 const d1=a.localToWorld(V(0,1.94,0)).sub(h1),d2=b.localToWorld(V(0,1.94,0)).sub(h2);
 const w=h2.clone().sub(h1),aa=d1.lengthSq(),bb=d1.dot(d2),cc=d2.lengthSq();
 let u=clamp((cc*w.dot(d1)-bb*w.dot(d2))/Math.max(.0001,aa*cc-bb*bb));
 let v=clamp((u*bb-w.dot(d2))/cc);u=clamp((w.dot(d1)+v*bb)/aa);
 h1.addScaledVector(d1,u);h2.addScaledVector(d2,v)
 if(h1.distanceToSquared(h2)<.042){
 const spot=h1.lerp(h2,.5),t=clamp((7.5-z+me.s)/6.2);
 for(let i=0;i<15;i++){
 const r=(.14+.85*t)*(.45+.61*sin(i*13)**2),q=i*2.4;
 fx(facet,i%3?0xffb130:0xfff6c3,spot.x+r*cos(q),spot.y+r*sin(q)-.22*t*t,spot.z+.27*cos(i*13),.019,.07+.19*t,.026,q-1.57)
 }
 fx(facet,0xfff4af,spot.x,spot.y,spot.z,.112,.14,.11,0)
 if(mode==='race'&&time-lastSlash>.17){clashSound(clamp(cx/5,-1,1),1);lastSlash=time}
 }
 }

 if(hit&&iceLock)for(let j=0;j<6;j++){let h=easeIce((age-j*.019)/.25);fx(glass,0x72dcff,loc.x+.46*sin(j*5),loc.y+1.51*h,loc.z+.48*cos(j*5),.66,2.38*h,.67,.27*sin(j*5))}
 if(hit&&age<.64)for(let j=0;j<8;j++){let r=age*(6+j*.7);fx(facet,j%2?0x84deff:id===4?0xff9944:0xeaffff,loc.x+r*cos(j*4),loc.y+1.43+r*sin(j*4)+age*4,loc.z+sin(j)*r,.082,.51*(1-age/.64),.11,age*13+j)}
 }}
return function(s){
 for(let m of batches)m.count=0;
 if(s>0&&s<4200)ranks35.update(s);
let id=begins[3]>=0?3:begins[2]>=0?2:begins[1]>=0?1:0,t=id?spellAge(id)-[0,2.08,3.86,2.81][id]:-99;
 if(time<lastSlash)lastSlash=-10;
 advance(s,id!==prevID||t<last-.6);
 if(id!==prevID||t<last-.6){last=-99;prevID=id}
 let active=id&&s<1110&&t>=-2.04&&t<7.3;
 if(active&&last<-.43){center=s+24-t*me.v;mid=me.x*.45}
 if(active&&last<-.72&&t>=-.72)clashSound(-1,1);
 if(active&&last<.06&&t>=.06)clashSound(1,id===2?0:2);
 if(active&&last<.32&&t>=.32)clashSound(-1,2);
 last=t;
 if(flying34&&s>1580&&s<2860){
 for(const z0 of [1725,2197,2229,2452,2558,2636,2802]){
 if(s<z0-64||s>z0+39)continue
 for(let i=0;i<3;i++){
 const z=z0+10.8*i
 if(z<s-8||z>s+64)continue
 fight(pool[24+(Math.floor(z0/10)+i)%12],center39(z),z,4000+i,0,-99)
 }
 }
}
if(flying34&&s>24&&s<336){
 for(let i=0;i<16;i++){
 const z=125+i*12.15;
 if(z<s-9||z>s+94)continue;
 const struck=i>=13&&id===1;
 fight(pool[24+i%12],flight34(z,4),z,4000+i,struck?1:0,struck?t-.115*(i-13):-99)
 }
}
if(active)for(let n=0;n<16;n++){
 let z=center+Math.floor(n/2)*7.65+sin(n*12.8)*3,x=(n%2?1:-1)*[4.3,8.75,2.41,7.15,4.74,9,2.71,6][n>>1];
 if(z>s-12&&z<s+175&&(z<1011||z>1054))fight(pool[n],flying34&&id===1&&z<318?Math.sign(x)*(5.65+.46*Math.abs(x)):clamp(x+mid,-10,10),z,n+id*27,id,t)}
 
 for(let row of rows){if(row.z>1011&&row.z<1054)continue;let d=row.z-s;if(d< -7||d>121)continue;
 let caught=active&&Math.abs(row.z-center-12)<58;
 fight(pool[16+row.n%8],flying34&&row.z<316?Math.sign(row.x)*10.55:row.x,row.z,row.n+201,caught?id:0,caught?t:-99)}
if(s>1785&&s<4198){
 for(let n=0;n<15;n++){
 let j=Math.floor((s+10)/9)+n,z=j*9;
 if(z<1800||z>4195)continue;
 let side=j%2?1:-1;
 fight(pool[j%16],side*(12+1.35*cos(j*7)),z,500+j,0,-99)
 }}

 boarders39(s)
 propagate(s);
 if(meltState.w>0&&s<1794){
 for(let j=0;j<54;j++){
 let f=(meltState.z*1.32+j*.618)%1,d=8.9*sin(j*71),z=meltState.y+.069*d*d-6*f;
 let h=(.065+.13*cos(j*42)**2)*sin(PI*f)*meltState.w;
 fx(glass,0xaff4ff,meltState.x+d*(1+.49*f),Y(z)+.41+f*(13+4*sin(j)-17*f),-z,h,2.6*h,h*.7,j+f*9,f*12)
 }}
 for(let j=spray.length-1;j>=0;j--){let f=spray[j],a=time-f.time;if(a>.44){spray.splice(j,1);continue}
 for(let h=0;h<7;h++)fx(facet,h%2?0xc9ffff:0x83e0fc,f.x+a*(f.v.x*.22+4*sin(h*7)),f.y+a*(3+h*.71)-10*a*a,f.z+a*(f.v.z*.22+3*cos(h*7)),.056,.22*(1-a/.44),.052,h+a*14)}
 if(rumble>0&&aboard){cam.rotateZ(.067*panKick*rumble/.16);cam.position.y-=rumble}
 for(let m of batches){m.visible=m.count>0;if(!m.visible)continue;
 for(let a of [m.instanceMatrix,m.instanceColor])if(a){if(a.clearUpdateRanges){a.clearUpdateRanges();a.addUpdateRange(0,m.count*a.itemSize)}a.needsUpdate=true}}
}
})();

// Breakwater: the broadside rolls around its longitudinal axis.
// Surveyed world coordinates. Forward distance remains the story clock.
// Assemble a detailed broadside once. The fleet shares the rigid geometry and two sail materials.
const boats39=(()=>{
 const berths=Array.from({length:9},()=>new T.Vector4())
 oceanMat.uniforms.berths={value:berths}
 const clock={value:0}
 const cloth=canvasSails.map(source=>{
 const m=source.clone()
 m.onBeforeCompile=shader=>{
 shader.uniforms.breeze39=clock
 shader.vertexShader='uniform float breeze39;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 float loose=1.-uv.y;
 float phase=breeze39*2.4+modelMatrix[3].x*.32+modelMatrix[3].y*.19;
 transformed.z+=(.15+.72*loose)*sin(3.14*uv.x)*sin(phase+uv.x*4.1+uv.y*2.3)+.12*loose*cos(uv.x*25.-phase*2.);
 transformed.y+=loose*loose*.36*sin(phase*1.7+uv.x*6.28);
 `)
 // Readable insignia from either side of the fabric.
 shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
 vec2 atlasUV=vMapUv;
 if(!gl_FrontFacing)atlasUV.x=1.-atlasUV.x;
 diffuseColor*=texture2D(map,atlasUV);
 `)
 }
 return m
 })
 const pennants=[0x1c5179,0xb92519].map(tint=>{
 let m=new T.MeshBasicMaterial({color:tint,side:T.DoubleSide})
 m.onBeforeCompile=shader=>{
 shader.uniforms.breeze39=clock
 shader.vertexShader='uniform float breeze39;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
 vec3 transformed=vec3(position.xy,0.);
 float q=position.x*.83+breeze39*7.+modelMatrix[3].z;
 transformed.z=(5.5-position.x)*(.16*sin(q)+.047*cos(1.8*q+position.y));`)
 }
 return m
 })
 let template=null
 function bake(base){
 // Merge the fixed gun barrels, bronze rims and standing rigging once, preserving vertex normals.
 const fixed=base.children.filter(o=>o.isMesh&&!o.isInstancedMesh&&!o.geometry.attributes.color)
 const positions=[],normals=[],rgb=[]
 const p=V(),normal=V(),nm=new T.Matrix3()
 function piece(geo,matrix,color){
 const {position:a,normal:b}=geo.attributes
 const index=geo.index;nm.getNormalMatrix(matrix)
 for(let f=0;f<(index?index.count:a.count);f++){
 const j=index?index.getX(f):f
 p.fromBufferAttribute(a,j).applyMatrix4(matrix);normal.fromBufferAttribute(b,j).applyMatrix3(nm).normalize()
 positions.push(p.x,p.y,p.z);normals.push(normal.x,normal.y,normal.z);rgb.push(color.r,color.g,color.b)
 }
 }
 for(const o of fixed){o.updateMatrix();piece(o.geometry,o.matrix,o.material.color);base.remove(o)}
 const block=new T.Object3D(),color=new T.Color()
 function trim(g,c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0){
 block.position.set(x,y,z);block.rotation.set(rx,ry,rz);block.scale.set(sx,sy,sz);block.updateMatrix();piece(g,block.matrix,color.setHex(c))
 }
 const recess=new T.CircleGeometry(.61,16),band=new T.TorusGeometry(.777,.062,5,16)
 for(const side of [-1,1]){
 for(let i=-7;i<=7;i++){
 const x=i*4.2
 trim(recess,0x020409,x,1.43,13.23*side,1,1,1,0,side<0?PI:0)
 trim(band,0x4f5962,x,1.43,12.37*side,1,1,1)
 trim(cube,0x35251d,x,2.82,10.94*side,3,.15,1.25,.18*side)
 for(let k of [-1,1])trim(cube,0x8e6738,x+1.32*k,1.38,10.57*side,.12,2.28,.2)
 }
 for(let x of [-23,0,23]){
 for(let i=-2;i<=2;i++){
 const a=V(x+i*1.7,6,side*9.7),b=V(x,31+(x===0?9:0),0)
 const q=b.clone().sub(a)
 block.position.lerpVectors(a,b,.5);block.quaternion.setFromUnitVectors(V(0,1,0),q.clone().normalize());block.scale.set(.078,q.length(),.078);block.updateMatrix()
 piece(cube,block.matrix,color.setHex(0x362a1f))
 }
 }
 }
 const g=new T.BufferGeometry()
 for(const [key,data] of [['position',positions],['normal',normals],['color',rgb]])g.setAttribute(key,new T.Float32BufferAttribute(data,3))
 mesh(base,g,new T.MeshStandardMaterial({vertexColors:true,roughness:.61,metalness:.25}))
 return base
 }
 function make(base,id,x,z,heading,size){
 if(!template)template=bake(base.clone())
 const ship=template.clone()
 const side=id%2
 for(const mast of ship.children){
 if(!mast.isGroup||mast.children.length!==8)continue
 mast.rotation.y=-1.06+sin(id*3.1)*.15
 for(const part of mast.children)if(part.geometry?.type==='PlaneGeometry'){
 part.material=part.material.map?cloth[side]:pennants[side]
 }
 }
 if(id<berths.length)berths[id].set(x,-z,sin(heading)/size,-cos(heading)/size)
 return ship
 }
 return {make,clock}
})()

// Keep the same scene camera, story clock, salvo and rider inputs across the waterline.
// World-space exterior, isolated helmet bus, stereo early reflections and a shared output stage.
