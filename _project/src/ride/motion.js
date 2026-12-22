const ride84=(()=>{
 const canvas=renderer.domElement
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
 const rise=(t,a,b)=>smooth((t-a)/(b-a))
 let t=-1,back=0,thrust=1,kick=0,lean=0,locked=0,down=null,ax=0,ay=0,yaw=0,pitch=0
 function reset(){reset85();t=-1;down=null;back=kick=lean=locked=ax=ay=yaw=pitch=0;thrust=1}
 canvas.addEventListener('pointerdown',e=>{
  if(!flying34||mode!=='race'||down||e.button!==0)return
  down={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId)
 })
 canvas.addEventListener('pointermove',e=>{
  if(down?.id!==e.pointerId)return
  ax=clamp((down.x-e.clientX)*1.75/innerWidth,-.89,.89)
  ay=clamp((down.y-e.clientY)*.99/innerHeight,-.48,.48)
 })
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,e=>{
  if(down?.id===e.pointerId){down=null;ax=ay=0}
 })
 function hold(dt){
  if(me.s<973||me.s>987||t>=2.62)return false
  const prev=t;t=Math.max(0,t)+dt
  const at=x=>prev<x&&t>=x,boom=spatial34.emit,fx=spatial34.impact58
  if(at(0)){boom(0,0,-2,155,29,.86,.55);boom(-2,1,-4,7800,240,.82,.68,true,4);fx('crunch',-.36,.56,.7)}
  for(const [u,k] of [[.19,-1],[.41,1],[.53,-1],[.85,1],[1.31,-1],[1.55,1],[1.65,-1]]){
   if(at(u)){boom(k*2,1,-1,7600,1200,.18,.24,true);fx('crunch',k*.87,.17,1.6-u*.36)}
  }
  if(at(1.78)){fx('crunch',0,.87,1.24);boom(0,0,-2,186,32,.65,.49);boom(2,1,-2,8900,580,1.12,.64,true,-4)}
  if(at(2.02))boom(-3,1,-4,440,4800,1.08,.38,true,6)
  locked=rise(t,0,.53)*(1-rise(t,1.78,2.14))
  back=(10.6*(1-Math.pow(1-clamp(t/.57),3))+.65*Math.sin(11*t)*rise(t,0,.14)*(1-rise(t,.28,.77)))*(1-rise(t,1.81,2.62))
  thrust=1-.97*locked+.45*rise(t,1.77,2.05)*(1-rise(t,2.2,2.62))
  return true
 }
 // Station and story clocks stay monotone, even on backwards excursions.
 let float85=0,launch85=0,wing85=0,prev85=-1,prevQ=-1,weightAge=0,light85=0,fire85=0
 const gy=document.createElement('button')
 gy.id='look85';gy.type='button';gy.hidden=true;gy.title='지금 기기 방향을 정면으로 설정합니다'
 $('tools').insertBefore(gy,$('pause'))
 let sensor=false,baseline=null,gx=0,gypos=0,session=0,deadline
 const orient=new T.Euler(0,0,0,'YXZ'),rot=new T.Quaternion(),delta=new T.Quaternion(),screenTurn=new T.Quaternion(),forward=new T.Vector3()
 const adjust=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/2),axis=new T.Vector3(0,0,1)
 const rad=Math.PI/180
 function recenter(){baseline=null;gx=gypos=0}
 function stopSensor(message='자이로 OFF'){
  clearTimeout(deadline);session++;sensor=false;recenter()
  window.removeEventListener('deviceorientation',sample)
  window.removeEventListener('orientationchange',recenter)
  screen.orientation?.removeEventListener?.('change',recenter)
  gy.textContent=message;gy.setAttribute('aria-pressed','false')
 }
 function sample(e){
  if(!sensor||![e.alpha,e.beta,e.gamma].every(Number.isFinite))return
  orient.set(e.beta*rad,e.alpha*rad,-e.gamma*rad,'YXZ')
  screenTurn.setFromAxisAngle(axis,-(screen.orientation?.angle??window.orientation??0)*rad)
  rot.setFromEuler(orient).multiply(adjust).multiply(screenTurn)
  if(!baseline){baseline=rot.clone().invert();clearTimeout(deadline);gy.textContent='자이로 ON';gy.setAttribute('aria-pressed','true')}
  delta.multiplyQuaternions(baseline,rot)
  forward.set(0,0,-1).applyQuaternion(delta)
  gx=clamp(Math.atan2(-forward.x,-forward.z),-.91,.91)
  gypos=clamp(Math.asin(clamp(forward.y,-1,1)),-.46,.46)
 }
 gy.onclick=async()=>{
  if(sensor){stopSensor();return}
  const token=++session
  try{
   const D=window.DeviceOrientationEvent
   if(!D){stopSensor('센서 미지원');return}
   if(typeof D.requestPermission==='function'){
    const permission=await D.requestPermission()
    if(token!==session)return
    if(permission!=='granted'){stopSensor('권한 필요');return}
   }
   sensor=true;gy.textContent='정면 설정 중'
   window.addEventListener('deviceorientation',sample)
   window.addEventListener('orientationchange',recenter)
   screen.orientation?.addEventListener?.('change',recenter)
   deadline=setTimeout(()=>{if(!baseline)stopSensor('센서 미감지')},2600)
  }catch{if(token===session)stopSensor('센서 사용 불가')}
 }
 stopSensor()
 function sensorUI(on){
  gy.hidden=!(phoneMode&&on)
  if(!on&&sensor)stopSensor()
 }

 function reset85(){sonic89.stop();dive88.reset();pilot87.reset();stopSensor();gy.hidden=true;prev85=prevQ=-1;float85=launch85=wing85=weightAge=light85=fire85=0}
 function motion85(s){
  const age=epoch76<0?-1:harbourClock80(time-epoch76)
  const cue=x=>prev85>=0&&prev85<x&&s>=x, quake=x=>prevQ>=0&&prevQ<x&&age>=x
  const boom=spatial34.emit
  const glare=pass35(s,2342.3,2343.68,2344.8,2368)
  const rebound=pass35(s,2343.34,2346.8,2348,2369)
  light85=glare
  wing85=pass35(s,2513,2556,2629,2659)
  const e=s<2000?(s-1785)/39:(s-3923)/34
  launch85=rise(e,0,.41)*(1-rise(e,.46,1))
  fire85=pass35(e,-.27,-.07,.055,.46)
  const rise85=pass35(age,19.14,19.88,20.24,20.91)
  float85=rise85+pass35(age,7.12,7.59,7.89,8.31)
  weightAge=age<12?age-7.12:age-19.14
  if(launch85||fire85){
   const lift=pass35(e,0,.24,.25,.54),fall=pass35(e,.44,.69,.71,1)
   cam.position.y+=launch85*(s<2000?16:23)
   cam.position.x+=launch85*6;cam.position.z+=7*lift
   cam.rotateX(.38*lift-.39*fall);cam.rotateZ(-.39*launch85+.27*fall)
   cam.fov=Math.min(116,cam.fov+11*lift+7*fall)
   kick+=lift-.65*fall
   zoneLabel.textContent=e<.03?'견신홍련　 /　 마그마 속으로':e<.5?'화산 분출　 /　 공중 사출':'자유 낙하　 /　 전장 복귀'
  }
  if(glare||rebound){
   cam.translateZ(6.3*rebound);cam.rotateZ(-.152*rebound);cam.rotateX(.084*rebound)
   kick+=rebound;cam.fov+=5*rebound
   zoneLabel.textContent='광속 발차기　 /　 섬광 직격'
  }
  if(wing85){
   cam.rotateZ(wing85*(.4*sin((s-2540)*.081)+.05*sin(time*4.4)))
   cam.fov+=wing85*7
   zoneLabel.textContent='불사조 마르코　 /　 날개 위로'
  }
  if(float85){
   cam.rotateZ(.235*float85);cam.fov-=7*float85
   zoneLabel.textContent='흔들흔들　 /　 무중력'
  }
  if(t<0||t>=2.62)thrust=1-.86*float85-.76*glare+.4*launch85+.22*wing85
  if(cue(1785)||cue(3923)){boom(0,-4,0,97,29,.85,.38);boom(2,-4,-3,420,4900,1.26,.43,true,-4)}
  if(cue(2343.5)){boom(1,0,-2,2860,2180,1.06,.041);boom(-3,0,-2,7900,380,.63,.29,true,3)}
  for(const at of [2551,2593,2634])if(cue(at)){boom(-4,-1,-3,610,166,1.09,.42,true,5);boom(3,-1,-3,1750,372,.77,.22,true,-4)}
  if(quake(7.22)||quake(19.29))boom(0,-1,-2,79,32,1.18,.19)
  if(quake(8.03)||quake(20.53))boom(-2,3,-4,260,3300,.77,.28,true,4)
  prev85=s;prevQ=age
 }
 const optics=new T.Scene(),gravel=new T.Scene()
 const uniforms85={source:{value:null},phase:{value:new T.Vector4()}}
 const glass=new T.ShaderMaterial({uniforms:uniforms85,depthWrite:false,depthTest:false,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`
  varying vec2 v; uniform sampler2D source; uniform vec4 phase;
  float salt(vec2 p){vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));h+=dot(h,h.zxy+33.33);return fract((h.x+h.y)*h.z);}
  float cloud(vec2 p){
   vec2 a=floor(p),u=fract(p);u=u*u*(3.-2.*u);
   return mix(mix(salt(a),salt(a+vec2(1.,0.)),u.x),mix(salt(a+vec2(0.,1.)),salt(a+1.),u.x),u.y);
  }
  void main(){
   float flash=phase.x,hot=phase.y,t=phase.z;
   vec2 p=v-.5,q=p*vec2(phase.w,1.);
   vec2 x=q*3.8+vec2(.25*t,t*2.4);
   float n=cloud(x+.47*cloud(2.8*x))+.32*cloud(4.*x)+.14*cloud(11.*x);
   vec2 uv=v+hot*.031*vec2(n-.7,cloud(x*2.)-.5);
   vec3 rgb=texture2D(source,uv).rgb;
   if(hot>0.){
    float density=smoothstep(.12,.84,n+.59*length(p)+.16-v.y*.31);
    vec3 fire=mix(vec3(.16,.006,.002),vec3(1.,.115,.012),smoothstep(.3,.69,n));
    fire+=vec3(.95,.74,.21)*smoothstep(.75,1.02,n);
    rgb=mix(rgb,fire,density*hot*.95)+vec3(.32,.047,.006)*hot;
   }
   if(flash>0.){
    vec3 glow=vec3(0.);
    for(int i=1;i<=5;i++){float a=float(i)*.034*flash;glow+=texture2D(source,v-a*p).rgb*.2;}
    float r=length(q),beam=exp(-abs(q.y+.13*q.x)*19.);
    vec3 tint=vec3(1.,.98,.67+.33*flash);
    rgb=mix(rgb,glow,.74*flash);
    rgb=mix(rgb,tint,smoothstep(.18,.99,flash)*.91)+vec3(1.,.84,.31)*flash*(.36*beam+.6*exp(-r*5.));
    rgb+=vec3(.13,.08,.01)*exp(-abs(r-.19)*24.)*flash;
   }
   gl_FragColor=vec4(rgb,1.);
  }`})
 const pane=new T.Mesh(new T.PlaneGeometry(2,2),glass);pane.frustumCulled=false;optics.add(pane)
 const rocks=new T.InstancedMesh(new T.DodecahedronGeometry(1),new T.MeshStandardMaterial({flatShading:true,transparent:true,roughness:1}),phoneMode?36:68)
 rocks.frustumCulled=false
 for(let i=0;i<rocks.count;i++)rocks.setColorAt(i,new T.Color([0x7a7061,0x545965,0xbdb3a4,0x8c9194][i%4]))
 const rim=new T.DirectionalLight(0xffffdc,2.1);rim.position.set(2,5,-4)
 gravel.add(rocks,rim,new T.HemisphereLight(0xfffbee,0x383446,1.34))
 function draw85(){
  if(!(float85||fire85||light85))return
  const clear=renderer.autoClear
  renderer.autoClear=false
  if(float85){
   const a=weightAge,fall=1-float85
   eye.aspect=cam.aspect;eye.updateProjectionMatrix()
   rocks.material.opacity=rise(float85,0,.32)
   for(let i=0;i<rocks.count;i++){
    const j=i*2.39996,h=sin(i*39.37+.4)**2,k=sin(i*14.3)**2
    const depth=1.6+k*9.5,r=.41+.96*h
    tmp.position.set(cos(j+a*.13)*r*depth*cam.aspect*.82,(r*sin(j+a*.13)-1.38*fall+.05*sin(i+3*a))*depth,-depth+.62*a)
    tmp.scale.set(.11+.1*h,.085,.17).multiplyScalar(.12+1.47*k*k)
    tmp.rotation.set(j+.57*a,i-a*.36,j+a*.63)
    tmp.updateMatrix();rocks.setMatrixAt(i,tmp.matrix)
   }
   rocks.instanceMatrix.needsUpdate=true;renderer.clearDepth();renderer.render(gravel,eye)
  }else{
   renderer.getDrawingBufferSize(size)
   let frame=u.frame.value
   if(!frame||frame.image.width!==size.x||frame.image.height!==size.y){
    frame?.dispose();frame=u.frame.value=new T.FramebufferTexture(size.x,size.y);frame.minFilter=frame.magFilter=T.LinearFilter
   }
   uniforms85.source.value=frame;uniforms85.phase.value.set(light85,fire85,time,cam.aspect)
   renderer.copyFramebufferToTexture(zero,frame);renderer.render(optics,lens)
  }
  renderer.autoClear=clear
 }

 function head(s,dt){
  let recoil=0
  kick=lean=0
  function impact(a,d,k){
   if(a<=0||a>=1)return
   const w=rise(a,0,.24)*(1-rise(a,.28,1))
   recoil+=d*w;kick+=w;lean+=k*w
  }
  impact((s-674)/15,4.7,1)
  impact((s-1774)/21,4.8,-1)
  impact((s-2742.1)/4,2.3,.7)
  if(benStart>=0)impact((time-benStart-14.71)/.57,3.6,-1)
  if(epoch76>=0)impact((harbourClock80(time-epoch76)-18.865)/.78,6.3,1)
  if(recoil){cam.translateZ(recoil);cam.position.y+=kick*.62;cam.rotateX(.103*kick);cam.rotateZ(.083*lean);cam.fov+=kick*6}
  if(t>=0&&t<2.62){
   const blow=rise(t,0,.095)*(1-rise(t,.1,.59)),launch=rise(t,1.77,1.99)*(1-rise(t,2,2.62))
   kick=blow-.8*launch;lean=blow+.36*locked-.6*launch
   cam.position.y+=1.05*blow+.53*locked+.52*launch
   cam.rotateX(.21*blow-.075*locked-.093*launch)
   cam.rotateZ(.129*lean+.014*Math.sin(49*t)*blow)
   cam.fov+=8*blow-10*locked+9*launch
   zoneLabel.innerText=t<.47?'아이스 에이지　 /　 직격':t<1.78?'아이스 에이지　 /　 동결':'빙결 해제　 /　 탈출'
  }
  motion85(s);dive88.move(s);pilot87.run(s,t);flight101(s,t);if(regular107()){ride107.move(s);rescue112.fly(s)}iceJets(s,spellAge(3));if(mode==='race'){const f=1-Math.exp(-dt*(down?13:5));yaw+=(clamp(ax+gx,-.97,.97)-yaw)*f;pitch+=(clamp(ay+gypos,-.55,.55)-pitch)*f}
  if(!vr102.native){cam.rotateY(yaw);cam.rotateX(pitch)}
 }
 function body(d){d.position.y+=float85*.117-launch85*.065-wing85*.16;d.position.z+=.064*float85;d.rotation.z-=wing85*.065*sin(time*4.4)+.09*float85
  d.position.z+=.068*kick-.04*locked;d.position.y+=.062*kick-.025*locked
  d.rotation.z-=.092*lean;d.position.x+=.18*yaw;d.position.y-=.36*pitch
 }
 const layer=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,0,2),size=new T.Vector2(),zero=new T.Vector2()
 const u={age:{value:0},frame:{value:null},aspect:{value:1}}
 const mat=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 varying vec2 v;uniform sampler2D frame;uniform float aspect,age;
 vec2 hash(vec2 a){
  vec3 p=fract(a.xyx*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);return fract((p.xx+p.yz)*p.zy);
 }
 float noise(vec2 p){
  vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(a).x,hash(a+vec2(1,0)).x,f.x),mix(hash(a+vec2(0,1)).x,hash(a+1.).x,f.x),f.y);
 }
 vec4 facet(vec2 p){
  vec2 i=floor(p),f=fract(p),dir=vec2(0.);
  float first=8.,second=8.,seed=0.;
  for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
   vec2 a=vec2(float(j),float(k)),h=hash(i+a),r=a+.08+.84*h-f;
   float d=dot(r,r);
   if(d<first){second=first;first=d;dir=r;seed=h.x;}else second=min(d,second);
  }
  return vec4(dir,sqrt(second)-sqrt(first),seed);
 }
 void main(){
  vec2 ar=vec2(aspect,1.),p=(v-.5)*ar;
  float r=length((v-.5)*vec2(1.65,2.)),n=noise(p*13.)+.42*noise(p*48.)+.2*noise(p*121.);
  float b=max(age-1.78,0.);
  vec2 q=p/(1.+b*b*12.);
  vec4 c=facet(q*4.6+.054*noise(q*59.)+.014*noise(q*143.));
  vec4 ice=facet(q*23.+.11*noise(q*89.));
  float grain=noise(q*346.),edge=r+.26*(n-.77);
  float frost=smoothstep(.0,.24,edge-1.22+smoothstep(.0,1.07,age)*1.37);
  float line=1.-smoothstep(.002,.023,c.z);
  float split=smoothstep(1.1,1.72,age+.34*c.w-.2*r);
  float vein=1.-smoothstep(.0,.026,ice.z);
  float piece=1.-smoothstep(.0,.17,b-.20*c.w-.15*r);
  piece*=smoothstep(-.032,.002,c.z-b*b*3.2);
  float strength=frost*piece*smoothstep(-.1,.31,age);
  vec2 uv=v+strength*(.062*c.xy+.018*ice.xy+.027*(n-.81)+b*(c.w-.5))/ar;
  vec3 base=texture2D(frame,uv).rgb;
  vec3 blur=.5*(texture2D(frame,uv+ice.xy*.023).rgb+texture2D(frame,uv-ice.xy*.023).rgb);
  float glint=pow(max(0.,1.-abs(dot(q,vec2(.82,.54))+.15*c.w+1.-age*1.13)),17.);
  vec3 tint=mix(vec3(.025,.18,.34),vec3(.72,.94,1.),clamp(.22+.35*n+.22*c.y+.14*ice.x+.12*grain,0.,1.));
  vec3 outc=mix(base,mix(blur*vec3(.44,.81,1.19),tint,.61),strength);
  outc+=strength*(vec3(.52,.91,1.)*(glint*.52+line*(.18+.76*split)+vein*(.08+.23*r)+.12*grain)+.16*split*ice.w);
  outc+=vec3(.46,.85,1.)*(.37*exp(-pow(abs(age-.084)*14.,2.))+.44*exp(-pow(abs(age-1.825)*14.,2.)));
  float pulse=smoothstep(-.61,-.23,age)*(1.-smoothstep(.01,.19,age));
  float front=length(p)-.04-.36/(1.-age*5.)+.11*(n-.7);
  outc+=pulse*vec3(.32,.71,.94)*(.51*exp(-8.*abs(front))+.18*exp(-4.*abs(front))+.16*vein);
  gl_FragColor=vec4(outc,1.);
 }`})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat);quad.frustumCulled=false;layer.add(quad)
 // Camera space ice fragments. Their depth crosses the near plane during release.
 const spray=new T.Scene(),eye=new T.PerspectiveCamera(79,1,.045,65),tmp=new T.Object3D()
 const shell=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshPhongMaterial({color:0xace8ff,specular:0xf5ffff,shininess:21,flatShading:true,transparent:true,depthWrite:false}),phoneMode?58:101)
 shell.frustumCulled=false
 const key=new T.DirectionalLight(0xc1f8ff,2);key.position.set(-4,6,-.5)
 spray.add(shell,key,new T.HemisphereLight(0xebffff,0x336ba6,1.34))
 function crystals(a){
  const breaking=a>=1.78
  if(!breaking&&a>.31)return
  const age=breaking?a-1.78:a+.61
  eye.aspect=cam.aspect;eye.fov=cam.fov;eye.updateProjectionMatrix()
  shell.material.opacity=breaking?.84*rise(age,0,.12)*(1-rise(age,.31,.61)):.68*rise(age,0,.22)*(1-rise(age,.62,.91))
  for(let i=0;i<shell.count;i++){
   const h=sin(i*73.179)**2,k=sin(i*5.13+.32)**2,angle=i*2.39996
   const r=breaking?.08+k*.88+age*(.62+h*2):1.2+k*4.5
   const z=breaking?-1.6-k*.85+age*(3+6*h):-23+age*38-8*h
   const w=breaking?.018+.13*h*h:.023+k*.17
   tmp.position.set(cos(angle)*r,sin(angle)*r-1.98*age*age*(breaking?1:.26),z)
   tmp.scale.set(w,w*(1.35+2.2*k),w*(.3+h))
   tmp.rotation.set(i+age*9,angle+age*(3+7*h),angle+age*(k-.5)*13)
   tmp.updateMatrix();shell.setMatrixAt(i,tmp.matrix)
  }
  shell.instanceMatrix.needsUpdate=true
  renderer.clearDepth();renderer.render(spray,eye)
 }
 let primed=false
 function draw(on){
  sensorUI(on);if(on)draw85();if(!primed&&on&&me.s<974){renderer.compile(optics,lens);renderer.compile(gravel,eye);renderer.compile(layer,lens);renderer.compile(spray,eye);primed=true}
  const age=t<0?(me.s-973)/29:t;if(!on||age<-.61||age>2.39)return
  renderer.getDrawingBufferSize(size)
  let tex=u.frame.value
  if(!tex||tex.image.width!==size.x||tex.image.height!==size.y){
   tex?.dispose();tex=u.frame.value=new T.FramebufferTexture(size.x,size.y)
   tex.minFilter=tex.magFilter=T.LinearFilter
  }
  u.age.value=age;u.aspect.value=size.x/size.y
  renderer.copyFramebufferToTexture(zero,tex)
  const save=renderer.autoClear;renderer.autoClear=false;renderer.render(layer,lens);crystals(age);renderer.autoClear=save
 }
 return {reset,hold,head,body,draw,get t(){return t},get back(){return back},get thrust(){return thrust}}
})()

function cockpitRide(kick,ice,hot=false){
visor.style.opacity=aboard?ice*(flying34&&me.s<415?.54:1):0;if(!aboard||flying34)return;
eye.aspect=cam.aspect;eye.updateProjectionMatrix();dash.rotation.z=-me.dx*.005;dash.position.y=.006*sin((hot?filmTime:time)*19)-kick*.023-(hot?0:.48*hill(flightBlend*1.65));dash.position.z=.04*kick;
 if(!hot&&me.s>=3150){
  const z=me.s,force=crater39.pulse(z),side=crater39.side(z)
  dash.rotation.z+=.074*side-.017*force*sin(time*41)
  dash.position.y-=.028*force+.012*force*sin(time*32)
  dash.position.y-=.31*pass35(z,3954,3976,4086,4111);dash.position.z+=.029*force;contact58.dashKick(dash)
  const kick63=visor63.flash*visor63.soft
  dash.position.z+=.093*kick63;dash.position.y-=.053*kick63
  dash.rotation.z+=.123*kick63*(.5-visor63.heat.x)
 }

instrument39(hot,kick);if(!hot&&flying34)ride84.body(dash)
const before73=rimRide.intensity;
if(!hot&&flying34)dash.position.y-=.11*pass35(me.s,2820,2826,2842,2850)
const fit=Math.min(1,cam.aspect*.78)
 dash.scale.setScalar(fit);dash.position.z-=1-fit
 dash.position.y-=(1-fit)*(.652-.032*flightBlend)
 dash.position.x*=fit
rimRide.color.setHex(hot?0xff653a:0xb6efff);
 if(!hot&&benStart>=0){
 const beat=time-benStart,flare=bellRide(beat-14.94,.21),smoke=bellRide(beat-15.29,.19)
 rimRide.color.lerp(new T.Color(0xff5309),Math.min(1,flare*1.3+.34*smoke))
 if(flying34&&beat>14.28&&beat<16.18){
  const hot74=pass35(beat,14.28,14.88,15.08,15.62),dark74=pass35(beat,15.03,15.22,15.34,15.71)
  fill74.intensity=2*(1-.83*dark74)+hot74*(2+.4*sin(beat*74))
  fill74.color.lerp(new T.Color(0xff7d32),hot74)
  fill74.groundColor.lerp(new T.Color(0xff3d06),hot74)
  rimRide.intensity*=1-.86*dark74
  rimRide.intensity+=flare*(10+2*sin(beat*57))
 }else rimRide.intensity+=6*flare
 dash.rotation.z+=.053*sin(beat*43)*flare
 dash.position.y-=.058*flare+.07*smoke
 }
 if(!hot&&me.s>3150){
  const blaze=Math.min(1.45,crater39.pulse(me.s)+.79*visor63.heat.z+.33*visor63.flash)
  rimRide.intensity+=4.6*visor63.heat.z+3.9*visor63.flash
  rimRide.color.lerp(new T.Color(0xff5d0d),Math.min(1,.18*hill((me.s-3150)/95)+blaze*1.14))
  rimRide.position.set(-2+crater39.side(me.s)*7,5+5*blaze,1-4*blaze)
 }else rimRide.position.set(-2,5,1)

if(!hot&&flying34&&epoch76>=0&&time-epoch76<26){
  const tt=harbourClock80(time-epoch76)
  const beat=(at,d)=>Math.exp(-(((tt-at)/d)**2))
  const force=beat(1.18,.19)+beat(7.23,.23)+.66*beat(12.79,.19)+beat(19.02,.15)+1.27*beat(20.91,.15)
  const pull=beat(21.26,.39),dip=beat(21.89,.36)
  // Damp the handlebars after the pressure front; the hands lag the roll and
  // the rider briefly leans away from each passing wall panel.
  const avoid=beat(21.26,.109)-1.21*beat(21.45,.123)+.74*beat(21.64,.158)
  dash.position.y+=fit*(.037*pull-.034*dip-.059*force+.009*force*sin(tt*52))
  dash.position.x+=fit*(.036*avoid+.007*force*sin(tt*49))
  dash.position.z+=fit*(.035*pull-.04*force)
  dash.rotation.z+=.036*force*sin(tt*27)-.073*avoid+.084*dip
  dash.rotation.y+=.042*avoid
  const wash=beat(6.97,.64)+.67*beat(12.64,.38)+beat(18.95,.6)
  rimRide.color.lerp(new T.Color(0xd9efff),Math.min(1,wash))
  rimRide.intensity+=wash*3.6+force*2.8
  rimRide.intensity*=1-.54*shadow80.level
 }
if(!hot&&flying34)dive88.body(dash,fill74,rimRide);pilot87.pose(!hot&&flying34,me.s);renderer.autoClear=false;renderer.clearDepth();renderer.render(cab,eye);rimRide.intensity=before73;fill74.intensity=2;fill74.color.setHex(0xd4ffff);fill74.groundColor.setHex(0x3568aa);renderer.autoClear=true}
// Continuous shot in track coordinates. Keep the rider simulation and current viewpoint live.
let flightBlend=0;
const palmJets=[-1,1].map(side=>{
 let stream=group(scene),trail=new T.BufferGeometry(),idx=[];
 trail.setAttribute('position',new T.BufferAttribute(new Float32Array(32*8*3),3));
 for(let i=1;i<32;i++)for(let j=0;j<8;j++){let a=(i-1)*8+j,b=(i-1)*8+(j+1)%8;idx.push(a,b,a+8,b,b+8,a+8)}
 trail.setIndex(idx);
 let ribbon=mesh(stream,trail,iceSkin);ribbon.frustumCulled=false;
 let tip=mesh(stream,new T.OctahedronGeometry(1,0),iceSkin);
 for(let n=0;n<8;n++){let a=n*2.4;let splinter=spike(tip,0xcbfdff,[0,0,-1.1],[sin(a)*1.64,cos(a)*1.64,-.74-n*.23],.45);splinter.material=n%2?iceSkin:flareMat}
 gleam(tip,0,0,.94,0x93faff,4.9,4.5);let core=mesh(tip,new T.OctahedronGeometry(),flareMat);core.scale.set(.59,.65,1.58);
 return {side,stream,trail,tip}
});
function iceJets(s,t){
 for(let [n,{side,stream,trail,tip}] of palmJets.entries()){
 let f=flying34?(s-901-3*n)/69:(t-2.04-.092*n)/.99;
 if(flying34&&s>=973)f=1.2;
 stream.visible=f>0&&f<1.19;if(!stream.visible)continue;
 let from=ageHands[n].localToWorld(V(0,4,1)),to=road(s,me.x+side*1.49,2.54);
 let control=road(s+Math.max(13,(-from.z-s)*.48),me.x+side*11,23);
 let path=new T.QuadraticBezierCurve3(from,control,to);
 let pos=trail.attributes.position,at=f*f;
 const follow=q=>{
 let z=s+53*(1-q);
 let run=road(z,me.x+side*(1.49+6.8*(1-q)),2.54+7.7*(1-q));
 run.y+=rideHeight(z)-Y(z);
 if(flying34){
  const dest=V(side*(.47+12*(1-q)),.17+9*(1-q),-2-56*(1-q)).applyQuaternion(cam.quaternion).add(cam.position)
  return path.getPoint(q).lerp(dest,hill((q-.04)/.46))
 }
 return path.getPoint(q).lerp(run,hill((q-.14)/.57))};
 for(let i=0;i<32;i++){
 let u=i/31,q=Math.max(0,at-(1-u)*.61),point=follow(q);
 let r=(.32+u*.67)*hill(q*8)*(1-hill((f-1)/.18));
 for(let j=0;j<8;j++){let a=j*PI/4+q*12;pos.setXYZ(i*8+j,point.x+cos(a)*r,point.y+sin(a)*r,point.z)}
 }
 pos.needsUpdate=true;trail.computeVertexNormals();
 tip.position.copy(follow(at));tip.quaternion.setFromUnitVectors(V(0,0,1),follow(at+.003).sub(follow(at-.003)).normalize());
 let radius=.07+1.22*hill(f*4);
 tip.scale.set(radius,radius,radius*1.77);tip.rotateZ(f*4.5)
 }
}
const shotCam=new T.PerspectiveCamera();
function followCast(s){
 flightBlend=0;if(!flying34)iceJets(s,spellAge(3));
 $('msg').style.opacity=1;
 if(mode!=='race'&&mode!=='pause')return;
 const short=finish===1800,marks=short?[202,510,876]:[162,439,804];
 for(let i=0;i<3;i++){
 let distance=s-marks[i],lead=short?32:flying34?(i===1?82:92):62;
 if(distance< -lead)continue;
 let t=begins[i+1]<0?distance/lead:spellAge(i+1);
 const release=[1.27,1.14,2.16][i],d=t-release;
 if(d>1.58||t< -1.01)continue;
 if(i===0&&flying34)continue;
 let approach=hill((t+1)/1.19),retreat=hill((d+.015)/[.88,1.03,.73][i]);
 let blend=approach*(1-retreat),pass=hill((d-.18)/.93);
 let palm=i===0?firstHand:i===1?castHand:ageHands[cast[2][3]>0?1:0];
 let body=palm.parent,head=body.children[0],root=body.parent;
 if(!root.visible)continue;
 const facePos=head.localToWorld(V(0,-.72,4.6));
 const hand=palm.localToWorld(V(0,3.42,.56));
 const focus=hill((t-[.42,.34,flying34?.53:.84][i])/[.79,.75,flying34?.91:1.09][i]);
 const point=facePos.clone().lerp(hand,focus*(i===0?.75:.89));
 if(i===0)point.lerp(body.localToWorld(V(cast[i][3]*23,25,16)),.27*focus*bellRide(d,.31));if(i===2)point.lerp(body.localToWorld(V(0,20,9)),focus*.29);
 const front=V(0,0,1).applyQuaternion(root.quaternion);
 const side=V(front.z,0,-front.x);
 let eyePos=facePos.clone().addScaledVector(front,37+13*focus).addScaledVector(side,cast[i][3]*(6+8*focus));
 eyePos.y-=6+focus*7;
 eyePos.lerp(hand.clone().addScaledVector(front,36),focus*.36);
 // Ease camera travel out before the projectile overtakes it.
 const baseRot=cam.quaternion.clone();
 const pull=1-Math.pow(1-approach,1.55);
 cam.position.lerp(eyePos,pull*(1-retreat));
 const obj=i===0?pikes[3]:i===1?bird:palmJets[cast[2][3]>0?1:0].tip;
 let lock=hill((d+.04)/.49);
 if(obj.visible&&d>-.04)point.lerp(obj.position,lock*.86);
 let look=hill((t+1)/.93)*(1-(i===2?hill((d-.16)/.57):pass));
 shotCam.position.copy(cam.position);shotCam.lookAt(point);
 cam.quaternion.copy(baseRot).slerp(shotCam.quaternion,look);
 cam.rotateZ(.046*cast[i][3]*blend*(1-2*focus));
 let lens=33+focus*[18,15,30][i];
 cam.fov+=(lens-cam.fov)*blend;
 flightBlend=blend;
 $('msg').style.opacity=1-hill(blend*1.6);
 if(i===0||i===1)cam.fov+=bellRide(d-(i===0?1.08:1.13),.14)*5;
 return
 }
}

let oldRide=-1;
function riderView(s,x,boost){
let p=spellAge(1),b=spellAge(2),a=spellAge(3),l=bellRide(p-2.44,.14),r=bellRide(p-2.74,.12),wing=bellRide(b-4.32,.16),hit=bellRide(a-2.98,.23),fall=bellRide(s-1036,23),land=bellRide(s-1063,7);
if(time<oldRide)oldRide=-1;
for(let [at,k,fx] of [[begins[1]+2.31,-1,2],[begins[1]+2.63,1,2],[begins[2]+4.15,0,0],[begins[3]+2.93,0,2]])if(at>0&&oldRide<at&&time>=at)clashSound(k,fx);
oldRide=time;
let kick=l+r+wing+hit+land,tilt=.17*(l-r)+.13*wing-.012*me.dx+.12*fall;
cam.position.copy(road(s,x+.69*l-.64*r,2.2+.9*bellRide(s-1020,12)-.54*kick+.09*kick*sin(time*85)));
let look=road(s+11,x+me.dx*.075,2.16+1.65*Math.max(...cast.map(v=>bellRide(s-v[2]+87,75)))+2.1*bellRide(p-1.5,.75)+2.85*bellRide(b-3.72,.64)-1.44*fall);
cam.position.y+=rideHeight(s)-Y(s);look.y+=rideHeight(s+11)-Y(s+11);cam.lookAt(look);cam.rotateZ(tilt+.036*kick*sin(time*51));cam.fov=76+9*boost+11*kick+17*fall+5*shake;
return [kick,Math.max(bellRide(p-2.7,.53)*easeIce((p-2.32)/.12),bellRide(b-4.49,.39),bellRide(a-3.15,.53),land*.7)]}
const duelObjects=[coldRoot,sakazuki,iceberg,drake,blast,embersCine];
anatomy95.drive(cold.children[0],'Ice',0,0,0)
anatomy95.drive(admiralRed.body,'Lava',0,0,0)
anatomy95.drive(torso,'Flame',0,0,0);primer39.add(ace)
for(const obj of duelObjects)primer39.add(obj)
 primer39.add(pack)
const passSet=group(scene),landing=1716;
const fireRoute=new T.CatmullRomCurve3([[28,38,1693],[40,54,1697],[55,71,1712],[53,77,1725],[25,64,1730],[22,43,1723],[25,36,1716],[18,25,1705],[1,17,1699]].map(([x,y,z])=>road(z,x,y)));
const bank=[];
for(let j=0;j<49;j++){
 let z=1180+j*13;
 let lavaRock=mesh(passSet,cliffs[j%9],molten);lavaRock.position.copy(road(z,36+7*sin(j),-10));
 lavaRock.scale.set(12,15+7*cos(j*3),12);lavaRock.rotation.z=-.31;
 let flame=mesh(passSet,bulb,fireMat);flame.position.copy(road(z,21+4*cos(j*3),-3));bank.push(flame);
 gleam(passSet,flame.position.x,flame.position.y+4,-z,0xff460d,27,20);
 let spire=mesh(passSet,new T.OctahedronGeometry(),iceSkin);spire.position.copy(road(z,-24-6*cos(j*3),1));spire.scale.set(4,11+6*sin(j),5);spire.rotation.z=.38
}
const crossFire=Array.from({length:3},(_,i)=>{
 let shard=mesh(passSet,new T.OctahedronGeometry(),iceSkin),coal=mesh(passSet,new T.IcosahedronGeometry(1,2),molten),puff=group(passSet);
 gleam(puff,0,0,0,0x89ecff,51,53);gleam(puff,0,0,1,0xffbc85,36,37);
 let chips=Array.from({length:18},(_,h)=>mesh(puff,new T.OctahedronGeometry(),h%2?iceSkin:fireMat));
 return {shard,coal,puff,chips}
});
function exchange(t){
 let pulse=bellRide(t-1.72,.36)+bellRide(t-6.15,.32);
 if(t<8.3){
 duelAct(Math.max(-.65,t-(t<4?.64:5.07)));
 chest.rotation.x+=.22*pulse;
 punch.position.z+=19*pulse;punch.position.y+=7*pulse;
 rigidArm(upperArm,lowerArm,admiralRed.elbow,punch,V(-14,18,1),V(-35,1,-9),16.87,15.65)}
 for(let [i,{shard,coal,puff,chips}] of crossFire.entries()){
 let a=[2.81,3.24,7.28][i],d=t-a;
 let end=road(1150+a*30+22,[-4,6,0][i],12+i*2);
 shard.visible=coal.visible=d>=-1&&d<0;puff.visible=d>=0&&d<.83;
 if(shard.visible){
 let f=d+1,src=cold.getObjectByName('castingPalm').getWorldPosition(V());
 shard.position.lerpVectors(src,end,f);shard.quaternion.setFromUnitVectors(up,end.clone().sub(src).normalize());shard.scale.set(2*f,12*f,2*f);
 coal.position.lerpVectors(punch.getWorldPosition(V()),end,f);coal.position.y+=sin(PI*f)*6;coal.scale.setScalar(5.4*f);coal.rotation.x=t*5}
 if(puff.visible){
 puff.position.copy(end);puff.scale.setScalar((1-easeIce(d/.8))*.86);
 for(let [h,m] of chips.entries()){
 let r=2+d*55;m.position.set(r*sin(2.4*h),r*cos(2.4*h)-18*d*d,r*cos(h));m.scale.set(.63,2+h%4,.7);m.rotation.set(h+d*6,h*2,d*8)}
 if(lastDuel<a)clashSound(i===0?-1:1,2)}
 }}

// Keep both duels in the main scene. The camera samples posed bones after animation.
const duelLens=new T.PerspectiveCamera(),icePalm=cold.getObjectByName('castingPalm');
let waveTime=-1,shockPower=0,shockPhase=0;
const pressureFront=group(scene);
const waveShader=new T.ShaderMaterial({
 uniforms:{phase:{value:0},redBolt:{value:0},grain:{value:grain}},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
 vertexShader:`varying vec2 coord;void main(){coord=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:noiseCode+`
 varying vec2 coord;uniform float phase,redBolt;
 void main(){
 vec2 q=coord;float angle=atan(q.y,q.x),r=length(q);
 float grit=mist(q*7.3+phase*3.);
 float a=r+.038*(grit-.5)+.012*sin(21.*angle+phase*9.);
 float line=exp(-abs(a-.68)*96.)+.42*exp(-abs(a-.625)*57.);
 float steam=exp(-abs(a-.65)*13.)*(.17+grit*.69);
 float flare=pow(max(0.,sin(42.*angle+3.*sin(7.*angle)+phase*7.)),9.)*.35;
 float gain=(line*1.32+steam+flare*smoothstep(.3,.68,a)*(1.-smoothstep(.68,.9,a)))*(1.-smoothstep(.58,1.,phase));
 vec3 tint=mix(vec3(.06,.66,1.),vec3(1.,.23,.028),smoothstep(-.2,.2,q.x+.09*sin(phase*7.)));
 if(redBolt>.5)tint=mix(vec3(1.,.007,.018),vec3(1.,.87,.009),smoothstep(-.23,.23,q.x));gl_FragColor=vec4(tint*.98+vec3(.8)*line,gain);
 #include <colorspace_fragment>
 }`});
