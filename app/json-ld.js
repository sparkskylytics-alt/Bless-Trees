import {SITE_URL} from './site'

export default function JsonLd({data}){
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>
}

// trail: [[label, path], ...] starting after Home
export const breadcrumbs=trail=>({
  '@context':'https://schema.org',
  '@type':'BreadcrumbList',
  itemListElement:[['Home','/'],...trail].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:SITE_URL+(path==='/'?'':path)}))
})
