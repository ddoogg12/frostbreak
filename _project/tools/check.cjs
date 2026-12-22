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
