import Image from 'next/image'
import Link from 'next/link'
import {slugify} from './products-data'

export default function ProductCard({p,i,eyebrow=true,badge}){
  const cut=p[3].startsWith('/products-edited/')
  return <article className={cut?'product cut':'product'} style={i===undefined?undefined:{'--i':i}}>
    {badge}
    <Link className="card-link" href={'/products/'+slugify(p[0])}>
      <div className="product-img">
        {!cut&&<Image className="prod-bg" src={p[3]} alt="" aria-hidden="true" width={64} height={64}/>}
        <Image className="prod-photo" src={p[3]} alt={p[0]} width={600} height={600} sizes="(max-width: 800px) 100vw, 25vw"/>
      </div>
      <div className="product-info">{eyebrow&&<p className="eyebrow">{p[1]}</p>}<h3>{p[0]}</h3><p>{p[2]}</p></div>
    </Link>
  </article>
}
