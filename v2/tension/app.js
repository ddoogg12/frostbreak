import {duration85} from './director85.js'
import {arena65} from './arena65.js'
import {skills65} from './combat65.js'
import {sound65} from './sound65.js'
let arena,mix65
const defense65={evade:'회피',block:'방어',shield:'얼음 방패',brace:'버티기'}
import {fracture} from './fracture.js'
import {riderImpact} from './riderImpact.js'
import {heatLens} from './heatLens.js'
import {rideTime,waveHit} from './phase.js'
import {front,flight} from './front'
import {waterFX} from './water'
import {plunge,airspeed} from './plunge'
import {deckRide} from './rider'
import {wreckage} from './wreck'
import * as T from 'three'
import {ocean} from '../src/ocean'
import {harbour} from '../src/harbour'
import {glacier} from './glacier'
import {fly} from './flight'
import {fightersScene} from './actors'
const $=s=>document.querySelector(s),ride=$('audio'),go=$('#go'),seek=$('#seek'),btn=$('#play')
let audio=ride,solo=false
const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.033,640)
const impact=riderImpact(scene)
const r=new T.WebGLRenderer({canvas:$('canvas'),antialias:true,powerPreference:'high-performance'})
const lens=heatLens(r)
r.setClearColor(0x99ccdd);scene.fog=new T.FogExp2(0xbcddee,.008)
const sun=new T.DirectionalLight(0xfff5eb,2.35),rim=new T.DirectionalLight(0xc2efff,2.6)
sun.position.set(-4,6,5);rim.position.set(3,3,-4);scene.add(sun,rim,new T.HemisphereLight(0xe7f3ff,0x8a7982,1.48))
const clock={value:6},water=new T.Group(),port=new T.Group()
scene.add(water,port);port.position.y=-1.08;ocean(water,clock)
water.children[1].material.vertexShader=water.children[1].material.vertexShader.replace('h*(1.-ice)','h*(1.-ice)-1.12')
for(const wave of water.children.slice(2))wave.material.vertexShader=wave.material.vertexShader.replace('w=vec3(', 'x+=smoothstep(122.,163.,-z)*102.;w=vec3(')
import {blast} from './blast'
import {spall} from './impact'
const sparks=spall(scene)
const debris=blast(scene)
const fleet=harbour(port);port.children.at(-2).scale.set(1.55,1,1.35)
// The three ships behind the ring would intersect the collapsing shelf.
for(const ship of port.children.slice(4,7))ship.visible=false
const rupture=fracture(scene,port)
const wreck=wreckage(port,scene),rider=deckRide(scene,cam,$("#rumble"))
const dive=plunge(scene,cam)
const oldIce=new T.Group();scene.add(oldIce)
let collapse,liquid
async function init(){
 const raw=atob('MOTIONDATA'),u=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i)
 const stream=new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))
 collapse=glacier(oldIce,new Int16Array(await new Response(stream).arrayBuffer()))
 liquid=await waterFX(scene)
 return fightersScene(scene,cam)
}
let soft=matchMedia('(prefers-reduced-motion:reduce)').matches,act,raf=0,seconds=0,hide
function resize(){
 cam.aspect=innerWidth/innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(1650000/(innerWidth*innerHeight))))
 r.setSize(innerWidth,innerHeight,false);if(act)draw(seconds)
}
const freeze=front(scene,port,water)
let stampTick=-1,skyActive=false,late=false,held=false
const hud74=$('#duel65').children,stamp74=$('#stamp'),sound74=$('#sound')
function draw(t){
 if(solo!==5&&solo!==6){
  scene.userData.folds57?.(solo===3?t:-1)
  scene.userData.cloth56?.(solo===3?t:-1)
  if(solo!==3)impact(-1)
 }
 if(solo===5||solo===6){
  seconds=t
  const state=arena.draw(t,soft)
  clock.value=solo===6?5.55+t*.12+2.36*(T.MathUtils.smoothstep(t,3,6.5)-T.MathUtils.smoothstep(t,17,20))-4*T.MathUtils.smoothstep(t,20,24):6.3+state.t*.06
  r.render(arena.scene,cam)
  mix65?.sync(state.t,state,audio.paused||sound74.textContent==='소리 끔')
  seek.value=t
  if(solo===6)return
  const label74=t.toFixed(1)+' / 80'
  if(stamp74.textContent!==label74)stamp74.textContent=label74
  for(const a of state.agents){
   const node=hud74[2*a.i]
   const action=a.move?(a.move.counter?'반격 · ':'')+skills65[a.move.name][0]:defense65[a.defense?.type]
   const label=(a.i?'아카이누':'쿠잔')+(action?'　'+action:'')
   if(node.textContent!==label)node.textContent=label
  }
  return
 }
 seconds=t;oldIce.visible=solo!==3
 if(solo===3){
  const elapsed=t;t=rideTime(t)
  // Keep the two rigs clear of the flight corridor, also on a direct seek.
  port.children[0].position.x=12+24*T.MathUtils.smoothstep(t,22,25)
  port.children[1].position.x=-11-24*T.MathUtils.smoothstep(t,22,25)
  late=false
  if(!skyActive||t<24){
  rider.draw(false,-1,soft);wreck(false,0);liquid(0);dive(0,soft)
  fleet(5.3);sparks(0,0);debris(0)
  freeze(Math.min(t,24))
  }
  skyActive=t>=24
  clock.value=5.6+t*.1+Math.max(0,t-7.04)*.22
  if(skyActive)act(0,4,soft,true,t,audio.paused)
  else if(t>=19.6)act(3+Math.min(4.08,t-19.6),false,soft)
  else if(t<13.25)act(Math.min(14.96,10+Math.max(0,t-5)),true,soft,true,t)
  else if(!held||t>=16)act(Math.min(4.96,Math.max(0,t-16)),2,soft,true,elapsed)
  held=t>=13.25&&t<16
  flight(t,cam,soft);impact(t,cam,soft);const hotPass=scene.userData.airImpact(t,cam)
  rupture(t,cam,soft)
  lens(scene,cam,t-waveHit,t>=waveHit+5.82&&t<waveHit+7.3?scene.userData.rideForFilm(soft):scene.userData.breakoutRide,soft,hotPass)
  const tick=Math.round(elapsed*10)
  if(tick!==stampTick||audio.paused){stampTick=tick;seek.value=elapsed;$('#stamp').textContent=elapsed.toFixed(1)+' / 80'}
  return
 }
 rupture(-1,cam,soft);port.children[0].position.x=12;port.children[1].position.x=-11;stampTick=-1
 skyActive=held=false;freeze(-1)
 const red=solo===2,meteor=red&&t>=10,worldTime=Math.min(t,14.99)
 const view=red?t:0
 if(!red||t<14.8){
  fly(cam,worldTime,soft)
  fleet(solo?5.3:5.32+t*.46);collapse(solo?0:t,cam.position.z);sparks(solo?0:t,cam.position.z);debris(solo?0:t)
  act(worldTime,solo,soft)
 }else if(!late){
  // A direct seek into the finale must also reset the previous skill.
  fleet(5.3);collapse(0,0);sparks(0,0);debris(0);act(14.99,2,soft)
 }
 late=red&&t>=14.8
 clock.value=meteor?5.6+(t-10)*.182:solo?6.2:5.62+t*.52
 if(!(red&&t>=15.12&&t<16.72))wreck(meteor,t-10)
 rider.draw(meteor&&t<15.12,t-13.46,soft)
 liquid(view,airspeed(view))
 r.render(dive(view,soft),cam)
 seek.value=t;$('#stamp').textContent=t.toFixed(1)+' / '+(red?19:15)
}
function wake(){document.body.classList.remove('quiet');clearTimeout(hide);if(!audio.paused)hide=setTimeout(()=>document.body.classList.add('quiet'),1350)}
function tick(){if(audio.paused)return;if(solo===6&&audio.currentTime>=duration85){home();return}draw(audio.currentTime);raf=requestAnimationFrame(tick)}
function stop(){mix65?.stop();audio.pause();cancelAnimationFrame(raf);btn.textContent='재생';wake()}
async function run(){if(solo===5||solo===6)mix65?.resume();cancelAnimationFrame(raf);try{await audio.play();btn.textContent='정지';wake();tick()}catch{stop()}}
function enter(tech=false){
 $('#duel65').hidden=tech!==5
 document.body.classList.toggle('onboard',tech===6)
 if(tech===5||tech===6){
  freeze(-1);fleet(5.3)
  arena??=arena65(scene,cam,water,port)
  const demo=new URLSearchParams(location.search).get('demo')
  arena.start(demo==='upper'?171:demo==='cross'?63:crypto.getRandomValues(new Uint32Array(1))[0],tech===6)
  if(window.AudioContext)mix65??=sound65()
 }
 if(tech===3)scene.userData.begin64()
 if(tech===2)rider.unlock()
 seek.max=tech===6?duration85:tech===3||tech===5?80:tech===2?19:15;solo=tech;audio=tech===3||tech===5||tech===6?$('#score'):tech===2?$('#rumble'):tech?$('#voice'):ride
 audio.muted=tech===5||tech===6||$('#sound').textContent==='소리 끔'
 $('nav').hidden=!tech||tech===5||tech===6;document.querySelectorAll('nav button').forEach((v,i)=>{v.textContent=(tech===3?['두 대장','아이스 에이지','대분화','공중 격돌','페잔트백 × 대분화','수증기 폭발','공중 반격전','빙쇄 반격전']:tech===2?['대분화','견신홍련','유성화산']:['페잔트백','파르티잔','아이스 에이지'])[i]||"";v.hidden=!v.textContent});document.body.classList.add('ride');$('#intro').hidden=true;go.blur();audio.currentTime=0;run()}