const ripple=mesh(pressureFront,new T.PlaneGeometry(2,2),waveShader);
const fragments=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({transparent:true,depthWrite:false}),128);
pressureFront.add(fragments);fragments.frustumCulled=false;
const spark=new T.Object3D(),toneIce=new T.Color(0xbaf8ff),toneFire=new T.Color(0xff9531);
function shockRide(s,t,finale,small=false){
 let q=t/(small?.41:finale?.76:.84),hit=small?.61:finale?.53:.57;
 if(q<0||q>=1)return;
 pressureFront.visible=true;
 let k=hill(q/(small?.6:finale?.4:.53)),z=s+(small?22:finale?37:50)*(1-q/hit);
 const center=road(z,finale||small?me.x*k:me.x,(finale?16:13)*(1-k)+2.5*k);
 pressureFront.position.copy(center);pressureFront.rotation.y=yaw(z);
 waveShader.uniforms.phase.value=q;waveShader.uniforms.redBolt.value=benStart>=0&&time-benStart>14?1:0;
 let size=(1.7+13.4*hill(q/.61))*(small?.54:1);
 ripple.scale.setScalar(size);
 for(let i=0;i<fragments.count;i++){
 let a=i*2.39996,r=(.31+(i%17)*.056)*size,scatter=sin(17*i);
 spark.position.set(cos(a)*r,sin(a)*r-2*q*q,scatter*5+q*(i%7));
 spark.rotation.set(.54*sin(a),-.55*cos(a),a);
 spark.scale.set(.036+.049*(i%3),.044,(.32+.20*(i%9))*hill(q*6));
 spark.updateMatrix();fragments.setMatrixAt(i,spark.matrix);
 fragments.setColorAt(i,cos(a)>0?toneFire:toneIce)
 }
 fragments.material.opacity=.91*(1-hill((q-.54)/.46));
 fragments.instanceMatrix.needsUpdate=fragments.instanceColor.needsUpdate=true;
 let peak=bellRide(q-hit,.139),kick=peak*.94+bellRide(q-.16,.12)*.3;
 if(small)kick*=.36;shockPower=kick;shockPhase=q;
 cam.fov+=kick*12;cam.rotateX(.034*kick*sin(q*34));cam.rotateZ(.042*kick*cos(q*46));
 cam.position.y-=kick*.27;
 if(!small&&waveTime<hit&&q>=hit&&mode==='race')clashSound(0,2);
 waveTime=q
}
function duelFollow(s,effects){
 pressureFront.visible=false;shockPower=0;shockPhase=0;
 if(mode!=='race'&&mode!=='pause')return;
 const b=spellAge(2),t=(s-1150)/30;
 const iceVersusFire=b>=1.22&&b<3.55;
 const iceVersusMagma=t>=8.04&&t<17.83;
 if(iceVersusFire||iceVersusMagma){
 const first=iceVersusFire,age=first?b:t;
 let span=(lo,hi)=>hill((age-lo)/(hi-lo));
 const original=cam.quaternion.clone();
 let eyePos,target,lens,weight,bank;
 if(first){
 // Pan out of the left palm and across the advancing bird into Ace's wind-up.
 let sweep=span(1.22,2.1),hand=span(2.18,2.93),back=span(2.83,3.53);
 let eyes=face.localToWorld(V(0,-.55,5.6)),knuckles=fist.localToWorld(V(0,.7,3.3));
 let forward=V(0,0,1).applyQuaternion(ace.quaternion);
 target=eyes.clone().lerp(knuckles,.85*hand).lerp(sunball.position,span(2.94,3.48));
 eyePos=eyes.clone().addScaledVector(forward,43+18*hand);eyePos.y-=7;
 eyePos.x-=4;eyePos.lerp(knuckles.clone().addScaledVector(forward,41),.34*hand);
 eyePos.z+=24*sin(sweep*PI);
 lens=36+hand*14+19*sin(PI*sweep);weight=sweep*(1-back);bank=.051*sin(PI*sweep)-.035*hand
 }else{
 // First face, hand, crossing flight, opposing face and fist, then ride back with the dragon.
 let enter=span(8.04,9.23),sweep=span(10.79,12.35),handA=span(9.72,10.68),handB=span(12.81,13.97);
 let exit=span(14.03,17.48);
 let a=cold.children[0].children[0].localToWorld(V(0,-.4,4.6)),p=icePalm.localToWorld(V(0,3.4,.62));
 let m=skull.localToWorld(V(0,-.36,5.82)),f=punch.localToWorld(V(0,1.2,4.1));
 let av=V(0,0,1).applyQuaternion(coldRoot.quaternion),mv=V(0,0,1).applyQuaternion(sakazuki.quaternion);
 let fromEye=a.clone().addScaledVector(av,39+14*handA),toEye=m.clone().addScaledVector(mv,46+18*handB);
 fromEye.y-=6+handA*5;toEye.y-=9+handB*3;
 fromEye.lerp(p.clone().addScaledVector(av,39),.32*handA);
 toEye.lerp(f.clone().addScaledVector(mv,41),.29*handB);
 eyePos=fromEye.lerp(toEye,sweep);eyePos.z+=sin(sweep*PI)*49;eyePos.y+=sin(sweep*PI)*10;
 let aa=a.lerp(p,.89*handA),bb=m.lerp(f,.88*handB);
 if(iceberg.visible)aa.lerp(iceberg.position,span(10.69,11.56)*.37);
 target=aa.lerp(bb,sweep);
 if(drake.visible)target.lerp(maw.position,span(13.9,14.82)*.83);
 target.lerp(road(1722,0,15),span(15.28,17.46));
 lens=(35+17*handA)*(1-sweep)+(36+19*handB)*sweep+11*sin(PI*sweep);
 weight=enter*(1-exit);bank=.042*sin(sweep*PI)-.024*handA+.039*handB
 }
 duelLens.position.copy(eyePos);duelLens.lookAt(target);
 cam.position.lerp(eyePos,weight);cam.quaternion.copy(original).slerp(duelLens.quaternion,weight);
 cam.fov+=(lens-cam.fov)*weight;cam.rotateZ(weight*bank);
 flightBlend+=(1-flightBlend)*weight;
 $('msg').style.opacity=1-hill(flightBlend*1.6)
 }
 if(b>=3.55&&b<4.39)shockRide(s,b-3.55,false);
 else if(t>=17.83&&t<18.59)shockRide(s,t-17.83,true);
 else if(t>=2.81&&t<3.22)shockRide(s,t-2.81,false,true);
 else if(t>=3.24&&t<3.65)shockRide(s,t-3.24,false,true);
 else if(t>=7.28&&t<7.69)shockRide(s,t-7.28,false,true);
 else if(s<2892||s>=2919&&(benStart<0||time-benStart<15.12))waveTime=-1;
 if(effects)effects[0]+=shockPower*1.63;
}

