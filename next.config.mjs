export default {
  // old filter URLs now point to the dedicated category pages
  async redirects(){
    return [{source:'/products',has:[{type:'query',key:'category',value:'(?<slug>[a-z0-9-]+)'}],destination:'/category/:slug',permanent:true}]
  }
}
