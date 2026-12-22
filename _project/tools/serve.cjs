const fs = require('node:fs')
const http = require('node:http')
const port = Number(process.env.PORT || 8080)
const types = { html:'text/html; charset=utf-8', js:'text/javascript', bin:'application/octet-stream', jpg:'image/jpeg' }
if (!fs.existsSync('dist/index.html')) throw Error('Run npm run build first')
http.createServer((req, res) => {
  let file = req.url.split('?')[0]
  if (file === '/') file = '/index.html'
  if (!/^\/(index\.html|[0-9a-f]{16}\.(js|bin|jpg))$/.test(file) || !fs.existsSync('dist' + file)) {
    res.writeHead(404).end()
    return
  }
  res.writeHead(200, {
    'Content-Type': types[file.split('.').pop()],
    'Content-Length': fs.statSync('dist' + file).size,
    'Cache-Control': 'no-store'
  })
  fs.createReadStream('dist' + file).pipe(res)
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + '/'))
