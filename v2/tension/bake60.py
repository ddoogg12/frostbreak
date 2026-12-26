"""Run Blender in this directory. Stage coordinates match the V53 rig exporter."""
import os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from bake54 import bake, motion, S, Q, V, Y, Z, X

# Strike, Kuzan weight, Akainu weight, preparation duration, style.
beats=[(53.03,.74,.83,.46,'cross'),(54.22,.65,0,.35,'kick'),
 (55.38,0,1,.48,'drive'),(57.03,1,1,.59,'cross'),
 (64.18,0,.81,.45,'miss'),(65.23,.91,0,.43,'rise'),
 (71.18,.64,.74,.48,'dive'),(72.04,.43,.51,.29,'cross')]

def curves(t,hot):
 for hit,cold,red,span,kind in beats:
  u=t-hit
  w=red if hot else cold
  if not w or not -span<u<.45:continue
  # Reserve the two samples adjacent to contact for the original constraint.
  def load(delay):
   return w*(S(u,-span+delay,-span*.48+delay)-S(u,-span*.46+delay,-.026))
  def release(delay):
   return w*(S(u,.022+delay,.112+delay)-S(u,.112+delay,.41+delay))
  yield kind,load,release

def wind(t,hot):
 d=motion(t,hot)
 sign=1 if hot else -1
 def rot(i,z=0,y=0,x=0):
  d[i]=Q(Z,z)@Q(Y,y)@Q(X,x)@d[i]
 for style,load,release in curves(t,hot):
  hip=load(0);rib=load(.039);arm=load(.075)
  drive=release(0);lag=release(.035)
  k=12 if hot else 5
  other=5 if hot else 12
  # Coil about the vertical axis, with the rear leg trailing the pelvis.
  rot(1,sign*(.061*hip-.044*drive),.128*hip-.058*drive)
  rot(2,sign*(.071*rib-.061*lag),.163*rib-.077*lag)
  rot(3,-sign*.055*rib,-.102*rib)
  rot(4,-sign*(.069*rib-.075*lag),-.156*rib+.096*lag)
  rot(other,-sign*.115*hip,-.19*rib)
  rot(other+2,sign*.175*arm)
  if style!='kick':
   rot(k,sign*.046*arm,.086*arm-.052*lag)
   rot(k+1,-sign*(.34 if style=='rise' else .218)*arm,.071*arm)
   rot(k+2,sign*.38*load(.089),-.088*arm)
   rot(k+3,-sign*.11*arm)
  for j,r in [(k+4,1),(other+4,-.62)]:
   rot(j,sign*(r*.21*hip-.107*lag),-.105*hip)
   rot(j+1,sign*(.23*load(.021)+.125*lag))
   rot(j+2,-sign*.161*load(.048))
 return d

def center(t,hot):
 p=V((0,0,0))
 for style,load,release in curves(t,hot):
  a,b=load(.025),release(.009)
  rise=style=='rise'; clash=style in ('cross','dive')
  p.x+= (1 if hot else -1)*(-(.20 if hot else .145)*a+(-.09 if clash else .082)*b)
  p.y+=(-.104 if not rise else -.068)*a+(.094 if rise else -.058)*b
  p.z+=.047*a-.032*b
 # Preserve air between the oversized gauntlets until the last frames.
 u=t-57.03
 p.x+=(1 if not hot else -1)*.155*(S(u,-.32,-.115)-S(u,-.103,-.015))
 return p

if __name__=='__main__':bake('60',wind,center)
