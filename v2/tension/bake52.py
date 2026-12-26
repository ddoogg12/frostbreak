"""Run in Blender from tension/ after node input52.mjs. Units are metres, Y up in source."""
import bpy,json,os,base64,struct,math
from mathutils import Quaternion as Q,Vector as V
from math import sin,exp,pi,sqrt
tracks=json.load(open('tracks51.json'))
up=V((0,1,0))
convert=Q((1,0,0),pi/2)
def quat(a):return Q((a[-1],*a[:-1])).normalized()
def S(x,a,b):
 x=max(0,min(1,(x-a)/(b-a)));return x*x*(3-2*x)
clips=[('bird',2.14,.15,.41,.25),('spear',1.56,.1,.26,.19),('ice',2.04,.14,.15,.29),
       ('eruption',1.77,.17,.46,.32),('hound',1.85,.14,.36,.22),('meteor',1.31,.16,.17,.24)]
def solve(f,row):
 idx=min(2,f//150);t=f/30-5*idx
 tag,peak,depth,twist,lean=clips[idx+3*red]
 u=t/peak
 loc=[V(a[7:10]) for a in row];rot=[quat(a[10:]) for a in row]
 pos=[V(a[:3]) for a in row];world=[quat(a[3:7]) for a in row]
 def fk(j):
  p=parents[j];world[j]=world[p]@rot[j];pos[j]=pos[p]+world[p]@loc[j]
 def turn(j,*pairs):
  fk(j)
  for axis,val in pairs:world[j]=Q(axis,val)@world[j]
  rot[j]=world[parents[j]].inverted()@world[j]
 def sample(channel,delay=0):
  x=u-delay
  z=min(59.999,max(0,60*(.62*x/.79 if x<.79 else .62+.38*S(x,.79,1.06))))
  i=int(z);a=tracks[tag];return a[i][channel]+(z-i)*(a[i+1][channel]-a[i][channel])
 # A continuous weight transfer across the previous release and next anticipation.
 time=f/30
 bridge=sum(sin(pi*S(time,k-1.33,k+.62))**2 for k in (5,10))
 w=S(u,0,.2)*(1-S(t,peak+.055,peak+1.53))
 after=max(0,t-peak)
 echo=sin(16*after)*exp(-5*after)
 def load(d):return S(u-d,.025,.65)-S(u-d,.705,.98)
 def drive(d):return S(u-d,.72,1.01)
 def torsion(d):return twist*(drive(d)*.7-load(d))+.23*sample(7,d)
 forward=V((1,0,0) if red else (0,0,1));right=up.cross(forward)
 bend=lean*(load(.02)*.57+drive(.02)+.16*echo)-.23*sample(0)
 settle=S(time,0,.55)*(1-S(time,14.4,15))
 delta=forward*(w*(.079*drive(0)-.063*load(0))-.024*bridge)+right*(.043*bridge+.027*w*load(0))
 delta-=up*(depth*w*(load(0)+.24*drive(0))-.04*w*sample(6)+.055*bridge+.009*settle*(1+sin(time*4)))
 loc[1]+=world[0].inverted()@delta
 turn(1,(up,.59*w*torsion(-.045)-.095*bridge),(right,.27*w*bend+.034*bridge))
 turn(2,(up,w*(.41*torsion(.012)+.055*echo)-.063*bridge),(right,.73*w*bend+.068*bridge+.012*settle*sin(time*4)),(forward,w*(.12*sample(7)+.058*load(.02))))
 turn(3,(up,-.36*w*torsion(.01)+.05*bridge),(right,-.31*w*bend))
 turn(4,(up,-.4*w*torsion(.018)+.06*bridge),(right,-w*(.4*bend+.21*sample(1))-.06*bridge))
 for side,j in enumerate([5,12]):
  sign=side*2-1;both=tag in ('ice','meteor')
  lock=w*(1-.86*drive(.01) if side and tag in ('eruption','bird') else 1)
  turn(j,(up,sign*((.13 if side else .085)*w*(drive(0)-load(0))-.055*bridge)))
  turn(j+1,(right,lock*(-.42*sample(2+side,.02)+(.27 if side or both else -.18)*load(.022)+(.14 if tag=='ice' else -.22 if tag=='meteor' else 0)*drive(.01))+.075*sign*bridge),(forward,sign*(w*(.08*sample(7)+(.16 if both else .084)*load(.02))+.057*bridge)))
  turn(j+2,(right,lock*(-.32*sample(4+side,.046)-(.19 if side else .105)*load(.047)+.09*echo)-.14*bridge))
  turn(j+3,(right,lock*(.09*load(.064)-.085*drive(.042)+.055*echo)))
  # Two-link solve to the animated foot, with the knee pole taken from the source pose.
  a,b,c=j+4,j+5,j+6
  target=pos[c].copy();foot=world[c].copy()
  pole=pos[b]-pos[a];axis=(target-pos[a]).normalized()
  pole-=axis*pole.dot(axis)
  pole+=.044*(forward-right*(sign*.19))
  fk(a);fk(b);fk(c)
  d=target-pos[a];axis=d.normalized()
  upper=pos[b]-pos[a];lower=pos[c]-pos[b]
  length=min(d.length,upper.length+lower.length-.0001)
  h=(length**2+upper.length_squared-lower.length_squared)/(2*length)
  v=axis*h+(pole-axis*axis.dot(pole)).normalized()*sqrt(max(0,upper.length_squared-h*h))
  mix=S(delta.length,0,.023)
  def align(i,v0,v1):
   dest=world[parents[i]].inverted()@v0.rotation_difference(v1)@world[i]
   rot[i]=rot[i].slerp(dest,mix);fk(i)
  align(a,upper,v);fk(b);fk(c)
  align(b,pos[c]-pos[b],axis*length-v)
  rot[c]=rot[c].slerp(world[b].inverted()@foot,mix)
 return loc,rot
out={}
for red,(name,path) in enumerate([('Kuzan','../assets/Kuzan.glb'),('Akainu','Caldera.glb')]):
 bpy.ops.wm.read_factory_settings(use_empty=True)
 bpy.ops.import_scene.gltf(filepath=os.path.abspath(path),bone_heuristic='BLENDER')
 arm=next(o for o in bpy.context.scene.objects if o.type=='ARMATURE')
 arm.animation_data_clear()
 sc=bpy.context.scene;sc.render.fps=30;sc.frame_start=1;sc.frame_end=451
 data=json.load(open(name+'52.json'));parents=data['parents'];rest=data['rest']
 bones=[next(b for b in arm.pose.bones if b.name.replace('.','')==n) for n in data['names']]
 offsets=[(convert@quat(r[3:7])).inverted()@(arm.matrix_world@b.bone.matrix_local).to_quaternion() for b,r in zip(bones,rest)]
 base=[quat(r[10:]) for r in rest]
 frames=[solve(i,row) for i,row in enumerate(data['frames'])]
 prev={};encoded=bytearray()
 for f,(loc,rot) in enumerate(frames):
  for i,b in enumerate(bones):
   # Filter the discontinuity across the two five-second clip boundaries.
   radius=max(0,6-min(abs(f-150),abs(f-300))//2)
   if radius:
    q=rot[i];acc=V((0,0,0,0));avg=V();total=0
    for k in range(f-radius,f+radius+1):
     weight=radius+1-abs(k-f);other=frames[k][1][i]
     acc+=V(other)*(weight if q.dot(other)>0 else -weight);avg+=frames[k][0][i]*weight;total+=weight
    q=Q(acc).normalized();p=avg/total
   else:q=rot[i];p=loc[i]
   basis=offsets[i]
   v=basis.inverted()@base[i].inverted()@(p-V(rest[i][7:10]))
   r=(basis.inverted()@base[i].inverted()@q@basis).normalized()
   if i in prev and prev[i].dot(r)<0:r.negate()
   prev[i]=r
   b.rotation_mode='QUATERNION';b.rotation_quaternion=r;b.location=v
   for key in ('location','rotation_quaternion'):b.keyframe_insert(data_path=key,frame=f+1,group=b.name)
 arm.animation_data.action.name=name+' • Linked casts 52'
 # Read evaluated Blender channels back into the original glTF joint coordinate system.
 for f in range(451):
  sc.frame_set(f+1)
  for i,b in enumerate(bones):
   basis=offsets[i]
   q=(base[i]@basis@b.rotation_quaternion@basis.inverted()).normalized()
   p=V(rest[i][7:10])+base[i]@basis@b.location
   encoded.extend(struct.pack('<7h',*[round(x*8000) for x in p],*[round(x*32766) for x in (q.x,q.y,q.z,q.w)]))
 out[name]=dict(names=data['names'],stream=base64.b64encode(encoded).decode())
 sc.frame_set(1);bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'52.blend'),compress=True)
json.dump(out,open('motion52.json','w'),separators=(',',':'))
