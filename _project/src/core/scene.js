const phoneMode=matchMedia("(pointer:coarse)").matches;const $=id=>document.getElementById(id),T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.1,1400),renderer=new T.WebGLRenderer({antialias:!phoneMode});
document.body.append(renderer.domElement);document.body.insertAdjacentHTML("beforeend","\n<dialog id=\"vrPanel\"><h2>VR 전장 비행</h2><output id=\"state102\"></output><p>앉은 자세에서 정면을 보고 시작하세요. 급강하와 360° 회전이 포함됩니다. 불편하면 컨트롤러의 선택 버튼으로 종료하세요.</p><button id=\"launch102\" disabled>헤드셋으로 시작</button><button id=\"pair102\">좌우 입체 미리보기</button><button id=\"cancel102\">돌아가기</button></dialog>\n");function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,phoneMode?1.25:1.5,Math.sqrt((phoneMode?680000:1920000)/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight)}resize();onresize=resize;
scene.background=new T.Color(0xfff0d5);scene.fog=new T.FogExp2(0xbfe4ee,.0039);
scene.add(new T.HemisphereLight(0xfffaff,0x52709a,.78));let sun=new T.DirectionalLight(0xffe6be,2.3);sun.position.set(58,51,-89);scene.add(sun);
// Artist-authored IK stays authoritative for contacts. Transfer the residual soft tissue
// field in bind space, before model transforms. No per-frame mesh rebuilds.
// V96 • A single indexed skin per performer. Facial animation stays in its
// original joint frame. The muscle band blends to the live thorax transform.
// Times in seconds on each original voice clip. Vowels, closures, frication,
// nasal and geminate rests are separate from the volume of the battle mix.
const gravity140={value:new T.Vector4(0,0,0,0)},core140={value:new T.Vector2(.5,.5)};
let marcoShot131;
let gain130
 const levels130={"18":[143,203,206,203,199,215,252,255,254,253,255,246,248,254,252,255,255,255,255,253,246,255,255,255,250,242,227,219,221,226,227,221,213,204,194,199,218,219,198,187,184,177,164,158,159,160,152,133,126,133,135,132,125,119,120,118,104,90,85,81,75,68,62,60,90,190,255,255,255,255,243,227,223,207,197,199,203,188,163,171,210,224,198,172,172,191,212,195,155,141,146,139,115,103,113,130,140,146,139,136,159,158,116,99,115,125,116,85,75,104,148,196,224,246,242,205,183,191,200,206,223,231,229,230,236,244,240,230,230,234,227,219,223,219,196,178,172,172,177,181,175,160,151,149,151,154,147,126,111,107,106,110,110,107,111,117,116,113,113,115,121,128,132,132,129,127,127,126,124,123,123,120,116,114,118,122,126,130,133,129,128,130,129,127,128,136,142,136,127,128,129,123,123,124,124,126,127,130,130,128,123,117,119,131,139,138,138,130,112,101,109,127,136,138,140,140,138,137,138,138,139,144,146,146,148,149,143,139,145,145,137,127,130,147,149,141,134,119,107,99,97,104,100,94,92,78,58,50,50,45,36,30,29,30,33,30,27,25,23,23,23,24,25,24,23,25,28,27,25,25,39,81,139,186,196,179,188,208,193,167,145,126,112,99,89,94,103,105,103,96,89,85,87,91,96,102,105,101,90,80,76,75,74,72,74,79,84,85,86,85,76,71,78,84,85,81,77,78,78,67,64,71,74,78,82,81,75,64,59,58,60,64,63,61,68,69,66,69,71,68,71,71,61,59,69,66,60,61,64,70,78,80,71,62,59,59,62,60,51,49,52,50,46,51,56,51,46,48,56,67,65,60,66,66,57,56,65,75,80,79,73,73,73,66,68,74,66,56,44,21],"20":[38,76,102,127,152,155,152,153,145,151,194,216,177,130,121,126,126,124,132,138,126,119,126,144,172,194,206,236,255,233,219,214,177,141,140,162,169,173,202,222,226,221,212,221,229,219,211,215,224,230,255,255,255,255,255,255,255,255,244,216,202,209,219,219,218,221,220,179,130,105,97,98,103,118,129,126,120,114,111,114,109,92,80,85,97,96,99,113,114,116,126,136,138,139,136,119,114,118,120,128,142,163,167,143,130,142,155,168,168,166,185,189,179,190,205,204,232,255,248,212,219,223,225,230,229,225,222,218,204,190,180,180,191,206,225,237,232,224,207,196,196,198,210,215,204,178,189,233,235,218,216,209,216,245,255,255,253,246,251,255,255,210,169,155,149,146,129,119,131,136,133,136,136,131,131,141,148,137,132,145,153,146,127,116,120,131,135,133,137,134,126,129,135,131,124,122,129,140,137,127,136,153,150,132,119,118,123,121,113,106,108,115,118,116,110,106,106,105,105,104,103,100,100,107,119,129,127,121,123,116,105,108,111,114,119,114,107,103,104,108,106,98,95,98,99,99,102,113,135,153,142,118,146,195,175,148,175,191,172,187,215,196,177,185,203,227,228,214,210,203,202,197,186,196,200,191,183,174,183,188,163,138,131,134,131,152,177,146,132,152,152,161,173,160,150,147,132,125,130,135,141,152,156,145,138,140,143,147,156,166,169,172,167,167,175,175,176,165,159,170,178,191,183,155,148,160,164,152,166,194,192,170,152,148,166,204,202,171,164,169,166,164,166,156,144,140,151,177,179,164,159,149,143,155,152,145,149,149,161,166,149,150,160,146,142,149,158,160,146,150,169,178,175,159,150,163,175,181,185,177,162,142,123,135,164,170,180,180,157,158,168,165,171,178,171,179,196,189,160,145,159,166,162,174,176,143,132,155,156,149,166,189,197,181,164,146,137,157,173,183,181,148,125,123,141,162,155,148,157,163,172,169,162,185,225,234,185,151,172,175,161,159,153,143,147,167,175,161,148,145,144,138,134,132,139,144,125,131,163,155,133,132,129,120,122,132,139,137,127,132,147,159,164,149,136,139,145,146,146,144,147,147,124,117,139,149,152,149,136,131,136,137,119,111,111,110,122,128,121,115,108,110,139,197,240,246,237,233,228,195,189,243,250,209,201,193,182,178,166,161,157,167,185,178,163,166,188,208,200,173,151,157,175,166,155,159,153,155,163,162,159,158,164,176,180,184,202,215,202,170,144,136,134,152,171,152,140,151,162,181,182,142,110,125,155,158,190,230,210,162,123,126,156,158,149,161,177,182,185,194,194,171,158,164,153,140,138,115,88,86,85,73,64,60,51,41,35,27,16,6]}
 function lip130(id,a,b){
   if(activeVoice!==id||audioEl.paused||audioEl.ended)return 0
   const t=audioEl.currentTime,n=t*50,i=Math.floor(n),v=levels130[id]
   return pass35(t,a,a+.09,b-.09,b)*(.22+.78*((v[i]||0)*(1+i-n)+(v[i+1]||0)*(n-i))/255)
 }
 const acting99=(()=>{
 const cues={
  102:'2.29 i 2.47 o 2.64 a 2.91 e 3.19 n 3.32 x',
  123:'0 u .21 u .38 s .53 e .71 i .84 a 1.03 a 1.18 n 1.33 x',
  124:'.68 i .92 u 1.14 a 1.31 i 1.46 u 1.68 e 1.97 n 2.22 x',
  1:'0.16 p .23 a .37 u .47 i .61 s .72 a .91 n 1.08 x',
  2:'.42 f .55 e .69 a .84 n .97 o 1.12 p 1.24 a 1.56 u 1.72 x',
  3:'.22 a .56 i .74 s .87 e 1.17 i 1.33 i 1.54 x',
  6:'1.15 i 1.26 a 1.38 s 1.46 a 1.58 a 1.68 i 1.83 o 1.98 p 2.05 a 2.18 a 2.31 a 2.45 p 2.52 a 2.7 x',
  12:'.15 i .28 n .39 e .5 n .6 a .84 a 1.01 a 1.22 s 1.31 i 1.43 u 1.58 i 1.75 i 1.89 a 2.08 e 2.22 a 2.41 x 2.58 i 2.72 i 2.94 u 3.13 a 3.31 i 3.55 a 3.72 s 3.85 i 4.08 x 5.18 s 5.32 o 5.59 a 5.8 e 6.17 a 6.38 x 8.66 a 8.91 i 9.05 s 9.16 p 9.29 o 9.56 u 9.78 x 10.22 f 10.34 e 10.51 a 10.65 n 10.79 o 10.92 p 11.04 a 11.36 u 11.49 x 12.76 p 12.91 e 13.16 i 13.38 o 13.88 a 14.13 x',
  13:'.25 i .47 u .71 i .88 o 1.15 i 1.43 x',
  14:'.36 u .65 s .82 o 1.08 o 1.28 u 1.49 i 1.92 x',
  15:'.41 a .55 o .75 a .96 x',
  16:'.26 s .4 o .86 o 1.06 a 1.24 i 1.4 a 1.58 a 1.76 i 1.97 o 2.4 u 2.76 x 4.78 a 4.96 i 5.09 p 5.17 o 5.36 s 5.44 u 5.57 a 5.76 x 6.22 i 6.37 a 6.54 u 6.78 x 7.16 o 7.55 u 7.76 q 7.88 o 8.03 q 8.17 o 8.33 x 8.41 p 8.53 e 8.74 n 8.92 p 9.03 e 9.27 q 9.42 u 9.61 p 9.82 a 10.21 n 10.54 x'
 }
 const shape={x:[0,0,0],a:[.91,.23,.01],i:[.21,.86,.01],u:[.205,.02,.64],e:[.49,.69,.03],o:[.64,.035,.91],p:[0,-.08,.11],q:[.065,.08,.06],s:[.103,.53,.03],n:[.146,.29,.04],f:[.15,.13,.29]}
 const keys={}
 for(const [id,str] of Object.entries(cues)){
  const a=str.split(' '),out=keys[id]=[[-1,'x']]
  for(let i=0;i<a.length;i+=2)out.push([Number(a[i]),a[i+1]])
 }
 const sat=t=>Math.max(0,Math.min(1,t)),ease=t=>{t=sat(t);return t*t*(3-2*t)}
 function pose(id,t,power){
  const seq=keys[id];if(!seq)return null
  function component(k){
   const moment=t+[.012,.034,.048][k]
   let i=0
   while(i+1<seq.length&&seq[i+1][0]<=moment)i++
   const cur=seq[i],next=seq[i+1],a=shape[cur[1]][k]
   if(!next)return a
   const blend=Math.min(.126,.76*(next[0]-cur[0]))
   const w=ease(1+(moment-next[0])/blend)
   return a+(shape[next[1]][k]-a)*w
  }
  return [component(0)*(.79+.21*sat(power)),component(1),component(2)]
 }
 const target=new T.Vector3(),local=new T.Vector3()
 function glance(eyes,head,aim,power,stamp,kiz){
  if(power<=0)return
  local.copy(aim);head.worldToLocal(local)
  const x=Math.max(-1,Math.min(1,Math.atan2(local.x,local.z)/.8))
  const y=Math.max(-1,Math.min(1,Math.atan2(local.y,Math.hypot(local.x,local.z))/.48))
  const step=ease((stamp%1.46-.61)/.043)-ease((stamp%1.46-.93)/.063)
  for(const e of eyes){
   const p=kiz?e.children.find(o=>o.name.startsWith('B45_Pupil')):e.children[1]
   if(!p)continue
   const k=Math.sign(e.position.x)
   if(kiz)p.morphTargetInfluences[2]*=1-power
   const dx=(kiz?.031:.026)*x+(kiz?.015*(ease((stamp-7.74)/.21)-ease((stamp-8.89)/.089))+.004*ease((stamp-9.66)/.13):0)+.0021*step-.002*k
   p.position.x+=(dx-p.position.x)*power
   p.position.y+=(.008*y-.0016*step-p.position.y)*power
   if(!kiz&&e.children[2]){e.children[2].position.x=p.position.x-.006;e.children[2].position.y=p.position.y+.006}
  }
 }
 function focus(kiz,beck,tip,t){
  const mark=pass35(t,3.98,4.12,11.45,12.23)
  if(mark<=0)return
  const head=kiz.head,turn=ease((t-7.69)/.61),hold=ease((t-8.1)/.56)
  target.copy(tip).lerp(beck.head.getWorldPosition(local),ease((t-7.55)/.13))
  const aim=head.parent.worldToLocal(local.copy(target)).sub(head.position)
  const yaw=Math.max(-.73,Math.min(.73,Math.atan2(aim.x,aim.z)))
  const dir=Math.sign(yaw)||-1
  const drift=.034*Math.sin((t-7.8)*4.1)*Math.exp(-Math.max(0,t-8.01)*1.4)
  const ask=Math.exp(-(((t-8.37)/.37)**2))
  const settle=ease((t-9.52)/.7)
  const mix=(a,b)=>a+mark*(b-a)
  head.rotation.set(mix(head.rotation.x,.024-.109*turn+.061*hold-.058*ask+.024*settle),
   mix(head.rotation.y,dir*(.072+.114*ease((t-4.32)/.49))+(yaw*.86-dir*.186)*turn+drift*turn),
   mix(head.rotation.z,-.035+.126*turn-.037*settle))
  glance(kiz.eyes,head,target,mark,t,true)
  glance(beck.eyes,beck.head,head.getWorldPosition(target),mark,t,false)
 }
 return {focus,pose,glance}
})()

