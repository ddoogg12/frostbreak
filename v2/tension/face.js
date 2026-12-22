import * as T from 'three'
export function face(h,read,hot){
 const time=hot.uniforms.time
 const ash=new T.MeshBasicMaterial({color:0x240408,side:T.DoubleSide})
 const gaze=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{time},
 vertexShader:`varying vec3 p;uniform float time;
 void main(){
 p=position;vec3 v=p;
 float line=.451+.597*(abs(p.z)-.48);
 v.y-=(p.y-line)*.29*smoothstep(2.57,3.27,time);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,
 fragmentShader:`varying vec3 p;uniform float time;
 void main(){
 float d=abs(abs(p.z)-.463);
 float v=abs(p.y-.451-.597*(abs(p.z)-.48));
 vec3 col=mix(vec3(1.,.36,.006),vec3(1.,1.,.69),1.-smoothstep(.015,.067,v+.24*d));
 col*=1.-.85*(1.-smoothstep(.006,.016,d))*smoothstep(.02,.04,.07-v);
 gl_FragColor=vec4(col,1.);}`})
 const run=new T.ShaderMaterial({uniforms:{time},
 vertexShader:`varying float heat;uniform float time;
 void main(){
 float w=position.y*12.+time*9.-position.x*2.5+2.*sin(position.x*19.+position.z*3.);
 heat=.5+.5*sin(w+.56*sin(w*1.68));
 vec3 a=position+normal*(heat*.023-.003);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(a,1.);}`,
 fragmentShader:`varying float heat;
 void main(){gl_FragColor=vec4(mix(vec3(.96,.057,.002),vec3(1.,.85,.19),heat*heat),1.);}`})
 h.add(new T.Mesh(read(),ash),new T.Mesh(read(),gaze),new T.Mesh(read(),run))
 hot.fragmentShader=hot.fragmentShader.replace('p*4.7','p*vec3(6.8,3.4,5.1)').replace('time*.93','time*1.79').replace('gl_FragColor=',`
 float flow=sin(p.x*28.+p.y*6.+sin(p.y*9.+time*3.)+p.z*6.);
 float pool=.5+.5*sin(p.y*12.+time*9.-p.x*2.5+2.*sin(p.x*19.+p.z*3.));
 c*=.48+.52*smoothstep(.06,.58,heat);c+=vec3(.32,.12,.005)*smoothstep(.47,1.,flow)*pool;
 c+=vec3(.43,.18,.012)*rim;
 gl_FragColor=`)
}

// A single draw for tapered sheets carried backwards from the cheeks.
export function wake(h,time){
 const geo=new T.PlaneGeometry(1,1,3,15),mesh=new T.InstancedMesh(geo,new T.ShaderMaterial({
 uniforms:{time},side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`uniform float time;varying vec3 uvw;
 void main(){
 float id=float(gl_InstanceID),u=uv.y,v=uv.x*2.-1.;
 float phase=id*2.4+time*8.-u*13.;
 float side=mod(id,2.)*2.-1.;
 float a=.45+floor(id*.5)*.44;
 float d=.493+u*(.85+.21*sin(phase))+.246*v*(1.-.44*u);
 vec3 p=vec3(.12-u*(1.41+.37*cos(id)),.136+d*cos(a)+u*u*.49,side*d*sin(a));
 uvw=vec3(v,u,phase);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec3 uvw;
 void main(){
 float w=uvw.z+sin(uvw.y*16.+uvw.z*.49);
 float edge=abs(uvw.x+.26*sin(w)+.11*sin(w*3.3));
 float heat=max(0.,1.-edge-.78*uvw.y);
 gl_FragColor=vec4(1.,.075+.49*heat,.023,heat*1.45*smoothstep(0.,.18,uvw.y));}`}),12)
 mesh.frustumCulled=false;h.add(mesh)
}
