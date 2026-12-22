const ears63=(()=>{
 let low,level,ring,air,ringLevel,airLevel,input,started=-1
 function init(){
  input=ac.createGain();low=ac.createBiquadFilter();level=ac.createGain()
  low.type='lowpass';low.frequency.value=20500;low.Q.value=-3
  const diveFilter=ac.createBiquadFilter();diveFilter.type="lowpass";diveFilter.frequency.value=21000;diveFilter.Q.value=-3;dive88.audio(diveFilter);input.connect(low).connect(level).connect(diveFilter);sonic89.init(diveFilter)
  ring=ac.createOscillator();ring.frequency.value=2680;ringLevel=ac.createGain();ringLevel.gain.value=0
  ring.connect(ringLevel).connect(sonic89.sink);ring.start()
  air=ac.createBufferSource()
  const buf=ac.createBuffer(1,48000,24000),a=buf.getChannelData(0)
  for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*1.9
  air.buffer=buf;air.loop=true
  airLevel=ac.createGain();airLevel.gain.value=0
  const formant=ac.createBiquadFilter();formant.type='bandpass';formant.frequency.value=865;formant.Q.value=1.68
  air.connect(formant).connect(airLevel).connect(sonic89.sink);air.start()
  return input
 }
 function stop(){
  if(!input)return
  const t=ac.currentTime
  for(const [p,v] of [[ringLevel.gain,0],[airLevel.gain,0],[level.gain,1],[low.frequency,20500]]){
   p.cancelScheduledValues(t);p.setTargetAtTime(v,t,.009)
  }
  started=-1
 }
 function impact(k){
  if(!input||muted||mode!=='race')return
  const t=ac.currentTime
  if(t-started<.56)return
  started=t
  function env(p,seq){
   if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t)
   else {const v=p.value;p.cancelScheduledValues(t);p.setValueAtTime(v,t)}
   for(const [dt,v] of seq)p.linearRampToValueAtTime(v,t+dt)
  }
  env(low.frequency,[[.048,17700],[.095,510],[.24,420],[.46,960],[.68,3600],[1.08,20500]])
  env(level.gain,[[.035,1],[.09,.37],[.26,.44],[.6,.81],[.97,1]])
  env(ring.frequency,[[.08,2700],[.53,2460],[.94,2420]])
  env(ringLevel.gain,[[.065,0],[.13,.009*k],[.28,.006*k],[.63,.002*k],[.9,0]])
  env(airLevel.gain,[[.52,0],[.63,.073*k],[.8,.023*k],[.88,.032*k],[1.17,0]])
 }
 return {init,impact,stop,get input(){return input}}
})()

let surf;function audioStart(){if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();gain=ac.createGain();gain.gain.value=0;gain.connect(ears63.init());engine=ac.createOscillator();engine.type='triangle';engine.connect(gain);engine.start();let buf=surf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),a=buf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;let src=ac.createBufferSource();src.buffer=buf;src.loop=true;wind=ac.createBiquadFilter();src.connect(wind).connect(gain);src.start();spatial34.init()}
// One shared clock keeps the pack, physics and projectile paths together.
function hold34(s){return hill((s-2740.9)/2.4)*(1-hill((s-2746.8)/2.8))}
const spatial34=(()=>{
 let mix,filter,voice,last=-1,tail;const sources=new Set()
 function init(){
 mix=ac.createGain();filter=ac.createBiquadFilter();filter.type='lowpass';mix.connect(filter).connect(ears63.input);
 tail=ac.createDelay(.5);tail.delayTime.value=.151;const echo=ac.createGain();echo.gain.value=.136;mix.connect(tail).connect(echo).connect(filter)
 // Preserve direct media playback in WebKit, including local iOS players.
 if(ac.createStereoPanner&&ac.createMediaElementSource&&!/AppleWebKit(?!.*Chrom)/.test(navigator.userAgent)){
 try{voice=ac.createStereoPanner();voice.connect(ears63.input);gain130=ac.createGain();gain130.connect(voice);ac.createMediaElementSource(audioEl).connect(gain130)}catch(e){voice=null}}
 }
 function stop(){if(mix)sonic89.stop();ears63.stop();if(mix)mix.gain.setValueAtTime(0,ac.currentTime);for(let o of sources)o.stop();sources.clear()}
 function reset(){stop();last=-1;if(voice)voice.pan.setValueAtTime(0,ac.currentTime)}
 function emit(x,y,z,hz,end,duration,volume,noise=false,sweep=0){
 if(!mix||muted||mode!=='race')return;
 const t=ac.currentTime,p=ac.createPanner(),env=ac.createGain(),src=noise?ac.createBufferSource():ac.createOscillator();
 p.distanceModel='inverse';p.refDistance=4;p.rolloffFactor=.47;p.panningModel=phoneMode?'equalpower':'HRTF';
 if(p.positionX){p.positionX.setValueAtTime(x,t);p.positionY.setValueAtTime(y,t);p.positionZ.setValueAtTime(z,t);
 if(sweep){p.positionZ.linearRampToValueAtTime(7,t+duration);p.positionX.linearRampToValueAtTime(sweep,t+duration)}}
 else p.setPosition(x,y,z)
 let node=src;
 if(noise){src.buffer=surf;node=ac.createBiquadFilter();node.type='bandpass';node.Q.value=.83;src.connect(node)}
 node.frequency.setValueAtTime(hz,t);node.frequency.exponentialRampToValueAtTime(end,t+duration);
 env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(volume,t+.022);env.gain.exponentialRampToValueAtTime(.0001,t+duration)
 node.connect(env).connect(p).connect(mix);sources.add(src);src.onended=()=>{sources.delete(src);src.disconnect();p.disconnect();env.disconnect()};src.start(t);src.stop(t+duration)
 }
// Short, seeded source textures. Each distance cue owns its own envelope,
// stereo trajectory and decay, and stops through the existing ride bus.
const palette49=new Map()
const clips77=ASSET("clips-0")
function sound49(name,side,volume,rate=1,delay=0,panTo=side){
 if(!mix||muted||mode!=='race')return
 if(clips77[name]&&!palette49.has(name)){
  const raw=atob(clips77[name]),buf=ac.createBuffer(1,raw.length/2,24000),out=buf.getChannelData(0)
  for(let i=0;i<out.length;i++)out[i]=((raw.charCodeAt(i*2)|raw.charCodeAt(i*2+1)<<8)<<16>>16)/32768
  palette49.set(name,buf)
 }
 if(name==='surge60'&&!palette49.has(name)){
   const raw=atob(ASSET("sound-0")),buf=ac.createBuffer(1,(raw.length-44)/2,24000),out=buf.getChannelData(0)
   for(let i=0;i<out.length;i++){const j=44+2*i;out[i]=((raw.charCodeAt(j)|raw.charCodeAt(j+1)<<8)<<16>>16)/32768}
   palette49.set(name,buf)
  }
  if(!palette49.has(name)){
  const hz=24000,life={prism69:.52,gather69:.94,boom:2.45,rip:1.12,wind:2.58,crunch:1.56,glass:1.22,howl:2.14,steam:1.28,thump:.64}[name]
  const buf=ac.createBuffer(1,Math.ceil(life*hz),hz),out=buf.getChannelData(0)
  let seed=43147,red=0,tan=0,dark=0,lo=0,breath=0,tap=0,prior=0,phase=0,grain=0
  function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1}
  let peak=0
  for(let j=0;j<out.length;j++){
   const t=j/hz,u=t/life,n=rnd(),slope=t*PI
   red+=.038*(n-red);tan+=.261*(n-tan);dark+=.013*(n-dark);lo+=.063*(red-lo);breath+=.00091*(n-breath)
   tap*=.977;grain*=.997
   if(rnd()>.9989){tap=1;grain=.38+.62*Math.abs(n)}
   const body=(red-lo)*12,crack=(n-tan)*.26,roll=dark*18
   let w=0
   if(name==='boom'){
    const shock=.51*exp49(t,.16)+.227*exp49(t,.38)+.17*exp49(t,1.15)
    const slap=exp49(t,.016)+.58*exp49(Math.abs(t-.056),.015)+.36*exp49(Math.abs(t-.17),.034)
    phase+=2*PI*(33+72*exp49(t,.119)+12*red)/hz
    w=(.51*roll+.48*body+.36*sin(phase))*shock+.67*(tan+crack)*slap+(crack+tan)*tap*exp49(t,.72)
    w+=.095*(body+1.3*roll)*Math.max(0,grain)*exp49(t,.91)
   }else if(name==='rip'){
    const sweep=bellRide(u-.563,.24),near=bellRide(u-.605,.084)
    phase+=2*PI*(118+185*(1-hill((u-.38)/.32))+red*67)/hz
    w=(.16*sin(phase)+.5*body+tan)*sweep+(1.21*roll+.55*body+.28*crack)*near+.3*roll*bellRide(u-.736,.137)
   }else if(name==='wind'){
    const gust=.48+.22*sin(7*t)+.16*sin(12*t+1.6)+.13*cos(29*t)
    w=(body*.4+roll*.5+tan+crack*.1)*gust*sin(PI*u)
   }else if(name==='steam'){
    const steam=hill(u/.08)*exp49(t,.41)
    w=(1.5*tan+crack+.42*body+tap*.2)*steam
   }else if(name==='crunch'){
    const burst=Math.max(0,grain-.42)
    w=(.69*roll+.65*body+.124*tan)*sin(PI*Math.sqrt(u))*(.31+burst)+(.5*crack+tan+red)*tap
   }else if(name==='prism69'){
    // Short refracted glint, falling Doppler tail and a pair of beating partials.
    phase+=2*PI*(655+1680*exp49(t,.043)+17*red)/hz
    w=(.43*sin(phase)+.22*sin(phase*1.501)+.22*crack+.32*tan)*exp49(t,.082)
     +(.17*sin(slope*2640)+.13*sin(slope*2651)+.081*sin(slope*3958))*exp49(t,.174)
   }else if(name==='gather69'){
    phase+=2*PI*(293+1170*u*u+9*sin(28*t))/hz
    w=(.22*sin(phase)+.17*sin(phase*1.498)+.12*sin(phase*2.006)+.34*tan+.2*crack)
     *hill(u/.56)*(1-hill((u-.79)/.21))+.093*sin(slope*1760)*sin(PI*u)
   }else if(name==='glass'){
    phase+=2*PI*(1750+1100*grain+320*red)/hz
    w=(.39*Math.sin(phase)+.54*crack+tan)*tap*2.35+(.13*body+.16*crack)*exp49(t,.33)
   }else if(name==='howl'){
    const s=hill(u/.52)*(1-hill((u-.62)/.32))
    phase+=2*PI*(44+31*s+7*sin(22*t)+5*cos(t*42)+43*red)/hz
    w=Math.tanh(2.7*(sin(phase)+.36*sin(3.11*phase)+.38*body+.5*tan))*s*(.53+.24*sin(phase*.49)+.14*grain)+.26*roll*s
   }else w=(.37*roll+.49*body+.16*tan+sin(88*slope+10*(1-exp49(t,.035))))*exp49(t,.116)
   w*=hill(t/.002)*(1-hill((u-.86)/.14))
   prior=out[j]=.13*prior+.87*Math.tanh(w*1.41);peak=Math.max(peak,Math.abs(prior))
  }
  for(let j=0;j<out.length;j++)out[j]/=peak||1
  palette49.set(name,buf)
 }
 function exp49(t,d){return Math.exp(-t/d)}
 const src=ac.createBufferSource(),amp=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():ac.createGain()
 src.buffer=palette49.get(name);src.playbackRate.value=rate
 const start=ac.currentTime+delay
 if(p.pan){p.pan.setValueAtTime(side,start);p.pan.linearRampToValueAtTime(panTo,start+src.buffer.duration/rate*.74)}
 amp.gain.value=volume
 src.connect(amp).connect(p).connect(mix)
 sources.add(src)
 src.onended=()=>{sources.delete(src);src.disconnect();amp.disconnect();p.disconnect()}
 src.start(start)
}

 let last76=-1,refTime70=-1
 function run(s){
 if(!mix||mode!=='race')return;
 const bt70=benStart<0?-1:time-benStart
 if(bt70>=0&&bt70<3.6&&bt70-refTime70<.21){
  for(let [at,side,pitch] of [[.04,-.63,1.18],[.42,.58,.9],[.86,-.71,1.06],[1.41,.58,1.23],[1.99,-.53,1.35],[2.56,.49,.95],[3.17,.35,.79]]){
    if(refTime70<at&&at<=bt70)sound49('prism69',side,.165,pitch,0,-side)
  }
  for(const [at,k] of [[1.15,1],[2.31,-1]]){
   if(refTime70<at-.27&&bt70>=at-.27)sound49('rip',-.94*k,.6,2.33,0,.94*k)
   if(refTime70<at&&bt70>=at)sound49('prism69',-.72*k,.32,1.35,0,.94*k)
  }
  if(refTime70<2.74&&bt70>=2.74)sound49('gather69',-.46,.19,1.36,0,.35)
 }
 if(bt70>13&&bt70<17&&bt70-refTime70<.23){
   for(const [at,name,pan,power,pitch] of [[13.37,"gather69",.74,.17,1.24],[13.62,"rip",-.86,.38,1.47],[14.1,"thump",0,.58,.68],[14.37,"crunch",-.47,.44,1.2],[14.63,"crunch",.59,.36,.81],[14.84,"boom",0,.56,.92],[14.94,"rip",-.87,.48,1.82],[15.13,"crunch",.37,.3,1.42],[15.37,"wind",0,.38,1.44]]){
   if(refTime70<at&&bt70>=at)sound49(name,pan,power,pitch,0,-pan)
   }
  }
 if(epoch76>=0){
 const age=harbourClock80(time-epoch76),old=last76;last76=age
 for(const [at,name,pan,gain,pitch,endPan] of [[1.09,"thump",0.3,0.5,0.59,-0.3],[4.48,"coil80",0.48,0.226,1,0.65],[5.48,"cleave80",0.69,0.087,0.64,0.57],[6.69,"flyby80",0.96,0.49,1.17,-0.96],[7.01,"shatter80",0.09,0.62,1.01,-0.14],[7.044,"pressure80",0.02,0.65,0.95,0],[7.092,"cleave80",-0.41,0.55,1.16,-0.96],[7.184,"tear77",0.56,0.27,0.82,0.83],[7.341,"branch77",0.76,0.32,0.86,-0.65],[7.68,"rubble80",-0.42,0.23,1.34,0.47],[8.53,"thump",-0.45,0.31,1.26,0.45],[9.28,"wind",0.77,0.24,1.84,-0.77],[9.66,"thump",0.24,0.28,1.09,-0.24],[12.544,"split77",-0.4,0.42,0.88,0.24],[12.57,"pressure80",-0.12,0.39,1.18,0],[12.636,"cleave80",-0.1,0.31,1.23,0.88],[17.29,"coil80",0.57,0.22,1.45,0.22],[18.62,"flyby80",-0.85,0.34,1.36,0.14],[18.865,"fault77",0.04,0.75,0.96,0],[18.886,"pressure80",0.03,1.09,0.82,0],[18.916,"cleave80",-0.15,0.94,0.95,0.11],[19.032,"echo77",-0.64,0.43,0.83,-0.98],[19.133,"shatter80",0.55,0.33,1.27,0.86],[19.47,"branch77",0.75,0.24,0.94,-0.47],[19.83,"rubble80",-0.3,0.34,0.9,0.56],[20.334,"shatter80",-0.51,0.42,0.91,0.48],[20.406,"echo77",0.78,0.3,1.28,0.93],[20.553,"pressure80",-0.04,0.55,0.71,0.08],[20.692,"rubble80",0.73,0.39,1.06,0.31],[20.935,"mortar80",-0.5933,0.61,1,-0.3322],[21.13,"mortar80",0.4315,0.61,1,0.2416],[21.1434,"flyby80",-0.18,0.4531,1.3191,-0.95],[21.3449,"flyby80",0.18,0.4973,1.3751,0.95],[21.353,"cleave80",0.431,0.2909,0.824,0.3189],[21.478,"flyby80",-0.18,0.4487,1.4,-0.95],[21.524,"rubble80",-0.79,0.51,1.37,-0.35],[21.7197,"shatter80",-0.7056,0.1803,0.936,-0.5222],[22.018,"pressure80",-0.492,0.2949,0.78,-0.4428],[22.185,"rubble80",0.29,0.38,0.76,0.04],[23.4513,"rubble80",-0.488,0.3022,1.2,-0.4392]]){
 if(old<at&&age>=at&&age-old<.21)sound49(name,pan,gain,pitch,0,endPan)
 }
 }else last76=-1
 refTime70=bt70
 if(muted)ears63.stop();
 const h=hold34(s),t=ac.currentTime;
 mix.gain.setTargetAtTime(muted?0:(epoch76>=0&&time-epoch76>14.99&&time-epoch76<20.47?.48:1)*([4,5,6,7,13,14,15,16].includes(activeVoice)&&!audioEl.paused&&!audioEl.ended?.62:1)*(.68-.144*hill((s-3150)/40))*(activeVoice===9&&s>3150&&!audioEl.paused&&audioEl.currentTime<(s<3250?2.32:s<3526?2.2:s<3811?1.48:2.84)?.39:1),t,.045);filter.frequency.setTargetAtTime(15400-13900*h-(flying34?11900*pass35(s,3763,3774,3784,3790):0),t,.042);
 const pan=activeVoice===20?-.21+.42*hill((audioEl.currentTime-1.65)/.39)-.21*hill((audioEl.currentTime-3.21)/.6):activeVoice===9?-.18:activeVoice===4?-.64:activeVoice===12?.35*sin(time*1.3):activeVoice===16?(audioEl.currentTime>4.4&&audioEl.currentTime<7?-0.46:.36):activeVoice===7?.45:0;
 if(voice)voice.pan.setTargetAtTime(sonic89.direction(activeVoice,pan),t,.075)
 if(last>=0&&s>last&&s-last<30){
 const cue=a=>last<a&&s>=a
 if(s>3160)crater39.sounds(cue,emit,sound49)
 if(s>=1938&&s<2920){
   if(cue(1938))sound49('gather69',-.55,.165,1,0,.12)
   if(cue(1962))sound49('prism69',.12,.22,.84,0,-.77)
   if(s>=2000&&s<2230){
    for(let i=1;i<=(flying34?9:3);i++){
      if(!cue(flying34?1975+26*i:2095.5+(i-2)*41.85))continue
      const edge=i%2?.71:-.71
      sound49('prism69',edge,.15,[.89,1,1.125,1.335,1.19][(i-1)%5],0,-edge*.7)
    }
   }
   if(cue(2216))sound49('gather69',.72,.19,1.09,0,-.4)
   if(cue(2237)){sound49('prism69',-.42,.19,1.125);sound49('prism69',.32,.115,.75,.044)}
   if(cue(2331))sound49('rip',-.64,.37,1.72,0,.39)
   if(cue(2342)){sound49('thump',0,.45,.84);sound49('prism69',-.2,.14,.68,0,.55)}
   if(cue(2881))sound49('rip',.65,.4,1.74,0,-.26)
   if(cue(2896))sound49("gather69",-.4,.18,3,0,.1);if(cue(2904))sound49("prism69",-.35,.21,.89,0,.65);if(cue(2912))sound49("prism69",.63,.18,1.04,0,-.68);if(cue(2892)){sound49('thump',.04,.5,.77);sound49('crunch',.17,.2,2.3,.03,-.52)}
 }
if(flying34){
 if(benStart>=0&&time-benStart<20){
 for(const [z,k] of [[2960,-1],[2973,1],[2985,-1],[3085,1],[3097,-1]])if(cue(z))emit(4*k,-1,-6,4720,480,.47,.24,true,6*k)
 if(cue(3101)){emit(0,0,-6,128,28,1.37,.46);emit(0,1,-5,4600,278,1.06,.57,true)}
 if(cue(3110))emit(-2,-5,-4,460,3720,1.44,.47,true,4)
 }
 if(cue(2220))emit(-5,3,-8,560,5700,1.08,.26,true,4)
 if(cue(2337)){emit(-4,2,-7,5400,250,.39,.39,true,8);emit(3,1,-5,124,32,.52,.33)}
 if(s>550&&s<750){
 if(cue(586))emit(-6,1,-5,5400,630,.96,.36,true,4)
 if(cue(617))emit(6,3,-6,1550,187,.66,.42,true,-4)
 if(cue(652)){emit(0,3,-6,133,31,1.27,.52);emit(0,1,-5,6500,420,1.29,.56,true)}
 if(cue(672))emit(-1,-4,-7,610,4200,1.37,.52,true,4)
 }
 if(s>1570&&s<1820){
 for(const [a,k] of [[1609,-1],[1630,1],[1651,-1],[1685,1]])if(cue(a))emit(k*5,2,-8,k>0?1300:5400,270,.59,.41,true,k*6)
 if(cue(1725)){emit(0,1,-6,148,31,1.33,.37);emit(0,2,-8,1750,280,1.2,.48,true)}
 if(cue(1757))emit(0,1,-4,5800,560,1.12,.5,true)
 if(cue(1791)){emit(0,-2,-5,98,28,.81,.43);emit(0,-4,-6,710,4500,.77,.42,true)}
 }
 if(s>2450&&s<2840){
 for(const z of [2518,2578,2644,2710])if(cue(z))emit(z===2578?6:-6,3,-4,560,3200,.88,.35,true,z===2578?-8:8)
 for(const z of [2745,2789,2822])if(cue(z)){emit(0,2,-4,160,35,.92,.45);emit(0,1,-5,4900,350,.83,.5,true,4)}
 }
 if(s>870&&s<1090)iceRun40.sounds(cue,emit);if(s>1975&&s<2190)bay37.sound38(cue,emit);if(cue(1976))emit(-5,4,-7,1650,210,1.55,.42,true,4)
 if(cue(2036)){emit(0,-2,-3,110,41,.63,.28);emit(0,-1,-4,5300,1070,1.21,.68,true)}
 for(const z of [2044,2065,2086,2107,2128])if(cue(z))for(const k of [-1,1])emit(2*k,-1,-4,3080,560,.93,.32,true,4*k)
 if(cue(2144)){emit(0,-2,-4,66,252,1.37,.137);emit(0,2,-6,680,3780,1.19,.48,true)}
 for(const z of [1717,2075,2444,2552,2631,2797])if(cue(z))emit(-4,1,-7,5120,1570,.38,.19,true,3)
 for(const [z,k] of dodges36)if(cue(z-5)){emit(k*5,3,-8,2530,390,.4,.124,false,2*k);emit(k*3,1,-6,5930,308,.51,.41,true,4*k)}
 for(const z of [1704,2058,2192,2536,2619,2782,2871])if(cue(z))emit(0,5,-9,418,2610,.79,.36,true,3)
 if(cue(1755)){emit(4,-1,-8,182,37,1.28,.5);emit(5,-1,-7,2420,206,.94,.76,true,7)}
 }
 if(flying34){
 for(const z of [125,149.3,185.75,234.35,270.8,295.1])if(cue(z-5)){
 const side=z%2>.8?1:-1;emit(side*2,1,-4,3510,1480,.29,.116,false,-2*side);emit(side*2,1,-3,8400,1570,.22,.37,true,-3*side)
 }
 if(cue(286))emit(6,6,-15,1790,290,.58,.22,false,-1)
 if(cue(303)){emit(2,0,-5,6810,117,.78,.94,true,1);emit(0,-3,-4,123,35,.95,.44)}
 if(cue(317)){emit(-6,2,-5,3580,180,.64,.72,true,-3);emit(1,-3,0,44,176,1.17,.175)}
 if(cue(362))emit(-2,6,-2,116,847,.87,.31,true,6)
 }

 if(cue(1008)||cue(1670)||cue(2892)||cue(3114)){emit(0,4,-7,132,31,1.32,.42);emit(-5,6,-9,1800,65,1.6,.68,true,4)}
 if(cue(1834)||cue(2734)||cue(2778)||cue(2812))emit(-7,4,-14,2280,215,.58,.132,false,3)
 if(cue(2742.2))emit(1,5,-4,144,46,1.01,.29)
 if(cue(2745)||cue(2789)||cue(2822)){
 emit(0,3,-4,150,34,.93,.48);emit(-3,4,-4,5400,246,.95,.72,true,4)}
 if(cue(2747.8)){emit(4,3,-6,3300,255,.71,.84,true,-3);emit(-2,1,-3,98,32,.82,.39)}
 if(Math.floor((s+26)/83)>Math.floor((last+26)/83)){
 let k=Math.floor((s+26)/83)%2?1:-1;emit(k*13,3,-12,123,39,.94,.43);emit(k*13,3,-12,1804,145,.81,.74,true,-k*5)}
 }
 last=s
 }
 return {init,reset,run,stop,emit,impact58:sound49}
})();

