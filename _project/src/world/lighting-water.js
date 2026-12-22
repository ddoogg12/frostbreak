const lightSlots39=(()=>{
 const sources=[],slots=[0,1,2].map(()=>{
 const p=new T.PointLight(0xff6a22,0,35,1.6);scene.add(p);return p
 })
 const masked=[]
 function update(s){
 let used=0
 for(const entry of sources){
 let p=entry.source
 while(p&&p.visible&&p!==scene)p=p.parent
 if(p!==scene)continue
 const source=entry.source
 masked.push(entry);source.layers.mask=0
 if(used===slots.length||source.intensity<=.01)continue
 const out=slots[used++]
 source.getWorldPosition(out.position)
 out.color.copy(source.color);out.intensity=source.intensity
 out.distance=source.distance;out.decay=source.decay
 }
 for(let i=used;i<slots.length;i++){slots[i].intensity=0;slots[i].position.set(0,-800,0)}
 if(flying34&&s>1980&&s<2180)bay37.illuminate(s,slots)
 if(flying34&&s>=3200){
 const intensity=crater39.heat(s)
 const light=slots[2]
 light.position.copy(cam.position);light.position.y-=4.2;light.position.z-=6
 light.color.setHex(0xff530c);light.decay=1.67;light.distance=32;light.intensity=199*intensity
 }
 if(s>3160)crater39.lights49(s,slots); }
 function release(){for(const entry of masked)entry.source.layers.mask=entry.mask;masked.length=0}
 return {update,release,register(source){sources.push({source,mask:source.layers.mask})}}
})()

function addCinders(host){
 const pieces=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial(),96);
 pieces.frustumCulled=false;host.add(pieces);const xform=new T.Object3D();
 let colors=[0xffce5b,0xff5612,0x741800,0xff9327];
 for(let i=0;i<96;i++)pieces.setColorAt(i,new T.Color(colors[i%4]));
 const haze=[];
 for(let i=0;i<8;i++){let p=new T.Sprite(new T.SpriteMaterial({map:cloudMap,color:0x51403f,transparent:true,depthWrite:false}));host.add(p);haze.push(p)}
 const bounce=new T.PointLight(0xff5014,0,56,1.4);bounce.position.set(0,3,-4);host.add(bounce);
lightSlots39.register(bounce);
 return (t,energy)=>{
 pieces.visible=energy>.01;bounce.intensity=66*energy;
 for(let [i,o] of haze.entries()){
 let u=(t*.54+i*.618)%1;o.material.opacity=.34*sin(u*PI)*energy;o.position.set(4.6*cos(i*4)+u*3,2+13*u,-5-5*u);o.scale.setScalar(6+u*13);o.material.rotation=i+u}
 if(!pieces.visible)return;
 for(let i=0;i<96;i++){
 let u=(t*(.6+.38*sin(i*92)**2)+i*.618)%1,a=i*2.4,r=4+u*(4+3*sin(i*67)),drop=i%5===0;
 xform.position.set(cos(a)*r,drop?-3-14*u*u:sin(a)*r+u*(10-10*u),3+3*sin(i*34)-7*u);
 let radius=(drop?.31:.055+.09*sin(i*5)**2)*sin(u*PI)*energy;
 xform.scale.set(radius,radius*(drop?2+4*u:2.2),radius);xform.rotation.set(.14,0,drop?0:a-1.57);
 xform.updateMatrix();pieces.setMatrixAt(i,xform.matrix)}
 pieces.instanceMatrix.needsUpdate=true
 }
}

const magmaPlate=molten.clone();magmaPlate.defines={FIST_SPACE:1};magmaPlate.uniforms=molten.uniforms;
function weldCrust(group){
 for(let o of group.children)if(o.material===molten){
 o.updateMatrix();o.geometry=o.geometry.clone().applyMatrix4(o.matrix);o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1);o.material=magmaPlate
 }}
function createRedAdmiral(parent){
 const root=group(parent),body=part(root,0,14,0),head=part(body,0,31,1);
 const stanceLegs=[];
 root.name='Sakazuki';body.name='jacket';head.name='face';
 const fabric=(color,r=.78,metalness=0)=>new T.MeshStandardMaterial({color,roughness:r,metalness,side:T.DoubleSide});
 const red=fabric(0x771623,.53),wine=fabric(0x4f1120),trim=fabric(0xb12932,.55),snow=fabric(0xf2eee5),under=fabric(0x363953),gold=fabric(0xf4bc56,.4,.51),black=fabric(0x15141d,.37),skin=fabric(0xc18a60),cyan=fabric(0x21716b);
 const oval=(p,m,x,y,z,w,h,d,rz=0)=>{let o=mesh(p,bulb,m,x,y,z);o.scale.set(w,h,d);o.rotation.z=rz;return o};
 function cloth(p,m,W,H,fn){
 let pts=[],uv=[],ix=[];
 for(let j=0;j<=H;j++)for(let i=0;i<=W;i++){
 let u=i/W,v=j/H,[x,y,z,a=u,b=v]=fn(u,v),k=pts.length/3;
 pts.push(x,y,z);uv.push(a,b);if(j*i)ix.push(k-W-2,k-W-1,k,k-W-2,k,k-1)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return mesh(p,g,m)}
 function form(p,m,rows,relief=null){
 return cloth(p,m,relief?120:40,(rows.length-1)*(relief?8:1),(u,v)=>{
 let t=v*(rows.length-1),i=Math.min(rows.length-2,Math.floor(t)),[y,w,d,z]=rows[i].map((x,k)=>x+(rows[i+1][k]-x)*(t-i)),a=u*PI*2;
 let x=w*sin(a),c=cos(a);
 if(relief)return relief(x,y,z+d*Math.sign(c)*Math.abs(c)**.62,c);
 return [x,y,z+d*c]})}
 function line(p,m,r,arr){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(arr.map(x=>V(...x))),18,r,6),m)}
 function fold(p,m,pts){let g=new T.BufferGeometry(),idx=[];for(let i=2;i<pts.length;i++)idx.push(0,i-1,i);g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));g.setIndex(idx);g.computeVertexNormals();return mesh(p,g,m)}
 const atlas=document.createElement('canvas');atlas.width=atlas.height=1024;
 const c=atlas.getContext('2d');c.scale(2,2);
 const draw=(s,f,l,w=1.6)=>{let d=new Path2D(s);if(f){c.fillStyle=f;c.fill(d)}if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(d)}};
 let grad=c.createLinearGradient(0,119,24,497);
 for(const [x,y] of [[0,'#75412c'],[.32,'#bd8054'],[.48,'#e1a973'],[.8,'#d59b6a'],[1,'#9e5b3c']])grad.addColorStop(x,y);
 c.fillStyle=grad;c.fillRect(0,0,512,512);
 draw('M30 98H489V246L385 267L329 248L272 257L252 246L224 259L122 287L29 235Z','#49251d69');
 for(let k of [-1,1]){
 c.save();c.translate(256,0);c.scale(k,1);
 draw('M12 242L42 217L107 204L139 224L126 254L67 260L36 250Z','#693924');
 draw('M17 246L41 248L61 259L111 258L132 251L97 269L72 267L52 274L29 260Z','#895037');
 draw('M24 245Q74 224 111 226L107 244Q72 255 24 245Z','#f7eed8','#391d19',2);

 draw('M10 240L37 222L89 194L125 190L111 202L91 202L31 239L16 243Z','#291a17');
 draw('M18 245Q82 217 121 223L94 231L63 235Z','#311c16');
 draw('M17 235L14 208L23 198 M29 223L39 205L70 192 M12 252L30 262L50 266 M52 255Q95 268 121 244M109 238L145 223M113 244L146 242M110 247L132 256M132 265L145 272',null,'#643822',1.85);
 draw('M116 269L159 236L183 279L153 286L137 334L107 361L118 317Z','#99563699');
 draw('M140 271L124 296L122 331 M39 313Q73 320 99 371M66 321L83 330L94 353M97 379L109 398M93 395L87 431',null,'#79402b',1.9);
 draw('M32 311Q80 321 99 371L81 339L34 317Z','#975235');
 draw('M134 320L184 258L190 439L94 474L118 412Z','#a6603e85');
 draw('M3 185L52 178L91 182M7 192L2 212L6 233',null,'#814329',1.5);
 c.restore()}
 
 const bridgeShadow93=c.createRadialGradient(245,298,4,245,298,45)
 bridgeShadow93.addColorStop(0,'#622c1ec9');bridgeShadow93.addColorStop(.64,'#71332287');bridgeShadow93.addColorStop(1,'#74321e00')
 c.fillStyle=bridgeShadow93;c.fillRect(200,253,90,90)
 draw('M176 380Q223 357 255 358Q306 356 337 380L293 369L257 368L211 369Z','#8a4533');
 draw('M193 381Q249 375 317 380L282 393L225 391Z','#b77652');
 draw('M198 395Q253 386 310 397L285 408L224 406Z','#8d4e36');
 draw('M244 427L261 430L271 424M201 414L187 432M303 414L317 428',null,'#925336',1.4);
 let seed=71;for(let n=0;n<5200;n++){let r=()=>((seed=seed*16807%2147483647)/2147483647);let x=r()*512,y=r()*512;c.fillStyle=y>397?'#44262337':'#77422116';c.fillRect(x,y,.64,.78)}
 // Seeded pigment, beard shadow and pore relief, generated once per rig.
 let rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<680;i++){
 let x=rand()*512,y=rand()*512,r=3+rand()*21,g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,i%2?'#922f2212':'#ffcd9911');g.addColorStop(1,'#b4643700');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 let pore=document.createElement('canvas');pore.width=pore.height=1024;
 let pc=pore.getContext('2d'),relief=pc.createImageData(1024,1024),base=c.getImageData(0,0,1024,1024);
 for(let i=0;i<base.data.length;i+=4){
 let x=Math.abs((i/4)%1024-512),y=i>>12,r=rand(),stubble=hill((y-766+x*.23)/86)*hill((y-777)/24+x/135);
 let dot=r<.064,noise=(rand()-.5)*13-(dot?23+stubble*46:0);
 for(let k=0;k<3;k++)base.data[i+k]+=noise-stubble*(k?10:24);
 relief.data[i]=relief.data[i+1]=relief.data[i+2]=dot?44:134+noise*3;relief.data[i+3]=255}
 pc.putImageData(relief,0,0);c.putImageData(base,0,0);
 const reliefMap=new T.CanvasTexture(pore);
 skin.bumpMap=reliefMap;skin.bumpScale=.038;skin.roughness=.57;
 let tex=new T.CanvasTexture(atlas);tex.colorSpace=T.SRGBColorSpace;
 let dermis=new T.MeshStandardMaterial({map:tex,roughness:.67,bumpMap:reliefMap,bumpScale:.072,side:T.DoubleSide});
 const mask=form(head,dermis,[[-8.6,2.9,2.4,2.6],[-8.22,4.22,3.84,2],[-6.6,5.5,5.1,1.26],[-4.1,5.94,5.97,.46],[-2.1,6.86,6.34,.18],[-1.1,7.25,6.52,0],[.6,7.27,6.13,0],[1.68,7.52,6.51,0],[4,7.59,6.61,0],[7,6.31,5.69,0],[8,2,2,0]],(x,y,z,f)=>{
 let bump=(a,b,w,h)=>Math.exp(-(((Math.abs(x)-a)/w)**2+((y-b)/h)**2));
 let d=.49*bump(3,1.63,3.3,.58)-.37*bump(2.75,.46,2.5,.64)+.36*bump(4,-1.48,1.7,.82)+.38*bump(0,-6.6,2.3,.95)+.27*bump(0,-3.76,3.9,1.1);
 return [x,y,z+d*Math.max(f,0),.5+x/20,.5+y/20]});
