import bpy as b, numpy as np, os, math
from math import sin,cos,pi
from mathutils import Vector as V, Matrix as M, Quaternion as Q
D=b.data;s=b.context.scene;s.frame_set(1)
old={o['id']:o for o in s.objects if o.type=='MESH'}
def read(o):
 ev=o.evaluated_get(b.context.evaluated_depsgraph_get());m=ev.data
 pts=np.array([ev.matrix_world@v.co for v in m.vertices])
 colors=np.array([c.color[:3] for c in m.color_attributes['Tint'].data])
 return pts,[list(p.vertices) for p in m.polygons],colors
# Reduce the small, dense flower ornaments before joining the suit.
for i in (52,53,65,77):
 mod=old[i].modifiers.new('PetalLOD','DECIMATE');mod.ratio=.38
b.context.view_layer.update()
source={i:read(o) for i,o in old.items()}
for i in (3,39,40,41,104):
 a=source[i][0];print(i,a.min(0),a.max(0))
for o in list(s.objects):D.objects.remove(o,do_unlink=True)
s.timeline_markers.clear();s.frame_start=1;s.frame_end=601;s.render.fps=30
rig=b.data.armatures.new('Caldera');arm=D.objects.new('Admiral',rig);s.collection.objects.link(arm)
b.context.view_layer.objects.active=arm;arm.select_set(True);b.ops.object.mode_set(mode='EDIT')
base={};parents={}
def bone(n,p,parent=None):
 e=rig.edit_bones.new(n);base[n]=V(p);e.head=p;e.tail=V(p)+V((0,.09,0));parents[n]=parent
 if parent:e.parent=rig.edit_bones[parent]
bone('Root',(0,0,0));bone('Pelvis',(0,0,1.01),'Root');bone('Torso',(0,0,1.19),'Pelvis');bone('Neck',(0,0,1.72),'Torso');bone('Skull',(0,0,1.78),'Neck');bone('Jaw',(.057,0,1.83),'Skull')
for side in [-1,1]:
 k='R' if side<0 else 'L'
 bone('Mantle'+k,(-.1,side*.2,1.56),'Torso')
 bone('Hem'+k,(-.55,side*.26,1.14),'Mantle'+k)
 bone('Shoulder'+k,(0,.12*side,1.61),'Torso')
 bone('Arm'+k,(0,.314*side,1.61),'Shoulder'+k)
 bone('Elbow'+k,(.368,.314*side,1.61),'Arm'+k)
 bone('Wrist'+k,(.734,.314*side,1.61),'Elbow'+k)
 bone('Thigh'+k,(0,.145*side,1.02),'Pelvis')
 bone('Shin'+k,(0,.145*side,.53),'Thigh'+k)
 bone('Boot'+k,(0,.145*side,.035),'Shin'+k)
b.ops.object.mode_set(mode='OBJECT')
pal={'Fabric':.68,'Face':.6,'Lava':.39,'Gilt':.29,'Coat':.69}
pool={n:([],[],[],[]) for n in pal}
def append(mat,bone,pts,faces,colors):
 xyz,pol,tint,groups=pool[mat];start=len(xyz);xyz.extend(pts);pol.extend([[i+start for i in f] for f in faces]);tint.extend(np.broadcast_to(colors,(len(pts),3)));groups.extend([bone]*len(pts))
def oval(name,mat,pos,dims,col,angle=0,steps=14):
 v=[];f=[]
 for j in range(9):
  for i in range(steps):
   a=i*2*pi/steps;z=(j/8-.5)*pi
   v.append(V(pos)+M.Rotation(angle,3,'X')@V((dims[0]*cos(z)*sin(a),dims[1]*cos(z)*cos(a),dims[2]*sin(z))))
   p=j*steps+i;q=j*steps+(i+1)%steps
   if j:f.append([p-steps,p,q,q-steps])
 append(mat,name,v,f,col)
