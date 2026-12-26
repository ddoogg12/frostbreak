// Quantize to 1 mm then zigzag encode differences between frames.
const fs=require('fs'),zlib=require('zlib')
const out={}
for(const name of ['redRide56','iceRide56']){
 const raw=fs.readFileSync(name+'.bin')
 if(raw.length!==2401*741*2)throw Error('Incomplete Blender cache')
 const prev=new Int32Array(741),bytes=[]
 for(let k=0;k<raw.length/2;k++){
  const value=Math.round(raw.readInt16LE(k*2)/8),j=k%741
  const diff=value-prev[j];prev[j]=value
  let v=(diff<<1)^(diff>>31)
  while(v>127){bytes.push((v&127)|128);v>>>=7}
  bytes.push(v)
 }
 out[name]=zlib.gzipSync(Buffer.from(bytes),{level:9}).toString('base64')
 console.log(name,out[name].length)
}
fs.writeFileSync('cape56.json',JSON.stringify(out))
