"""Left shoulder braces, right arm folds across the chest and unloads."""
import sys,os,base64,json,struct
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from bake62 import bake,recovery,path,sight,W,Q,X,Y,Z
def counter(t,hot):
 d=recovery(t,hot)
 u=t-66.4
 def r(i,z=0,y=0,x=0):d[i]=Q(Z,z)@Q(Y,y)@Q(X,x)@d[i]
 guard=W(u,.02,.125,.165,.29)
 recoil=W(u,.14,.218,.244,.385)
 step=W(u,.216,.43,.474,.78)
 tip=W(u,.28,.46,.514,.80)
 if hot:
  r(1,.19*recoil-.22*step,.23*guard-.31*step)
  r(2,.13*recoil-.38*step,.18*guard-.32*tip)
  r(3,-.12*guard+.13*tip);r(4,-.14*recoil+.19*tip)
  r(5,.14*guard);r(6,.51*guard-.22*tip,-.23*guard);r(7,.62*guard)
  r(12,.16*guard-.22*tip,.18*recoil)
  r(13,.37*guard-.4*tip,-.25*guard);r(14,.95*guard+.36*recoil-.16*tip);r(15,-.21*guard)
  r(9,-.53*guard+.35*tip);r(10,.55*guard+.27*tip)
  r(16,.38*step);r(17,.52*recoil+.26*tip)
 else:
  r(1,-.13*step,.28*tip);r(2,-.17*tip,-.16*step)
  r(4,.21*step);r(13,-.38*step);r(14,-.47*step)
  r(16,-.35*tip);r(17,.46*tip)
 return d
def travel(t,hot):
 p=path(t,hot);u=t-66.4
 if hot:
  k=W(u,.185,.47,.5,.80)
  p.x+=2.18*k-.18*W(u,.14,.21,.23,.34)
  p.y-=2.36*k
 else:
  p.z-=.86*W(u,.32,.51,.56,.8)
  p.x+=.43*W(u,.31,.49,.56,.8)
 return p
bake('64',counter,travel,sight,units=4800)
def read(ver):return json.load(open('impact%d.json'%ver))
before,after=read(62),read(64)
def rows(c):
 raw=base64.b64decode(c['stream']);travel=base64.b64decode(c['travel'])
 for f in range(924,973):
  k=c['times'].index(f) if f in c['times'] else -1
  rot=struct.unpack_from('<72h',raw,k*144) if k>=0 else (0,0,0,32766)*18
  yield ([Q((rot[j+3],*rot[j:j+3])).normalized() for j in range(0,72,4)],
    [x/c['units'] for x in struct.unpack_from('<3h',travel,6*f)])
out={}
for name,c in before.items():
 raw=bytearray()
 for i,((a,p),(b,v)) in enumerate(zip(rows(c),rows(after[name]))):
  vals=[round((y-x)*10000) for x,y in zip(p,v)]
  for l,h in zip(a,b):
   q=l.inverted()@h
   if q.w<0:q.negate()
   vals.extend(round(x*32766) for x in (q.x,q.y,q.z,q.w))
  raw.extend(struct.pack('<75h',*vals))
 out[name]=dict(names=c['names'],stream=base64.b64encode(raw).decode())
json.dump(out,open('reply64.json','w'),separators=(',',':'))