function tone(f,d=.15){if(!ac||muted)return;let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.095,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(sonic89.sink);o.start();o.stop(ac.currentTime+d)}
let epoch76=-1,benStart=-1,beckSpoke=false;let firstHand,ageHands=[],begins=[-99,-99,-99,-99],activeVoice=-1,castHand,callTime=-99;function reset(){if(time>0){contact58.reset();visor63.reset()}spatial34.reset();beckSpoke=false;epoch76=-1;benStart=-1;if(time>0)battleReset();begins.fill(-99);activeVoice=-1;callTime=-99;for(let b of bikes){let i=b.i;Object.assign(b,{x:[0,-4,4,-8,0,8,-5,5][i],s:[0,5,5,12,12,12,20,20][i],v:0,dx:0,fuel:100,boost:0})}time=flash=0;rank=8}
reset();
let birdSkip=false,sunSkip=false,sampleWave=false,finish=1800,jump39=0;
function choose(distance,offset=0,auto=false){if(stream128.defer(offset,()=>choose(distance,offset,auto)))return;flightMode34(auto);jump39=auto&&(offset===377||offset===1130||offset===2900||offset===780||offset===1810||offset===3150||offset===3943||offset===4195||offset===4117)?offset:0;sampleWave=offset===840;birdSkip=offset===2560;sunSkip=offset===1680;finish=distance;start()}
function clearRunInput(){
 for(let k in keys)keys[k]=0;
 audioEl.pause();audioEl.removeAttribute('src');audioEl.load();
 $('msg').innerText='';document.activeElement?.blur();
}
function home(){stream128.cancel();jump39=0;flightMode34(false);spatial34.reset();inspectionClock.close();forgetDrag();castRoom?.close();clearRunInput();birdSkip=sunSkip=false;viewRed=false;redBar.hidden=true;redBtn.hidden=false;sampleWave=false;replay.hidden=false;shown=false;help.hidden=true;btn.hidden=$('voices').hidden=$('sound').hidden=false;$('home').innerText='메뉴';mode='intro';audioEl.pause();reset();$('end').hidden=$('hud').hidden=$('pause').hidden=$('touch').hidden=$('home').hidden=true;$('choices').hidden=$('intro').hidden=$('guide').hidden=$('go').hidden=false;finish=1800}
$('skipBird').onclick=()=>choose(4200,2560);$('skipSun').onclick=()=>choose(4200,1680);$('home').onclick=home;$('tour').onclick=()=>choose(4200);
function start(){rescue112.reset();ride107.reset();if(flying34&&!vr102.active){primer39.prepare107();rescue112.prepare()}ride84.reset();clearRunInput();$('cast3').hidden=true;redBar.hidden=redBtn.hidden=true;viewRed=false;shown=false;replay.hidden=true;btn.hidden=true;document.activeElement.blur();$('choices').hidden=true;$('home').hidden=false;reset();mode='race';count=2.4;$('intro').hidden=$('guide').hidden=$('go').hidden=$('end').hidden=true;$('hud').hidden=$('touch').hidden=$('pause').hidden=false;$('pause').innerText='Ⅱ';audioStart();ac.resume();if(sunSkip||birdSkip||jump39){const jump=jump39||(birdSkip?(flying34?2400:2560):1680);for(let b of bikes)b.s+=jump;prevBattle=jump;count=1.3;primeShortcut();if(jump39===4195){time=39.8;epoch76=0}}else if(sampleWave){for(let b of bikes)b.s+=840;prevBattle=840;count=1.6;primeShortcut()}else speak(0);if(flying34)$('touch').hidden=true;tone(390)}
function primeShortcut(){
 audioEl.src='data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YSADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==';
 audioEl.muted=muted;audioEl.play().catch(()=>{});
}
function pause(){for(let k in keys)keys[k]=0;if(playingFilm){if(mode==='race'){mode='pause';audioEl.pause();$('pause').innerText='▶'}else{mode='race';audioEl.play().catch(()=>{});$('pause').innerText='Ⅱ'}return}if(mode==='race'){mode='pause';spatial34.stop();audioEl.pause();$('msg').innerText='일시 정지';$('pause').innerText='▶'}else if(mode==='pause'){mode='race';if(audioEl.getAttribute('src')&&!audioEl.ended)audioEl.play().catch(()=>{});$('pause').innerText='Ⅱ'}}
$('pause').onclick=pause;$('sound').onclick=()=>{$('sound').innerText=(audioEl.muted=muted=!muted)?'소리 OFF':'소리 ON';sonic89.silence()};$('go').onclick=()=>choose(1800);$('waveStart').onclick=()=>choose(1800,840);
onkeydown=e=>{if($("vrPanel").open||vr102.native)return;if(e.key.toLowerCase()==='c'&&!e.repeat&&!menu.open&&mode!=='viewer'){viewRide.click();return}if(playingFilm){if(!previewOnly)keys[e.key.toLowerCase()]=1;if(e.repeat)return;if(e.key==='Escape')exitFilm();else if(e.key===' '||e.key.toLowerCase()==='p'){e.preventDefault();pause()}return}if(mode==="viewer"){if(e.key==="Escape")home();return}if(menu.open||e.target.tagName==='INPUT')return;if(e.target.tagName==='BUTTON'&&e.key==='Enter')return;let k=e.key.toLowerCase();if(mode==='intro'&&k===' '&&e.target.tagName==='BUTTON')return;keys[k]=1;if(k===' ')e.preventDefault();if(e.repeat)return;if(k==='r'||(k===' '||k==='enter')&&['intro','end'].includes(mode))mode==='intro'?choose(4200):start();else if(k==='p'||k==='escape'||k===' '&&mode==='pause')pause()};
onkeyup=e=>keys[e.key.toLowerCase()]=0;onblur=()=>{for(let k in keys)keys[k]=0;if(mode==='race')pause()};
for(let el of document.querySelectorAll('[data-key]')){el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);keys[el.dataset.key]=1};el.onlostpointercapture=()=>keys[el.dataset.key]=0}
for(let b of [...bikes.slice(1),me]){b.dot=document.createElement('i');$('line').append(b.dot)}
function sectorSpeed(z){return finish===1800?.5:1-.5*hill((z-985)/60)-.304*hill((z-2907)/22)+.365*hill((z-3140)/50)+.216*hill((z-3305)/62)-.30*pass35(z,3492,3540,3780,3832)+.12*hill((z-4005)/80)}
function step(dt){
if(mode==="race"&&finish===4200&&stream128.block(me.s))return;if(mode!=='race'||playingFilm)return;
if(count>0){let old=Math.ceil(count/.8);count-=dt;if(!flying34&&old!==Math.ceil(count/.8))tone(count<=0?900:390);return}
if(flying34&&ride84.hold(dt))return;
const rawStep156=dt;
 if(regular107()&&epoch76>=0&&time-epoch76>=40&&time-epoch76<126){time+=dt;return}
 if(regular107())dt*=ride107.rate(me.s)*rescue112.rate(me.s)*(epoch76<0?1:1-.58*pass35(time-epoch76,25.68,26.48,28.65,29.21))
if(finish===4200)dt*=1-.85*hold34(me.s)-.52*pass35(benStart<0?-1:time-benStart,13.97,14.13,14.96,15.27)-.48*pass35(me.s,2340.6,2342,2344,2347)-.55*pass35(me.s,2889,2891.6,2893.6,2896.6);
if(flying34&&aboard)dt*=1-.64*pass35(me.s,3641,3650,3677,3685)
if(me.s>3940)dt*=1-.52*pass35(me.s,3950,3956,3973,3980)-.23*pass35(me.s,3965,3971,3982,3987)-.69*pass35(me.s,4021,4026,4044,4050)
if(me.s>3940)dt*=1-.665*pass35(me.s,3944,3960,4083,4114)-.158*pass35(me.s,3991,3998,4007,4015)-.165*pass35(me.s,4050,4056,4061,4069)
if(me.s>3150)dt*=1-.39*pass35(me.s,3180,3200,3275,3320)-.41*pass35(me.s,3291,3298,3308,3318)-.48*pass35(me.s,3308,3319,3328,3342)-.46*pass35(me.s,3621,3629,3646,3658)-.39*pass35(me.s,3674,3683,3698,3710)-.22*pass35(me.s,3510,3530,3585,3600)-.76*pass35(me.s,3897,3907,3927,3940)-.70*pass35(me.s,3807,3818,3852,3865)
if(flying34)dt*=1-.48*pass35(me.s,3740,3759,3786,3804)-.42*pass35(me.s,107,125,153,162)-.52*pass35(me.s,289,301,313,327)-.56*pass35(me.s,647,655,703,741)-.52*pass35(me.s,900,926,1034,1074);
if(regular107()&&epoch76<0){
 // Reserve deep slowdown for contact. Do not compress dialogue on either side.
 const z=me.s
 let minRate=0
 if(z>3940)minRate=.56-.27*pass35(z,3958,3961,3964,3969)-.31*pass35(z,4027,4030,4034,4039)
 else if(z>3905)minRate=.49
 else if(z>3600&&z<3807)minRate=.61-.30*pass35(z,3645,3649,3654,3661)
 else if(z>2749&&z<2807)minRate=.59-.2*pass35(z,2793,2797,2800,2805)
 else if(z>620&&z<1080)minRate=.63-.22*pass35(z,661,669,679,692)
 dt=Math.max(dt,rawStep156*minRate)
}
time+=dt;flash=Math.max(0,flash-dt);
const rail=benStart>=0&&time-benStart<16.7;
let dir=+(!!(keys.arrowright||keys.d))-+(!!(keys.arrowleft||keys.a)),use=!flying34&&!rail&&(keys.shift||keys[' '])&&me.fuel>0;
me.dx+=(dir*17-me.dx)*Math.min(1,dt*8);me.x=clamp(me.x+dt*me.dx,-11,11);
if(flying34){me.x=flight34(me.s,4);me.dx=(flight34(me.s+1,4)-flight34(me.s-1,4))*.5*me.v}
if(!dir&&Math.abs(me.x)>10)me.x-=Math.sign(me.x)*dt*2;me.fuel=clamp(me.fuel+dt*(use?-23:!rail&&(keys.shift||keys[' '])?0:5),0,100);
let top=flying34?60:keys.arrowdown||keys.s?29:Math.abs(me.x)>10.6?48:60+(use?18:0)+(me.boost>0?16:0);
top*=sectorSpeed(me.s);if(rail)top=clamp(top,10.8,12.4);me.v+=(top-me.v)*dt*1.9;
for(let b of bikes){
if(flying34&&b.i)continue;if(b.i){let i=b.i;b.dx=2.6*cos(time*1.3+i);b.x=[0,-4,4,-8,0,8,-6,6][i]+2*sin(time*1.3+i);b.v+=(sectorSpeed(b.s)*(58+i*.85+sin(time*.88+i)*4+clamp((me.s-b.s)*.083,-6,7))-b.v)*dt*1.85}
let last=b.s;b.s+=b.v*dt*(epoch76>=0&&time-epoch76<(regular107()?41.5:26)?.028:1);b.boost-=dt;
if(!b.i){if(!flying34)for(let p of pads)if(last<p.s&&b.s>=p.s&&Math.abs(p.x-b.x)<2.6){b.boost=1.25;b.fuel=Math.min(100,b.fuel+27);tone(720,.38)}
cue(last,b.s)}}
rank=flying34?0:1+bikes.filter(b=>b.s>me.s).length;
if(me.s>=finish){audioEl.pause();mode='end';$('hud').hidden=$('touch').hidden=$('pause').hidden=true;$('end').hidden=false;$('end').innerHTML='<small>'+(sampleWave?'해일 돌파':birdSkip?'불사조 출격':sunSkip?'빛의 추격':finish===1800?'빙결 해협':'전체 플레이')+'　 /　 FINISH</small><h1>'+rank+'<em>위</em></h1>8인 중 '+rank+'위　 ·　 '+time.toFixed(2)+'초<section><button id=again>다시 달리기</button>'+(finish===1800||sunSkip||birdSkip?'<button id=allAgain>전체 플레이</button>':'')+'</section>';$('again').onclick=start;if($('allAgain'))$('allAgain').onclick=()=>choose(4200);if(flying34){$('end').innerHTML='<small>FROSTBREAK　 /　 '+(jump39===4117?'흰수염':jump39===377?'페잔트 백':jump39===1130?'견신홍련':jump39===2900?'갑판 돌파':jump39===780?'빙결 해일':jump39===1810?'함대 포격':jump39===3150?'아카이누 · 절대적 정의':birdSkip?'불사조 출격':'전장 비행')+'</small><h1>탑승 완료</h1><section><button id=again>다시 탑승</button><button id=leave34>메뉴</button></section>';$('again').onclick=start;$('leave34').onclick=home}tone(880,.6)}
}
const regions=['빙결 함대','광휘의 요새','절대적 정의'],moves=['아이스 파르티잔','페잔트 백 × 경화염','아이스 에이지','반사 광선','빛의 폭우','섬광 검무','대분화','유성화산','견신홍련'],colors=[0xc3f7ff,0xffe360,0xff5020];
const cast=moves.map((m,n)=>{let zone=Math.floor(n/3),at=zone===2?[3264,3556,3838][n-6]:zone*1200+(zone?600:0)+[235,570,910][n%3],diff=X(at)+116*(X(at+1)-X(at))-X(at+116);return [['해군 대장  ·  아오키지','광휘의 여왕  ·  나리아','해군 대장  ·  아카이누'][zone],m,at,diff>0?-1:1,...[['#86faff','#213872','#cdfaff','#f5ccad'],['#ffe746','#602654','#ed3159','#ffcc99'],['#ff6623','#9e1621','#2a1326','#dd8c57']][zone]]});
const tracks=ASSET("dialogue-0").map(data=>'data:audio/wav;base64,'+data),audioEl=new Audio(),queue=[];
tracks[1]=ASSET("voice1-0");
tracks[2]=ASSET("voice2-0");
tracks[3]=ASSET("voice3-0");
for(let z=0;z<2;z++){queue.push([1200*z+(z?600:0),z*4,regions[z]]);for(let j=0;j<3;j++){let r=cast[z*3+j];queue.push([r[2]-76,z*4+j+1,r[1]])}}
queue.push([3175,9,"아카이누  ·  절대적 정의"]);
tracks.length=17;stream128.bind("voice4",b=>{if(!tracks[4]?.startsWith("blob:"))tracks[4]=new TextDecoder().decode(b)})
stream128.bind("voice5",b=>{if(!tracks[5]?.startsWith("blob:"))tracks[5]=new TextDecoder().decode(b)})
stream128.bind("voice6",b=>{if(!tracks[6]?.startsWith("blob:"))tracks[6]=new TextDecoder().decode(b)})
stream128.bind("voice7",b=>{if(!tracks[7]?.startsWith("blob:"))tracks[7]=new TextDecoder().decode(b)})
stream128.bind("voice13",b=>{if(!tracks[13]?.startsWith("blob:"))tracks[13]=new TextDecoder().decode(b)})
stream128.bind("voice14",b=>{if(!tracks[14]?.startsWith("blob:"))tracks[14]=new TextDecoder().decode(b)})
stream128.bind("voice15",b=>{if(!tracks[15]?.startsWith("blob:"))tracks[15]=new TextDecoder().decode(b)})
stream128.bind("voice16",b=>{if(!tracks[16]?.startsWith("blob:"))tracks[16]=new TextDecoder().decode(b)})
const phoenixCues=[[1824,4,"키자루 등장"],[2326,5,"광속 발차기"],[2428,6,"야사카니의 곡옥"],[2625,7,"불사조 마르코"],[2695,13,"마르코 반격"],[2788,14,"키자루 응수"],[2858,15,"마르코 발차기"],[2940,16,"벤 베크만과 키자루"]];
const original52=tracks[9],clips52=ASSET("battle-0");
queue.push([3250,9,'대분화'],[3526,9,'유성화산'],[3811,9,'견신홍련'])
function speak(id){if(id===9)tracks[9]=me.s<3150?original52:clips52[me.s<3226?0:me.s<3525?1:me.s<3810?2:3];activeVoice=id;audioEl.playbackRate=1;audioEl.pause();audioEl.src=tracks[id];if(id===19)audioEl.playbackRate=1.11;if(gain130)gain130.gain.setTargetAtTime(([6,3,6,3][id-17]||1),gain130.context.currentTime,.015);audioEl.volume=id===9&&me.s<3150?.72:.93;audioEl.muted=muted;audioEl.play().catch(()=>{})}
const menu=document.createElement('dialog');document.body.append(menu);
menu.style.cssText='color:white;background:#081933;border:1px solid #46ffe0;max-height:85vh;max-width:95vw;overflow:auto;touch-action:pan-y';
menu.innerHTML='<form method=dialog><button style="float:right">닫기</button></form><h3>일본어 음성 설정</h3><p style="font-size:13px">빙결 기술과 키자루·마르코·벤 베크만 장면은 첨부 영상에서 대사와 효과음을 가져왔습니다. 마지막 패기 충돌은 게임에서 만든 효과음입니다. 나머지 대사는 합성 음성입니다. 교체한 파일은 이 창에서만 사용합니다.</p>';
queue.filter(r=>r[1]<4||r[1]>8).concat(phoenixCues).sort((a,b)=>a[0]-b[0]).forEach(([s,id,title])=>{let row=document.createElement('div');row.style.cssText='padding:5px;border-top:1px solid #ffffff33;font-size:14px;touch-action:pan-y';row.innerHTML='<button style="padding:4px 9px;font-size:13px">▶</button> <span style="display:inline-block;width:120px">'+(id%4?'　':'▶ ')+title+'</span><input type=file accept="audio/*" style="max-width:44vw">';row.querySelector('button').onclick=()=>speak(id);row.querySelector('input').onchange=e=>{let f=e.target.files[0];if(f){if(tracks[id].startsWith('blob:'))URL.revokeObjectURL(tracks[id]);tracks[id]=URL.createObjectURL(f);speak(id)}};menu.append(row)});