gold=(.89,.42,.059);black=(.009,.004,.005);red=(.21,.009,.012)
for i,(a,f,c) in source.items():
 if i>=78 and i not in [106,107,121]:continue
 # Remove proxy muzzle and painted face plates. Preserve sculpted skin, cap, cigar and uniform.
 if i in [3,4,5,6,11,12,39,40,41,42,44,45,46,55,67,58,70]:continue
 x,y,z=a.T;head=i<42
 if head:
  x=x+36.83;y=y+.14*x
  points=np.column_stack((x*.039,y*.040,1.88+(z-48)*.039))
  if i>=27:points[:,2]-=.023
  if i>=36:points[:,2]-=.012*np.clip(points[:,0]/.22,0,1)
  if i==35:points[:,0]-=.012
  if 27<=i<=35:points[:,0]+=.006
  if i==3:
   X,Y,Z=points.T
   X+=.009*np.exp(-((Z-1.862)/.041)**2-((abs(Y)-.078)/.026)**2)
   c*=np.clip(.99+.035*np.cos(Y*187)*np.cos(Z*194)-.20*np.exp(-((Z-1.875)/.019)**2),.6,1.02)[:,None]
  if i==3:
   X,Y,Z=points.T
   X+=.019*np.exp(-((Z-1.80)/.06)**2)*np.clip(X/.08,0,1)
   Y*=1+.085*np.exp(-((Z-1.806)/.05)**2)
   c=c*(.84+.16*np.clip((Z-1.78)/.09,0,1))[:,None]
  append('Face' if i<27 or i>=39 else 'Coat','Jaw' if i==41 else 'Skull',points,f,c)
 else:
  x=x+37.6;y=y+.134*x
  points=np.column_stack((x*.039,y*.039,z*.039))
  if i==43:
   X,Y,Z=points.T
   collarOpen=np.clip((Z-1.41)/.18,0,1)*np.clip((.183-abs(Y))/.065,0,1)
   X-=np.maximum(0,X-.031)*collarOpen
   Z-=.082*collarOpen
  if i in [43,62,63,74,75,48,60,72]:
   X,Y,Z=points.T
   if i in [48,60,72]:
    ridge=np.sin(21*Y+4*Z+2*X)+.39*np.sin(44*Y-6*Z)
    X+=.021*ridge*np.clip((1.67-Z)*2,0,1)
   else:
    ridge=np.sin(53*Z+15*abs(Y))*.63+.37*np.sin(86*Z-21*Y)
    X+=.009*ridge*np.clip(X/.1,0,1)
   c=c*(.94+.12*ridge)[:,None]
  n='Torso'
  if i in [60,61,72,73]:n='Mantle'+('R' if i<70 else 'L')
  if i==48:n='Cape'
  if i in [48,50,56,60,68,72]:points[:,1]*=1.08
  if i==42:
   n='Neck'
   c=c*(.61+.29*np.clip((1.72-points[:,2])/.13,0,1))[:,None]
   points[:,1]*=1.06

  if i in [106,107,58,70]:n='Shoulder'+('L' if i in [106,70] else 'R')
  append('Gilt' if i in [58,61,70,73,64,76] else 'Coat' if i in [48,50,56,60,68,72] else 'Fabric',n,points,f,c)
def profile(name,mat,origin,axis,rows,col):
 vs=[];fs=[];colors=[];N=20
 if mat=='Fabric':
  rows=[tuple(a+(c-a)*j/4 for a,c in zip(r,t)) for r,t in zip(rows,rows[1:]) for j in range(4)]+[rows[-1]]
 for j,(x,w,h) in enumerate(rows):
  for i in range(N):
   a=i*2*pi/N;r=1+.036*sin(3*a+j)*sin(j*1.5)+.022*cos(a*7+.7*j)
   if mat=='Fabric':
    crease=sin(91*x+2.34*cos(a)+.71*sin(3*a))+.5*sin(133*x-1.4*sin(a))
    r=1+.02*cos(3*a+x*4)+(.009+.046*math.exp(-((x-(.329 if axis=='X' else .46))/.109)**2))*crease
   y=w*r*cos(a);z=h*r*sin(a)
   vs.append(V(origin)+V((x,y,z) if axis=='X' else (z,y,-x)))
   colors.append(np.array(col)*(.93+.07*cos(a*5+j)))
   p=j*N+i;q=j*N+(i+1)%N
   if j:fs.append((p-N,q-N,q,p))
 fs.extend([list(range(N))[::-1],list(range(len(vs)-N,len(vs)))])
 append(mat,name,vs,fs,colors)
