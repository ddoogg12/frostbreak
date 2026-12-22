import bpy,math,os,struct
from math import sin,cos,pi
from mathutils import Vector as V
bpy.ops.wm.read_factory_settings(use_empty=True)
file=open('tailor.bin','wb')
navy=0x15345a; ink=0x21171c; blue=0x216899; chalk=0xf4f2e5; gold=0xd8a154; lip=0x994f43; red=0x992933
def begin(name,loc):
 global pts,faces,cols,fx,label,origin
 label=name;origin=loc;pts=[];faces=[];cols=[];fx=[]
def point(p,c,f):
 pts.append(p);cols.append(c);fx.append(f)
def grid(rows,n,c,fn,feel=0):
 base=len(pts)
 for j in range(rows):
  for i in range(n):
   point(fn(j,2*pi*i/n),c,feel)
   if j:
    a=base+(j-1)*n+i;b=base+(j-1)*n+(i+1)%n
    faces.append((a,b,b+n,a+n))
def shape(c,rs,n=20,feel=0,wr=0):
 def vertex(j,t):
  y,w,h,z=rs[j];d=1+wr*(sin(8*t+4*y)+.44*cos(13*t-9*y))
  return (w*sin(t)*d,y,z+h*cos(t)*d)
 grid(len(rs),n,c,vertex,feel)
def ball(c,x,y,z,w,h,d,f=0,n=12):
 m=n//2+1
 def vertex(j,t):
  u=(j/m-.5)*pi;return (x+w*cos(u)*sin(t),y+h*sin(u),z+d*cos(u)*cos(t))
 grid(m+1,n,c,vertex,f)
def rod(c,a,b,w,e=None,f=0,n=8):
 a,b=V(a),V(b);r=(b-a).normalized();s=r.orthogonal().normalized();v=s.cross(r)
 grid(4,n,c,lambda j,t:tuple(a.lerp(b,[0,.08,.92,1][j])+(s*cos(t)+v*sin(t))*[.001,w,e or w,.001][j]),f)
def end():
 mesh=bpy.data.meshes.new(label);mesh.from_pydata(pts,[],faces);mesh.update()
 ob=bpy.data.objects.new(label,mesh);bpy.context.collection.objects.link(ob);ob.location=origin
 attr=mesh.color_attributes.new(name='Tint',type='BYTE_COLOR',domain='POINT')
 mat=bpy.data.materials.new(label);mat.use_nodes=True
 nodes=mat.node_tree.nodes;rgb=nodes.new('ShaderNodeVertexColor');rgb.layer_name='Tint'
 mat.node_tree.links.new(rgb.outputs[0],nodes.get('Principled BSDF').inputs['Base Color']);mesh.materials.append(mat)
 for p in mesh.polygons:p.use_smooth=True
 ob.shape_key_add(name='Basis')
 key=ob.shape_key_add(name='Impact')
 for i,(x,y,z) in enumerate(pts):
  c=cols[i];attr.data[i].color_srgb=(*(v/255 for v in c.to_bytes(3,'big')),1)
  f=fx[i];dy=dx=dz=0
  if f==1:dy=-.089*max(0,min(1,(-y-.125)*9));dz=-.018*dy/-.089
  if f==2:dy=.016-.16*abs(x)
  if f==3:dy=-.045;dz=.006
  if f==4:dy=-.086;dz=-.006
  if f==5:dy=-.046-(y+.178)*2.32
  if f==6:dy=-.041
  if f==7:dy=-.004
  if f==8:dy=.012
  if f==9:
   k=max(0,min(1,(-y-.43)*3.4))**2;dx=x*.39*k;dz=(z*1.3-.11)*k;dy=.16*k
  if f==10:
   k=max(0,.48-y);dz=-.68*k;dx=.44*k;dy=.22*k
  if f==11:
   k=max(0,min(1,(-y-.18)/.86));dx=.19*k*k;dz=-.72*k*k;dy=.29*k*k
  key.data[i].co=(x+dx,y+dy,z+dz)
 for frame,val in [(1,0),(12,.96),(19,.49),(25,.89),(40,0)]:
  key.value=val;key.keyframe_insert(data_path='value',frame=frame)
 mesh.calc_loop_triangles()
 file.write(struct.pack('<HH',len(pts),len(mesh.loop_triangles)))
 for i,v in enumerate(mesh.vertices):
  d=key.data[i].co-v.co
  file.write(struct.pack('<3h3b3s3hB',*(round(x*10000) for x in v.co),*(round(x*127) for x in v.normal),cols[i].to_bytes(3,'big'),*(round(x*10000) for x in d),fx[i]))
 for q in mesh.loop_triangles:file.write(struct.pack('<HHH',*q.vertices))
 print(label,len(pts),len(mesh.loop_triangles))