let savedVoice=null;
$('voices').onclick=()=>{
 if(mode==='race')pause();
 savedVoice={id:activeVoice,t:audioEl.currentTime,rate:audioEl.playbackRate,play:mode==='pause'&&activeVoice>=0&&!audioEl.ended&&!!audioEl.getAttribute('src')};
 menu.showModal()
};
menu.onclose=()=>{
 audioEl.pause();if(!savedVoice)return;
 let {id,t,rate,play}=savedVoice;savedVoice=null;activeVoice=id;
 if(play){
  audioEl.src=tracks[id];audioEl.currentTime=t;audioEl.playbackRate=rate
 }else{audioEl.removeAttribute('src');audioEl.load()}
};

const zoneLabel=document.createElement('div');zoneLabel.id='sector';zoneLabel.style.cssText='position:absolute;bottom:6%;right:4%;font-size:clamp(14px,2vw,26px);font-style:italic';$('hud').append(zoneLabel);
function cue(last,s){if(finish===4200&&last<4130&&s>=4130)epoch76=time;if(finish===4200&&last<2921&&s>=2921)benStart=time;if(finish===4200)for(let [at,id] of phoenixCues){const mark=regular107()&&id===14?2807:at;if(id!==16&&last<mark&&s>=mark)speak(id)}if(benStart>=0&&!beckSpoke&&time-benStart>=.98){beckSpoke=true;speak(16)}if(!shown&&last<1150&&s>=1150){shown=true;speak(12)}
for(let [at,id] of queue){let trigger=id===1?(finish===1800?202:162):id===2?(finish===1800?510:439):id===3?(finish===1800?876:804):at;if(id>=4&&id<=8)continue;if(trigger<finish&&last<trigger&&s>=trigger){if(id>0&&id<=3)begins[id]=time;if(id===2)callTime=time;speak(id)}}

}
const V=(...a)=>new T.Vector3(...a),up=V(0,1,0),gold=0xffb636,night=0x10152e;
function part(p,x,y,z){let g=group(p);g.position.set(x,y,z);return g}
function tube(p,c,top,base,len,x=0,y=0,z=0,n=12,lit=true){return solid(p,new T.CylinderGeometry(top,base,1,n),c,x,y,z,1,len,1,lit)}
// Two links, local-space goal and pole point. No mutation of caller vectors.
function recordIK(node,space,a,b,c,leg=false){
 if(mode!=='viewer')return;
 if(!node.ikDebug)node.ikDebug={a:V(),b:V(),c:V(),leg,space};
 const line=node.ikDebug;line.a.copy(a);line.b.copy(b);line.c.copy(c)
}
function solveBones(origin,goal,pole,a,b,minFlex=.075,maxFlex=2.59){
 const axis=goal.clone().sub(origin),raw=axis.length();
 if(raw<1e-7)axis.set(0,-1,0);else axis.divideScalar(raw);
 const radius=f=>Math.sqrt(Math.max(1e-10,a*a+b*b+2*a*b*Math.cos(f)));
 const d=Math.min(radius(minFlex),Math.max(radius(maxFlex),raw));
 const bend=pole.clone().sub(origin);
 bend.addScaledVector(axis,-axis.dot(bend));
 if(bend.lengthSq()<1e-8){
  if(Math.abs(axis.z)<.82)bend.set(0,0,1);else bend.set(1,0,0);
  bend.addScaledVector(axis,-axis.dot(bend))
 }
 const x=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-x*x));
 const mid=origin.clone().addScaledVector(axis,x).addScaledVector(bend.normalize(),h);
 return {mid,end:origin.clone().addScaledVector(axis,d)}
}
// Continuous profile spanning shoulder, elbow and wrist. Ring coordinates follow
// two rigid axes. Only cross sections at the elbow interpolate their normals.
function armChain(parent,material,a,b,radius,label){
 const O=V(),up=V(0,1,0),along=V(),out=V(),u=V(),v=V(),center=V(),temp=V(),dir=V();
 const top=group(parent),joint=group(parent),lower=group(parent),wrist=group(parent);
 top.name=label+' UpperArm';joint.name=label+' Elbow';lower.name=label+' Forearm';wrist.name=label+' Wrist';
 const rings=[[-.16,.17],[-.1,.68],[0,.98],[.15,1.05],[.32,1],[.54,.95],[.78,.81],[.91,.79],[.97,.8],[1,.82],[1.04,.8],[1.12,.82],[1.23,.84],[1.48,.735],[1.71,.63],[1.88,.59],[.99+1,.555],[2.04,.42],[2.055,.03]];
 const N=phoneMode?12:18,geo=new T.BufferGeometry(),xyz=new T.BufferAttribute(new Float32Array(rings.length*N*3),3).setUsage(T.DynamicDrawUsage),ix=[];
 for(let j=1;j<rings.length;j++)for(let k=0;k<N;k++){
 const i=j*N+k,q=j*N+(k+1)%N;ix.push(i-N,q-N,q,i-N,q,i)}
 geo.setIndex(ix);geo.setAttribute('position',xyz);geo.boundingSphere=new T.Sphere(O,a+b+radius);
 const cover=mesh(parent,geo,material);cover.name=label+' Sleeve';
 function segment(node,p,q){
 node.position.lerpVectors(p,q,.5);
 node.quaternion.setFromUnitVectors(up,temp.subVectors(p,q).normalize())
 }
 function reach(target,pole){
 const {mid,end}=solveBones(O,target,pole,a,b,.11,2.51);
 segment(top,O,mid);segment(lower,mid,end);
 joint.position.copy(mid);wrist.position.copy(end);recordIK(parent,parent,O,mid,end);
 skinChain(mid,end)
 }
 function skinChain(mid,end){
 along.copy(mid).normalize();out.subVectors(end,mid).normalize();
 u.crossVectors(along,out).normalize();
 for(let j=0;j<rings.length;j++){
 const [s,w]=rings[j],f=hill((s-.85)/.3);
 if(s<=1)center.copy(mid).multiplyScalar(s);else center.lerpVectors(mid,end,s-1);
 dir.lerpVectors(along,out,f).normalize();v.crossVectors(dir,u);
 const elbow=1+.17*(1-along.dot(out))*Math.exp(-((s-1)**2)/.022);
 for(let i=0;i<N;i++){
 let theta=i*2*PI/N;
 const tissue95=1+(.15+.6*(1-along.dot(out)))*(.84+.19*sin(theta))*anatomy95.radius(label.startsWith('Beckman')?'Marksman':parent.parent.scale.x<.85?'Light':'Phoenix',s<=1?0:1,s<=1?s:s-1)
temp.copy(center).addScaledVector(u,radius*w*cos(theta)*tissue95).addScaledVector(v,radius*w*sin(theta)*elbow*tissue95);
 xyz.setXYZ(j*N+i,temp.x,temp.y,temp.z)}
 }
 xyz.needsUpdate=true;geo.computeVertexNormals();
 }
 return {top,joint,lower,wrist,skinChain,reach,a,b}
}
// Preserve palm roll, projecting an excessive bend back to an anatomical cone.
function limitWrist(rig,limit=1.16){
 const {hand,joint}=rig;
 const outgoing=hand.position.clone().sub(joint.position).normalize(),aim=V(0,1,0).applyQuaternion(hand.quaternion);
 const delta=aim.angleTo(outgoing);if(delta<=limit)return;
 const rotation=new T.Quaternion().setFromUnitVectors(aim,outgoing);
 hand.quaternion.premultiply(new T.Quaternion().slerp(rotation,(delta-limit)/delta))
}
function driveArm(rig,target,pole){
 const {socket,k,base,ratio}=rig;
 (rig.lastGoal??=V()).copy(target);(rig.lastPole??=V()).copy(pole);
 const goal=target.clone().multiply(ratio),hint=pole.clone().multiply(ratio);
 const elevation=hill((goal.y+.74)/1.27),forward=hill((goal.z-.14)/1.06);
 socket.position.copy(base);
 socket.position.y+=.078*elevation;
 socket.position.x-=.078*k*forward;
 socket.position.z+=.115*forward;
 goal.sub(tempOffset());hint.sub(tempOffset());
 function tempOffset(){return socket.position.clone().sub(base).multiply(ratio)}
 // Bias an almost straight elbow away from the ribs.
 hint.x+=k*.135;hint.z-=.23*(1-elevation);
 rig.reach(goal,hint);
}
// Shared four-band diffuse response, with a soft edge at grazing angles.
// Bind this only to skin and opaque costume fabrics, never to spell surfaces.
function inkSurface(mat,skin=false){
 if(mat.userData.ink31)return mat;
 mat.userData.ink31=skin?'skin':'cloth';
 if(skin){
 mat.emissive.setHex(0);mat.emissiveMap=null;mat.roughness=.69;mat.metalness=0
 }
 const old=mat.onBeforeCompile,signature=old.toString();
 mat.customProgramCacheKey=()=>signature+(skin?'skin31':'cloth31');
 mat.onBeforeCompile=function(shader,renderer){
 old.call(this,shader,renderer);
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 N31=normalize(normal);
 float facing31=max(0.,dot(N31,normalize(vViewPosition)));
 float k31=dot(N31,normalize(vec3(-.44,.65,.67)));
 float band31=.63+.165*smoothstep(-.31,-.22,k31)+.19*smoothstep(.09,.17,k31)+.125*smoothstep(.52,.63,k31);
 float edge31=smoothstep(.025,.205,facing31);
 outgoingLight=mix(outgoingLight, diffuseColor.rgb*band31*vec3(1.04,1.,.985)+reflectedLight.directSpecular*.36, ${skin?'.32':'.28'});
 outgoingLight*=mix(vec3(.26,.22,.27),vec3(1.),edge31);
 #include <opaque_fragment>`);
 };
 return mat
}

function span(o,a,b){o.position.lerpVectors(a,b,.5);let v=b.clone().sub(a);o.scale.y=v.length();o.quaternion.setFromUnitVectors(up,v.normalize());return o}
function spike(p,c,a,b,r){return span(tube(p,c,.02,r,1,0,0,0,6),V(...a),V(...b))}
function jewel(p,c,x,y,z,r){solid(p,rock,gold,x,y,z,r,r*1.34,r*.6);solid(p,rock,c,x,y,z+r*.32,r*.72,r,r*.49,false)}
// Read the energy of the existing local mono PCM clips without changing playback.
const envelopeCache=new Map();
function localSpeech(id){
 if(activeVoice!==id||audioEl.paused&&!(mode==='viewer'&&inspectionClock.stopped&&inspectionClock.resumeAudio)||audioEl.ended)return 0;
 if(id<=3&&id>=1)return acting99.pose(id,audioEl.currentTime,.85)[0];const url=tracks[id];if(!url.startsWith('data:audio/wav;base64,'))return 0;
 if(envelopeCache.get(id)?.url!==url){
 const raw=atob(url.split(',')[1]),data=raw.indexOf('data')+8;
 if(data!==44||raw.charCodeAt(34)!==16)return 0;
 const levels=[];
 let last=0,lp=0;
 for(let i=data;i<raw.length-1;i+=1920){
 let total=0;
 for(let j=i;j<Math.min(i+1920,raw.length-1);j+=2){
 let v=((raw.charCodeAt(j)|(raw.charCodeAt(j+1)<<8))<<16)>>16;
 lp+=.52*(v-lp);last+=.084*(lp-last);total+=(lp-last)**2}
 levels.push(Math.sqrt(total/960))}
 const sorted=levels.slice().sort((a,b)=>a-b);
 const base=sorted[Math.floor(sorted.length*.32)],peak=sorted[Math.floor(sorted.length*.94)];
 envelopeCache.set(id,{url,values:levels.map(x=>hill((x-base)/Math.max(75,peak-base)))})}
 
 const pos=audioEl.currentTime*25,i=Math.floor(pos),v=envelopeCache.get(id).values;
 const freq98=portrait98.speech(id)
 if(freq98&&id<4)return freq98[0]
 return (v[i]||0)*(1-pos+i)+(v[i+1]||0)*(pos-i)
}

// Bake one immutable rest length per link. Animation changes only orientation and midpoint.
function rigidLink(o,p,q,length){
 if(o.userData.linkLength===undefined){
  o.geometry=o.geometry.clone().scale(1,length,1);
  o.userData.linkLength=length;
 }
 o.position.lerpVectors(p,q,.5);
 o.quaternion.setFromUnitVectors(up,q.clone().sub(p).normalize());
}
function rigidArm(top,lower,elbow,wrist,origin,pole,a,b){
 const chain=solveBones(origin,wrist.position,pole,a,b,.105,2.46);
 elbow.position.copy(chain.mid);wrist.position.copy(chain.end);recordIK(wrist,wrist.parent,origin,chain.mid,chain.end);
 const bent95=clamp(1-chain.mid.clone().sub(origin).normalize().dot(chain.end.clone().sub(chain.mid).normalize()))
 for(const [index,node] of [top,lower].entries()){
  if(!node.flex95){
   if(node.geometry.type==='CylinderGeometry'){
    let g=node.geometry.parameters
    node.geometry=new T.CylinderGeometry(g.radiusTop,g.radiusBottom,1,22,16)
   }
  }
 }
rigidLink(top,origin,chain.mid,a);rigidLink(lower,chain.mid,chain.end,b)
 for(const [index,node] of [top,lower].entries()){
  const attr=node.geometry.attributes.position
  if(!node.flex95){
   const span95=index?b:a
   node.flex95={rest:attr.array.slice(),d:Float32Array.from({length:attr.count},(_,i)=>anatomy95.radius(a<15?'Flame':'Lava',index,attr.getY(i)/span95+.5))}
   attr.setUsage(T.DynamicDrawUsage)
  }
  const {rest,d}=node.flex95
  const force=.22+.68*bent95+.24*(1-bent95)*index
  for(let i=0;i<attr.count;i++){
   const k=force*d[i]+1;attr.setXYZ(i,k*rest[3*i],rest[3*i+1],k*rest[3*i+2])
  }
  attr.needsUpdate=true;node.geometry.computeVertexNormals()
 }
}
// Preserve the original tailored trousers. Blend two fixed bone transforms
// over a short cuff at the knee, with private vertex buffers on cloned rigs.
function bendTrousers(mesh,hip,knee,ankle,a,b,yTop,yHem){
 recordIK(mesh,mesh.parent,hip,knee,ankle,true);if(!mesh.bindPants){
  const base=mesh.geometry.getAttribute("tailorRest")||mesh.geometry.attributes.position;
  const rest=base.array;
  mesh.geometry=mesh.geometry.clone();
  mesh.geometry.setAttribute("tailorRest",base);mesh.bindPants=rest;
  mesh.geometry.attributes.position.setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled=false;
  mesh.scale.setScalar(1);mesh.position.set(0,0,0);mesh.rotation.set(0,0,0);
 }
 const knee95=clamp(1-knee.clone().sub(hip).normalize().dot(ankle.clone().sub(knee).normalize()))
const rest=mesh.bindPants,p=mesh.geometry.attributes.position;
 const axis=V(0,-1,0),q0=new T.Quaternion().setFromUnitVectors(axis,knee.clone().sub(hip).normalize()),q1=new T.Quaternion().setFromUnitVectors(axis,ankle.clone().sub(knee).normalize());
 const u=V(),v=V();
 for(let j=0;j<p.count;j++){
  const i=j*3,h=(yTop-rest[i+1])*(a+b)/(yTop-yHem);
  const w=hill((h-a+3.3)/6.6);
  const cloth95=1+(.12+.85*knee95)*anatomy95.radius(yHem<-45?'Lava':'Ice',h<a?2:3,h<a?h/a:(h-a)/b)
  u.set(rest[i]*cloth95,-h,rest[i+2]*cloth95).applyQuaternion(q0).add(hip);
  v.set(rest[i]*cloth95,a-h,rest[i+2]*cloth95).applyQuaternion(q1).add(knee);
  u.lerp(v,w);p.setXYZ(j,u.x,u.y,u.z)
 }
 p.needsUpdate=true;mesh.geometry.computeVertexNormals()
}
// Rounded elbow with continuous surface and taper from deltoid to wrist.
function drapeArm(o,a,b,c,freeze){
 const rings=31,sides=14,count=rings*sides;
 if(!o.fitted){
 let g=o.geometry=new T.BufferGeometry(),idx=[];
 for(let r=1;r<rings;r++)for(let k=0;k<sides;k++){
 let l=(r-1)*sides+k,m=(r-1)*sides+(k+1)%sides;idx.push(l,m,l+sides,m,m+sides,l+sides)}
 for(let key of ['position','color'])g.setAttribute(key,new T.BufferAttribute(new Float32Array(count*3),3).setUsage(T.DynamicDrawUsage));
 g.setIndex(idx);o.material=new T.MeshStandardMaterial({vertexColors:true,roughness:.52,side:T.DoubleSide});o.fitted=true}
 o.position.set(0,0,0);o.scale.setScalar(1);o.rotation.set(0,0,0);
 let g=o.geometry,p=g.attributes.position,col=g.attributes.color;
 const axis=b.clone().sub(a).cross(c.clone().sub(b)).normalize();
 let navy=new T.Color(0x171848),ice=new T.Color(0x8adbef),paint=new T.Color();
 let u=b.clone().sub(a).normalize(),v=c.clone().sub(b).normalize();
 for(let r=0;r<rings;r++){
 let t=(r-2)/28,center=a.clone().lerp(b,2*t),dir=u.clone().lerp(v,hill((t-.36)/.28)).normalize();
 if(t>.36){let s=clamp((t-.36)/.28);
 center=a.clone().lerp(b,.72).multiplyScalar((1-s)**2).addScaledVector(b,2*(1-s)*s).addScaledVector(b.clone().lerp(c,.28),s*s);
 if(t>.64)center=b.clone().lerp(c,(t-.5)*2)}
 let lateral=dir.clone().cross(axis),R=2.53+1.07*Math.exp(-(((t-.11)/.21)**2))+.42*Math.exp(-(((t-.64)/.13)**2))-.98*hill((t-.69)/.31);
 R+=.21*sin(79*t)*Math.exp(-(((t-.46)/.115)**2))+.22*Math.exp(-(((t-.954)/.023)**2));
 R*=1+(.17+.61*clamp(1-u.dot(v))+.21*freeze)*anatomy95.radius('Ice',t<.5?0:1,t<.5?2*t:2*t-1)
if(r<2)R*=r?.81:.1;
 for(let j=0;j<sides;j++){
 let h=j*PI*2/sides,k=r*sides+j,cs=R*cos(h),sn=R*sin(h)*.92;
 p.setXYZ(k,center.x+cs*axis.x+sn*lateral.x,center.y+cs*axis.y+sn*lateral.y,center.z+cs*axis.z+sn*lateral.z);
 let f=hill((t+freeze*.82-1.04+.055*sin(h*4+6*t)+.028*cos(13*h))/ .18);
 paint.copy(navy).lerp(ice,f).multiplyScalar(1+f*.22*cos(21*t+h*5));
 col.setXYZ(k,paint.r,paint.g,paint.b)
 }}
 p.needsUpdate=col.needsUpdate=true;g.computeVertexNormals()
}

