"""Quantize both Blender FLIP surfaces, including subframe motion estimates."""
import struct, numpy as np, gzip
from scipy.spatial import cKDTree
out=bytearray()
for name,count in [('arm',52),('impact',36)]:
 data=[]
 with open(name+'.raw','rb') as src:
  for i in range(count):
   n,m=struct.unpack('<HH',src.read(4))
   v=np.frombuffer(src.read(n*12),'<f4').reshape(-1,3)[:,[0,2,1]]*[1,1,-1]
   f=np.frombuffer(src.read(m*6),'<u2').reshape(-1,3)
   assert n>12 and f.max()<n
   a=f.ravel();b=np.roll(f,1,axis=1).ravel()
   w=np.bincount(a,minlength=n).clip(min=1)
   for j in range(2):
    v=.72*v+.28*np.stack([np.bincount(a,weights=c[b],minlength=n)/w for c in v.T],axis=1)
   data.append((v,f,cKDTree(v)))
 for i,(v,f,tree) in enumerate(data):
  vel=np.zeros_like(v)
  for step in [-1,1]:
   y,_,other=data[min(count-1,max(0,i+step))]
   dist,idx=other.query(v)
   vel+=.5*step*(y[idx]-v)*np.clip(2-dist[:,None]*(6 if name=='impact' else 14),0,1)
  factor=14000 if name=='arm' else 4800
  assert abs(v).max()*factor<32767
  out.extend(struct.pack('<HH',len(v),len(f)))
  out.extend(np.rint(v*factor).astype('<i2').tobytes())
  out.extend(f.tobytes())
  out.extend(np.rint(vel*(950 if name=='arm' else 450)).clip(-127,127).astype('i1').tobytes())
  if len(out)%2:out.append(0)
with open('cast.gz','wb') as file:file.write(gzip.compress(out,6,mtime=0))