for side in [-1,1]:
 k='R' if side<0 else 'L'
 profile('Arm'+k,'Fabric',base['Arm'+k],'X',[(-.095,.058,.053),(-.05,.123,.117),(.043,.14,.126),(.16,.121,.124),(.24,.099,.109),(.289,.117,.117),(.32,.099,.098),(.365,.093,.094),(.417,.077,.077)],red)
 profile('Elbow'+k,'Lava' if side<0 else 'Fabric',base['Elbow'+k],'X',[(-.067,.077,.073),(.006,.099,.106),(.06,.126,.13),(.105,.123,.127),(.179,.126,.12),(.243,.109,.115),(.292,.102,.104),(.373,.094,.095),(.396,.086,.089)],red)
 profile('Thigh'+k,'Fabric',base['Thigh'+k],'Z',[(-.075,.143,.16),(.06,.158,.15),(.19,.136,.146),(.36,.114,.122),(.394,.11,.116),(.433,.126,.118),(.499,.102,.104),(.55,.095,.096)],red)
 profile('Shin'+k,'Fabric',base['Shin'+k],'Z',[(-.066,.086,.082),(.005,.109,.108),(.113,.115,.129),(.211,.104,.116),(.306,.089,.091),(.36,.103,.11),(.398,.092,.093),(.44,.108,.116),(.479,.094,.096)],red)
 oval('Boot'+k,'Fabric',base['Boot'+k]+V((.058,0,-.035)),(.172,.096,.079),black)
 if side>0:oval('WristL','Fabric',base['WristL']+V((.085,0,0)),(.097,.079,.092),black)
 for j in range(5):
  oval('Torso','Gilt',(.19-.009*j,side*.097,1.395-j*.073),(.014,.019,.018),gold)
a,f,c=source[104];a=(a-(a.min(0)+a.max(0))*.5)/np.ptp(a,0)
append('Lava','WristR',a*[.266,.261,.291]+np.array([.813,-.314,1.61]),f,c)
for j in range(4):
 oval('WristR','Lava',(.911-.006*(j-2)**2,-.329,1.61+(j-1.5)*.057),(.061,.091,.054),red)
oval('WristR','Lava',(.836,-.408,1.571),(.086,.051,.059),red)
exec(open('portrait.py').read())
for sign in [-1,1]:
 oval('Shoulder'+('R' if sign<0 else 'L'),'Gilt',(-.007,sign*.331,1.708),(.143,.154,.032),(.59,.274,.032),-.32*sign)
 for k in range(10):
  a=k*pi/9
  oval('Shoulder'+('R' if sign<0 else 'L'),'Gilt',(.131*cos(a),sign*(.331+.142*sin(a)),1.659-.038*sin(a)),(.016,.017,.057),gold,-.29*sign)
# Raised cap embroidery and clenched leather glove.
font=D.curves.new('Embroidery','FONT');font.body='MARINE';font.align_x='CENTER';font.align_y='CENTER';font.size=.049;font.extrude=0;font.offset=0
label=D.objects.new('Insignia',font);s.collection.objects.link(label);b.context.view_layer.update()
letter=label.to_mesh()
letter.calc_loop_triangles()
pts=[(.159-v.co.x**2*1.75+v.co.z,v.co.x,1.98+v.co.y) for v in letter.vertices]
append('Coat','Skull',pts,[list(t.vertices) for t in letter.loop_triangles],(.008,.17,.158))
label.to_mesh_clear();D.objects.remove(label,do_unlink=True)
for j in range(4):
 oval('WristL','Fabric',(.896,.317,1.61+.044*(j-1.5)),(.044,.073,.028),(.019,.012,.012))