function iceAct(body,head,arms,wardrobe,style,k,t){
 const ramp=(a,b)=>easeIce((t-a)/(b-a)),bell=(c,w)=>Math.exp(-((t-c)**2)/(w*w));
 const release=[1.27,1.14,2.16][style],dt=t-release;
 let load=ramp(-.59,release-.31)*(1-ramp(release-.29,release+.09));
 let punch=ramp(release-.28,release+.085)*(1-ramp(release+.54,release+1.85));
 let brake=bell(release+.23,.175),out=ramp(release+.2,release+1.17)*(1-ramp(release+1.17,release+2.37));
 let lean=style===2?0:k,air=style===2?ramp(.08,.79)*(1-ramp(1.76,2.22)):0;
 let land=style===2?bell(2.26,.215):0,breathe=sin(2.6*t)*.021;
 const shift=ramp(-.52,release-.48)*(1-ramp(release-.46,release-.127)),pushOff=ramp(release-.48,release-.071)*(1-ramp(release+.37,release+1.42));
 body.rotation.order='YXZ';
 let windup=ramp(-.6,release-.39)*(1-ramp(release-.41,release+.015)),drive=ramp(release-.37,release+.02)*(1-ramp(release+.39,release+1.63));
 anatomy95.drive(body,'Ice',load+.74*punch,brake+.65*land,t)
body.rotation.y=lean*((style===1?.67:.31)*windup-(style===1?.62:.32)*drive-.16*out)+k*.032*sin(t*2);
 body.rotation.x=.035+breathe-.21*load+[.22,.36,.58][style]*punch+.097*brake-.052*out;
 body.rotation.z=lean*(.115*windup-.142*drive+.061*out);
 body.position.set(lean*(3.4*shift-3.82*pushOff),15-3*shift+12*air-5*land+.39*sin(t*2.6),-3.8*shift+5.62*pushOff+1.6*out);
 head.rotation.set(.26-body.rotation.x*.63-.14*load+.1*brake,-body.rotation.y*.82+k*.11,-body.rotation.z*.66);
 let voice=localSpeech(style+1),lips=null;
 if(activeVoice===12&&!audioEl.ended&&!audioEl.paused){
   const sec=audioEl.currentTime
   voice=sec>=4.8&&sec<12?acting99.pose(12,sec,.92)[0]:0
 }
const gaze87=style===2&&flying34&&mode!=='viewer'?pass35(t,-.46,.17,1.08,1.79):0
let eye87=0
if(gaze87)eye87=pilot87.watch(head,gaze87)
let face=head.getObjectByName('sculpted');
if(face){
 let tick=(((mode==="viewer"&&t<0?inspectionClock.elapsed:t)+.85)%4.7+4.7)%4.7;
 if(face.morphTargetInfluences?.length===4){
   const v=face.morphTargetInfluences
   v[0]=clamp(voice);v[1]=clamp(.78*load+.47*punch)
   v[2]=Math.exp(-(((tick-3.52)/.066)**2));v[3]=clamp(.36*load+.56*punch+.16*voice)
 }
 portraitPaint.get(face.material)?.(Math.exp(-(((tick-3.52)/.066)**2)),load+.58*punch,k*4.3*(bell(release-.59,.47)-.48*punch)*(1-gaze87)+eye87*9,voice)}


head.rotation.x+=.035*voice-.054*bell(release-.19,.24)+.031*bell(release+.18,.28);
head.rotation.y+=k*.11*(bell(release-.54,.37)-.45*bell(release+.23,.19));
let mantle=body.getObjectByName('windCape');
if(mantle&&mantle.geometry){
 const g=mantle.geometry,a=g.attributes.position,uv=g.attributes.uv;
 if(!mantle.userData.wind35){mantle.geometry=g.clone();mantle.userData.wind35=true}
 const cloth=mantle.geometry,rest=cloth.userData.rest35??=cloth.attributes.position.array.slice(),pos=cloth.attributes.position
 for(let i=0;i<pos.count;i++){
 const u=uv.getX(i),f=1-uv.getY(i),w=sin(u*16+5*t-f*4.1)+.4*sin(u*34-7*t+f*8)
 pos.setXYZ(i,rest[3*i]+f*f*(w+1.7*sin(4*t+f*2)),rest[3*i+1]+f*f*w*1.05,rest[3*i+2]+f*f*(1.36*w-4.8*bell(release+.37+f*.26,.44)))
 }
 pos.needsUpdate=true;cloth.computeVertexNormals()
}

if(mantle){mantle.rotation.x=.11*load+.31*bell(release+.35,.52)+.052*sin(t*3);mantle.position.z=-21*sin(mantle.rotation.x);mantle.rotation.z=.075*k*sin(3*t)*(.44+punch);mantle.position.x=21*sin(mantle.rotation.z)}
for(let {leg,sleeve,j,oxford} of wardrobe){
 let step=easeIce((dt+.71)/.52)*(1-ramp(release+1.26,release+2.47)),lead=j===k;
 let ankle=V(j*(6+step*4),-48+air*(lead?18:11)+sin(step*PI)*(lead?8:1),lead?step*9+air*6:-step*6-air*7).sub(body.position).applyQuaternion(body.quaternion.clone().invert());
 const hip=V(j*5,-7,0),pole=hip.clone().add(V(.27*j,0,1).applyQuaternion(body.quaternion.clone().invert()));
 const chain=solveBones(hip,ankle,pole,28.72,28.49,.08,2.18);
 bendTrousers(leg,hip,chain.mid,chain.end,28.72,28.49,.5,-.5);
 ankle.copy(chain.end);
 oxford.position.copy(ankle);oxford.quaternion.copy(body.quaternion).invert();oxford.rotateY(.19*j);oxford.rotateX(.21*sin(step*PI));
 sleeve.rotation.set(.11+.44*load+.85*brake+.35*out,.12*sin(t*4+j),.37+.21*air+.16*punch+.05*sin(t*4+j))
 }
 const coil=ramp(-.49,release-.38)*(1-ramp(release-.31,release+.03));
 const reach=ramp(release-.27,release+.064)*(1-ramp(release+.47,release+1.84));
 const lift=bell(release-.16,.235);
 const settle=bell(release+.31,.23);
 for(let h=0;h<2;h++){
 let o=head.getObjectByName('ringlets'+h);
 if(o){o.rotation.x=.026*sin(3*t+h*.2)+.09*settle-.048*lift;o.rotation.z=-lean*(.066*lift-.084*settle)+.018*sin(4*t+h)}
 }
 for(let {j,upper,fore,elbow,palm,fingers,magic} of arms){
 const active=j===k||style===2, lead=active?1:-.54;
 const ready=ramp(-.48,release-.38)*(1-ramp(release+.55,release+1.87));
 const turn=ramp(release-.39,release-.025)*(1-ramp(release+.32,release+1.47));
 const shoulder=V(j*(13.15-.83*turn*lead),18.76+.38*sin(t*2.6)+lead*(2.37*coil+1.18*lift-1.45*settle),2.43+lead*(3.37*turn-1.9*coil));
 let ep=body.getObjectByName("gilt"+j);
 if(ep){ep.position.set(16.1-.82*turn*lead,21.5+.72*(shoulder.y-18.76),.64*(shoulder.z-2.43));ep.rotation.z=-.33+lead*(.21*coil+.135*turn)}
 let gather=[V(j*30,36,10),V(j*31,17,-9),V(j*38,28,5)][style];
 let releasePt=[V(j*19,12,34),V(j*24,20,34),V(j*19,-5,22)][style];
 if(!active){gather=V(j*7,11,17);releasePt=V(j*12,-6,12)}
 let hand=V(j*(15.46+.37*sin(2.1*t)),-9.15+.51*sin(2*t+j),7.1);
 hand.lerp(gather,ready).lerp(releasePt,reach);
 if(active){
 hand.y+=[4.2,6.3,5][style]*lift-[3,1.6,3][style]*settle;
 hand.x+=j*([4,6.5,3.2][style]*lift-1.7*settle);
 hand.z+=lift*5.4;
 if(style===2)hand.z+=2.24*sin(3*t)*coil;
 if(style===2&&flying34&&mode!=='viewer'&&j===k){
  const call=pass35(t,.48,1.26,2.05,2.71)
  if(call)hand.lerp(shoulder.clone().add(body.worldToLocal(cam.position.clone()).sub(shoulder).normalize().multiplyScalar(28.6)),call*.87)
 }
 }else hand.y+=3*lift;
 
 // Solve elbow on a circle about the shoulder-wrist line. Rotate the bend plane with the throw.
 let pole=active?V(j*(.56+1.08*lift),-.23-1.09*ready,-1.25+.79*reach):V(j*.61,-.8,-.34);
 const chain=solveBones(shoulder,hand,pole.add(shoulder),15,15,.296,2.46);
 hand.copy(chain.end);
 let joint=chain.mid;
 rigidLink(upper,shoulder,joint,15);rigidLink(fore,joint,hand,15);
 let frost=active?ramp(.04,release-.056)*(1-ramp(release+.64,release+2.07)):0;
 drapeArm(elbow,shoulder,joint,hand,frost);recordIK(palm,palm.parent,shoulder,joint,hand);
 palm.scale.setScalar(1);palm.position.copy(hand);
 let foreDir=hand.clone().sub(joint).normalize();
 let across=V(1,0,0);across.addScaledVector(foreDir,-foreDir.x);if(across.lengthSq()<1e-6)across.set(0,0,1).addScaledVector(foreDir,-foreDir.z);across.normalize();
 let normal=across.clone().cross(foreDir);
 let basis=new T.Matrix4().makeBasis(across,foreDir,normal);
 palm.quaternion.setFromRotationMatrix(basis);
 const whip=bell(release+.048,.147),extension=ramp(release-.133,release+.087)*(1-ramp(release+.56,release+1.48));
 palm.rotateY(j*(1.21*(1-ready)+.48*coil+.14*extension));
 palm.rotateX(-.09+.37*coil-(active?[.28,1.1,.71][style]*extension+.21*whip:.26*ready));
 palm.rotateZ(j*(.087*sin(3*t)+.21*lift-.13*settle));
 if(!palm.skin){
 palm.skin=inkSurface(palm.children[0].material.clone(),true);
 for(let root of palm.children)if(root!==magic)root.traverse(o=>{if(o.isMesh)o.material=palm.skin})
 }
 palm.skin.color.setHex(0xda9a70).lerp(new T.Color(0xb3edff),hill(frost*1.62));
 for(let [n,f] of fingers.entries()){
 const delay=[.045,0,.025,.052,.079][n],open=ramp(release-.187+delay,release+.036+delay)*(1-ramp(release+.52+delay,release+1.61));
 const curl=(ramp(-.3+delay,release-.31+delay)*(1-open))*(1-ramp(release+.24,release+.97));
 let grip=(active?[.47,.94,.38][style]:.36)*curl;
 let relax=(.155+.046*n)*(1-open*(active?1:.15))+.105*settle;
 let flex=relax+grip,spread=.067+.23*open*(active?1:.10);
 f.rotation.order='ZXY';
 if(n===0){f.rotation.set(.25+.43*grip,-j*(.72+.39*grip),j*(.59+.37*open-.36*grip),'ZXY')}
 else{f.rotation.set(.75*flex+.036*sin(t*4+n),j*.04*(n-2),j*(2.4-n)*spread,'ZXY')}
 let pip=f.children[1],tip=pip.children[1];
 pip.rotation.x=flex*(n===0?.53:1.08);tip.rotation.x=flex*.62+.046*sin(4*t+n);
 }
 magic.userData.previewFX=true;magic.position.set(0,3.36,1.61);magic.rotation.set(.07,0,.15*t);
 magic.scale.setScalar(active?(.35*coil+.30*whip+.11*extension):.001)
 }

}
let hairLibrary;
// Key each successive attack to the same encounter clock as the effect and its voice cue.
// Anticipation starts in the torso; the arm follows and then recoils before the head settles.





























const portraitPaint=new WeakMap();let actor,iceCloneRig;const giants=cast.map(([name,skill,at,k,light,coat,hair,skin],index)=>{let i=[1,0,2][Math.floor(index/3)],style=index%3;
if(index>=6)return ()=>{};
let root=part(scene,X(at+116)-k*[49,57,62][i],-6,-at-116),body=part(root,0,15,0),head=part(body,0,35,0),arms=[],wardrobe=[];
if(index===1)actor=root;root.rotation.y=k*.49;root.scale.setScalar(i===2?1.08:1);
let trim=i===1?0xdceeff:gold;
if(i===1){
const white=0xf7f7ff,navy=0x141442,black=0x0a0a15,tan=0xc58455,yellow=0xffd456;
const tailoring=new Map();
const mat=color=>{
 if(!tailoring.has(color))tailoring.set(color,inkSurface(new T.MeshStandardMaterial({color,roughness:.78,side:T.DoubleSide}),color===tan||color===skin||color===0xe6a376||color===0xb67555));
 return tailoring.get(color)
};
function patch(parent,m,n,h,fn){
let g=new T.BufferGeometry(),v=[],uv=[],idx=[];
for(let b=0;b<=h;b++)for(let a=0;a<=n;a++){
let u=a/n,t=b/h,[x,y,z,s=u,r=t]=fn(u,t,b),j=v.length/3;
v.push(x,y,z);uv.push(s,r);if(a*b)idx.push(j-n-2,j-n-1,j,j-n-2,j,j-1)}
g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(parent,g,m)}
function lathe(parent,m,rows){return patch(parent,m,48,rows.length-1,(u,t,b)=>{let [y,x,z,off=0]=rows[b];return [x*sin(u*PI*2),y,off+z*cos(u*2*PI)]})}
function panel(parent,c,pts){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));let ids=[];for(let a=2;a<pts.length;a++)ids.push(0,a-1,a);g.setIndex(ids);g.computeVertexNormals();return mesh(parent,g,mat(c))}
function stroke(parent,c,r,pts){return mesh(parent,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),20,r,6),mat(c))}
let canvas=document.createElement('canvas');canvas.width=canvas.height=1024;
let ctx=canvas.getContext('2d');ctx.scale(2,2);
function ink(path,fill,line,width=2){let p=new Path2D(path);if(fill){ctx.fillStyle=fill;ctx.fill(p)}if(line){ctx.strokeStyle=line;ctx.lineWidth=width;ctx.stroke(p)}}
// Anatomical cross sections, with recessed sockets and cheek planes.
const sectionRows=[[-9.46,1.41,1.6,3.37],[-9.15,2.68,2.9,2.62],[-8.21,3.49,3.7,2.03],[-6.22,4.18,4.76,1.26],[-4.4,4.87,5.38,.67],[-2.33,5.67,5.85,.19],[-1.42,5.94,6.1,-.09],[.04,6.13,5.98,-.22],[1.22,6.29,6.18,-.13],[3.8,6.36,6.4,-.31],[6.79,6.29,6.3,-.48],[8.6,5.14,5.81,-.8],[9.51,2.89,3,-.64],[9.69,.1,.1,-.6]];
const redraw=(blink,focus,aim,talk)=>{
 const gradient=ctx.createLinearGradient(0,0,50,506);
 gradient.addColorStop(0,'#aa6042');gradient.addColorStop(.5,'#efb381');gradient.addColorStop(.82,'#e9a77b');gradient.addColorStop(1,'#bc7954');
 ctx.fillStyle=gradient;ctx.fillRect(0,0,512,512);
 ink('M0 0H512V512H319L350 440L373 348L395 300L377 250L381 171L111 187L116 263L120 305L164 425L188 512H0Z','#b97755');
 ink('M69 197Q218 226 276 194L441 172V0H69Z','#9f5942');
 for(let j of [-1,1]){
 ctx.save();ctx.translate(256,0);ctx.scale(j,1);
 ink('M9 249L32 232L130 199L149 216L122 251L62 257L83 273L24 254Z','#a6593f');
 ink('M36 252L71 259L103 254L126 240L98 259L69 261Z','#8b4735');
 ink('M133 279L103 389L123 331Z','#924932');
 ink('M22 250L53 239L86 227L119 224L111 245L80 250L53 252Z','#83432d');
 ctx.save();ctx.translate(0,243);ctx.scale(1,(1-blink)*(.99-focus*.14)+.015);ctx.translate(0,-243);
 const socket='M32 249Q77 230 116 224L108 242Q84 250 32 249Z';
 ink(socket,'#fffaf0','#432131',1.15);
 ctx.save();ctx.clip(new Path2D(socket));
 
 const cx92=72+j*aim,cy92=239+2*focus
 const iris92=ctx.createRadialGradient(cx92,cy92,0,cx92,cy92,7.8)
 iris92.addColorStop(0,'#12101a');iris92.addColorStop(.42,'#171320');iris92.addColorStop(.51,'#7e6341');iris92.addColorStop(.86,'#443425');iris92.addColorStop(1,'#21181c')
 ctx.fillStyle=iris92;ctx.beginPath();ctx.ellipse(cx92,cy92,7.34,7.82,0,0,2*Math.PI);ctx.fill()
 const scl92=ctx.createLinearGradient(0,230,0,247);scl92.addColorStop(0,'rgba(60,31,23,.59)');scl92.addColorStop(1,'rgba(91,48,27,0)')
 ctx.fillStyle=scl92;ctx.fillRect(28,220,91,34)
 ctx.fillStyle='#fffbec';ctx.beginPath();ctx.arc(cx92-j*2.7-aim*.36,cy92-2.6+focus*.7,1.52,0,2*Math.PI);ctx.fill()
 ctx.strokeStyle='rgba(205,238,249,.72)';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(51,246);ctx.quadraticCurveTo(68,247+focus,88,244);ctx.stroke()
 ctx.fillStyle='#c4e9f4';ctx.beginPath();ctx.arc(cx92+j*3.1,cy92+2.4,.97,0,2*Math.PI);ctx.fill();ctx.restore()
 ink('M24 251Q64 234 90 227L125 220L110 228L95 229Q64 237 24 251Z','#271721');ctx.restore();
 ink('M14 245L29 242Q78 217 111 195L137 204L111 205Q72 230 24 250Z','#20131b');
 ink('M21 232L34 246M35 227L43 236M87 262L102 258M128 217L142 211M115 318L99 387',null,'#85432f',1.7);
 ctx.restore()}
 
 for(const side of [-1,1]){
  ctx.save();ctx.translate(256,0);ctx.scale(side,1)
  ink('M7 335Q12 330 21 336Q14 335 9 338Z','#673631')
  ink('M21 336Q26 332 24 326',null,'#9b5947',1.2)
  ctx.restore()
 }
 ink('M209 389Q254 400 300 386L281 401L231 401Z','#a75c42');
 ink('M198 377L231 363L254 365L279 361L315 375L277 367L254 372L231 368Z','#b87052');
 let a=talk*23;
 ctx.save();ctx.globalAlpha=.28+.24*talk;ctx.lineWidth=1.6;ctx.strokeStyle='#efb18b'
 ctx.beginPath();ctx.moveTo(230,380+.82*a);ctx.quadraticCurveTo(258,386+.87*a,282,378+.75*a);ctx.stroke();ctx.restore()
 ink('M199 377Q237 361 254 369Q281 363 315 375Q258 '+(372+2*a)+' 199 377Z','#482821','#602f27',1.62);
 if(a>7){
  const floor93=372+.91*a
  ctx.save();ctx.clip(new Path2D('M199 377Q237 361 254 369Q281 363 315 375Q258 '+(372+2*a)+' 199 377Z'))
  ctx.beginPath();ctx.ellipse(256,floor93+2,25,6,0,0,Math.PI*2)
  ctx.fillStyle='#965348';ctx.fill();ctx.restore()
 }
 
 if(a>6){
  const path92=new Path2D('M214 374Q237 366 254 371L277 368L303 374Q251 '+(374+.33*a)+' 214 374Z')
  ctx.save();ctx.clip(path92)
  const tooth92=ctx.createLinearGradient(0,368,0,381)
  tooth92.addColorStop(0,'#a47157');tooth92.addColorStop(.55,'#f6e4ca');tooth92.addColorStop(1,'#fff6df');ctx.fillStyle=tooth92;ctx.fill(path92)
  ctx.fillStyle='rgba(94,53,41,.37)';for(let x of [221,230,241,255,269,280,289])ctx.fillRect(x,368,.79,14)
  ctx.restore()
 }
 ink('M225 '+(382+a)+'Q248 '+(387+a)+' 287 '+(381+a),null,'#965539',2.1);
};
redraw(0,0,0,0);
const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
let faceMat=inkSurface(new T.MeshStandardMaterial({map:tex,side:T.DoubleSide}),true);
let face=patch(head,faceMat,80,64,(u,t)=>{
 let b=t*(sectionRows.length-1),i=Math.min(sectionRows.length-2,Math.floor(b)),[y,w,d,z]=sectionRows[i].map((e,n)=>e+(sectionRows[i+1][n]-e)*(b-i));
 let a=u*PI*2,x=w*sin(a),c=cos(a),abs=Math.abs(x);
 let relief=.37*Math.exp(-((abs-3.4)**2+(y+1.48)**2)/2)-.29*Math.exp(-((abs-2.78)**2+y*y)/1.55)+.19*Math.exp(-((y+4.15)**2+x*x*.19));
 return [x,y,z+d*Math.sign(c)*Math.abs(c)**.59+relief*Math.max(c,0),.5+x/18,.5+y/18]});
