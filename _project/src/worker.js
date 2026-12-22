function pack73(bytes){
 const frames=52,edge=48,N=edge**3,data=new Uint8Array(N*frames*4)
 let ptr=0
 for(let t=0;t<frames;t++){
  while(ptr<bytes.length){
   const row=bytes[ptr++]+256*bytes[ptr++]
   if(row===65535)break
   const a=bytes[ptr++],b=bytes[ptr++]
   for(let x=a;x<b;x++){
    const offset=4*(t*N+row*edge+x)
    data[offset]=bytes[ptr++];data[offset+1]=bytes[ptr++]
   }
  }
  // Accumulate optical thickness from above and emission from below.
  for(let i=0;i<2304;i++){
   let sun=1,fire=0
   for(let k=0;k<48;k++){
    const j=4*(t*N+i+k*2304),r=4*(t*N+i+(47-k)*2304)
    const d=data[r]/255
    sun*=1/(1+.39*d*d);data[r+2]=255*sun
    fire=Math.max(fire*.83,data[j+1]);data[j+3]=fire
   }
  }
 }
 function texture(buffer,x,y,z,tile=false){
  const tex=new T.Data3DTexture(buffer,x,y,z)
  tex.minFilter=tex.magFilter=T.LinearFilter
  if(tile)tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping
  tex.unpackAlignment=1;tex.needsUpdate=true
  return tex
 }
 const packed51=new Uint8Array(54*N*4)
 for(let t=0;t<frames;t++)for(let z=0;z<48;z++)for(let y=0;y<48;y++){
  const src=(t*N+z*2304+y*48)*4
  const dst=(t%3*48+(Math.floor(t/3)%3*48+y)*144+(Math.floor(t/9)*48+z)*20736)*4
  packed51.set(data.subarray(src,src+192),dst)
 }
return packed51.buffer}
function pack51(bytes){
 const frames=36,edge=48,N=edge**3,data=new Uint8Array(N*frames*4)
 let ptr=0
 for(let t=0;t<frames;t++){
  while(ptr<bytes.length){
   const row=bytes[ptr++]+256*bytes[ptr++]
   if(row===65535)break
   const a=bytes[ptr++],b=bytes[ptr++]
   for(let x=a;x<b;x++){
    const offset=4*(t*N+row*edge+x)
    data[offset]=bytes[ptr++];data[offset+1]=bytes[ptr++]
   }
  }
  // Accumulate optical thickness from above and emission from below.
  for(let i=0;i<2304;i++){
   let sun=1,fire=0
   for(let k=0;k<48;k++){
    const j=4*(t*N+i+k*2304),r=4*(t*N+i+(47-k)*2304)
    const d=data[r]/255
    sun*=1/(1+.39*d*d);data[r+2]=255*sun
    fire=Math.max(fire*.83,data[j+1]);data[j+3]=fire
   }
  }
 }
 function texture(buffer,x,y,z,tile=false){
  const tex=new T.Data3DTexture(buffer,x,y,z)
  tex.minFilter=tex.magFilter=T.LinearFilter
  if(tile)tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping
  tex.unpackAlignment=1;tex.needsUpdate=true
  return tex
 }
 const packed51=new Uint8Array(data.length)
 for(let t=0;t<frames;t++)for(let z=0;z<48;z++)for(let y=0;y<48;y++){
  const src=(t*N+z*2304+y*48)*4
  const dst=(t%3*48+(Math.floor(t/3)%3*48+y)*144+(Math.floor(t/9)*48+z)*20736)*4
  packed51.set(data.subarray(src,src+192),dst)
 }
return packed51.buffer}
async function read([path,size]){
 for(let attempt=0;;attempt++){
  try{
   const res=await fetch(path,{cache:attempt?'reload':'force-cache',signal:AbortSignal.timeout(45000)})
   if(!res.ok)throw Error('HTTP '+res.status)
   const bytes=await res.arrayBuffer()
   if(bytes.byteLength!==size)throw Error('Partial download')
   return await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  }catch(e){if(attempt===2)throw e}
 }
}
onmessage=async({data:{id,files,parts}})=>{
 try{
  const chunks=[];let next=0
  async function download(){while(next<files.length){const i=next++;chunks[i]=await read(files[i])}}
  await Promise.all(Array.from({length:4},download))
  const flat=new Blob(chunks)
  for(const [key,start,length] of parts){
   let buf=await flat.slice(start,start+length).arrayBuffer()
   if(buf.byteLength!==length)throw Error(key)
   if(key==='gas73')buf=pack73(new Uint8Array(buf))
   if(key==='gas51')buf=pack51(new Uint8Array(buf))
   postMessage({key,buf},[buf])
  }
  postMessage({id})
 }catch(e){postMessage({id,error:e.message})}
}
