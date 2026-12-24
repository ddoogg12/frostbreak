import * as T from 'three'
// The vertex order and normal offsets match boil.py. Interpolate the two
// surrounding shape keys with a single dynamic scalar attribute per vertex.
export function boilingArm(group,red,fist,bytes){
 const cache=new Uint8Array(bytes),elbow=red.getObjectByName('ElbowR')
 const vertices=[],tri=[],axis=new T.Vector3(1,0,0),v=new T.Vector3()
 for(let i=0;i<=26;i++){
  const x=i/26,r=.104+.05*Math.sin(Math.PI*x)+.057*x**4
  for(let j=0;j<24;j++){
   const a=Math.PI*j/12,k=i*24+j,l=i*24+(j+1)%24
   vertices.push(x,r*Math.sin(a),r*Math.cos(a))
   if(i<26)tri.push(k,k+24,l,l,k+24,l+24)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(tri);geo.computeVertexNormals()
 const arm=new T.Mesh(geo,fist.material.clone());arm.material.uniforms=fist.material.uniforms
 group.add(arm)
 let stride=0
 const parts=[arm,fist].map((mesh,i)=>{
  const m=mesh.material,n=mesh.geometry.attributes.position.count,offset=stride
  stride+=n
  const a=new T.BufferAttribute(new Float32Array(n),1).setUsage(T.DynamicDrawUsage)
  mesh.geometry.setAttribute('boil',a)
  m.vertexShader='attribute float boil;varying float pulseHeat;\n'+m.vertexShader.replace('vec3 v=position;',`pulseHeat=boil;vec3 v=position+normal*boil*${i?'.081':'.064'};`)
  m.fragmentShader='varying float pulseHeat;\n'+m.fragmentShader.replace('gl_FragColor=',`
   float molten=smoothstep(.09,.88,pulseHeat);
   c=mix(c,vec3(1.34,.12+.73*molten,.03+.23*molten),.82*molten);
   gl_FragColor=`)
  return {offset,n,a}
 })
 if(cache.length!==stride*49)throw Error('Invalid boil cache')
 return (active,t,p)=>{
  arm.visible=active&&t>.19&&t<3.15
  if(!active)return
  if(arm.visible){
   elbow.getWorldPosition(arm.position)
   v.subVectors(p,arm.position)
   const r=T.MathUtils.smoothstep(t,.19,.46)*(1-T.MathUtils.smoothstep(t,2.73,3.15))
   arm.scale.set(v.length(),r,r)
   arm.quaternion.setFromUnitVectors(axis,v.normalize())
  }
  const f=T.MathUtils.clamp((t-.15)*16,0,47.999),i=Math.floor(f),u=f-i
  for(const {offset,n,a} of parts){
   const k=i*stride+offset
   for(let j=0;j<n;j++)a.array[j]=(cache[k+j]*(1-u)+cache[k+j+stride]*u)/255
   a.needsUpdate=true
  }
 }
}
