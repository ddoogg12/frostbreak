const lightRide=(()=>{
 const gazers87=[],world=group(scene),rider=group(world),guardian=group(world),lens=new T.PerspectiveCamera();
 const metal=new T.MeshStandardMaterial({color:0xeaa735,metalness:.69,roughness:.28,emissive:0x421700});
 const obsidian=new T.MeshStandardMaterial({color:0x221332,metalness:.5,roughness:.25});
 const shell=new T.MeshStandardMaterial({color:0x256488,metalness:.57,roughness:.32,emissive:0x082856});
 const lit=new T.MeshBasicMaterial({color:0xffff88}),blue=new T.MeshBasicMaterial({color:0x84ffff});
 const ell=(p,m,x,y,z,w,h,d)=>{let o=mesh(p,ball,m,x,y,z);o.scale.set(w,h,d);return o};
 function bar(p,m,a,b,w,t=w){
 const A=V(...a),B=V(...b),axis=B.clone().sub(A);
 const o=mesh(p,new T.CylinderGeometry(t,w,axis.length(),10),m);
 o.position.lerpVectors(A,B,.5);o.quaternion.setFromUnitVectors(V(0,1,0),axis.normalize());return o}
 const flare=(p,x,y,z,c,w,h)=>{gleam(p,x,y,z,c,w,h);return p.children.at(-1)};
// Both rigs use the same joint space. Local +Z faces the viewer.
 function duelFigure(p,isK){
 const fabric=(color,roughness=.7)=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide});
 const skin=fabric(isK?0xd89b69:0xf1b886),shirt=fabric(isK?0xffce36:0xad388f),dark=fabric(0x15121a),hair=isK?dark:fabric(0xffc43d),white=fabric(0xf4f3f5),collar=fabric(isK?0x492052:0x191b61),stripe=fabric(0x795727),beard=fabric(0x6d402e);
 const cloth=(host,m,rows)=>{
 let g=new T.LatheGeometry(rows.map(([y,r])=>new T.Vector2(r,y)),26),o=mesh(host,g,m);o.scale.z=.74;return o};
 inkSurface(skin,true);hair.emissive.setHex(isK?0x000000:0x94520a);
 const root=p,pelvis=part(root,0,2.2,0),spine=group(pelvis),body=part(spine,0,.23,0),head=part(body,0,1.68,.05);
 pelvis.name='Hips';spine.name='Spine';body.name='Chest';head.name='Head';
 // Keep all targets in local joint space when narrowing the suit.
 function panel(host,mat,verts){
 let g=new T.BufferGeometry(),indices=[];
 for(let i=2;i<verts.length;i++)indices.push(0,i-1,i);
 g.setAttribute('position',new T.Float32BufferAttribute(verts.flat(),3));g.setIndex(indices);g.computeVertexNormals();
 return mesh(host,g,mat)}
 function seam(host,mat,r,...nodes){
 return mesh(host,new T.TubeGeometry(new T.CatmullRomCurve3(nodes.map(a=>V(...a))),12,r,5),mat)}
 const smile=[],brows=[];let torso94;
 if(isK){
 body.scale.set(.764,1,.797);head.scale.set(.953,.881,1.036);head.position.y+=.028;
 shirt.emissive.setHex(0x160e00);
 shirt.onBeforeCompile=sh=>{
 sh.vertexShader="varying vec3 cutUV;\n"+sh.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ncutUV=position;");
 sh.fragmentShader="varying vec3 cutUV;\n"+sh.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>\nfloat stripeCoord=cutUV.x*8.9;float pin=abs(fract(stripeCoord)-.5);float fw=clamp(fwidth(stripeCoord),.01,.32);diffuseColor.rgb*=mix(vec3(.51,.39,.25),vec3(1.),smoothstep(.02-fw,.068+fw,pin));")
 }
 cloth(body,shirt,[[-.51,.518],[-.481,.52],[-.236,.477],[.025,.455],[.186,.462],[.6,.592],[.915,.73],[1.061,.681],[1.15,.424],[1.18,.269]])
 }else{
 body.scale.set(.919,1,.91);head.scale.set(.911,.858,.915);
{
 const [coord,idx,pigment,flex]=ASSET("pigment-0")
 const decode=(a,C)=>new C(decode127(a).buffer)
 const pos=a=>new T.BufferAttribute(Float32Array.from(decode(a,Int16Array),x=>x/18000),3)
 const g=new T.BufferGeometry()
 g.setAttribute('position',pos(coord));g.setAttribute('color',new T.BufferAttribute(decode(pigment,Uint8Array),3,true))
 g.setIndex(new T.BufferAttribute(decode(idx,Uint16Array),1))
 g.morphAttributes.position=[pos(flex)]
 g.computeVertexNormals()
 const mat=portrait91.coat(0xffffff,.59)
 torso94=mesh(body,g,mat);torso94.name='Phoenix breathing'
 inkSurface(mat,true);surface90(torso94,1)
 const old=mat.onBeforeCompile,token=mat.customProgramCacheKey()
 mat.customProgramCacheKey=()=>token+'chest94'
 mat.onBeforeCompile=function(sh,r){
  old.call(this,sh,r)
  sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 pt94=vec2(abs(rest90.x),rest90.y);
   float v94=max(pt94.x-.046,abs(pt94.y-.549)-.422);
   float e94=abs(length((pt94-vec2(0.,.83))*vec2(.52,1.))-.219)-.019;
   float f94=abs(length((pt94-vec2(0.,.52))*vec2(.55,1.))-.218)-.019;
   float mark94=min(v94,min(max(e94,pt94.y-.811),max(f94,pt94.y-.426)));
   float wid94=.65*max(fwidth(mark94),.001);
   float tat94=(1.-smoothstep(-wid94,wid94,mark94))*smoothstep(.12,.27,rest90.z);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008,.023,.111),tat94*.986);`
  ).replace('#include <opaque_fragment>',`
   float edge94=smoothstep(.18,.58,abs(rest90.x));
   
  outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.028,.973,.922)+vec3(.017,.005,0.),1.-tat94);
  outgoingLight+=vec3(.01,.04,.061)*edge94;
  outgoingLight*=1.-.15*smoothstep(1.035,1.36,rest90.y);
   #include <opaque_fragment>`)
 }
}
}
 if(isK)cloth(body,skin,[[.96,.31],[1.14,.286],[1.29,.235],[1.48,.202],[1.58,.21]]);
 // Cranial sections [height, half width, anterior depth, posterior depth].
 const facialSkeletons={
  kizaru:{
   sections:[[-.555,.004,.21,-.19],[-.528,.109,.279,-.081],[-.49,.162,.311,.067],[-.416,.198,.321,.167],[-.342,.242,.311,.236],[-.272,.265,.319,.281],[-.15,.321,.334,.333],[-.055,.365,.355,.393],[.054,.365,.36,.424],[.152,.373,.368,.432],[.278,.381,.359,.42],[.395,.371,.338,.392],[.493,.334,.285,.355],[.596,.231,.196,.28],[.651,.004,.04,.05]],
   nose:[-.137,.045,.142],eye:[.156,.031,.338,-.058,.104,.021],brow:[.175,.153,.15,.176],cheek:[.217,-.069,.034],jaw:.083,forehead:.68
  },
  marco:{
   sections:[[-.485,.003,.213,-.194],[-.46,.125,.283,-.071],[-.428,.208,.307,.052],[-.384,.266,.315,.152],[-.325,.308,.308,.227],[-.266,.334,.32,.287],[-.158,.347,.334,.349],[-.052,.373,.351,.37],[.041,.367,.356,.397],[.153,.377,.358,.4],[.284,.383,.352,.386],[.393,.385,.336,.35],[.492,.316,.291,.323],[.57,.211,.195,.241],[.61,.005,.018,.08]],
   nose:[-.108,.039,.105],eye:[.167,.038,.329,-.027,.107,.021],brow:[.141,.163,.162,.138],cheek:[.211,-.057,.017],jaw:.069,forehead:.61
  }
 };
 const anatomy=facialSkeletons[isK?'kizaru':'marco'];
 head.userData.skeletonProfile=isK?'kizaru':'marco';
 const canvas=document.createElement('canvas');canvas.width=canvas.height=768;
 const ctx=canvas.getContext('2d');ctx.scale(1.5,1.5);
 let grad=ctx.createLinearGradient(0,0,0,512);
 for(let [y,c] of [[0,'#85442f'],[.3,isK?'#dfa775':'#f4c694'],[.55,isK?'#cc8758':'#e2a476'],[.81,isK?'#e2a974':'#fac58c'],[1,'#83503a']])grad.addColorStop(y,c);
 ctx.fillStyle=grad;ctx.fillRect(0,0,512,512);
 function stroke(path,c,r=1.5,fill=false){let p=new Path2D(path);ctx.lineWidth=r;ctx.strokeStyle=ctx.fillStyle=c;if(fill)ctx.fill(p);else ctx.stroke(p)}
 let seed=37,rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let side of [-1,1]){
 ctx.save();ctx.translate(256,0);ctx.scale(side,1);
 ctx.lineCap='round';
 stroke('M44 219 Q85 194 143 218 L137 231 Q87 202 44 226Z','#6a362337',0,true);
 stroke('M15 311 L28 319 22 325 0 325 0 320Z','#7b3b2455',0,true);
 stroke('M0 392 Q22 393 39 389 L25 399 0 400Z','#7a342536',0,true);
 stroke('M105 274 Q143 275 174 244 L139 267 120 308Z','#6a31231a',0,true);
 if(isK){
 stroke('M6 133 Q39 119 77 131 T139 148 M21 116 Q48 105 89 119 M22 153 Q58 141 99 156 M26 163 L12 187 M69 169 Q99 166 132 178 M65 263 Q115 272 145 239 M55 265 L71 281 M110 264 Q140 260 152 250 M147 216 L171 207 M33 309 Q64 317 86 362 M85 361 L94 382','#66351ec9',1.83);
 stroke('M34 278 Q81 288 129 258 L65 298 44 310Z','#64322037',0,true);
 stroke('M11 177 L24 163 17 188 13 229 0 217Z','#733a2329',0,true);
 for(let i=0;i<31;i++){let a=i*2.45,b=325+.19*a+rand()*7;stroke('M'+a+' '+b+'l3 '+(7+rand()*9),'#41221eaa',1.43)}
 for(let i=0;i<54;i++){let a=rand()*92,b=367+rand()*62;if(a<62&&b<400)continue;stroke('M'+a+' '+b+'l2 7','#47201280',1.1)}
 }else{
 stroke('M33 254 Q78 265 122 249 M138 218 L145 212 M10 321 Q18 322 23 317','#723f2d8a',1.3);
 }
 for(let i=0;i<17;i++){const a=i*6,b=(isK?469:446)-.003*a*a;stroke('M'+a+' '+b+'l'+(1+rand()*3)+' -'+(6+rand()*11),'#41231ecc',1.56)}
 ctx.restore()}
 for(let i=0;i<30000;i++){ctx.fillStyle=i%2?'#33181012':'#ffecbb16';ctx.fillRect(rand()*512,rand()*512,.82,.81)}
 let tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
 const skinFace=new T.MeshStandardMaterial({map:tex,roughness:.67});
 // A planar face atlas projects both ways; keep pigment, not brows/stubble, behind the ears.
 skinFace.onBeforeCompile=sh=>{
  sh.vertexShader='varying float atlasMask92;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\natlasMask92=smoothstep(-.04,.115,position.z);')
  sh.fragmentShader='varying float atlasMask92;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec3 scalp92=texture2D(map,vec2(.075+.03*vMapUv.x,vMapUv.y)).rgb;
    diffuseColor.rgb=mix(scalp92,diffuseColor.rgb,atlasMask92);
    `)
 }
 
 const points=[],uvs=[],ix=[],rows=anatomy.sections;
 const gauss=(x,y)=>Math.exp(-x*x-y*y);
 const [noseY,noseW,noseLength]=anatomy.nose;
 const [ex,ey,ez,tilt,half,lift]=anatomy.eye;
 const [cx,cy,relief]=anatomy.cheek;
 // Catmull-Rom contour plus continuous relief avoids intersecting nose/cheek primitives.
 const profile=new T.CatmullRomCurve3(rows.map(([y,w,d])=>V(y,w,d)),false,'catmullrom',.41);
 const rear=new T.CatmullRomCurve3(rows.map(([y,w,d,r])=>V(y,w,r)),false,'catmullrom',.41);
 const N=96,M=84;
 for(let j=0;j<=M;j++){
 let {x:y,y:w,z:d}=profile.getPoint(j/M),back=rear.getPoint(j/M).z;
 for(let i=0;i<=N;i++){
 let a=PI*2*i/N,x=w*sin(a),c=cos(a),ax=Math.abs(x);
 let z=.5*(d-back)+.5*(d+back)*Math.sign(c)*Math.abs(c)**anatomy.forehead;
 if(c>0){
 const bridge=hill((y-noseY+.047)/.054)*(1-hill((y-noseY)/(.25-noseY)));
 const nose=noseLength*bridge*Math.exp(-1.38*(x/noseW)**2)+.054*gauss((ax-.038)/.023,(y-noseY)/.027);
 const brow=.021*gauss((ax-ex)/.162,(y-ey-.105)/.061);
 const orbit=.032*gauss((ax-ex)/.113,(y-ey)/.057);
 const cheek=relief*gauss((ax-cx)/.104,(y-cy)/.066);
 const lips=.008*gauss(x/.104,(y+.22)/.022)+.016*gauss(x/.116,(y+.302)/.019);
 z+=c*(nose+brow-orbit+cheek+lips+.009*gauss(x/.182,(y+.384)/.093));
 }
 let id=points.length/3;points.push(x,y,z);uvs.push(.5+x,.5+.85*y);
 if(i*j)ix.push(id-N-2,id-N-1,id,id-N-2,id,id-1)
 }}
 let fg=new T.BufferGeometry(),fp=new T.Float32BufferAttribute(points,3);fg.setAttribute('position',fp);fg.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));fg.setIndex(ix);fg.computeVertexNormals();
 const faceSurface=mesh(head,fg,skinFace);
sc34('MarcoFace',fg);for(let i=0;i<points.length;i++)points[i]=fg.attributes.position.array[i];
 faceSurface.name=head.userData.skeletonProfile+'-face';
 // Use the audio envelope to deform a continuous jawline through a GPU morph.
 let opened=Float32Array.from(points),focused=Float32Array.from(points);
 for(let i=0;i<opened.length;i+=3){
 const x=points[i],y=points[i+1],z=points[i+2],front=hill((z+.04)/.29);
 const jaw=front*hill((-y-.226)/.084);
 opened[i+1]-=anatomy.jaw*jaw;opened[i+2]-=.013*jaw;
 focused[i+1]+=front*.012*gauss((Math.abs(x)-cx)/.103,(y-cy)/.087);
 }
 fg.morphAttributes.position=[new T.BufferAttribute(opened,3),new T.BufferAttribute(focused,3)];
 faceSurface.updateMorphTargets();
 function lipMesh(m,teeth){
 let o=mesh(head,teeth?portrait91.geometry('Enamel').clone():new T.PlaneGeometry(2,2,26,4),teeth?portrait91.coat(0xfff9ef,.36):m),a=o.geometry.attributes.position;
 for(let j=0;j<a.count;j++){
 let x=a.getX(j),y=a.getY(j),q=Math.pow(Math.max(0,1-x*x),.61);
 a.setXYZ(j,x,y*q,-x*x*.033+(teeth?-.004:.005)*q+a.getZ(j))}o.geometry.computeVertexNormals();return o}
 const mouth=lipMesh(fabric(0x662c29),false),teeth=lipMesh(fabric(0xfff4df),true);teeth.position.z=.345;teeth.visible=isK;
 const lid=fabric(isK?0x44281b:0x704331);
 function bendLip(o,height,smirk){const source92=o===teeth?portrait91.geometry("Enamel").attributes.position:null;
 let a=o.geometry.attributes.position;
 for(let i=0;i<a.count;i++){
 let x=a.getX(i),u=source92?source92.getY(i):1-2*Math.floor(i/27)/4,w=Math.pow(Math.max(0,1-x*x),.58);
 a.setY(i,u*w*(isK?1:.58+.38*faceSurface.morphTargetInfluences[0])+((isK?.021:-.012)*x*x+.004*x+smirk*.24*x*x*faceSurface.morphTargetInfluences[0])/o.scale.y)
 }
 a.needsUpdate=true
 }
 const eyes=[];
 const mouthDrive98=portrait98.oral(head,[mouth,teeth],'Phoenix',-.266,.336,.157)
 function expression(talk,attack){
 const bands98=[13,15].includes(activeVoice)?portrait98.speech(activeVoice):null
 if(bands98)talk=bands98[0]
 mouthDrive98(.91*talk,.45*(bands98?.[1]||0)+.09*attack,.55*(bands98?.[2]||0),.22*attack)
 
 const blink=blink92(time,0),look=scan92(time+.47),effort=clamp(attack+.17*talk+(regular107()?.21*ride107.tension("Ice"):0))
 for(let o of eyes){
  const k=Math.sign(o.position.x),p=o.children[1]
  o.scale.y=Math.max(.054,(1-.95*blink)*(1-.24*effort+.035*sin(time*2.2+k*.4)))
  o.position.y=ey-.008*blink+.002*look
  p.position.x=o.userData.home+.014*look+.0042*effort
  p.position.y=.0026*(sin(time*2.28)+effort)
  o.userData.sync92()
  o.userData.margin98(1-o.scale.y)
 }
 teeth.visible=isK||talk>.15;faceSurface.morphTargetInfluences[0]=talk;faceSurface.morphTargetInfluences[1]=attack;
 }
 const amber=new T.MeshStandardMaterial({color:0xe39320,emissive:0x1a0800,transparent:true,opacity:.51,depthWrite:false,roughness:.135,metalness:.08});
 const arms=[],legs=[],tails=[],hands=[],knees=[],feet=[];
 // Stationary poses use a ground target. Airborne kicks retain their choreographed trajectory.
 function plantFeet(){
 const inv=pelvis.quaternion.clone().invert(),down=V(0,-1,0);
 for(let j=0;j<2;j++){
 const k=2*j-1,leg=legs[j],shin=knees[j],foot=feet[j];
 const ankle=V(k*(isK?.318:.394),.204,-.028*k).sub(pelvis.position).applyQuaternion(inv);
 const pole=leg.position.clone().add(V(.13*k,0,1).applyQuaternion(inv));
 const {mid,end}=solveBones(leg.position,ankle,pole,-shin.position.y,-foot.position.y,.08,2.16);
 leg.quaternion.setFromUnitVectors(down,mid.clone().sub(leg.position).normalize());
 const shank=new T.Quaternion().setFromUnitVectors(down,end.sub(mid).normalize());
 shin.quaternion.copy(leg.quaternion).invert().multiply(shank);
 foot.quaternion.copy(shank).invert().multiply(inv).multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),k*.094))
 }}

 for(let k of [-1,1]){
 const ear=ell(head,skin,.369*k,.002,.001,.069,.128,.057);ear.rotation.z=-.21*k;
 seam(head,beard,.006,[k*.394,.081,.045],[k*.411,.036,.051],[k*.387,-.02,.055],[k*.392,-.05,.051]);
 seam(head,lid,.005,[k*.016,noseY-.019,.396],[k*.034,noseY-.011,.412],[k*.053,noseY-.014,.391]);
 const eye=part(head,k*ex,ey,ez);eyes.push(eye);eye.rotation.y=.317*k;eye.rotation.z=k*tilt;
 // Curved sclera bounded by shaped lid rims, ordered iris under the glint.
 const orb=new T.PlaneGeometry(2,2,20,4),op=orb.attributes.position;
 for(let n=0;n<op.count;n++){
 const x=op.getX(n),y=op.getY(n),h=1-x*x;
 op.setXYZ(n,x*half,y*lift*Math.max(0,h)**.73,.024*h-.006*y*y)}
 
 const wet=white.clone()
 wet.color.setHex(0xeee3d6);wet.roughness=.38
 wet.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 sclera92;\n'+sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nsclera92=uv;')
  sh.fragmentShader='varying vec2 sclera92;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   float rim92=smoothstep(.28,.52,abs(sclera92.x-.5));
   float shade92=smoothstep(.48,1.,sclera92.y);
 outgoingLight+=vec3(.23,.31,.39)*exp(-pow(abs(sclera92.y-.084)*31.,2.))*max(0.,1.-3.*abs(sclera92.x-.47-.22*normalize(vViewPosition).x));
   outgoingLight*=1.-vec3(.23,.42,.43)*rim92-vec3(.29,.27,.22)*shade92;
   outgoingLight+=vec3(.10,.076,.069)*exp(-pow(abs(sclera92.y-.18)*12.,2.));
   #include <opaque_fragment>`)
 }
 orb.computeVertexNormals();mesh(eye,orb,wet);
 
 mesh(eye,portrait91.geometry('Iris'),portrait91.eye(),-k*.011,0,.0255).scale.set(.020,.020,.008);
 
 const spark=ell(eye,white,-k*.016,.004,.031,.003,.004,.002)
 const pupil=eye.children[1],clip={value:new T.Vector2()}
 const base=pupil.material.onBeforeCompile
 pupil.material.onBeforeCompile=function(sh,r){
  base.call(this,sh,r)
  sh.uniforms.lidClip92=clip
  sh.vertexShader='varying float irisY92;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nirisY92=position.y;')
  sh.fragmentShader='varying float irisY92;uniform vec2 lidClip92;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    float y92=irisY92+lidClip92.y;
    if(abs(y92)>lidClip92.x)discard;
    outgoingLight*=1.-.51*smoothstep(lidClip92.x-.36,lidClip92.x,y92);
    #include <opaque_fragment>`)
 }
 eye.userData.sync92=()=>{
  const a=Math.max(.04,eye.scale.y)
  for(let i=3;i<=4;i++){
   const lash=eye.children[i]
   lash.scale.y=1/a
   lash.morphTargetInfluences[0]=1-a
  }
  eye.children[0].visible=a>.11
  pupil.visible=a>.11
  const span=lift*a*Math.max(.01,1-(pupil.position.x/half)**2)**.73
  clip.value.set(span/.019,pupil.position.y*a/.019)
  pupil.scale.y=.019/a
  spark.position.x=pupil.position.x-.004
  spark.position.y=pupil.position.y+.004/a
  spark.visible=span>.006&&Math.abs(spark.position.y*a)<span-.002
 }
 
 for(let sign of [-1,1]){
 const pts=[];
 for(let i=0;i<=8;i++){
 let x=(i-4)/4,h=1-x*x;pts.push([x*half,sign*lift*h**.73,.024*h])}
 const line=seam(eye,dark,sign>0?.005:.0028,...pts)
 const g=line.geometry,src=g.attributes.position,dst=src.clone()
 for(let i=0;i<src.count;i++){
  let center=0
  const ring=Math.floor(i/6)*6
  for(let n=0;n<6;n++)center+=src.getY(ring+n)/6
  const u=src.getX(i)/half
  dst.setY(i,src.getY(i)-center-.006*(1-u*u))
  dst.setZ(i,src.getZ(i)+.006*(1-u*u))
 }
 g.morphAttributes.position=[dst];line.updateMorphTargets()}
 eye.userData.margin98=portrait98.margin(eye,half,.003)
 const brow=part(head,0,0,0);brows.push(brow);
 const by=anatomy.brow;
 seam(brow,dark,isK?.009:.008,[.057*k,by[0],.39],[.121*k,by[1],.381],[.173*k,by[2],.36],[.256*k,by[3],.307]);
 seam(head,beard,.003,[k*.044,ey+.031,.368],[k*.159,ey+.058,.357],[k*.264,ey+.041,.294]);
 if(isK){
 ell(head,dark,.357*k,.228,.055,.065,.242,.159);ell(head,dark,.368*k,.279,-.086,.058,.227,.192);
 let lens=part(head,k*.17,.052,.398);lens.rotation.y=k*.278;lens.rotation.z=-.117*k;lens.scale.set(.976,1.12,1);
 const rimPath=[],lg=new T.Shape();
 for(let j=0;j<=48;j++){
 let a=j*PI/24,x=.155*Math.sign(cos(a))*Math.abs(cos(a))**.73,y=.109*Math.sign(sin(a))*Math.abs(sin(a))**.79;
 if(j===0)lg.moveTo(x,y);else lg.lineTo(x,y);rimPath.push(V(x,y,0))}
 mesh(lens,new T.ShapeGeometry(lg),amber);
 mesh(lens,new T.TubeGeometry(new T.CatmullRomCurve3(rimPath),48,.007,5),metal);
 bar(head,metal,[k*.322,.068,.351],[k*.408,.083,.015],.008);
 bar(head,metal,[0,.066,.416],[k*.056,.082,.415],.008);
 }else{
 for(let i=0;i<6;i++){
 const a=i/5,offset=.091*sin(i*5.17+k*3),path=new T.CatmullRomCurve3([V(.034*k,.464,.272-i*.094),V(k*.115,.592+offset*.5,.312-i*.105),V(k*(.279+a*.052),.729-.108*a+offset,.351-i*.116),V(k*(.483-.10*a+.083*sin(i*2.3)),.593-.085*a+offset*1.79,.379-i*.124)]);
 const g=new T.TubeGeometry(path,12,.097,8),p=g.attributes.position;
 for(let j=0;j<p.count;j++){let u=Math.floor(j/9)/12,c=path.getPointAt(u),q=V().fromBufferAttribute(p,j).lerp(c,u**2);p.setXYZ(j,q.x,q.y,q.z)}
 g.computeVertexNormals();mesh(head,g,hair)}
 }
 let leg=part(pelvis,k*(isK?.182:.225),0,0);legs.push(leg);
 const suffix=k===1?'.L':'.R';leg.name='UpperLeg'+suffix;
 const pants=isK?shirt:fabric(0x92a6b7);
 const knee=part(leg,0,-.958,0);knees.push(knee);knee.name='LowerLeg'+suffix;
 const foot=part(knee,0,-1.06,0);foot.name='Foot'+suffix;feet.push(foot);
 function tailor(host,material,rows,width,depth){
 let o=cloth(host,material,rows);o.scale.x=width;o.scale.z=depth;return o}
