// Builds small WebP copies of every product photo so listing pages load fast.
// Runs automatically before `npm run dev` and `npm run build`.
import {readFile,mkdir,stat} from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const source=await readFile('app/products-data.js','utf8')
const {categories,products}=await import('data:text/javascript,'+encodeURIComponent(source))
const images=[...new Set([...categories.map(c=>c[3]),...products.flatMap(p=>[p[3],...(p[4]||[])])])]
const mtime=file=>stat(file).then(s=>s.mtimeMs,()=>0)

let made=0
for(const src of images){
  const from=path.join('public',src)
  const to=path.join('public','thumbs',src+'.webp')
  if(await mtime(to)>await mtime(from))continue
  await mkdir(path.dirname(to),{recursive:true})
  await sharp(from).rotate().resize(600,600,{fit:'inside',withoutEnlargement:true}).webp({quality:76}).toFile(to)
  made++
}
console.log(`thumbnails: ${made} made, ${images.length} total`)
