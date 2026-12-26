"""Blender 4.5. Run after V54. Distances in m, axis order in exported deltas is glTF XYZ."""
import bpy,os,json,struct,base64,math
from math import sin,exp,pi,tanh
from mathutils import Vector
target=json.load(open('targets55.json'))
def S(t,a,b):
 u=min(1,max(0,(t-a)/(b-a)));return u*u*(3-2*u)
def pulse(t,a,b,c,d):return S(t,a,b)-S(t,c,d)
def G(x,w):return exp(-(x/w)**2)
def clamp(x):return max(-1,min(1,x))
def encode(data):return base64.b64encode(data).decode()
def dynamics(red):
 # Three damped sections. External forcing follows chest acceleration and contact impulses.
 a=[0.]*3;v=[0.]*3;look=[0.,0.];ret=[]
 def pos(i):return Vector(target[max(0,min(660,i))][red][2:])
 for f in range(1321):
  t=51+f/60;i=f//2;w=f%2*.5
  gx,gy=[target[i][red][j]*(1-w)+target[min(660,i+1)][red][j]*w for j in (0,1)]
  focus=S(t,51.09,51.52)
  hits=[(54.22,.73),(65.23,1.)] if red else [(55.38,1.)]
  pressure=blink=grimace=blow=bloom=0.
  for h,strength in hits:
   u=t-h
   pressure+=strength*pulse(u,-.008,.039,.063,.166)
   bloom+=strength*(pulse(u,.018,.085,.12,.235)-.29*pulse(u,.167,.234,.24,.37))
   blink+=strength*pulse(u,-.014,.045,.126,.25)
   grimace+=strength*pulse(u,-.029,.077,.27,.6)
   blow+=strength*pulse(u,.018,.065,.149,.27)
  for h in [53.03,57.03,60.37,60.93,61.49,71.18,72.04]:
   u=t-h
   blink+=.55*pulse(u,-.02,.026,.055,.154)
   blow+=.51*pulse(u,0,.05,.11,.23)
  for h in ([53.69,56.14,59.41,63.18,66.44,69.47] if red else [52.42,54.76,58.52,62.42,64.49,68.9]):
   blink+=.93*pulse(t-h,-.04,0,.012,.086)
  exert=.12+.05*sin(t*4)
  for h in ([55.38,64.18,66.94,67.56,68.25,71.18] if red else [54.22,60,60.44,61,64.18,65.23,71.18]):
   exert+=.79*pulse(t-h,-.53,-.09,.087,.38)
  for k,g in enumerate([gx,gy]):
   desired=tanh(g*2.25)*(1-min(1,blink))
   look[k]+=.36*(desired-look[k])
  acc=(pos(i+2)+pos(i-2)-2*pos(i))*225
  force=.115*sin(t*6.4)+.09*sin(t*10.3)+.43*tanh((acc.x*(1 if red else -1)+.22*acc.y)/55)+1.35*blow
  for j,(freq,damping) in enumerate([(30,.86),(21,.57),(15,.44)]):
   drive=force if j==0 else a[j-1]
   v[j]+=((drive-a[j])*freq**2-2*damping*freq*v[j])/60
   a[j]+=v[j]/60
  ret.append([clamp(x)*focus for x in (exert+.41*grimace,blink,pressure,bloom+.23*grimace,*look,*a)])
 return ret
def shape(i,co,red,face):
 x,y,z=co.x,co.z,-co.y
 if not face:
  u=S(1.76-y,0,1.07)
  pin=S(1.74-y,.01,.42)*(S(-x,.025,.38) if red else 1.)
  wave=sin((z if red else x)*12+u*6)
  def bend(b):
   return (-b*.195,b*(.102+.062*wave),b*(.04+.086*wave)) if red else (b*(.051+.075*wave),b*(.1+.049*wave),-b*.205)
  return [bend(pin*(1-u)**2),bend(pin*2*u*(1-u)),bend(pin*u*u)]
 side=z if red else x;fw=x if red else z
 front=S(fw,.055,.108)
 eye=1.888 if red else 1.991
 l=abs(side);dist=l-(.049 if red else .037)
 def move(dx,dy,dz):return (dz*front,dy*front,dx*front) if red else (dx*front,dy*front,dz*front)
 brow=G(y-eye-.018,.017)*G(dist,.041)
 cheek=G(y-eye+.028,.026)*G(dist-.014,.041)
 jaw=G(y-(1.798 if red else 1.883),.046)*G(l-.067,.044)
 chin=G(y-(1.778 if red else 1.86),.047)*G(side-.012,.064)
 sign=1 if side>0 else -1
 dy=y-eye
 lid=G(dist,.042)*G(dy,.023)
 pupil=red and (12939<=i<=12948 or 13369<=i<=13378)
 return [move(.004*sign*jaw,-.006*brow+.003*cheek,.003*brow+.004*jaw),
  move(0,-.85*dy*lid,.002*cheek),
  move(.008*side/.08*chin,.012*chin+.002*jaw,-.014*chin),
  move(.006*sign*jaw,.005*cheek+.003*jaw,.004*cheek+.004*jaw),
  move(.005 if pupil else 0,0,0),move(0,.0026 if pupil else 0,0)]
result={}
for red,name in enumerate(['Kuzan','Akainu']):
 bpy.ops.wm.open_mainfile(filepath=os.path.abspath(name+'54.blend'))
 sc=bpy.context.scene
 tracks=dynamics(red)
 out={'stream':encode(b''.join(struct.pack('<9h',*[round(32000*x) for x in r])for r in tracks))}
 for face,n,marker in [(True,'Face' if red else 'sculpted','Scowl' if red else 'Glare'),(False,'Coat' if red else 'windCape','Wake' if red else 'Gust 014')]:
  o=next(o for o in sc.objects if o.type=='MESH' and o.data.shape_keys and marker in o.data.shape_keys.key_blocks)
  keys=['Brace55','Blink55','Contact55','Cheek55','LookSide55','LookUp55'] if face else ['Shoulder55','Fold55','Trail55']
  if face and not red:keys=keys[:4]
  values=[shape(i,v.co,red,face) for i,v in enumerate(o.data.vertices)]
  channels=[]
  for j,key in enumerate(keys):
   sk=o.shape_key_add(name=key,from_mix=False);sk.slider_min=-1
   buf=bytearray();scale=1000000 if face else 100000
   for i,v in enumerate(sk.data):
    x,y,z=values[i][j];v.co+=Vector((x,-z,y))
    diff=v.co-o.data.vertices[i].co
    q=[round(h*scale) for h in (diff.x,diff.z,-diff.y)]
    if max(map(abs,q))>3:buf.extend(struct.pack('<H3h',i,*q))
   channels.append(encode(buf))
   for f,row in enumerate(tracks):
    sk.value=row[j if face else j+6]
    sk.keyframe_insert(data_path='value',frame=f+1)
  out[n]=dict(count=len(values),delta=channels)
  print(n,len(values),[len(b) for b in channels])
 result[name]=out
 sc.frame_set(859);bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'55.blend'),compress=True)
json.dump(result,open('detail55.json','w'),separators=(',',':'))