sc34('AokijiFace',face);
face.name='sculpted';face.material.userData={};
surface90(face,16)
let lastPose='';
portraitPaint.set(faceMat,(blink,focus,gaze,voice)=>{
 let key=[blink,focus,gaze,voice].map(v=>Math.round(v*12)).join('/');
 if(key===lastPose)return;lastPose=key;redraw(blink,focus,gaze,voice);tex.needsUpdate=true;
});
{
 const [coord92,shadow92,keys92]=ASSET("coords-0")
 const decode92=(t,C)=>new C(decode127(t).buffer)
 const geo=new T.BufferGeometry(),pos92=Float32Array.from(decode92(coord92,Int16Array),a=>a/3000)
 const orig=face.geometry.attributes.uv,uv92=[],tri92=[]
 for(let y=0;y<=128;y++)for(let x=0;x<=160;x++){
  const a=(y>>1)*81+(x>>1),dx=x%2,dy=(y%2)*81
  for(let c of ['getX','getY'])uv92.push((orig[c](a)+orig[c](a+dx)+orig[c](a+dy)+orig[c](a+dx+dy))*.25)
  if(x&&y){let n=y*161+x;tri92.push(n-162,n-161,n,n-162,n,n-1)}
 }
 geo.setAttribute('position',new T.BufferAttribute(pos92,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv92,2))
 geo.setAttribute('cavity92',new T.BufferAttribute(decode92(shadow92,Uint8Array),3,true))
 geo.setIndex(tri92);geo.computeVertexNormals()
 const nrm92=geo.attributes.normal
 for(let j=0;j<=128;j++){
  const a=j*161,b=a+160
  const avg=V().fromBufferAttribute(nrm92,a).add(V().fromBufferAttribute(nrm92,b)).normalize()
  for(let i of [a,b])nrm92.setXYZ(i,avg.x,avg.y,avg.z)
 }
 geo.morphTargetsRelative=true
 geo.morphAttributes.position=keys92.map(k=>new T.BufferAttribute(Float32Array.from(decode92(k,Int16Array),x=>x/30000),3))
 face.geometry=geo;face.updateMorphTargets()
 const hook92=faceMat.onBeforeCompile,tag92=faceMat.customProgramCacheKey()
 faceMat.customProgramCacheKey=()=>tag92+'freeze92'
 faceMat.onBeforeCompile=function(sh,r){
  hook92.call(this,sh,r)
  sh.vertexShader='attribute vec3 cavity92;varying vec3 occ92;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float light92=dot(normalize(modelMatrix[0].xyz),normalize(vec3(-.52,.81,.32)));
   occ92=vec3(cavity92.xy,cavity92.z*(.54-.46*light92*sign(position.x)));`)
  sh.fragmentShader='varying vec3 occ92;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    outgoingLight*=vec3(1.)-vec3(.88,.94,1.)*occ92.x-vec3(.22,.18,.14)*occ92.y-vec3(.23,.2,.18)*occ92.z;
    float cold92=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    outgoingLight+=cold92*vec3(.018,.057,.093);
    #include <opaque_fragment>`)
 }
}
// Layered coils, swept crown, quilted sleeping mask.
// Tapered helical locks over a swept, corrugated scalp. One indexed mesh per side.
if(!hairLibrary){
 const base=new T.SphereGeometry(1,48,32),p=base.attributes.position;
 for(let l=0;l<p.count;l++){let x=p.getX(l),y=p.getY(l),z=p.getZ(l),r=1+.014*sin(38*x+4*z)+.013*sin(21*x-6*y);
 p.setXYZ(l,7.38*x*r,3.32+8.69*y*r,-1.35+7.03*z*r-.94*y)}
 base.computeVertexNormals();
 const sides=[];
 for(let side of [-1,1]){
 let vertices=[],colors=[],ids=[],N=phoneMode?5:6;
 let salt=2265+side*374,randHair=()=> (salt=salt*16807%2147483647)/2147483647;
 function lock(path,steps,thick,tone){
 let prev=V(0,0,1),start=vertices.length/3;
 for(let i=0;i<=steps;i++){
 let u=i/steps,pt=path(u),d=path(u+.002).sub(path(u-.002)).normalize();
 let norm=prev.addScaledVector(d,-prev.dot(d)).normalize(),bit=d.clone().cross(norm);
 let r=thick*(1-.88*hill((u-.67)/.33))*(.91+.09*sin(u*16));
 for(let a=0;a<N;a++){
 let ang=2*PI*a/N,off=norm.clone().multiplyScalar(r*cos(ang)).addScaledVector(bit,r*sin(ang));
 vertices.push(pt.x+off.x,pt.y+off.y,pt.z+off.z);
 let shade=tone*(.71+.29*cos(ang+.5));colors.push(shade*.7,shade*.75,shade*1.22);
 if(i){let h=start+(i-1)*N+a,k=start+(i-1)*N+(a+1)%N;ids.push(h,k,h+N,k,k+N,h+N)}
 }}}
 for(let l=0;l<78;l++){
 let angle=l*2.399,ext=.51+.49*Math.sqrt(randHair()),cx=ext*cos(angle),cz=ext*sin(angle);
 let top=7.39+randHair()*1.21-1.4*ext,fall=7.91+randHair()*2.3-1.66*ext+1.1*cz;
 let phase=randHair()*6.28,turn=(2.1+randHair()*2.45)*PI*2,amp=.23+.32*randHair(),tuft=randHair();
 lock(u=>{let a=phase+turn*u,sw=Math.sin(PI*u*.83);
 return V(side*(6.18+2.47*sw+cx*(1.52+1.39*sw)+amp*cos(a)+.4*sin(6*u+phase)),top-fall*u+amp*.54*sin(a),-.6+cz*(2.62+1.81*sw)+amp*sin(a)+.49*u)},phoneMode?24:36,.245+.25*tuft,.004+.015*tuft)
 }
 for(let l=0;l<21;l++){
 let a=l/21*1.48;lock(u=>{let b=.13+2.84*u;return V(side*(6.45*sin(a)*(1-.15*sin(b))+.11*sin(11*u+l)),6.37+5.38*sin(b)-2.93*sin(a)**2+.11*cos(3*l),5.88*cos(b)*cos(a)-.28)},21,.45,.008)
 }
 const g=geo(vertices,colors);g.setIndex(ids);g.computeVertexNormals();sides.push(g)
 }
 hairLibrary={base,sides,coat:new T.MeshStandardMaterial({color:0x0e0d18,roughness:.91}),fibre:new T.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:.03})}
}
mesh(head,hairLibrary.base,hairLibrary.coat);
patch(head,new T.MeshStandardMaterial({color:0x0c0c17,side:T.DoubleSide,roughness:.94}),88,20,(u,v)=>{
 let a=2.01*(2*u-1),r=7.1+1.15*sin(PI*v)-.47*v-2.7*v*v+.035*sin(57*a+v*4);
 return [r*sin(a),6.45+4.86*v-.77*v*v-1.45*sin(a)**2*v+.05*cos(12*a),r*cos(a)-.38-.64*v+.56*sin(a)**2]});
for(let j=0;j<2;j++){let tuft=mesh(head,hairLibrary.sides[j],hairLibrary.fibre);tuft.name='ringlets'+j;optics97.locks(tuft,.52)}

for(let edge of [true,false]){
 let m=mat(edge?0x21233c:0x8bad96);
 patch(head,m,52,18,(u,v)=>{let a=(2*u-1)*(edge?1.39:1.34),b=2*v-1,r=(edge?7.09:7.28)-.18*b*b;
 return [r*sin(a),4.35+(edge?2.25:1.98)*b*(1-(2*u-1)**8)**.26+.52*Math.exp(-a*a*8)*(1-v),r*cos(a)-.36]})}
for(let a=-1.14;a<=1.15;a+=.25)for(let j of [-1,1]){let pts=[];for(let n=0;n<12;n++){let b=n/11,f=a+j*(b-.5)*.48,r=7.31-.18*(2*b-1)**2;pts.push([r*sin(f),2.54+3.59*b+.52*Math.exp(-f*f*8)*(1-b),r*cos(f)-.36])}stroke(head,0x32434b,.031,pts)}
head.scale.set(.714,.746,.724);head.position.set(0,32.55,2.87);

lathe(body,mat(0xb67555),[[20,5,4,0],[24,3.61,3.36,.3],[28.7,3.22,3.72,1.1],[33.2,2.82,3.32,1.82]]);
sc34('AokijiCoat',lathe(body,mat(white),[[-9,9.8,6.1],[-5,9.3,6.15],[1,8.65,5.95],[11,11.9,7.4],[18,14.64,7.4],[21,13,6.1],[23,5,4]]));
lathe(body,mat(navy),[[18,7.6,6.7,.3],[22,6.3,5.42,.9],[24.15,4.79,4.41,1.1]]);
patch(body,mat(0xe5e8f2),46,11,(u,v)=>{let a=(u-.5)*3.61,r=13.47-1.42*v;return [r*sin(a),18.4+v*(14.5+1.32*cos(a)), -r*cos(a)*.68-1.1]});
panel(body,navy,[[-6,22,8.05],[6,22,8.05],[0,6,8.45]]);
panel(body,yellow,[[0,18.6,8.47],[1.53,10,8.62],[0,7.6,8.68],[-1.53,10,8.62]]);
panel(body,yellow,[[-1.33,21,8.36],[1.33,21,8.36],[.69,18.8,8.53],[-.69,18.8,8.53]]);
stroke(body,navy,.16,[[-1.3,12.67,8.73],[0,12.5,8.78],[1.3,12.67,8.73]]);
stroke(body,0x797f95,.084,[[0,7,8],[0,2,6.27],[0,-8.5,6.32]]);
const cloth=mat(0xeceef8);
let trailingCape=patch(body,cloth,72,22,(u,v)=>{let a=(u-.5)*3.78,r=14.3+16*(1-v)**1.6+1.27*cos(15*a)*(1-v);return [r*sin(a),-34+55*v+2*cos(a*5)*(1-v),-r*cos(a)*.76-10*(1-v)]});
trailingCape.name="windCape";
for(let j of [-1,1]){
let mirror=part(body,0,0,0);mirror.scale.x=j;
let leg=tube(body,white,4.82,3.56,43,j*5,-28);leg.rotation.z=j*.064;
leg.geometry=new T.LatheGeometry([[3.52,-.50],[3.91,-.47],[3.50,-.44],[3.66,-.405],[3.19,-.24],[3.08,-.061],[3.47,-.032],[3.13,-.006],[3.62,.022],[3.34,.048],[4.43,.33],[4.86,.47],[4.82,.5]].map(([r,y])=>new T.Vector2(r,y)),20);
sc34('AokijiLeg',leg);
let oxford=part(body,0,0,0);oxford.name='loafer';
solid(oxford,ball,0x131626,0,-.63,1.83,3.34,1.91,6.35);
solid(oxford,ball,0x080a15,0,-1.79,1.78,3.46,.87,6.57);
solid(oxford,ball,0x252736,0,.17,.33,3.18,2.04,3.8);
for(let h=0;h<3;h++)stroke(oxford,0x545567,.11,[[-1.41,1.49,1.8+h*.64],[0,1.94-h*.21,2+h*.64],[1.41,1.49,1.8+h*.64]]);
let sleeve=part(mirror,16,20,-1);sleeve.rotation.z=.38;wardrobe.push({leg,sleeve,j,oxford});
lathe(sleeve,cloth,[[-36,4,4],[-35,4.5,4.5],[-27,4,4],[-19,4.3,4.1],[-16,4,4.4],[0,5.2,5.2]]);
for(let h of [-35,-34,-32.8])tube(sleeve,0xd79433,4.61,4.58,.47,0,h);
panel(mirror,0xe3e8f3,[[6,20,5],[9,31,0],[13,34,-6],[16,22,-4],[13,16,4]]);
panel(mirror,white,[[9,31,0],[12,15,7],[6,19,6]]);
panel(mirror,white,[[6,22,6.7],[10,15,6.9],[0,6,8.35]]);
stroke(mirror,0x8389a0,.094,[[6,22,6.8],[9.8,15,7.15],[0,6,8.4]]);
let ep=part(mirror,16.1,21.5,0);ep.name="gilt"+j;ep.rotation.z=-.33;
solid(ep,ball,yellow,0,0,0,5.72,1.61,5.5);tube(ep,0xe9af36,5.7,5.77,1.1,0,-.5);
for(let m=0;m<18;m++){let a=m*PI/17;tube(ep,0xffcd58,.5,.39,4.34,5.3*cos(a),-2.65,5.3*sin(a))}
for(let m=0;m<3;m++)stroke(ep,0xc38d31,.12,[[-4,1.14,m-1],[0,1.66,m-1],[4,1.14,m-1]]);
combineRigid(ep);
panel(mirror,0xc7d1e6,[[9,31,0],[13,34,-6],[12,34,1],[11,22,5]]);
panel(mirror,0xf7faff,[[11,22,5],[12,34,1],[15,22,1],[14,18,4]]);
stroke(mirror,0x9096b1,.066,[[6,20,5.1],[9,31,.15],[12,34,1.1]]);
for(let n=0;n<5;n++)solid(mirror,ball,navy,5.51-n*.72,21-n*2.73,8.2,.32,.32,.21);
if(j===1)for(let n=0;n<4;n++)solid(body,ball,navy,.33,5-n*3.64,n?6.13:6.66,.46,.46,.36);
}
}else{
tube(root,coat,9,15,21,0,7);solid(body,new34('CaptainCoat'),night,0,0,0,1,1,1);tube(body,trim,9.4,9.4,2.4,0,1);
solid(body,ball,coat,0,17,0,16,9,9);tube(body,skin,4,5,10,0,26);
solid(body,ball,skin,0,21,4,9,5,5);
for(let j of [-1,1]){
let cloak=part(body,j*12,15,-5);cloak.rotation.z=j*.33;
tube(cloak,coat,7,12,40,0,-11,0,8);tube(cloak,trim,12,12,1.5,0,-31);
box(body,trim,j*6,16,9.1,2.2,25,2).rotation.z=-j*.55;
box(body,coat,j*9,17,8.6,6,25,3).rotation.z=-j*.5;
spike(body,coat,[j*10,18,1],[j*18,34,-4],7);
for(let a=0;a<3;a++)solid(body,ball,trim,j*3,4+a*3,8.3,.75,.75,.75);
let pauldron=part(body,j*16,21,0);pauldron.rotation.z=-j*.23;
solid(pauldron,ball,trim,0,0,0,8,5,8);tube(pauldron,coat,8,8,2,0,-1);
for(let a=0;a<5;a++)spike(pauldron,i===1?light:trim,[(a-2)*2,-1,6],[(a-2)*2,-7,7],1.25);
if(i===1)for(let a=0;a<3;a++)spike(pauldron,light,[0,2,a*3-3],[j*(8+a*2),12-a*2,a*3-3],3);
}
jewel(body,light,0,13,10,3.2);
solid(head,ball,hair,0,2,-2,9.6,10,8.7);
solid(head,new34('CaptainFace'),skin,0,0,0,1,1,1);
for(let j of [-1,1]){
solid(head,ball,skin,j*7.8,-1,0,1.7,2.6,1.5);
if(i===0)jewel(head,light,j*8,-5,1,1.6);
let eye=part(head,j*3.35,.1,6.95);eye.rotation.y=j*.38;eye.rotation.z=j*.28;
solid(eye,ball,night,0,0,0,2.96,1.45,.62);
solid(eye,ball,0xffffff,0,0,.18,2.72,1.15,.6,false);
solid(eye,ball,night,-j*.53,0,.64,.86,1.16,.32);solid(eye,ball,light,-j*.53,0,.8,.56,.78,.26,false);
box(eye,night,0,1.38,.31,6.6,.86,.75).rotation.z=j*.13;
box(head,0x863942,j*4.2,-2,6.5,2.2,.22,.26).rotation.z=j*.3;
for(let a=0;a<5;a++){
let x=j*(4+a*1.22);
spike(head,hair,[x*.7,4,2-a],[x*1.55,13+5*sin(a+1),-5-a],3.9);
if(i===0)spike(head,hair,[j*7,5,-a*1.5],[j*(11+a*2),-23-a,-7-a],4.6);
}
spike(head,hair,[j*5,7,3],[j*7,-3,5],3.1);
if(i!==2)spike(head,trim,[j*5,6,3],[j*15,i===0?17:12,0],2.2);
else{spike(head,hair,[j*4,-4,6],[j*11,-10,5],1.6);spike(head,hair,[j*5,-6,3],[j*3,-14,6],3.5)}
}
spike(head,skin,[0,-2,7],[0,-2.8,9],1.35);
if(i===1){solid(head,rock,night,0,-5,5,8.4,6.6,5);for(let j of [-1,1])box(head,light,j*2.5,-5,9,5.4,.6,.7,false).rotation.z=j*.5}
else{solid(head,ball,night,0,-4.8,7,3.6,1.43,.72);solid(head,ball,0xfff7de,0,-4.5,7.26,3.22,.91,.64)}
tube(head,trim,9.7,9.4,2.1,0,5.1,0,16);jewel(head,light,0,5.6,9.4,2);
if(i===2){tube(head,night,12,10,6,0,9,0);tube(head,coat,16,15,1.6,0,6,0);tube(head,gold,16,16,.5,0,6.8,0);jewel(head,light,0,10,12,3)}
}
for(let j of [-1,1]){
let upper=tube(body,i===1?0x171949:coat,4.4,4,1),fore=tube(body,i===1?0x6ab3ce:trim,3.7,4,1),elbow=solid(body,ball,i===1?0x161749:night,0,0,0,4.8,4.8,4.8),palm=part(body,0,0,0),fingers=[];
if(i===1){
 // Wrist origin. Local Y points along the metacarpals and Z faces out of the palm.
 const flesh=inkSurface(new T.MeshStandardMaterial({color:0xdb9d73,roughness:.74}),true);
 function contour(parent,rows,flat=1){
 let g=new T.LatheGeometry(rows.map(([y,r])=>new T.Vector2(r,y)),12);g.scale(1,1,flat);return mesh(parent,g,flesh)}
 contour(palm,[[-.73,.4],[0,1.51],[1,1.67],[2.39,2.14],[3.66,2.07],[4.21,1.74],[4.32,.3]],.53);
 let pad=mesh(palm,ball,flesh,-j*.88,1.82,.53);pad.scale.set(.97,1.49,.59);pad.rotation.z=j*.31;
 for(let h=0;h<5;h++){
 let thumb=h===0,scale=[1,.96,1.04,.96,.78][h];
 let digit=part(palm,j*[-1.26,-1.45,-.47,.52,1.43][h],[1.18,3.81,3.99,3.9,3.53][h],thumb?.49:.05);
 fingers.push(digit);let bone=digit;
 for(let b=0;b<3;b++){
 let length=(thumb?[1.39,1.17,1.01]:[1.76,1.21,1.03])[b]*scale;
 let rad=(thumb?.59:.485)*[1,.91,.83][b]*(h===4?.87:1);
 contour(bone,[[-rad*.82,.08],[-rad*.54,rad*.83],[0,rad],[.68*length,rad*.91],[length,rad*.94],[length+.26*rad,rad*.74],[length+.58*rad,.07]],.91);
 if(b<2)bone=part(bone,0,length,0);
 }}
 upper.visible=fore.visible=false;
 elbow.geometry=new T.BufferGeometry();elbow.name='flowSleeve';palm.name="wrist"+j;elbow.frustumCulled=false;
}else{
solid(palm,ball,i===1?0x94d8ea:night,0,0,0,4.4,4,2.2);if(i!==1)solid(palm,rock,light,0,0,2,2.7,2.7,1.3,false);
for(let n=-2;n<=2;n++){let digit=part(palm,n*1.68,n===-2*j?0:2,0);digit.rotation.z=-n*.25;solid(digit,ball,i===1?0xa2edff:trim,0,1.6,0,1.1,2.8,1.2);solid(digit,ball,i===1?0xbdfaff:night,0,3.9,.5,1,1.6,1.05);if(i===1){digit.scale.set(.81,[.73,.91,1,.96,.78][n+2],.79);if(n===-2*j)digit.position.y=-.96}fingers.push(digit)}
}
if(index===0&&j===k)firstHand=palm;if(index===2)ageHands[j>0?1:0]=palm;if(index===1&&j===k)castHand=palm;if(index===1&&j===1)palm.name="castingPalm";let magic=part(palm,0,0,5);
if(i===1){for(let h=0;h<9;h++){let a=h*2.4;let needle=spike(magic,0xb9eeff,[0,0,-2],[3.8*cos(a),4.2*sin(a),1.7+sin(7*a)*2],.91);needle.material=iceSkin}}
else solid(magic,ball,0xffffff,0,0,0,2.3,2.3,2.3,false);
for(let r of (i===1?[]:[3,4,5.2]))solid(magic,new T.TorusGeometry(r,.26,6,32),light,0,0,0,1,1,1,false).rotation.x=r;
let beam=tube(scene,light,.9,1.35,1,0,0,0,8,false);if(i===1){beam.material=iceSkin;for(let f=0;f<14;f++){let b=mesh(beam,new T.ConeGeometry(.52,.32,5),iceSkin,cos(f*4)*1.26,f*.059-.39,sin(f*4)*1.26);b.rotation.y=f;}}let shots=Array.from({length:5},(_,n)=>{let o=group(scene);solid(o,rock,i===2?0xff4720:light,0,0,0,1.75,9,1.75,false);solid(o,rock,0xffffff,0,3,0,1.15,7,1.15,false);return o});
beam.visible=false;for(const projectile of shots)projectile.visible=false;
arms.push({j,upper,fore,elbow,palm,fingers,magic,beam,shots})}

