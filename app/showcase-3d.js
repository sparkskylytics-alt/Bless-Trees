'use client'
import {useEffect,useRef} from 'react'
import Link from 'next/link'

// A ring of products that turns in 3D. Drag or swipe to spin it, or use the arrows.
export default function Showcase3D({items}){
  const stage=useRef(null)
  const view=useRef(null)
  const state=useRef({angle:0,vel:0,drag:false,moved:0,x:0,snap:null,hover:false,visible:true})

  useEffect(()=>{
    const el=stage.current,box=view.current,s=state.current
    const nodes=[...el.children],n=nodes.length,step=360/n
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf=0,last=performance.now()

    const layout=()=>{
      const w=nodes[0].offsetWidth
      el.style.setProperty('--r',Math.round(w/2/Math.tan(Math.PI/n))+24+'px')
    }
    const paint=()=>{
      const r=parseFloat(getComputedStyle(el).getPropertyValue('--r'))||300
      el.style.transform=`translateZ(${-r}px) rotateY(${s.angle}deg)`
      nodes.forEach((node,i)=>{
        const a=((i*step+s.angle)%360+360)%360
        const front=Math.max(0,Math.cos(a*Math.PI/180))
        node.style.opacity=(0.25+0.75*front).toFixed(2)
        node.style.pointerEvents=front>0.5?'auto':'none'
      })
    }
    const tick=t=>{
      const dt=Math.min(t-last,50);last=t
      if(s.snap!==null){
        s.angle+=(s.snap-s.angle)*0.12
        if(Math.abs(s.snap-s.angle)<0.05){s.angle=s.snap;s.snap=null}
      }else if(!s.drag){
        if(!reduced&&!s.hover)s.angle-=dt*0.012
        s.angle+=s.vel*dt
        s.vel*=0.94
      }
      paint()
      raf=requestAnimationFrame(tick)
    }
    const start=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
    const stop=()=>{cancelAnimationFrame(raf);raf=0}

    layout();paint()
    const ro=new ResizeObserver(()=>{layout();paint()});ro.observe(box)
    const io=new IntersectionObserver(([e])=>{e.isIntersecting?start():stop()},{threshold:0.05});io.observe(box)

    const down=e=>{s.drag=true;s.moved=0;s.x=e.clientX;s.snap=null;s.vel=0;box.setPointerCapture?.(e.pointerId)}
    const move=e=>{
      if(!s.drag)return
      const dx=e.clientX-s.x;s.x=e.clientX;s.moved+=Math.abs(dx)
      s.angle+=dx*0.35;s.vel=dx*0.35/16
    }
    const up=()=>{s.drag=false}
    const enter=e=>{if(e.pointerType==='mouse')s.hover=true}
    const leave=()=>{s.hover=false;s.drag=false}
    box.addEventListener('pointerdown',down)
    box.addEventListener('pointermove',move)
    box.addEventListener('pointerup',up)
    box.addEventListener('pointercancel',up)
    box.addEventListener('pointerenter',enter)
    box.addEventListener('pointerleave',leave)
    return()=>{
      stop();ro.disconnect();io.disconnect()
      box.removeEventListener('pointerdown',down);box.removeEventListener('pointermove',move)
      box.removeEventListener('pointerup',up);box.removeEventListener('pointercancel',up)
      box.removeEventListener('pointerenter',enter);box.removeEventListener('pointerleave',leave)
    }
  },[])

  const turn=dir=>{
    const s=state.current,step=360/items.length
    s.snap=Math.round(s.angle/step)*step+dir*step;s.vel=0
  }
  // a drag must not open a product
  const stopClick=e=>{if(state.current.moved>6){e.preventDefault();e.stopPropagation()}}

  return <section id="spin" className="section ring-section">
    <div className="section-title"><div><p className="kicker">SEE IT FROM EVERY SIDE</p><h2>Our best work, <em>in 3D</em></h2><p className="section-lead">Drag or swipe to spin the collection. Tap any piece to see it up close.</p></div></div>
    <div className="ring-view" ref={view} onClickCapture={stopClick}>
      <ul className="ring-stage" ref={stage} style={{'--step':360/items.length+'deg'}}>
        {items.map((p,i)=><li className="ring-item" key={p.href} style={{'--i':i}}>
          <Link href={p.href} draggable={false}>
            <span className="ring-photo"><img src={p.src} alt={p.name} width={600} height={600} loading="lazy" decoding="async" draggable={false}/></span>
            <span className="ring-name"><small>{p.category}</small>{p.name}</span>
          </Link>
        </li>)}
      </ul>
      <div className="ring-floor" aria-hidden="true"/>
    </div>
    <div className="ring-controls">
      <button type="button" className="hero-arrow" aria-label="Previous product" onClick={()=>turn(1)}>←</button>
      <button type="button" className="hero-arrow" aria-label="Next product" onClick={()=>turn(-1)}>→</button>
    </div>
  </section>
}
