// Minimal HTTP server used to test the start / wait-on inputs.
const http = require('http')
const fs = require('fs')
const port = parseInt(process.argv[2] || '3456', 10)
const server = http.createServer((req, res) => {
  try {
    fs.writeFileSync('server-hit.txt', 'hit\n')
  } catch (e) {}
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('ok')
})
server.listen(port, () => {
  console.log('test server listening on %d', port)
})
// safety: never outlive the test for long
setTimeout(() => process.exit(0), 60000).unref()