oval('WristL','Fabric',(.828,.256,1.575),(.061,.044,.04),(.018,.013,.012))
exec(open('anatomy.py').read())
for mat,(xyz,faces,tints,groups) in pool.items():
 m=D.meshes.new(mat);m.from_pydata(xyz,[],faces);m.update()
 o=D.objects.new(mat,m);s.collection.objects.link(o)
 m.polygons.foreach_set('use_smooth',np.ones(len(faces),'?'))
 a=m.color_attributes.new(name='Tint',type='FLOAT_COLOR',domain='POINT')
 a.data.foreach_set('color',np.column_stack((np.array(tints),np.ones(len(tints)))).astype('f').ravel())
 material=D.materials.new(mat);material.use_nodes=True
 nt=material.node_tree;bs=nt.nodes.get('Principled BSDF')
 vc=nt.nodes.new('ShaderNodeVertexColor');vc.layer_name='Tint';nt.links.new(vc.outputs[0],bs.inputs['Base Color'])
 bs.inputs['Roughness'].default_value=pal[mat];bs.inputs['Metallic'].default_value=.57 if mat=='Gilt' else .02
 m.materials.append(material);o.parent=arm
 vg={n:o.vertex_groups.new(name=n) for n in base}
 for i,(n,(x,y,z)) in enumerate(zip(groups,xyz)):
  weight=0;second=None
  if n=='Skull' and mat=='Face' and z<1.809:second='Jaw';weight=np.clip((1.809-z)*33,0,1)*np.clip((x+.01)/.08,0,1)
  elif n=='Neck':
   if z<1.71:
    second='Torso';weight=np.clip((1.708-z)/.105,0,1)
    if abs(y)>.104:
     second='Shoulder'+('R' if y<0 else 'L');weight=np.clip((abs(y)-.104)/.12,0,.79)
   else:second='Skull';weight=np.clip((z-1.71)/.105,0,.85)
  elif n=='Cape':
   n='Torso';second='Mantle'+('R' if y<0 else 'L');weight=np.clip((1.6-z)*1.94,0,1)
   if z<1.09:
    n=second;second='Hem'+n[-1];weight=np.clip((1.09-z)*2.05,0,1)
  elif n=='Torso':second='Pelvis';weight=np.clip((1.34-z)*2.9,0,1)
  elif n.startswith('Arm'):second='Elbow'+n[-1];weight=np.clip((x-.30)*6.3,0,.79)
  elif n.startswith('Elbow'):second='Arm'+n[-1];weight=np.clip((.43-x)*6,0,.75)
  elif n.startswith('Thigh'):second='Shin'+n[-1];weight=np.clip((.6-z)*6.2,0,.8)
  elif n.startswith('Shin'):second='Thigh'+n[-1];weight=np.clip((z-.45)*5.6,0,.8)
  vg[n].add([i],float(1-weight),'REPLACE')
  if weight:vg[second].add([i],float(weight),'REPLACE')
 deform(o,mat,groups)
 o.modifiers.new('Skin','ARMATURE').object=arm
def ease(a,z,x):
 u=min(1,max(0,(x-a)/(z-a)));return u*u*(3-2*u)
def turn(axis,a):return Q(V(axis),a)
X=(1,0,0);Y=(0,1,0);Z=(0,0,1)
prev={}
def pose(n,p,r=Q(),scale=(1,1,1)):
 world=M.LocRotScale(V(p),r,V(scale))
 parent=parents[n]
 local=world if not parent else M.Translation(base[parent]-base[n])@poses[parent].inverted()@world
 poses[n]=world
 pb=arm.pose.bones[n];pb.matrix_basis=local
 if n in prev and pb.rotation_quaternion.dot(prev[n])<0:pb.rotation_quaternion.negate()
 prev[n]=pb.rotation_quaternion.copy()
 for prop in ('location','rotation_quaternion','scale'):pb.keyframe_insert(prop,frame=frame)