$('#board').onclick=()=>enter(6);$('#auto').onclick=()=>enter(5);$('#front').onclick=()=>enter(3);$('#red').onclick=()=>enter(2);go.onclick=()=>enter();$('#solo').onclick=()=>enter(true)
document.querySelectorAll('nav button').forEach((button,i)=>button.onclick=()=>{const at=solo===3?[0,5,15.5,31,42.5,52.6,59.24,65.9][i]:i*5;audio.currentTime=at;draw(at);button.blur();if(audio.paused)run()})
btn.onclick=()=>{btn.blur();audio.paused?run():stop()}
seek.oninput=()=>{stop();audio.currentTime=+seek.value;draw(+seek.value)}
function home(){stop();document.body.classList.remove('onboard');$('#duel65').hidden=true;solo=false;$('nav').hidden=true;document.body.classList.remove('ride');$('#intro').hidden=false;go.textContent='기존 전장 비행 · 15초';draw(4.66)}
$('#score').onended=$('#rumble').onended=ride.onended=$('#voice').onended=home;$('#home').onclick=home
function mode(){$('#low').textContent=soft?'움직임 완화 중':'움직임 완화'}
mode();$('#low').onclick=()=>{soft=!soft;mode();draw(seconds)}
$('#sound').onclick=()=>{const mute=$('#sound').textContent==='소리 켬';audio.muted=solo===5||solo===6||mute;if(mute)mix65?.stop();$('#sound').textContent=mute?'소리 끔':'소리 켬'}
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
if(!document.fullscreenEnabled)$('#full').hidden=true
addEventListener('pointermove',wake);addEventListener('pointerdown',wake);addEventListener('resize',resize)
document.onvisibilitychange=()=>{if(document.hidden&&!audio.paused)stop()}
addEventListener('keydown',e=>{if(e.code==='Space'&&act&&e.target.tagName!=='BUTTON'){e.preventDefault();$('#intro').hidden?btn.click():enter(6)}})
resize()
init().then(fn=>{act=fn;solo=2;draw(2.28);draw(7.9);draw(13.79);draw(15.17);draw(17.23);solo=true;draw(2.57);draw(6.86);draw(12.15);solo=false;draw(5.37);draw(8.67);solo=3;draw(4.13);draw(10.24);draw(12.08);draw(13.39);draw(8.2);draw(18.89);draw(20.09);draw(20.6);draw(24.65);draw(32.8);draw(34.23);draw(36.95);draw(38.48);draw(48);draw(54.4);draw(54.1);draw(57.1);solo=false;draw(4.66);$('#board').disabled=$('#auto').disabled=$('#front').disabled=$('#red').disabled=$('#solo').disabled=go.disabled=false;go.textContent='기존 전장 비행 · 15초'}).catch(e=>{console.error(e);go.textContent='불러오기 실패'})