if(index===1)iceCloneRig=clone=>{
 let nested=obj=>{let seq=[];while(obj!==root){seq.unshift(obj.parent.children.indexOf(obj));obj=obj.parent}return seq.reduce((p,h)=>p.children[h],clone)};
 let list=arms.map(a=>({j:a.j,upper:nested(a.upper),fore:nested(a.fore),elbow:nested(a.elbow),palm:nested(a.palm),magic:nested(a.magic),fingers:a.fingers.map(nested)})),wear=wardrobe.map(w=>({j:w.j,leg:nested(w.leg),oxford:nested(w.oxford),sleeve:nested(w.sleeve)}));
 return (t,skill=1)=>iceAct(clone.children[0],clone.children[0].children[0],list,wear,skill,1,t)};
return s=>{
if(index>=3&&index<=5||index===6&&benStart>=0&&time-benStart<16.38){root.visible=false;for(let a of arms){a.beam.visible=false;for(let o of a.shots)o.visible=false}return}let u=s-at;root.visible=u> -268&&u<130||index<3&&begins[index+1]>=0&&time-begins[index+1]<[2.5,2.4,3.42][index];
let ease=x=>clamp(x)**2*(3-2*clamp(x)),charge=ease((u+210)/146),push=ease((u+55)/56),drop=ease((u-35)/90);
body.rotation.y=k*(.28*charge-.46*push);body.rotation.x=.18*push-.09*charge;
head.rotation.x=.22+.14*push;head.rotation.y=-body.rotation.y*.6;if(i===1){head.rotation.x=.28+.075*push;head.rotation.y=-body.rotation.y+k*.05;}





if(i!==1)for(let {j,upper,fore,elbow,palm,fingers,magic,beam,shots} of arms){
let active=j===k||style===2,raise=charge*(active?1:i===1?0:.48),thrust=push*(active?1:.18);
let shoulder=V(j*16,19,0),joint=V(j*(21+6*raise-11*thrust),7+11*raise-5*thrust,5+8*thrust),hand=V(j*(22+6*raise-(i===0?7:15)*thrust),-4+(style===1?45:36)*raise-(i===0?16:20)*thrust-12*drop,10+(style===0?22:15)*thrust);
palm.position.copy(hand);palm.rotation.y=-j*.38;palm.rotation.x=-.44*raise+.74*thrust;
rigidArm(upper,fore,elbow,palm,shoulder,V(j*33,4,-5),16.8,15.4);
for(let finger of fingers)finger.rotation.x=1.2*charge*(1-push);
magic.scale.setScalar(active?charge*(1-drop)*(1+.13*sin(12*time)+.32*push):.001);magic.rotation.set(time*3,time*4,time*2);
beam.visible=!(i===2&&flying34)&&i!==1&&style!==1&&active&&u>0&&u<85;if(beam.visible){let z=at+128+u*.86;span(beam,magic.getWorldPosition(V()),V(X(z)+j*24,Math.max(-4,29-u*.75),-z))}shots.forEach((o,n)=>{let q=(u-n*8+4)/62;o.visible=!(i===2&&flying34)&&i!==1&&style!==0&&active&&q>0&&q<1;if(!o.visible)return;
let start=magic.getWorldPosition(V()),z=at+118+n*23,end=V(X(z)+j*(23+n*2),-5,-z),arc=[8,13,63][i];
o.position.lerpVectors(start,end,q);o.position.y+=arc*sin(PI*q);
let dir=end.sub(start);dir.y+=arc*PI*cos(PI*q);o.quaternion.setFromUnitVectors(up,dir.normalize());o.scale.setScalar(.8+sin(q*PI)*.65)})
}
if(i===1&&root.visible){
 let age=spellAge(index+1),mark=(finish===1800?[202,510,876]:[162,439,804])[index];
 if(age<0)age=Math.max(-1.13,(s-mark)/(finish===1800?30:60));
 if(index===2)root.position.y=13+6*bellRide(age-2.28,.43);iceAct(body,head,arms,wardrobe,style,k,age)
}
}
});
const bird=group(scene),wings=[];
const frost=0x90eaff;
solid(bird,ball,frost,0,0,0,2.55,2.45,7.5);
solid(bird,ball,0xd6ffff,0,.96,6.2,1.61,1.59,2.81);
spike(bird,0xeaffff,[0,1.2,8],[0,-.07,11.9],1.14);
gleam(bird,0,1,4,0x16cfff,19,15);
for(let j of [-1,1]){

let w=part(bird,j*1.2,0,1);wings.push([j,w]);
for(let n=0;n<17;n++){
let v=n/16;
spike(w,n%2?0xdfffff:frost,[j*(1+v*11),v*3,2-4*v],[j*(6+v*21),v*v*10-2,-10+v*6],2.14-v*.89);
spike(w,0xffffff,[j*(1+v*10),v*3+.4,2.35-4*v],[j*(5+v*21),v*v*10-1,-8+v*5],.8)}
for(let n=0;n<6;n++)spike(bird,frost,[0,.2,-2],[j*(1+n),n*.4,-22+n*2],1.27)}
const snowBlast=group(scene),pikes=[],tethers=[],impactClouds=[],wake=[];
const flareMat=new T.MeshBasicMaterial({color:0xc4fcff,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.61});
const shardField=new T.InstancedMesh(new T.OctahedronGeometry(),iceSkin,230),chip=new T.Object3D();shardField.frustumCulled=false;scene.add(shardField);
const iceRing=mesh(scene,new T.RingGeometry(.95,1,96),new T.MeshBasicMaterial({side:T.DoubleSide,color:0xceffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
for(let m=0;m<7;m++){
let o=group(scene);
let blade=mesh(o,new T.OctahedronGeometry(),iceSkin);blade.scale.set(1.72,14,1.6);
for(let k of [-1,1]){
let edge=spike(o,0xcdffff,[0,0,0],[k*.22,14,0],.86);edge.material=flareMat;
spike(o,0x9deaff,[0,-3,0],[k*2.46,-9,0],.99);
}
let core=mesh(o,new T.OctahedronGeometry(),flareMat);core.scale.set(.6,18,1.76);gleam(o,0,0,0,0x47ecff,7,8);pikes.push(o)}
for(let k of [-1,1]){
let v=new T.BufferGeometry();v.setAttribute('position',new T.BufferAttribute(new Float32Array(49*8*3),3));let ix=[];
for(let m=0;m<48;m++)for(let l=0;l<8;l++){let a=m*8+l,b=m*8+(l+1)%8;ix.push(a,b,a+8,a+8,b,b+8)}
v.setIndex(ix);let bolt=mesh(scene,v,iceSkin);bolt.frustumCulled=false;tethers.push(bolt)
}
for(let j=0;j<38;j++){
let o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,color:j%2?0xccfaff:0xf2ffff,depthWrite:false,transparent:true}));impactClouds.push(o);snowBlast.add(o)}
for(let j of [-1,1]){
let w=wings[j>0?1:0][1];
for(let i=0;i<28;i++){
let v=i/27;
let plume=spike(w,0xafffff,[j*(1+13*v),3*v,2-3*v],[j*(5+24*v),v*v*9-1,-14+v*9],1.55-.8*v);plume.material=iceSkin;
let strand=spike(w,0xd5ffff,[j*(2+13*v),v*3-.65,2-v*4],[j*(8+21*v),v*v*9-1,-21+v*12],.59);
strand.material=flareMat;
}
let brow=spike(bird,0xe6ffff,[j*.65,1.76,8.37],[j*2.1,2.45,4.49],.67);
solid(bird,ball,0x003960,j*.92,1.42,8.15,.51,.16,.53,false).rotation.z=.39*j;
solid(bird,ball,0xffffff,j*1.02,1.48,8.47,.145,.108,.18,false);
for(let i=0;i<6;i++)spike(bird,0xb6faff,[j*1.28,1.43-i*.27,6.89],[j*(2.7+i*.23),2.85-i*.65,-1-i*.41],.9);
gleam(w,j*10,1.25,1,0x23baff,14,6);
}
bird.children[0].material=iceSkin;bird.children[1].material=iceSkin;bird.children[2].material=new T.MeshBasicMaterial({color:0xb2f7ff});
for(let j=0;j<24;j++){let s=new T.Sprite(new T.SpriteMaterial({map:cloudMap,depthWrite:false,transparent:true,color:0xc8f7ff,blending:T.AdditiveBlending}));bird.add(s);wake.push(s)}
const easeIce=v=>clamp(v)**2*(3-2*clamp(v));
let shake=0,whiteout=0;
function spellAge(id){
if(id===2&&begins[2]>=0&&flying34&&me.s<800)return (me.s-439)/60;
if(id===1&&begins[1]>=0&&flying34&&me.s<425)return (me.s-162)/60;
let t=time-begins[id];if(begins[id]<0)return -20;
if(activeVoice===id&&!audioEl.paused&&!audioEl.ended&&audioEl.currentTime>0&&Math.abs(t-audioEl.currentTime)<.85&&mode==='race'){begins[id]=time-audioEl.currentTime;t=audioEl.currentTime}
return t}
const ace=part(scene,X(710)+25,-7,-710),torso=part(ace,0,19,0),face=part(torso,0,29,0);
const bronze=0xe49863,jet=0x171320;
 mats[bronze+'_true']=inkSurface(new T.MeshStandardMaterial({color:bronze}),true);
ace.rotation.y=-.64;
function sculpt(parent,x,y,z,a,b,c,col,tilt=0){let o=solid(parent,ball,col,x,y,z,a,b,c);o.rotation.z=tilt;return o}
for(let j of [-1,1]){
mesh(ace,new34('AceLeg'),new T.MeshStandardMaterial({color:0x232433}),j*5,5).rotation.z=j*.12;


}
mesh(torso,new34('AceChest'),mats[bronze+'_true']);tube(torso,bronze,3.8,4.6,9,0,21);
tube(torso,0x60351b,8.8,9.1,2.4,0,.1);box(torso,0xffb240,0,.2,8.95,4.3,2.46,.6);
for(let j=0;j<26;j++){let a=j*PI/13;sculpt(torso,7.4*sin(a),20.4-4.5*cos(a),8.74*cos(a),1.07,1.07,1.07,0xbd201b)}
mesh(face,new34('AceFace'),mats[bronze+'_true']);
sculpt(face,0,2,-2.4,7.99,8.6,6.4,jet);sculpt(face,0,6.28,2.39,6.3,3.5,4.25,jet);for(let j of [-1,1])for(let m=0;m<6;m++)spike(face,jet,[j*(1+m*.64),7,5.61],[j*(.3+m*1.13),1.38+.91*sin(m*4),6.4-m*.2],1.6);
for(let j of [-1,1]){
let eye=part(face,j*2.85,.15,5.94);eye.name='Ace Orbit98';eye.rotation.y=j*.39;eye.rotation.z=j*.31;
sculpt(eye,0,0,0,1.97,.69,.38,0xfff8ed);mesh(eye,portrait91.geometry('Iris'),portrait91.eye(),-.45*j,0,.39).scale.set(.43,.595,.18);
let arch=new T.CatmullRomCurve3([V(-2.4*j,.48,.16),V(-.5*j,.86,.37),V(1.15*j,.96,.22),V(2.54*j,.79,-.17)]);mesh(eye,new T.TubeGeometry(arch,14,.188,7),mats[jet+'_true']);sculpt(eye,-.58*j,.183,.57,.117,.128,.068,0xfffdef);
 eye.userData.lid98=portrait98.margin(eye,1.97,.045)
 eye.children.at(-1).scale.y=3.17
for(let l=0;l<5;l++)sculpt(eye,(l-2)*.57,-1.44+.23*sin(l*4),.09,.16,.16,.14,0x70321b);
for(let m=0;m<16;m++){
let a=m*2.398;
optics97.locks(spike(face,jet,[j*(4+2*cos(a)),4+sin(a),-1+3*sin(a)],[j*(7+2.5*cos(a)), -7+4*sin(a),-1+5*sin(a)],2.33),.21,m*2.37+j);
}
for(let m=0;m<6;m++)optics97.locks(spike(face,jet,[j*(1+m*.72),7,2],[j*(.2+m*1.1),m>3?-2:1.42+1.33*sin(m*4.4+j),6.3-m*.18],2.3),.21,m*2.37+j)
}
spike(face,bronze,[0,0,6],[0,-2,7.49],.86);
let jaw=sculpt(face,0,-3.8,6.19,2.55,.79,.49,0x431e21);sculpt(face,0,-3.64,6.54,2.01,.17,.147,0xfff7db);
 const aceMouth98=portrait98.oral(face,[jaw,face.children.at(-1)],'Flame',-3.7,6.51,2.56)
for(let k of [-1,1]){
 sculpt(face,6.04*k,-.57,.5,1.25,1.83,.98,bronze,.13*k);
 sculpt(face,5.91*k,-.61,1.31,.76,1.12,.39,0xa35237,.13*k);
 sculpt(face,k*.436,-1.84,6.78,.223,.126,.194,0x74322b);
 }
 sculpt(face,0,-4.63,5.56,1.34,.128,.194,0xa64d32);
