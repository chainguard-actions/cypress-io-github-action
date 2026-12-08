// Writes a marker file: node write-marker.js <file> [content...]
const fs = require('fs')
const file = process.argv[2]
const content = process.argv.slice(3).join(' ') || 'ok'
fs.writeFileSync(file, content + '\n')
console.log('wrote marker %s with content "%s" in %s', file, content, process.cwd())
