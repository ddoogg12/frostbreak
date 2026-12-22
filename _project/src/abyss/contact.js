 // Keep the dialogue clock running. Stretch the first 150 ms of impact to
 // 720 ms, then smoothly recover the lost time during separation.
 function duelTime160(t){
  if(t>=56.86&&t<58.76){
   const elapsed=t-56.86
   return 56.86+elapsed*(.24+.76*hill((elapsed-.76)/1.14))
  }
  const d=t-76.58
  if(d<=0||d>=2.45)return t
  return 76.58+.21*d+.79*d*hill((d-.72)/1.73)
 }
 const grasp160=V(),strike160=V(),aim160=V()
 const crush160=bubble155.clone()
 crush160.material=bubble155.material.clone()
 crush160.material.fragmentShader=`
 varying vec3 n,p;uniform float tick,power;uniform vec3 tone;
 void main(){
  vec3 N=normalize(n);
  float rim=1.-abs(N.z),edge=smoothstep(.56,.91,rim);
  float caustic=pow(max(0.,cos(27.*rim+.45*sin(p.y*9.+tick*4.)-tick*4.)),12.);
  float spec=pow(max(dot(N,normalize(vec3(-.44,.61,.66))),0.),52.);
  vec3 c=mix(tone,vec3(.88,.98,1.),edge+.24*caustic)+spec;
  gl_FragColor=vec4(c,power*min(.97,.19+.42*rim+.5*edge+.26*caustic+spec));
 }`
 root.add(crush160)
 function contact160(u,E,G,hand,wrist){
  const strength=G(50.56,51.68,56.86,57.04)
  crush160.visible=strength>.001
  if(strength){
   const drive=E(55.98,56.86),load=E(54.17,56.56),flash=E(56.8,56.89)
   strike160.copy(hand).lerp(pivot153,drive)
   crush160.position.copy(strike160)
   const s=.01+strength*(13+5*load+1.1*sin(u*6))
   crush160.scale.set(s,s,s*(1-.58*flash))
   const m=crush160.material.uniforms
   m.power.value=strength;m.tick.value=u
   m.tone.value.set(.16+.84*flash,.78-.59*flash,1-.77*flash)
  }
  if(u>=50&&u<59){
   hit143.visible=false
   const age=u-56.86
   glass155.visible=age>=0&&age<1.32
   if(glass155.visible){
    const growth=1-Math.exp(-age*9),fade=1-E(57.42,58.18)
    glass155.position.set(17+growth*7,55,206)
    glass155.scale.setScalar(.55+1.21*growth)
    glass155.rotation.y=-.11
    bloom151.visible=true
    bloom151.position.copy(glass155.position)
    bloom151.material.color.set(0xff1228)
    bloom151.scale.setScalar(98+growth*88)
    bloom151.material.opacity=.77*Math.exp(-age*4.3)
    ruby155.uniforms.extent.value=120*growth
    ruby155.uniforms.pulse.value=fade
    glass155.children[1].visible=age>.05
    glass155.children[1].material.opacity=.32*fade
   }
   if(age<0)bloom151.material.opacity*=.25
   if(bubble155.visible){
    bubble155.scale.multiplyScalar(1-.74*E(56.4,56.88))
    bubble155.material.uniforms.power.value*=1-E(56.72,57.03)
   }
  }
  if(u>74.3&&u<79.7){
   grasp160.copy(hand).lerp(wrist,.5)
   const clear=G(74.4,75.77,76.83,77.44)
   // Put the vortex behind the knuckles; leave the near side unobstructed.
   pool151.position.x-=17*clear
   pool151.material.uniforms.gain151.value*=1-.82*clear
   cloud151.position.x-=29*clear
   cloud151.scale.multiplyScalar(1-.76*clear)
   bloom151.material.opacity*=1-.96*clear
   hit143.visible=false
   if(clear>.85)current155.visible=false
   for(const ring of rings151){
    ring.position.x-=30*clear
    ring.material.opacity*=1-.8*clear
   }
  }
 }
 function frame160(u){
  const E=(a,b)=>hill((u-a)/(b-a))
  const view=E(74.77,76.44)*(1-E(76.81,77.69))
  const zoom=E(54.12,55.11)*(1-E(56.07,56.82))
  if(zoom){
   localCam.lerp(p.copy(strike160).add(aim160.set(69,7,-32)),zoom*.94)
   target.lerp(p.copy(strike160).add(aim160.set(0,4,5)),zoom)
  }
  if(view){
   const recoil=E(76.63,76.95),move=E(75.9,76.82)
   localCam.lerp(p.copy(grasp160).add(aim160.set(38+19*recoil,5-7*move,12-18*move)),view)
   target.lerp(p.copy(grasp160).add(aim160.set(0,1-3*recoil,0)),view)
  }
  return view
 }
