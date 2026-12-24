"""Animated pressure blisters and downstream cooling, Blender shape-key bake."""
import bpy as b, numpy as np, math, gzip
from pathlib import Path
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene;s.frame_start=1;s.frame_end=49;s.render.fps=16
raw=Path('gauntlet.bin').read_bytes()
n=int.from_bytes(raw[:4],'little')
fist=np.frombuffer(raw,'<i2',3*n,4).reshape(-1,3)/16000
tri=np.frombuffer(raw,'<u2',offset=4+6*n).reshape(-1,3)
u,a=np.meshgrid(np.linspace(0,1,27),np.arange(24)*np.pi/12,indexing='ij')
r=.104+.05*np.sin(np.pi*u)+.057*u**4
arm=np.stack([u,r*np.sin(a),r*np.cos(a)],2).reshape(-1,3)
faces=[]
for i in range(26*24):
 j=i-i%24+(i+1)%24;faces.extend([(i,i+24,j),(j,i+24,j+24)])
cache=[]
for name,pts,faces,offset in [('forearm',arm,faces,0),('fist',fist,tri,1)]:
 mesh=b.data.meshes.new(name)
 mesh.from_pydata([(x+offset,-z,y) for x,y,z in pts],[],[list(f) for f in faces]);mesh.update()
 ob=b.data.objects.new(name,mesh);s.collection.objects.link(ob);ob.shape_key_add(name='Basis')
 base=np.array([v.co[:] for v in mesh.vertices]);normal=np.array([v.normal[:] for v in mesh.vertices])
 x,y,z=pts.T;angle=np.arctan2(y,z);d=x+offset
 frames=[]
 for k in range(49):
  t=k/16+.15
  phase=12*d-17*t+1.7*np.sin(angle*3-3*t)+.6*np.cos(d*27+angle*4-8*t)
  bubbles=np.maximum(0,np.sin(phase)*.58+.42*np.sin(7*angle+2*t+3*d))**2
  wave=np.clip((t-.24-.49*d)*4,0,1)*np.clip((3.15-t)*2,0,1)
  h=wave*(.15+.16*np.sin(phase)+bubbles*1.02+.32*np.exp(-((t-.37-.49*d)/.18)**2))
  h=np.clip(h,0,1)
  key=ob.shape_key_add(name='Pulse %02d'%k)
  key.data.foreach_set('co',np.float32(base+normal*h[:,None]*(.064 if not offset else .081)).ravel())
  for j,w in [(-1,0),(0,1),(1,0)]:
   key.value=w;key.keyframe_insert('value',frame=k+1+j)
  frames.append(np.uint8(h*255))
 cache.append(np.stack(frames))
s.frame_set(20)
Path('boil.gz').write_bytes(gzip.compress(np.concatenate(cache,axis=1).tobytes(),mtime=0))
b.ops.wm.save_as_mainfile(filepath=str(Path('Boil.blend').resolve()))
