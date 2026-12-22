"""Blender 4.5. Run from _project with blender -b --factory-startup -P blender/skeleton.py."""
import os,base64,gzip,json,bpy,numpy as np
import sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import impact159
from mathutils import Vector,Quaternion
bpy.ops.wm.read_factory_settings(use_empty=True)
snapshots=json.load(gzip.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bind157.json.gz')))
scene=bpy.context.scene
scene.render.fps=30
scene.frame_start=1;scene.frame_end=42
profiles={'Ice':(-46,12,37,48,17),'Lava':(-40,9,33,47,15),'Flame':(-9,17,37,49,14),'Quake':(-9,0,4.6,7.6,3.3),'Light':(0,2.16,3.36,4.2,.51),'Marksman':(0,2.23,3.4,4.28,.72),'Phoenix':(0,2.2,3.36,4.2,.62),'Teach':(0,3.58,6.6,8.56,2.5),'Newgate':(0,3.64,6.7,7.7,2.2),'Sengoku':(0,3.64,6.7,7.7,2.2)}
for j in range(5):profiles['Crew'+str(j)]=(0,10.4,16.3,19,4)
for j in range(2):profiles['Extras'+str(j)]=(-1.4,0,1.1,1.59,.46)
for kind in ['Deck','QuakeCrowd','RoadMarine','RoadPirate']:profiles[kind]=(-1.53,0,1.07,1.59,.427)
def unpack(b,dtype):return np.frombuffer(base64.b64decode(b),dtype)
def xyz(v):return Vector((v[0],-v[2],v[1]))
# action, lead side, crouch, yaw, carry, lateral shift, extension, follow, drop, hit
style={
 'Ice':('Sweep',1,.56,1.18,.8,1.12,.73,.81,11,18),
 'Lava':('Drive',-1,1.21,1.24,1.36,.81,1.18,1.21,13,18),
 'Flame':('Hook',1,.8,1.65,.85,1.31,1.32,.82,10,15),
 'Light':('SnapKick',-1,.6,1.37,.54,1.32,.49,.71,9,13),
 'Phoenix':('WingCounter',1,.78,.85,1.11,.81,1.4,1.19,10,16),
 'Marksman':('RifleBrace',-1,.46,.54,.55,.49,.42,.73,11,16),
 'Teach':('AnchorAndPull',1,1.48,1.22,1.16,1.43,1.24,1.54,15,20),
 'Newgate':('SeismicCross',-1,1.28,1.62,1.55,1.09,1.5,1.31,14,19),
 'Quake':('PolearmSweep',-1,1.14,1.79,1.13,1.54,1.13,1.17,12,19),
 'Sengoku':('PalmShock',-1,1.18,.62,1.08,.52,1.38,1.33,13,19)
}
def run(name,prof,slot):
 ground,hip,shoulder,eye,width=prof
 H=eye-ground
 extra=name.startswith('Extras')
 crew=name.startswith('Crew')
 def asset(id):
  return json.load(gzip.open(os.path.join(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../assets/inline'),id+'-0.gz')))
 def encode(a):return base64.b64encode(a.tobytes()).decode()
 def bit(p,pos,idx=None,scale=(1,1,1)):
  m=np.eye(4);m[:3,3]=pos
  a=np.array(p,dtype=float).reshape(-1,3)*scale
  return dict(p=encode(a.astype('<f4')),i=None if idx is None else encode(idx.astype('<u4')),mat=m.T.flatten().tolist(),v=len(a),parent=-1,n='')
 def deckparts():
  atlas=asset('sailor');arch=asset('ragdolls')['arch'];coords=[np.zeros(3)];out=[]
  for row in arch:coords.append(coords[row[0]]+np.array(row[1:4])-row[4:])
  for j,pos in enumerate(coords):
   k=j if j<9 else j-6
   if name=='QuakeCrowd':
    v,ix,_=models['R'+'PCHUFKTLB'[k]]
    out.append(bit(unpack(v,'<i2')/1330.,pos,unpack(ix,'<u2')))
   else:
    mesh=atlas[['Pelvis','Jacket','Sailor'][k] if k<3 else 'Rig'+str(k-3)]
    out.append(bit(np.array(mesh).reshape(-1,10)[:,1:],pos))
  return out
 if name in ('Deck','QuakeCrowd'):
  models=asset('chest')
  bits=deckparts()
 elif name.startswith('Road'):
  shapes=asset('acting')['crowd']
  def road(i,x,y,z=0,scale=(1,1,1)):
   (f,data),idx=shapes[i]
   return bit(unpack(data,'<i2')*f,[x,y,z],unpack(idx,'<u2'),scale)
  m=int(name=='RoadPirate')
  bits=[road(m,0,1.48,.05),road(m+2,0,.09)]
  for k in (-1,1):bits.extend([road(7,.533*k,.655,0,(.165,.307,.171)),road(4,.533*k,.172,0,(.158,.54,.152)),road(5,.205*k,-.317,0,(.209,.688,.213)),road(6,.205*k,-1.04,0,(.168,.663,.162)),road(8,.205*k,-1.373,.101,(.156,.14,.273))])
 elif extra:
  bits=[snapshots['Extras'+str(int(name[-1])*8+j)][0] for j in range(8)]
  for j,b in enumerate(bits):
   b['mat'][12:15]=[0 if j<2 else (-.46 if j<5 else .46),[1.59,.71,.793,.248,-.134,.793,.248,-.134][j],0]
  parts=deckparts()
  bits.extend(parts[i] for i in [0,6,7,8,12,13,14])
 else:bits=snapshots[name]
 mat=lambda i:np.array(bits[i]['mat']).reshape(4,4).T
 frame=np.linalg.inv(mat(1)) if crew else np.eye(4)
 if crew:frame[1,3]+=hip
 def loc(i):return (frame@mat(i))[:3,3]
 def find(s,default):
  return next((loc(i) for i,b in enumerate(bits) if s in b['n']),np.array(default,dtype=float))
 origin=np.array([0,hip,0.])
 anchors={};parents={}
 def bone(n,a,b,parent=None):
  a=np.array(a);b=np.array(b)
  if np.linalg.norm(a-b)<1e-6:b=a+[0,.02*H,0]
  anchors[n]=(a,b);parents[n]=parent
 spine=np.array([0,(shoulder+hip)*.5,0])
 chest=np.array([0,shoulder,0])
 neck=np.array([0,shoulder+(eye-shoulder)*.48,0])
 bone('Root',[0,ground,0],[0,ground+.08*H,0])
 bone('Hips',origin,origin+(spine-origin)*.4,'Root')
 bone('Spine',anchors['Hips'][1],spine,'Hips')
 bone('Chest',spine,chest,'Spine');bone('Neck',chest,neck,'Chest')
 bone('Head',neck,[0,eye+.09*H,0],'Neck')
 for k,side in [(-1,'.R'),(1,'.L')]:
  x=width*k;s=[x,shoulder,0];e=[x*1.15,shoulder-.162*H,.01*H];w=[x*1.2,shoulder-.31*H,.04*H]
  if name=='Quake':s,e,w=map(loc,([4,5,6] if k<0 else [7,8,9]))
  elif name=='Ice':w=loc(109 if k<0 else 155);e=(np.array(s)+w)*.5+[.063*k*H,0,-.04*H]
  elif name=='Teach':s,e,w=map(loc,([16,17,18] if k<0 else [23,24,25]))
  elif name in ('Newgate','Sengoku'):s,e=map(loc,([4,5] if k<0 else [6,7]));w=e+[0,-.19*H,.02*H]
  elif name=='Lava' and k<0:e,w=map(loc,[80,81])
  elif name=='Lava' and k>0:e=[20,17,3];w=loc(118)
  elif extra:e=[x,.47,0];w=[x,0,0]
  else:
   s=find('Shoulder'+side,s);e=find('Elbow'+side if crew else side+' Elbow',e)
   w=find(side+' Wrist',w)
   if crew:
    joint=next(i for i,part in enumerate(bits) if "Elbow"+side in part["n"])
    w=(frame@mat(joint)@np.array([0.,-3.93,0.,1.]))[:3]
  s,e,w=map(np.array,[s,e,w])
  d=(w-e)/max(.001,np.linalg.norm(w-e))
  bone('Clavicle'+side,chest,s,'Chest');bone('UpperArm'+side,s,e,'Clavicle'+side)
  bone('Forearm'+side,e,w,'UpperArm'+side);tip=w+d*.048*H
  bone('Hand'+side,w,tip,'Forearm'+side)
  for f in range(5):
   offset=np.array([(f-2)*.009*H,0.,0.])
   bone('Finger%d'%f+side,tip+offset,tip+offset+d*.036*H,'Hand'+side)
  thigh=find('Thigh'+side,find('UpperLeg'+side,[x*.43,hip,0]))
  foot=find('Foot'+side,[x*.64,ground+.04*H,0])
  knee=find('Shin'+side,find('LowerLeg'+side,(thigh+foot)*.5+[0,0,H*.036]))
  bone('Thigh'+side,thigh,knee,'Hips');bone('Shin'+side,knee,foot,'Thigh'+side)
  bone('Foot'+side,foot,foot+[0,0,H*.103],'Shin'+side)
 arm=bpy.data.armatures.new(name);rig=bpy.data.objects.new(name,arm);scene.collection.objects.link(rig)
 bpy.context.view_layer.objects.active=rig;rig.show_in_front=True;arm.display_type='STICK'
 bpy.ops.object.mode_set(mode='EDIT')
 for n,(a,b) in anchors.items():
  ob=arm.edit_bones.new(n);ob.head=xyz(a);ob.tail=xyz(b)
  if parents[n]:ob.parent=arm.edit_bones[parents[n]]
 for side in ('.R','.L'):
  pin=arm.edit_bones.new('Plant'+side);pin.use_deform=False
  pin.head=arm.edit_bones['Foot'+side].head;pin.tail=arm.edit_bones['Foot'+side].tail
 bpy.ops.object.mode_set(mode='OBJECT')
 for side in ('.R','.L'):
  ik=rig.pose.bones['Shin'+side].constraints.new('IK')
  ik.target=rig;ik.subtarget='Plant'+side;ik.chain_count=2;ik.use_stretch=False
  sole=rig.pose.bones['Foot'+side].constraints.new('COPY_ROTATION')
  sole.target=rig;sole.subtarget='Plant'+side;sole.owner_space='POSE';sole.target_space='POSE'
 names=list(anchors)
 vertices=[];faces=[];meta=[];weights=[];offset=0
 for j,b in enumerate(bits):
  if not b['p']:continue
  v=unpack(b['p'],'<f4').reshape(-1,3)
  if len(v)!=b['v']:continue
  a=frame@mat(j);p=v@a[:3,:3].T+a[:3,3]
  ix=unpack(b['i'],'<u4') if b['i'] else np.arange(len(v))
  ix=ix[:len(ix)//3*3].reshape(-1,3)
  faces.append(ix+offset);vertices.append(p)
  meta.append([j,len(v),offset,b['n']]);offset+=len(v)
  line=[];i=j
  while i>=0:
   line.append(bits[i]['n']);i=bits[i]['parent']
  label=' '.join(line).lower()
  def options():
   if name=='Lava' and 116<=j<=128:return ['UpperArm.L','Forearm.L','Hand.L']+['Finger%d.L'%f for f in range(5)]
   if name=='Lava' and 78<=j<=113:return ['UpperArm.R','Forearm.R','Hand.R']+['Finger%d.R'%f for f in range(5)]
   if name in ('Deck','QuakeCrowd') or extra and j>=8 or name.startswith('Road'):
    if extra:k=[0,6,7,8,12,13,14][j-8]
    elif name.startswith('Road'):k=[2,1,3,4,6,7,8,9,10,12,13,14][j]
    else:k=j
    if k<3:return [['Hips','Spine'],['Hips','Spine','Chest','Neck'],['Head']][k]
    return [x+('.R' if k<9 else '.L') for x in (['Clavicle','UpperArm','Forearm','Hand'] if (k-3)%6<3 else ['Thigh','Shin','Foot'])]
   if extra:return ['Head'] if j==0 else ['Hips','Spine','Chest','Neck'] if j==1 else [n+('.R' if j<5 else '.L') for n in ['UpperArm','Forearm','Hand']]
   if any(x in label for x in ('head','face','jaw','pupil','eye','hair','oral','margin','ringlets')) or name in ('Ice','Flame') and j<(30 if name=='Ice' else 95):return ['Head']
   if 'blade' in label:return ['Hand.L']
   if 'cloak' in label or 'cape' in label or 'mantle' in label or 'justice' in label:return ['Chest']
   for k,side in [(-1,'.R'),(1,'.L')]:
    if side.lower() in label and any(t in label for t in ('thigh','shin','leg','foot')) or name=='Teach' and j in ([2,3,4] if k<0 else [5,6,7]) or name=='Flame' and j==(137 if k<0 else 138) or name=='Ice' and j in (range(63,71) if k<0 else range(94,102)):
     return [n+side for n in ['Thigh','Shin','Foot']]
    if (side.lower() in label and any(t in label for t in ('shoulder','arm','elbow','palm','wrist','sleeve'))) or (name=='Teach' and j in (range(16,23) if k<0 else range(23,30))) or (name in ['Newgate','Sengoku'] and j in ([4,5] if k<0 else [6,7])) or (name=='Ice' and j in (range(106,152) if k<0 else range(152,198))) or (name=='Quake' and j in ([4,5,6] if k<0 else [7,8,9])):
     return [n+side for n in ['Clavicle','UpperArm','Forearm','Hand']+['Finger%d'%f for f in range(5)]]
   if 'chest' in label or 'spine' in label or 'tailoring' in label or 'breathing' in label:return ['Hips','Spine','Chest','Neck']
   return names[1:]
  opts=options()
  dist=[]
  for n in opts:
   l,r=anchors[n];d=r-l
   q=p-l;f=np.clip((q@d)/(d@d),0,1)
   dist.append(np.sum((q-f[:,None]*d)**2,axis=1))
  order=np.argsort(dist,axis=0)[:2];inds=np.array([names.index(n) for n in opts])[order]
  if len(opts)==1:weights.extend([(int(inds[0,0]),0,100)]*len(p));continue
  s=np.take_along_axis(np.array(dist),order,axis=0)
  ratio=np.clip((s[1]-s[0])/(H*.046)**2,0,1)
  weights.extend(zip(inds[0].tolist(),inds[1].tolist(),np.rint(50+50*ratio*(2-ratio)).astype(int).tolist()))
 verts=np.concatenate(vertices);verts=verts[:,[0,2,1]]*[1,-1,1]
 mesh=bpy.data.meshes.new(name+'.Skin');mesh.from_pydata(verts.tolist(),[],np.concatenate(faces).tolist());mesh.update()
 body=bpy.data.objects.new(name+'.Skin',mesh);scene.collection.objects.link(body);body.parent=rig
 groups=[body.vertex_groups.new(name=n) for n in names]
 bins={}
 for j,(one,two,w) in enumerate(weights):
  bins.setdefault((one,w),[]).append(j)
  if w<100:bins.setdefault((two,100-w),[]).append(j)
 for (g,w),ids in bins.items():groups[g].add(ids,w*.01,'REPLACE')
 mod=body.modifiers.new('Full body','ARMATURE');mod.object=rig
 rig.location=(slot%5*4,slot//5*4,0);rig.scale=(2.6/H,)*3
 rig.location.z=-ground*2.6/H
 rig['actor']=name;rig['height']=H
 # Retain the authored arm position. Secondary motion is layered on the IK result.
 action,lead,sink,yaw,carry,shift,drive,drag,low,hit=style.get(name,('Guard'+name,-1 if slot%2 else 1,.7+.07*(slot%5),.83+.08*(slot%4),.9,.85,.92,.78,10+slot%3,17+slot%3))
 rig['action']=action
 rig['plant_frame']=low;rig['hit_frame']=hit
 for f,load,turn,follow in [(1,0,0,0),(low,1,0,0),(hit-2,.51,.23,0),(hit,0,1,0),(hit+4,0,0,1),(hit+9,0,0,.34),(42,0,0,0)]:
  for pb in rig.pose.bones:
   n=pb.name;side=1 if n.endswith('.L') else -1
   if n.startswith('Plant'):continue
   active=side==lead
   rest=pb.bone.matrix_local.to_quaternion()
   def orient(axis,v):return Quaternion(rest.inverted()@Vector(axis),v)
   roll=lead*shift*(.043*load-.055*turn+.023*follow)
   twist=lead*yaw*(-.088*load+.095*turn-.038*follow)
   pb.rotation_quaternion=Quaternion()
   if n=='Hips':
    pb.location=rest.inverted()@xyz([H*lead*shift*(.022*load-.023*turn+.008*follow),-H*sink*(.022*load+.008*turn+.009*follow),H*carry*(-.013*load+.023*turn-.011*follow)])
    pb.rotation_quaternion=orient((0,0,1),twist*.46)
   if n in ('Spine','Chest'):pb.rotation_quaternion=orient((0,1,0),roll*.53)@orient((0,0,1),twist*.44)@orient((1,0,0),carry*(.023*load-.037*turn+.016*follow))
   if n=='Neck':pb.rotation_quaternion=orient((0,1,0),-roll*.84)@orient((0,0,1),-twist*.8)
   if n.startswith('Clavicle'):pb.rotation_quaternion=orient((0,0,1),twist*.45)@orient((0,1,0),side*(.041*load-.027*turn))
   if n.startswith('UpperArm'):pb.rotation_quaternion=orient((0,0,1),-twist*.41)
   if n.startswith('Forearm'):pb.rotation_quaternion=orient((1,0,0),-.074*load+.057*turn-.055*follow)
   if n.startswith('Hand'):pb.rotation_quaternion=orient((0,1,0),-.074*turn+.11*follow)
   if n.startswith('Finger'):pb.rotation_quaternion=orient((1,0,0),-.14*load+.085*turn-.21*follow)
   if n.startswith('UpperArm'):
    spread=.12 if name=='Phoenix' else .031
    pb.rotation_quaternion @= orient((0,1,0),side*spread*(turn-.52*follow))
   if n.startswith(('Forearm','Hand','Finger')):
    power=drive*(1 if active or name=='Phoenix' else -.45)
    pb.rotation_quaternion @= orient((1,0,0),power*(-.075*load+.086*turn-.062*follow*drag))
   if n.startswith('Thigh'):pb.rotation_quaternion=orient((1,0,0),.066*load-.047*turn)
   if n.startswith('Shin'):pb.rotation_quaternion=orient((1,0,0),-.134*load+.06*turn)
   pb.keyframe_insert('rotation_quaternion',frame=f)
   if n=='Hips':pb.keyframe_insert('location',frame=f)
 samples=[]
 rig.animation_data.action.name=name+'.'+action
 for f in [low,hit,hit+4]:
  scene.frame_set(f)
  evaluated=body.evaluated_get(bpy.context.evaluated_depsgraph_get())
  pts=np.empty(len(verts)*3,dtype=np.float32);evaluated.data.vertices.foreach_get('co',pts)
  delta=pts.reshape(-1,3)-verts
  # Pin the planted foot, with a smooth transition up the shin.
  t=np.clip((verts[:,2]-ground-H*.06)/(H*.33),0,1)
  delta*=((t*t*(3-2*t))[:,None])
  samples.append(delta[:,[0,2,1]]*[1,1,-1])
 samples=np.stack(samples,axis=1)
 assert np.isfinite(samples).all()
 scale=max(H*.06,abs(samples).max()*1.005)
 data=np.rint(np.clip(samples/scale,-1,1)*127).astype(np.int8)
 print(name,len(verts),len(arm.bones),sum(w<100 for a,b,w in weights),round(abs(samples).max()/H,3),flush=True)
 # Store propagation lag in the fourth component, not as a separate attribute.
 lag=np.array([next((v for k,v in [('Finger',1.),('Hand',.9),('Forearm',.74),('UpperArm',.54),('Clavicle',.4),('Chest',.32),('Spine',.15),('Head',.49),('Neck',.41)] if n.startswith(k)),0.) for n in names])
 aa,bb,ratio=np.array(weights).T
 phase=np.rint(127*(lag[aa]*ratio+lag[bb]*(100-ratio))/100).astype(np.int8)
 packed=np.column_stack((data[:,0],phase,data[:,1],data[:,2])).astype(np.int8)
 impact159.bake(name,body,verts,bits,meta,frame,mat,hit,unpack)
 return [meta,scale,base64.b64encode(packed.tobytes()).decode()]
out={name:run(name,p,j) for j,(name,p) in enumerate(profiles.items())}
impact159.save()
scene.frame_set(1)
with gzip.GzipFile('skin158.gz','wb',mtime=0) as f:f.write(json.dumps(out,separators=(',',':')).encode())
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('Frostbreak-159.blend'),compress=True)
