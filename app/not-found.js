import Link from 'next/link'
import {SiteHeader,SiteFooter} from './site-chrome'

export const metadata={title:'Page Not Found'}

export default function NotFound(){
  return <>
    <SiteHeader active=""/>
    <main className="form-page">
      <p className="kicker">404</p>
      <h1>This page is not available.</h1>
      <p className="intro">The product may have been removed. Browse our current creations or tell us what you need.</p>
      <div className="actions"><Link className="button" href="/products">View all products ↗</Link><Link className="text-link" href="/contact">Contact the studio →</Link></div>
    </main>
    <SiteFooter/>
  </>
}