let fist=part(torso,0,0,0),bicep=tube(torso,bronze,3.89,3.36,1),arm=tube(torso,bronze,3.7,2.66,1),elbow=sculpt(torso,0,0,0,3.45,3.45,3.45,bronze);
sculpt(fist,0,0,0,4.7,4.2,4.1,bronze);
for(let n=0;n<4;n++)sculpt(fist,-3+n*2,1.1,2.94,1.34,2.5,1.39,bronze);
{
 const origin=V(11,17,0),{mid,end}=solveBones(origin,V(28,2,-14),V(29,-1,3),14.9,14.05);
 rigidLink(tube(torso,bronze,3.6,3,1),origin,mid,14.9);
 rigidLink(tube(torso,bronze,3.1,2.5,1),mid,end,14.05);
 sculpt(torso,mid.x,mid.y,mid.z,3.06,3.06,3.06,bronze)
}
const fireTime={value:0};
const fireMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{grain:{value:grain},t:fireTime},vertexShader:`varying vec3 pt;varying vec3 nm;void main(){pt=position;nm=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:noiseCode+`
uniform float t;varying vec3 pt;varying vec3 nm;
void main(){
vec2 q=pt.xy*2.8+pt.z*.88-vec2(t*1.9,t*3.83);

 vec2 roll90=vec2(mist(q*.79),mist(q.yx*.74+9.))-.5;
 vec2 tongue90=q+roll90*vec2(3.8,1.6);
 float noise=.8*mist(tongue90)+.2*nz(tongue90*vec2(9.,3.)-t*3.);

float burn=abs(normalize(nm).z)*.66+noise*1.46-.54;
vec3 c=mix(vec3(.87,.054,.002),vec3(1.,.48,.006),smoothstep(.2,.61,burn));
c=mix(c,vec3(1.,.99,.72),smoothstep(.6,1.05,burn));

 c=mix(vec3(.18,.022,.009),c,smoothstep(.23,.5,burn));
 c+=vec3(.08,.23,.22)*smoothstep(.65,.94,burn);
 gl_FragColor=vec4(c,smoothstep(.22,.62,burn));}`});
const sunball=group(scene),aura=group(ace),clash=group(scene),plumes=[],embers=[];
mesh(sunball,bulb,fireMat).scale.setScalar(1.1);
gleam(sunball,0,0,0,0xff6905,4.8,4.8);for(let n=0;n<30;n++){let v=n*2.4,o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,color:0xff7b0b,transparent:true,opacity:.51,depthWrite:false,blending:T.AdditiveBlending}));o.position.set(.85*sin(v),.85*cos(v),-n*.04);o.scale.set(1.49,1.45,1);sunball.add(o)}
for(let n=0;n<25;n++){
let r=mesh(sunball,bulb,fireMat),a=n*2.4;
r.position.set(.79*sin(a),.79*cos(a),-.55);r.scale.set(.26,.32,.8+.57*sin(n*1.8));r.rotation.x=.18*sin(n);r.rotation.y=.19*cos(n);
let f=mesh(aura,ball,fireMat);f.position.set(16*sin(a),19,11*cos(a));f.scale.set(5,11+n%9,5);plumes.push(f)
}
for(let n=0;n<45;n++){
let o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,transparent:true,color:n%3===0?0xff8b29:n%3===1?0x79edff:0xfff8ef,depthWrite:false}));clash.add(o);embers.push(o)}
const heat=mesh(clash,new T.RingGeometry(.951,1,90),new T.MeshBasicMaterial({color:0xffc46b,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));
gleam(clash,0,0,0,0xffb82e,63,71);
const duelText=document.createElement('div');duelText.style.cssText='position:absolute;right:4%;top:19%;text-align:right;font-style:italic;font-size:min(1.6vw,2.4vh);text-shadow:0 2px 6px #371205';duelText.innerHTML='불주먹 · 에이스<br><strong style="font-size:1.65em;color:#ffae50">경화염</strong>';$('hud').append(duelText);
function fly(s){
let t=spellAge(2),u=clamp((t-1.03)/2.53),rush=easeIce((t-3.55)/1.07),meet=easeIce((t-2.83)/.74);
ace.visible=s>382&&(s<711||t>0&&t<4.4);
let aceZ=710+Math.max(0,s-630)*hill((t-1.05)/.75);
ace.position.set(X(aceZ)+33,-7,-aceZ);sunball.visible=t>1.76&&t<4.72;bird.visible=t>=1.03&&t<4.88;clash.visible=t>3.49&&t<5.42;
duelText.hidden=t<1.72||t>4.32;
if(!duelText.hidden){caption.hidden=false;caption.style.left='4%';caption.style.right='auto';caption.innerHTML='해군 대장 · 아오키지<br><strong style="font-size:1.65em;color:#86faff">페잔트 백</strong>'}
if(!ace.visible&&!bird.visible&&!clash.visible)return;
fireTime.value=time;
let v=easeIce((t-1.82)/1.04),punch=easeIce((t-2.51)/.49);
anatomy95.drive(torso,'Flame',v*(1-.41*punch),Math.exp(-(((t-3.13)/.16)**2)),t)
torso.rotation.y=.19-.53*punch;torso.rotation.x=.12*punch;face.rotation.y=.29*punch;face.rotation.x=.102+.083*punch+.029*sin(4*time);
const fire130=mode==='viewer'?[v*(1-easeIce((t-3)/.43)),.11,0]:activeVoice===2&&!audioEl.paused&&!audioEl.ended?acting99.pose(102,audioEl.currentTime,1):[0,0,0]
 jaw.scale.y=.22+fire130[0]*1.07;aceMouth98(jaw.scale.y*.67,fire130[1]*.42,fire130[2],punch*.35);
 for(const orb of face.children)if(orb.name==='Ace Orbit98'){
  orb.scale.y=1-.21*v-.63*blink92(time,.1)
  orb.userData.lid98(1-orb.scale.y)
  orb.children.at(-1).scale.y*=1.57
 }
elbow.position.set(-21+11*punch,6+6*v,3+10*punch);
fist.position.set(-17+15*punch,1+20*v-7*punch,9+18*punch);
rigidArm(bicep,arm,elbow,fist,V(-11,17,0),V(-28,1,-6),14.9,14.05);
for(let n=0;n<plumes.length;n++){let f=plumes[n];f.position.y=15+5*sin(n+time*5);f.scale.y=(8+4*sin(time*5+n))*(1+v*.42);f.rotation.z=.24*sin(time*3+n)}
let d=83-32*meet-39*rush,center=road(s+d,me.x*.9,16-4*rush),dir=V(cos(yaw(s)),0,-sin(yaw(s)));
let target=center.clone().addScaledVector(dir,9+26*(1-meet)+30*rush),from=fist.getWorldPosition(V());
sunball.position.lerpVectors(from,target,easeIce((t-2.57)/.98));
sunball.position.y-=6*(1-meet);sunball.position.x-=6*(1-meet);sunball.scale.setScalar(.01+v*(5.6+12.2*meet-7*rush));
sunball.rotation.order='YXZ';sunball.rotation.y=yaw(s)-1.44+1.12*rush;sunball.rotation.z=t*1.7;
let off=(15+14*(1-meet))*(1-.92*rush),origin=castHand.getWorldPosition(V());
bird.position.lerpVectors(origin,center.clone().addScaledVector(dir,-off),easeIce(u*1.7));
bird.position.y+=7*sin(u*PI);
bird.rotation.y=yaw(s)+(.48+.81*meet)*(1-rush);bird.rotation.z=.12*sin(t*5);bird.rotation.x=.09+.11*rush;
bird.scale.setScalar(.12+easeIce(u*1.7)*1.58+1.45*rush);
if(t>3.56){
let dive=easeIce((t-3.56)/.48),flyBy=(t-3.56)/.78;
bird.position.lerp(road(s+60-67*flyBy**2,me.x,5.9+5*(1-dive)),dive);
bird.rotation.order='YXZ';bird.rotation.y+=(yaw(s)-bird.rotation.y)*dive;bird.rotation.x=.068*(1-dive);bird.rotation.z=.26*dive;
bird.scale.setScalar(1.7+.54*easeIce((t-3.56)/.76))}
for(let [j,w] of wings)w.rotation.z=j*(.26+.51*cos(t*5.2));
for(let j=0;j<wake.length;j++){let q=(t*1.24+j*.618)%1,o=wake[j],k=j%2?1:-1;o.position.set(k*(1+j%11*1.45+q*4),sin(j)*3+q*5,-3-q*23);o.scale.setScalar(7+q*14);o.material.opacity=.29*sin(PI*q)}
if(!clash.visible)return;
let q=clamp((t-3.49)/1.93);clash.position.copy(road(s+49-42*q,me.x,12));clash.rotation.y=yaw(s);clash.scale.setScalar(.01+easeIce(q*5)*(1-easeIce((q-.65)/.35)));
heat.scale.setScalar(2+q*98);heat.material.opacity=(1-q)*(1-.92*rush);
for(let n=0;n<embers.length;n++){
let o=embers[n],k=n%3===0?1:n%3===1?-1:0;
o.position.set(k*(4+q*(n%13+15))+sin(n*7)*6,Math.sin(n)*7+q*(n%12)*4-7,cos(n)*7);
o.material.opacity=.84*(1-q*q)*(1-.84*rush);o.scale.set(12+q*19,13+q*34,1);o.material.rotation=k*q+sin(n)}
}
let battleBus=null,prevBattle=0;
function clashSound(k,kind){
if(!ac||muted||mode!=='race'||benStart>=0&&time-benStart<12.2)return;
if(!battleBus){battleBus=ac.createGain();battleBus.gain.value=.4;battleBus.connect(ears63.input)}
let pan=ac.createStereoPanner(),now=ac.currentTime;pan.pan.value=k*.77;pan.connect(battleBus);
function layer(f,to,len,vol,delay=0,noise=false){
let t=now+delay,env=ac.createGain(),src=noise?ac.createBufferSource():ac.createOscillator();
if(noise){src.buffer=surf;let fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(f,t);fl.frequency.exponentialRampToValueAtTime(to,t+len);src.connect(fl).connect(env)}
else{src.frequency.setValueAtTime(f,t);src.frequency.exponentialRampToValueAtTime(to,t+len);src.connect(env)}
env.gain.setValueAtTime(.0001,t);env.gain.linearRampToValueAtTime(vol,t+.006);env.gain.exponentialRampToValueAtTime(.0001,t+len);env.connect(pan);src.start(t);src.stop(t+len)}
if(kind===99){layer(172,31,1.34,.39);layer(6900,510,.31,.47,.024,true);layer(1600,90,1.26,.46,.097,true);layer(69,26,.76,.24,.17)}
if(kind===4){layer(460,1740,.61,.081);layer(3500,730,.39,.28,.02,true);layer(970,120,.65,.17,.68)}
if(kind===5){layer(8400,420,.43,.87,0,true);layer(185,39,.66,.49);layer(4200,240,.61,.53,.09,true)}
if(kind===6){layer(128,29,1.53,.57);layer(2500,81,1.82,.85,0,true);layer(6400,170,1.2,.5,.16,true);layer(85,29,.8,.33,.49)}
if(kind===3){layer(8300,530,1.48,.42,0,true);layer(310,69,1.24,.37,.07,true);for(let d of [.08,.17,.39,.54])layer(6800,460,.14,.32,d,true)}
if(kind===0){layer(3500,99,1.32,.95,0,true);layer(136,32,.88,.53);layer(430,69,1.72,.68,.14,true)}
if(kind===1){for(let d of [0,.22,.63]){layer(6000,360,.19,.39,d,true);for(let f of [1140,1863,3129,4744])layer(f*(1+d*.65),f*(.99+d*.65),.23+f*.00007,.041,d)}}
if(kind===2){layer(2500,199,.91,.74,0,true);layer(94,27,.52,.36);layer(5500,760,1.3,.32,.11,true)}
}
const fleet=[];
// Woven panels, painted gunports and limestone courses are baked once into shared atlases.
function harborMaterial(w,h,paint,extra={}){
 const tile=document.createElement('canvas');tile.width=w;tile.height=h;let c=tile.getContext('2d');
 let seed=9471,random=()=>((seed=seed*16807%2147483647)/2147483647);
 paint(c,random);
 let pixels=c.getImageData(0,0,w,h),p=pixels.data;
 for(let i=0;i<p.length;i+=4){let dust=(random()-.5)*21;for(let j=0;j<3;j++)p[i+j]+=dust}
 c.putImageData(pixels,0,0);
 let tex=new T.CanvasTexture(tile);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;
 return new T.MeshStandardMaterial({map:tex,bumpMap:anatomy95.tex,bumpScale:.083,roughnessMap:anatomy95.tex,side:T.DoubleSide,roughness:.97,...extra})}
const battlements=harborMaterial(1024,512,(c,r)=>{
 c.fillStyle='#5f6170';c.fillRect(0,0,1024,512);
 for(let j=0;j<32;j++)for(let i=-1;i<32;i++){let x=32*i+(j%2)*16,y=j*16;
 c.fillStyle='hsl(208,12%,'+(57+r()*21)+'%)';c.fillRect(x,y,31,15);
 c.fillStyle='#eef8ff55';c.fillRect(x,y,31,1)}
 for(let i=0;i<400;i++){c.fillStyle='rgba(46,38,34,'+r()*.11+')';c.fillRect(r()*1024,0,r()*7,r()*512)}
 for(let j=0;j<4;j++){
 let y=j*122+18;
 c.fillStyle='#28374b';c.fillRect(0,y,1024,9);c.fillStyle='#50617a';c.fillRect(0,y+9,1024,5);
 c.fillStyle='#c6ab7d';c.fillRect(0,y-3,1024,3);
 for(let i=0;i<16;i++){
 let x=i*64+18;
 c.fillStyle='#4c4e58';c.fillRect(x-3,y+31,31,53);
 c.fillStyle='#162132';c.fillRect(x,y+34,25,47);
 c.fillStyle=r()>.66?'#ffd578':'#495769';c.fillRect(x+2,y+46,22,32);
 c.fillStyle='#222631';c.fillRect(x+10,y+35,4,44);c.fillRect(x,y+59,24,4);
 c.fillStyle='#d4cbab';c.fillRect(x-5,y+83,36,5)}}
 let fade=c.createLinearGradient(0,0,0,512);
 fade.addColorStop(0,'#080d2c99');fade.addColorStop(.24,'#08153b00');fade.addColorStop(1,'#091b33bb');c.fillStyle=fade;c.fillRect(0,0,1024,512)});
const tiles=harborMaterial(512,256,(c,r)=>{
 c.fillStyle='#0d2237';c.fillRect(0,0,512,256);
 for(let j=0;j<20;j++)for(let i=0;i<32;i++){
 c.fillStyle='hsl(195,38%,'+(23+14*r())+'%)';c.fillRect(i*16,j*13,15,12);
 c.fillStyle='#d2f1ec77';c.fillRect(i*16,j*13,2,12)}
 for(let j of [0,124,243]){c.fillStyle='#caa15e';c.fillRect(0,j,512,5);c.fillStyle='#141828';c.fillRect(0,j+5,512,7)}});
const fortBody=new T.CylinderGeometry(7.1,9.8,1,24,1,true);
const roofs=new T.LatheGeometry([[9.6,0],[9.9,.43],[8.3,1.11],[6.2,2.76],[4.35,5.3],[2.16,8.7],[.57,9.42],[.28,10.47]].map(p=>new T.Vector2(...p)),32);
function harborTower(parent,h){
 let base=mesh(parent,fortBody,battlements,0,h*.5,0);base.scale.y=h;
 mesh(parent,roofs,tiles,0,h,0);
 tube(parent,0x263144,9.7,8.1,.94,0,h-.44,0,24);
 tube(parent,0xcfa458,.16,.3,4,0,h+11,0,8);
 box(parent,0x902736,1.85,h+12,0,3.7,1.52,.074);
}
const timber=[-1,1].map(k=>harborMaterial(1024,128,(c,r)=>{
 c.fillStyle=k<0?'#24466b':'#592c28';c.fillRect(0,0,1024,128);
 for(let j=0;j<16;j++){c.fillStyle='#0d162499';c.fillRect(0,8*j,1024,1);c.fillStyle='#eee0ae25';c.fillRect(0,8*j+1,1024,1)}
 for(let i=0;i<16;i++){let x=i*64;
 c.fillStyle='#d0b376';c.fillRect(x,0,4,128);c.fillRect(x+9,39,43,43);
 c.fillStyle='#131523';c.fillRect(x+12,42,37,37);c.beginPath();c.arc(x+31,61,13,0,PI*2);c.strokeStyle='#687480';c.lineWidth=4;c.stroke()}
 for(let y of [7,101,117]){c.fillStyle='#e6c68c';c.fillRect(0,y,1024,4)}}));
const canvasSails=[-1,1].map(k=>harborMaterial(768,384,(c,r)=>{
 const fill=c.createLinearGradient(0,0,0,384);fill.addColorStop(0,k<0?'#908e86':'#111728');fill.addColorStop(.27,k<0?'#fff7db':'#2e2935');fill.addColorStop(1,k<0?'#b6c5ce':'#131721');c.fillStyle=fill;c.fillRect(0,0,768,384);
 for(let i=0;i<16;i++){
 let g=c.createLinearGradient(i*48,0,i*48+48,0);g.addColorStop(0,'#11122838');g.addColorStop(.33,'#d2e0ff08');g.addColorStop(1,'#080e1e23');c.fillStyle=g;c.fillRect(i*48,0,48,384)}
 c.strokeStyle=k<0?'#1e4772':'#f1e8d1';c.lineWidth=6;c.strokeRect(8,8,752,368);
 c.fillStyle=c.strokeStyle;
 if(k<0){
 c.beginPath();c.moveTo(184,85);c.quadraticCurveTo(284,54,384,126);c.quadraticCurveTo(484,54,584,85);c.lineTo(564,128);c.quadraticCurveTo(459,98,403,168);c.lineTo(403,200);c.lineTo(365,200);c.lineTo(365,168);c.quadraticCurveTo(299,98,204,128);c.fill();
 c.font='900 80px Georgia';c.textAlign='center';c.fillText('MARINE',384,290)}
 else{
 c.lineWidth=20;c.beginPath();c.moveTo(234,76);c.lineTo(534,310);c.moveTo(534,76);c.lineTo(234,310);c.stroke();
 c.beginPath();c.arc(384,165,102,0,PI*2);c.fill();c.fillRect(334,228,100,62);
 c.fillStyle='#171724';for(let i of [-1,1]){c.beginPath();c.arc(384+i*44,176,28,0,PI*2);c.fill()}
 for(let j=-2;j<=2;j++)c.fillRect(382+20*j,259,5,31);c.fillRect(379,213,10,19)}
}));
const clothGrid=new T.PlaneGeometry(19,10,32,14),gridP=clothGrid.attributes.position;
for(let j=0;j<gridP.count;j++){
 let x=gridP.getX(j),y=gridP.getY(j),p=cos(y*PI/10);
 gridP.setXYZ(j,x,y+.61*(x*x/90-.89)*(1-y/5),p*(1.63+.085*sin(x*2.65))+.16)}
clothGrid.computeVertexNormals();
const rigging=new T.BufferGeometry(),ropes=[];
for(let k of [-1,1])for(let z of [-14,-10,9,14])ropes.push(0,42,0,k*6.9,9.6,z);
for(let y of [24,35])for(let k of [-1,1])for(let z of [-1,1])ropes.push(0,y+6,0,10.27*k,y,6.2*z);
rigging.setAttribute('position',new T.Float32BufferAttribute(ropes,3));
const ropeM=new T.LineBasicMaterial({color:0x252127,transparent:true,opacity:.67});

function vessel(z,k){
let boat=part(scene,X(z)+k*28,-5,-z);boat.rotation.y=-k*.12;
let paint=k===1?0x762918:0x184973;
solid(boat,rock,0x16212b,0,1,0,10,9,30);
mesh(boat,cube,timber[k<0?0:1],0,7,0).scale.set(14,4,40);boat.add(new T.LineSegments(rigging,ropeM));box(boat,0xceb88f,0,9,0,15,.6,41);
tube(boat,0x633622,.43,.7,37,0,25,0);
for(let h of [19,30]){
let sail=part(boat,0,h,0);sail.rotation.y=-k*.68;
box(sail,0x533921,0,5,0,21,.41,.42);mesh(sail,clothGrid,canvasSails[k<0?0:1]);
}
let fighters=[];
for(let l of [-1,1])for(let j of [-1,1]){
let person=part(boat,-k*5.4,9.3,l*10+j*2.53);person.rotation.y=j>0?PI:0;
tube(person,j===1?0xf5f7fb:0xc7261a,.95,.65,2.7,0,3);
for(let f of [-1,1])tube(person,0x162338,.38,.34,2,f*.42,1);
sculpt(person,0,5,0,.73,.81,.73,0xe3a671);tube(person,j===1?0xffffff:0x261419,.83,.78,.56,0,5.59);
let blade=part(person,.6,3.9,.75);box(blade,0xd5f6ff,0,1.85,0,.18,4,.18,false);box(blade,0xffdb56,0,.26,0,1.1,.21,.2);
if(z===3130)person.visible=false;fighters.push({blade,j})}
let barrel=tube(boat,0x19212c,1.07,1.37,9,-k*6,11,3);barrel.rotation.z=k*1.31;
let shell=group(scene);sculpt(shell,0,0,0,.89,.89,.89,0xff9323);gleam(shell,0,0,0,0xff8638,7,7);
let burst=group(scene);gleam(burst,0,0,0,0xff7913,27,27);mesh(burst,ball,fireMat).scale.setScalar(4.3);
let smoke=[];for(let j=0;j<9;j++){let o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,color:0x817875,transparent:true,depthWrite:false}));smoke.push(o);scene.add(o)}
if(z===3130){shell.visible=burst.visible=false;for(let o of smoke)o.visible=false}
fleet.push({z,k,boat,fighters,shell,burst,smoke,fireAt:-99,hit:false})}
vessel(3130,-1);for(let z of [158,463,841,1922,2235,2610,2980])for(let k of [-1,1])vessel(z,k);
function battleReset(){if(battleBus){battleBus.disconnect();battleBus=null}prevBattle=0;for(let o of fleet){o.fireAt=-99;o.hit=false}}
function naval(s){fireTime.value=time;
if(battleBus)battleBus.gain.setTargetAtTime(mode!=='race'||muted?0:!audioEl.ended&&!audioEl.paused?.12:(s>3160?.095:.48),ac.currentTime,.025);
for(let o of fleet){
let {boat,k,z,burst,shell,smoke,fighters}=o,d=z-s;
boat.visible=d>(z===3130?-105:-32)&&d<355;
 if(flying34&&z===2980&&k<0)boat.visible=false; if(z===3130){boat.position.x=flying34?-98:X(z)-28;boat.rotation.z=.009*sin(time*1.3);continue}
let trigger=z-(k===1?122:89);
if(s<prevBattle||s===0){o.fireAt=-99;o.hit=false}
if((benStart<0||time-benStart>12.2)&&prevBattle<trigger&&s>=trigger){o.fireAt=time;clashSound(k,0)}
if(prevBattle<z-49&&s>=z-49&&k===1)clashSound(z%2?1:-1,1);
if(boat.visible){boat.rotation.z=.036*sin(time*1.7+z);for(let f of fighters){f.blade.parent.visible=!flying34;f.blade.rotation.x=.78+f.j*.61*sin(time*10+z)}}
let t=time-o.fireAt,flyTime=finish===1800?1.25:.78;
if(!o.hit&&o.fireAt>0&&t>=flyTime){o.hit=true;clashSound(-k,2)}
let q=clamp(t/flyTime),v=t-flyTime,src=road(z,18*k,6),end=road(z,-23*k,6);
shell.visible=t>=0&&t<flyTime;
if(shell.visible){shell.position.lerpVectors(src,end,q);shell.position.y+=12*sin(PI*q)}
burst.visible=t>=0&&(t<.23||v>0&&v<.48);
if(burst.visible){burst.position.copy(v>0?end:src);burst.scale.setScalar(v>0?1.5-v*2.9:1-t*4);burst.rotation.y=t*5}
for(let j=0;j<9;j++){let b=smoke[j],a=j<3?t:v;b.visible=a>=0&&a<2.55;if(!b.visible)continue;b.position.copy(j<3?src:end);b.position.y+=a*(5+j*.6);b.position.z+=sin(j*5)*(2+a*3);b.position.x+=cos(j)*a*5;b.material.opacity=.78*(1-a/2.55);b.material.rotation=a+j;b.scale.setScalar(6+7*a)}
}
prevBattle=s;
}
function strike(s){
let p=spellAge(1),b=spellAge(2),a=spellAge(3);
front.value=a<0?-200:Math.min(700,(a-2.18)*137);
let pulse=Math.max(Math.exp(-((p-2.46)**2)/.055),Math.exp(-((a-3.06)**2)/.043),Math.exp(-((b-3.72)**2)/.064));
shake=pulse;whiteout=pulse*(flying34&&s<410?.22:.41);
for(let j=0;j<7;j++){
let o=pikes[j],k=j-3,t=p-.24-Math.abs(k)*.084,q=easeIce((t-1.05)/1.08);
o.visible=t>0&&t<2.75;if(!o.visible)continue;
let x=me.x+k*4.8,from=road(s+97,k*11.3,28+18*cos(k*.6)),to=road(s+19+k*k*.98,x,.14);
let src=firstHand.localToWorld(V(0,4,1));
o.position.lerpVectors(src,from,easeIce(t/.92)).lerp(to,q);
o.position.y+=14*sin(q*PI);
let dir=to.clone().sub(from);dir.y-=78-11*q;
o.quaternion.setFromUnitVectors(up,dir.normalize());
o.scale.setScalar((.1+1.22*easeIce((t-.61)/.69))*(1-easeIce((t-2.12)/.34)));
if(Math.abs(k)<=1){
let side=k||-1,h=p-2.44-(k===1?.3:k===-1?.14:0),end=road(s,me.x+side*(k===-1?3.9:1.29),k===-1?.3:2.24);
if(flying34){
 const station=308.4+(k===1?18:k===-1?8.4:0);
 end=road(station,flight34(station,4)+(k===1?2.3:k===-1?-2.46:1.72),k===1?11:k===-1?3.5:1.59);
 }
from=road(s+104,k*19+7,37+8*k);
let ray=end.clone().sub(from).normalize();
let f=clamp(1+h/1.18,0,1.26),anchored=firstHand.localToWorld(V(0,4.2,1.3));
 let guide=road(s+Math.max(23,(-anchored.z-s)*.54),me.x+7+k*14,32+k*5);
 let path=new T.QuadraticBezierCurve3(anchored,guide,end);
 o.position.copy(path.getPoint(f*f));ray=path.getTangent(f*f);
 o.position.x+=k*5.5*(1-hill(f*2));
o.quaternion.setFromUnitVectors(up,ray);o.scale.setScalar(1.09*hill((p-.98)/.74));o.visible=h<.22}}
for(let j=0;j<2;j++){
let bolt=tethers[j];bolt.visible=a>.68&&a<3.37;if(!bolt.visible)continue;
let k=j?1:-1,source=ageHands[j].getWorldPosition(V()),dst=road(1087,37*k,42),pos=bolt.geometry.attributes.position;
for(let n=0;n<49;n++){
let q=n/48*easeIce((a-.68)/1.52),point=source.clone().lerp(dst,q);
point.y+=sin(q*PI)*(5+sin(31*q+a*3)*1.6);point.x+=sin(q*PI)*cos(25*q)*2;
let r=(.5+q*1.62+.24*sin(n*3+a*7))*(1-easeIce((a-2.67)/.69));
for(let i=0;i<8;i++){let f=i*PI/4;pos.setXYZ(n*8+i,point.x+r*cos(f),point.y+r*sin(f),point.z-r*k*cos(f))}}
pos.needsUpdate=true}
let phase=Math.min(...[p-2.37,b-4.24,a-2.52].filter(t=>t>=0));
let active=phase<1.52;
shardField.visible=snowBlast.visible=iceRing.visible=active;
if(!active)return;
let q=phase/1.52,center=road(s+22-36*q,me.x,1.2);
iceRing.position.copy(center);iceRing.rotation.x=-PI/2;iceRing.scale.setScalar(3+q*63);iceRing.material.opacity=1-q;
for(let j=0;j<230;j++){
let f=j*2.39996,r=(2+j%31)*(.26+q*2.5),k=.07+(j%19)*.025;
chip.position.copy(center);chip.position.x+=cos(f)*r;chip.position.z+=sin(f)*r;chip.position.y+=sin(q*PI)*(3+j%38)-q*q*8;
chip.rotation.set(f+q*8,j+q*17,j*4+q*8);chip.scale.set(k,k*(2+j%7)*(1-q),k).multiplyScalar(1-q*q);
chip.updateMatrix();shardField.setMatrixAt(j,chip.matrix)}
shardField.instanceMatrix.needsUpdate=true;
for(let j=0;j<impactClouds.length;j++){
let o=impactClouds[j],k=j%2?1:-1;o.position.copy(center);
o.position.x+=k*(3+q*17+j%9);o.position.z+=cos(j*7)*13;o.position.y+=q*(j%20)+sin(j)*2;
o.scale.setScalar(6+q*21);o.material.opacity=.48*sin(PI*Math.sqrt(q));o.material.rotation=j+q*k}
}
function action(s){let row=cast.find(r=>r[2]<3000&&s-r[2]>-80&&s-r[2]<135);caption.hidden=!row;if(row){caption.innerHTML=row[0]+"<br><strong style='color:"+row[4]+";font-size:1.65em'>"+(row===cast[1]?'페잔트 백':row[1])+"</strong>";caption.style[row[3]>0?"left":"right"]="auto";caption.style[row[3]>0?"right":"left"]="4%";caption.style.top="19%"}for(let animate of giants)animate(s);fly(s);naval(s);strike(s);weather(s)}
const caption=document.createElement("div");caption.style.cssText="position:absolute;font-size:min(1.6vw,2.4vh);text-align:center;text-shadow:0 2px 4px #01122b,0 0 6px #01122b;font-weight:900;transform:skew(-8deg);pointer-events:none";$("hud").append(caption);
const climate=[[0x99b6cd,0x19536a,0xffe2bc],[0xfff3bf,0x336683,0xfff2bc],[0xe37451,0xf94c13,0xff7638]].map(r=>r.map(c=>new T.Color(c)));
const glaze=new T.MeshBasicMaterial({color:0x83dfff,transparent:true,opacity:.14,depthWrite:false});
const effects=[];
let shards=new T.ConeGeometry(1,1,5),hoop=new T.TorusGeometry(1,.014,6,48);
function ring(p,c,r,x,y,z){let a=solid(p,hoop,c,x,y,z,r,r,r,false);a.rotation.x=PI/2;return a}
function road(z,x=0,y=.18){return V(X(z)+x,Y(z)+y,-z)}
function ray(p,a,b,c,r){return span(tube(p,c,r,r,1,0,0,0,6,false),a,b)}
const coastAge={value:0};
const basaltMat=new T.ShaderMaterial({uniforms:{grain:{value:grain},haze:{value:scene.fog.color},elapsed:coastAge},vertexShader:`
varying vec3 wp;varying float alt;
void main(){wp=(modelMatrix*vec4(position,1.)).xyz;alt=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
fragmentShader:noiseCode+`
varying vec3 wp;varying float alt;
uniform vec3 haze;uniform float elapsed;
void main(){
 vec3 normal=normalize(cross(dFdx(wp),dFdy(wp)));
 vec2 st=vec2(wp.x*.71+wp.z*.83,wp.y);
 float grit=mist(st*vec2(1.72,.67));
 float rock=mist(st*vec2(.72,.12)+grit*.5);
 float hot=mist(st*vec2(.24,.049)+rock*.33);
 float fracture=abs(hot-.53+.074*(grit-.53));
 float channel=1.-smoothstep(.008,.032,fracture);
 float flow=mist(st*vec2(.45,.26)+vec2(0.,elapsed*1.34));
 float light=.29+.58*max(0.,dot(normal,normalize(vec3(.7,.68,-.45))))+.26*rock;
 vec3 basalt=mix(vec3(.022,.018,.031),vec3(.155,.102,.089),rock*rock)*light;
 float lava=channel*smoothstep(.26,.52,flow+.09*grit)*smoothstep(.05,.56,alt);
 vec3 c=basalt+vec3(.38,.013,.002)*exp(-fracture*22.)*alt+vec3(1.63,.082,.006)*lava+vec3(1.,.69,.058)*pow(lava,5.)*flow;
 float fog=length(cameraPosition-wp)*.0057;
 gl_FragColor=vec4(mix(c,haze,1.-exp(-fog*fog)),1.);
 #include <colorspace_fragment>
 }`});
