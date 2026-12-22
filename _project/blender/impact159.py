"""Local impact correctives, before the armature. Export sparse vertex + normal deltas."""
import numpy as np, gzip, json, base64, math
out={}
# onset, angular frequency, damping (seconds); progressively slower along the body
waves={'Contact':(0,51,18),'Forearm':(.018,40,14),'Shoulder':(.042,34,11),
       'Ribs':(.068,28,9),'Core':(.103,23,8),'Brace':(.138,21,8),
       'Cape':(.075,17,5.8),'Hem':(.164,14,5.3)}
def smooth(t):
 t=np.clip(t,0,1)
 return t*t*(3-2*t)
def normals(v,f):
 corners=v[f]
 faces=np.cross(corners[:,1]-corners[:,0],corners[:,2]-corners[:,0])
 n=np.zeros_like(v)
 for col in f.T:np.add.at(n,col,faces)
 return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
def strains(id,v):
 x,y,z=v.T
 def vec(a,b,c):return np.column_stack(np.broadcast_arrays(a,b,c))
 if id in ('palm1','palm-1'):
  yield 'Contact',vec(.064*x,.105,-.047*z)*smooth((-.16-y)/.78)[:,None]
 if id in ('newgatefore-1','buddhafore-1'):
  yield 'Contact',vec(.065*(x-.128),.132+.036*z,-.065+.07*(z-.83))*smooth((-1.78-y)/1.35)[:,None]
 if id in ('newgatefore-1','buddhafore-1','elbow1','elbow-1'):
  yield 'Forearm',vec(.092*x,.046*(1+y),.092*z)*np.exp(-((y+.91)/.58)**2)[:,None]
 if id in ('newgate-1','buddha-1','shoulder1','shoulder-1','newgate1','buddha1'):
  yield 'Shoulder',vec(.086*x,.063*(y+.92),.114*z)*np.exp(-((y+.92)/.66)**2)[:,None]
 if id.startswith('thigh'):
  yield 'Brace',vec(.045*x,.028*(y+.92),.06*z)*np.exp(-((y+.92)/.66)**2)[:,None]
 cloth=np.zeros(len(x),bool)
 if id=='newgatechest':
  # Four disconnected front/back cape panels of the bind157 chest.
  for i in (756,852,2726,2822):cloth[i:i+96]=True
  assert y[cloth].min()<-3 and z[cloth].min()<-4
 if id in ('spine','newgatechest','buddhachest'):
  skin=(~cloth)*smooth((z+.26)/1.2)*smooth((3.95-y)/.78)*smooth((3.03-abs(x))/.88)
  yield 'Ribs',vec(.032*x,-.052,-.122)*((.83+.16*np.tanh(x if id=='spine' else -x))*skin*np.exp(-((y-2.42)/.86)**2))[:,None]
  yield 'Core',vec(.045*x,-.088,.064*z)*(skin*np.exp(-((y-.82)/.91)**2)*smooth((y+.56)/.95))[:,None]
 if id in ('cloak','newgatechest'):
  teach=id=='cloak'
  r=smooth((.24-y)/6.15) if teach else smooth((3.34-y)/6.8)*cloth
  curl=np.sin(1.65*x+.45*y)
  yield 'Cape',vec(.094*x,.21+.074*curl,.69+.12*curl)*(r*(1-.56*r))[:,None]
  yield 'Hem',vec(.044*x+.17*curl,.41+.14*curl,-.64+.18*curl)*(r*r)[:,None]
def bake(name,body,verts,bits,meta,frame,mat,hit,unpack):
 if name not in ('Teach','Newgate','Sengoku'):return
 body.shape_key_add(name='Basis',from_mix=False)
 tracks={}
 for j,n,off,label in meta:
  b=bits[j];id=label.split('.')[-1]
  v=unpack(b['p'],'<f4').reshape(-1,3)
  for region,d in strains(id,v):
   if id in ('elbow-1','shoulder-1','newgate1','buddha1'):d*=.43
   if name=='Sengoku':d*=.63
   delta,parts=tracks.setdefault(region,(np.zeros_like(verts),{}))
   local=d@(frame@mat(j))[:3,:3].T
   delta[off:off+n]=local[:,[0,2,1]]*[1,-1,1]
   f=unpack(b['i'],'<u4').reshape(-1,3)
   dn=normals(v+d,f)-normals(v,f)
   scale=abs(d).max()/127
   pack=np.rint(np.clip(np.column_stack((d/scale,dn*63)), -127,127)).astype('i1')
   parts[id]=[float(scale),base64.b64encode(pack.tobytes()).decode()]
 out[name]={}
 for region,(delta,parts) in tracks.items():
  key=body.shape_key_add(name='Impact.'+region,from_mix=False)
  key.data.foreach_set('co',np.asarray(verts+delta,dtype='f4').ravel())
  key.slider_min=-1
  lag,w,k=waves[region]
  speed={'Teach':.94,'Sengoku':1.12,'Newgate':1}[name]
  peak=math.atan(w/k)/w
  def pulse(t):return math.exp(-k*t)*math.sin(w*t)
  last=42-hit
  for i in range(4*last+1):
   t=max(0,(i/120-lag)*speed)
   key.value=pulse(t)/pulse(peak)*float(smooth((4*last-i)/15))
   key.keyframe_insert('value',frame=hit+i/4)
  curve=body.data.shape_keys.animation_data.action.fcurves.find(key.path_from_id('value'))
  for pt in curve.keyframe_points:pt.interpolation='LINEAR'
  values=[round(curve.evaluate(hit+i/4),5) for i in range(4*last+1)]
  assert values[0]==values[-1]==0 and max(values)>.94 and min(values)<0
  out[name][region]=[values,parts]
def save():
 with gzip.GzipFile('impact159.gz','wb',mtime=0) as f:f.write(json.dumps(out,separators=(',',':')).encode())