let lastDuel=-1;
function duelOnTrack(s){
 let t=(s-1150)/30;
 passSet.visible=s>890&&s<1820;
 if(t< -2||t>21.65){
 if(coldRoot.parent===scene)for(let o of duelObjects)battlefield.add(o);
 lastDuel=-1;return}
 if(coldRoot.parent!==scene)for(let o of duelObjects)scene.add(o);
 if(t>=0&&mode==='race'&&activeVoice===12&&!audioEl.ended){
 let diff=t-audioEl.currentTime;
 if(Math.abs(diff)>.46&&audioEl.readyState>=1&&!audioEl.seeking)audioEl.currentTime=Math.min(t,21.44);
 audioEl.playbackRate=clamp(me.v/30+clamp(diff,-.25,.25)*.37,.48,1.65)}
 renderFilm(0,Math.max(0,t));
 let climb=easeIce((t-3.45)/2.85),jump=easeIce((t-7.89)/2.45);
 let lift=sin(climb*PI)+sin(jump*PI),z=1350+146*climb+(landing-1496)*jump;
 for(let [m,k] of [[coldRoot,-1],[sakazuki,1]]){
 let pos=road(z,k*(55-17*jump+12*lift),7+lift*22);
 m.position.copy(pos);m.rotation.y=-k*(.53+.22*jump+.41*easeIce((t-14)/3))-.42*lift;
 m.rotation.x=.14*lift-.11*sin(2*PI*jump)}
 exchange(t);
 skull.rotation.set(.092,-.12,0)
 skull.quaternion.premultiply(chest.quaternion.clone().invert())
 if(iceberg.visible){
 let f=easeIce((t-10.48)/1.79),h=easeIce((t-12.22)/5.65);
 let src=cold.getObjectByName('castingPalm').getWorldPosition(V());
 let dst=road(1573+125*h,-14-14*sin(h*PI)+10*h,14+16*sin(h*PI)+2*h);
 iceberg.position.lerpVectors(src,dst,f);
 iceberg.rotation.order='YXZ';iceberg.rotation.y=.19+2.34*easeIce((t-11.24)/1.61)-1.27*easeIce((t-15.07)/2.6);
 iceberg.rotation.z=.42*sin(t*3)*f;iceberg.rotation.x=.21*cos(h*PI);
 iceberg.scale.multiplyScalar(.87)}
 // Keep the contact point visible beyond the cockpit before the wave arrives.
 const approach=hill((t-15.63)/2.1),collapse=1-hill((t-17.82)/.42);
 const aim=road(1722,0,15);
 if(iceberg.visible){
 iceberg.position.z-=24*approach;
 iceberg.scale.multiplyScalar((1-.43*approach)*(.02+.98*hill((t-10.58)/.69)));
 }
 if(drake.visible){
 let releasePoint=punch.localToWorld(V(0,1,3.8)),launch=hill((t-13.48)/.83);
 maw.position.lerp(releasePoint,1-launch);
 maw.position.z-=24*approach;
 maw.position.x+=8*approach*(1-hill((t-17.37)/.53));
 maw.scale.multiplyScalar((1-.41*approach)*collapse);
 for(const link of links)if(link.visible){link.position.lerp(releasePoint,1-launch);link.position.z-=24*approach;link.scale.multiplyScalar((1-.4*approach)*collapse)}
 }
 blast.position.copy(aim);
 if(blast.visible){blast.scale.multiplyScalar(.47);for(let m of curtain){m.material.opacity*=.33;m.position.y+=11}}
 embersCine.position.copy(road(s+39,0,0));
 for(let [j,f] of bank.entries()){
 f.visible=Math.abs(s+52+f.position.z)<140;
 if(f.visible){f.scale.set(6,8+4*sin(t*5+j)+9*bellRide(t-17.85,.72),6);f.rotation.z=.34*sin(j+t*3)}}
 let hit=bellRide(t-17.97,.29),gust=0;
 if(lastDuel<17.76&&t>=17.76)clashSound(0,0);
 if(lastDuel<12.54&&t>=12.54)clashSound(-1,2);
 lastDuel=t;
 let focus=easeIce((t+1)/2)*(1-easeIce((t-17.82)/.44));
 cam.rotateX(focus*(.17+.18*bellRide(t-16,1.32))+.056*gust);
 cam.rotateZ(.033*hit*sin(t*68)-.056*gust);
 cam.fov+=hit*4;whiteout=Math.max(whiteout,.24*hit);
 if(t>=0){zoneLabel.innerText=t>=12.6&&t<18.35?'아카이누　 /　 견신홍련':'빙결 해협　 /　 아오키지 × 아카이누';caption.hidden=true}
}