for pirate in range(2):
 name=['Guard','Corsair'][pirate];x0=pirate*1.75
 skin=[0xd9976e,0xb6734f][pirate];shade=[0xb37050,0x915337][pirate];cloth=[0xe4e7e3,0x8c2930][pirate];edge=[blue,0x442028][pirate]
 begin(name+' face',(x0,1.59,0))
 shape(skin,[(-.31,.036,.04,.105),(-.29,.124,.153,.072),(-.217,.188,.195,.043),(-.165,.212,.21,.029),(-.095,.235,.228,.018),(-.065,.246,.246,.006),(-.022,.236,.237,.001),(.046,.245,.252,0),(.145,.225,.237,0),(.233,.15,.159,0),(.266,.01,.01,0)],28,1)
 for a in [-1,1]:
  ball(skin,a*.236,-.061,0,.047,.087,.048);ball(shade,a*.255,-.066,.032,.022,.052,.016)
  ball(chalk,a*.095,-.029,.225,.066,.027,.025)
  ball(0x38252a,a*.087,-.028,.249,.025,.025,.009,7)
  ball(0xfff9ec,a*.082,-.019,.259,.006,.006,.003,7,8)
  ball(skin,a*.096,-.001,.242,.071,.015,.013,6)
  ball(shade,a*.096,-.059,.234,.063,.01,.015,8)
  rod(ink,(a*.034,-.008,.255),(a*.154,-.012,.246),.004,.006,6)
  rod(shade,(a*.045,.069,.248),(a*.155,.081,.187),.004,.002,2)
  rod(shade,(a*.136,-.072,.217),(a*.187,-.042,.181),.004,.002,8)
  rod(shade,(a*.033,-.003,.253),(a*.163,-.002,.201),.012,.013,6)
  rod(ink,(a*.031,.018,.259),(a*.129,.046,.227),.019,.023,2)
  rod(ink,(a*.129,.046,.227),(a*.189,.028,.169),.021,.005,2)
  rod(shade,(a*.04,-.105,.251),(a*.122,-.173,.205),.006,.002,1)
  rod(ink,(a*.207,.093,.146),(a*.235,-.103,.052),.045,.019)
  if pirate:
   for i in range(6):rod(ink,(a*(.19-.021*i),-.17-.017*i,.157+.016*i),(a*(.16-.02*i),-.297-.012*i,.138+.012*i),.04,.006,1)
   rod(ink,(0,-.136,.263),(a*.15,-.169,.213),.017,.024)
 for i in range(11):
  a=(i-5)*.235
  rod(ink,(.22*sin(a),.099,-.215*cos(a)),(.241*sin(a+.08),-.153-.046*sin(4*i),-.226*cos(a)),.065,.016)
 rod(skin,(0,.034,.229),(0,-.1,.283),.022,.042)
 ball(shade,0,-.105,.276,.047,.017,.028)
 ball(0x441920,0,-.178,.244,.102,.024,.019,5,16)
 ball(chalk,0,-.166,.258,.084,.009,.006,7)
 ball(0xc26761,0,-.192,.26,.065,.008,.005,4)
 ball(lip,0,-.205,.245,.091,.009,.013,4)
 ball(ink,0,.022,-.082,.258,.246,.209)
 shape(red if pirate else cloth,[(.046,.259,.274,0),(.11,.287,.292,0),(.225,.27,.258,0),(.313,.165,.178,0),(.341,.001,.001,0)],24,0,.023)
 shape(0x5b1923 if pirate else navy,[(.04,.27,.28,0),(.103,.294,.299,0)],24)
 if pirate:
  for a in [-1,1]:rod(red,(0,.094,-.247),(a*.18,-.214,-.399),.058,.032,10)
  ball(gold,.254,-.144,.015,.024,.039,.023)
 else:
  ball(blue,0,.064,.259,.256,.023,.174)
  for a in [-1,1]:rod(blue,(a*.132,.217,.228),(0,.139,.292),.016,.019)
 end()
 begin(name+' coat',(x0,.71,0))
 shape(cloth,[(-.72,.398,.262,0),(-.67,.386,.26,0),(-.52,.341,.23,0),(-.4,.337,.225,0),(-.35,.359,.243,0),(-.298,.344,.226,0),(-.18,.363,.231,0),(.04,.398,.255,.012),(.204,.443,.276,.017),(.342,.476,.249,0),(.412,.454,.219,0),(.481,.316,.164,0),(.53,.163,.148,0)],28,9,.035)
 shape(skin,[(.414,.184,.174,0),(.54,.145,.138,0),(.738,.151,.155,0)])
 shape(edge,[(-.72,.404,.267,0),(-.676,.401,.268,0)],28,9,.034)
 shape(ink,[(-.47,.362,.25,0),(-.389,.358,.244,0)])
 ball(gold,0,-.43,.254,.074,.044,.013)
 for a in [-1,1]:
  rod(edge,(a*.314,.49,.127),(0,.037,.292),.077,.033)
  rod(edge,(a*.34,.43,-.144),(a*.22,.179,-.256),.078)
  rod(edge,(0,.059,.296),(a*.093,-.284,.278),.049,.021,10)
  for j in range(3):rod(gold,(a*(.32+j*.043),.45,-.095),(a*(.32+j*.043),.45,.126),.011)
  if pirate:
   rod(ink,(a*.325,.35,.207),(0,-.024,.294),.037)
   rod(ink,(0,-.024,.294),(-a*.31,-.417,.167),.037)
  def panel(j,t):
   k=j/12
   w=(.1+.035*k)*sin(t)
   return (a*(.15+.057*k)+w,-.2-k*(.75+.14*a)+.024*cos(t*3)*k,-.253-.105*k+.013*cos(t)+.015*sin(w*80+k*3))
  grid(13,14,red if pirate else navy,panel,11)
  for j in range(2):rod(edge,(0,.18-j*.055,-.28),(a*.21,.26-j*.055,-.24),.016)
 for i in range(4):ball(gold,0,.026-i*.112,.273-.01*i,.019,.019,.012)
 end()
 for a in [-1,1]:
  begin(name+' sleeve'+str(a),(x0+.46*a,.793,0))
  shape(skin,[(-.368,.018,.02,0),(-.29,.132,.133,0),(-.178,.144,.151,.014),(-.08,.157,.153,0),(.156,.133,.131,0)],16)
  shape(cloth,[(-.158,.167,.166,0),(-.069,.184,.18,0),(-.028,.172,.178,0),(.135,.18,.172,0),(.262,.184,.173,0),(.347,.149,.143,0),(.417,.074,.081,0),(.43,.001,.001,0)],18,0,.036)
  shape(edge,[(-.162,.176,.174,0),(-.107,.191,.184,0)],18)
  beginarm=a
  end()
  begin(name+' forearm'+str(a),(x0+.46*a,.248,0))
  shape(skin,[(-.319,.036,.036,0),(-.278,.091,.086,0),(-.186,.094,.101,0),(-.059,.109,.124,.01),(.113,.138,.139,.012),(.212,.135,.129,0),(.28,.12,.118,0),(.346,.043,.04,0)],18)
  for i in range(3):rod(shade,(a*.108,.141,.07-i*.073),(a*.087,-.147,.043-i*.041),.007,.002)
  shape(edge,[(-.232,.104,.105,0),(-.157,.11,.117,0)],16)
  shape(gold,[(-.197,.11,.114,0),(-.177,.113,.119,0)],16)
  end()
  begin(name+' hand'+str(a),(x0+.46*a,-.134,0))
  ball(skin,0,0,0,.102,.143,.117)
  for i in range(4):
   z=(i-1.5)*.054
   rod(skin,(a*.058,-.02,z),(a*.064,-.164+.009*i,z),.032,.028)
   rod(skin,(a*.064,-.164+.009*i,z),(-a*.055,-.163+.009*i,z),.029,.023)
  rod(skin,(-a*.061,.05,.058),(-a*.118,-.079,.059),.046,.034)
  end()
file.close()
bpy.context.scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('Crew-155.blend'))