sc34('AkainuFace',mask);
 inkSurface(dermis,true);inkSurface(skin,true);inkSurface(red);inkSurface(snow);
 
 const ridge92=skin.clone()
 ridge92.onBeforeCompile=skin.onBeforeCompile;ridge92.customProgramCacheKey=skin.customProgramCacheKey
 ridge92.color.setHex(0xdca06f);ridge92.vertexColors=true
 const bridge92=form(head,ridge92,[[-2.87,.23,.9,6.43],[-2.55,.74,1.57,6.97],[-2.12,.9,1.81,6.81],[-1.63,.735,1.56,6.69],[.09,.506,1.,6.22],[1.42,.34,.57,6.02]]);
 // Preserve ring ordering for impact83. A continuous nasal surface bridges both alar wings.
 {
  const g=bridge92.geometry,p=g.attributes.position
  const radii=[1.58,1.68,1.68,1.42,1.01,.67],heights=[-2.97,-2.69,-2.12,-1.58,.09,1.39]
  for(let i=0;i<p.count;i++){
   const row=Math.floor(i/41),a=i%41*Math.PI/20
   const x=radii[row]*sin(a),c=cos(a),u=Math.abs(x)
   const curve=(n,d)=>Math.exp(-((n/d)**2))
   const wings=curve(u-1.08,.41)*[0,.62,1.04,.3,0,0][row]
   const nasal=curve(x,[.81,.81,.88,.74,.63,.55][row])*[.31,2.12,2.29,2.1,1.28,.47][row]
   const z=[6.23,6.26,6.24,6.07,5.85,5.94][row]+(c>=0?nasal+wings:c*.32)
   p.setXYZ(i,x,heights[row]+[.52,.29,.04,-.081,0,0][row]*hill(u/1.31),z)
  }
  
  g.computeVertexNormals()
  const n=g.attributes.normal
  for(let j=0;j<6;j++){
   const left=j*41,right=left+40,mid=new T.Vector3().fromBufferAttribute(n,left).add(new T.Vector3().fromBufferAttribute(n,right)).normalize()
   for(const i of [left,right])n.setXYZ(i,mid.x,mid.y,mid.z)
  }
 }
 const pigment92=(o)=>{
  const g=o.geometry,p=g.attributes.position,m=new Float32Array(p.count*3)
  for(let i=0;i<p.count;i++){
   const x=Math.abs(p.getX(i)*o.scale.x+o.position.x),y=p.getY(i)*o.scale.y+o.position.y,z=p.getZ(i)*o.scale.z+o.position.z
   const top=hill((y+.64)/1.66),under=hill((-y-2.09)/.66),rim=hill((z-6.65)/1.77)
   const level=.87+.12*rim-.22*hill(x/.95)-.57*top-.49*under-.19*hill(x/.84)*hill((y+1.73)/1.35)
   m[i*3]=level;m[i*3+1]=level*(.91-.12*under);m[i*3+2]=level*(.91-.08*under)
  }
  g.setAttribute('color',new T.BufferAttribute(m,3))
 }
 pigment92(bridge92)
 
 let crease=fabric(0x713824);
 for(let k of [-1,1]){
 
 const ala92=oval(head,ridge92,k*.881,-2.093,6.744,.634,.409,.824)
 ala92.visible=false
 oval(head,crease,k*.948,-2.46,7.585,.293,.117,.141,k*.27);
 oval(head,skin,k*7.18,-.61,-.31,1.27,2.25,1.11,-k*.24);
 oval(head,crease,k*7.46,-.52,.45,.63,1.45,.39,-k*.26);
 oval(head,skin,k*7.38,-.73,.63,.44,.88,.32);
 oval(head,black,k*6.88,1.58,.8,.68,2.71,2.84,k*.068)
 }
 oval(head,black,0,1.6,-3.74,7.66,4.22,4.4);
 const lips=oval(head,fabric(0x431a1a),0,-4.29,6.39,2.98,.22,.39),teeth=oval(head,fabric(0xffeed2),0,-4.24,6.55,2.76,.15,.29);
 lips.name='mouth';teeth.name='teeth';
 const cigar=part(head,-2.34,-4.29,6.47);
 const tobacco=fabric(0x653822,.85),ash=fabric(0x796c66),ember=fabric(0xcc4121);
 ember.emissive.setHex(0xff5716);
 const stub=V(-6.75,-.66,4.78),axis=stub.clone().normalize();
 function wrapper(z0,z1,r,m){
 const piece=mesh(cigar,new T.CylinderGeometry(r,r,z1-z0,16),m);
 piece.position.copy(axis).multiplyScalar((z0+z1)/2);piece.quaternion.setFromUnitVectors(up,axis)}
 wrapper(0,7.57,.431,tobacco);wrapper(1.8,2.47,.457,gold);wrapper(7.57,7.99,.414,ash);wrapper(7.99,8.11,.397,ember);
 const geo=mask.geometry,vert=geo.attributes.position,basePos=vert.array.slice();
 const muscles=[];
 for(let i=0;i<vert.count;i++){
 let x=Math.abs(vert.getX(i)),y=vert.getY(i),z=vert.getZ(i);
 if(z<2)continue;
 let bell=(cx,cy,w,h)=>Math.exp(-(((x-cx)/w)**2+((y-cy)/h)**2));
 muscles.push([3*i,hill((-y-3.93)/1.31)*hill((z-2)/3),bell(1.5,1.72,2.25,.92),bell(4,-1.6,1.6,1.23),bell(2.8,.59,1.84,.64),bell(3,-4.45,1.4,.84)])}
 function express(t,strain,voice){if(head===skull&&head.parent.parent.parent===scene&&t>15.8)return;
 anatomy95.drive(body,'Lava',strain,.57*strain*voice+.35*bellRide(t-13.85,.19),t)
let blink=.44*blink92(t,2.3),snarl=strain*(.92+.08*sin(t*11));
 let jaw=clamp(voice+.09*snarl);cigar.position.y=-4.31-.52*jaw;cigar.rotation.z=.039*jaw;
 for(let [i,chin,brow,cheek,eye,corner] of muscles){
 let y=basePos[i+1];
 vert.array[i+1]=y-.96*jaw*chin+snarl*(.31*cheek-.43*brow+.18*corner)-eye*(y-.59)*(.63*blink+.09*snarl-.12);
 vert.array[i+2]=basePos[i+2]-.24*jaw*chin+snarl*(.29*brow+.23*cheek+.12*corner)}
 vert.needsUpdate=true;geo.computeVertexNormals();skin96.pull(mask,geo);
 lips.position.y=-4.29-.39*jaw;lips.scale.set(2.82+.22*snarl,.135+.73*jaw,.41);
 teeth.position.y=-4.26+.088*jaw;teeth.visible=jaw>.12;teeth.scale.y=.07+.19*jaw;
 head.rotation.z+=.027*snarl*sin(t*4);head.rotation.x+=.065*snarl-.094*jaw;
 dermis.roughness=.69-.06*snarl;
 }

 const cap=part(head,0,2.72,0);cap.rotation.x=-.01;
 form(cap,snow,[[0,8.07,7.25,0],[.3,8.29,7.49,0],[3.48,8.13,7.55,0],[5.26,7.48,7.18,0],[6.43,6.2,6.15,0],[7.57,3.7,4.29,0],[8,.1,.1,0]]);
 let seam=fabric(0xc6c8c4);
 for(let a of [-1.03,0,1.03,2.1,3.14,4.2])line(cap,seam,.043,[[8.27*sin(a),.3,7.54*cos(a)],[8.14*sin(a),3.46,7.57*cos(a)],[7.51*sin(a),5.24,7.19*cos(a)],[5.98*sin(a),6.65,5.97*cos(a)],[0,8.01,0]]);
 oval(cap,snow,0,8,0,.69,.28,.72);
 let patch=document.createElement('canvas');patch.width=768;patch.height=224;
 let pen=patch.getContext('2d');pen.fillStyle='#95ceba';pen.fillRect(0,0,768,224);pen.fillStyle='#17495a';pen.font='900 183px Arial';pen.textAlign='center';pen.fillText('MARINE',384,184,712);
 let logo=new T.CanvasTexture(patch);logo.colorSpace=T.SRGBColorSpace;
 cloth(cap,new T.MeshStandardMaterial({map:logo,side:T.DoubleSide}),48,4,(u,v)=>{let a=(u-.5)*1.98;return [8.36*sin(a),.34+4.16*v,7.69*cos(a)]});
 for(let b of [0,1])cloth(cap,b?snow:cyan,50,12,(u,v)=>{let x=2*u-1;return [x*(7.5+.58*v),.65-.88*x*x-.91*v*v+.17*b,3.01+(1-x*x)**.58*(4.14+5.52*v)]});
 line(cap,snow,.12,Array.from({length:29},(_,i)=>{let x=i/14-1;return [8.08*x,-.18-.88*x*x,3.01+(1-x*x)**.58*9.66]}));
 head.scale.setScalar(.875);
 form(body,skin,[[15,9,6,0],[21,5.76,5.63,0],[27,4.92,4.29,-.4],[31,4.61,4.16,-.11]]);
