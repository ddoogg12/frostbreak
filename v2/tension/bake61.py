"""Guard transitions, follow-through and eye cues on the two V60 armatures."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from bake60 import wind,center,bake,S,Q,Y,Z,X

def window(t,a,b,c,d):return S(t,a,b)-S(t,c,d)

def pose(t,hot):
 d=wind(t,hot)
 def turn(i,z=0,y=0,x=0):d[i]=Q(Z,z)@Q(Y,y)@Q(X,x)@d[i]
 def w(*a):return window(t,*a)
 # Return the striking side to guard while the other arm protects the ribs.
 sign=1 if hot else -1
 k=12 if hot else 5
 other=5 if hot else 12
 guard=w(53.21,53.54,53.72,54.13)+w(54.56,54.81,54.96,55.29)+w(55.68,56.03,56.21,56.75)+w(61.61,61.98,62.87,63.44)
 turn(other+1,sign*.21*guard,-.14*guard)
 turn(other+2,sign*.34*guard)
 turn(k+2,sign*.23*guard)
 turn(2,-sign*.052*guard,.068*guard)
 turn(4,sign*.043*guard,-.075*guard)
 if hot:
  chase=w(63.74,64.06,64.31,64.87)
  over=w(64.18,64.36,64.54,65.11)
  recover=w(64.39,64.73,64.89,65.2)
  turn(1,-.061*over,-.108*over)
  turn(2,-.11*over,.127*recover)
  turn(3,-.098*chase,-.073*over)
  turn(4,-.09*chase+.16*over+.085*recover,.13*over)
  turn(13,.25*over);turn(14,.18*over+.28*recover)
  turn(6,.25*recover,-.165*recover);turn(7,.39*recover)
  turn(9,-.18*over);turn(10,.24*over)
 else:
  read=w(63.63,63.94,64.07,64.37)
  slip=w(63.86,64.135,64.32,64.64)
  enter=w(64.28,64.62,64.87,65.18)
  coil=w(64.38,64.78,64.97,65.19)
  turn(1,.101*enter,-.14*slip+.125*coil)
  turn(2,.13*enter,.23*slip-.13*coil)
  turn(3,-.085*read-.16*enter,-.116*slip)
  turn(4,.064*read-.35*enter-.11*slip,-.152*slip+.052*coil)
  turn(5,-.139*enter,.123*coil)
  turn(6,.10*enter,-.29*coil);turn(7,.09*coil,-.18*coil)
  turn(13,-.29*slip-.31*enter,-.22*enter)
  turn(14,-.48*slip-.44*enter)
  turn(9,-.29*enter);turn(10,.49*enter);turn(11,-.23*enter)
  turn(16,-.24*coil);turn(17,.39*coil);turn(18,-.19*coil)
 return d

def travel(t,hot):
 p=center(t,hot)
 def w(*a):return window(t,*a)
 if hot:
  follow=w(64.33,64.7,64.81,65.19)
  p.x+=.63*follow
  p.y+=.105*w(64.11,64.31,64.4,64.59)-.082*follow
  p.z+=.21*w(63.94,64.19,64.42,64.77)
 else:
  # Step inside the missed cross. Stay below the forearm until the hips unwind.
  p.x-=.19*w(64.13,64.38,64.49,64.87)+.87*w(64.32,64.77,64.85,65.2)
  p.y-=.082*w(63.94,64.13,64.37,64.58)+.42*w(64.31,64.64,64.79,65.13)
  p.z-=.22*w(63.91,64.19,64.41,64.78)
 return p

def eyes(t,hot):
 # Aim before the neck turns. Blend away before the existing impact blink.
 side=1 if hot else -1
 target=window(t,63.51,63.74,65.12,65.21)
 watch=window(t,63.78,64.04,64.17,64.34)
 chin=window(t,64.16,64.29,64.96,65.2)
 guard=sum(window(t,h-.41,h-.27,h-.14,h-.035) for h in (53.03,54.22,55.38,57.03,60.37,60.93,61.49,71.18,72.04))
 return side*(.52+.34*watch+.19*guard),(-.16-.59*watch-.16*chin if hot else -.12+.33*watch+.7*chin),max(target,.72*guard)

if __name__=='__main__':bake('61',pose,travel,eyes)
