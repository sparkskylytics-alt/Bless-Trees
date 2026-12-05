'use client'
import {useEffect} from 'react'

// Gives product and category photos a soft 3D tilt and glare that follow the mouse.
export default function TiltEnhancer(){
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return
    let current=null,frame=0
    const reset=el=>{if(!el)return;el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');el.style.setProperty('--sc','1');el.style.setProperty('--go','0')}
    const move=e=>{
      if(e.pointerType!=='mouse')return
      const el=e.target.closest?.('.product-img, .cat-art')
      if(el!==current){reset(current);current=el}
      if(!el||frame)return
      frame=requestAnimationFrame(()=>{
        frame=0
        const r=el.getBoundingClientRect()
        const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
        el.style.setProperty('--ry',((x-.5)*14).toFixed(2)+'deg')
        el.style.setProperty('--rx',((.5-y)*14).toFixed(2)+'deg')
        el.style.setProperty('--sc','1.03')
        el.style.setProperty('--gx',(x*100).toFixed(0)+'%')
        el.style.setProperty('--gy',(y*100).toFixed(0)+'%')
        el.style.setProperty('--go','1')
      })
    }
    const leave=()=>{reset(current);current=null}
    document.addEventListener('pointermove',move,{passive:true})
    document.addEventListener('pointerleave',leave)
    return()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',leave);cancelAnimationFrame(frame)}
  },[])
  return null
}
