const fs=require('fs'),zip=require('zlib'),es=require('esbuild')
const path='../assets/'
let code=es.buildSync({entryPoints:['app.js'],bundle:true,write:false,minify:true,target:'es2020',plugins:[]}).outputFiles[0].text
for(let [key,file] of [['BODYGLB','Kuzan.glb'],['REDGLB','Caldera.glb']])code=code.replace(key,()=>zip.gzipSync(fs.readFileSync(file==='Caldera.glb'?file:path+file)).toString('base64'))
for(const [k,f] of [['FREEZEDATA','freeze.bin'],['GASDATA','IceFlow.gz']])code=code.replace(k,()=>fs.readFileSync(path+f).toString('base64'))
code=code.replace('FLOWTRS',()=>fs.readFileSync(path+'transforms.json','utf8')).replace('MOTIONDATA',()=>fs.readFileSync('frames.gz').toString('base64'))
code=code.replace('MELTDATA',()=>Buffer.concat([0,1,2].map(i=>fs.readFileSync('viscous'+i+'.bin'))).toString('base64'))
code=code.replace('SCULPTDATA',()=>fs.readFileSync('sculpt.bin').toString('base64'))
code=code.replace('FACELIQUID',()=>zip.gzipSync(fs.readFileSync('film.bin'),{level:9}).toString('base64'))
code=code.replace('BREAKERDATA',()=>fs.readFileSync('water.gz').toString('base64'))
code=code.replace('STEAMCACHE',()=>fs.readFileSync('steam.gz').toString('base64')).replace('GLOVEFORM',()=>fs.readFileSync('gauntlet.bin').toString('base64'))
code=code.replace('CONTACTCACHE',()=>fs.readFileSync('contact.gz').toString('base64')).replace('BOILCACHE',()=>fs.readFileSync('boil.gz').toString('base64'))
const html=fs.readFileSync('shell.html','utf8').replace('FRONTMIX',()=>fs.readFileSync('front.wav').toString('base64')).replace('TRACKWAV',()=>fs.readFileSync('ride.wav').toString('base64')).replace('VOICEDATA',()=>fs.readFileSync(path+'Studio.wav').toString('base64')).replace('RUMBLE',()=>fs.readFileSync('rumble.wav').toString('base64')).replace('BUNDLE',()=>fs.readFileSync("CANNON-LICENSE","utf8")+"\n"+code.replaceAll('</script','<\\/script'))
fs.writeFileSync('../index.html',html)