sc34('AkainuCoat',form(body,red,[[-12,12.5,8,0],[-11.57,12.42,8.08,0],[-6,11.81,7.8,0],[-3,11,7.51,0],[-2,11.34,7.67,0],[2,10.81,7.41,0],[9,13.8,8.34,0],[16,16.6,8.98,0],[20,16.36,8.13,0],[22,12.4,7.38,0],[23,6,5.39,0]]));
 cloth(body,skin,28,16,(u,v)=>{
 const a=2*u-1;
 return [a*(.14+5.46*hill(v/.95)-1.09*hill((v-.72)/.28)),9.09+16.55*v,9.47-.67*a*a+1.02*sin(v*PI)-5.67*hill((v-.66)/.34)-.87*a*a*v]});
 for(let k of [-1,1])line(body,fabric(0x814634),.082,[[.24*k,16.5,10.54],[1.4*k,17.11,10.36],[3.11*k,17.91,9.87]]);
 
 const mantle=part(body,0,21,-3);mantle.name='Justice';
 for(let n=0;n<2;n++)cloth(mantle,n?under:snow,72,30,(u,v)=>{
 let a=(u-.5)*3.86,r=18.91+10*v+1.44*sin(a*11)*v-n*.59;
 return [r*sin(a),1-63*v+2.53*v*cos(a*5),-r*.52*cos(a)-13*v*v]});
 cloth(body,snow,50,12,(u,v)=>{let a=(u-.5)*3.92;return [(11.4+2*v)*sin(a),20+12*v-1.54*v*cos(2*a),-10*cos(a)-1.19]});
 const rose=part(body,8.56,15.26,9.1),petals=[fabric(0xc85e76),fabric(0xf8a5ac)];
 for(let n=0;n<25;n++){let a=n*2.4,r=.14*n;oval(rose,petals[n%2],r*cos(a),r*sin(a),1.76-.053*n,.56+.036*n,.28+.023*n,.59,-1.3+a)}
 for(let k of [-1,1]){
 let p=part(body,0,0,0);p.scale.x=k;
 fold(p,trim,[[0,8.9,9.3],[4.7,22.6,7.58],[8.11,24,5.6],[11.5,17.6,7.2],[7.3,18.7,8.3]]);
 fold(p,wine,[[0,4.4,8.48],[11.7,16.2,7.84],[8.23,17.07,8.69],[10.59,19,7.8],[6.8,20,8.55]]);
 line(p,trim,.083,[[.14,4.4,8.52],[6,10,8.71],[11.7,16.2,7.87]]);
 for(let n=0;n<3;n++)oval(p,gold,3.12,5.7-n*5.28,7.89-n*.13,.58,.58,.37);
 line(p,wine,.15,[[5,-4,7.18],[7,-3.7,6.53],[10,-3,4.7]]);
 fold(p,snow,[[10.9,31,2],[13.34,33,-5],[17,21,-1],[12,15,7],[8.9,23,6]]);
 line(p,seam,.1,[[9,23,6],[11,31,2],[13.34,33,-5]]);
 line(p,wine,.092,[[1.2,-10.72,8.18],[1.2,-5,7.95],[1.2,3.72,7.92]]);
 line(p,trim,.091,[[.3,8.9,9.35],[4.9,21.9,8.62],[8.11,24,5.6]]);
 fold(p,trim,[[5.85,22.52,9.44],[.02,8.92,9.46],[8.25,18.69,9.34],[10.26,18.12,8.83],[8.44,22.88,8.51]]);
 line(p,wine,.071,[[5.76,22.6,9.51],[2.77,15.16,9.52],[.05,8.9,9.51]]);
 for(let l=0;l<3;l++){
 let x=3.48+l*1.57,y=15.32+2.43*l;
 for(let n=0;n<5;n++){let a=n*PI*.4;oval(p,skin,x+.295*cos(a),y+.295*sin(a),9.52,.24,.11,.052,a)}
 }
 let ep=part(p,17.71,21,0);ep.rotation.z=-.42;
 oval(ep,gold,0,0,0,6.7,1.4,6.09);
 for(let i=0;i<18;i++){let a=PI*i/17;let rope=tube(ep,0xe3af52,.51,.39,5.31,6.13*cos(a),-2.71,5.6*sin(a),7);rope.material=gold}
 for(let j=-1;j<2;j++)line(ep,gold,.21,[[-5,.87,j*1.06],[0,1.49,j*1.06],[5,.87,j*1.06]]);
 let flap=part(p,18,19,-2);flap.name="looseSleeve50";flap.rotation.set(.22,.12,.34);
 form(flap,snow,[[-42,4.69,4.62,0],[-35,4.63,4.5,0],[-24,5,4.8,0],[-21,4.72,4.32,0],[-18,5.33,5.05,0],[-8,5.9,5.41,0],[1,5.36,5.1,0]]);
 for(let n=0;n<3;n++)tube(flap,0xe6b544,4.79,4.79,.57,0,-41+1.49*n,0,24);
 combineRigid(ep);combineRigid(flap);combineRigid(p);
 let hip=part(root,6*k,8,0);hip.rotation.z=.155*k;
 const trouser=form(hip,red,[[-46,4.74,4.47,1],[-45,4.95,4.59,1],[-43,4.36,4.11,.89],[-40,4.61,4.14,.51],[-30,3.91,4.03,.16],[-25,4.06,4.34,1.4],[-23,4.46,4.23,1.42],[-22,4.08,4.1,1.31],[-21,4.65,4.6,1],[-13,5.4,5.68,0],[-1,6.18,6.14,0],[2,5.93,6.26,0]]);
sc34('AkainuLeg',trouser);
 let foot=part(hip,0,-46,1);stanceLegs.push({trouser,foot,k,hip});foot.rotation.z=-k*.155;foot.rotation.y=k*.21;
 oval(foot,black,0,-.95,2.1,4.54,2.48,8.31);oval(foot,black,0,-2.46,2.2,4.62,1.06,8.54)
 }
 combineRigid(rose);
 const upper=tube(body,0x791624,4.07,4.86,1),lower=tube(body,0x791624,3.61,4.12,1);
 for(let [o,rows] of [[upper,[[-.5,4.35],[-.39,5.23],[.21,4.27],[.33,4.56],[.4,4.16],[.5,3.85]]],[lower,[[-.5,3.97],[-.32,4.41],[.26,3.5],[.39,3.79],[.5,3.72]]]]){
 o.material=red;o.geometry=new T.LatheGeometry(rows.map(([y,r])=>new T.Vector2(r,y)),24)}
 let elbow=oval(body,red,0,0,0,4.08,4.2,4.12);elbow.name='elbow';
 const punch=part(body,0,0,0);punch.name='eruption';
 function glove(p,m){
 oval(p,m,0,0,0,5.7,4.41,4.36);
 for(let i=0;i<4;i++){let x=(i-1.5)*2.56,y=1.77-.21*(i-1)**2;
 oval(p,m,x,y,3.27,1.58,2.43,2.14,.09*(i-2));oval(p,m,x,y-2,3.73,1.48,1.42,1.76)}
 oval(p,m,2.07,-2.16,3.72,3.02,1.55,1.94,.37);
 }
 glove(punch,molten);weldCrust(punch);gleam(punch,0,0,0,0xff4b0a,19,18);
 const gloveOff=group(punch);gloveOff.name='gloved';glove(gloveOff,black);gloveOff.visible=false;
 oval(body,red,14,18,2,5.21,4.34,5.1);oval(body,red,-14,18,1,5.3,4.51,5.2);let free=part(body,14,18,2);free.rotation.z=.25;
 form(free,red,[[-29,3.36,3.54,4],[-28,3.57,3.67,4],[-19,4.4,4.14,1],[-16,3.82,4.15,0],[-14,4.46,4.16,0],[-12,4,4.28,0],[-4,4.88,4.71,0],[1,4.56,4.56,0]]);
 let held=part(free,0,-31,4.67);held.scale.setScalar(.72);held.rotation.x=1.27;glove(held,black);
 const cinders=addCinders(punch);
function plant(weight,coil){
   const lean=2.19*weight-1.01*coil, drop=1.58*weight+1.96*coil;
   body.position.set(lean,14-drop,weight*1.84-coil*1.63);
   for(let {trouser,foot,k,hip} of stanceLegs){
    const pivot=V(lean,-drop,(1-k*.51)*(weight*1.84-coil*1.63)).applyQuaternion(hip.quaternion.clone().invert());
    const pole=pivot.clone().add(V(k*.36,0,1));
    const {mid,end}=solveBones(pivot,V(0,-46,0),pole,23.41,23.09,.08,1.86);
    bendTrousers(trouser,pivot,mid,end,23.41,23.09,0,-46);
    foot.position.copy(end);foot.position.z+=1;
   }
 }
 head.name='Head';body.name='Chest';punch.name='Wrist.R';elbow.name='Elbow.R';
 for(const {hip,k,foot} of stanceLegs){
 const side=k>0?'.L':'.R';hip.name='UpperLeg'+side;foot.name='Foot'+side}
 return {free,root,body,head,lips,teeth,punch,upper,lower,elbow,mantle,cinders,express,plant}
}
const performance65=ASSET("performance-0")
const admiralRed=createRedAdmiral(battlefield);
detail49(admiralRed);
const {root:sakazuki,body:chest,head:skull,lips,teeth,punch,upper:upperArm,lower:lowerArm}=admiralRed;
function magmaFist(p){let o=group(p);
 function mass(x,y,z,w,h,d){let m=mesh(o,bulb,molten,x,y,z);m.scale.set(w,h,d);return m}
 mass(0,0,0,7,5.8,7);
 for(let i=0;i<4;i++){let x=(i-1.5)*3.31;mass(x,1.7-.26*(i-1)**2,5,2.28,3.63,3.8);mass(x,-.4,6,2.01,2.25,3.45)}
 mass(2.21,-2.56,5.7,4.34,2.05,2).rotation.z=.36;weldCrust(o);gleam(o,0,0,0,0xff4200,29,27);return o}
function magmaHound(p){
 let o=group(p),jaw=part(o,0,-2,2);jaw.name='hinge';
 function mass(parent,x,y,z,w,h,d){let m=mesh(parent,bulb,molten,x,y,z);m.scale.set(w,h,d);return m}
 mass(o,0,0,0,7,6.4,7.9);mass(o,0,-.3,7,4.91,2.9,7.88);
 mass(jaw,0,-1,5,4.16,1.62,7);
 mesh(o,bulb,new T.MeshStandardMaterial({color:0x361810,roughness:.77,emissive:0x410d02}),0,.64,13).scale.set(2.41,1.26,1.48);
 for(let j of [-1,1]){
 let ear=spike(o,0xff5522,[j*4,3,-1],[j*8,12,-5],3.59);ear.material=molten;
 for(let n=0;n<4;n++){let f=spike(o,0xdd4422,[j*5,3-n*2,-1],[j*9,6-n*2,-10],2.65);f.material=molten}
 let e=mesh(o,bulb,new T.MeshBasicMaterial({color:0xfff4aa}),j*4.27,2.52,6.66);e.scale.set(1.51,.56,.79);let socket=mesh(o,bulb,new T.MeshBasicMaterial({color:0x390e06}),j*4.27,2.56,6.16);socket.scale.set(1.98,.92,.84);socket.rotation.z=j*.45;e.rotation.z=j*.45;
 for(let n=0;n<5;n++){let fang=spike(o,0xffdaa4,[j*3.28,-1.63,11-1.39*n],[j*3.11,-(n===0?5.4:3.66),11-1.39*n],.75);fang.material=new T.MeshBasicMaterial({color:0xffe6ad})}
 }
 for(let j of [-1,1]){
 for(let i=0;i<4;i++){
 let x=j*(3.04-.11*i),z=10-i*1.51;
 let tooth=spike(jaw,0xffcf80,[x,0,z],[x*.93,i?1.83:3.18,z+.5],.64);
 tooth.material=new T.MeshBasicMaterial({color:0xffcc81})}
 mass(o,j*3.66,3.48,5.04,2.7,.82,1.55).rotation.z=j*.46;
 }
 weldCrust(o);weldCrust(jaw);
 return o
}
// The head travels in world space. Track the rider's actual lens on final approach.
const pack=group(scene),hunter=magmaHound(pack),hinge=hunter.getObjectByName('hinge'),hunterSparks=addCinders(hunter);
pack.visible=false;
const moltenWake=[];
for(let i=0;i<7;i++){
 let strand=mesh(pack,new T.CylinderGeometry(1,.08,1,12,12),molten);
 strand.frustumCulled=false;moltenWake.push(strand)}
