import {notFound} from 'next/navigation'
import Link from 'next/link'
import {SiteHeader,SiteFooter} from '../../site-chrome'
import ProductCard from '../../product-card'
import JsonLd,{breadcrumbs} from '../../json-ld'
import {SITE_URL} from '../../site'
import {categories,products,slugify} from '../../products-data'

export const dynamicParams=false
export const generateStaticParams=()=>categories.map(c=>({slug:slugify(c[0])}))
const find=slug=>categories.find(c=>slugify(c[0])===slug)

export async function generateMetadata({params}){
  const {slug}=await params
  const cat=find(slug)
  if(!cat) return {}
  const [,,,image,title,description]=cat
  return {title,description,alternates:{canonical:'/category/'+slug},openGraph:{type:'website',locale:'en_IN',siteName:'Sheetal Laser Art Gallery',url:'/category/'+slug,title,description,images:[encodeURI(image)]}}
}

export default async function Category({params}){
  const {slug}=await params
  const cat=find(slug)
  if(!cat) notFound()
  const [name,intro]=cat
  const items=products.filter(p=>p[1]===name)
  const list={'@context':'https://schema.org','@type':'ItemList',name,itemListElement:items.map((p,i)=>({'@type':'ListItem',position:i+1,name:p[0],url:SITE_URL+'/products/'+slugify(p[0])}))}
  return <>
    <JsonLd data={breadcrumbs([['Products','/products'],[name,'/category/'+slug]])}/>
    <JsonLd data={list}/>
    <SiteHeader active="products"/>
    <main id="products" className="page-wrap catalog">
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/products">Products</Link> / {name}</nav>
      <p className="kicker">CATEGORY</p>
      <h1>{name}</h1>
      <p className="intro">{intro} Every piece is made to order by Sheetal Laser Art Gallery in Muzaffarnagar.</p>
      <nav className="filter-bar" aria-label="Product categories">
        <Link className="chip" href="/products">All ({products.length})</Link>
        {categories.map(c=><Link key={c[0]} className={c[0]===name?'chip on':'chip'} href={'/category/'+slugify(c[0])}>{c[0]}</Link>)}
      </nav>
      <h2 className="sr-only">{name} collection</h2>
      <div className="product-grid">{items.map((p,i)=><ProductCard key={p[0]} p={p} eyebrow={false} eager={i<4}/>)}</div>
    </main>
    <SiteFooter/>
  </>
}
