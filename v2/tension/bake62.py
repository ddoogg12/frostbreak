"""60 Hz recovery, aerial counter and defensive tuck, stage axes in metres."""
import os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from bake61 import pose,travel,eyes,bake,window as W,Q,X,Y,Z

def recovery(t,hot):
 d=pose(t,hot)
 def rot(i,z=0,y=0,x=0):d[i]=Q(Z,z)@Q(Y,y)@Q(X,x)@d[i]
 brake=W(t,65.52,65.92,65.97,66.29)
 face=W(t,65.65,65.94,66.42,66.78)
 wind=W(t,65.72,66.02,66.06,66.34)
 drive=W(t,66.01,66.38,66.43,66.94)
 follow=W(t,66.39,66.54,66.58,66.99)
 if hot:
  # Arrest backward spin with the knees. Torso follows hips, then arm extends.
  rot(1,-.26*brake-.21*drive,.32*wind-.21*drive)
  rot(2,-.17*brake-.44*drive+.24*wind,.19*wind-.23*drive)
  rot(3,-.19*face+.16*drive);rot(4,-.21*face+.26*drive)
  rot(9,-.64*brake+.31*drive);rot(10,.96*brake+.16*follow)
  rot(16,-.33*brake+.44*drive);rot(17,.64*brake+.22*drive)
  rot(11,-.24*brake);rot(18,-.17*brake)
  rot(5,.28*brake,-.18*drive);rot(6,.49*brake+.44*drive,-.35*brake)
  rot(7,-.31*brake+.35*drive)
  rot(12,.12*wind-.12*drive,.16*wind)
  rot(13,-.51*wind-.17*follow,.22*wind)
  rot(14,.74*wind+.26*follow)
  rot(15,-.14*wind)
 else:
  guard=W(t,65.77,66.14,66.41,66.84)
  rot(2,-.09*guard,-.23*drive);rot(4,-.27*guard,.19*drive)
  rot(6,-.29*guard);rot(7,-.35*guard);rot(13,-.24*guard)
  rot(9,-.26*drive);rot(10,.51*drive);rot(16,-.13*drive);rot(17,.33*drive)
 return d

def path(t,hot):
 p=travel(t,hot)
 if hot:
  drive=W(t,66.01,66.405,66.43,67.03)
  p.x+=3.52*drive
  p.y+=.25*W(t,65.74,65.96,66,66.19)-3.63*drive
  p.z+=.31*drive
 return p

def sight(t,hot):
 if t<=65.35 or t>=67.1:return eyes(t,hot)
 return (.31 if hot else -.39,-.52 if hot else .51,W(t,65.52,65.88,66.65,67.09))

if __name__=='__main__':bake('62',recovery,path,sight,units=8000)