const throat=mesh(hunter,bulb,new T.ShaderMaterial({
 uniforms:molten.uniforms,
 vertexShader:`varying vec3 local;void main(){local=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:noiseCode+`
 varying vec3 local;uniform float t;
 void main(){
 vec2 uv=local.xy+vec2(0.,.29);
 float r=length(uv);
 float plume=mist(uv*5.+vec2(sin(t*3.),t*2.7));
 float wave=.5+.5*sin(r*16.+t*10.+plume*8.);
 float e=clamp((1.-smoothstep(.05,.96,r))*(.58+plume*.8)+wave*plume*.35,0.,1.);
 gl_FragColor=vec4(.047+1.7*pow(e,3.),.32*pow(e,7.),.009,1.);
 #include <colorspace_fragment>
 }`}),0,-3.91,5.25);
throat.scale.set(3.95,3.16,2.7);
const rivulets=Array.from({length:12},(_,i)=>mesh(hinge,bulb,molten));
// World-space leading edge shared by the road, spray, and ragdoll contacts.
const meltState=asphalt.material.uniforms.melt.value;
const steamBank=Array.from({length:26},(_,i)=>{
 let o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,transparent:true,depthWrite:false,color:i%3?0xe4edfc:0xffaf70}));
 pack.add(o);return o});
const lavaFlare=new T.PointLight(0xff450c,0,27,1.55);
pack.add(lavaFlare);
lightSlots39.register(lavaFlare);
// Depth-averaged lava on a road-aligned grid. h, h*u and h*v are transported together.
// Near-field 3D particle fluid. The surface solver supplies the inlet pressure.
// Positions are in road coordinates, y is height above the deck, z is station.
const bowWave=(()=>{
 const cap=phoneMode?680:1230,rad=phoneMode?.86:.72,inv=1/rad,dt=1/60;
 const data=()=>new Float32Array(cap),x=data(),y=data(),z=data(),vx=data(),vy=data(),vz=data(),rho=data(),life=data();
 const bins=new Int32Array(32768),next=new Int32Array(cap),cell=new Int32Array(cap);
 const offsets=[];for(let k=-1;k<=1;k++)for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)offsets.push(i+j*32+k*1024);
 let n=0,seed=315,budget=0,last=-1,station=0,acc=0,level=0;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 function solve(s){
 let factor=hill((s-1754)/7)*(1-hill((s-1778)/5));
 let ramp=hill((s-1760)/11),drive=Math.min(1,level/5);
 budget+=factor*drive*(phoneMode?21:37);
 while(budget>=1&&n<cap){
 budget--;let i=n++,side=i%2?1:-1,r=rand();
 x[i]=me.x+side*(.63+2.9*r);y[i]=.48+rand()*.83;z[i]=s+3.3+rand()*2.9;
 vx[i]=me.dx*.67+side*(1.8-6.4*r*r-3.4*ramp+3*(rand()-.5));
 vy[i]=3.1+r*7.4+5.9*ramp+rand()*3.4;
 vz[i]=me.v-15.8-rand()*8;
 life[i]=0
 }
 budget=Math.min(budget,2);
 bins.fill(-1);
 for(let i=0;i<n;i++){
 let a=((x[i]-me.x)*inv+16)|0,b=(y[i]*inv+2)|0,c=((z[i]-s)*inv+16)|0;
 let key=(a&31)+32*(b&31)+1024*(c&31);
 cell[i]=key;next[i]=bins[key];bins[key]=i;rho[i]=1
 }
 // Compact-support density, symmetric pressure and viscosity impulses.
 for(let pass=0;pass<2;pass++)for(let i=0;i<n;i++){
 for(let a=0;a<27;a++)for(let j=bins[(cell[i]+offsets[a])&32767];j>i;j=next[j]){
 let xx=x[i]-x[j],yy=y[i]-y[j],zz=z[i]-z[j],d2=xx*xx+yy*yy+zz*zz;
 if(d2>=rad*rad||d2<1e-7)continue;
 let d=Math.sqrt(d2),q=1-d*inv;
 if(pass===0){rho[i]+=q*q;rho[j]+=q*q;continue}
 let p=dt*34*q*Math.max(-.11,rho[i]+rho[j]-4.65)/(d*(rho[i]+rho[j])),mu=.061*q*q;
 let ax=p*xx+mu*(vx[j]-vx[i]),ay=p*yy+mu*(vy[j]-vy[i]),az=p*zz+mu*(vz[j]-vz[i]);
 vx[i]+=ax;vy[i]+=ay;vz[i]+=az;vx[j]-=ax;vy[j]-=ay;vz[j]-=az
 }}
 for(let i=n-1;i>=0;i--){
 life[i]+=dt;vy[i]-=19.62*dt;
 x[i]+=vx[i]*dt;y[i]+=vy[i]*dt;z[i]+=vz[i]*dt;
 if(y[i]<.15){y[i]=.15;vy[i]*=-.21;vx[i]*=.74}
 let dx=x[i]-me.x,dz=z[i]-s;
 if(Math.abs(dx)<.86&&Math.abs(dz)<1.94&&y[i]<1.12){
 let k=dx<0?-1:1;x[i]=me.x+k*.86;vx[i]=k*(3+Math.abs(vx[i])*.43);vy[i]+=2.8}
 if(dz< -4||life[i]>.72){--n;for(let f of [x,y,z,vx,vy,vz,life])f[i]=f[n]}
 }}
 const rt=new T.WebGLRenderTarget(phoneMode?192:320,180,{depthBuffer:false});
 const pool=new T.Scene(),g=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(cap*3),3);
 g.setAttribute('position',pos);
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
 uniforms:{scale:{value:1}},vertexShader:`
 uniform float scale;varying float nearWeight;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);nearWeight=smoothstep(.04,.48,-p.z);
 gl_Position=projectionMatrix*p;gl_PointSize=min(148.,scale/max(.25,-p.z));}`,
 fragmentShader:`varying float nearWeight;
 void main(){vec2 d=gl_PointCoord*2.-1.;float q=max(0.,1.-dot(d,d));gl_FragColor=vec4(.31*q*q*nearWeight,0.,0.,1.);}`});
 let cloud=new T.Points(g,mat);cloud.frustumCulled=false;pool.add(cloud);
 const saved=new T.Color();
 function draw(s){
 if(s<1750||s>1798||time<last||s<station-1){last=-1;n=acc=budget=level=0;return 0}
 if(last<0){last=time;station=s}
 let elapsed=clamp(time-last,0,.12);last=time;acc+=elapsed;
 while(acc>=dt){acc-=dt;solve(s-(s-station)*clamp(acc/Math.max(.001,elapsed)));level*=.93}
 station=s;
 if(!n&&(s<1773||s>=1788))return 0;
 for(let i=0;i<n;i++)pos.setXYZ(i,X(z[i])+x[i],Y(z[i])+y[i],-z[i]);
 g.setDrawRange(0,n);pos.needsUpdate=true;
 mat.uniforms.scale.value=rt.height*cam.projectionMatrix.elements[5]*rad*.63;
 renderer.getClearColor(saved);let alpha=renderer.getClearAlpha();
 renderer.setClearColor(0,0);renderer.setRenderTarget(rt);renderer.render(pool,cam);renderer.setRenderTarget(null);renderer.setClearColor(saved,alpha);
 return hill((s-1754)/4)*(1-hill((s-1784)/5))
 }
 return {draw,texture:rt.texture,push(p){level=Math.max(level,p)},count:()=>n}
})();

const channelFlow=(()=>{
 const dx=phoneMode?.8:.5,W=Math.round(24/dx)+1,H=Math.ceil(68/dx)+1,N=W*H,base=1740;
 const field=()=>new Float32Array(N),h=field(),px=field(),pz=field(),u=field(),v=field(),dh=field(),du=field(),dv=field();
 const bed=Array.from({length:H},(_,j)=>Y(base+j*dx)),pos=new T.Float32BufferAttribute(new Float32Array(N*3),3),depth=new T.BufferAttribute(h,1);
 const geo=new T.BufferGeometry(),idx=[];
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 let k=j*W+i,z=base+j*dx;pos.setXYZ(k,X(z)+i*dx-12,bed[j],-z);
 if(i&&j)idx.push(k-W-1,k-W,k,k-W-1,k,k-1)}
 geo.setIndex(idx);geo.setAttribute('position',pos);geo.setAttribute('thickness',depth);
 const dye=new T.ShaderMaterial({side:T.DoubleSide,uniforms:molten.uniforms,
 vertexShader:`attribute float thickness;varying float level; varying vec3 spot;
 void main(){spot=position;level=thickness;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
 fragmentShader:noiseCode+`
 varying float level; varying vec3 spot;uniform float t;
 void main(){
 if(level<.025)discard;
 vec2 st=spot.xz*vec2(.85,.57)-vec2(0.,t*6.);
 float a=mist(st+mist(st*.5)*1.6);
 float b=mist(st*3.+a*2.+vec2(0.,t*.91));
 float heat=clamp(a*.74+b*.34+.14*min(level,1.)-.19,0.,1.);
 float seam=1.-smoothstep(.003,.056,abs(b-.47));
 vec3 normal=normalize(cross(dFdx(spot),dFdy(spot)));
 vec3 col=vec3(.034,.011,.012)+vec3(1.67,.087,.004)*smoothstep(.41,.67,heat);
 col+=vec3(1.9,1.04,.12)*pow(heat,6.)+seam*vec3(.68,.123,.018)*heat;
 col+=vec3(.6,.125,.02)*(1.-abs(normal.y));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});
 const river=mesh(scene,geo,dye);river.frustumCulled=false;river.visible=false;
primer39.add(river)
 const cap=phoneMode?220:440,spatter=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({roughness:.38}),cap);
 spatter.material.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
 float edge=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
 float liquid=smoothstep(.15,.94,edge+.14*sin(9.*normal.y+normal.x*6.));
 totalEmissiveRadiance=diffuseColor.rgb*(.055+liquid*1.03);
 diffuseColor.rgb*=.075;
 `)};
 scene.add(spatter);spatter.frustumCulled=false;spatter.count=0;
 const drops=[],bodies=[],hits=new Map(),temp=new T.Object3D(),color=new T.Color(),axis=V(0,1,0),vel=V();
 let stamp=-1,carry=0,seed=37,lastSpray=-1,priorS=0;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 function burst(x,z,side,speed,bike){
 let count=bike?11:22;
 for(let i=0;i<count;i++){
 let sign=i%3?side:-side,r=.016+(bike?.057:.123)*random()**2;
 let a=random(),w=Math.min(42,speed);
 if(drops.length>=cap)drops.shift();
 drops.push({x:x+sign*random()*.56,y:Y(z)+(bike?1.04:.44)+random()*.49,z,
 vx:sign*(1.6+w*(.035+.16*a)),vy:3+w*(.04+.33*random()),vz:bike?me.v*(.74+random()*.61):w*(random()*.57-.41),
 r,age:0,life:.43+random()*.51})
 }}
 function transport(k,l,f){
 let mass=h[k]*f;dh[k]-=mass;dh[l]+=mass;
 let a=mass*u[k],b=mass*v[k];du[k]-=a;du[l]+=a;dv[k]-=b;dv[l]+=b
 }
 function tick(dt,s){
 let src=1799-.49*Math.min(77,s-1700)+6,center=8*(1-hill((s-1700)/52))+me.x*hill((s-1700)/70);
 if(s<1777)for(let j=Math.max(0,Math.floor((src-base-2)/dx));j<H&&j*dx+base<src+2;j++){
 for(let i=0;i<W;i++){
 let k=j*W+i,x=i*dx-12-center;
 let feed=dt*2.8*hill((10.9-Math.abs(x))/3)*(.87+.13*sin(x*1.4+s*.17));
 h[k]+=feed;px[k]+=feed*x*.49;pz[k]-=feed*(19.8+2.3*cos(x*.48+s*.05))
 }}
 dh.fill(0);du.fill(0);dv.fill(0);
 for(let k=0;k<N;k++){
 let a=h[k];if(a<.00001){u[k]=v[k]=0;continue}
 let i=k%W,j=(k/W)|0,L=i?k-1:k,R=i<W-1?k+1:k,B=j?k-W:k,F=j<H-1?k+W:k;
 // Hydrostatic pressure gradient, bed slope, and viscous momentum exchange.
 let damp=1/(1+dt*.15),g=19.62*dt/(2*dx),nu=.31*dt/(dx*dx);
 let vx=px[k]/a,vz=pz[k]/a,ax=0,az=0;
 for(let q=0;q<4;q++){let m=q===0?L:q===1?R:q===2?B:F;if(h[m]>.005){ax+=px[m]/h[m]-vx;az+=pz[m]/h[m]-vz}}
 u[k]=clamp((vx+nu*ax-g*(h[R]-h[L]))*damp,-16,16);
 v[k]=clamp((vz+nu*az-g*(h[F]-h[B]+bed[Math.min(H-1,j+1)]-bed[Math.max(0,j-1)]))*damp,-26,26)
 }
 for(let body of bodies){
 let {x,z,bike,key}=body;
 if(bike){x=me.x;z=s+1.94}
 let r=bike?1.46:.82,peak=0,best=0,side=1;
 for(let j=Math.max(0,Math.ceil((z-r-base)/dx));j<H&&base+j*dx<=z+r;j++)
 for(let i=Math.max(0,Math.ceil((x-r+12)/dx));i<W&&i*dx-12<=x+r;i++){
 let k=j*W+i;if(h[k]<.048)continue;
 let nx=i*dx-12-x,nz=base+j*dx-z,d=Math.hypot(nx,nz);
 if(d>r||d<.001)continue;nx/=d;nz/=d;
 let impact=-(u[k]-(bike?me.dx:0))*nx-(v[k]-(bike?me.v:0))*nz;
 if(impact<=0)continue;
 let push=impact*(1-.45*d/r);
 u[k]=clamp(u[k]+push*nx+(nx>=0?1:-1)*push*.28,-17,17);
 v[k]=clamp(v[k]+push*nz,-26,26);
 if(h[k]*impact>peak){peak=h[k]*impact;best=impact;side=nx>=0?1:-1}
 }
 if(peak>(bike?1.6:1.15)){
 if(bike)bowWave.push(peak);if(bike&&stamp-lastSpray>.033){
 burst(X(z)+x,z,side,best,true);lastSpray=stamp
 }else if(!bike&&!hits.has(key)){
 hits.set(key,{dx:x-center,speed:best});burst(x+X(z),z,side,best,false)
 }}
 }
 for(let k=0;k<N;k++){
 if(h[k]<.00001)continue;
 let i=k%W,fx=u[k]*dt/dx,fz=v[k]*dt/dx;
 let scale=Math.min(1,.92/(Math.abs(fx)+Math.abs(fz)+1e-8));
 if(fx<0?i>0:i<W-1)transport(k,k+(fx>0?1:-1),Math.abs(fx)*scale);
 else u[k]*=-.25;
 if(fz<0?k>=W:k<N-W)transport(k,k+(fz>0?W:-W),Math.abs(fz)*scale)
 }
 for(let k=0;k<N;k++){
 let mass=h[k]+dh[k],cool=(k<W||s>1786)?Math.exp(-dt*4):1-.04*dt;
 px[k]=(h[k]*u[k]+du[k])*cool;pz[k]=(h[k]*v[k]+dv[k])*cool;h[k]=Math.max(0,mass*cool)}
 for(let i=drops.length-1;i>=0;i--){
 let p=drops[i];p.age+=dt;p.vy-=19.62*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;
 if(p.age>p.life||p.y<Y(p.z))drops.splice(i,1)}
 }
 function update(s){
 if(s<1700||s>1827||s<priorS-1||time<stamp){
 if(stamp>=0){h.fill(0);px.fill(0);pz.fill(0);hits.clear();drops.length=bodies.length=carry=0;lastSpray=-1;stamp=-1;priorS=0}
 river.visible=false;spatter.count=0;return}
 if(stamp<0){stamp=time;priorS=s}
 let elapsed=clamp(time-stamp,0,.12);stamp=time;carry+=elapsed;
 bodies.push({bike:true});
 const dt=1/72;
 while(carry>=dt){carry-=dt;tick(dt,s-(s-priorS)*clamp(carry/Math.max(.0001,elapsed)))}
 bodies.length=0;priorS=s;
 river.visible=true;
 for(let k=0;k<N;k++)pos.setY(k,bed[(k/W)|0]+.042+Math.min(1.34,.63*h[k]));
 pos.needsUpdate=depth.needsUpdate=true;
 spatter.count=drops.length;
 for(let [i,p] of drops.entries()){
 let f=p.age/p.life,r=p.r*(1-f*f);
 vel.set(p.vx,p.vy,-p.vz);temp.scale.set(r,r*(1+Math.min(2.1,vel.length()*.061)),r);temp.quaternion.setFromUnitVectors(axis,vel.normalize());
 temp.position.set(p.x,p.y,-p.z);temp.updateMatrix();spatter.setMatrixAt(i,temp.matrix);
 spatter.setColorAt(i,color.setRGB(1.98-1.92*f,.012+.29*(1-f)**4,.002))}
 spatter.instanceMatrix.needsUpdate=true;if(spatter.instanceColor)spatter.instanceColor.needsUpdate=true
 }
 return {update,contact(key,p){bodies.push({key,x:p.x-X(-p.z),z:-p.z});return hits.get(key)},stats:()=>[hits.size,drops.length,Math.max(...h),lastSpray]}
})();

