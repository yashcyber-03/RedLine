import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { img, P } from '../data'

export function Design() {
  const rows = [['Aerodynamic design', P.e, 'Every intake and edge directs air to cool, press down or slip past.', 'Airflow study'],
    ['Lightweight engineering', P.f, 'Mass is removed wherever it does not add strength or control.', 'Carbon structure'],
    ['Precision handling', P.g, 'Steering and suspension tuned to answer small inputs cleanly.', 'Chassis tuning']]
  return (
    <section id="design" className="pad">
      <h2>FORM FOLLOWS FUNCTION.</h2>
      {rows.map(([t, p, d, cap]) => <div className="split" key={t}>
        <figure className="reveal"><img loading="lazy" src={img(p, 1200)} alt={t} /><figcaption>{cap}</figcaption></figure>
        <div><h3>{t}</h3><p>{d}</p></div></div>)}
    </section>
  )
}
export function Gallery() {
  const pics = [P.h, P.b, P.d, P.a, P.g, P.c]
  const [open, set] = useState(null)
  useEffect(() => {
    if (!open) return
    const f = e => e.key === 'Escape' && set(null)
    addEventListener('keydown', f); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', f); document.body.style.overflow = '' }
  }, [open])
  return (
    <section id="gallery" className="pad alt">
      <h2>IN MOTION.</h2>
      <div className="gallery">{pics.map((p, i) => <button key={p} className="zoom" onClick={() => set(p)} aria-label={`Open photograph ${i + 1}`}><img loading="lazy" src={img(p, 1000)} alt="Automotive photograph" /></button>)}</div>
      {open && <div className="viewer" role="dialog" aria-modal="true" onClick={() => set(null)}>
        <button autoFocus aria-label="Close"><X /></button><img src={img(open, 2000)} alt="Full-size photograph" /></div>}
    </section>
  )
}
export function Journal() {
  const posts = [['The Future of Performance','Technology','12 December 2026', P.c, 'Speed is becoming a software question as much as a mechanical one.', 'Torque can now be managed wheel by wheel. The challenge is keeping the driver in charge while the car does the arithmetic.'],
    ['Engineering the Perfect Drive','Engineering','28 November 2026', P.e, 'A great car is judged by how it feels at ordinary speeds too.', 'Pedal weight, seat position and steering feedback decide whether a driver trusts a machine long before its limits matter.'],
    ['Beyond the Racetrack','Culture','9 November 2026', P.f, 'What track lessons are worth bringing to the road.', 'Cooling, braking stability and visibility carry over well. Stiffness for its own sake usually does not.']]
  const [open, set] = useState(null)
  return (
    <section id="journal" className="pad">
      <h2>THE JOURNAL.</h2>
      <div className="grid">{posts.map(([t, cat, date, p, intro, more]) => <article className="card reveal" key={t}>
        <div className="zoom"><img loading="lazy" src={img(p, 800)} alt="" /></div>
        <small>{cat}, {date}</small><h3>{t}</h3><p>{intro}</p>{open === t && <p>{more}</p>}
        <button className="btn" aria-expanded={open === t} onClick={() => set(open === t ? null : t)}>{open === t ? 'Close' : 'Read more'}</button></article>)}
      </div>
    </section>
  )
}
