import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Loader, Nav, Footer } from './components/Chrome'
import { Hero, Collection, Performance } from './components/Showcase'
import { Design, Gallery, Journal } from './components/Editorial'
import Explore from './components/Explore'
import RevCounter from './components/RevCounter'
gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [ready, setReady] = useState(false)
  const root = useRef()
  useEffect(() => {
    if (!ready) return
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.line span', { yPercent: 110, stagger: .12, duration: 1, ease: 'power4.out' })
      gsap.from('.hero-img', { scale: 1.2, duration: 2.4, ease: 'power2.out' })
      gsap.to('.hero-wrap', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
      gsap.utils.toArray('.reveal').forEach(el => gsap.from(el, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }))
    })
    mm.add('all', () => {
      gsap.utils.toArray('[data-count]').forEach(el => {
        const end = +el.dataset.count, o = { v: 0 }
        gsap.to(o, { v: end, duration: 1.6, scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => { el.textContent = end % 1 ? o.v.toFixed(1) : Math.round(o.v) } })
      })
    })
    return () => mm.revert()
  }, [ready])
  return (
    <div ref={root}>
      {!ready && <Loader done={() => setReady(true)} />}
      <Nav />
      <main><Hero /><Collection /><Explore /><Performance /><Design /><Gallery /><Journal /></main>
      <Footer /><RevCounter />
    </div>
  )
}
