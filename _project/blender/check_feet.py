import bpy, math
scene=bpy.context.scene
rigs=[a for a in bpy.data.objects if a.type=='ARMATURE']
for a in rigs:
 assert len(a.data.bones)==32 and a.animation_data.action
 assert sum(b.use_deform for b in a.data.bones)==30
 worst=0
 for f in [1,a['plant_frame'],a['hit_frame'],a['hit_frame']+4,42]:
  scene.frame_set(f)
  for side in ['.R','.L']:
   b=a.pose.bones['Foot'+side];pin=a.pose.bones['Plant'+side]
   worst=max(worst,(b.head-pin.head).length/a['height'])
 assert worst < .0005,(a.name,worst)
 print(a.name,a['action'],round(worst*100,4),'%',flush=True)
scene.frame_set(1)
count=verts=mixed=0
for a in bpy.data.objects:
 if a.type!='ARMATURE': continue
 assert len(a.data.bones)==32 and a.animation_data.action
 ob=a.children[0]
 assert ob.modifiers[0].object==a
 count+=1
 for v in ob.data.vertices:
  assert abs(sum(g.weight for g in v.groups)-1)<.0001
  mixed+=len(v.groups)>1
  verts+=1
print('RIG QA',count,verts,mixed)
assert count==21