sc34('MarcoLeg',tailor(leg,pants,[[-1.07,.165],[-.965,.211],[-.88,.207],[-.811,.225],[-.71,.211],[-.27,.269],[0,.257],[.11,.224]],isK?.77:.952,.739));
 ell(knee,pants,0,.01,0,isK?.158:.189,.153,.155);
 if(isK){
 tailor(knee,pants,[[-1.128,.23],[-1.08,.238],[-1.012,.22],[-.972,.243],[-.906,.211],[-.49,.196],[-.15,.213],[-.044,.205],[.047,.181]],.771,.711);
 ell(foot,white,0,-.06,.148,.178,.124,.413);
 ell(foot,dark,0,-.149,.154,.18,.044,.421);
 for(let j=0;j<3;j++)bar(foot,stripe,[-.083,.019,.11+j*.054],[.083,.019,.11+j*.054],.008);
 }else{
 tailor(knee,pants,[[-.46,.199],[-.385,.233],[-.319,.22],[-.283,.242],[-.145,.222],[.055,.195]],.85,.8);
 tailor(knee,skin,[[-1.11,.079],[-.94,.081],[-.66,.114],[-.54,.135],[-.36,.128]],.95,1);
 ell(foot,skin,0,-.073,.105,.145,.103,.306);
 ell(foot,stripe,0,-.155,.13,.166,.039,.318);
 for(let i=0;i<5;i++)ell(foot,skin,(i-2)*.052,-.097,.365-.012*i,.036,.043,.061);
 for(let j of [-1,1])seam(foot,dark,.027,[j*.139,-.108,.132],[j*.078,.012,.209],[0,-.04,.318]);
 }
 if(isK){

 for(let j=0;j<3;j++){
 let y=.312-.249*j,z=[.384,.337,.34][j];
 ell(body,metal,k*.179,y,z,.037,.04,.025)}
 if(k===1)seam(body,stripe,.006,[.219,.292,.363],[.205,.021,.315],[.226,-.465,.35]);
 let coat=part(body,k*.58,1.05,-.247);tails.push(coat);
 let fabricPanel=mesh(coat,new T.PlaneGeometry(1,1,14,22),white);
 let ap=fabricPanel.geometry.attributes.position;
 for(let n=0;n<ap.count;n++){
 let x=ap.getX(n),u=.5-ap.getY(n);
 ap.setXYZ(n,k*(x*(1.41+.62*u)+u*.26),.08-3.62*u+.12*sin(x*9)*u,-.36-1.21*u+.28*sin(14*x+u*1.8)+.84*x*x)}
 fabricPanel.geometry.computeVertexNormals();
 bar(body,white,[k*.46,1.06,-.18],[k*.87,1.03,-.16],.34,.289);
 
 fabricPanel.scale.z=1;coat.rotation.z=k*.145;
 bar(body,white,[k*.78,.96,-.24],[k*.43,1.66,-.26],.334,.16);
 seam(body,metal,.014,[k*.433,1.64,-.118],[k*.611,1.36,.087],[k*.778,1.133,.147]);
 
 bar(body,white,[k*.91,.97,-.17],[k*1.52,-1.95,-1.13],.305,.244);
 ell(body,metal,k*.94,1.148,-.11,.454,.138,.32);
 for(let j=0;j<7;j++)bar(body,metal,[k*(.73+j*.079),1.127,.175],[k*(.78+j*.083),.885,.17],.032,.016);
 panel(body,collar,[[k*.342,1.14,.31],[k*.212,1.284,.245],[0,1.04,.594],[0,.413,.45],[k*.34,.883,.501]]);
 panel(body,shirt,[[k*.295,1.165,.344],[k*.576,1.064,.292],[k*.438,.928,.488],[k*.061,.478,.503]]);
 panel(body,shirt,[[k*.446,.95,.487],[k*.588,.831,.389],[k*.094,.262,.426],[k*.053,.477,.504]]);
 seam(body,stripe,.008,[k*.308,1.154,.352],[k*.222,.798,.566],[k*.09,.271,.434]);
 seam(body,stripe,.006,[k*.431,.957,.494],[k*.56,.885,.413],[k*.472,.858,.446]);
 }else{
 
 // Open violet shirt, folded lapel and soft back panels.
 const capePanel=mesh(body,new T.PlaneGeometry(1,1,9,14),shirt);
 const attr=capePanel.geometry.attributes.position;
 for(let n=0;n<attr.count;n++){
 const x=attr.getX(n)+.5,u=.5-attr.getY(n);
 attr.setXYZ(n,k*(x*(.719+u*.34)-.041),1.16-u*(2.14+x*.42),-.264-.48*u*u+.12*sin(8*x+.9*u)+x*.08)}
 capePanel.geometry.computeVertexNormals();
 panel(body,shirt,[[k*.234,1.213,.092],[k*.475,1.283,.261],[k*.774,1.046,.223],[k*.543,.883,.462],[k*.47,.763,.459]]);
 panel(body,shirt,[[k*.223,1.24,.142],[k*.383,1.391,-.126],[k*.594,1.147,.352],[k*.496,.995,.421]]);
 seam(body,shirt,.058,[k*.534,1.107,.333],[k*.547,.763,.436],[k*.518,.269,.39],[k*.507,-.284,.351]);
 seam(body,stripe,.011,[k*.54,.934,.444],[k*.493,.681,.473],[k*.47,.243,.436],[k*.441,-.318,.357]);
 
 bar(body,shirt,[k*.592,1.185,.021],[k*.493,-.347,.167],.233,.111);
 
 panel(body,shirt,[[k*.276,1.32,-.047],[k*.719,1.205,-.28],[k*.701,.648,.174],[k*.492,.604,.4]]);
 let cloak=bar(body,shirt,[k*.653,.95,-.188],[k*.877,-1.12,-.817],.221,.068);
 for(let j=0;j<3;j++)ell(body,metal,k*.491,-.09+j*.135,.326+j*.012,.029,.03,.021);
 
 
 }
 if(!isK){
 const shoulder=ell(body,shirt,.554*k,1.012,-.142,.35,.206,.375);
 shoulder.rotation.z=-.42*k;
 }
 let arm=part(body,.682*k,.904,0);arms.push(arm);
 const ratio=body.scale.clone();arm.scale.set(1/ratio.x,1,1/ratio.z);
 const chain=armChain(arm,isK?shirt:skin,.803,.774,isK?.178:.166,'Arm'+suffix);
 const {top,lower,joint}=chain;
 arm.name='Shoulder'+suffix;
 if(!isK){
 const sleeve=cloth(top,shirt,[[.012,.191],[.039,.194],[.18,.207],[.29,.214],[.424,.212],[.505,.183],[.55,.13],[.581,.012]]);
 ell(arm,shirt,0,.006,0,.228,.216,.238);
 seam(body,shirt,.119,[k*.324,1.135,.048],[k*.563,1.088,.061],[k*.689,.969,.037]);
 sleeve.scale.z=1;
 for(let n=0;n<2;n++){const band=cloth(top,dark,[[-.06-n*.105,.184-n*.007],[-.111-n*.105,.182-n*.007]]);band.scale.z=1}}
 let hand=chain.wrist;ell(hand,skin,0,0,0,.143,.18,.085);
 for(let j=0;j<5;j++){
 const thumb=j===0,n=j-2.5,len=[.168,.222,.252,.233,.182][j];
 const finger=part(hand,thumb?-.088*k:n*.057*k,thumb?.006:.104-.009*n*n,thumb?.022:0);
 finger.rotation.z=(thumb?.94:-.174*n)*k;
 finger.rotation.x=thumb?.44:.084+.046*n*n;
 const phalanx94=portrait91.coat(skin.color,.58)
 inkSurface(phalanx94,true)
 const digit91=mesh(finger,gesture93.prepare(j),phalanx94)
 digit91.name='Phalanx '+j
 finger.userData.tip=V(0,len,.038);finger.userData.offset=finger.rotation.x;
 combineRigid(finger)}
 
 if(isK){
 let cuff=cloth(lower,white,[[-.39,.114],[-.334,.123]]);
 cuff.scale.z=.99;
 let hem=cloth(lower,shirt,[[-.345,.124],[-.317,.132],[-.269,.131]]);
 hem.scale.z=1;
 }
 for(let finger of hand.children.slice(1)){finger.userData.restPos=finger.position.clone();finger.userData.restQuat=finger.quaternion.clone()}let star=flare(hand,0,.087,.173,0xffef08,0,0);hands.push({...chain,socket:arm,base:arm.position.clone(),ratio,k,hand,star});
 }
 if(!isK){
 ell(head,hair,0,.534,-.048,.357,.135,.379);
 const warm=fabric(0xe9a333);
 // Tapered locks meeting the hairline, with subtler swept-back roots.
 for(let side of [-1,1]){
 const curve=new T.CatmullRomCurve3([V(.022*side,.566,.268),V(.087*side,.681,.314),V(.211*side,.592,.355),V(.285*side,.334+.059*side,.296)]);
 const g=new T.TubeGeometry(curve,18,.056,8),a=g.attributes.position;
 for(let j=0;j<a.count;j++){const u=Math.floor(j/9)/18,p=V().fromBufferAttribute(a,j).lerp(curve.getPointAt(u),u**1.36);a.setXYZ(j,p.x,p.y,p.z)}
 g.computeVertexNormals();mesh(head,g,hair)
 }
 for(let k of [-1,1])for(let j=0;j<5;j++){
 const f=j/4;
 const curve=new T.CatmullRomCurve3([V(.053*k,.506,.24-.13*f),V((.14+.08*f)*k,.737+.128*f,.214-f*.38),V((.369+.155*f)*k,.83-.294*f+.041*k,.18-f*.36),V((.492+.17*f)*k,.72-.397*f+.095*k+.13*sin(j*9),.121-f*.544)]);
 const lock=new T.TubeGeometry(curve,16,.092,8),pp=lock.attributes.position;
 for(let i=0;i<pp.count;i++){let t=Math.floor(i/9)/16,v=V().fromBufferAttribute(pp,i).lerp(curve.getPointAt(t),t**1.57);pp.setXYZ(i,v.x,v.y,v.z)}
 lock.computeVertexNormals();mesh(head,lock,j%3?hair:warm)}
 }
 if(isK){
 // Overlapping low-poly curls are merged with the cap by combineRigid.
 const curlGeometry=new T.SphereGeometry(1,9,6);
 for(let j=0;j<30;j++){
 const theta=(j-14.5)*.114,rad=.042+.012*cos(j*5),x=.365*sin(theta);
 const y=.49-.075*Math.abs(sin(theta))+.018*sin(j*4);
 const lock=mesh(head,curlGeometry,hair,x,y,-.04+.369*cos(theta));
 lock.scale.set(rad,.059+.009*sin(j*2.3),rad);
 lock.rotation.z=-.67*x+.16*sin(j*4.7)
 }
 const crop=new T.SphereGeometry(1,72,34),cp=crop.attributes.position;
 for(let j=0;j<cp.count;j++){
 let x=cp.getX(j),y=cp.getY(j),z=cp.getZ(j),a=Math.atan2(x,z);
 let curl=.011*sin(19*a+3*y)*sin(18*y)+.006*sin(36*y+9*a)+.005*cos(29*a-17*y);
 let front=hill((z-.21)/.59),hairline=.448+front*(.035-.035*bellRide(x,.21))+.012*sin(23*a);
 cp.setXYZ(j,x*(.399+curl),hairline+y*(y>0?.233+curl:.358-.258*front),z*(.389+curl)-.039)}
 crop.computeVertexNormals();mesh(head,crop,hair);
 const nape=new T.PlaneGeometry(1,1,54,17),np=nape.attributes.position;
 for(let j=0;j<np.count;j++){
 const a=np.getX(j)*3.62,f=np.getY(j)+.5;
 const edge=-.149+.446*Math.pow(Math.abs(sin(a)),3);
 const y=edge+(.514-edge)*f;
 const rip=.012*sin(27*a+4*f)+.005*sin(48*a-12*f);
 const radius=.406+.027*sin(PI*f)-.066*(1-f)**3+rip;
 np.setXYZ(j,sin(a)*radius,y,-.035-cos(a)*(radius+.048))}
 nape.computeVertexNormals();mesh(head,nape,hair);
 
 for(let k of [-1,1]){
 seam(head,hair,.015,[k*.289,.428,.237],[k*.34,.37,.175],[k*.364,.266,.117]);
 seam(head,beard,.004,[k*.026,-.195,.348],[k*.067,-.205,.339],[k*.122,-.241,.31])}
 let tie=fabric(0x9065b1);tie.emissive.setHex(0x160729);
 panel(body,tie,[[-.064,.985,.607],[.064,.985,.607],[.08,.44,.495],[0,.334,.474],[-.08,.44,.495]]);
 ell(body,tie,0,1.024,.599,.079,.076,.064);
 }else{
 
 const belt=fabric(0x174267),rose=fabric(0x146799);
 cloth(body,belt,[[-.461,.504],[-.348,.523],[-.256,.493]]);
 for(let j=0;j<3;j++){const fold=cloth(body,j===1?rose:belt,[[-.286+j*.077,.524-j*.011],[-.204+j*.077,.515-j*.01]]);fold.rotation.z=.046+.09*j}
 for(let j=-2;j<=2;j++){let y=-.354;ell(body,metal,j*.169,y,.382-.021*j*j,.025,.025,.017)}
 seam(body,rose,.081,[.376,-.22,.361],[.424,-.576,.332],[.564,-.884,.384],[.488,-1.26,.309]);
 const buckle=mesh(body,new T.TorusGeometry(.078,.016,5,18),metal,0,-.367,.393);
 buckle.scale.set(1.46,.86,1);
 const flax=fabric(0xffdf72);
 for(let j=0;j<7;j++){
 let a=j*2.39996;
 let path=new T.CatmullRomCurve3([V(.113*sin(a),.493,.149*cos(a)),V(.114*sin(a),.678,.111*cos(a)),V(.194*sin(a),.793+.077*sin(a*7),.214*cos(a)-.056),V(.281*sin(a),.827+.081*sin(j*3),.294*cos(a)-.149)]);
 const plume=new T.TubeGeometry(path,12,.089,7),aPos=plume.attributes.position;
 for(let n=0;n<aPos.count;n++){let f=Math.floor(n/8)/12,p=V().fromBufferAttribute(aPos,n).lerp(path.getPointAt(f),f*f);aPos.setXYZ(n,p.x,p.y,p.z)}
 plume.computeVertexNormals();mesh(head,plume,j%3?hair:flax)}
 }
 function pose(open,attack,talk){
 const load=attack+.27*open,breath=sin(time*2.19);
 pelvis.position.set(.054*load,2.19-.049*load+.007*breath,.034*load);
 pelvis.rotation.set(.045*load,-.107*load,.025*load);
 spine.rotation.set(.008*breath-.056*load,.183*load,-.044*load);
 expression(talk,attack);
 anatomy95.drive(body,'Phoenix',.6*open+.75*attack+.28*talk,.54*talk+.32*attack,time,legs)
if(torso94)torso94.morphTargetInfluences[0]=clamp(.16+.13*Math.sin(time*3.52)+.29*open+.23*attack+.14*talk);
 mouth.scale.x=isK?.141:.164;teeth.scale.x=.116;mouth.position.z=.331;teeth.scale.y=.006+.015*talk;mouth.scale.y=.021+.059*talk;mouth.position.y=-.267-.038*talk;teeth.position.y=-.258-.014*talk;bendLip(mouth,mouth.scale.y,isK?.024:.035);bendLip(teeth,.012,isK?.017:.023);for(let [j,b] of brows.entries()){
  const k=j?1:-1,effort=clamp(attack)
  b.rotation.z=k*(.116*effort+.045*talk+.026*scan92(time+.47))
  b.position.y=.004*sin(2.42*time+j)+.017*talk-.027*effort-.008*blink92(time,0)+.007*k*scan92(time+.47)
 }
 for(let i=0;i<2;i++){
 knees[i].rotation.set(.121+(i===0?.46:.18)*(.56+.44*sin(time*3.62+i))+.18*open,0,0);
 feet[i].quaternion.identity()
 }
 head.rotation.set(.14+.14*attack+.07*talk,.17*sin(time*2.5),isK?-.13+.116*attack:.058);
 for(let [i,{top,lower,hand,k,star,joint}] of hands.entries()){
 let elbow=V(k*(.12+.19*open),-.816+.56*open,.14+.18*open);
 let end=V(k*.18,-1.53,.27).lerp(V(k*.58,-.19,.72),open).lerp(V(-k*1.226,.329,.825+i*.17),attack);
 elbow.lerp(V(k*.67,-1.13,.67),attack);
 driveArm(hands[i],end,elbow);
 hand.rotation.set(.19*(1-open),-k*1.32*(1-open),-k*(1-open)*3.125+k*attack*.66);
 limitWrist(hands[i]);
 for(let finger of hand.children){if(finger.userData.restPos){finger.position.copy(finger.userData.restPos);finger.quaternion.copy(finger.userData.restQuat);finger.rotation.x+=(1-open)*(.32+Math.abs(finger.position.x));finger.rotation.z*=.33+.67*open}}star.scale.setScalar(attack*(1.51+.31*sin(time*13)));
 gesture93.drive(hand,.14+.58*(1-open)+.12*attack,open,time,0)
 if(tails[i])tails[i].rotation.x=.34+.17*sin(time*4+i)+open*.36
 }}
 inkSurface(skinFace,true);inkSurface(shirt);inkSurface(white);
 // Only siblings sharing a rigid transform and opaque material may be flattened.
 // Bones, active eyes, lips, sleeves, particles and morph targets keep their own nodes.
 combineRigid(body);
 for(const o of feet)combineRigid(o);
 for(const o of knees)combineRigid(o);
 combineRigid(head,false,[mouth,teeth,faceSurface]);for(let o of eyes)o.userData.home=o.children[1].position.x;return {body,head,legs,hands,pose,plantFeet,knees,eyes,mouth,teeth}
 }
 // The Admiral: Blender 4.5 mesh streams, attached to the race's local IK space.
