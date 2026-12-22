const fs = require('node:fs')
const assert = require('node:assert/strict')
const { gunzipSync } = require('node:zlib')
const { createHash } = require('node:crypto')
const html = fs.readFileSync('dist/index.html', 'utf8')
const boot = JSON.parse(html.match(/const parts=(\[\[.*?\]\])/)[1])

function unpack([name, size]) {
  const bytes = fs.readFileSync('dist/' + name)
  assert.equal(bytes.length, size)
  assert.equal(createHash('sha256').update(bytes).digest('hex').slice(0, 16) + '.bin', name)
  return gunzipSync(bytes)
}
const code = Buffer.concat(boot.map(unpack)).toString('utf8')
const groups = JSON.parse(code.match(/const manifest=(.*), callbacks=new Map/)[1])
assert(!/ASSET\("|WORKER_FILE|STREAM_MANIFEST/.test(code))
assert(code.includes('window.frostReady127=true'))
for (const {files, parts} of groups) {
  const data = Buffer.concat(files.map(unpack))
  let offset = 0
  for (const [name, start, size] of parts) {
    assert.equal(start, offset, name)
    offset += size
  }
  assert.equal(offset, data.length)
}
console.log('Verified boot, hashes and stream offsets')

// The Blender clip is frame-major, with one signed 16-bit xyzw tuple per joint.
const motion = Buffer.from(JSON.parse(gunzipSync(fs.readFileSync('assets/inline/release156.gz'))), 'base64')
const joints = 19, frames = 271
assert.equal(motion.length, frames * joints * 8)
for (let j = 0; j < joints; j++) {
  let previous, travel = 0
  for (let f = 0; f < frames; f++) {
    const offset = (f * joints + j) * 8
    const q = [0, 2, 4, 6].map(k => motion.readInt16LE(offset + k) / 32767)
    const length = Math.hypot(...q)
    assert(Math.abs(length - 1) < 0.00004, 'Invalid rotation at ' + offset)
    const unit = q.map(v => v / length)
    if (previous) {
      const dot = Math.abs(unit.reduce((n, v, i) => n + previous[i] * v, 0))
      travel += 2 * Math.acos(Math.min(1, dot))
    }
    previous = unit
  }
  assert(travel > 0.01, 'Frozen Blender channel ' + j)
}
console.log('Verified 19 animated channels across 271 samples')

// A broken mesh offset can otherwise read the following character's pose.
const skin = JSON.parse(gunzipSync(fs.readFileSync('assets/inline/skin158.gz')))
const roster = 'Ice Lava Flame Quake Light Marksman Phoenix Teach Newgate Sengoku Crew0 Crew1 Crew2 Crew3 Crew4 Extras0 Extras1 Deck QuakeCrowd RoadMarine RoadPirate'.split(' ')
assert.deepEqual(Object.keys(skin).sort(), roster.sort())
let vertices = 0
for (const [actor, [meshes, scale, packed]] of Object.entries(skin)) {
  const raw = Buffer.from(packed, 'base64')
  let offset = 0, lag = 0, id = -1
  assert(scale > 0 && Number.isFinite(scale))
  for (const [i, count, start] of meshes) {
    assert(i > id && count > 0, actor)
    id = i
    assert.equal(start, offset, actor)
    offset += count
  }
  assert.equal(raw.length, offset * 10, actor)
  const peak = [0, 0, 0]
  for (let i = 0; i < raw.length; i += 10) {
    assert(raw[i + 3] <= 127)
    lag = Math.max(lag, raw[i + 3])
    for(let j = 0; j < 3; j++) {
      const k = i + [0, 4, 7][j]
      peak[j] = Math.max(peak[j], Math.abs(raw.readInt8(k)), Math.abs(raw.readInt8(k+1)), Math.abs(raw.readInt8(k+2)))
    }
  }
  assert(peak.every(x => x > 0) && lag > 0, actor)
  vertices += offset
}
console.log('Blender poses verified', roster.length, 'rigs', vertices, 'vertices')

// Each local shape must match the corresponding skinned buffer exactly.
const impacts = JSON.parse(gunzipSync(fs.readFileSync('assets/inline/impact159.gz')))
for (const name of ['Teach','Newgate','Sengoku']) {
  const shapes = impacts[name]
  const counts = new Map(skin[name][0].map(([,n,,id])=>[id,n]))
  let previous = -1
  for (const region of ['Contact','Forearm','Shoulder','Ribs','Core','Brace','Cape','Hem']) {
    if (!shapes[region] && (region==='Brace' && name!=='Teach' || name==='Sengoku' && ['Cape','Hem'].includes(region))) continue
    const [curve, channels] = shapes[region]
    if (region==="Cape") previous = shapes.Shoulder[0].indexOf(Math.max(...shapes.Shoulder[0]))
    const peak = curve.indexOf(Math.max(...curve))
    assert(peak > previous && curve[peak] > .94 && Math.min(...curve)<0)
    assert(curve[0]===0 && curve.at(-1)===0 && curve.every(Number.isFinite))
    previous = peak
    for (const [id, [scale, packed]] of Object.entries(channels)) {
      assert(scale>0 && Number.isFinite(scale))
      assert.equal(Buffer.from(packed,'base64').length,6*counts.get('145.'+id),id)
    }
  }
}
console.log('Verified impact topology, delayed peaks and return to rest')

// The visual clock must never rewind or shift the instant of first contact.
const clockCode = fs.readFileSync('src/abyss/contact.js','utf8').match(/function duelTime160[^]*?\n \}/)[0]
const visual = require('node:vm').runInNewContext('('+clockCode+')', {
  hill(x) { x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x) }
})
assert.equal(visual(76.58),76.58)
assert(Math.abs(visual(77.30)-76.7312)<1e-6)
assert.equal(visual(79.04),79.04)
for(let i=75000;i<80000;i++) assert(visual(i/1000)<visual((i+1)/1000))
console.log('Verified duel slow motion and return to the dialogue clock')
assert.equal(visual(56.86),56.86)
assert(Math.abs(visual(57.62)-57.0424)<1e-6)
assert.equal(visual(58.76),58.76)
for(let i=56000;i<59000;i++)assert(visual(i/1000)<visual((i+1)/1000))