function thermalFront(s){
channelFlow.update(s);
 let z=1799-.49*Math.min(77,s-1700),t=(s-1700)/30,w=hill(t/.56)*(1-hill((t-3.31)/.91));
 let x=X(z)+8*(1-hill(t/1.72))+(flying34?0:me.x)*hill(t/2.32);
 meltState.set(x,z,t,w);
 if(!w||t>3.2)return;
 lavaFlare.position.set(x,Y(z)+2,-z);lavaFlare.intensity=w*(88+27*sin(t*31));

 for(let [i,o] of steamBank.entries()){
 let k=i%2?1:-1,f=(i*.618+t*(.83+.17*sin(i)))%1;
 let d=k*(4.1+4.8*(.5+.5*sin(i*12.34))+2.1*f);
 let at=z+.069*d*d+f*8-1.6;
 o.position.set(x+d,Y(at)+.39+f*f*5.9,-at);
 o.scale.setScalar(3+f*7);o.material.opacity=w*.68*sin(PI*f);o.material.rotation=i+k*f*.78}
}
let prevBite=-1;
function chase(s){
 const t=(s-1150)/30;
 pack.visible=(mode==='race'||mode==='pause')&&t>18.34&&t<(flying34?21.92:21.48);
 if(!pack.visible){prevBite=-1;return}
 zoneLabel.innerText='아카이누　 /　 견신홍련 · 犬噛紅蓮';
 let u=clamp((t-18.34)/2.44),lock=hill((u-.67)/.29),gape=hill((u-.45)/.5),snap=hill((t-20.77)/.22);
 let strength=hill(u/.26)*(1-hill((t-21.02)/.46)),size=.86*strength;
 let attack=bellRide(t-20.86,.24);
 cam.fov+=gape*strength*7+attack*6;
 cam.rotateZ(attack*.047*sin(t*61));cam.position.y+=attack*.18*sin(t*81);
 cam.rotateX(.082*bellRide(t-20.58,.31)-.099*attack);cam.fov+=7*bellRide(t-21.13,.18);
 let target=V(0,4.8*size,-(13.9-(t-20.78)*31)).applyQuaternion(cam.quaternion).add(cam.position);
 let start=road(1800,21,15),mid=V(meltState.x,Y(meltState.y)+6.3,-meltState.y-12);
 hunter.position.copy(start).lerp(mid,hill(u/.43));
 hunter.position.y+=sin(u*PI*4)*.71;
 hunter.position.lerp(target,lock);
if(flying34){
 const fixed=road(1787-(s-1755)*.82,.6+2.4*sin(PI*hill((s-1745)/28)),6.35+.83*sin(u*PI*2));
 hunter.position.lerp(fixed,hill((s-1714)/25))
}
 hunter.quaternion.copy(cam.quaternion);hunter.rotateY(-.48*(1-hill(u/.69)));hunter.rotateX(.29*(1-hill((u-.71)/.23))-.105*gape+.28*snap);
 hunter.rotateZ(.17*sin(u*8)*(1-lock)+.06*gape);
if(flying34)hunter.quaternion.slerp(new T.Quaternion().setFromEuler(new T.Euler(-.04-.12*gape,-.19,.12*sin(u*5),'YXZ')),hill((s-1713)/24))
 hunter.visible=s<(flying34?1793:1780);hunter.scale.setScalar(size);
 hinge.rotation.x=.18+.17*sin(u*11)+.86*gape-.88*snap;
 hunterSparks(t,strength);
 for(let [i,drop] of rivulets.entries()){
 let f=(t*(.88+.26*cos(i*5))+i*.618)%1;
 let girth=.21*(1-.52*f)*sin(PI*f)**.36;
 drop.position.set((i%2?1:-1)*(3.35+.5*sin(i)), -1.28-6*f*f,3.7+5.6*(i%6)/6+f*f*3);
 drop.scale.set(girth,.47+1.9*sin(PI*f),girth);
 drop.rotation.x=-.41;
 }
 for(let [i,link] of moltenWake.entries()){
 link.visible=s<(flying34?1792:1779);if(!link.visible)continue;let a=i*2.4+t*.72,r=i?5:0;
 let tip=V(r*cos(a),r*sin(a),-1).multiplyScalar(size).applyQuaternion(hunter.quaternion).add(hunter.position);
 let end=road(1805+6*i,5+8*sin(a),6+5*cos(a));
 let axis=tip.clone().sub(end);
 link.position.lerpVectors(end,tip,.5);link.quaternion.setFromUnitVectors(V(0,1,0),axis.clone().normalize());
 let w=(i?1.35+.63*sin(t*9+i):5.3)*size;link.scale.set(w,axis.length(),w)}
 if(prevBite>=0&&prevBite<19.72&&t>=19.72)clashSound(.14,3);
 if(prevBite>=0&&prevBite<19.29&&t>=19.29)clashSound(.6,2);
 if(prevBite>=0&&prevBite<20.79&&t>=20.79)clashSound(0,0);
 prevBite=t;
}