function goldFigure(p){
 const isK=true,root=p,pelvis=part(root,0,2.2,0),spine=group(pelvis),body=part(spine,0,.23,0),head=part(body,0,1.72,.042);
 pelvis.name='Hips';spine.name='Spine';body.name='Chest';head.name='Head';
 body.scale.set(.754,1,.805);head.scale.set(.985,.866,.977);
 const arms=[],legs=[],tails=[],hands=[],knees=[],feet=[],eyes=[],flex=[];
 const fabric=color=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.72});
 const skin=inkSurface(fabric(0xdda175),true),white=fabric(0xfff8f1);
 const shirt=fabric(0xffce36);
 shirt.onBeforeCompile=sh=>{
 sh.vertexShader='varying vec3 cutUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncutUV=position;');
 sh.fragmentShader='varying vec3 cutUV;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat coord=cutUV.x*9.7;float pin=abs(fract(coord)-.5);float fw=clamp(fwidth(coord),.01,.39);diffuseColor.rgb*=mix(vec3(.41,.285,.16),vec3(1.),smoothstep(.025-fw,.071+fw,pin));')
 };
 inkSurface(shirt);
 const sleeveMat=fabric(0xffce36);
 sleeveMat.onBeforeCompile=sh=>{
 sh.vertexShader='varying float loom;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nloom=uv.x;');
 sh.fragmentShader='varying float loom;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat band=abs(fract(loom*9.7)-.5);float spread=clamp(fwidth(loom*9.7),.012,.4);diffuseColor.rgb*=mix(vec3(.42,.265,.112),vec3(1.),smoothstep(.024-spread,.075+spread,band));')
 };
 inkSurface(sleeveMat);

 const paint=inkSurface(new T.MeshStandardMaterial({vertexColors:true,roughness:.73,side:T.DoubleSide}));
 const dermis=inkSurface(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}),true);
 const brass=new T.MeshStandardMaterial({vertexColors:true,metalness:.49,roughness:.28,side:T.DoubleSide});
 const lens=new T.MeshPhysicalMaterial({color:0xff941e,roughness:.19,metalness:.06,transparent:true,opacity:.31,depthWrite:false,side:T.DoubleSide,clearcoat:.33});
 lens.forceSinglePass=true;
 const materials={skin:dermis,paint,gold:brass,glass:lens,suit:shirt};
 const mounts={Hair:head,Head:head,Chest:body};
 const cloth=(host,m,rows)=>mesh(host,new T.LatheGeometry(rows.map(([y,r])=>new T.Vector2(r,y)),24),m);













 for(let k of [-1,1]){
 const eye=part(head,.171*k,.045,.339);eye.rotation.y=.343*k;eye.rotation.z=.052*k;
 eyes.push(eye);mounts['Eye'+k]=eye;
  let leg=part(pelvis,k*(isK?.182:.225),0,0);legs.push(leg);
 const suffix=k===1?'.L':'.R';leg.name='UpperLeg'+suffix;
 const pants=isK?shirt:fabric(0x92a6b7);
 const knee=part(leg,0,-.958,0);knees.push(knee);knee.name='LowerLeg'+suffix;
 const foot=part(knee,0,-1.06,0);foot.name='Foot'+suffix;feet.push(foot);
 mounts['UpperLeg'+k]=leg;mounts['LowerLeg'+k]=knee;mounts['Foot'+k]=foot;
 const coat=part(body,.082*k,1.06,-.189);coat.name='Mantle'+suffix;tails.push(coat);mounts['Cape'+k]=coat;
  let arm=part(body,.682*k,.904,0);arms.push(arm);
 const ratio=body.scale.clone();arm.scale.set(1/ratio.x,1,1/ratio.z);
 const chain=armChain(arm,sleeveMat,.803,.774,isK?.178:.166,'Arm'+suffix);
 const {top,lower,joint}=chain;
 arm.name='Shoulder'+suffix;
 let hand=chain.wrist;ell(hand,skin,0,0,0,.128,.169,.079);
 for(let j=0;j<5;j++){
 const thumb=j===0,n=j-2.5,len=[.168,.222,.252,.233,.182][j];
 const finger=part(hand,thumb?-.088*k:n*.057*k,thumb?.024:.104-.009*n*n,thumb?.022:0);
 finger.rotation.z=(thumb?1.09:-.22*n)*k;
 finger.rotation.x=thumb?.44:.084+.046*n*n;
 const phalanx94=portrait91.coat(skin.color,.58)
 inkSurface(phalanx94,true)
 const digit91=mesh(finger,gesture93.prepare(j),phalanx94)
 digit91.name='Phalanx '+j
 finger.userData.tip=V(0,len,.038);finger.userData.offset=finger.rotation.x;
 combineRigid(finger)}
 
 if(isK){
 let cuff=cloth(lower,white,[[-.39,.114],[-.334,.123]]);
 cuff.scale.z=.99;
 let hem=cloth(lower,shirt,[[-.345,.124],[-.317,.132],[-.269,.131]]);
 hem.scale.z=1;
 }
 for(let finger of hand.children.slice(1)){finger.userData.restPos=finger.position.clone();finger.userData.restQuat=finger.quaternion.clone()}let star=flare(hand,0,.087,.173,0xffef08,0,0);hands.push({...chain,socket:arm,base:arm.position.clone(),ratio,k,hand,star});
 for(let j=0;j<5;j++)hand.children[j+1].name=['Thumb','Index','Middle','Ring','Pinky'][j]+suffix;
 const sleeveGeometry=arm.getObjectByName('Arm'+suffix+' Sleeve').geometry;
 const n=sleeveGeometry.attributes.position.count/19,pattern=new Float32Array(19*n*2);
 for(let j=0;j<19*n;j++)pattern[2*j]=.17*cos(2*PI*(j%n)/n);
 sleeveGeometry.setAttribute('uv',new T.BufferAttribute(pattern,2));

 }
 const linear=Float32Array.from({length:256},(_,x)=>x<=10?x/3294.6:((x/255+.055)/1.055)**2.4);
 const decode=(s,Type)=>{const bytes=atob(s),a=new Uint8Array(bytes.length);for(let j=0;j<a.length;j++)a[j]=bytes.charCodeAt(j);return new Type(a.buffer)};
 for(const [key,style,coords,triangles,tint] of ASSET("anchors-0")){
 const geo=new T.BufferGeometry(),positions=Float32Array.from(decode(coords,Int16Array),x=>x/6000);
 geo.setAttribute('position',new T.BufferAttribute(positions,3));geo.setIndex(new T.BufferAttribute(decode(triangles,Uint16Array),1));
 if(style!=='suit'&&style!=='glass')geo.setAttribute('color',new T.BufferAttribute(Float32Array.from(decode(tint,Uint8Array),x=>linear[x]),3));


 geo.computeVertexNormals();
 const pupil=key.startsWith('Pupil'),parent=pupil?mounts[key.replace('Pupil','Eye')]:mounts[key];
 
 if(pupil){
  const iris=portrait91.geometry('Iris').clone().scale(.022,.023,.012).translate(0,0,.023)
  geo.copy(iris)
 }
 const o=mesh(parent,geo,pupil?portrait91.eye():materials[style]);o.name='B45_'+key+'_'+style;
 if(key==='Eye-1')o.scale.x=-1;
 if(pupil){o.position.x=key.endsWith('-1')?.016:-.016;parent.userData.home=o.position.x;o.userData.x87=o.position.x;gazers87.push(o)}
 if(key==='Head'&&(style==='skin'||style==='paint')){
  shapes(o,['JawOpen','Focus','Arch','Smirk'],(x,y,z,n)=>{
   const a=Math.abs(x),front=hill((z+.004)/.205),jaw=hill((-y-.211)/.118)*front;
   const lift=Math.exp(-(((y-.182)/.089)**2))*front*hill((.35-a)/.18);
   const cheek=Math.exp(-(((y+.232)/.102)**2+((a-.144)/.084)**2))*front;
   if(n===0)return [x,y-.091*jaw,z-.008*jaw];
   if(n===1)return [x,y-.033*lift,z];
   if(n===2)return [x,y+(.045+.098*x)*lift,z+.005*lift];
   return [x+Math.sign(x)*cheek*.011,y+.026*cheek,z+.01*cheek]
  });flex.push(o)
 }
 if(pupil||key.startsWith('Eye')){
 shapes(o,['Blink','Widen','SideGlance'],(x,y,z,n,index)=>{
  if(n!==0)return [x-(pupil&&n===2?.024:0),y*(n===1&&!pupil?1.53:1),z]
  const u=x/.119,fold=-.011+.011*u*u+.006*u
  if(pupil)return [x,fold+.008*y,z-.023]
  if(index<105)return [x,fold+.01*y,z-.004]
  if(index>=475)return [x,y*.8-.007,z]
  const start=index<290?105:290,ring=start+Math.floor((index-start)/5)*5
  const p=o.geometry.attributes.position
  let mid=0
  for(let i=0;i<5;i++)mid+=.2*p.getY(ring+i)
  return [x,fold+.79*(y-mid),z+.005]
 });
 flex.push(o)
 }
 }
 function shapes(o,names,fn){
 const g=o.geometry,a=g.attributes.position;
 g.morphAttributes.position=names.map((name,n)=>{
 const b=a.clone();for(let j=0;j<a.count;j++)b.setXYZ(j,...fn(a.getX(j),a.getY(j),a.getZ(j),n,j));b.name=name;return b});
 o.updateMorphTargets()
 }
 const lips=[];
 function lip(name,c,y,h,w,z,curvature,drop,gap){
 const enamel=name==='Teeth',g=enamel?portrait91.geometry('Enamel').clone():new T.PlaneGeometry(2,2,32,6),o=mesh(head,g,enamel?portrait91.coat(0xfffbf5,.34):fabric(c));o.name=name;
 const a=g.attributes.position;
 function point(x,v,open,smile,round,d){
 const f=Math.sqrt(Math.max(0,1-x*x)),width=w+.019*smile-.044*round;
 return [x*width,y-drop*open+v*f*(h+gap*open)+.005*x+(curvature+.038*smile)*x*x+.009*x*smile,
 z-.052*x*x-.003*v*v+.012*round-.003*open+d]
 }
 const orig=a.clone();
 for(let j=0;j<a.count;j++)a.setXYZ(j,...point(orig.getX(j),orig.getY(j),0,0,0,orig.getZ(j)))
 g.computeVertexNormals();
 g.morphAttributes.position=['Speak','Smile','Round'].map((key,i)=>{
 const b=a.clone();b.name=key;
 for(let j=0;j<a.count;j++)b.setXYZ(j,...point(orig.getX(j),orig.getY(j),+(i===0),+(i===1),+(i===2),orig.getZ(j)))
 return b});
 o.updateMorphTargets();lips.push(o);return o
 }
 const mouth=lip('Mouth',0x592129,-.263,.011,.137,.385,.014,.038,.057),
 teeth=lip('Teeth',0xfff4df,-.258,.004,.116,.391,.011,-.004,.017),
 tongue=lip('Tongue',0xd16c6a,-.269,.001,.079,.39,.005,.071,.011),
 lowerLip=lip('LowerLip',0xc6805b,-.28,.007,.109,.382,.009,.091,.001);
 const sculpture48=ASSET("sculpture-0");
 head.traverse(o=>{
 const rows=sculpture48[o.name];if(!rows)return;
 const geo=o.geometry
 const attrs=rows.map(x=>new T.BufferAttribute(Float32Array.from(decode(x,Int16Array),v=>v/12000),3))
 
 // Resample the sculpted 33 x 7 speech poses on the new enamel crowns.
 if(o.name==='Teeth'){
  const uvw=portrait91.geometry('Enamel').attributes.position
  for(const [i,source] of attrs.entries()){
   const dst=uvw.clone(),p=source.array
   for(let j=0;j<uvw.count;j++){
    const x=16*(1+uvw.getX(j)),y=3*(1-uvw.getY(j)),a=Math.min(31,Math.floor(x)),b=Math.min(5,Math.floor(y))
    const u=x-a,v=y-b
    for(let c=0;c<3;c++){
     const n=3*(b*33+a)+c
     dst.array[3*j+c]=(1-v)*((1-u)*p[n]+u*p[n+3])+v*((1-u)*p[n+99]+u*p[n+102])+(c===2?uvw.getZ(j):0)
    }
   }
   attrs[i]=dst
  }
 }
 geo.setAttribute('position',attrs.shift());geo.morphAttributes.position=attrs;geo.morphTargetsRelative=false
 geo.computeVertexNormals();o.updateMorphTargets()
 if(o.name==='B45_Head_skin'){
 const mat=dermis.clone();mat.roughness=.76
 const old=dermis.onBeforeCompile
 mat.customProgramCacheKey=()=> 'portrait48'
 mat.onBeforeCompile=(sh,r)=>{
 old.call(mat,sh,r)
 sh.vertexShader='varying vec3 pore48;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npore48=position;')
 sh.fragmentShader='varying vec3 pore48;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec3 cell48=floor(pore48*237.);float grain48=fract(sin(dot(cell48,vec3(27.71,57.13,43.32)))*4237.21)-.5;float fade48=1.-smoothstep(.0015,.005,length(fwidth(pore48)));diffuseColor.rgb*=1.+grain48*fade48*(.045+.115*(1.-smoothstep(-.45,-.29,pore48.y)));')
 };o.material=mat
 }
 })

 return {body,head,legs,hands,knees,eyes,mouth,teeth,tails,spine}






























}

 // Blender 4.5 action curves. Each unit of course distance is one authored frame.
 const shoePath45=[[-0.01687416434288025,1.3241573572158813,1.0322502851486206],[-0.027022138237953186,1.365635633468628,1.0312066078186035],[-0.03326995670795441,1.4015262126922607,1.0300612449645996],[-0.038526639342308044,1.4319801330566406,1.0293880701065063],[-0.04299575835466385,1.4575409889221191,1.0293906927108765],[-0.04688385874032974,1.478742003440857,1.0301785469055176],[-0.05039714276790619,1.4960955381393433,1.0317811965942383],[-0.05374247580766678,1.5100947618484497,1.0341598987579346],[-0.05712628364562988,1.5212085247039795,1.037218689918518],[-0.060756340622901917,1.5298837423324585,1.0408118963241577],[-0.06483833491802216,1.5365490913391113,1.0447494983673096],[-0.06315786391496658,1.540842890739441,1.0490981340408325],[-0.04791301488876343,1.5424169301986694,1.0561778545379639],[-0.016582384705543518,1.5417437553405762,1.0687841176986694],[0.034457795321941376,1.539408564567566,1.0889726877212524],[0.1108919233083725,1.53626549243927,1.1174339056015015],[0.22143909335136414,1.533583402633667,1.152143955230713],[0.36149469017982483,1.5364669561386108,1.2049072980880737],[0.5126898884773254,1.573848009109497,1.32329523563385],[0.6742657423019409,1.7244889736175537,1.5492459535598755],[0.8514894843101501,2.1269304752349854,1.8229697942733765],[1.0173962116241455,2.720334768295288,1.894928216934204],[1.0582770109176636,3.1074328422546387,1.7969670295715332],[1.0428287982940674,3.095817804336548,1.7885669469833374],[1.0423442125320435,3.0667834281921387,1.771468162536621],[1.0507951974868774,3.026066541671753,1.748874306678772],[1.0620774030685425,2.979273557662964,1.7242971658706665],[1.0714796781539917,2.9284329414367676,1.7017691135406494],[1.0796253681182861,2.8612306118011475,1.6853246688842773],[1.0878546237945557,2.7612438201904297,1.677010178565979],[1.0957876443862915,2.611218214035034,1.6745837926864624],[1.0998564958572388,2.3940162658691406,1.6676353216171265],[1.0918222665786743,2.0974738597869873,1.632473349571228],[1.05365788936615,1.7278250455856323,1.530819058418274],[0.9746453166007996,1.3641194105148315,1.344258427619934],[0.8739053010940552,1.093734622001648,1.1229087114334106],[0.7839956283569336,0.9383268356323242,0.9644257426261902],[0.7147557735443115,0.8476194739341736,0.8786793947219849],[0.6566787362098694,0.7810153961181641,0.8083863258361816],[0.6078252196311951,0.7305392026901245,0.7513283491134644],[0.566261351108551,0.6902865171432495,0.7038508057594299],[0.5303451418876648,0.6559805870056152,0.661443829536438],[0.4988310635089874,0.6245937347412109,0.6190496683120728],[0.47088488936424255,0.5941130518913269,0.5712116956710815],[0.4460574686527252,0.5635064840316772,0.5121607184410095]].map(p=>V(...p));





 const performance45=ASSET("kick-0")
 function sample45(z,key){
 const values=performance45[key],x=clamp(z-1900,0,599),j=Math.floor(x)
 return values[j]+(values[Math.min(599,j+1)]-values[j])*(x-j)
 }
 const focus44=V(),skin44=[],shine44=new T.MeshBasicMaterial({color:0xfff98a,side:T.DoubleSide})
 const dissolve69={phase69:{value:0},clock69:{value:0},intoLight69:{value:new T.Matrix4()}}
 // The same light front crosses all costume and face meshes, including morph targets.
 shine44.onBeforeCompile=sh=>{
   Object.assign(sh.uniforms,dissolve69)
   sh.vertexShader='varying vec3 local69; uniform mat4 intoLight69;\n'+sh.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      local69=(intoLight69*modelMatrix*vec4(transformed,1.)).xyz;
   `)
   sh.fragmentShader='varying vec3 local69; uniform float phase69, clock69;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 grid=local69*vec3(5.,21.,6.);
      float key=dot(floor(grid),vec3(.1031,.13987,.231));
      float cell=fract(sin(key*73.31)*421.46);
      float drift=sin(local69.y*17.+clock69*5.+local69.x*3.);
      float bar=pow(.5+.5*sin(38.*local69.y-8.*clock69+.34*drift),7.);
      float d=abs(local69.y-2.67)*.232+.22*length(local69.xz)+.21*cell+.059*drift;
      float edge=1.32-1.35*phase69-d;
      if(edge<-.038)discard;
      vec3 N=normalize(cross(dFdx(local69),dFdy(local69)));
      float shade=abs(dot(N,normalize(vec3(.36,.78,.58))));
      float white=smoothstep(.3,.88,.71*shade+.32*cell+.26*bar);
      outgoingLight=mix(vec3(.98,.39,.004),vec3(1.58,1.16,.18),white);
      outgoingLight+=vec3(.77,.8,.79)*(bar*.56+1.-smoothstep(.0,.14,edge));
      #include <opaque_fragment>`)
 }
 function restore44(){for(const [o,m] of skin44)o.material=m;skin44.length=0}
 const kiz=goldFigure(rider),torso=kiz.body,legs=kiz.legs;
 // Blender object action, 30 fps. Fixed local offsets link the arms; sleeves follow the sampled joints.
 const heelSamples69=[],goldAct70=acting70.light(rider);
 const play46=(()=>{
 const nodes=[],rot=[0,1,2,3,4,7,19,22,23,24,25,28,30,32,34,36,38,41,44,45,46,47,50,52,54,56,58,60,67,68,69,75,76,77],morph=[5,6,8,9,10,11,15,16,17,18],pos=[25,47,0,22,44,30,32,34,36,38]
 rider.getObjectByName('Hips').traverse(o=>{if(!o.isSprite&&!o.isLight&&!o.name.startsWith('Hair Detail '))nodes.push(o)})
let data;const stride=198;stream128.bind("motion",b=>data=new Int16Array(b))
 const q=new T.Quaternion(),m=V(),w=V()
 
 
 const tooth94=kiz.teeth.material
 tooth94.roughness=.51
 tooth94.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight*=vec3(.92,.887,.845)/(1.+.34*max(0.,dot(outgoingLight,vec3(.21,.72,.07))-.45));
   #include <opaque_fragment>`)
 }
 const speech93=nodes.filter(o=>['Mouth','Tongue','Teeth','LowerLip','B45_Head_skin','B45_Head_paint'].includes(o.name))
 const lashes70=nodes.filter(o=>o.morphTargetDictionary?.Blink!==undefined)
 const oral98=portrait98.oral(kiz.head,speech93.filter(o=>!o.name.startsWith('B45_')),'Light',-.264,.394,.138)
 const lids98=kiz.eyes.map(e=>portrait98.margin(e,.118,.001))
 const mouth98=kiz.mouth.morphTargetInfluences
 for(let o of kiz.hands){
 o.top.add(o.joint,o.lower);o.lower.add(o.hand)
 o.top.position.set(0,0,0);o.joint.position.set(0,-o.a,0);o.lower.position.set(0,-o.a-o.b/2,0);o.hand.position.set(0,-o.b/2,0)
 }
 return z=>{if(!data)return;
 anatomy95.drive(torso,'Light',.92*pass35(z,2280,2327,2342,2358)+.81*pass35(z,2490,2541,2730,2800)+.64*pass35(z,2994,3016,3038,3046)+.93*pass35(z,3050,3087,3102,3116),bellRide(z-2343,3)+bellRide(z-2893,4)+bellRide(z-3101,4),time,legs)
goldAct70(z,time);const source99=z-1790
 // Delay the surrender until the speaker finishes. Read the original fixed-length joint action.
 const t=clamp(source99-12.8*pass35(z,3090,3120,3170,3245),0,1635),j=Math.floor(t),f=t-j
 let x=j*stride,y=Math.min(j+1,1635)*stride
 const next=()=>((1-f)*data[x++]+f*data[y++])*.0001
 for(const i of pos)nodes[i].position.set(next(),next(),next());skin96.lift(torso)
 for(const i of rot){
 nodes[i].quaternion.fromArray(data,x).normalize().slerp(q.fromArray(data,y).normalize(),f)
 x+=4;y+=4
 }
 for(const i of morph){
 const v=nodes[i].morphTargetInfluences
 for(let k=0;k<(nodes[i].userData.original70??v.length);k++)v[k]=next()
 }
 // A quick reflex blink leads the guard. The startled lids lift before the reply.
 
 const acting93=pass35(z,2997,3020,3102,3148)
 if(acting93>0){
  for(const o of speech93){
   const arr=o.morphTargetInfluences
   if(!arr)continue
   const open=arr[0],dim=.39*hill((open-.18)/.67)*acting93
   arr[0]=open*(1.-dim)
   const smile=o.name.startsWith('B45_Head')?3:1
   arr[smile]*=1-(.24+.22*clamp(open))*acting93
  }
 }
 
 const voice98=portrait98.speech(activeVoice)
 let open98=mouth98[0],wide98=mouth98[1],round98=mouth98[2]
 const line98=activeVoice===16?(pass35(audioEl.currentTime,.24,.38,2.79,2.95)+pass35(audioEl.currentTime,7.12,7.23,10.51,10.7)):[4,5,6,14].includes(activeVoice)?1:0
 if(voice98&&[6,14,16].includes(activeVoice)){
  const alpha=.98
  open98=portrait98.limit(open98*(1-alpha)+(.89*voice98[0]+.12*voice98[1])*alpha*line98)
  wide98=.29*wide98+.64*voice98[1]*line98
  round98=.06*round98+.94*voice98[2]*line98
  for(const o of speech93)if(o.name.startsWith('B45_'))o.morphTargetInfluences[0]=open98
 }
 
 if([4,5,7].includes(activeVoice)){
  open98=wide98=round98=0;for(const o of speech93)if(o.name.startsWith('B45_Head'))o.morphTargetInfluences[0]=open98
 }
 const beat99=(z-2921)/30
 const listen99=pass35(beat99,4.01,4.3,7.75,8.35),yield99=pass35(beat99,7.64,8.31,11.3,11.97)
 const lift99=bellRide(beat99-8.36,.34)+.48*bellRide(beat99-9.64,.25)
 for(const o of speech93)if(o.name.startsWith('B45_Head')){
  const v=o.morphTargetInfluences
  v[1]=clamp(v[1]+.28*listen99-.12*yield99+(regular107()?.22*ride107.tension("Light"):0))
  v[2]=clamp(v[2]+.46*lift99+.18*yield99)
  v[3]=clamp(v[3]*(1-.53*listen99)+.14*yield99-.15*round98)
 }
 oral98(open98,wide98+.16*yield99-.17*round98,round98,.26*listen99)
 const flinch70=.78*bellRide(z-2893,2.15)+.67*bellRide(z-2343,1.64)+.75*bellRide(z-3049,1.75)
 const stare70=pass35(z,3052,3059,3087,3123)
 for(let o of lashes70){
  const a=o.morphTargetInfluences,d=o.morphTargetDictionary
  a[d.Blink]=Math.max(a[d.Blink],flinch70,blink92(time,.48)*(1-.55*stare70),.9*bellRide(beat99-7.79,.066),.43*bellRide(beat99-4.18,.064))
  a[d.Widen]=clamp(a[d.Widen]+.28*lift99+.08*listen99)
  a[d.Widen]=clamp(a[d.Widen]+.24*stare70)*(1-a[d.Blink])
  if(o.userData.x87!==undefined){
   const free=(1-a[d.Blink])*(1-.78*stare70)
   o.position.x=o.userData.x87+.009*scan92(time+.31)*free
   o.position.y=.0028*sin(time*1.86)*free+.0016
  }
 }
 for(let i=0;i<2;i++){
  const e=kiz.eyes[i],o=e.children.find(x=>x.name.startsWith('B45_Eye'))
  if(!o)continue
  const a=o.morphTargetInfluences
  lids98[i](a[0],a[1])
  for(const p of e.children)if(p.name.startsWith('B45_Pupil'))p.visible=a[0]<.86
 }
 for(const o of kiz.hands){
 // Separate the resting fingers from a straight index during the beam, then soften the raised palms.
 const hold93=pass35(z,3150,3180,3257,3289),strike93=pass35(z,2220,2297,2337,2353)+pass35(z,2570,2623,2705,2751)
 const beam93=pass35(z,1904,1940,1991,2025)+pass35(z,2520,2584,2749,2780)+pass35(z,2949,2995,3050,3067)+pass35(z,3107,3136,3421,3440)
 gesture93.drive(o.hand,.29+.34*strike93+.15*beam93-.22*hold93,hold93,z*.038,clamp(beam93))
 m.copy(o.joint.position).applyQuaternion(o.top.quaternion)
 w.copy(o.hand.position).applyQuaternion(o.lower.quaternion).add(o.lower.position).applyQuaternion(o.top.quaternion)
 o.skinChain(m,w)
 }
 }
 })()

 makeMarco66=p=>duelFigure(p,false);
 const phoenix=group(guardian),marco=duelFigure(phoenix,false),skyAct70=acting70.blue(marco),blue69=combust69(phoenix);blue69.heat.value=-1;syncBlue69=()=>blue69.inv.value.copy(phoenix.matrixWorld).invert();
 // Let the human form finish the line before the shield unfurls.
 const close131=new T.PerspectiveCamera()
 function portrait131(s){
  if(!regular107())return 0
  return pass35(s,2671,2697,2724,2742)+pass35(s,2842,2867,2881,2892)
 }
 marcoShot131=s=>{
  const w=portrait131(s)
  wingMat.uniforms.clear131.value.w=0
  if(w<=0||!guardian.visible)return
  const second=s>2800, f=hill((s-(second?2842:2671))/(second?50:71))
  const center=marco.head.localToWorld(V(0,-.063,.16))
  wingMat.uniforms.clear131.value.set(center.x,center.y,center.z,w)
  const eye=marco.head.localToWorld(V((second?-.27:.27)*(1-.86*f),.018,2.17+.25*f))
  const line=eye.sub(center),base=cam.position.clone().sub(center)
  const d=line.length(),dist=base.length()
  const axis=base.clone().cross(line).normalize()
  const dir=base.normalize().applyAxisAngle(axis,base.angleTo(line)*w)
  cam.position.copy(center).addScaledVector(dir,dist*Math.pow(d/dist,w))
  close131.position.copy(cam.position)
  close131.up.set(0,1,0)
  if(second)close131.up.lerp(V(0,1,0).transformDirection(marco.head.matrixWorld),.84)
  close131.lookAt(center)
  close131.rotateZ((second?-.08:.036)*(1-f))
  cam.quaternion.slerp(close131.quaternion,w)
  cam.fov+=(39+13*hill((1.1-cam.aspect)/.62)-cam.fov)*w
  cam.updateProjectionMatrix()
 }
 phoenix.position.set(0,-4.65,0);phoenix.scale.setScalar(2.01);

 // A single indexed mesh per wing. Distances along a quill delay the stroke and recoil.
 // A fixed deck, with the marksman and the weapon in ship coordinates.
 const ship=fleet.find(b=>b.z===3130&&b.k===-1).boat;
 const hull71=ship.clone(true);const marksman=part(ship,4.8,9.31,12),coat=group(marksman);
 marksman.scale.setScalar(3.16);
 function buildBeckman(){
 const mat=(color,roughness=.72,metalness=0,emissive=0)=>new T.MeshStandardMaterial({color,roughness,metalness,emissive,side:T.DoubleSide});
 const hide=mat(0xc58b61,.63,0,0x492816),ink=mat(0x171722),pants=mat(0xcfc0a8),iron=mat(0x444954,.37,.65),steel=mat(0xc6c8ba,.38,.61),wood=mat(0x562e23),scar=mat(0x673828),silver=mat(0x909a93,.54,.11,0x191c20),sclera=mat(0xffe7b8,.43,0,0x544636);
 function lathe(host,m,rows,depth=.74){let obj=mesh(host,new T.LatheGeometry(rows.map(([y,r])=>new T.Vector2(r,y)),36),m);obj.scale.z=depth;return obj}
 function cord(host,m,r,pts){return mesh(host,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),14,r,6),m)}
 const fabric=document.createElement('canvas');fabric.width=fabric.height=512;
 const c=fabric.getContext('2d');c.fillStyle='#2c254b';c.fillRect(0,0,512,512);
 for(let j=-1;j<5;j++)for(let i=-1;i<5;i++){
 c.beginPath();for(let k=0;k<97;k++){
 let angle=k*.103+i*1.53+j*.6,r=3+k*.88;
 c.lineTo(i*128+64+r*cos(angle),j*128+64+r*sin(angle))}
 c.strokeStyle='#aaa4c5';c.lineWidth=9;c.stroke()}
 let tex=new T.CanvasTexture(fabric);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(1.82,1.56);tex.colorSpace=T.SRGBColorSpace;
 let cloak=mat(0xffffff);cloak.map=tex;
 let cape=mesh(coat,new T.PlaneGeometry(1,1,24,22),cloak),cp=cape.geometry.attributes.position;
 for(let i=0;i<cp.count;i++){let x=cp.getX(i)*2,u=.5-cp.getY(i);cp.setXYZ(i,x*(1.04+u*.79),4.28-u*3.68-.29*x*x,-.49-u*.95+.18*sin(13*x)+x*x*.46)}
 cape.geometry.computeVertexNormals();
 const torso=part(marksman,0,2.25,0);
 const sash=mat(0x8b2939);
 for(let j=0;j<3;j++)lathe(torso,sash,[[-.25+j*.084,.578],[-.145+j*.084,.585]]).rotation.z=.12+j*.039;
 cord(torso,sash,.094,[[.39,-.056,.372],[.494,-.39,.348],[.59,-1.036,.355],[.479,-1.284,.28]]);
 const rim=mat(0xc4bda8,.38,.53,0x261a0e),accent=mat(0x373241,.49,.31),shadow=mat(0x87452d,.79),litSkin=mat(0xcb9369,.68,0x0,0x492b19);
 const high=mat(0xc6cbc5,.51,.03,0x161b1d),low=mat(0x414e53,.65,.04);
 const baseCP=cp.array.slice();
 function tapered(host,m,pts,r,w){
 const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),16,1,7);
 const pos=g.attributes.position;
 for(let j=0;j<=16;j++)for(let u=0;u<=7;u++){
 let i=j*8+u,v=g.parameters.path.getPointAt(j/16),n=V().fromBufferAttribute(pos,i).sub(v);
 n.multiplyScalar(r*(.08+.92*Math.pow(1-j/16,.56)));n.y*=w;n.add(v);pos.setXYZ(i,n.x,n.y,n.z)}
 g.computeVertexNormals();return mesh(host,g,m)}
 const tshirt=mat(0x100d19,.86);
 for(let k of [-1,1]){
 cord(torso,tshirt,.051,[[0,.849,.59],[k*.182,1.09,.677],[k*.316,1.36,.627],[k*.261,1.5,.31]]);
 cord(torso,accent,.016,[[k*.03,.756,.492],[k*.281,1.12,.568],[k*.384,1.44,.371]]);
 for(let j=0;j<3;j++)cord(torso,tshirt,.024,[[k*.61,.38+j*.138,.16],[k*.441,.393+j*.124,.349],[k*.018,.22+j*.17,.419]]);
 for(let j=0;j<3;j++)bar(torso,rim,[k*(.16+.16*j),.058,.407-j*.039],[k*(.17+.16*j),.061,.438-j*.04],.03)}
 
