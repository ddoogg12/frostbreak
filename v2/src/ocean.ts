import * as T from 'three'
const noise=`
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float n(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
float fb(vec2 p){return .54*n(p)+.27*n(p*2.13)+.13*n(p*4.34)+.06*n(p*9.2);}
`
export function ocean(scene:T.Scene,clock:{value:number}){
 const shader=(v:string,f:string)=>new T.ShaderMaterial({uniforms:{t:clock},side:T.DoubleSide,vertexShader:'uniform float t; varying vec3 w;varying vec2 st;'+noise+'void main(){st=uv;'+v+'gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:'uniform float t;varying vec3 w;varying vec2 st;'+noise+'void main(){'+f+'\n#include <colorspace_fragment>\n}'})
 const sky=new T.Mesh(new T.SphereGeometry(500,40,20),shader('w=cameraPosition+position;',`
 vec3 d=normalize(w-cameraPosition);float h=max(.001,d.y);float sun=max(0.,dot(d,normalize(vec3(.45,.39,-1.))));
 vec3 col=mix(vec3(.76,.94,1.),vec3(.026,.215,.53),smoothstep(0.,.64,h));
 vec2 q=d.xz/(.09+h)*1.55;float cloud=fb(q+vec2(.013*t,.0));
 col=mix(col,mix(vec3(.47,.676,.89),vec3(1.),smoothstep(.45,.71,cloud)),smoothstep(.44,.63,cloud)*.85);
 col=mix(vec3(.65,.86,1.),col,smoothstep(.0,.12,h));col+=vec3(1.,.83,.57)*(.45*pow(sun,11.)+1.6*pow(sun,155.)+3.*pow(sun,3500.));gl_FragColor=vec4(col,1.);`))
 sky.frustumCulled=false;scene.add(sky)
 const water=new T.Mesh(new T.PlaneGeometry(400,420,220,240),shader(`
 float ice=smoothstep(7.4,8.9,t);
 float h=.27*sin(position.x*.53+position.y*.38-2.1*t)+.14*sin(1.7*position.y-.57*position.x+2.8*t);
 w=vec3(position.x,h*(1.-ice),-position.y-38.);`,`
 vec2 p=w.xz;float dist=length(cameraPosition-w);
 float freeze=1.-smoothstep(0.,10.,length(p)-(t-7.44)*82.);
 vec2 q=p*vec2(.35,1.3);float a=fb(q+vec2(.82,-.75)*t*(1.-freeze));
 float b=fb(q*.57+vec2(a,t*.49));float glint=smoothstep(.59,.755,a*.72+b*.28);
 vec3 c=mix(vec3(.005,.05,.135),vec3(.018,.52,.63),smoothstep(.16,.77,b));
 c+=vec3(.65,.92,1.)*(glint+pow(max(0.,a),9.)*3.);
 float crack=1.-smoothstep(.002,.018,abs(fb(p*.26)-.47));
 c=mix(c,vec3(.068,.35,.56)+vec3(.48,.47,.42)*(a+crack*.49),freeze);
 gl_FragColor=vec4(mix(c,vec3(.66,.88,1.),smoothstep(32.,170.,dist)),1.);`))
 water.frustumCulled=false;scene.add(water)
 for(const sign of [-1,1]){
  const wave=new T.Mesh(new T.PlaneGeometry(1,1,300,100),shader(`
   float z=105.-uv.x*300.,u=uv.y;
   float freeze=smoothstep(7.34,8.22,t-abs(z)*.009);
   float a=mix(t,7.91,freeze);
   float size=smoothstep(1.4,4.8,t)+.32*smoothstep(6.,9.,t);
   float h=10.+size*(21.+4.*sin(.096*z+a*.65)+3.*sin(.34*z)+4.*n(vec2(z*1.2,0.)));
   float r=30.-13.*smoothstep(0.,35.,-z)+4.*cos(z*.122);
   float x=r+9.*sin(u*3.5)-9.*pow(u,6.)+sin(.57*z+u*9.)+2.3*n(vec2(z*.56,u*4.+a));
   w=vec3(${sign}.0*x,h*(1.-pow(1.-u,1.33))-1.7+freeze*1.84*n(vec2(z*5.,u*43.)),z);`,`
   float u=st.y;float freeze=smoothstep(7.38,8.22,t-abs(w.z)*.009);
   float a=mix(t,7.91,freeze);
   vec2 q=vec2(w.z*.42+u*u*1.5,u*4.-a*.84);
   float v=fb(q);float r=fb(q*vec2(3.4,1.2)+v*1.4);
   float foam=smoothstep(.62,.84,r*.48+u*.46+v*.25)+smoothstep(.82,1.1,u)*.67;
   vec3 col=mix(vec3(.002,.068,.23),vec3(.024,.64,.81),v*.83+u*.32);
   vec3 N=normalize(cross(dFdx(w),dFdy(w)));
   float f=.32+.58*abs(dot(N,normalize(vec3(.4,1.,-.56))));
   vec3 ice=mix(vec3(.025,.249,.5),vec3(.6,.935,1.),f*v+.31*u);
   ice+=.13*f*f+.33*(1.-smoothstep(.0,.018,abs(v-.48)));
   col=mix(col,ice,freeze);
   col=mix(col,vec3(.79,.94,1.),min(1.,foam+.26*smoothstep(.49,.73,r)));
   col+=freeze*(1.-freeze)*1.74;
   gl_FragColor=vec4(mix(col,vec3(.59,.8,.98),smoothstep(34.,148.,length(cameraPosition-w))),1.);`))
  wave.frustumCulled=false;scene.add(wave)
 }
}
