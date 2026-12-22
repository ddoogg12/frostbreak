// Build a classic script in the original shared scope. No bundler or npm install.
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const { createHash } = require('node:crypto')
const { gzipSync, gunzipSync } = require('node:zlib')
process.chdir(path.resolve(__dirname, '..'))

const read = name => fs.readFileSync(name, 'utf8')
const write = (name, data) => fs.writeFileSync(path.join('dist', name), data)
function emit(data, ext) {
  const id = createHash('sha256').update(data).digest('hex').slice(0, 16) + ext
  write(id, data)
  return id
}

fs.mkdirSync('dist', { recursive: true })
const streams = JSON.parse(read('assets/streams.json'))
for (const group of streams) {
  for (const [name, size] of group.files) {
    if (!/^[0-9a-f]{16}\.bin$/.test(name)) throw Error('Invalid filename ' + name)
    const data = fs.readFileSync('assets/packs/' + name)
    if (data.length !== size || emit(data, '.bin') !== name) throw Error('Damaged asset ' + name)
  }
}
const overrides = {}
if (process.argv.includes('--crew')) overrides.tailor155 = fs.readFileSync('tailor.bin')
if (process.argv.includes('--physics')) overrides.physics150 = fs.readFileSync('generated/physics150.bin')
require('./repack.cjs')(streams[2], emit, overrides)
const worker = read('src/worker.js')
const workerFile = emit(worker, '.js')
const cover = emit(fs.readFileSync('assets/harbour.jpg'), '.jpg')
const order = JSON.parse(read('order.json'))
const source = order.map(read).join('')
  .replace('STREAM_MANIFEST', () => JSON.stringify(streams))
  .replaceAll('WORKER_FILE', workerFile)
  .replace(/ASSET\("([\w-]+)"\)/g, (_, key) =>
    key === 'tracks-0' && overrides.physics150 ? read('generated/physics150.json') :
    gunzipSync(fs.readFileSync('assets/inline/' + key + '.gz')).toString('utf8'))
new vm.Script(source, { filename: 'frostbreak.js' })
new vm.Script(worker, { filename: 'worker.js' })

// The browser joins decompressed bytes before interpreting them as UTF-8.
const bytes = Buffer.from(source)
const parts = []
for (let i = 0; i < bytes.length; i += 4600000) {
  const data = gzipSync(bytes.subarray(i, i + 4600000), { level: 9 })
  parts.push([emit(data, '.bin'), data.length])
}
const page = read('src/index.html').replace('COVER_FILE', cover)
write('index.html', page.replace('BOOT_FILES', JSON.stringify(parts)))
console.log('dist/index.html', parts.length, 'boot chunks,', streams.length, 'stream groups')

if (process.argv.includes('--offline')) {
  const script = source.replace(/[0-9a-f]{16}\.bin/g, name =>
    'data:application/octet-stream;base64,' + fs.readFileSync('dist/' + name).toString('base64'))
    .replace("new Worker('" + workerFile + "')", () =>
      'new Worker(URL.createObjectURL(new Blob([' + JSON.stringify(worker) + '],{type:"text/javascript"})))')
  const shell = page.split('<div id="loading127"')[0]
  fs.writeFileSync('Frostbreak.html', shell + '<script>' + script.replace(/<\/script/gi,'<\\/script') +
    ';setTimeout(stream128.start,120)</script></html>')
  console.log('Frostbreak.html')
}