sc34('BeckmanVest',lathe(torso,ink,[[-.26,.51],[0,.54],[.18,.55],[.72,.72],[1.13,.86],[1.37,.79],[1.5,.31]]));
 lathe(torso,wood,[[0,.56],[.105,.57]]);
 const chestGeo=new T.BufferGeometry();
 chestGeo.setAttribute('position',new T.Float32BufferAttribute([0,.857,.59,-.169,1.075,.677,-.318,1.353,.599,-.248,1.503,.311,.248,1.503,.311,.318,1.353,.599,.169,1.075,.677,0,1.217,.698],3));
 chestGeo.setIndex([0,7,1,1,7,2,2,7,3,3,7,4,4,7,5,5,7,6,6,7,0]);chestGeo.computeVertexNormals();mesh(torso,chestGeo,hide);
 const neck=lathe(torso,hide,[[1.17,.243],[1.237,.28],[1.35,.284],[1.44,.26],[1.573,.221],[1.744,.23]],.82);neck.position.z=.036;
 const panel=new T.PlaneGeometry(1,1,14,13),pnl=panel.attributes.position;
 for(let i=0;i<pnl.count;i++){
 let u=pnl.getX(i)*2,v=pnl.getY(i)+.5;
 pnl.setXYZ(i,u*(.04+.265*hill(v/.65)-.104*hill((v-.68)/.32)),.919+v*.74,.649+.055*sin(PI*v)-.059*u*u-.514*hill((v-.57)/.43))}
 panel.computeVertexNormals();mesh(torso,panel,hide);
 
 for(let k of [-1,1]){
 cord(torso,shadow,.009,[[0,1.201,.702],[k*.106,1.26,.648],[k*.223,1.313,.618]]);
 ell(torso,ink,k*.719,1.029,.003,.303,.304,.295)}
 for(let j=0;j<3;j++){let y=2.23-.081*j;cord(marksman,wood,.026,[[-.493,y,.176],[0,y-.025,.437],[.493,y,.176]])}
 
 bar(torso,hide,[0,1.21,0],[0,1.89,.01],.291,.262);
 const head=part(torso,0,2.02,.06);head.name="Head";head.scale.set(.89,.94,.914);
  const stock92=ASSET("captain-0")
 function part92(id,roughness){
  const [coords,idx,colors,shapes]=stock92[id]
  const arr=(s,c)=>new c(decode127(s).buffer)
  const pos=s=>new T.BufferAttribute(Float32Array.from(arr(s,Int16Array),x=>x/16000),3)
  const g=new T.BufferGeometry()
  g.setAttribute('position',pos(coords))
  g.setAttribute('color',new T.BufferAttribute(arr(colors,Uint8Array),3,true))
  g.setIndex(new T.BufferAttribute(arr(idx,Uint16Array),1))
  g.morphAttributes.position=shapes.map(pos)
  g.computeVertexNormals()
  const o=mesh(head,g,portrait91.coat(0xffffff,roughness));o.name='Ben '+id
  return o
 }
 const visage92=part92('Captain',.64),silver92=part92('Silver',.52);optics97.locks(silver92,.032)
 surface90(visage92,1)
 const crown92=ell(head,silver,0,.426,-.099,.431,.266,.439)
 ell(head,low,0,.182,-.292,.409,.441,.402)
 const eyes=[],brows=[];
 {
  const skin=visage92.material,base=skin.onBeforeCompile,token=skin.customProgramCacheKey()
  skin.customProgramCacheKey=()=>token+'Ben92'
  skin.onBeforeCompile=function(sh,ctx){
   base.call(this,sh,ctx)
   sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
    float b92=smoothstep(.207,.381,-rest90.y+.126*abs(rest90.x))*smoothstep(.04,.21,rest90.z);
    vec2 beard92=vec2(rest90.x,rest90.y+.44*abs(rest90.x)*abs(rest90.x));
    float grain92=tissue90(beard92*vec2(194.,112.));
    float whisker92=smoothstep(.087,.29,grain92)*(1.-smoothstep(.002,.008,length(fwidth(beard92))));
    float cheek92=length((vec2(abs(rest90.x),rest90.y)-vec2(.196,-.088))*vec2(8.6,13.1));
    outgoingLight+=vec3(.124,.064,.032)*exp(-cheek92*cheek92)*smoothstep(.08,.29,rest90.z);
    outgoingLight*=1.-b92*(.44*whisker92+.084);
    #include <opaque_fragment>`)
  }
 }
