"""Sculpt V66 rigs and export sparse local displacements in glTF axis order."""
import bpy,os,json,base64,struct,math
from math import exp,sin,cos
from mathutils import Vector
def g(x,w):return exp(-(x/w)**2)
def s(x,a,b):
 u=max(0,min(1,(x-a)/(b-a)));return u*u*(3-2*u)
def sculpt(co,name,red):
 x,y,z=co.x,co.z,-co.y
 l,f=(z,x) if red else (x,z)
 a=abs(l);sided=1 if l>0 else -1
 def v(width=0,height=0,front=0):
  u=width*sided
  return Vector((front,-u,height) if red else (u,-front,height))
 zero=Vector()
 if name in ('Face','sculpted'):
  eye=1.888 if red else 1.991
  h=y-eye
  mask=s(f,.025,.108)*(1-s(a,.102,.14))*(1-s(h,.035,.068))
  cheek=mask*g(a-(.068 if red else .05),.032)*g(h+.033,.024)
  hinge=g(a-(.087 if red else .072),.028)*g(h+.084,.039)*s(f,-.04,.068)
  chin=g(a,.055)*g(h+.121,.026)*mask
  lip=g(a-.034,.022)*g(h+.075,.015)*mask
  brow=mask*g(a-.038,.038)*g(h-.017,.014)
  socket=mask*g(a-.043,.032)*g(h,.009)
  tendon=g(a-.061,.029)*g(y-1.739,.088)*s(f,.006,.078)
  base=v(.005*cheek+(.008 if red else -.004)*hinge+.007*tendon,.002*cheek+.003*chin,-.002*socket+.004*brow+.004*chin+.005*cheek+.004*tendon)
  load=v(.005*hinge+.009*tendon,.003*cheek-(.005 if red else .003)*brow,.005*hinge+.003*brow+.008*tendon)
  fire=v(.003*cheek-.002*lip,.004*cheek+.002*lip*(1+l*8)-.005*chin,.003*lip+.002*cheek-.002*chin)
  return base,load,fire
 if name.startswith('Head_part'):
  return v(-l*l*.88,-.002*g(y-1.93,.012),-.003*g(y-1.936,.019)),zero,zero
 if name=='ringlets0':
  edge=s(a,.068,.15)
  return v(.008*edge*sin(87*y+14*l),.01*edge*sin(36*l+32*f),.006*sin(50*y+16*l)),zero,zero
 if name in ('windCape','Coat'):
  loose=s(1.69-y,0,.85);phase=17*l+2*y
  return v(.01*loose,0,.023*loose*sin(phase)),zero,v(.015*loose,.017*loose,-.03*loose*cos(phase))
 if name.startswith('Hand'):
  return v((a-.307)*.057,0,(f-.16)*.081),zero,v((a-.307)*.084,.004*g(y-1,.04),-.006*g(y-1,.035))
 if name=='Lava':
  return v((a-.31)*.15,(y-1.61)*.14),v((a-.31)*.14,(y-1.61)*.14),v((a-.31)*.17,(y-1.61)*.19)
 if red and a>.255 and y>1.28:
  biceps=g(f-.41,.16);fore=g(f-.71,.145)
  weight=s(a,.255,.31)*(.2+biceps+.65*fore)
  def pump(k):return v((a-.32)*k*weight,(y-1.60)*k*weight)
  return pump(.087),pump(.11),pump(.065)
 if y<1.16 and (red or name=='TrousersR'):
  thigh=g(y-.89,.19);calf=g(y-.37,.15)
  r=(a-.113)*(.12*thigh+.11*calf)
  wrinkle=.004*sin(86*y+12*l)*g(y-.55,.092)
  return v(r+wrinkle,0,(f-.01)*.079*(calf+thigh)+wrinkle),v(.47*r,0,.006*thigh),v(wrinkle,0,-.007*calf)
 if name.startswith('Sleeve'):
  upper=g(y-1.55,.116);lower=g(y-1.31,.107)
  center=.287 if l>0 else .318
  def arm(k):
   r=(a-center)*k;w=(f-.051)*k
   return v(r,0,w)
  return arm(.14*upper+.086*lower),arm(.19*upper+.045*lower),arm(.036*upper+.154*lower)
 neck=g(y-1.79,.079)*g(a-.061,.058)
 pec=g(y-1.566,.104)*g(a-.11,.13)
 deltoid=g(a-.225,.088)*g(y-1.64,.107)
 waist=g(y-1.265,.134)
 front=s(f,.01,.125)
 folds=.0035*sin(57*y+19*a)*waist
 return (v(.013*deltoid+.006*neck-.009*waist,.006*deltoid,front*(.018*pec+.008*neck+folds)),
 v(.011*deltoid+.007*neck,.009*deltoid,front*(.017*pec+.006*neck)),
 v(.005*deltoid,.007*pec,front*(.008*pec+2*folds)))
out={}
for red,who in enumerate(['Kuzan','Akainu']):
 bpy.ops.wm.open_mainfile(filepath=os.path.abspath(who+'66.blend'))
 sc=bpy.context.scene;sc.frame_set(1)
 for o in sc.objects:
  if o.type!='MESH':continue
  name={'Mesh_0':'sculpted','Mesh_40':'windCape','Face.001':'Face','Fabric.001':'Fabric','Coat.001':'Coat'}.get(o.name,o.name.replace('.','').replace(' ','_'))
  if name not in ('Face','Fabric','Lava','Coat','sculpted','windCape','TrousersR','SleeveL','SleeveR','Chest_part_32','Chest_part_33','Chest_part_34','Chest_part_57','Head_part_2','Head_part_3','Head_part_4','ringlets0','HandL_part_119','HandR_part_101'):continue
  if not o.data.shape_keys:o.shape_key_add(name='Basis')
  values=[sculpt(v.co,name,red) for v in o.data.vertices]
  raw=[]
  for j,label in enumerate(['Anatomy73','Tension73','Release73']):
   buf=bytearray()
   if j==0:
    for key in o.data.shape_keys.key_blocks:
     for i,v in enumerate(key.data):v.co+=values[i][0]
    key=o.data.shape_keys.key_blocks[0]
    for i,v in enumerate(o.data.vertices):v.co=key.data[i].co.copy()
   else:
    if not any(v[j].length>.00004 for v in values):raw.append('');continue
    key=o.shape_key_add(name=label,from_mix=False)
    for i,v in enumerate(key.data):v.co+=values[i][j]
    for start in [0,61,122,183]:
     for frame,w in [(1,0),(12,.72 if j==1 else .04),(21,1 if j==1 else .27),(29,.43 if j==1 else 1),(44,.14 if j==1 else .41),(61,0)]:
      key.value=w;key.keyframe_insert(data_path='value',frame=start+frame)
   for i,row in enumerate(values):
    d=row[j];q=[round(n*100000) for n in (d.x,d.z,-d.y)]
    if max(map(abs,q))>=4:buf.extend(struct.pack('<H3h',i,*q))
   raw.append(base64.b64encode(buf).decode())
  out[name]=[len(values),*raw]
 sc.frame_set(21)
 bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(who+'73.blend'),compress=True)
json.dump(out,open('form73.json','w'),separators=(',',':'))
print(list(out))
