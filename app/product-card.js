import Link from 'next/link'
import {slugify} from './products-data'
import {thumb} from './thumb'

export default function ProductCard({p,i,eyebrow=true,badge,eager=false}){
  const cut=p[3].startsWith('/products-edited/')
  const src=thumb(p[3])
  const loading=eager?'eager':'lazy'
  return <article className={cut?'product cut':'product'} style={i===undefined?undefined:{'--i':i}}>
    {badge}
    <Link className="card-link" href={'/products/'+slugify(p[0])}>
      <div className="product-img">
        {!cut&&<img className="prod-bg" src={src} alt="" aria-hidden="true" loading={loading} decoding="async"/>}
        <img className="prod-photo" src={src} alt={p[0]} width={600} height={600} loading={loading} decoding="async"/>
      </div>
      <div className="product-info">{eyebrow&&<p className="eyebrow">{p[1]}</p>}<h3>{p[0]}</h3><p>{p[2]}</p></div>
    </Link>
  </article>
}
