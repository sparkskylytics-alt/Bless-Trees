import Link from 'next/link'
import {categories,products,slugify} from '../products-data'
import {SiteHeader,SiteFooter} from '../site-chrome'
import ProductCard from '../product-card'

export const metadata={title:'All Products – Laser Cut Wooden Art & Gifts',description:'Browse wooden temple replicas, awards, idols, wall art, LED lights, photo frames, gift boxes, key holders, cutouts and puzzles made in Muzaffarnagar.',alternates:{canonical:'/products'}}

export default function Products(){
  return <>
    <SiteHeader active="products"/>
    <main id="products" className="page-wrap catalog">
      <p className="kicker">OUR CATALOGUE</p>
      <h1>Our <em>creations.</em></h1>
      <p className="intro">Browse handcrafted temple replicas, awards, idols, wall art, LED lights, photo frames, gift boxes, key holders, cutouts and puzzles made to order.</p>
      <nav className="filter-bar" aria-label="Product categories">
        <Link className="chip on" href="/products">All ({products.length})</Link>
        {categories.map(c=><Link key={c[0]} className="chip" href={'/category/'+slugify(c[0])}>{c[0]} ({products.filter(p=>p[1]===c[0]).length})</Link>)}
      </nav>
      <h2 className="sr-only">All creations</h2>
      <div className="product-grid">
        {products.map((p,i)=><ProductCard key={p[0]} p={p} eager={i<4}/>)}
      </div>
    </main>
    <SiteFooter/>
  </>
}
