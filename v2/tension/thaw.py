"""Blender 4.5. Coupled surface enthalpy and drag pass from FLIP + Bullet, then vapor bake."""
import bpy, numpy as np, json,base64,gzip,struct,tempfile
from pathlib import Path
from mathutils.kdtree import KDTree
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.render.fps=30;sc.frame_end=28
data=json.loads(Path('glacier55.json').read_text())
cells=data['cells']
pose=np.frombuffer(base64.b64decode(data['poses']),'<i2').reshape(-1,len(cells),7).astype(float)
ids=np.repeat(np.arange(len(cells)),[len(c[1]) for c in cells])
v=np.vstack([c[1] for c in cells])*.159
radius=np.maximum(.05,np.linalg.norm(v,axis=1))
def smooth(t):
 t=np.clip(t,0,1);return t*t*(3-2*t)
def ice(t,depth):
 f=t*31+2.2;i=int(f);a=pose[i]+(pose[i+1]-pose[i])*(f-i)
 q=a[:,3:];q/=np.linalg.norm(q,axis=1)[:,None]
 xyz=q[ids,:3];w=q[ids,3:]
 r=v*(1-np.minimum(depth/radius,.78))[:,None]
 rotated=r+2*np.cross(xyz,np.cross(xyz,r)+w*r)
 return rotated*(1-.53*smooth((t-.19)/1.29))+a[ids,:3]*.159/64+[9.23,3.34,-1.27]
buf=gzip.decompress(Path('cast.gz').read_bytes());offset=0;frames=[];faces=[]
for i in range(88):
 n,m=struct.unpack_from('<HH',buf,offset);offset+=4
 p=np.frombuffer(buf,'<i2',3*n,offset).reshape(-1,3)
 offset+=9*n+6*m+n%2
 if i>=52:
  frames.append(p/4800)
  faces.append(np.frombuffer(buf,'<u2',3*m,offset-3*n-n%2-6*m))
# Joules per kg. -12 C ice, ambient-pressure water. The time gain is for the ride.
fusion=2100*12+334000
steam=fusion+4180*100+2256000
gain=165
density=917
depth=np.zeros(len(v));melt=[];emit=[];emission=[]
# A thin active basalt layer exchanging heat with the moving ice surface.
# State: specific enthalpy above solidus, fragment damage and lag from viscosity.
# SI units with a cinematic time multiplier. Equal reference patch areas.
solidus=880.;liquidus=1130.;cp=1200.;latent=390000.
liquid_H=latent+(liquidus-solidus)*cp
hot_H=liquid_H+cp*50
mass=2600*.023
coating=bytearray(sum(map(len,frames[:3]))*5)
def nearest(a,b):
 tree=KDTree(len(a))
 for j,x in enumerate(a):tree.insert(Vector(x),j)
 tree.balance()
 return np.array([tree.find(Vector(x))[1:] for x in b]).T
def average(a):
 return np.bincount(tri,weights=a[nextVertex],minlength=len(a))/weights
for k in range(33):
 t=k/30;point=ice(t,depth)
 rest=frames[k+3]
 tri=faces[k+3].astype(int);nextVertex=np.roll(tri.reshape(-1,3),1,axis=1).ravel()
 weights=np.maximum(1,np.bincount(tri,minlength=len(rest)))
 if not k:
  h=np.full(len(rest),hot_H);damage=np.zeros_like(h);lag=np.zeros_like(rest)
 else:
  idx,r=nearest(prev,rest);idx=idx.astype(int)
  # Transfer across remeshed frames. Liquid from below reheats stressed crust.
  h=h[idx];damage=damage[idx];lag=lag[idx]
  h+=.19*(average(h)-h)+(.016+.14*damage)*(hot_H-h)
  # Wet steam entrained from previous steps cools even detached jets.
  mist=min(1.,np.mean(emit[-6:])/450.)
  h-=mist*45000*np.clip((h+solidus*cp)/(hot_H+solidus*cp),0,1)/(1+.9*damage)
  drive=rest-prev[idx]
  lag=lag*.84-drive*(1-np.clip(h/liquid_H,0,1))[:,None]*.47
  lag=np.clip(lag,-.15,.15)
  lag=np.stack([.5*x+.5*average(x) for x in lag.T],1)
 prev=rest
 lava=(rest+lag)*[1.85,1.72,1.85]*smooth((t+.048)/.096)
 c=np.cos(-.047);s=np.sin(-.047)
 lava=lava@np.array([[c,0,-s],[0,1,0],[s,0,c]])+[2.42,2.8-8*smooth((t-.85)/.39),.33]
 near=np.flatnonzero(((point>lava.min(0)-.55)&(point<lava.max(0)+.55)).all(1))
 j,dist=nearest(lava,point[near]);j=j.astype(int)
 # Four explicit exchange substeps. Withdraw exactly the heat received by the ice.
 gas=np.zeros(len(v))
 for step in range(4):
  fraction=np.clip(h/liquid_H,0,1)
  temp=solidus+fraction*(liquidus-solidus)+(h-fraction*liquid_H)/cp
  R=1+depth[near]*2.4+1.8*(1-fraction[j])
  delta=4600*np.maximum(temp[j],0)*np.exp(-(dist/.29)**2)*gain/(120*R)
  requested=np.bincount(j,weights=delta,minlength=len(h))
  available=mass*np.maximum(0,h+cp*solidus)
  delta*=np.minimum(1,available/np.maximum(requested,1.e-9))[j]
  removed=np.bincount(j,weights=delta,minlength=len(h))
  assert np.isclose(removed.sum(),delta.sum())
  h-=removed/mass
  steamMass=delta*.36/steam
  gas[near]+=steamMass
  depth[near]=np.minimum(.78*radius[near],depth[near]+(delta*.64/fusion+steamMass)/density)
 crust=1-np.clip(h/liquid_H,0,1)
 stress=np.abs(average(h)-h)/liquid_H+np.linalg.norm(lag,axis=1)*1.8
 damage=np.clip(damage*.94+np.maximum(stress-.055,0)*crust*1.65,0,1)
 shell=np.stack([.62*crust+.38*average(crust),damage],1)
 coating.extend(np.column_stack((shell*255,128+lag*800)).round().clip(0,255).astype('u1').tobytes())
 if k%6==0:print('CRUST',k,(crust>.35).sum(),damage.max(),abs(lag).max(),flush=True)
 melt.append(np.uint8(np.rint(depth/radius*255)))
 emit.append(gas.sum())
 if k<10:emission.append((point,gas))
