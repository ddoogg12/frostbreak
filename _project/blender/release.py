"""Blender 4.5, run with Teach-151.blend open. Add the missing middle performance."""
import bpy, math, os, json, struct, gzip
from math import sin,cos,exp
from mathutils import Quaternion,Vector
scene=bpy.context.scene
names=['spine','teachneck','cloak','teachface','teachjaw']+[part+str(side) for side in (-1,1) for part in ['shoulder','elbow','palm']]+['digit'+str(side)+'_'+str(j) for side in (-1,1) for j in range(4)]
objects=[bpy.data.objects[n] for n in names]
def ease(t,a,b):
 v=max(0,min(1,(t-a)/(b-a)));return v*v*(3-2*v)
def anim(n,t):
 def g(a,b,c,d):return ease(t,a,b)*(1-ease(t,c,d))
 def b(x,w):return exp(-((t-x)/w)**2)
 draw=g(12.3,13.56,15.41,16.11)
 sweep=g(15.62,16.27,18.06,19.25)
 press=g(18.58,19.24,21.79,23.31)
 brace=g(23.07,25.71,26.93,27.52)
 release=g(26.94,27.45,32.36,34.18)
 twist=g(32.38,33.28,34.91,36.38)
 relax=g(35.14,36.75,37.86,38.97)
 punch=b(27.47,.23)-.43*b(27.81,.26)
 pulse=b(16.23,.24)+b(19.17,.22)+b(28.94,.21)+b(31.23,.25)
 breath=.046*sin(2.67*t)*g(12,13,37,39)
 if n=='spine':return (.23*draw+.34*press+.46*brace-.21*release-.17*punch+.13*twist+breath,.41*draw-.51*sweep+.18*brace-.28*release+.61*twist-.27*relax,.12*draw-.12*sweep-.09*release)
 if n=='teachface':return (-.11*draw-.16*brace+.08*press-.11*release,.21*sweep-.25*twist,.08*relax)
 if n=='teachneck':return (.09*press-.14*punch-.07*pulse,-.23*draw+.27*sweep+.24*release-.26*twist,.07*brace)
 if n=='teachjaw':return (.11*draw+.37*release+.13*pulse+.11*twist,0,0)
 if n=='cloak':return (.16*press+.34*release+.12*pulse+.16*punch,.16*draw-.3*twist,.14*release)
 a=-1 if '-' in n else 1
 reach=draw if a<0 else sweep
 guard=sweep if a<0 else draw
 if n.startswith('shoulder'):return (-.96*reach-.31*guard-.53*press+.38*brace-.72*release-.36*twist-.24*relax-.19*pulse, a*(-.42*reach+.18*brace+.3*twist),a*(.37*reach+.24*guard+.37*brace+1.02*release+.22*punch+.42*relax))
 if n.startswith('elbow'):return (-.84*guard-.48*brace+.32*reach+.28*press+.29*release+.19*punch-.38*twist-.19*pulse,0,a*.19*brace)
 if n.startswith('palm'):return (.42*reach+.42*press-.4*brace+.21*release+.24*punch,a*(.33*reach-.46*release),a*.24*guard)
 return ((.52*guard+.51*brace-.21*reach-.28*release)*(.84+.045*int(n[-1])),0,0)
tracks=[]
for o in objects:
 if not o.animation_data or not o.animation_data.action:
  print("new channel",o.name);o.rotation_mode="QUATERNION"
  for frame in (361,1171):o.keyframe_insert(data_path="rotation_quaternion",frame=frame)
 action=o.animation_data.action
 curves=[action.fcurves.find('rotation_quaternion',index=i) for i in range(4)]
 start=Quaternion([c.evaluate(361) for c in curves]);end=Quaternion([c.evaluate(1171) for c in curves])
 for c in curves:
  for i in range(len(c.keyframe_points)-1,-1,-1):
   if 361<c.keyframe_points[i].co.x<1171:c.keyframe_points.remove(c.keyframe_points[i],fast=True)
  c.update()
 lag=.092 if 'palm' in o.name or 'digit' in o.name else .045 if 'elbow' in o.name else .13 if o.name=='cloak' else 0
 for f in range(364,1171,3):
  t=(f-1)/30
  base=start.slerp(end,ease(t,34,39))
  x,y,z=anim(o.name,t-lag)
  q=base@Quaternion((1,0,0),x)@Quaternion((0,0,1),y)@Quaternion((0,-1,0),z)
  for c,k in zip(curves,q):c.keyframe_points.insert(f,k,options={'FAST'}).interpolation='LINEAR'
 for c in curves:c.update()
 tracks.append(curves)
buf=bytearray()
for f in range(361,1172,3):
 for curves in tracks:
  w,x,y,z=Quaternion([c.evaluate(f) for c in curves]).normalized()
  buf.extend(struct.pack('<4h',*[round(k*32767) for k in (x,z,-y,w)]))
print(len(buf),names,flush=True)
import base64
with gzip.GzipFile('release156.gz','wb',mtime=0) as out:out.write(json.dumps(base64.b64encode(buf).decode()).encode())
scene.frame_set(825)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('Teach-156.blend'))