const spires=Array.from({length:5},(_,n)=>{
 const g=new T.CylinderGeometry(.06,1,1,21,12,true),p=g.attributes.position;
 for(let j=0;j<p.count;j++){
 let u=g.attributes.uv.getY(j),a=g.attributes.uv.getX(j)*PI*2;
 let r=(1-.68*u)*(.88+.17*sin(7*a+n)+.112*sin(13*a+4*u))+.078*cos(3*a+11*u+n);
 let y=u*(.79+.081*sin(a*3+3*n)+.158*cos(a*5+n)+.03*cos(11*a+3*u));
 p.setXYZ(j,r*sin(a)+.22*u*cos(n),y,r*cos(a)+.26*u*sin(n))}
 g.computeVertexNormals();return g});
function lavaCoast(parent,z,k,h){
 let j=Math.floor(z/36);
 for(let m=0;m<3;m++){
 let a=mesh(parent,spires[(m+j)%5],basaltMat,k*(7*m-3),-2,8*(m-1));a.scale.set(10+m*2,h*(1+.27*sin(m*11+z)),12);a.rotation.y=z*.238+m;
 }
}

for(let z=0;z<4320;z+=36)for(let k of [-1,1]){
let zone=Math.min(2,Math.floor(Math.max(0,z-600)/1200)),x=X(z)+k*(34+rand()*29),p=part(scene,x,-7,-z);scenery.push([p,488]);if(cast.some(r=>r[3]===-k&&z>r[2]-25&&z<r[2]+133))p.scale.y=.23;
if(zone===0){if(z>1180&&k===1)continue;if(z>1180)p.scale.y=.42;if([158,463,841].some(st=>Math.abs(st-z)<82)||z>=540&&z<=756)p.scale.y=.11;for(let n=0;n<3;n++){let o=mesh(p,cliffs[(z/36+n*4+(k+1))%9],iceSkin,rand()*16-6,2,rand()*19-9);o.scale.set(8+rand()*14,15+rand()*32,10+8*sin(n+1));o.rotation.z=k*(.2+.31*sin(z+n))}}
if(zone===1){let h=18+rand()*35;harborTower(p,h)}
if(zone===2){let h=10+rand()*34;lavaCoast(p,z,k,h)}
}
for(let n=0;n<6;n++){
let at=cast[n][2],zone=Math.floor(n/3),c=colors[zone],p=group(scene),anim=[],z0=at+92;
let add=(o,fn)=>anim.push(u=>fn(o,u));
let marks=group(p);
for(let j=0;j<64;j++){
let z=z0-36+j*3,r=rand()*2-1;if(n===2&&z>1008&&z<1052)continue;
for(let k of [-1,1]){
let x=k*(n===7?1:5)+r*2;
if(zone===1)x=k*(2+7*Math.abs(sin(j*.14)));
ray(marks,road(z,x),road(z+3,x+k*r*3),c,zone===2?.36:zone===0?.048:.21);
if(j%2===0)ray(marks,road(z,x),road(z+4,x+6*k*r),zone===2?0xffc126:0xffffff,zone===0?.029:.105);
}}
let batches=new Map();for(let o of marks.children){o.updateMatrix();let buf=batches.get(o.material)||[];buf.push(...o.geometry.toNonIndexed().applyMatrix4(o.matrix).attributes.position.array);batches.set(o.material,buf)}marks.clear();for(let [m,buf] of batches){let g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(buf,3));mesh(marks,g,m)}let shock=ring(p,0xffffff,1,0,0,0);
add(shock,(o,u)=>{let v=(u-40)/65;o.visible=v>0&&v<1;if(o.visible){o.position.copy(road(z0+v*45,0,.5));o.scale.setScalar(1+36*v)}});
if(n===0)for(let j=0;j<30;j++){
let k=j%2?1:-1,z=z0+j*5,x=k*(n?13:10),h=n?21:12;
let ice=mesh(p,shards,iceSkin);ice.scale.set(2,h,2);
add(ice,(o,u)=>{let f=clamp((spellAge(n+1)-2.25-j*.048)/.39);o.visible=f>0;o.position.copy(road(z,x+(n?0:k*5*(1-f)),n?h*f*.45:6+38*(1-f)));o.rotation.z=k*(n?.52:-.32);o.scale.y=h*(n?f:1)});
}
if(n===2)for(let j=0;j<48;j++){let z=z0+j*4;if(z>=1014&&z<1050)continue;let o=box(p,j%2?0x7edff9:0x95eeff,0,0,0,1,.07,4.15,false);o.material=glaze;o.position.copy(road(z,0,.08));o.rotation.x=Math.atan(Y(z+1)-Y(z));o.rotation.y=yaw(z);add(o,(o,u)=>o.scale.x=25*clamp((u-34-j*1.8)/18))}
if(n===3){for(let j=0;j<14;j++){let z=z0+j*11,k=j%2?1:-1,a=road(z,k*13,2),b=road(z+11,-k*13,2);let beam=ray(p,a,b,c,.32);let core=ray(p,a,b,0xffffff,.14);add(beam,(o,u)=>{o.scale.x=o.scale.z=.5+.5*sin(j-u*.13);o.position.y=Y(z)+2+6*clamp((u-30-j*7)/40);core.position.y=o.position.y});solid(p,rock,c,a.x,a.y,a.z,2,3,2,false)}}
if(n===4||n===8)for(let j=0;j<48;j++){
let z=z0+rand()*153,x=rand()*24-12,impact=z-at-31-rand()*32;
let bolt=solid(p,n===4?cube:rock,n===4?0xfffb99:0xff4d09,0,0,0,n===4?.45:2,n===4?28:3,n===4?.45:2,false),blast=ring(p,c,1,0,0,0);
add(bolt,(o,u)=>{let t=(impact-u)/46;o.visible=t>=0&&t<1;o.position.copy(road(z,x+20*t,68*t+(n===4?13:2)));o.rotation.z=-.29});
add(blast,(o,u)=>{let t=(u-impact)/35;o.visible=t>0&&t<1;o.position.copy(road(z,x,.35));o.scale.setScalar(8*t)})}
if(n===5)for(let j=0;j<8;j++){let z=z0+18*j;let blade=part(p,...road(z,0,0).toArray());box(blade,c,0,0,0,37,1.1,.6,false);box(blade,0xffffff,0,0,.4,36,.43,.3,false);add(blade,(o,u)=>{let f=clamp((u-18-j*12)/36);o.position.y=Y(z)+1+23*(1-f)+9*clamp((u-54-j*12)/20);o.rotation.z=(j%2?1:-1)*(.67-f*.53)})}


effects.push(s=>{if(zone===1||(zone===2&&flying34)){p.visible=false;return}let u=s-at;p.visible=u>0&&u<(n===2?308:265);if(!p.visible)return;marks.visible=u>35;for(let run of anim)run(u)})
}
function weather(actual){coastAge.value=time;let s=finish===1800?Math.min(actual,1145):Math.max(0,actual-600);if(benStart>=0&&actual>=2921)s=Math.min(s,2345+110*hill((time-benStart-15.45)/2.54));
let z=Math.min(2,Math.floor((s+55)/1200)),a=Math.max(0,z-1),f=clamp((s-z*1200+55)/110);
scene.fog.color.lerpColors(climate[a][0],climate[z][0],f);water.material.color.lerpColors(climate[a][1],climate[z][1],f);sun.color.lerpColors(climate[a][2],climate[z][2],f);sky.material.uniforms.stage.value=z===0?0:a+f;
 sky.material.uniforms.ash49.value.set(hill((actual-3140)/140),time,crater39.pulse(actual));
let zone=Math.min(2,Math.floor(s/1200));zoneLabel.innerText=finish===1800?'빙결 해협　 /　 1.8 km':'0'+(zone+1)+' / 03　'+regions[zone];
for(let fx of effects)fx(actual)
}

const frostGate=group(scene);
for(let x=-12;x<12;x+=2)for(let z of [1796,1798]){let tile=box(frostGate,(x+z)%4?0xffffff:0x071f39,0,0,0,2,.07,2,false);tile.position.copy(road(z+1,x+1,.15));tile.rotation.x=Math.atan(Y(z+1)-Y(z))}
const flakes=new T.BufferGeometry(),snowPos=new Float32Array(1500);
for(let i=0;i<snowPos.length;i++)snowPos[i]=rand();
flakes.setAttribute('position',new T.BufferAttribute(snowPos,3));
const snow=new T.Points(flakes,new T.PointsMaterial({map:halo,size:.24,depthWrite:false,color:0xf1ffff,transparent:true,opacity:.84}));scene.add(snow);snow.frustumCulled=false;
const drift=snowPos.slice();
function blizzard(s){frostGate.visible=finish===1800;snow.visible=s<1800;if(!snow.visible)return;
let peak=clamp((s-860)/130)*clamp((1220-s)/65);
for(let i=0;i<drift.length;i+=3){let d=(drift[i+2]*90-s%90+90)%90;snowPos[i]=X(s+d)+(drift[i]-.5)*55+sin(time*2+i)*2;snowPos[i+1]=Y(s+d)+((drift[i+1]*24-time*3%24+24)%24);snowPos[i+2]=-s-d}
flakes.setDrawRange(0,100+Math.floor(400*peak));flakes.attributes.position.needsUpdate=true;cam.rotateX(.15*peak);}
tracks[12]=ASSET("voice12-0");
const battlefield=new T.Scene(),cinCam=new T.PerspectiveCamera(44,1,.25,1600),cutClock={value:0};
battlefield.environment=horizon;battlefield.fog=new T.FogExp2(0x9d96a0,.0033);
const rimBlue=new T.DirectionalLight(0xc8efff,2.05),rimRed=new T.DirectionalLight(0xff9550,2.2);
rimBlue.position.set(-75,90,90);rimRed.position.set(75,48,-50);
battlefield.add(new T.HemisphereLight(0xfff3da,0x6f739a,1.23),rimBlue,rimRed);
const vat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{grain:{value:grain},t:cutClock},vertexShader:`varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}`,fragmentShader:noiseCode+`
varying vec3 v;uniform float t;
void main(){
vec2 p=vec2(v.x+v.y*.46,v.z+v.y*.78);
float a=mist(p*.054),b=mist(p*.29+a*4.),c=mist(p*.84+b*.85);
float heat=smoothstep(.26,.67,a*.33+b*.42+c*.25-.011*v.y+.06*sin(.11*v.x+t*2.));
float seam=abs(mist(p*.115+.17*sin(t*.5)+c)-.5);
float hot=heat*(1.-smoothstep(.00,.068,seam))+.41*pow(heat,3.);
vec3 rock=mix(vec3(.035,.023,.034),vec3(.26,.09,.066),b*b);
vec3 lava=rock+vec3(1.6,.19,.005)*hot+vec3(.56,.66,.048)*pow(hot,4.);
vec3 ice=mix(vec3(.031,.14,.23),vec3(.84,.97,1.),smoothstep(.27,.79,b*.43+c*.25+a*.32));
ice+=vec3(.2,.28,.31)*(1.-smoothstep(.0,.012,seam));
float h=smoothstep(-8.,8.,v.x+12.*(a-.5));
vec3 col=mix(ice,lava,h);
float d=length(cameraPosition-v);
gl_FragColor=vec4(mix(col,mix(vec3(.64,.78,.88),vec3(.54,.24,.16),h),smoothstep(120.,490.,d)),1.);}`});
let floorGeo=new T.PlaneGeometry(900,670,254,174).rotateX(-PI/2),fa=floorGeo.attributes.position;
for(let n=0;n<fa.count;n++)fa.setY(n,Math.sin(n*347.17)*.46+.35*sin(fa.getX(n)*.65));
mesh(battlefield,floorGeo,vat,0,0,-80);
const dome=mesh(battlefield,new T.SphereGeometry(900,32,24),new T.ShaderMaterial({side:T.BackSide,uniforms:{grain:{value:grain},t:cutClock},vertexShader:sky.material.vertexShader,fragmentShader:noiseCode+`
varying vec3 v;uniform float t;void main(){vec3 d=normalize(v);vec2 p=vec2(d.x,d.y)*9.+d.z*vec2(1.22,2.37);
float cloud=mist(p+vec2(t*.046,0.)+2.*mist(p*1.71));
vec3 c=mix(vec3(.64,.83,.94),vec3(.99,.44,.15),smoothstep(-.45,.65,d.x));c=mix(c,vec3(.056,.07,.11),smoothstep(.1,.98,cloud+d.y*.36));
c+=vec3(.96,.84,.62)*exp(-3.9*distance(d,normalize(vec3(-.06,.31,-1.))));
c=mix(c,vec3(.52,.54,.61),1.-smoothstep(-.38,.04,d.y));gl_FragColor=vec4(c,1.);}`}));
const vapor=[],firefront=[];
for(let j=0;j<68;j++){
let k=j%2?1:-1,x=k*(39+dice()*162),z=-38-dice()*157;
let cliff=mesh(battlefield,cliffs[j%9],k>0?vat:iceSkin,x,-6,z);
cliff.scale.set(17+dice()*29,32+dice()*92,22+dice()*26);cliff.rotation.z=-k*dice()*.56;
let o=new T.Sprite(new T.SpriteMaterial({map:cloudMap,color:k>0?0x432721:0xe3fbff,depthWrite:false,transparent:true}));battlefield.add(o);vapor.push({o,x,z,k});
if(k===1){let f=mesh(battlefield,bulb,fireMat,22+4*j,0,-30-21*sin(j));firefront.push(f);gleam(battlefield,22+4*j,4,-27,0xff4408,42,37)}
}
// Marineford-era admiral. Shared rig for portrait, track and duel.
const molten=new T.ShaderMaterial({uniforms:{grain:{value:grain},t:{value:0}},side:T.DoubleSide,
vertexShader:`varying vec3 q,n,v; uniform float t; void main(){
 vec3 dim=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
 q=position*clamp(dim/max(.1,(dim.x+dim.y+dim.z)*.333),.32,1.6);
 q.xy+=vec2(sin(dim.x*1.35),cos(dim.z*1.4))*.32;
 #ifdef FIST_SPACE
 q=position*.163;
 #endif
 n=normalMatrix*normal;
 float pulse=sin(q.y*5.+t*3.1+sin(q.x*4.))*cos(q.z*6.-t*2.7+q.x*4.);
 vec3 swollen=position+normal*(.052*pulse+.023*sin(q.x*9.+q.y*6.-t*4.));
 #ifdef FIST_SPACE
 swollen=position*(1.+.033*pulse);
 #endif
 vec4 p=modelViewMatrix*vec4(swollen,1.);v=-p.xyz;
 gl_Position=projectionMatrix*p;}`,
fragmentShader:noiseCode+`
varying vec3 q,n,v;uniform float t;
void main(){
 vec2 u=vec2(q.x+.58*q.z,q.y+.69*q.z)*3.1;
 // Advect the cooled layer slowly over the hotter current.
 float speed=.95+.41*sin(1.7*u.x+sin(t*.64+q.z));
 vec2 stream=vec2(u.x+.17*sin(u.y*1.45+t*1.1),u.y+t*.82+speed*.62*sin(t*1.23+u.y*.71));
 float a=mist(stream*.89);
 vec2 flow=stream+vec2(a-.5,mist(stream*.68+13.)-.5)*1.38;
 float f=mist(flow*1.27+vec2(.12*sin(t),t*.36));
 float grit=nz(flow*29.);
 float h=.58*a+.35*f+.07*grit;
 float seam=1.-smoothstep(.006,.054,abs(f-.493+.084*sin(u.x+t)));
 float hot=clamp(smoothstep(.37,.72,h)+.32*seam+.064*grit,0.,1.);

 float rind90=smoothstep(.44,.61,nz(7.*flow+f*3.)*.29+.71*f);
 hot=clamp(hot*(.69+.31*rind90)+.35*seam+.16*smoothstep(.65,.79,h),0.,1.);

 float rim=pow(clamp(1.-abs(dot(normalize(n),normalize(v))),0.,1.),3.);
 vec3 stone=vec3(.016,.006,.009)*(.45+grit)+vec3(.12,.009,.002)*f;
 vec3 col=mix(stone,vec3(1.035,.013,.003),smoothstep(.12,.55,hot));
 col+=vec3(1.48,.097,.001)*pow(hot,3.)+vec3(1.,.81,.04)*pow(hot,13.);
 col+=vec3(.19,.017,.001)*rim*(.28+hot);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`});
// Animated ejecta in local fist coordinates. One draw for molten droplets.
// WebGL shader variants depend on the number of visible point lights. Keep the
// main-pass light count constant as the hound, fire and phoenix enter and leave.