def limb(a,b,p,target,pole,ax,l,h):
 d=target-p;r=min(l+h-.0001,max(.08,d.length));d.normalize()
 w=(l*l+r*r-h*h)/(2*r)
 j=p+w*d+math.sqrt(max(0,l*l-w*w))*(V(pole)-d*d.dot(V(pole))).normalized()
 end=p+d*r
 pose(a,p,V(ax).rotation_difference((j-p).normalized()))
 pose(b,j,V(ax).rotation_difference((end-j).normalized()))
 return end
for frame in range(1,602):
 episode=min(3,(frame-1)//150);t=(frame-1)/30-5*episode;poses={}
 S=lambda a,z:ease(a,z,t)
 wind=S(.08,1.28);fire=S(1.26,1.8);push=fire-S(2.22,2.78);load=wind-fire
 lock=S(1.77,1.84)-S(2.12,2.26)
 recoil=1-(1-min(1,max(0,(t-2.21)/.91)))**3;settle=S(3.14,4.58)
 lag=recoil-settle
 lift=.31*sin(pi*S(2.23,3.53))
 x=.99+1.53*(1-S(.04,1.79))-.024*lock+2.58*recoil-.38*settle
 shock=lambda u:0 if u<0 else math.exp(-10*u)*sin(44*u)
 jolt=shock(t-1.8)+shock(t-2.22)
 z=lift+.13*(1-S(1.4,1.8))-.11*(S(3.2,3.5)-S(3.5,4.16))
 if episode:
  lead=[0,2.02,1.79,1.31][episode]
  wind=S(0,lead-.44);fire=S(lead-.48,lead);load=wind-fire
  push=fire-S(lead+.46,lead+1.49)
  if episode==3:push+=.88*(S(2.17,2.56)-S(2.87,3.78))
  lock=S(lead-.07,lead+.04)-S(lead+.12,lead+.32)
  recoil=S(lead,lead+.21);settle=S(lead+.3,lead+1.12);lag=recoil-settle
  jolt=shock(t-lead)
  x=.98+.33*load-.11*push+.045*lag
  z=-.045-.078*load+.07*push
 power=1 if episode==1 else .46
 effort=power*(.74*load+.91*push+.055*jolt)
 values={'Scowl':power*(.62*(S(.03,.48)-S(2.39,3.14))+.33*push+.04*jolt),
 'Clench':power*(.68*(S(.22,.79)-S(1.49,1.88))+.94*lock+.28*lag),
 'Tendons':effort,'Brace':power*(.71*load+.83*push+.09*lock),'Wake':power*(.84*lag+.26*push)}
 for name,v in values.items():
  controls[name].value=max(0,min(1,v));controls[name].keyframe_insert('value',frame=frame)
 origin=V((-x,0,z))
 pose('Root',origin)
 hip=origin+V((-.073*load,0,1-.061*load-.045*push))
 hh=turn(Z,-.24*load+.12*push)
 if episode==1:
  hip+=V((.062*(S(1.36,1.83)-S(2.17,2.72)),.045*load-.038*push,-.024*load))
  hh=hh@turn(Z,.19*(S(1.32,1.87)-S(2.1,2.81)))
 pose('Pelvis',hip,hh)
 chest=hip+V((0,0,.19))
 rot=turn(Y,.064+.101*push-.224*lag-.037*jolt)@turn(Z,-.58*load+.21*push-.15)
 if episode==1:
  rot=rot@turn(X,-.059*load+.076*push)@turn(Z,.145*(S(1.44,1.96)-S(2.11,2.78)))
 pose('Torso',chest,rot)
 at=lambda n:chest+rot@(base[n]-base['Torso'])

 skull=turn(Z,-.15-.14*load)@turn(Y,-.065+.14*push-.17*lag+.027*shock(t-1.86))
 if episode:skull=turn(Z,-.36+.22*push)@turn(Y,.08*load+[-.02,-.21,.05,-.56][episode]*push+.025*jolt)
 if episode==1:skull=skull@turn(Y,.036*(S(.09,.68)-S(1.32,1.86))-.02*jolt)
 pose('Neck',at('Neck'),rot.slerp(skull,.49))
 pose('Skull',at('Skull'),skull)
 pose('Jaw',at('Skull')+skull@(base['Jaw']-base['Skull']),skull@turn(Y,.061*push+.024*lag+.031*effort))
 for side in [-1,1]:
  k='R' if side<0 else 'L'
  gust=.09*sin(4*t+.64*side)+.19*push+.085*load-.12*lag
  cloth=rot@turn(Y,gust)@turn(X,.055*side*cos(6*t)+.05*lag)
  pose('Mantle'+k,at('Mantle'+k),cloth)
  pose('Hem'+k,at('Mantle'+k)+cloth@(base['Hem'+k]-base['Mantle'+k]),cloth@turn(Y,.16*sin(5.3*t-1+side*.66)+.28*push-.09*lag))
  clav=rot
  if episode==1:
   advance=S(1.49,1.98)-S(2.16,2.84)
   clav=rot@turn(Z,-.145*load+.26*advance-.05*jolt)@turn(X,side*(.10*load+(.22 if side<0 else -.13)*advance))
  pose('Shoulder'+k,at('Shoulder'+k),clav)
  start=at('Shoulder'+k)+clav@(base['Arm'+k]-base['Shoulder'+k])
  if side<0:
   target=V((-x+.21-.46*load+.26*settle,-.49-.14*load,1.52+.33*load+z-.18*lag)).lerp(V((-.239+.019*lock,-.28,1.55)),push)
  else:target=V((-x+.32+.4*load,-.015+.51*push,1.27+.18*lag+z))
  if episode:
   direction=[0,-.53,.15,-1.34][episode]
   extension=push if side<0 else (S(1.38,1.84)-S(2.25,3.12)) if episode==3 else 0
   target=origin+V((.33-.56*load if side<0 else .44,.45*side,1.34+.46*load if side<0 else 1.24+.18*load))
   out=V((cos(direction),0,-sin(direction)))
   target=target.lerp(start+.728*out,extension)
  wrist=limb('Arm'+k,'Elbow'+k,start,target,(-.32,side*.92,-.98),X,.368,.366)
  squeeze=(.092*lock+.044*jolt) if side<0 else 0
  pose('Wrist'+k,wrist,turn(Y,(-.38*(1-extension)+direction*extension) if episode else (-.38*(1-push) if side<0 else -.34)),(1-squeeze,1+squeeze*.5,1+squeeze*.49))
  if frame==55:print('CONTACT',k,tuple(wrist))
  air=sin(pi*S(2.22,3.54));stride=sin(pi*S(.01,1.8))
  ankle=limb('Thigh'+k,'Shin'+k,hip+hh@V((0,side*.145,0)),origin+V((.24*side-.12*push,-.21 if side<0 else .21,.031+.16*stride+(.33*air if side<0 else 0))), (1,side*.37,0),(0,0,-1),.49,.495)
  pose('Boot'+k,ankle,turn(Z,.16*side))
for f,name in [(39,'Coil'),(55,'Contact'),(57,'Compression'),(68,'Discharge'),(106,'Landing')]:s.timeline_markers.new(name,frame=f)
for f,name in [(151,'Eruption'),(212,'Glacier strike'),(301,'Hound'),(355,'Launch'),(451,'Meteor shower'),(490,'Sky punch')]:s.timeline_markers.new(name,frame=f)
s.frame_set(212)
for screen in D.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   sp=area.spaces.active;sp.region_3d.view_perspective='ORTHO';sp.region_3d.view_location=(-1,0,1);sp.region_3d.view_distance=3.6;sp.region_3d.view_rotation=(.78,.60,.12,.16)
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('Caldera.blend'),compress=True)
b.ops.export_scene.gltf(filepath=os.path.abspath('Caldera.glb'),export_format='GLB',export_animations=True,export_animation_mode='SCENE',export_force_sampling=True,export_skins=True,export_frame_range=True,export_yup=True)
