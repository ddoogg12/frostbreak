"""Blender 4.5 Cloth, pinned mantle in chest space. Export evaluated collision-aware surfaces."""
import bpy,sys,json,math,os,struct
from mathutils import Vector as V
from math import sin,pi
tag=sys.argv[-1];red=tag.startswith('red')
source=json.load(open(tag+'.json'))
def vec(a):return V((a[0],-a[2],a[1]))
grid=list(map(vec,source['grid']))
path=[[vec(a) for a in row] for row in source['path']]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.render.fps=30;pre=24;sc.frame_end=pre+len(path)
sc.gravity=(0,2.8,-9.81)
mesh=bpy.data.meshes.new('Cape cage')
mesh.from_pydata(grid,[],[(k,k+1,k+20,k+19) for k in range(228) if k%19!=18]);mesh.update()
o=bpy.data.objects.new('Pinned mantle '+tag,mesh);sc.collection.objects.link(o)
pins=o.vertex_groups.new(name='Shoulder seam')
for r,w in enumerate([1,.88,.38,.09]):pins.add(list(range(r*19,r*19+19)),w,'REPLACE')
mod=o.modifiers.new('Mantle inertia','CLOTH')
m=mod.settings;m.quality=7;m.mass=.18;m.air_damping=2.4;m.vertex_group_mass=pins.name;m.pin_stiffness=1
m.tension_stiffness=39;m.compression_stiffness=28;m.shear_stiffness=18;m.bending_stiffness=.065
m.tension_damping=7;m.compression_damping=7;m.shear_damping=5;m.bending_damping=.55
col=mod.collision_settings;col.use_collision=True;col.collision_quality=4;col.distance_min=.013;col.use_self_collision=True;col.self_distance_min=.013;col.self_friction=3
mod.point_cache.frame_start=1;mod.point_cache.frame_end=sc.frame_end
def collider(name,radii):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8)
 b=bpy.context.object;b.name=name;b.scale=radii
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 b.modifiers.new('Body contact','COLLISION')
 b.collision.thickness_outer=.014;b.collision.cloth_friction=4
 return b
torso=collider('Thorax',(.302,.195,.345) if red else (.226,.15,.313))
hip=collider('Pelvis',(.245,.18,.219) if red else (.192,.144,.182))
limbs=[collider(n,(w,w,l)) for n,w,l in [('Thigh L',.115,.286),('Thigh R',.115,.286),('Arm L',.086,.191),('Arm R',.086,.191)]]
def avg(i,j,k):
 return sum((path[min(len(path)-1,max(0,i+n))][j]*(k+1-abs(n)) for n in range(-k,k+1)),V())/((k+1)**2)
def place(b,p,f):
 b.location=p;b.keyframe_insert('location',frame=f)
for i in range(-pre,len(path)):
 f=i+pre+1
 # Remove stage flight and camera-scale teleports. Retain the local acceleration of each hit.
 v=avg(i,0,2)-avg(i,0,13)
 offset=V((.16*math.tanh(v.x*1.8),.32*math.tanh(v.y*1.36),.42*math.tanh(v.z*.96)))
 # Release the trailing edge into the wake when the body recoils.
 age=i/30-(72.23 if len(path)>1000 else 65.23-51)
 if red and 0<age<1.16:
  def smooth(a,b):
   t=max(0,min(1,(age-a)/(b-a)));return t*t*(3-2*t)
  offset.y+=.39*(smooth(.006,.195)-smooth(.23,.67))-.12*(smooth(.47,.67)-smooth(.73,1.15))
  offset.z+=.24*(smooth(.015,.19)-smooth(.23,.68))
 offset.y+=.036*sin(i*.186)+.024*sin(i*.47)
 place(o,offset,f)
 place(torso,offset+V((0,0,1.421 if red else 1.49)),f)
 place(hip,offset+avg(i,1,2),f)
 for j,b in enumerate(limbs):
  a=avg(i,2+2*j,2);c=avg(i,3+2*j,2)
  place(b,offset+(a+c)*.5,f)
  b.rotation_mode='QUATERNION';b.rotation_quaternion=(c-a).to_track_quat('Z','Y');b.keyframe_insert('rotation_quaternion',frame=f)
sc.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(tag+'.blend'),compress=True)
deps=bpy.context.evaluated_depsgraph_get()
with open(tag+'.bin','wb') as out:
 for f in range(1,sc.frame_end+1):
  sc.frame_set(f)
  ev=o.evaluated_get(deps)
  if f<=pre:continue
  data=[]
  for vert in ev.data.vertices:
   x,y,z=vert.co
   if max(abs(x),abs(y),abs(z))>4:raise ValueError((f,vert.co))
   data.extend(round(t*8000) for t in ((-y,z,-x) if red else (x,z,-y)))
  out.write(struct.pack('<741h',*data))
  if f%100==0:print(tag,f,flush=True)
print('DONE',tag,flush=True)
