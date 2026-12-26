"""Blender 4.5. Export a short independently playable reply over the V62 performance."""
import os,sys,base64,json,struct
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from bake62 import bake,recovery,path,sight,W,Q,X,Y,Z

def riposte(t,hot):
 d=recovery(t,hot)
 u=t-66.4
 def r(i,z=0,y=0,x=0):d[i]=Q(Z,z)@Q(Y,y)@Q(X,x)@d[i]
 if hot:
  brace=W(u,0,.078,.12,.33)
  shock=W(u,.145,.214,.239,.425)
  lag=W(u,.18,.267,.28,.46)
  r(5,.23*brace);r(6,.53*brace,-.21*brace);r(7,.62*brace)
  r(2,.36*shock,-.23*shock);r(1,.13*lag,.14*lag)
  r(3,-.13*shock+.19*lag);r(4,.18*lag)
  r(13,-.31*lag);r(14,.36*lag);r(9,-.34*lag);r(17,.39*lag)
 else:
  load=W(u,0,.051,.062,.14)
  pop=W(u,.044,.155,.182,.337)
  turn=W(u,.07,.184,.213,.38)
  tail=W(u,.12,.24,.27,.46)
  r(1,.13*load-.16*pop,.34*load-.29*pop)
  r(2,.11*load-.19*pop,.18*load-.36*turn)
  r(3,-.16*load+.12*turn);r(4,.16*turn,.26*turn)
  r(5,-.22*pop,-.21*turn);r(6,.34*load-.47*turn);r(7,.32*load-.23*pop)
  r(12,.26*turn);r(13,.36*pop,-.35*turn);r(14,-.49*tail)
  r(9,-.48*load+.43*pop);r(10,.66*load+.28*tail);r(11,-.3*tail)
  r(16,-.38*turn);r(17,.55*turn);r(18,-.24*turn)
 return d

def leap(t,hot):
 p=path(t,hot);u=t-66.4
 if hot:
  p.x-=.36*W(u,.146,.234,.25,.46)
  p.y+=.22*W(u,.148,.242,.27,.46)
 else:
  k=W(u,.026,.164,.195,.46)
  p.x-=1.42*k;p.y+=1.72*k-.115*W(u,0,.043,.05,.10);p.z+=.68*k
 return p
bake('63',riposte,leap,sight,units=5500)
# The browser plays only the difference on an AI decision, not on a fixed frame.
def read(ver):return json.load(open('impact%d.json'%ver))
before,after=read(62),read(63)
def rows(c):
 raw=base64.b64decode(c['stream']);travel=base64.b64decode(c['travel'])
 for f in range(924,953):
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
json.dump(out,open('reply63.json','w'),separators=(',',':'))
