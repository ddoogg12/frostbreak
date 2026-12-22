const sonic89=(()=>{
 let output,exterior,inner,gate,mix,master,old,water,buf,prev=-1,active=false,lastWet=-1,recorded=0
 let kiz,marco,red,white,enemy
 const inv=new T.Quaternion(),rel=V(),past=V(),vel=V(),track=V(),zero=V(),sources=new Set(),loops=[],lastQuat=new T.Quaternion()
 const root=group(scene);root.visible=false;root.userData.reflectionSkip35=true
 // Fixed world trajectories sampled against the reference ride. Head motion never moves a shell.
 const shots=[
 [2045,-1,-55.485,12.857,-2041.727,-.3275,.1385,.1136,.9274,615],
 [2147,1,-72.882,24.374,-2147,.1169,-.4089,.2503,.8696,820],
 [2173,-1,-42.72,80.789,-2173,-.3376,-.0383,.9392,-.0123,490],
 [2199,1,-20.476,59.007,-2199,.3533,.2913,.2858,-.8406,714]
 ].map(([s,k,x,y,z,a,b,c,d,hz])=>{
  const q=new T.Quaternion(a,b,c,d).normalize()
  const center=V(x,y,z).add(V(k*2.55,.41,0).applyQuaternion(q))
  const v=V(k*19,-7,89).applyQuaternion(q)
  const obj=group(root),shell=mesh(obj,new T.SphereGeometry(.355,18,12),new T.MeshStandardMaterial({color:0x2c2119,metalness:.65,roughness:.32,emissive:0x581303}))
  gleam(shell,0,0,0,0xff8421,1.39,1.39)
  const tail=Array.from({length:11},(_,i)=>{
   const o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,transparent:true,color:i<3?0xff973b:0xb7aea2,depthWrite:false,opacity:.42*(1-i/11)}))
   o.scale.setScalar(.52+i*.106);obj.add(o);return o
  })
  return {s,k,hz,center,v,obj,shell,tail}
 })
 function direction(id,fallback){
  if(!flying34||mode!=='race')return fallback
  const head=id===1?firstHand?.parent.children[0]:id===2?castHand?.parent.children[0]:id===3?ageHands[0]?.parent.children[0]:
   [4,5,6,14].includes(id)?kiz:[7,13,15].includes(id)?marco:id===9&&me.s>3150?red:id===17||id===18?white:id===19?enemy:null
  if(!head)return fallback
  for(let n=head;n;n=n.parent)if(!n.visible)return fallback
  head.getWorldPosition(rel).sub(cam.position).applyQuaternion(inv)
  return clamp(.81*rel.x/Math.max(.2,rel.length())+.14*fallback,-.84,.84)
 }
 function amp(out,v=0){let g=ac.createGain();g.gain.value=v;if(out)g.connect(out);return g}
 function band(kind,hz,q){const f=ac.createBiquadFilter();f.type=kind;f.frequency.value=hz;f.Q.value=q;return f}
 function pan(out,x){let p=ac.createStereoPanner();p.pan.value=x;p.connect(out);return p}
 function target(p,v,t,d=.023){p.setTargetAtTime(v,t,d)}
 function init(input){
  if(master)return
  master=ac.createDynamicsCompressor()
  master.threshold.value=-7;master.knee.value=6;master.ratio.value=10;master.attack.value=.002;master.release.value=.135
  impactBus152=ac.createGain();impactBus152.connect(ac.destination);output=amp(impactBus152,muted?0:1)
  master.connect(amp(output,.85))
  old=amp(master,1);input.connect(old)
  gate=amp(master);inner=amp(gate,.92)
  water=band('lowpass',19500,-2);water.connect(gate)
  exterior=amp(water,.92)
  mix=amp(exterior,.98)
  for(let j=0;j<4;j++){
   const delay=ac.createDelay(.6);delay.delayTime.value=[.058,.112,.204,.316][j]
   mix.connect(delay).connect(band('lowpass',3300-620*j,-1)).connect(amp(pan(exterior,j%2?.7:-.73),[.123,.099,.069,.041][j]))
  }
  buf=ac.createBuffer(1,Math.floor(ac.sampleRate*3.47),ac.sampleRate)
  const a=buf.getChannelData(0);let seed=91427
  for(let i=0;i<a.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;a[i]=seed/2147483648-1}
 }
 function source(freq,offset=0){
  let n
  if(freq){n=ac.createOscillator();n.frequency.value=freq}
  else{n=ac.createBufferSource();n.buffer=buf;n.loop=true}
  sources.add(n);n.onended=()=>{sources.delete(n);n.disconnect()}
  return n
 }
 function layer(out,f,q,side,tone=0){
  const p=pan(out,side),g=amp(p),filter=band('bandpass',f,q),n=source(tone)
  n.connect(filter).connect(g)
  if(tone)n.start();else n.start(0,(loops.length*.735)%3.4)
  const channel={set(vol,hz,x,t){target(g.gain,vol,t);target(filter.frequency,hz,t);target(p.pan,x,t);if(tone)target(n.frequency,hz,t,.05)}}
  loops.push(channel);return channel
 }
 function event(out,x,f,end,vol,life,noise=false,delay=0,attack=.014){
  const t=ac.currentTime+delay,p=pan(out,x),g=amp(p),n=source(noise?0:f)
  let pitch=n.frequency
  if(noise){const eq=band('bandpass',f,.8);n.connect(eq).connect(g);pitch=eq.frequency}
  else n.connect(g)
  pitch.setValueAtTime(f,t);pitch.exponentialRampToValueAtTime(end,t+life)
  g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.00001,t+life)
  if(noise)n.start(t,(t*1.788)%3.2);else n.start(t)
  n.stop(t+life+.01)
 }
 function start(){
  active=true
  for(const k of [-1,1]){layer(exterior,190,.76,k);layer(exterior,1760,1.36,k);layer(inner,109,.85,k)}
  layer(exterior,490,1.43,0);layer(inner,94,1.3,0,94);layer(inner,180,.62,0)
  for(const shot of shots){
   const space=ac.createPanner();space.panningModel='HRTF';space.distanceModel='inverse';space.rolloffFactor=0
   space.connect(mix);shot.space=space
   const direct=pan(mix,0);shot.direct=direct
   const g=amp(space);g.connect(amp(direct,.42));shot.g=g
   const whistle=source(shot.hz),air=source(0),edge=band('bandpass',2200,1.14),lower=source(100)
   whistle.connect(amp(g,.14));air.connect(edge).connect(amp(g,1.8));lower.connect(amp(g,.14))
   whistle.start();air.start();lower.start()
   Object.assign(shot,{whistle,edge,lower})
  }
 }
 function stop(){
  root.visible=false;prev=-1
  if(!master||!active)return
  const t=ac.currentTime
  target(gate.gain,0,t,.005);target(old.gain,1,t,.023)
  for(const src of sources){try{src.stop(t+.026)}catch{}}
  sources.clear();loops.length=0
  for(const shot of shots){shot.space=shot.direct=shot.g=shot.whistle=shot.lower=shot.edge=null}
  active=false
 }
 function position(shot,t,out){out.copy(shot.center).addScaledVector(shot.v,t);out.y-=4.9*t*t;return out}
 function flyby(o,s,t,audible){
  const tau=(s-o.s)/30
  o.obj.visible=tau>-.83&&tau<.48
  if(!o.obj.visible){if(audible&&o.on)target(o.g.gain,0,t,.012);o.on=false;return 0}
  position(o,tau,o.shell.position)
  for(let i=0;i<o.tail.length;i++)position(o,tau-.011*(i+1),o.tail[i].position)
  if(!audible)return 0
  o.on=true
  rel.copy(o.shell.position).sub(cam.position)
  const dist=Math.max(1,rel.length())
  rel.divideScalar(dist)
  const radial=track.copy(o.v).sub(vel).dot(rel)-9.8*tau*rel.y
  const doppler=343/(343+clamp(radial,-142,142))
  rel.applyQuaternion(inv)
  const near=1/(1+(dist/9)**1.63)
  const strength=near*pass35(tau,-.83,-.48,.15,.48)
  const p=o.space
  if(p.positionX){target(p.positionX,rel.x,t,.007);target(p.positionY,rel.y,t,.007);target(p.positionZ,rel.z,t,.007)}
  else p.setPosition(rel.x,rel.y,rel.z)
  target(o.direct.pan,clamp(rel.x*1.7,-1,1),t,.008)
  target(o.g.gain,strength*1.22,t,.006)
  target(o.edge.frequency,2440*doppler,t,.01);target(o.whistle.frequency,o.hz*doppler,t,.009);target(o.lower.frequency,154*doppler,t,.014)
  if(prev<o.s&&s>=o.s&&prev>=0){
   const side=clamp(rel.x*1.6,-1,1)
   event(mix,side,4700,610,.72,.152,true,0,.003)
   event(mix,side,188,54,.28,.29,false,.007,.005)
   event(mix,-.6*side,1500,190,.31,.53,true,.053)
  }
  return strength
 }
 // Short original low-string and horn phrases. Use the ride clock so that accents follow the splash.
 function accent(hz,duration,vol,side,attack=.13){
  const t=ac.currentTime,out=pan(mix,side),env=amp(out),f=band('lowpass',810,-2)
  f.connect(env);f.frequency.setValueAtTime(331,t);f.frequency.exponentialRampToValueAtTime(1075,t+attack);f.frequency.exponentialRampToValueAtTime(286,t+duration)
  env.gain.setValueAtTime(.00001,t);env.gain.linearRampToValueAtTime(vol,t+attack);env.gain.exponentialRampToValueAtTime(.00001,t+duration)
  if(!scoreWave)scoreWave=ac.createPeriodicWave(new Float32Array(12),new Float32Array([0,1,.55,.37,.25,.23,.18,.14,.12,.09,.07,.04]))
  for(const detune of [-6,6]){
   const n=source(hz);n.setPeriodicWave(scoreWave)
   n.detune.setValueAtTime(detune-13,t);n.detune.linearRampToValueAtTime(detune,t+.062)
   n.connect(f);n.start(t);n.stop(t+duration+.02)
  }
 }
 let scoreWave
 function score(cue){
  for(const [at,hz] of [[1943,73.42],[1970,110],[1996,87.31],[2021,65.41],[2034,69.30],[2046,73.42],[2129,73.42],[2155,87.31],[2180,98],[2205,110],[2227,73.42]]){
   if(cue(at)){
    const up=at>2100
    accent(hz,up?1.86:1.26,.064,-.41)
    accent(1.5*hz,up?1.65:1.02,.044,.38,.19)
    if(up)accent(hz*2,1.3,.032,.18,.23)
   }
  }
  for(const at of [1966,1983,2025,2212,2222,2231])if(cue(at)){
    const side=at%2?-.85:.84
    event(mix,side,5500,1700,.21,.14,true)
    for(const freq of [1021,1634,2901])event(mix,side,freq,freq*.98,.032,.32,.0,.009,.004)
  }
 }
 function tick(s,on,dt){
  if(!on){if(active||root.visible)stop();return}
  inv.copy(cam.quaternion).invert()
  if(s<1900||s>2268){if(active||root.visible)stop();return}
  const t=ac.currentTime,live=mode==='race'&&!muted&&count<=0
  if(!live&&active)stop()
  root.visible=true
  if(!active&&live){start();past.copy(cam.position);lastQuat.copy(cam.quaternion);vel.set(0,0,0);prev=s}
  const valid=dt>.0001&&dt<.135&&Math.abs(s-prev)<7
  if(valid)vel.lerp(track.copy(cam.position).sub(past).multiplyScalar(1/dt),1-Math.exp(-dt*24))
  else vel.set(0,0,0)
  const spin=valid?clamp(cam.quaternion.angleTo(lastQuat)/(dt*4.25)):0
  past.copy(cam.position);lastQuat.copy(cam.quaternion)
  let near=0
  for(const shot of shots)near=Math.max(near,flyby(shot,s,t,live))
  if(!live)return
  const cue=z=>prev<z&&s>=z&&valid
  const amount=pass35(s,1900,1941,2228,2268),speed=clamp(vel.length()/87)
  const depth=Math.max(0,-7-cam.position.y),under=hill(depth/3.8),pressure=clamp(depth/18)
  const open=1-under
  const swell=pass35(s,2128,2140,2206,2234)
  target(gate.gain,amount,t,.018)
  target(old.gain,1-amount*(.38+.22*under+.19*near),t,.022)
  target(water.frequency,open*18300+310-121*pressure,t,under>.2?.022:.039)
  const rot=dive88.roll
  const gust=track.set(.69,.57,-.46).applyQuaternion(inv).x
  const side=clamp(.76*gust+.29*sin(2.9*time),-.89,.89)
  const rush=amount*(.34+.72*speed+.23*spin+.14*swell)*(1-.59*near)
  const phase=3.11*time
  for(let j=0;j<2;j++){
   const k=j?1:-1
   const air=rush*(1+k*.43*side)*(.92+.11*sin(phase+k)+.094*sin(time*13+k*1.8))
   loops[j*3].set(air*.82,111+164*speed+41*sin(phase+k),k*.82,t)
   loops[j*3+1].set(air*.23,770+2010*speed+415*k*sin(phase+rot),k*.98,t)
   loops[j*3+2].set((.35+.16*sin(phase*2+k))*under,82+45*pressure+14*sin(phase+k),k*.72,t)
  }
  loops[6].set(.48*rush,360+596*speed+197*spin,side,t)
  loops[7].set(under*(.03+.01*sin(time*14)),63+7*pressure+2*sin(time*9),.43*sin(time*1.7),t)
  loops[8].set(.22*under+.17*rush,.1+72+66*pressure,.43*side,t)
  score(cue)
  if(cue(2056.8)){
   event(mix,0,156,30,.44,1.13)
   for(let k of [-1,1]){event(mix,k*.76,6100,195,.69,.94,true,k>0?.033:0);event(inner,k*.53,750,78,.54,.89,true,.068)}
  }
  for(let j=0;j<26;j++)if(cue(2059+2.73*j+.9*sin(j*17))){
   const k=sin(j*17.7),f=143+343*sin(j*72)**2
   event(inner,k*.88,f,1.66*f,.032+.018*k,.113+.064*k,false,0,.006)
  }
  if(cue(2074)||cue(2108)){
   const k=s<2090?1:-1
   event(inner,k*.6,85,33,.15,.97);event(inner,k*.76,365,82,.47,.95,true,.024)
   for(let j=0;j<3;j++)event(inner,k*.66,576+j*67,479+j*72,.024,.31,false,j*.076)
  }
  if(cue(2125))event(inner,.12,120,600,.47,.51,true,0,.254)
  if(cue(2132.6)){
   event(inner,0,142,37,.39,.9);event(mix,0,360,5790,1.03,1.01,true,.025,.111)
   for(let k of [-1,1]){event(mix,k*.85,7200,600,.54,.86,true,k>0?.088:.142);event(inner,k*.7,700,210,.42,.69,true,.041)}
  }
  for(let z of [2157,2185,2214])if(cue(z)){
   const k=z===2185?1:-1
   event(mix,k*.7,121,38,.26,1.01);event(mix,k*.81,1930,175,.65,1.21,true,.027)
  }
  prev=s
 }
 return {init,tick,stop,direction,get sink(){return output},silence(){if(!output)return;const t=ac.currentTime,p=output.gain;p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(muted?0:1,t+.012)},cast:(a,b)=>{kiz=a;marco=b},red:a=>red=a,duel:(a,b)=>{white=a;enemy=b}}
})()

