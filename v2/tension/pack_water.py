from pathlib import Path
import gzip,struct,numpy as np
root=Path(__file__).resolve().parent
packed=bytearray()
for name,first,last in [('entry',7,20),('jet',1,52)]:
 buf=(root/(name+'.bin')).read_bytes()
 off=0
 for i in range(1,last+1):
  nv,nf=struct.unpack_from('<HH',buf,off);off+=4
  v=np.frombuffer(buf,dtype='<i2',count=nv*3,offset=off).reshape(-1,3);off+=6*nv
  f=np.frombuffer(buf,dtype='<u2',count=nf*3,offset=off).reshape(-1,3);off+=6*nf
  if i<first:continue
  d=np.linalg.norm(v[:,:2],axis=1)
  f=f[(v[f,2].max(axis=1)>110)&(d[f].min(axis=1)<(6000 if name=='entry' else 6550))]
  index,rev=np.unique(f.flatten(),return_inverse=True)
  packed+=struct.pack('<HH',len(index),len(f))+v[index].tobytes()+rev.astype('<u2').tobytes()
print(len(packed))
(root/'water.gz').write_bytes(gzip.compress(packed,compresslevel=6,mtime=0))
