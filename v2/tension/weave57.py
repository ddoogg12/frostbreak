"""Blender 4.5 Cloth. Body-relative tailoring cages at 20 Hz."""
import bpy,json,sys,os,math,struct
from math import sin,cos,pi,tanh,exp
from mathutils import Vector as V,Quaternion as Q
name,mode=sys.argv[-2:];red=name=='fire';arm=mode=='arms';tag=name+mode+'57'
drive=json.load(open(name+'57.json'))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;pre=20;sc.render.fps=20;sc.frame_end=1621
sc.gravity=(0,0,-4.2 if arm else -9.81)
N=10
hits=[(7.04,.52),(11.54,.58),(17.77,1),(21.4,.53),(24.54,.55),(33.99,.42),(35.42,.55),(37.88,.4),(40.17,.47),(45.3,.46),(53.35,1),(57.36,.9),(60.03,.65),(61.22,.83),(62.38,.92),(64.03,1),(67.37,.44),(67.93,.49),(68.49,.46),(70.56,.66),(71.18,.55),(72.23,1),(73.86,.52),(75.27,.5),(78.18,1),(79.04,.91)]
def smooth(x):
 x=max(0,min(1,x));return x*x*(3-2*x)
def mean(t,j,w):
 k=round(t*30)
 return sum(drive[min(2400,max(0,k+i))][j]*(w+1-abs(i)) for i in range(-w,w+1))/(w+1)**2
def key(obj,field,v,f):
 setattr(obj,field,v);obj.keyframe_insert(data_path=field,frame=f)
def body(n,scale):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8)
 o=bpy.context.object;o.name=n;o.scale=scale
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 o.modifiers.new('Lining contact','COLLISION');o.collision.thickness_outer=.004;o.collision.cloth_friction=4
 return o
def cloth(n,points,weights,link=None):
 mesh=bpy.data.meshes.new(n)
 faces=[(r*N+c,r*N+(c+1)%N,(r+1)*N+(c+1)%N,(r+1)*N+c) for r in range(len(weights)-1) for c in range(N)]
 mesh.from_pydata(points,[],faces);mesh.update()
 o=bpy.data.objects.new(n,mesh);sc.collection.objects.link(o)
 pins=o.vertex_groups.new(name='Stitches')
 for r,w in enumerate(weights):pins.add(list(range(r*N,(r+1)*N)),w,'REPLACE')
 if link:
  group=o.vertex_groups.new(name='Elbow')
  for r in range(len(weights)):group.add(list(range(r*N,(r+1)*N)),smooth((r-6)/4),'REPLACE')
  h=o.modifiers.new('Bend at elbow','HOOK');h.object=link;h.vertex_group=group.name;h.falloff_type='NONE'
  h.matrix_inverse.identity()
 mod=o.modifiers.new('Fabric','CLOTH')
 m=mod.settings;m.quality=6;m.mass=.19 if arm else .13;m.air_damping=2.4
 m.vertex_group_mass=pins.name;m.pin_stiffness=1
 m.tension_stiffness=36;m.compression_stiffness=18;m.shear_stiffness=12;m.bending_stiffness=.038 if arm else .07
 m.tension_damping=6;m.compression_damping=5;m.shear_damping=5;m.bending_damping=.6
 c=mod.collision_settings;c.use_collision=True;c.distance_min=.004;c.collision_quality=3;c.use_self_collision=True;c.self_distance_min=.006
 mod.point_cache.frame_start=1;mod.point_cache.frame_end=sc.frame_end
 return o
def wind():
 bpy.ops.object.effector_add(type='WIND',location=(0,-3,0),rotation=(-pi/2,0,0))
 w=bpy.context.object;w.name='Pressure wave';w.field.flow=1
 return w
w=wind()
items=[]
for j in range(2 if arm else 3):
 hem=j==2
 center=V(((j-1)*2,0,0))
 n='Jacket hem' if hem else ('Left' if not j else 'Right')+(' sleeve' if arm else ' loose coat sleeve')
 length=(.71 if red else .58) if arm else (.32 if hem else .74)
 rad=(.107 if red else .068) if arm else ((.262 if red else .192) if hem else .105)
 R=17 if arm else 7
 points=[]
 for r in range(R):
  a=r/(R-1)
  for c in range(N):
   u=2*pi*c/N;rho=rad*(1+.036*sin(2*u+1.7*r)+(.065*sin(pi*a) if arm else .09*a))
   points.append(tuple(V((rho*cos(u),rho*sin(u)*(.68 if hem else 1),length*((.5 if arm else 0)-a)))))
 if arm:
  bend=bpy.data.objects.new(n+' flex',None);sc.collection.objects.link(bend)
  # Parent hook and mesh to the same moving origin so only flex affects pins.
  frame=bpy.data.objects.new(n+' mount',None);sc.collection.objects.link(frame)
  bend.parent=frame
  o=cloth(n,points,[1,.94,.6,.35,.25,.19,.15,.12,.12,.12,.15,.2,.25,.36,.57,.93,1],bend)
  o.parent=frame
  top=body(n+' biceps',(rad*.79,rad*.79,length*.32));top.parent=frame;top.location.z=length*.244
  low=body(n+' forearm',(rad*.745,rad*.745,length*.31));low.parent=bend;low.location.z=-length*.245
  items.append((frame,bend,o,center,length))
 else:
  o=cloth(n,points,[1,.88,.58,.31,.14,.06,0] if hem else [1,.78,.32,.08,0,0,0])
  inner=body(n+' lining',(rad*.88,rad*(.58 if hem else .88),length*(.68 if hem else .25)))
  inner.parent=o;inner.location.z=-length*(.29 if hem else .13)
  items.append((o,None,o,center,length))
angles=[]
for f in range(1,sc.frame_end+1):
 t=(f-pre-1)/20
 shock=sum(s*exp(-((t-h-.056)/.068)**2) for h,s in hits)
 key(w.field,'strength',36+16*sin(4.7*t)+(1550 if arm else 3200)*shock,f)
 row=[]
 for j,(frame,bend,o,center,L) in enumerate(items):
  b=3+j*3 if arm else 0
  y=tanh((mean(t,b+1,1)-mean(t,b+1,8))*2.4)
  x=tanh((mean(t,b+2,1)-mean(t,b+2,8))*2.4)
  shift=V((.043*x,-.058*shock+.038*x,.072*y))*(1 if arm else 2.1)
  key(frame,'location',center+shift,f)
  if arm:
   angle=.1+1.72*tanh(mean(t,b,2)/1.95)*smooth((f-1)/14)
   key(bend,'rotation_euler',(angle,0,0),f);row.append(angle)
 angles.append(row)
sc.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(tag+'.blend'),compress=True)
deps=bpy.context.evaluated_depsgraph_get()
with open(tag+'.bin','wb') as out:
 for f in range(1,sc.frame_end+1):
  sc.frame_set(f)
  if f<=pre:continue
  for j,(_,bend,o,_,L) in enumerate(items):
   vs=o.evaluated_get(deps).data.vertices
   a=[]
   for k,v in enumerate(vs):
    p=v.co.copy();r=k//N
    if arm:
     p=Q((1,0,0),-angles[f-1][j]*smooth((r-6)/4))@p
    if p.length>2:raise ValueError((tag,f,k,p))
    a.extend(p)
   out.write(struct.pack('<%df'%len(a),*a))
  if f%300==0:print(tag,f,flush=True)
print('Done',tag,flush=True)