const dive88=(()=>{
 const deep=new T.Scene(),skyCam=new T.PerspectiveCamera(),p=V(),look=V(),rot=new T.Quaternion()
 const path=[
 [1988,-6,34],[2014,-39,22],[2031,-50,14],[2040,-54,15],[2047,-56,11],
 [2055,-58,-2],[2063,-61,-16],[2075,-69,-25],[2086,-76,-27],
 [2104,-81,-22],[2116,-81,-19],[2125,-80,-16],[2133,-78,-7],
 [2144,-76,17],[2159,-62,52],[2176,-39,72],[2188,-29,73],
 [2201,-18,55],[2217,-19,17],[2231,-24,7],[2245,-26,6],[2260,-24,8]]
 function sample(z,v){
  let j=1;while(j<path.length-3&&path[j+1][0]<z)j++
  const a=path[j-1],b=path[j],c=path[j+1],d=path[j+2],l=c[0]-b[0],u=clamp((z-b[0])/l)
  function axis(k){return b[k]+(c[k]-b[k])*hill(u)+l*u*(1-u)*((1-u)*(c[k]-a[k])/(c[0]-a[0])-u*(d[k]-b[k])/(d[0]-b[0]))}
  return v.set(axis(1),axis(2),-z)
 }
 let active=false,prev=-1,depth=0,roll=0,wet=0,filter=null,low=false,comfort=false,bank=0
 const option=document.createElement('button')
 option.id='spin88';option.hidden=true
 function label(){option.textContent=comfort?'완만 회전':'360° 회전';option.setAttribute('aria-pressed',String(!comfort));option.title='수면 돌파 후 회전 강도 변경'}
 option.onclick=()=>{comfort=!comfort;label()}
 $('tools').insertBefore(option,$('pause'));label()
 function sound(under){
  if(!filter||low===under)return
  low=under;const t=ac.currentTime
  filter.frequency.cancelScheduledValues(t);filter.frequency.setValueAtTime(filter.frequency.value,t)
  filter.frequency.exponentialRampToValueAtTime(under?340:21000,t+(under?.082:.123))
 }
 function reset(){active=false;prev=-1;depth=roll=wet=bank=0;sound(false);option.hidden=true}
 const win=pass35,peak=(s,z,w)=>Math.exp(-(((s-z)/w)**2))
 function move(s){
  const last=prev;prev=s
  active=s>2013&&s<2232;option.hidden=s<1809||s>2134
  if(!active){sound(false);depth=roll=wet=bank=0;return}
  const mix=win(s,2013,2036,2211,2232),a=hill((s-2136)/74)
  roll=comfort?.38*sin(a*PI*2):2*PI*a
  sample(s,p);sample(s+6,look)
  const climb=win(s,2125,2150,2160,2188),drop=win(s,2038,2050,2056,2076)
  const arc=win(s,2137,2157,2193,2210)*(comfort?1.4:5.6)
  p.x+=arc*sin(roll);p.y+=arc*(1-cos(roll));p.z+=3.4*peak(s,2044,5.5)
  look.x+=arc*sin(roll+.32);look.y+=arc*(1-cos(roll+.32))
  look.y=p.y+.54*(look.y-p.y)+2.15*win(s,2070,2084,2113,2124)-1.25*drop-1.25*climb
  const pitch=clamp(Math.atan2(look.y-p.y,6),-.96,1.06)-.56*win(s,2134,2152,2163,2178)
  const yaw=-Math.atan2(look.x-p.x,6)
  bank=.38*peak(s,2041,6)-.39*peak(s,2056,9)+.22*peak(s,2082,12)-.26*peak(s,2110,11)+.23*peak(s,2126,10)-.21*peak(s,2212,12)
  skyCam.rotation.set(pitch,yaw,bank,'YXZ')
  cam.position.lerp(p,mix);cam.quaternion.slerp(skyCam.quaternion,mix)
  cam.rotateZ(roll)
  const splash=peak(s,2058,2.6)+peak(s,2133,2.9)
  cam.rotateX(.041*splash*sin(time*55));cam.rotateY(.028*splash*sin(time*69))
  cam.fov+=mix*(80+12*drop+15*climb+7*peak(s,2203,14)-10*peak(s,2089,18)+9*hill(1.36-cam.aspect)-cam.fov)
  depth=-7-cam.position.y;wet=hill((depth+1)/3)
  sound(depth>0)
  const cue=n=>last>=0&&last<n&&s>=n&&mode==='race',emit=spatial34.emit
  if(cue(2040)){emit(-4,1,-2,127,32,.76,.41);emit(-3,1,-3,3300,200,.91,.46,true,5)}
  
  for(let z=2059;z<2132;z+=3.8)if(cue(z)){
   const k=sin(z*9);emit(k*2,0,-1,165+k*71,410+k*111,.21,.067);emit(k*3,-2,-1,225,720,.51,.25,true,-k*3)
  }
  if(cue(2077))emit(3,5,-5,83,37,1.33,.46)
  if(cue(2123))emit(0,-2,-4,145,2300,1.56,.55,true,3)
  
  
  zoneLabel.textContent=s<2058?'함대 포격　 /　 수중 추락':s<2133?'침몰 해역　 /　 수심 '+Math.max(0,Math.round(depth))+' m':s<2210?(comfort?'수면 돌파　 /　 급상승':'수면 돌파　 /　 360° 롤'):'야타의 거울　 /　 전장 복귀'
 }
 function body(d,fill,rim){
  if(!active)return
  const s=me.s,h=peak(s,2058,3)+peak(s,2133,4)
  d.position.y+=.068*peak(s,2052,9)-.075*peak(s,2142,14)+.01*sin(time*6)*wet
  d.position.z+=.054*h;d.rotation.z+=.093*sin(roll)-.11*bank
  if(wet){fill.color.setHex(0x56e6ff);fill.groundColor.setHex(0x031a25);rim.color.setHex(0x79faff);rim.intensity=1.6+.58*sin(time*5)}
 }
 const U={value:0},noise=`
 float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 a=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(a),hash(a+vec2(1,0)),u.x),mix(hash(a+vec2(0,1)),hash(a+1.),u.x),u.y);}
 float sea(vec2 x){return n(x)+.48*n(x*2.57)+.21*n(x*6.7)+.08*n(x*17.);}
 `
 const vault=mesh(deep,new T.SphereGeometry(165,28,16),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{t:U},
  vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:noise+`
  varying vec3 ray;uniform float t;
  void main(){
   vec3 rd=normalize(ray);
   float y=rd.y,dist=(-7.-cameraPosition.y)/max(.065,y);
   vec2 p=(cameraPosition.xz+rd.xz*dist)*.31;
   float a=sea(p+vec2(.3,-.43)*t);
   float b=sea(p.yx*1.56+.68*a+.32*t);
   float foam=pow(max(0.,1.-abs(a+b-1.89)),7.);
   float sun=pow(max(0.,dot(rd,normalize(vec3(.19,.85,-.48)))),9.);
   float shafts=sea(vec2(atan(rd.x-.22*y,-rd.z-.1*y)*11.+.22*t,t*.09+cameraPosition.z*.017));
   float shimmer=.38*a+.37*b+.49*foam;
   float windowLight=smoothstep(.12,.93,y+.16*(a-.8));
   vec3 base=mix(vec3(.001,.021,.049),vec3(.01,.205,.305),smoothstep(-.63,.62,y));
   base+=vec3(.008,.13,.15)*max(0.,shafts-.32)*smoothstep(-.57,.39,y);
   base+=vec3(.05,.49,.52)*windowLight*shimmer;
   base+=vec3(1.24,1.54,1.28)*sun*shimmer*shimmer;
   base*=.86+.14*exp(-.033*dist);
   gl_FragColor=vec4(base,1.);
   #include <colorspace_fragment>
  }`}))
 vault.renderOrder=-200
 deep.fog=new T.FogExp2(0x03556c,.035)
 deep.add(new T.HemisphereLight(0x79e9ff,0x06243b,1.45))
 const sun=new T.DirectionalLight(0xb1faff,1.65);sun.position.set(5,11,-6);deep.add(sun)
 const iron=new T.MeshStandardMaterial({color:0x164453,roughness:.76}),oak=new T.MeshStandardMaterial({color:0x3e3c32,roughness:.88})
 const floor=mesh(deep,new T.PlaneGeometry(240,270),iron,-78,-43,-2105);floor.rotation.x=-PI/2
 const batch=(g,m,count)=>{let o=new T.InstancedMesh(g,m,count);o.frustumCulled=false;deep.add(o);return o}
 const tmp=new T.Object3D(),put=(m,i,x,y,z,a,b,c,r,l,k)=>{
  tmp.position.set(x,y,z);tmp.rotation.set(r,l,k);tmp.scale.set(a,b,c);tmp.updateMatrix();m.setMatrixAt(i,tmp.matrix)
 }
 const bed=batch(new T.DodecahedronGeometry(1),iron,148)
 for(let i=0;i<148;i++)put(bed,i,-77+sin(i*41)*44,-43+3*sin(i*31),-2040-i*.92,6+4*sin(i),3+2*cos(i),6,sin(i),i,cos(i))
 const chain=batch(new T.TorusGeometry(.22,.053,6,14),iron,172)
 let links=0
 for(const [x,z,theta,k] of [[-71,2043,-.19,.79],[-39,2046,-.26,.84],[-93,2093,-.40,.87],[-61,2097,-.38,.73],[-97,2153,.41,.86],[-56,2140,.67,.86]]){
  const vessel=part(deep,x,-6.6,-z);vessel.rotation.y=-theta;vessel.scale.setScalar(k)
  const hull=mesh(vessel,new T.SphereGeometry(1,36,18),oak);hull.scale.set(10,9,32)
  mesh(vessel,new T.BoxGeometry(1.5,.92,36),iron,0,-8,0)
  for(let j=-6;j<=6;j++){const f=Math.sqrt(1-j*j*.017);mesh(vessel,new T.TorusGeometry(1,.026,5,24),iron,0,0,j*4).scale.set(10.07*f,9.09*f,1)}
  if(z===2093||z===2097||z===2153){
   const side=z===2097?-1:1
   for(let i=0;i<57;i++){
    const f=i/56
    put(chain,links++,x+side*(7+5*f),-9-i*.548,-z+8-5*f*f,1,1.65,1,.18*f,i%2*PI/2,.18*side)
   }
  }
 }
 chain.count=links
 const wreck=part(deep,-87,-36,-2111);wreck.rotation.z=.62;wreck.rotation.y=.47
 mesh(wreck,new T.CylinderGeometry(.28,.65,26,12),oak,0,9,0)
 mesh(wreck,new T.CylinderGeometry(.22,.26,17,10),oak,0,16,0).rotation.z=PI/2
 for(let k of [-1,1])mesh(wreck,new T.CylinderGeometry(.036,.036,18,5),oak,k*4,8,0).rotation.z=-k*.47
 const splinters=batch(new T.BoxGeometry(1,1,1),oak,48)
 const bubbles=batch(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,
 vertexShader:`varying vec2 v;varying float f;void main(){
 vec4 p=modelViewMatrix*instanceMatrix*vec4(0,0,0,1);
 f=smoothstep(0.,1.,-p.z)*(1.-smoothstep(5.,27.,-p.z));
 p.xy+=position.xy*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
 v=uv*2.-1.;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec2 v;varying float f;
 void main(){float d=length(v);if(d>1.)discard;
 float rim=smoothstep(.56,.95,d)*(1.-smoothstep(.9,1.,d));
 float glint=exp(-29.*dot(v-vec2(-.22,.58),v-vec2(-.22,.58)));
 gl_FragColor=vec4(.63+.37*glint,.94,1.,f*(.047+.38*rim+.86*glint));}`}),phoneMode?260:560)
 function render(on){
  if(!on||!active||depth<=0)return false
  vault.position.copy(cam.position);U.value=time
  for(let i=0;i<48;i++){
   const x=-79+24*sin(i*23),z=-2054-94*(i*.618%1),h=-29+16*sin(i*3.17)
   put(splinters,i,x+1.3*cos(time+i),h+.8*sin(time+i),z,.11+.21*sin(i)**2,.11,.48+2.63*cos(i)**2,i+.23*time,i,i-.15*time)
  }
  for(let i=0;i<bubbles.count;i++){
   const r=.025+.29*sin(i*78.1)**8
   const h=((i*.618+time*(.12+.042*sin(i)))%1)*20-10
   put(bubbles,i,cam.position.x+10*sin(i*27)+.33*sin(i+time*4),cam.position.y+h,cam.position.z-24*((i*.62+time*1.21)%1),r,r*(.84+.15*sin(i+time*6)),1,0,0,0)
  }
  bubbles.instanceMatrix.needsUpdate=splinters.instanceMatrix.needsUpdate=true
  renderer.render(deep,cam);return true
 }
 const glassScene=new T.Scene(),lensCam=new T.OrthographicCamera(-1,1,1,-1,0,2),size=new T.Vector2(),zero=new T.Vector2()
 const u={image88:{value:null},params:{value:new T.Vector4()},ratio:{value:1}}
 const pane=mesh(glassScene,new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:noise+`
 uniform sampler2D image88;uniform vec4 params;uniform float ratio;varying vec2 v;
 void main(){
  float t=params.x,under=params.y,spray=params.z,drops=params.w;
  vec2 p=v-.5,x=p*vec2(ratio,1.);
  float r=length(x);
  vec2 radial=x/(.63+3.7*abs(1.-spray)+r*.36);
  float a=sea(radial*3.4+vec2(0.,t*1.7)),b=n(radial*18.+a+t*1.47);
  vec2 dir=normalize(x+vec2(.0001));
  vec2 uv=v+(.009*under+.066*spray)*vec2(a-.89,b-.51);
  float edge=length(p),shine=0.;
  if(drops>0.){
   for(int j=0;j<2;j++){
    float scale=10.+float(j)*13.;
    vec2 cell=x*scale;
    float trail=hash(vec2(floor(cell.x),float(j)));
    cell.y+=t*(.48+trail*trail*2.3)+.15*sin(floor(cell.x)*3.41+t);
    vec2 key=floor(cell);float f=hash(key);
    vec2 d=fract(cell)-.22-.56*vec2(f,hash(key+7.));
    d.y*=.97-.47*trail;
    float rad=.021+.158*f*f;
    float m=(1.-smoothstep(.65,1.,length(d)/rad))*drops*smoothstep(.3,.66,edge+.35*f);
    uv-=d*m*.47;
    shine+=m*(.055+.64*exp(-47.*dot(d/rad-vec2(.1,.5),d/rad-vec2(.1,.5))));
   }
  }
  vec3 col=texture2D(image88,uv).rgb;
  col=mix(col,col*vec3(.51,.91,1.02)+vec3(.0,.066,.094),under*.67);
  float foam=smoothstep(.49,1.44,a+.20*b+.46*edge);
  vec2 race=vec2(atan(x.y,x.x)*17.,r*5.-t*16.);
  float streak=pow(n(race),3.)*smoothstep(.19,.9,r);
  col+=vec3(.39,.71,.85)*streak*(spray+.49*drops);
  col=mix(col,texture2D(image88,uv-p*.094*spray).rgb,.27*spray);
  col=mix(col,mix(vec3(.12,.46,.61),vec3(.88,.99,1.),.74*foam+.24*b),spray*clamp(.69*foam+.45*spray,0.,1.));
  col+=shine*.71;col*=1.-.53*under*edge*edge;
  gl_FragColor=vec4(col,1.);
 }`}))
 pane.frustumCulled=false
 const mist=new T.Scene(),sprayCam=new T.PerspectiveCamera(84,1,.01,6)
 const drops=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshPhongMaterial({color:0xa6e7fc,transparent:true,depthWrite:false,specular:0xffffff,shininess:15}),phoneMode?140:360)
 drops.frustumCulled=false
 const light=new T.DirectionalLight(0xffffff,2);light.position.set(-2,4,2);mist.add(drops,light,new T.HemisphereLight(0xccfaff,0x6599bb,1.15))
 let primed=false
 function lens(on){
  if(!on){if(active||!option.hidden)reset();return}
  const s=me.s
  if(!primed&&s>1810&&s<2050){renderer.compile(mist,sprayCam);renderer.compile(deep,cam);renderer.compile(glassScene,lensCam);primed=true}
  if(!active||s<2048||s>2209)return
  renderer.getDrawingBufferSize(size)
  let tex=u.image88.value
  if(!tex||tex.image.width!==size.x||tex.image.height!==size.y){
   tex?.dispose();tex=u.image88.value=new T.FramebufferTexture(size.x,size.y);tex.minFilter=tex.magFilter=T.LinearFilter
  }
  u.ratio.value=cam.aspect
  u.params.value.set(time,wet,peak(s,2057.6,3.5)+peak(s,2133,3.6),win(s,2132,2137,2145,2188))
  renderer.copyFramebufferToTexture(zero,tex)
  const c=renderer.autoClear;renderer.autoClear=false;renderer.render(glassScene,lensCam)
  const h=(s-2131)/22
  if(h>0&&h<1){
   const alpha=win(h,0,.12,.32,1)
   drops.material.opacity=.79*alpha
   for(let i=0;i<drops.count;i++){
    const g=i*2.39996,l=sin(i*37.43)**2,j=cos(i*8.6)**2
    const radius=.13+.53*j+h*(.5+1.7*l),w=.001+.012*l*l
    put(drops,i,cos(g)*radius,sin(g)*radius-.84*h*h+.13,-1.44+h*(1.36+.93*j),w,w*(1.2+3.7*h),w*.75,g*.49,.37*i,g-1.57)
   }
   drops.instanceMatrix.needsUpdate=true;renderer.clearDepth();sprayCam.aspect=cam.aspect;sprayCam.updateProjectionMatrix()
   renderer.render(mist,sprayCam)
  }
  renderer.autoClear=c
 }
 return {reset,move,render,lens,body,audio:f=>filter=f,get roll(){return roll}}
})()

