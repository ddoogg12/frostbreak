// Local rebuild options. Preserve the committed release inputs.
const fs = require('node:fs')
const {gzipSync, gunzipSync} = require('node:zlib')
module.exports = function repack(group, emit, overrides) {
  if (!Object.keys(overrides).length) return
  const data = Buffer.concat(group.files.map(([file]) =>
    gunzipSync(fs.readFileSync('assets/packs/' + file))))
  const buffers = []
  let offset = 0
  group.parts = group.parts.map(([key, start, length]) => {
    const chunk = overrides[key] || data.subarray(start, start + length)
    const row = [key, offset, chunk.length]
    offset += chunk.length
    buffers.push(chunk)
    return row
  })
  const merged = Buffer.concat(buffers)
  group.files = []
  for (let pos = 0; pos < merged.length; pos += 2000000) {
    const block = gzipSync(merged.subarray(pos, pos + 2000000), {level: 7})
    group.files.push([emit(block, '.bin'), block.length])
  }
}
