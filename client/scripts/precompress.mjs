// Runs after `vite build`: writes a Brotli (.br) and a gzip (.gz) copy next to every text file in dist/assets,
// compressed once at the strongest settings. The server sends these ready-made copies instead of compressing
// the same files again for every visitor.
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'

const dir = path.resolve(import.meta.dirname, '../dist/assets')
const TEXT = /\.(js|css|svg|json|html|txt)$/

let before = 0
let after = 0
for (const name of fs.readdirSync(dir)) {
  if (!TEXT.test(name)) continue
  const file = path.join(dir, name)
  const data = fs.readFileSync(file)
  if (data.length < 1024) continue // too small to be worth it
  const br = zlib.brotliCompressSync(data, {
    params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: data.length },
  })
  fs.writeFileSync(`${file}.br`, br)
  fs.writeFileSync(`${file}.gz`, zlib.gzipSync(data, { level: 9 }))
  before += data.length
  after += br.length
}
console.log(`precompressed assets: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB (brotli)`)
