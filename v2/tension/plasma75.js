import {ShaderMaterial,DoubleSide} from 'three'
// Screen-facing, tapered plasma channels. Hot filament and halo in one batch.
export function filaments75(){
 return new ShaderMaterial({
  transparent:true,depthWrite:false,side:DoubleSide,forceSinglePass:true,
  vertexShader:`
   varying vec2 st;
   varying vec3 tint;
   void main(){
    st=uv;tint=instanceColor;
    mat4 frame=modelViewMatrix*instanceMatrix;
    vec3 axis=frame[1].xyz;
    vec2 edge=normalize(vec2(-axis.y,axis.x)+vec2(1e-6));
    vec3 v=frame[3].xyz+axis*position.y;
    float thickness=length(frame[0].xyz)*mix(.063,.145,uv.y);
    v.xy+=edge*position.x*thickness*smoothstep(.025,.48,-v.z);
    gl_Position=projectionMatrix*vec4(v,1.);
   }`,
  fragmentShader:`
   varying vec2 st;
   varying vec3 tint;
   void main(){
    float r=abs(2.*st.x-1.);
    float filament=1.-smoothstep(.015,.19,r);
    float fringe=1.-smoothstep(.14,.95,r);
    float alpha=min(1.,.68*fringe*fringe+1.-smoothstep(.19,.43,r));
    vec3 c=tint*(.86+.65*fringe)+vec3(1.,.56,.43)*filament;
    gl_FragColor=vec4(c,alpha);
    #include <colorspace_fragment>
   }`
 })
}
export function shards75(){
 return new ShaderMaterial({
  vertexShader:`
   varying vec3 tone;
   varying vec3 view;
   void main(){
    tone=instanceColor;
    view=(modelViewMatrix*instanceMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*vec4(view,1.);
   }`,
  fragmentShader:`
   varying vec3 tone;
   varying vec3 view;
   void main(){
    vec3 n=normalize(cross(dFdx(view),dFdy(view)));
    float light=max(0.,dot(n,vec3(-.47,.78,.39)));
    float rim=pow(1.-abs(dot(n,normalize(-view))),2.);
    vec3 hot=mix(vec3(.18,.004,.001),tone*1.6,light+.18)+rim*vec3(.94,.13,.013);
    vec3 ice=tone*(.24+light)+vec3(.32,.51,.72)*rim+pow(light,12.);
    gl_FragColor=vec4(mix(hot,ice,step(.7,tone.b)),1.);
    #include <colorspace_fragment>
   }`
 })
}
