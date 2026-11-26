import {categories,products,slugify} from './products-data'
import {SITE_URL} from './site'

const absolute=src=>SITE_URL+encodeURI(src)

export default function sitemap(){
  const pages=[['',1],['/products',0.9],['/custom-order',0.8],['/about',0.7],['/contact',0.7]]
  return [
    ...pages.map(([path,priority])=>({url:SITE_URL+path,priority})),
    ...categories.map(c=>({url:`${SITE_URL}/category/${slugify(c[0])}`,priority:0.8,images:[absolute(c[3])]})),
    ...products.map(p=>({url:`${SITE_URL}/products/${slugify(p[0])}`,priority:0.6,images:[p[3],...(p[4]||[])].map(absolute)}))
  ]
}
