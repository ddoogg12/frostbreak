# Sculpt in head-local millimetres, front along X.
from math import exp,sqrt
def bump(y,z,w,h):return np.exp(-(y/w)**2-(z/h)**2)
rings=np.array([[1716,49,82],[1728,83,124],[1750,115,143],[1770,130,136],[1809,127,134],[1843,135,124],[1864,141,123],[1891,138,116],[1910,141,131],[1945,131,102],[1994,109,86],[2045,49,49]])
def width(z):return np.interp(z,rings[:,0],rings[:,1])
def front(y,z):
 u=abs(y)
 x=np.interp(z,rings[:,0],rings[:,2])*max(.001,1-(u/width(z))**3)**.41
 x+=14*bump(u-87,z-1856,31,21)-9*bump(u-54,z-1884,36,13)
 x+=12*bump(u-43,z-1904,45,12)+39*bump(u,z-1869,16,41)+16*bump(u,z-1852,21,12)+15*bump(u-24,z-1851,13,11)
 x-=7*bump(u-75+.73*(z-1806),z-1826,6,32)+7*bump(u,z-1780,63,8)
 return x
def pt(x,y,z):return (x*.001,y*.001,z*.001)
tint=(.52,.23,.107);shade=(.198,.059,.023);ink=(.042,.009,.005)
pts=[];faces=[];colors=[];N=96
for j,z in enumerate(np.linspace(1716,2045,94)):
 for i in range(N):
  a=i*2*pi/N;y=width(z)*sin(a);u=abs(y)
  x=front(y,z) if cos(a)>=0 else 134*cos(a)
  q=1-.42*bump(u-56,z-1887,49,16)-.19*bump(u-74+.73*(z-1806),z-1826,8,29)-.29*bump(u,z-1840,32,8)-.28*bump(u,z-1780,64,9)-.25*bump(u-90,z-1815,19,36)
  q*=.76+.24*min(1,max(0,(z-1740)/57))
  q*=1+.018*sin(1.81*y+.54*z)*sin(.84*z)+.045*bump(u-73,z-1851,35,14)-.14*bump(u-24,z-1905,17,16)
  pts.append(pt(x,y,z));colors.append(np.array(tint)*q)
  k=j*N+i;l=j*N+(i+1)%N
  if j:faces.append((k-N,l-N,l,k))
append('Face','Skull',pts,faces,colors)
def strip(path,col,depth=1.25,bone='Skull'):
 vs=[];fs=[]
 fine=[]
 for a,c in zip(path,path[1:]):
  n=max(1,int(abs(a[0]-c[0])/3))
  for i in range(n):fine.append(tuple(q+(r-q)*i/n for q,r in zip(a,c)))
 path=fine+[path[-1]]
 for j,(y,z,r) in enumerate(path):
  for dz in [-r,r]:
   vs.append(pt(front(y,z+dz)+depth,y,z+dz))
  k=2*j
  if j:fs.append((k-2,k,k+1,k-1) if y>path[j-1][0] else (k,k-2,k-1,k+1))
 append('Face',bone,vs,fs,col)
for side in [-1,1]:
 def line(path,col,d=1.25):strip([(side*y,z,r) for y,z,r in path],col,d)
 line([(21,1881,1),(34,1884,5),(52,1887,8),(68,1890,6),(85,1893,.6)],(.83,.72,.55),2.5)
 line([(20,1884,.5),(40,1890,2),(63,1896,1.9),(88,1894,1),(97,1896,.1)],ink,4)
 line([(22,1880,.2),(42,1878,1.1),(65,1881,1),(86,1893,.5)],shade,3.4)
 line([(8,1891,.6),(26,1896,5),(54,1904,6),(85,1911,4),(110,1913,.2)],black,5.2)
 line([(11,1895,.6),(19,1906,1),(34,1917,.2)],shade,2)
 line([(36,1872,.2),(70,1873,1.4),(100,1883,.2)],shade)
 line([(68,1869,.3),(86,1868,1.15),(106,1878,.15)],shade)
 line([(14,1848,.25),(24,1850,2.2),(31,1848,.4)],ink,3)
 line([(31,1851,.6),(45,1842,1.7),(64,1820,2.1),(80,1793,.2)],shade,2.2)
 line([(98,1859,.3),(108,1842,2.2),(112,1802,1.4),(103,1783,.2)],shade,2)
 line([(49,1776,.4),(77,1765,1.7),(101,1765,.2)],ink,2)
 line([(4,1777,.8),(18,1777,1),(47,1765,.3)],shade)
 line([(37,1888,.1),(39,1887,4.2),(44,1887,6.1),(48,1887,5),(50,1887,.6)],black,6.3)
 line([(40,1889,.35),(42,1889,1.15),(43,1889,.12)],(.99,.94,.84),7.4)
for color,dy,r,d in [(ink,0,15,2),((.85,.73,.55),1,9,4),(shade,-15,2.4,3)]:
 strip([(y,1812-15*(y/70)**2+dy,.4+r*(1-(y/70)**4)) for y in range(-70,71,5)],color,d,'Jaw')
strip([(y,1811-15*(y/70)**2,.52) for y in range(-59,60,4)],shade,5.4,"Jaw")
for y in range(-50,51,14):
 strip([(y,1805-15*(y/70)**2,.55),(y+1,1812-15*(y/70)**2,.37)],shade,6,'Jaw')
# leaf wrapper and ember
for j in range(13):
 vs=[];fs=[]
 for k in (j,j+1):
  for i in range(14):
   a=i*math.tau/14;r=10 if k<12 else 9
   vs.append(pt(119+9*k,-48-5*k+r*cos(a),1798-2.1*k+r*sin(a)))
   if k>j:fs.append((i,(i+1)%14,(i+1)%14+14,i+14))
 if j==12:fs.append(tuple(range(14,28)))
 append('Face','Jaw',vs,fs,[(.083,.025,.008),(.119,.041,.016),(.092,.03,.009)][j%3] if j<11 else ((.91,.127,.004) if j==11 else (.128,.089,.073)))