const coldRoot=group(battlefield);giants[1](548);const cold=actor.clone(),duelAct=iceCloneRig(cold);coldRoot.add(cold);cold.position.set(0,0,0);cold.rotation.set(0,0,0);cold.visible=true;giants[1](0);
const iceberg=bird.clone();battlefield.add(iceberg);iceberg.visible=false;
const drake=group(battlefield),maw=group(drake),links=[];
for(let j=0;j<42;j++){
let link=group(drake);links.push(link);mesh(link,bulb,molten).scale.set(4.6+sin(j*3)*.41,4.5,9);
mesh(link,rock,molten,0,2,0).scale.set(4,3.64,6);
if(j%3===0)gleam(link,0,0,0,0xff4d08,18,18);
}
const projectileFist=magmaFist(maw);
const blast=group(battlefield),shardsFX=[];
for(let n=0;n<95;n++){
let k=n%2?1:-1;
let piece=mesh(blast,new T.OctahedronGeometry(),k<0?iceSkin:fireMat);shardsFX.push(piece)}
gleam(blast,0,0,0,0xffae41,125,133);gleam(blast,0,0,4,0x92f6ff,79,104);
let curtain=[];
for(let j=0;j<46;j++){let o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,transparent:true,color:j%2?0xffceb2:0xcbf7ff,depthWrite:false}));blast.add(o);curtain.push(o)}
const trail=new T.CatmullRomCurve3([[40,29,18],[30,47,10],[40,82,-3],[63,112,-11],[55,149,5],[28,161,16],[7,149,33],[4,118,45],[19,90,35],[27,66,19],[6,40,11],[0,30,8]].map(a=>V(...a)));
const flakesGeo=new T.BufferGeometry(),sparkColor=[];
for(let j=0;j<890;j++)sparkColor.push(...(j%2?[1,.2,.01]:[.54,.88,1]));
flakesGeo.setAttribute('position',new T.BufferAttribute(new Float32Array(890*3),3));flakesGeo.setAttribute('color',new T.Float32BufferAttribute(sparkColor,3));
const embersCine=new T.Points(flakesGeo,new T.PointsMaterial({vertexColors:true,map:halo,transparent:true,depthWrite:false,size:1.27,blending:T.AdditiveBlending}));embersCine.frustumCulled=false;battlefield.add(embersCine);
const clipDuration=21.5;
let playingFilm=false,previewOnly=false,shown=false,filmTime=0;
const filmUI=document.createElement('div');filmUI.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(#030712bb,transparent 17%,transparent 80%,#030712ec);color:#fff';
filmUI.innerHTML='<div style="position:absolute;top:5%;left:4%;font:800 clamp(11px,1.4vw,21px) Arial;letter-spacing:.13em">아오키지　<span style="color:#9bcedd">VS</span>　아카이누</div><div id="shotName" style="position:absolute;bottom:7%;left:5%;font-weight:900;font-size:clamp(19px,3vw,45px);text-shadow:0 2px 8px #000"></div><button id="skipShot" style="pointer-events:auto;position:absolute;bottom:7%;right:5%;background:#091623b0;color:white;border:1px solid #fff7;font-size:13px;padding:10px 15px"></button><div id="shotLine" style="position:absolute;bottom:0;height:3px;background:linear-gradient(90deg,#8feaff,#ff673c)"></div>';filmUI.hidden=true;document.body.append(filmUI);
const replay=document.createElement('button');replay.textContent='대장 결투';replay.id='duelReplay';$('tools').prepend(replay);
function launchFilm(preview){for(let o of duelObjects)battlefield.add(o);embersCine.position.set(0,0,0);coldRoot.rotation.x=sakazuki.rotation.x=iceberg.rotation.z=0;
visor.style.opacity=0;previewOnly=preview;playingFilm=true;shown=true;filmTime=0;
$('skipShot').textContent=preview?'닫기　Esc':'건너뛰기　Esc';
for(let id of ['intro','choices','guide','touch','hud','voices','view3','red3','duelReplay','home'])$(id).hidden=true;
$('touch').hidden=preview;filmUI.hidden=$('pause').hidden=false;$('pause').innerText='Ⅱ';
mode='race';if(gain)gain.gain.setTargetAtTime(0,ac.currentTime,.04);if(battleBus)battleBus.gain.setTargetAtTime(0,ac.currentTime,.03);
for(let k in keys)keys[k]=0;speak(12);document.activeElement.blur()}
function exitFilm(){
visor.style.opacity=0;playingFilm=false;filmUI.hidden=true;audioEl.pause();$('voices').hidden=false;prev=performance.now();
if(previewOnly){home();return}
mode='race';$('pause').innerText='Ⅱ';$('touch').hidden=$('hud').hidden=$('home').hidden=false;
audioEl.removeAttribute('src');audioEl.load();activeVoice=-1}
$('skipShot').onclick=exitFilm;replay.onclick=()=>launchFilm(true);
function renderFilm(dt,trackT=null){
if(trackT===null&&mode==='race'){
filmTime=audioEl.currentTime>0&&!audioEl.error?audioEl.currentTime:filmTime+dt;
if(audioEl.ended||filmTime>=clipDuration){exitFilm();return}}
const t=trackT??filmTime,range=(a,b)=>easeIce((t-a)/(b-a)),boom=range(17.76,18.21)*(1-range(19.1,21.5));
cutClock.value=fireTime.value=molten.uniforms.t.value=t;
for(let [j,f] of firefront.entries()){f.scale.set(8,9+sin(t*4+j)*5,7);f.rotation.z=sin(t*3+j)*.35}
for(let [j,{o,x,z,k}] of vapor.entries()){o.position.set(x+sin(t*.7+j)*12,k>0?19+21*sin(j+t*.16):2+sin(j+t)*5,z+22);o.scale.setScalar(62+sin(j)*18);o.material.opacity=k>0?.63:.38;o.material.rotation=sin(j+t*.3)}
let leap=range(7.9,9.82),attack=range(12.85,13.97);
sakazuki.position.set(62-11*leap,16+12*sin(leap*PI),0);sakazuki.rotation.y=-.49-.36*attack;
chest.rotation.x=.16*attack;skull.rotation.set(.095,-.11,0);
punch.position.set(-17+14*attack,3+16*range(11,13),9+22*attack);punch.scale.setScalar(1+.83*attack-1.04*range(14.5,16.8));
admiralRed.plant(attack,range(11,12.72)*(1-attack));
 rigidArm(upperArm,lowerArm,admiralRed.elbow,punch,V(-14,18,1),V(-35,1,-9),16.87,15.65);
coldRoot.position.set(-63+12*leap,16+20*sin(leap*PI),0);coldRoot.rotation.y=.56+.36*leap;
cold.children[0].rotation.x=.04+.17*range(9.5,10.95);cold.children[0].children[0].rotation.x=.09+.1*sin(t*3);
cold.children[0].children[0].rotation.y=-.11+.23*range(5,7.4);

duelAct(t<8.8?-1.1+.25*sin(t*2):t-9.55);let birdFly=range(10.48,17.88);
iceberg.visible=t>=8.45&&t<18.26;
iceberg.position.set(-41+birdFly*34,34+17*sin(PI*birdFly),14+4*sin(PI*birdFly));if(t<11.48)iceberg.position.lerp(cold.getObjectByName("castingPalm").getWorldPosition(V()),1-range(10.48,11.48));
iceberg.scale.setScalar((.01+range(8.45,11)*1.49)*(1-.94*range(17.87,18.26)));
iceberg.rotation.y=.79+.72*birdFly;iceberg.rotation.x=.15*sin(t*4);
for(let [j,w] of wings)iceberg.children[bird.children.indexOf(w)].rotation.z=j*(.23+.45*sin(t*5));
const line130=activeVoice===12&&!audioEl.ended&&!audioEl.paused?audioEl.currentTime:mode==='viewer'?t:-1
 let speech=line130>=0&&(line130<4.4||line130>12.68&&line130<14.25)?acting99.pose(12,line130,localSpeech(12))[0]:0;
 admiralRed.express(t,Math.max(.22,range(11.7,13.44)*(1-range(14.3,15.7)),range(17.7,18.5)),Math.max(speech,.69*bellRide(t-18.61,.39)));
 admiralRed.mantle.rotation.x=.077+.16*attack+.038*sin(t*2.56);
 chest.rotation.y=-.12*range(11,12.7)+.32*attack;skull.rotation.y-=chest.rotation.y*.72;
 punch.rotation.x=-.32+.27*attack;
 admiralRed.react50(t,attack,true);skull.rotation.set(.092,-.12,0);skull.quaternion.premultiply(chest.quaternion.clone().invert());admiralRed.cinders(t,.36+.64*attack);
 lowerArm.material=t>12.3&&t<17.55?molten:upperArm.material;let v=clamp((t-13.48)/4.42);
drake.visible=t>=13.48&&t<18.27;
if(drake.visible){
let route=trackT===null?trail:fireRoute;let point=route.getPoint(v);maw.position.copy(point);maw.lookAt(point.clone().add(route.getTangent(v)));maw.rotateZ(.45*sin(v*PI*2));maw.scale.setScalar(.05+range(13.48,14.15)*1.24);
for(let [n,l] of links.entries()){
let f=v-.013*n;l.visible=f>0;if(!l.visible)continue;
let pt=route.getPoint(f);l.position.copy(pt);l.lookAt(pt.clone().add(route.getTangent(f)));l.scale.setScalar((1-n/45)*1.31)}}
blast.visible=t>=17.76;blast.position.set(0,32,9);blast.scale.setScalar(.01+range(17.76,18.26)*(1-range(20,21.48)));
let q=clamp((t-17.76)/3.7);
for(let [n,o] of shardsFX.entries()){let r=8+q*(80+n);o.position.set(r*sin(n*2.4),r*cos(n*2.4)-96*q*q,r*sin(n*7)*.6);o.rotation.set(n+t*6,t+n*2,n);o.scale.set(.93,2+n%6,.94)}
for(let [n,o] of curtain.entries()){o.position.set((n%2?1:-1)*(4+q*(n%11)*7),sin(n)*15+q*54,cos(n)*24);o.scale.setScalar(28+79*q);o.material.opacity=.83*(1-q);o.material.rotation=n+q}
let lens=(x,y,z,tx,ty,tz,fov=42)=>{cinCam.position.set(x,y,z);cinCam.lookAt(tx,ty,tz);cinCam.fov=fov;};
const pa=embersCine.geometry.attributes.position;
for(let j=0;j<pa.count;j++){let side=j%2?1:-1,seed=j*77.135;pa.setXYZ(j,side*(10+Math.abs(88*sin(seed))+8*sin(t*2+j)),((j*17+t*(10+8*sin(j)))%130),52*cos(seed*.52)+14)}pa.needsUpdate=true;
for(let g of blast.children)if(g.isSprite&&!curtain.includes(g))g.material.opacity=trackT===null?1:.47;if(trackT!==null)return;
if(t<1.24)lens(-8,13,222-t*38,0,41,0,44);
else if(t<4.72)lens(41,56,58-(t-1)*6,62,60,1,37);
else if(t<7.37)lens(-40,61,49-(t-4.7)*4,-62,61,3,37);
else if(t<10.02)lens(0,16,163-28*leap,0,47,2,51);
else if(t<12.87)lens(15,39,98-16*(t-10),-36,43,9,48);
else if(t<14.32)lens(-12,34,79,41,52,12,52);
else if(t<17.46){let p=maw.position;lens(p.x*.25-41*range(15.83,16.9),p.y-21,136-9*(t-14.32),p.x,p.y-8,p.z,51)}
else lens(1,15,135+32*range(17.73,19.95),0,38,0,51);
cinCam.aspect=cam.aspect;if(cam.aspect<1.45)cinCam.fov=Math.min(100,cinCam.fov*1.45/cam.aspect);
cinCam.position.y+=boom*1.28*sin(t*66);cinCam.rotateZ(.017*boom*sin(t*72));cinCam.updateProjectionMatrix();dome.position.copy(cinCam.position);
$('shotName').textContent=t<1.24?'':t<4.72?'사카즈키':t<7.37?'쿠잔':t<9.9?'아이스 블록':t<12.87?'페잔트 백':t<14.82?'명구':t<17.8?'':t<20.52?'빙화 충돌':'';
$('shotLine').style.width=100*t/clipDuration+'%';$('shade').style.backgroundColor='rgba(255,236,202,'+(.79*Math.exp(-((t-18.04)**2)/.028))+')';
renderer.render(battlefield,cinCam);if(!previewOnly)cockpitRide(boom,bellRide(t-12,.35),true)}

// Every model viewer shares a neutral environment, lens and a separate preview clock.
const bench=document.createElement('nav');
bench.id='viewBench';bench.hidden=true;bench.setAttribute('aria-label','모델 비교 설정');
bench.innerHTML='<button id=angle0>정면</button><button id=angle45>45°</button><button id=angle90>측면</button><button id=angle180>후면</button><button id=speed31 title="동작 속도">1×</button><button id=freeze31>일시정지</button><button id=fx31>효과 ON</button>';
document.body.append(bench);
let angle=0,dist=70,dragX=null,model,poseModel,demoSkill=-1;
const inspectionClock={
 speed:1,stopped:false,effects:true,resumeAudio:false,started:0,elapsed:0,
 tick(){
 const now=performance.now();if(!this.stopped)this.elapsed+=(now-this.started)*.001*this.speed;
 this.started=now;return this.elapsed
 },
 reset(){
 this.elapsed=0;this.started=performance.now();this.resumeAudio=false;
 forgetDrag();this.highlight(null);this.update()
 },
 open(room=false){frameBar.classList.remove("wing");bench.classList.toggle('roomMode',room);bench.hidden=false;this.reset();this.update()},
 close(){setBones(false);frameBar.hidden=true;bench.hidden=true;this.stopped=false;this.speed=1;this.effects=true;this.resumeAudio=false},
 syncVoice(){
 audioEl.playbackRate=this.speed;
 if(this.stopped){audioEl.pause();this.resumeAudio=true}
 },
 highlight(degree){for(let a of [0,45,90,180])$('angle'+a).setAttribute('aria-pressed',String(a===degree))},
 update(){
 frameBar.hidden=!this.stopped;
 if(!this.stopped)setBones(false);
 $('time31').textContent=this.elapsed.toFixed(3)+' s';
 $('speed31').textContent=this.speed+'×';
 $('freeze31').textContent=this.stopped?'재생':'일시정지';
 $('freeze31').setAttribute('aria-pressed',String(this.stopped));
 $('fx31').textContent=this.effects?'효과 ON':'효과 OFF';
 $('fx31').setAttribute('aria-pressed',String(!this.effects));
 }
};
for(let degree of [0,45,90,180])$('angle'+degree).onclick=()=>{
 forgetDrag();angle=degree*PI/180;inspectionClock.highlight(degree)
};
$('speed31').onclick=()=>{
 const v=inspectionClock;v.tick();v.speed=v.speed===1?.5:v.speed===.5?.25:1;
 audioEl.playbackRate=v.speed;v.update()
};
$('fx31').onclick=()=>{inspectionClock.effects=!inspectionClock.effects;inspectionClock.update()};
$('freeze31').onclick=()=>{
 const v=inspectionClock;v.tick();v.stopped=!v.stopped;
 if(v.stopped){v.resumeAudio=!audioEl.paused&&!audioEl.ended;audioEl.pause()}
 else if(v.resumeAudio){audioEl.play().catch(()=>{});v.resumeAudio=false}
 v.update()
};
function setupStudio(target){
 target.environment=horizon;target.background=new T.Color(0x15283e);
 const sky=new T.HemisphereLight(0xfff9ee,0x8a9ec4,1.03);
 const front=new T.DirectionalLight(0xffebce,1.98),rim=new T.DirectionalLight(0x6cecfc,2.9);
 front.position.set(-3,6,5);rim.position.set(3,3,-4);target.add(sky,front,rim);
 return target
}
const studio=setupStudio(new T.Scene()),portrait=new T.PerspectiveCamera(32,1,.025,550);
function orbitPortrait(target,y,x=0){
 portrait.aspect=cam.aspect;portrait.updateProjectionMatrix();
 const d=dist*(1+.55*Math.max(0,1-cam.aspect))*(innerHeight<470&&dist>100?1.09:1);
 portrait.near=Math.max(.06,d*.013);portrait.updateProjectionMatrix();
 portrait.position.set(x+sin(angle)*d*cos(inspectPitch),y+d*sin(inspectPitch),cos(angle)*d*cos(inspectPitch));
 portrait.lookAt(x,y,0);renderInspection(target,portrait)
}
// Pose inspection is local to the viewer. Never pause, seek or draw over a race.
const frameBar=document.createElement('div'),bonesLayer=document.createElement('canvas');
frameBar.id='poseControls';frameBar.hidden=bonesLayer.hidden=true;
bonesLayer.id='jointOverlay';bonesLayer.setAttribute('aria-hidden','true')
frameBar.innerHTML='<button id="bone31" aria-pressed="false">관절 표시</button><button id="back31" aria-label="한 프레임 이전">−1F</button><output id="time31"></output><button id="next31" aria-label="한 프레임 다음">+1F</button>';
document.body.append(bonesLayer,frameBar);
let showBones=false;
function setBones(enabled){
 showBones=enabled;$('bone31').setAttribute('aria-pressed',String(enabled));bonesLayer.hidden=!enabled;
}
$('bone31').onclick=()=>setBones(!showBones);
function inspectStep(dir){
 if(mode!=='viewer'||!inspectionClock.stopped)return;
 const t=inspectionClock.elapsed,dt=Math.max(0,t+dir/30)-t;
 inspectionClock.elapsed+=dt;
 if(inspectionClock.resumeAudio&&Number.isFinite(audioEl.duration)){
 const t=audioEl.currentTime+dt;
 audioEl.currentTime=clamp(t,0,Math.max(0,audioEl.duration-.001))
 }
 inspectionClock.update()
}
$('back31').onclick=()=>inspectStep(-1);$('next31').onclick=()=>inspectStep(1);
function showSkeleton(target,lens){
 if(!showBones||!inspectionClock.stopped)return;
 const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio,2);
 if(bonesLayer.width!==Math.round(w*d)||bonesLayer.height!==Math.round(h*d)){
 bonesLayer.width=Math.round(w*d);bonesLayer.height=Math.round(h*d)
 }
 const ctx=bonesLayer.getContext('2d');ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 const pos=node=>node.getWorldPosition(V());
 function trace(pts,color){
 let screen=pts.map(q=>q.project(lens)).map(v=>[(v.x+1)*w*.5,(1-v.y)*h*.5,v.z]);
 if(screen.some(([x,y,z])=>!(Math.abs(z)<=1)))return
 ctx.lineJoin='round';ctx.beginPath();for(let [x,y] of screen)ctx.lineTo(x,y)
 ctx.lineWidth=5;ctx.strokeStyle='#08172ebd';ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle=color;ctx.stroke();
 for(let [x,y] of screen){ctx.beginPath();ctx.arc(x,y,4,0,PI*2);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#08172e';ctx.stroke()}
 }
 target.traverseVisible(o=>{
 if(o.ikDebug){const {a,b,c,leg,space}=o.ikDebug;
 trace([a,b,c].map(p=>p.clone().applyMatrix4(space.matrixWorld)),leg?'#ffce66':'#6affec')}
 if(/^(UpperLeg|Thigh)\.[LR]$/.test(o.name)){
 const side=o.name.slice(-2),k=o.getObjectByName('LowerLeg'+side)||o.getObjectByName('Shin'+side),f=o.getObjectByName('Foot'+side)
 if(k)trace([pos(o),pos(k),f?pos(f):k.localToWorld(V(0,-.96,.09))],'#ffce66')
 }
 if(o.name==='Rifle')trace([pos(o),o.localToWorld(V(0,.116,2.247))],'#ff809b')
 })
}

function renderInspection(target,lens){
 const hiddenFX=[];
 if(!inspectionClock.effects)target.traverseVisible(o=>{
 if(o.isSprite||o.userData.previewFX||o.material?.blending===T.AdditiveBlending){
 hiddenFX.push(o);o.visible=false}
 });
 try{renderer.render(target,lens);showSkeleton(target,lens)}finally{for(const o of hiddenFX)o.visible=true}
}
const btn=document.createElement('button');btn.innerText='아오키지 3D';btn.id='view3';$('tools').prepend(btn);
const help=document.createElement('div');help.style.cssText='position:absolute;bottom:4%;left:50%;transform:translateX(-50%);background:#061a31df;padding:10px 18px;white-space:nowrap;font-size:13px';help.hidden=true;help.innerText='드래그로 회전　 ·　 휠로 확대　 ·　 Esc 닫기';document.body.append(help);
btn.onclick=()=>{
if(mode==='viewer'){home();return}
if(mode!=='intro')return;
redBtn.hidden=true;viewRed=false;if(!model){giants[1](350);model=actor.clone();poseModel=iceCloneRig(model);model.position.set(0,0,0);model.visible=true;studio.add(model);model.children[0].rotation.set(0,0,0);model.children[0].children[0].rotation.set(.06,0,0);giants[1](0)}
inspectionClock.open();demoSkill=-1;angle=0;dist=54;replay.hidden=true;mode='viewer';$('intro').hidden=$('guide').hidden=$('choices').hidden=$('voices').hidden=$('sound').hidden=btn.hidden=true;$('home').hidden=help.hidden=false;$('home').innerText='닫기';
};
document.getElementById("shade").style.pointerEvents="none";
const touchPoints=new Map();
let pinch=null,inspectPitch=0;
function forgetDrag(){touchPoints.clear();pinch=null;dragX=null;inspectPitch=0}
function pinchSpan(){let [a,b]=[...touchPoints.values()];return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
renderer.domElement.onpointerdown=e=>{
 if(mode!=='viewer')return;
 renderer.domElement.setPointerCapture(e.pointerId);
 touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(touchPoints.size===2)pinch={span:pinchSpan(),at:dist};
};
renderer.domElement.onpointermove=e=>{
 const p=touchPoints.get(e.pointerId);
 if(mode!=='viewer'||!p)return;
 const dx=e.clientX-p.x,dy=e.clientY-p.y;
 p.x=e.clientX;p.y=e.clientY;
 if(touchPoints.size>1&&pinch){dist=clamp(pinch.at*pinch.span/pinchSpan(),43,301);return}
 inspectionClock.highlight(null);angle+=dx*.009;inspectPitch=clamp(inspectPitch+dy*.005,-.95,.95);
};
renderer.domElement.onpointerup=renderer.domElement.onpointercancel=renderer.domElement.onlostpointercapture=e=>{touchPoints.delete(e.pointerId);pinch=null};
window.addEventListener('wheel',e=>{if(mode==='viewer')dist=clamp(dist+e.deltaY*.075,43,301)});
help.style.cssText+=';display:flex;align-items:center;gap:6px;bottom:3%;padding:7px;border-radius:12px;max-width:98vw;box-sizing:border-box';
help.innerHTML='';
for(let [i,label] of ['얼굴','파르티잔','페잔트 백','아이스 에이지','전신'].entries()){
 let b=document.createElement('button');b.textContent=label;
 b.style.cssText='position:static;transform:none;translate:none;font-size:clamp(11px,1.65vw,16px);padding:9px clamp(3px,1vw,16px);border:0;border-radius:7px;box-shadow:none';
 b.onclick=()=>{demoSkill=i===4?-2:i-1;inspectionClock.reset();dist=i===4?258:i?259:54;angle=i?.22:0;audioEl.pause();if(i&&i<4){speak(i);inspectionClock.syncVoice()}b.blur()};help.append(b)}
const redBtn=document.createElement('button');redBtn.textContent='아카이누 3D';redBtn.id='red3';btn.after(redBtn);
let viewRed=false,redRig,redMode=0,redHound,redFist;let redLeft49,redPet49;
const redBar=help.cloneNode(false);redBar.id='redBar';document.body.append(redBar);
redBar.hidden=true;
const redStudio=setupStudio(new T.Scene());
function switchRed(i){
 redMode=i;inspectionClock.reset();angle=[-.18,-.23,.58,.66,-.54,.2][i];dist=[56,248,217,229,234,266][i];
 for(let [n,b] of [...redBar.children].entries()){b.style.background=i===n?'#ffd8b2':'#283a50';b.style.color=n===i?'#261020':'white'}
}
for(let [i,title] of ['얼굴','전신','명구','견신홍련','대분화','유성화산'].entries()){
 let b=help.children[0].cloneNode(false);b.textContent=title;b.onclick=()=>{switchRed(i);b.blur()};redBar.append(b)}
redBtn.onclick=()=>{
 if(mode!=='intro')return;
 if(!redRig){redRig=detail49(createRedAdmiral(redStudio));redFist=magmaFist(redRig.body);redHound=magmaHound(redRig.body);redPet49=hellhound49(redHound);redLeft49=twin49(redRig);redLeft49.glove=redRig.punch.getObjectByName("gloved").clone();redRig.body.add(redLeft49.glove);redLeft49.parts=Object.values(redLeft49)}
 viewRed=true;mode='viewer';inspectionClock.open();switchRed(0);document.activeElement.blur();
 for(let o of [btn,replay,redBtn,$('intro'),$('guide'),$('choices'),$('voices'),$('sound')])o.hidden=true;
 redBar.hidden=$('home').hidden=false;$('home').innerText='닫기'
};
function viewRedModel(){
 const {root,body,head,upper,lower,elbow,punch,mantle}=redRig;
 let t=inspectionClock.tick(),u=t%4.6;
 let active=redMode>=2,fire=active?hill((u-.86)/.58)*(1-hill((u-3.46)/.94)):0;
 let wind=active?hill(u/.79)*(1-hill((u-.71)/.56)):0;
 const paired=redMode>=3,showFX=inspectionClock.effects
 if(!paired)redRig.boil65(0,0);redRig.free.visible=!paired
 for(let arm of redLeft49.parts)arm.visible=paired
 if(paired){
  const volley=redMode===5
  const f=30*u-54
  redFist.visible=redHound.visible=false
  molten.uniforms.t.value=t
  perform49(redRig,redLeft49,volley?1:redMode===3?2:0,(volley?3556:redMode===3?3838:3264)+f,t,0,showFX)
  if(showFX&&redMode===3&&f>0&&f<72){
   redHound.visible=true;redHound.position.copy(redLeft49.punch.position)
   redHound.position.z+=24*hill(f/22)
   redHound.scale.setScalar(1.26*pass35(f,0,16,48,72))
   redHound.rotation.set(0,0,0);redHound.getObjectByName('hinge').rotation.x=.32+.52*bellRide(f-34,14)
   redHound.userData.extend52(redLeft49.punch.getWorldPosition(V()),f);redPet49(3838+f)
  }
  for(const part of punch.children)if(part.name==='gloved'||part.isMesh||part.isSprite)part.visible=part.name==='gloved'?!showFX:showFX
  redLeft49.punch.visible=showFX
  const g=redLeft49.glove,h=redLeft49.punch
  g.visible=!showFX
  if(!showFX){g.position.copy(h.position);g.quaternion.copy(h.quaternion);g.scale.copy(h.scale);g.scale.x*=-1}
  orbitPortrait(redStudio,volley?16:10,volley?0:-4)
  return
 }
 if(redMode===3)redPet49(3837+u*30)
 
 molten.uniforms.t.value=t;root.rotation.y=0;body.rotation.set(.012*sin(t*1.8)+.19*fire,-.4*wind+.31*fire,.09*wind-.068*fire);
 head.rotation.set(.095+.025*sin(t*1.6)-.11*fire,-body.rotation.y*.71+.046*sin(t),-.025);
 mantle.rotation.x=.045+.017*sin(t)+.25*fire;
 if(active)punch.position.set(-19+10*fire,4+10*wind+13*fire,12-10*wind+20*fire);else punch.position.set(-21.5,-12.9,6.1);
 const fiery=active&&inspectionClock.effects;redRig.cinders(t,fiery?.22+.78*fire:0);
 redRig.express(t,Math.max(fire,wind,.65*bellRide(u-1.5,1)),.82*bellRide(u-1.37,.41));
 for(let item of punch.children){if(item.name==='gloved')item.visible=!fiery;else if(item.isMesh||item.isSprite)item.visible=fiery}
 lower.material=fiery&&fire>.19?molten:upper.material;
 punch.scale.setScalar(.79+.43*fire);punch.rotation.set(-.33+.28*fire,0,0);
 elbow.position.set(-18-6*wind+5*fire,5+9*wind+9*fire,3-7*wind+14*fire);
 redRig.plant(fire,wind);
 rigidArm(upper,lower,elbow,punch,V(-14,18,1),V(-35,1,-9),16.87,15.65);
 for(let [i,o] of [redFist,redHound].entries()){
 o.visible=fiery&&redMode===i+2&&fire>.01;if(!o.visible)continue;
 o.position.copy(punch.position);o.position.z+=11*fire;o.rotation.set(-.09,.1,.08*sin(t*3));o.scale.setScalar(1.14*fire)}
 redHound.getObjectByName('hinge').rotation.x=.38+.22*sin(t*4);
 let y=[45,7,11,11][redMode],x=active?-5:0;
 redRig.react50(t,fire,fiery);orbitPortrait(redStudio,y,x);
}

function showModel(){if(!$('inspection').hidden){castRoom.render();return}if(viewRed){viewRedModel();return}
 let elapsed=inspectionClock.tick(),active=demoSkill>=0;
 let t=active?elapsed:-1.18;
 poseModel(t,active?demoSkill:1);
 const body=model.children[0],head=body.children[0];
 if(!active){let breath=elapsed;body.rotation.set(.009*sin(2*breath),0,0);body.position.set(0,15+.16*sin(2*breath),0);head.rotation.set(.045+.018*sin(1.7*breath),.032*sin(breath),-.012)}
 for(let [i,b] of [...help.children].entries()){b.style.background=i===(demoSkill===-2?4:demoSkill+1)?'#a6f2ff':'#163553';b.style.color=i===(demoSkill===-2?4:demoSkill+1)?'#071932':'#edfaff'}
 let y=active?(demoSkill===2?13:6):demoSkill===-2?5:47.4;
model.rotation.y=0;orbitPortrait(studio,y)}
let aboard=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const viewRide=document.createElement('button');
function labelRide(){viewRide.innerText=(aboard?'탑승 시점':'추격 시점')+(phoneMode?'':' · C')}
viewRide.onclick=()=>{if(flying34)return;aboard=!aboard;labelRide();viewRide.blur()};labelRide();$('tools').prepend(viewRide);
let flying34=false,previousView34=null;
function flightMode34(next){ride107.reset();ride84.reset();
 if(next&&!flying34){previousView34=aboard;aboard=true}
 if(!next&&flying34){aboard=previousView34;previousView34=null}
 flying34=next;document.body.classList.toggle('flight34',next);labelRide()
}
$('fly34').onclick=()=>choose(4200,0,true);
$('abyss140').onclick=()=>choose(4200,4195,true)
$('bird34').onclick=()=>choose(4200,2560,true);
$('bay39').onclick=()=>choose(4200,1810,true)
$('ice40').onclick=()=>choose(4200,780,true)
$('ace44').onclick=()=>choose(4200,377,true)
$('maw43').onclick=()=>choose(4200,1130,true)
$('deck42').onclick=()=>choose(4200,2900,true)
$('quake76').onclick=()=>choose(4200,4117,true);$('crew66').onclick=()=>choose(4200,3943,true);$('volcano39').onclick=()=>choose(4200,3150,true)
// Each crest has its own climb and dive length. Smooth derivatives on both sides of the apex.
const banks34=[
 [9,65,119,15,-5],[116,148,184,0,1.72],[179,216,259,0,-2.85],[249,277,303,0,1.81],[295,350,418,29,-8.9],[445,491,535,6,-5],[681,746,805,14,-8],
 [916,975,1016,16,6],[1044,1061,1090,6,-4],[1114,1149,1187,10,5],
 [1310,1388,1451,10,-5],[1493,1554,1623,8,7],[1652,1691,1718,13,-4.5],[1704,1734,1753,0,3.25],[1741,1787,1843,23,-9.2],
 [1951,2019,2079,23,-8.4],[2045,2087,2120,0,5.2],[2105,2152,2204,17,8.1],[2190,2226,2260,0,-4.6],[2240,2293,2334,14,-5.5],
 [2365,2403,2450,17,7.3],[2472,2513,2558,20,-8.2],[2560,2597,2638,14,7.1],[2641,2678,2713,9,-5],[2709,2729,2744,8,3.2],
 [2753,2775,2796,6.6,-6.3],[2788,2813,2834,0,4.1],[2821,2861,2892,20,-7.2],
 [3141,3192,3255,12,-6],[3242,3314,3402,18,7],[3413,3478,3531,12,-8],
 [3525,3625,3703,20,7],[3690,3770,3841,12,-6],[3829,3922,3999,16,8],[4000,4101,4185,24,-5]
]
function pass35(s,a,b,c,d){return hill((s-a)/(b-a))*(1-hill((s-c)/(d-c)))}
// Follow intentional rolls while damping shake independently from the course and voice clock.
const stable39=(()=>{
 const rotation=new T.Quaternion()
 let dist=-100,stamp=-5,lens=80
 return function(s,dt,on){
 if(!on){dist=-100;return}
 const delta=s-dist,elapsed=time-stamp
 if(delta<0||delta>11||elapsed<0||elapsed>.19){
 rotation.copy(cam.quaternion);lens=cam.fov
 }else if(mode!=='pause'&&(delta>0||count>0)){
 const tick=Math.min(.075,dt)
 const response=1-Math.exp(-tick*36)
 rotation.slerp(cam.quaternion,Math.min(response,3.13*tick/Math.max(.00001,rotation.angleTo(cam.quaternion))))
 lens+=clamp((cam.fov-lens)*(1-Math.exp(-tick*24)),-115*tick,115*tick)
 }
 cam.quaternion.copy(rotation);cam.fov=lens
 dist=s;stamp=time
 }
})()

function ride35(s){
 if(s<80||s>422)return
 const tunnel=pass35(s,87,125,275,303),duck=bellRide(s-292,9),rise=pass35(s,287,302,326,370)
 const dodge=bellRide(s-305,10),float=bellRide(s-352,17),look=pass35(s,170,212,244,288)
 const q=pass35(s,80,116,353,380),narrow=hill((1.15-cam.aspect)/.68)
 const low=road(s,me.x,2.16+flight34(s,3)-.25*duck+.027*sin(16*time))
 const ahead=road(s+12,flight34(s+12,4),2.18+flight34(s+12,3)+.9*tunnel+2.4*rise)
 ahead.y+=1.1*look-4.8*float
 const target=ahead.clone()
 if(narrow>0){
  const hold=pass35(s,248,285,320,340)*narrow;
  target.x-=2.15*hold;target.y-=1.16*hold;
  low.z+=.56*narrow*tunnel
 }
 if(look>0&&firstHand){
 const wrist=firstHand.localToWorld(V(0,3,0)),unit=wrist.sub(low).normalize()
 target.lerp(unit.multiplyScalar(12).add(low),look*.58)
 }
 cam.position.lerp(low,q);shotCam.position.copy(low);shotCam.lookAt(target)
 cam.quaternion.slerp(shotCam.quaternion,q)
 const bank=(flight34(s+5,4)-flight34(s-5,4))*.1
 cam.rotateZ(q*(.78*bank+.057*sin(.177*s)*tunnel-.18*dodge+.18*float))
 cam.fov+=(81+narrow*(19+6*tunnel)+5*tunnel-11*look+13*dodge+9*rise-11*float-cam.fov)*q
 if(tunnel>.52)zoneLabel.innerText='빙결 해협　 /　 전선 돌파'
 if(rise>.28)zoneLabel.innerText='아이스 파르티잔　 /　 긴급 상승'
}

const dives36=[[1715,1724,1742,1754],[2076,2083,2104,2117],[2444,2451,2472,2485],[2550,2559,2564,2576],[2792,2799,2817,2826]];
function flight34(s,axis){
 let value=axis===3?-.87*pass35(s,99,128,282,302):0;
if(axis===3&&s>1630&&s<2920)for(const w of dives36)value-=.83*pass35(s,...w)
 for(const w of banks34){if(s<=w[0]||s>=w[2])continue;
 const t=s<w[1]?(s-w[0])/(w[1]-w[0]):(w[2]-s)/(w[2]-w[1]);
 value+=w[axis]*t*t*t*(10+t*(6*t-15))}
 return value
}
function soar34(s){
 const height=flight34(s,3),next=flight34(s+8,3),last=flight34(s-8,3)
 const slope=(next-last)/16,bank=(flight34(s+8,4)-flight34(s-8,4))/16
 cam.position.y+=height;cam.rotateY(-bank*.72);cam.rotateX(.72*Math.atan(slope)-.008*height)
 cam.rotateZ(clamp(.94*bank+.028*(next+last-2*height),-.35,.35));cam.fov+=Math.min(14,Math.max(0,-slope)*18+height*.18)
}

const cab=new T.Scene(),eye=new T.PerspectiveCamera(68,1,.01,15),dash=new T.Group();
const fill74=new T.HemisphereLight(0xd4ffff,0x3568aa,2);cab.add(fill74);let rimRide=new T.DirectionalLight(0xb6efff,3);rimRide.position.set(-2,5,1);cab.add(rimRide,dash);
const trimRide=new T.MeshStandardMaterial({color:0x253849,metalness:.55,roughness:.31}),rubberRide=new T.MeshStandardMaterial({color:0x090e18}),ledRide=new T.MeshBasicMaterial({color:0x57fff6});
function panelRide(geo,mat,x,y,z,a=0){let m=new T.Mesh(geo,mat);dash.add(m);m.position.set(x,y,z);m.rotation.z=a;return m}
for(let k of [-1,1]){
panelRide(new T.CylinderGeometry(.041,.041,.69,16),trimRide,k*.47,-.591,-.96,-k*1.22);
panelRide(new T.CylinderGeometry(.067,.067,.32,16),rubberRide,k*.77,-.501,-.96,-k*1.4);
for(let n=0;n<8;n++)panelRide(new T.CylinderGeometry(.07,.07,.016,16),n===0?ledRide:trimRide,k*(.63+n*.037),-.525+n*.0063,-.96,-k*1.4);
let cow=panelRide(new T.BoxGeometry(.53,.21,.22),trimRide,k*.31,-.765,-1.19,k*.38);
panelRide(new T.BoxGeometry(.45,.014,.025),ledRide,k*.31,-.654,-1.074,k*.38);
}
panelRide(new T.CylinderGeometry(.24,.26,.16,8),rubberRide,0,-.68,-1.11).rotation.x=PI/2;
for(let n=-9;n<=9;n++)panelRide(new T.BoxGeometry(.012,.034,.02),Math.abs(n)>7?new T.MeshBasicMaterial({color:0xff7241}):ledRide,.206*sin(n*.14),-.68+.206*cos(n*.14),-1.02,-n*.14);
let visor=document.createElement('canvas');visor.width=1600;visor.height=900;visor.style.cssText='width:100%;height:100%;pointer-events:none;opacity:0;z-index:0';document.body.append(visor);
let ridePen=visor.getContext('2d'),gr=ridePen.createRadialGradient(800,450,160,800,450,840);gr.addColorStop(0,'#bffaff00');gr.addColorStop(.67,'#95f3ff27');gr.addColorStop(1,'#ddffffec');ridePen.fillStyle=gr;ridePen.fillRect(0,0,1600,900);
for(let n=0;n<115;n++){let a=n*2.4,x=800+950*cos(a),y=450+565*sin(a);ridePen.beginPath();ridePen.moveTo(x,y);for(let j=0;j<9+7*sin(n);j++){x-=41*cos(a+sin(n+9*j));y-=26*sin(a+cos(n+5*j));ridePen.lineTo(x,y);if(j%3===1){ridePen.lineTo(x-43*cos(a+.85),y-28*sin(a+.85));ridePen.moveTo(x,y)}}ridePen.lineWidth=1.2+sin(n);ridePen.strokeStyle='#d6ffffaa';ridePen.stroke()}
// V86-87. The bars, forearms and hands share cockpit space. Only the grips inherit dash banking.