Path('crust.gz').write_bytes(gzip.compress(bytes(coating),mtime=0))
print('MELT',len(v),np.sum(depth>.01),depth.max(),'VAPOR',np.round(emit,1),flush=True)
Path('thaw.gz').write_bytes(gzip.compress(np.stack(melt).tobytes(),mtime=0))
# Distribute the three inlets at the energy-weighted centers of the hot ice.
P=np.vstack([p for p,g in emission]);W=np.concatenate([g for p,g in emission])
assert W.sum()>0
def context():
 bpy.context.view_layer.update();return bpy.context.object
for i,(lo,hi) in enumerate([(-100,-.42),(-.42,.73),(.73,100)]):
 mask=(P[:,2]>=lo)&(P[:,2]<hi)
 x,y,z=np.average(P[mask],axis=0,weights=W[mask])
 print('SOURCE',i,x,y,z,flush=True)
 bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=.83,location=(x-2.42,.33-z,y-2.8-4.2))
 m=context().modifiers.new('Flash evaporation','FLUID');m.fluid_type='FLOW';context()
 flow=m.flow_settings;flow.flow_type='SMOKE';flow.flow_behavior='INFLOW';flow.temperature=2
 flow.use_initial_velocity=True;flow.velocity_coord=((i-1)*3.1,1.1-i*2.8,10+2*i);flow.velocity_normal=2.7
 for k,e in enumerate(emit[:16]):
  flow.density=float(np.clip(e/max(emit)*1.2,0,1));flow.keyframe_insert('density',frame=k+1)
 flow.use_inflow=True;flow.keyframe_insert('use_inflow',frame=16);flow.use_inflow=False;flow.keyframe_insert('use_inflow',frame=17)
bpy.ops.object.effector_add(type='TURBULENCE',location=(0,0,-2))
context().field.strength=5;context().field.size=1.2
bpy.ops.mesh.primitive_cube_add(size=16)
cube=context();m=cube.modifiers.new('Rising vapor','FLUID');m.fluid_type='DOMAIN';context()
d=m.domain_settings;d.domain_type='GAS';d.resolution_max=52;d.cache_type='REPLAY'
d.cache_directory=tempfile.mkdtemp(prefix='thaw-');d.cache_data_format='UNI';d.cache_frame_end=28
d.vorticity=1.1;d.time_scale=.86;d.use_adaptive_domain=False
for side in ['front','back','left','right','top','bottom']:setattr(d,'use_collision_border_'+side,False)
out=[]
for k in range(1,29):
 sc.frame_set(k);context()
 e=cube.evaluated_get(bpy.context.evaluated_depsgraph_get()).modifiers[0].domain_settings
 a=np.asarray(e.density_grid,dtype='f').reshape((52,)*3)
 if not k%2:
  print('density',k,a.max(),(a>.01).sum(),flush=True)
  out.append(np.uint8(np.clip(np.sqrt(a)*255,0,255)))
assert out[5].max()>0
Path('boiloff.gz').write_bytes(gzip.compress(np.stack(out).tobytes(),mtime=0))
