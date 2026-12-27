"""Blender 4.5. Shape keys on V77 in bind space. Two waves per surface."""
import bpy,os,json,math,struct,base64
from mathutils import Vector
from math import exp,sin
def G(x,w):return exp(-(x/w)**2)
def S(x,a,b):
 u=max(0,min(1,(x-a)/(b-a)));return u*u*(3-2*u)
# Peak, elastic return, secondary crest, rest (frames after contact).
curves=[(2,7,11,17),(4,10,15,21),(5,12,18,27),(8,16,23,32),(10,19,27,39),(15,25,35,47)]
def shape(co,n,red):
 x,y,z=co.x,co.z,-co.y
 l,f=(z,x) if red else (x,z)
 a=abs(l)
 if n in ('Face','sculpted'):
  h=y-(1.888 if red else 1.991)
  mask=S(f,.008,.088)*(1-S(h,-.042,-.01))
  chin=mask*G(l-.009,.064)*G(h+.120,.031)
  cheek=mask*G(a-.071,.034)*G(h+.066,.041)
  w=.005*cheek*l/.08;up=.017*chin+.005*cheek;front=-.013*chin+.004*cheek
  delay=S(h,-.114,-.054)
 elif n in ('windCape','Coat'):
  free=S(1.73-y,.04,.86)
  ripple=sin(20*l+6*y)
  w=.053*l*free;up=free*(.054+.018*ripple)
  front=free*(.081+.033*ripple);delay=S(1.7-y,0,1.22)
 else:
  shoulder=G(a-.25,.15)*G(y-1.59,.19)
  torso=G(y-1.51,.196)*G(l,.205)*S(f,-.01,.136)
  bicep=G(a-.317,.084)*G(y-(1.61 if red else 1.37),.17)*(1-S(f,.49,.78))
  w=(.011*shoulder+.009*bicep)*l/.32
  up=.009*shoulder-.008*torso+.004*bicep*sin(y*59)
  front=-.031*torso+.008*shoulder+.009*bicep
  delay=S(a,.09,.32)
 return Vector((front,-w,up) if red else (w,-front,up)),delay
out={'meshes':{},'curves':{}}
for red,who in enumerate(['Kuzan','Akainu']):
 bpy.ops.wm.open_mainfile(filepath=os.path.abspath(who+'77.blend'))
 sc=bpy.context.scene;sc.frame_set(1)
 keys={}
 for o in sc.objects:
  if o.type!='MESH':continue
  n={'Mesh_0':'sculpted','Mesh_40':'windCape','Face.001':'Face','Fabric.001':'Fabric','Coat.001':'Coat'}.get(o.name,o.name.replace('.','').replace(' ','_'))
  if n not in ('Face','Fabric','Coat','sculpted','windCape','SleeveL','SleeveR','Chest_part_32','Chest_part_33','Chest_part_34','Chest_part_57'):continue
  group=0 if n in ('Face','sculpted') else 2 if n in ('windCape','Coat') else 1
  raw=bytearray();scale=[.02,.04,.12][group]
  pair=[]
  for k in [group*2,group*2+1]:
   key=o.shape_key_add(name='Impact78_'+['Chin','Cheek','Core','Shoulder','Mantle','Hem'][k],from_mix=False)
   key.slider_min=-1
   peak,bounce,echo,end=curves[k]
   for frame,value in [(0,0),(peak,1),(bounce,-.23 if k<4 else -.46),(echo,.09 if k<4 else .19),(end,0)]:
    key.value=value;key.keyframe_insert(data_path='value',frame=frame+1)
   pair.append(key);keys[k]=key
  for i,v in enumerate(o.data.vertices):
   delta,delay=shape(v.co,n,red)
   if delta.length<scale/240:continue
   pair[0].data[i].co+=delta*(1-delay);pair[1].data[i].co+=delta*delay
   q=[round(127*x/scale) for x in (delta.x,delta.z,-delta.y)]
   raw.extend(struct.pack('<H3bB',i,*q,round(delay*255)))
  print(who,n,len(raw)//6)
  out['meshes'][n]=[len(o.data.vertices),group,scale,base64.b64encode(raw).decode()]
 for k in keys:out['curves'][k]=[]
 for frame in range(49):
  sc.frame_set(frame+1)
  for k,v in keys.items():out['curves'][k].append(round(v.value,5))
 sc.frame_set(3 if red else 6)
 bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(who+'78.blend'),compress=True)
json.dump(out,open('impact78.json','w'),separators=(',',':'))
