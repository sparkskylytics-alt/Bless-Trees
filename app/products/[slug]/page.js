import {notFound} from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {SiteHeader,SiteFooter} from '../../site-chrome'
import ProductCard from '../../product-card'
import {thumb} from '../../thumb'
import JsonLd,{breadcrumbs} from '../../json-ld'
import {products,slugify} from '../../products-data'

export const dynamicParams=false
export const generateStaticParams=()=>products.map(p=>({slug:slugify(p[0])}))
const find=slug=>products.find(p=>slugify(p[0])===slug)

export async function generateMetadata({params}){
  const {slug}=await params
  const product=find(slug)
  if(!product) return {}
  const [name,category,desc,image]=product
  const description=desc+' Made to order in Muzaffarnagar. Enquire on WhatsApp.'
  return {title:name,description,keywords:[name,category,'laser cut','Sheetal Laser Art Gallery','Bless Tree'],alternates:{canonical:'/products/'+slug},openGraph:{type:'website',locale:'en_IN',siteName:'Sheetal Laser Art Gallery',url:'/products/'+slug,title:name,description,images:[encodeURI(image)]}}
}

export default async function Detail({params}){
  const {slug}=await params
  const product=find(slug)
  if(!product) notFound()
  const [name,category,desc,img,extra=[]]=product
  const categoryPath='/category/'+slugify(category)
  const group=products.filter(p=>p[1]===category)
  // start after the current product so every product gets linked from some page
  const at=group.indexOf(product)
  const picks=[...group.slice(at+1),...group.slice(0,at)].slice(0,4)
  return <>
    <JsonLd data={breadcrumbs([['Products','/products'],[category,categoryPath],[name,'/products/'+slug]])}/>
    <SiteHeader active="products"/>
    <main className="form-page">
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href={categoryPath}>{category}</Link> / {name}</nav>
      <div className="showcase product-detail" style={{padding:0,margin:0,maxWidth:'none'}}>
        <div>
          <div className="show-img"><Image src={img} alt={name} width={900} height={900} sizes="(max-width: 800px) 100vw, 420px" preload/></div>
          {extra.length>0&&<div className="show-gallery">{extra.map((src,i)=><a key={src} href={src} target="_blank" rel="noopener"><img src={thumb(src)} alt={`${name} – view ${i+2}`} width={300} height={300} loading="lazy" decoding="async"/></a>)}</div>}
        </div>
        <div className="show-copy">
          <p className="kicker">{category}</p>
          <h1>{name}</h1>
          <p className="intro">{desc}</p>
          <ul><li>Material and finish discussed on enquiry</li><li>Personalization options available</li><li>Ideal for meaningful gifting or display</li></ul>
          <div className="actions"><Link className="button" href={'/contact?product='+encodeURIComponent(name)}>Enquire About This Product ↗</Link><Link className="text-link" href="/custom-order">Request customization →</Link></div>
        </div>
      </div>
    </main>
    {picks.length>0&&<section id="products" className="related"><h2>More {category}</h2><div className="product-grid">{picks.map(p=><ProductCard key={p[0]} p={p} eyebrow={false}/>)}</div></section>}
    <SiteFooter/>
  </>
}