for(let k of [-1,1]){
 let leg=part(marksman,.27*k,2.16,0);leg.rotation.z=k*.136;leg.name='Thigh'+(k>0?'.L':'.R');
sc34('BeckmanLeg',lathe(leg,pants,[[-1.13,.233],[-.99,.282],[-.86,.246],[-.76,.296],[-.37,.314],[.11,.289]]));
 const boot=part(leg,0,-1.01,0);boot.name='Shin'+(k>0?'.L':'.R');
 lathe(boot,pants,[[-.654,.241],[-.503,.29],[-.46,.265],[-.31,.306],[-.17,.252],[.023,.265],[.102,.223]]);
 lathe(boot,ink,[[-1.07,.178],[-.972,.192],[-.90,.174],[-.778,.204],[-.537,.226],[-.493,.255],[-.477,.244]]);
 ell(boot,ink,0,-1.011,.155,.197,.148,.387);
 let collar=ell(torso,cloak,k*.826,1.46,-.29,.444,.683,.517);collar.rotation.z=-k*.44;
 ell(head,hide,k*.413,-.005,.009,.089,.153,.062);
 ell(head,scar,k*.454,.015,.049,.028,.081,.014);
 mesh(head,new T.TorusGeometry(.061,.012,6,21),metal,k*.446,-.14,.035);
 let orbit=part(head,k*.182,.064,.346);orbit.rotation.y=k*.445;orbit.rotation.z=k*.14;eyes.push(orbit);
 
 const white92=new T.PlaneGeometry(2,2,22,8),pa92=white92.attributes.position
 for(let j=0;j<pa92.count;j++){
  let x=pa92.getX(j),y=pa92.getY(j),a=Math.max(0,1-x*x)
  pa92.setXYZ(j,.117*x,.027*y*(a**.67),.018+.025*a-.006*y*y)
 }
 white92.computeVertexNormals()
 
 const tear97=sclera.clone()
 tear97.customProgramCacheKey=()=>'lowerLid97'
 tear97.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 liquid97;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nliquid97=uv;')
  sh.fragmentShader='varying vec2 liquid97;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 film97=liquid97-vec2(.47+.28*normalize(vViewPosition).x,.115);
    outgoingLight*=vec3(.89,.924,.98)*(1.-.26*smoothstep(.51,1.,liquid97.y));
    outgoingLight+=vec3(.38,.45,.54)*exp(-dot(film97*vec2(24.,455.),film97));
    #include <opaque_fragment>`)
 }
 mesh(orbit,white92,tear97)
 mesh(orbit,portrait91.geometry('Iris'),portrait91.eye(),-.011*k,0,.041).scale.set(.019,.022,.008)
 ell(orbit,sclera,-.011*k-.006,.006,.05,.0037,.004,.002)
 const rim92=[[-.117,0,.017],[-.052,.019,.04],[.022,.022,.041],[.082,.017,.03],[.117,0,.017]]
 cord(orbit,ink,.0068,rim92)
 cord(orbit,scar,.0045,rim92.map(([x,y,z])=>[x,-1.22*y,z]))
 cord(orbit,hide,.009,rim92.map(([x,y,z])=>[x,-1.23*y-.009,z-.006]))
 cord(orbit,shadow,.005,rim92.map(([x,y,z])=>[x*1.04,1.29*y+.011,z-.004]))
 cord(orbit,scar,.003,rim92.map(([x,y,z])=>[x*.94,-1.06*y-.025,z-.014]))
 const brow=part(head,0,.16,0)
 cord(brow,ink,.013,[[.053*k,-.036,.428],[.154*k,.007,.409],[.24*k,.038,.354],[.314*k,.031,.292]])
 brows.push(brow)
 
 }
 const lip=ell(head,mat(0x361819),0,-.256,.354,.15,.024,.023)
 const enamel=portrait91.geometry('Enamel').clone(),ev=enamel.attributes.position
 for(let j=0;j<ev.count;j++){
   const x=ev.getX(j),y=ev.getY(j)
   ev.setXYZ(j,x,y*Math.sqrt(Math.max(.01,1-x*x)),-.013*x*x+ev.getZ(j))
 }
 enamel.computeVertexNormals()
 const teeth=mesh(head,enamel,portrait91.coat(0xfff5e3,.35),0,-.25,.379)
 teeth.scale.set(.123,.012,1)
 const butt=part(head,-.126,-.251,.371);bar(butt,sclera,[0,0,0],[-.361,-.044,.156],.022);
 ell(butt,mat(0xfa6b21,.6,0,0xff3104),-.361,-.044,.155,.021,.023,.022);
 for(let j=0;j<8;j++){
 let stripe=box(ship,0xd0b480,5.9,9.36,3+2*j,2.7,.11,.049)}
 for(let j=0;j<9;j++)tube(ship,0x323946,.069,.079,1.33,7.18,9.93,1+2.15*j);
 for(let y of [9.91,10.51])bar(ship,steel,[7.18,y,1],[7.18,y,18.2],.057);
 const ember=flare(butt,-.361,-.044,.169,0xff5807,.133,.128);
 const wisp=Array.from({length:6},(_,j)=>{let o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,color:0xb7c5cc,transparent:true,depthWrite:false}));butt.add(o);return o});
 const lowSocket=part(torso,.82,1.176,0),rest=armChain(lowSocket,hide,.82,.807,.226,'Beckman.L');
 const resting=rest.wrist;
 ell(resting,hide,0,-.05,.036,.135,.186,.151);
 const pivot=part(torso,-.739,1.061,0);
 torso.name='Chest';pivot.name='Shoulder.R';lowSocket.name='Shoulder.L';
 const aim=armChain(pivot,hide,.902,.846,.243,'Beckman.R');
 const grip=aim.wrist;grip.name='RifleGrip';ell(grip,hide,0,-.051,.039,.155,.176,.195);
 const gun=part(grip,0,.061,.01);gun.name='Rifle';
 function alignWeapon(kick=0,carry=false){
 gun.rotation.set(carry?.072:0,carry?1.39:0,0,'YXZ');
 aim.reach(carry?V(-.53,.295,.739):V(.084,.064,1.699-.165*kick),carry?V(-.218,-.83,.06):V(-.34,-.48,.865));
 rest.reach(V(.019,-1.561,.063+.055*sin(time*2)),V(.195,-.749,-.36))}
 alignWeapon();
 ell(gun,wood,0,-.087,-.49,.129,.133,.56);
 bar(gun,wood,[0,0,-.38],[0,0,1.64],.142,.083);
 bar(gun,iron,[0,.116,-.19],[0,.116,2.24],.135,.097);
 for(let z of [-.172,.356,1.04,1.611,2.15,2.235])bar(gun,steel,[0,.116,z-.036],[0,.116,z],.134,.134);
 ell(gun,ink,0,.116,2.247,.092,.092,.012);
 mesh(gun,new T.TorusGeometry(.137,.019,6,18),metal,0,-.151,.203).rotation.y=1.57;
 for(let j=0;j<4;j++)ell(gun,hide,.11,-.066-j*.065,.084,.089,.047,.137);
 for(let k of [-1,1])cord(gun,steel,.017,[[k*.126,.053,-.83],[k*.14,.088,-.386],[k*.14,-.09,-.29],[k*.14,-.06,-.513]]);
 for(let k of [-1,1]){
 for(let j=0;j<3;j++){
 const path=[];
 for(let i=0;i<19;i++){let a=i*.34,r=.078*(1-i/23);path.push([k*.134,-.021+sin(a)*r,.123+j*.222+cos(a)*r])}
 cord(gun,rim,.009,path)}
 cord(gun,rim,.021,[[k*.091,.114,.322],[k*.132,.076,.67],[k*.109,.077,1.22],[k*.093,.071,1.59]]);
 for(let j=0;j<5;j++)ell(gun,rim,k*.109,.137,.462+j*.322,.016,.016,.019)}
 for(let z of [.152,.371,1.586,2.174])bar(gun,rim,[0,.116,z-.015],[0,.116,z],.138,.138);
 bar(gun,iron,[0,.216,2.058],[0,.296,2.058],.036,.016);
 ell(gun,hide,-.119,-.044,.163,.065,.077,.145);
 for(let j=0;j<4;j++){
 let f=part(resting,-.091+.068*j,-.13,.119);
 bar(f,hide,[0,0,0],[0,-.147,.019],.043,.039);ell(f,litSkin,0,-.144,.041,.036,.04,.043)}
 
 for(let j=0;j<4;j++){ell(gun,litSkin,-.127,-.062-j*.047,-.008,.054,.045,.101)}
 
 const tension99=t=>pass35(t,3.7,4.1,5.7,6.2);const mouthDrive98=portrait98.oral(head,[lip,teeth],'Marksman',-.254,.388,.145)
 const lids98=eyes.map(e=>portrait98.margin(e,.117,.02))
 return {head,eyes,gun,pivot,torso,alignWeapon,motion:[lip,teeth,...brows],animate(t,voice){
 const bands98=activeVoice===16&&audioEl.currentTime>=4.70&&audioEl.currentTime<=7?portrait98.speech(16):null
 if(activeVoice===16)voice=0;if(bands98)voice=(.96*bands98[0])*pass35(audioEl.currentTime,4.73,4.85,6.79,6.98)
 voice=portrait98.limit(voice)
 mouthDrive98(.64*voice,.35*(bands98?.[1]||0),.92*(bands98?.[2]||0),.25+.31*tension99(t))
 alignWeapon();let tense=hill((t-10.9)/1.08);
 for(let i=0;i<cp.count;i++){
 let u=1-cape.geometry.attributes.uv.getY(i),x=baseCP[i*3];
 cp.setZ(i,baseCP[i*3+2]+u*(.19*sin(x*4-4*time-u*5)-.54*bellRide(t-13.78,.43)))}
 cp.needsUpdate=true;
 ember.material.opacity=.64+.3*sin(t*3);
 for(let [j,o] of wisp.entries()){
 let f=(time*.69+j/6)%1;
 o.position.set(-.361-.16*f+.035*sin(9*f+time*3),-.04+.62*f,.152-.084*f);
 o.material.opacity=.115*sin(PI*f);o.scale.setScalar(.066+.241*f);o.material.rotation=2*f+time*.63}
 
 const lift=hill((t-1.75)/1.97),tight=hill((t-5.25)/.67);
 anatomy95.drive(torso,'Marksman',.46*lift+.55*tense+.23*voice,bellRide(t-13.78,.28),t)
torso.rotation.x=.035+.043*lift;head.rotation.set(.019+.06*tight-.045*voice+.058*tense,-.052-.023*sin(t*1.72),-.044);
 pivot.rotation.x=.88*(1-lift)-.038+.004*sin(3*t);
 pivot.rotation.y=.097+.16*(1-lift);cape.rotation.x=.018*sin(time*3);
 lip.scale.y=.022+.069*voice;lip.position.y=-.254-.031*voice;teeth.position.y=-.249-.009*voice;butt.rotation.z=.117*voice;
 
 const shut=bellRide(t-3.67,.062)+(regular107()?.62*bellRide(t-14.68,.074):0)+bellRide(t-10.03,.072)+bellRide(t-14.68,.089)
 for(let [j,o] of eyes.entries()){
  o.scale.y=(1-.212*tight-.15*tense)*(1-.94*shut)
  lids98[j](1-o.scale.y)
  o.children[1].visible=o.children[2].visible=o.scale.y>.14
  o.children[1].scale.y=.022/Math.max(.52,o.scale.y)
  o.children[1].position.x=(j?-.011:.011)+.008*Math.sin(.87*t)-.012*tight+.008*tense
  o.children[2].position.x=o.children[1].position.x-.006
 }
 const recoil92=bellRide(t-14.77,.22)
 const frame92=visage92.morphTargetInfluences
 frame92[0]=voice;frame92[1]=.24*lift+.58*tight;frame92[2]=.27*tense+.61*recoil92
 const hair92=silver92.morphTargetInfluences
 hair92[0]=.17+.09*sin(t*2.29)+.62*recoil92
 hair92[1]=.33*sin(t*2.63)+.12*sin(t*5.21)+.34*recoil92
 lip.position.z=.356-.004*voice
 teeth.position.z=.385-.003*voice
 teeth.scale.y=.010+.012*voice
 butt.position.y=-.251-.012*voice
 
 for(const [j,b] of brows.entries())b.position.y=.16-.017*tight-.011*tense-(j?.007:.003)*tension99(t)+.003*voice;
 }}
 }
 // Both attacks originate on the animated rigs. All coordinates below are in world space.
 const showdown=group(world),goldTone=new T.Color(0xfffc68),redTone=new T.Color(0xff192a);
 const aura=flare(showdown,0,0,0,0xff0010,1,1),solar=flare(showdown,0,0,0,0xffed03,1,1);
 const flashCore=flare(showdown,0,0,0,0xfff5b9,1,1),redHot=flare(showdown,0,0,0,0xff0917,1,1);
 const shadowBolt=mesh(showdown,ball,new T.MeshBasicMaterial({color:0x66000e}));
 const lensArc=mesh(showdown,new T.TorusGeometry(1,.021,6,96),new T.MeshBasicMaterial({color:0xffea83,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  // Turbulent plasma shells advect from the contact toward the rider.
 const eruption=new T.ShaderMaterial({
 uniforms:{grain:{value:grain},age:{value:0}},
 transparent:true,depthWrite:false,side:T.FrontSide,
 vertexShader:`
 varying vec3 v;varying float rim,sideX;
 uniform float age;
 void main(){
 v=normal;sideX=instanceMatrix[3].x;
 vec3 p=position*(1.+.159*sin(9.*v.x+age*5.)*sin(11.*v.y-age*4.)*cos(9.*v.z)+.076*sin(15.*v.x+age*4.)*cos(9.*v.z));
 vec4 view=modelViewMatrix*instanceMatrix*vec4(p,1.);
 rim=max(0.,dot(normalMatrix*v,normalize(-view.xyz)));
 gl_Position=projectionMatrix*view;}`,
 fragmentShader:noiseCode+`
 varying vec3 v;varying float rim,sideX;
 uniform float age;
 void main(){
 vec2 q=vec2(v.x+.5*v.z,v.y-.25*v.z)*3.7+vec2(sideX*8.,-age*3.);
 float f=mist(q+2.8*mist(q*.91+age*.57));
 float heat=clamp(.54+1.53*(f-.35)+rim*.44-.65*age-.023*abs(sideX),0.,1.);
 float alpha=.67*smoothstep(.27,.81,rim*.76+f*1.19-.34)*(1.-smoothstep(.56,1.17,age));
 vec3 coal=mix(vec3(.027,.003,.021),vec3(.12,.019,.033),f);
 vec3 hue=mix(vec3(1.,.008,.018),vec3(1.,.72,.007),smoothstep(-2.,2.,sideX+v.x*4.+f-.5));
 vec3 fire=mix(coal,hue,smoothstep(.25,.62,heat));
 gl_FragColor=vec4(mix(fire,vec3(1.,1.,.77),smoothstep(.61,1.,heat)),alpha);
 #include <colorspace_fragment>
 }`});
 const fireShells=new T.InstancedMesh(new T.SphereGeometry(1,24,16),eruption,17);
 fireShells.frustumCulled=false;showdown.add(fireShells);
 const fireNode=new T.Object3D();
 function shockBloom(t,clash,s){
 let age=t-14.78;
 fireShells.visible=(!flying34||!renderer.capabilities.isWebGL2)&&age>0&&age<1.16;
 if(!fireShells.visible)return;
 eruption.uniforms.age.value=age;
 let spread=hill(age/.86);
 let target=flying34?clash.clone().add(V(0,5,-4)):road(s+12,me.x*.74,4.15);
 fireShells.position.lerpVectors(clash,target,spread);
 for(let j=0;j<17;j++){
 let a=j*2.39996,r=j?(3+8*sin(j*36)**2)*hill(age/.83):0;
 let rad=(j?3.14+1.94*cos(j*4)**2:5.66)*hill((age-.008*(j%7))/.27);
 fireNode.position.set(r*cos(a),r*sin(a)*.7+age*age*4.5,cos(a*3)*r*.58);
 if(flying34&&j>0){
 const curve=broadside42.path(14.99+.41*(j%5)/4)
 curve.sub(fireShells.position)
 const v=hill(age/.47)
 fireNode.position.lerp(curve.add(V(8*cos(a),5*sin(a),5*sin(a))),v)
 rad*=1.23
 }
 fireNode.rotation.set(j+age*.71,a-age*.9,j*3.7);
 fireNode.scale.setScalar(Math.max(.0001,rad));
 fireNode.updateMatrix();fireShells.setMatrixAt(j,fireNode.matrix)}
 fireShells.instanceMatrix.needsUpdate=true;
 }

 let lastBlast=0;
 function crossfire(t,s,tip,muzzle,center,ease,window){
 showdown.visible=true;
 for(let [at,side,kind] of [[12.62,.9,4],[13.6,-1,5],[14.1,0,6],[14.79,0,0]]){
 if(t>=at&&lastBlast<at&&t-at<.35)clashSound(side,kind)}
 lastBlast=t;
 let red=window(12.23,13.52,14.24,14.88),gold=window(11.64,13.41,14.4,14.86);
 const hold=window(14.07,14.24,14.87,15.47),pulse=bellRide(t-14.13,.144),boom=bellRide(t-14.87,.24);
 const mass=hold*(1+.072*sin(t*33)),swell=ease(14.68,15.55);
 const clash=center.clone().add(V(.51*sin(13*t)*hold,-1.1*swell+.26*hold*sin(t*11),.75*swell));
 shockBloom(t,clash,s);
 function haloAt(sprite,p,w,h=w,power=1){sprite.position.copy(p);sprite.scale.set(w,h,1);sprite.material.opacity=power}
 haloAt(aura,muzzle,11*red,9*red,.94);
 haloAt(solar,tip,7*gold,7*gold,.82);
 haloAt(flashCore,clash,5*mass+10*pulse+9*boom,5*mass+10*pulse+9*boom,.65);
 haloAt(redHot,clash,10*mass+17*boom,10*mass+18*boom,.53);
 shadowBolt.position.copy(clash);shadowBolt.scale.setScalar(Math.max(.001,1.01*mass*(1-swell)*(flying34?1-ease(14.66,14.87):1)));
 lensArc.position.copy(clash);lensArc.scale.setScalar(1.1+25*ease(14.12,14.86));lensArc.rotation.set(.21,.46,t);
 lensArc.material.opacity=.89*window(14.1,14.15,14.32,14.86);
 // Curved, branching discharges with continuous noise, a dark spine and a red rim.
 function fork(a,b,w,seed,bend=1,n=8){
 if(w<=.006)return;
 let from=a;
 for(let i=1;i<=n;i++){
 let f=i/n,phase=seed+i*29.3;
 let off=sin(PI*f)*bend;
 let p=a.clone().lerp(b,f).addScaledVector(V(.55*sin(phase*1.47+t*32),sin(phase+t*25)+.46*sin(i*1.8+seed),cos(phase*1.76+t*29)),off);
 let radius=w*(1-.69*f);
 line(from,p,radius,0x360009);
 spark(from,p,radius*4.86,0xff0008);
 if(i===3&&n>5){
 const branch=p.clone().add(V(1.7*cos(seed*9),2.4*sin(seed*7),.8));
 line(p,branch,w*.18,0x990019);spark(p,branch,w*1.57,0xff0011)}
 from=p}
 }
 const sun=tip.clone().lerp(clash,ease(13.32,14.1));
 const rifle=muzzle.clone().lerp(clash,ease(13.59,14.1));
 if(gold>.001){
 line(tip,sun,.27*gold,0xffeb00);line(tip,sun,.13*gold,0xffffbf);
 spark(tip,sun,2.04*gold,0xffeb00);
 for(let j=0;j<5;j++){
 const a=j*1.2566+t*8,d=V(0,sin(a),cos(a)).multiplyScalar(.67*gold);
 line(tip.clone().add(d),sun,.044*gold,0xfff923)}
 }
 if(red>.003){
 for(let j=0;j<7;j++){
 const a=2.4*j+t*3,r=(1.7+.45*(j%4))*red;
 fork(muzzle,muzzle.clone().add(V(-r*(1+.54*sin(a)),r*sin(a),r*cos(a))),.095*red,j,.61,5)}
 fork(muzzle,rifle,.54*red,8,.44*ease(13.59,14.1),11);
 if(t>13.59)for(let j=0;j<4;j++){
 let a=t*9+j*1.57;
 let p=muzzle.clone().lerp(rifle,.58).add(V(0,1.27*sin(a),1.28*cos(a)));
 fork(muzzle,p,.12*red,j,.51,6);fork(p,rifle,.11*red,j+3,.68,5)}
 }
 if(t>13.59&&t<14.87){
  for(let n=0;n<4;n++){
    const angle=t*13+n*1.57
    const bend=V(.38*sin(angle),.77*cos(angle),.85*sin(angle))
    const end=muzzle.clone().lerp(rifle,.65).add(bend)
    line(muzzle,end,.123*red,0xef0215);line(end,rifle,.13*red,0xe40013)
  }
 }
 if(t>=14.09&&t<15.91){
 const burst=ease(14.09,14.58);
 for(let j=0;j<15;j++){
 let a=j*2.39996+t*.28;
 const v=V(cos(a),sin(a),.56*cos(j*9));
 let r=(6+4*sin(j*72)**2)*burst+20*swell;
 let p=clash.clone().addScaledVector(v,r);
 if(j%3)fork(clash,p,(.21+.08*sin(j))*mass*(flying34?1-ease(14.74,14.95):1),j*8,1.38,8);
 else {spark(clash,p,.52*mass,0xffef08);line(clash,p,.092*mass,0xfffe74)}
 }
 for(let j=0;j<118;j++){
 let a=j*2.39996,f=(t-14.1-.003*(j%35)-(j%2?.55:0))/(.74+.34*sin(j*51)**2);
 if(f<=0||f>=1)continue;
 const dir=V(cos(a),sin(a),.93*sin(j*51)+.35);
 let p=clash.clone().addScaledVector(dir,(24+17*sin(j*29)**2)*f);p.y-=f*f*15;
 spark(p,p.clone().addScaledVector(dir,(1-f)*(j%4?2:7)),(.052+.056*(j%3))*(1-f),j%3?0xff0a16:0xfff70a)}
 }
 whiteout=Math.max(whiteout,.14*pulse+.14*boom);
 cam.rotateZ((.011*pulse+.024*boom)*sin(t*62));
 cam.fov+=4*pulse+9*boom;
 if(t>=14.91&&t<16.72){
 const age=t-14.91;
 const head=flying34?broadside42.path(t+.06):road(s+5,me.x,2.26);
 for(let j=0;j<84;j++){
 const f=(age-(j%19)*.032)/(.69+.49*sin(j*3.7)**2);
 if(f<=0||f>=1)continue;
 const a=j*2.39996,r=(1.29+(j%7)*.85)*(.76+f*.62);
 const p=clash.clone().lerp(head,f).add(V(r*cos(a),r*sin(a)+1.3*sin(PI*f),f*f*10));
 spark(p,p.clone().add(V(.21*cos(a),.21*sin(a),-2.51-3*f)),(.082+.072*cos(5*j)**2)*sin(PI*f),cos(a)>0?0xfff200:0xff0819);
 }
 }
  // The plume splits around the climbing flight path, leaving parallax at the edges.
 if(flying34&&t>14.74&&t<16.72){
 const life=window(14.74,15.12,15.78,16.72)
 for(let i=0;i<132;i++){
 const u=(i*.61803+(t-14.74)*(.8+.08*(i%6)))%1
 const ang=i*2.4+.47*t,r=(3+i%13)*(1+.52*u),dt=.7*(1-u)-.14
 const p=broadside42.path(t+dt).add(V(r*cos(ang),r*.53*sin(ang),r*.86*sin(ang)))
 const d=broadside42.path(t+dt-.13).sub(broadside42.path(t+dt)).normalize()
 const end=p.clone().addScaledVector(d,1.5+u*5)
 const w=life*sin(PI*u)*(.018+.016*(i%4))
 spark(p,end,w*2.6,cos(ang)>0?0xffd21e:0xff0715)
 if(i%4===0)line(p,end,w*.32,cos(ang)>0?0xffffca:0xc20420)
 }
 for(let i=0;i<6;i++){
 const a=i*1.047+t*.79,r=7+2*sin(i*4.7+t*7.5)
 const near=broadside42.path(t-.08).add(V(r*cos(a),r*sin(a),r*sin(a)))
 const far=broadside42.path(t+.46).add(V(1.6*r*cos(a+.65),0,1.5*r*sin(a+.65)))
 if(i%2)fork(near,far,.055*life,27*i,1.62,9)
 else spark(near,far,.15*life,0xffef41)
 }
 }

 const waveStart=flying34?14.81:15.38
 if(t>=waveStart&&t<waveStart+.76){
 shockRide(s,t-waveStart,true);
 const progress=hill((t-15.38)/.237);
 for(let j=0;j<fragments.count;j++)fragments.setColorAt(j,cos(j*2.39996)>0?goldTone:redTone);
 if(flying34){
 pressureFront.rotation.y=0
 pressureFront.position.copy(clash);pressureFront.position.z+=3-7*hill((t-14.58)/.76)
 }else pressureFront.position.lerpVectors(clash,pressureFront.position,progress);
 }
 }

 const beck=buildBeckman();
 combineRigid(beck.head,false,beck.motion);
 combineRigid(beck.gun);combineRigid(beck.torso);
 combineRigid(ship);
 
 const beamTip=group(rider);
 const rayCanvas=document.createElement('canvas');rayCanvas.width=rayCanvas.height=256;
 const glowCtx=rayCanvas.getContext('2d');
 glowCtx.translate(128,128);
 for(let k=0;k<8;k++){
 let len=k%2?72:126;
 const ramp=glowCtx.createLinearGradient(0,0,len,0);ramp.addColorStop(0,'#fffde2');ramp.addColorStop(.31,'#fff508e6');ramp.addColorStop(.98,'#ffe90000');
 glowCtx.fillStyle=ramp;glowCtx.beginPath();glowCtx.moveTo(0,-13);glowCtx.quadraticCurveTo(18,-4,len,0);glowCtx.quadraticCurveTo(18,4,0,13);glowCtx.fill();glowCtx.rotate(PI*.25)}
 const rayTexture=new T.CanvasTexture(rayCanvas);rayTexture.colorSpace=T.SRGBColorSpace;
 function glint(host,x,y,z){
 const o=new T.Sprite(new T.SpriteMaterial({map:rayTexture,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));
 host.add(o);o.position.set(x,y,z);return o}
 const palms=kiz.hands.map(o=>glint(o.hand,0,.14,.222)),glintPoint=glint(beamTip,0,0,.03);
 glintPoint.scale.setScalar(4);
 const heels=kiz.knees.map(o=>glint(o,0,-1.19,.18));
 
 flare(beamTip,0,0,0,0xffef08,3.9,3.9);flare(beamTip,0,0,0,0xfff86b,7,.25);flare(beamTip,0,0,0,0xfff776,.22,6);
 const chargeRing=mesh(beamTip,new T.TorusGeometry(.73,.027,8,56),lit);
 // Continuous rail between two moving poses, then blend back to the live bike.











































 // The kick sends the admiral into a sequence of reflected rays. Only the
// departure and landing use the actor. The optical bends stay in world space.
// Gold rim uses normal alpha over the bright ice. The central line stays
// white. Each stroke is a perspective-correct strip in world space.
const escort71=group(world)
for(const [x,z,k] of [[-88,-2994,1],[-36,-3017,-1],[-96,-3050,1],[-34,-3067,-1]]){
 const hull=hull71.clone(true)
 hull.position.set(x,-4,z);hull.rotation.y=.19*k;hull.scale.setScalar(1.05)
 escort71.add(hull)
}
escort71.visible=false
