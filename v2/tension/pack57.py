"""Project Blender Cloth samples to radial folds and garment-space displacements."""
import numpy as np,base64,json,gzip
data={}
for name in ['fire','frost']:
 red=name=='fire'
 a=np.fromfile(name+'arms57.bin','<f4').reshape(1601,2,17,10,3)
 b=np.fromfile(name+'hems57.bin','<f4').reshape(1601,3,7,10,3)
 assert np.isfinite(a).all() and np.isfinite(b).all()
 # Local strain relative to ring centroids. Remove gross motion already supplied by skinning.
 radius=.107 if red else .068
 theta=np.arange(10)*np.pi/5
 ring=a-a.mean(3,keepdims=True)
 dr=np.linalg.norm(ring[...,:2],axis=-1)-radius
 dr-=.68*dr.mean(3,keepdims=True)
 high=dr.copy()
 high[:,:,1:-1]-=.5*(dr[:,:,:-2]+dr[:,:,2:])
 dr=.016*np.tanh((dr*.47+high*.83)/.016)
 dr*=np.sin(np.linspace(0,np.pi,17))[None,None,:,None]
 # Keep the three-dimensional movement of the hanging fabric. Cuff trim follows the end ring.
 shapes=[]
 for j in range(3):
  hem=j==2
  ring=b[:,j]
  length=.32 if hem else .74
  rad=(.262 if red else .192) if hem else .105
  rest=np.stack([rad*np.cos(theta),rad*np.sin(theta)*(.68 if hem else 1),np.zeros(10)],axis=1)
  delta=ring-rest
  delta[:,:,:,2]+=np.linspace(0,length,7)[None,:,None]
  mean=delta.mean(2,keepdims=True)
  flutter=delta-mean
  # Keep trim rings intact, preserve free folds on the inner panels.
  v=mean+flutter*(.62 if hem else np.array([0,.36,.44,.55,.53,.12,0])[None,:,None,None])
  limit=.056 if hem else .215
  v=limit*np.tanh(v/limit)
  v[:,0]=0
  shapes.append(v)
 # 0.16 mm for elbow folds and 2 mm for the larger garment movements.
 def q(x):return np.rint(x).clip(-127,127).astype('i1').reshape(1601,-1)
 raw=np.concatenate([q(dr*6250),q(shapes[0]*500),q(shapes[1]*500),q(shapes[2]*2000)],axis=1)
 packed=np.diff(raw,axis=0,prepend=np.zeros_like(raw[:1]))
 data[name]=base64.b64encode(gzip.compress(packed.tobytes(),compresslevel=9,mtime=0)).decode()
 print(name,len(data[name]),raw.shape)
json.dump(data,open('folds57.json','w'),separators=(',',':'))
