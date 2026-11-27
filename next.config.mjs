export default {
  // old filter URLs now point to the dedicated category pages
  async redirects(){
    const moved=[
      ['/category/wall-art-decor','/category/wall-decor-led-lamps'],
      ['/category/led-lights-lamps','/category/wall-decor-led-lamps'],
      ['/products/shri-baal-krishna-cutout','/products/shri-baal-krishna-wooden-key-holder'],
    ].map(([source,destination])=>({source,destination,permanent:true}))
    return [...moved,{source:'/products',has:[{type:'query',key:'category',value:'(?<slug>[a-z0-9-]+)'}],destination:'/category/:slug',permanent:true}]
  }
}
