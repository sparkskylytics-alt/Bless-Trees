'use client'
import {useEffect,useRef,useState} from 'react'

// Horizontal category row with edge arrows that appear only when there is more to scroll that way
export default function CatScroller({children}){
  const row=useRef(null)
  const [edge,setEdge]=useState({left:false,right:false})
  const update=()=>{const g=row.current;if(g)setEdge({left:g.scrollLeft>4,right:g.scrollLeft+g.clientWidth<g.scrollWidth-4})}
  useEffect(()=>{update();window.addEventListener('resize',update);return()=>window.removeEventListener('resize',update)},[])
  const move=dir=>{const g=row.current,c=g&&g.querySelector('.category');if(c)g.scrollBy({left:dir*(c.offsetWidth+16),behavior:'smooth'})}
  return <div className={'cat-scroller'+(edge.left?' can-left':'')+(edge.right?' can-right':'')}>
    <button type="button" className="cat-side prev" aria-label="Previous categories" onClick={()=>move(-1)} tabIndex={edge.left?0:-1}>←</button>
    <div className="category-grid" ref={row} onScroll={update}>{children}</div>
    <button type="button" className="cat-side next" aria-label="Next categories" onClick={()=>move(1)} tabIndex={edge.right?0:-1}>→</button>
  </div>
}
