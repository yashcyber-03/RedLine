import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X } from 'lucide-react'
import { categories, vehicles } from '../vehicles'
import '../explore.css'
import { useGarage, Garage, Compare } from './Garage'

const cache = {}
const used = new Map() // shown photos, listed once under "Photo credits"
// One photo per model, looked up on Wikimedia Commons with its author and licence
function findPhoto(q) {
  const url = 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ action: 'query', format: 'json', origin: '*', generator: 'search', gsrnamespace: 6, gsrlimit: 15, gsrsearch: q + ' filetype:bitmap', prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: 1200 })
  return cache[q] ||= fetch(url).then(r => r.json()).then(d => {
    const hit = Object.values(d.query?.pages || {}).sort((a, b) => a.index - b.index)
      .find(p => !/interior|engine|wheel|badge|logo|cockpit|seat|rear/i.test(p.title) && p.imageinfo[0].width > p.imageinfo[0].height)
    if (!hit) return null
    const i = hit.imageinfo[0], m = i.extmetadata
    return { src: i.thumburl, page: i.descriptionurl, by: (m.Artist?.value || 'Unknown author').replace(/<[^>]+>/g, ''), licence: m.LicenseShortName?.value || 'see source' }
  }).catch(() => { delete cache[q]; return null })
}
function Credits() {
  const [list, set] = useState([])
  return (
    <details className="credits" onToggle={e => e.target.open && set([...used.values()])}>
      <summary>Photo credits</summary>
      <ul>{list.map(p => <li key={p.src}><a href={p.page} target="_blank" rel="noreferrer">{p.name}: {p.by}, {p.licence}</a></li>)}</ul>
    </details>
  )
}
function Photo({ car }) {
  const [p, set] = useState()
  useEffect(() => { let on = true; findPhoto(car.q).then(r => { if (r) used.set(r.src, { ...r, name: `${car.maker} ${car.model}` }); if (on) set(r) }); return () => { on = false } }, [car.q])
  return <>
    <div className="shot">{p ? <img src={p.src} alt={`${car.maker} ${car.model}`} loading="lazy" onError={() => set(null)} /> : <span>{p === null ? 'Photo unavailable' : 'Loading photo'}</span>}</div>
  </>
}
const show = (v, unit = '') => v ? v + unit : 'Not verified'
const text = c => `${c.maker}’s ${c.model}, a ${c.body.toLowerCase()} with this powertrain: ${c.engine.toLowerCase()}.`

export default function Explore() {
  const [query, setQuery] = useState(''), [sort, setSort] = useState('')
  const [maker, setMaker] = useState('All'), [all, setAll] = useState({}), [car, setCar] = useState(null)
  const [saved, toggle] = useGarage(), [duel, setDuel] = useState([])
  const pick = id => setDuel(d => d.includes(id) ? d.filter(x => x !== id) : d.length < 2 ? [...d, id] : d)
  const makers = ['All', ...[...new Set(Object.values(vehicles).map(v => v.maker))].sort()]
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 100); return () => clearTimeout(t) }, [maker, all, saved, query, sort])
  useEffect(() => {
    if (!car) return
    const f = e => e.key === 'Escape' && setCar(null)
    addEventListener('keydown', f); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', f); document.body.style.overflow = '' }
  }, [car])
  // Unverified figures always sort last
  const rank = c => sort === 'power' ? -(parseFloat(c.power) * (c.power.includes('hp') ? 1.014 : 1) || 0) : parseFloat(c.acc) || 999
  const matches = c => (maker === 'All' || c.maker === maker) && `${c.maker} ${c.model}`.toLowerCase().includes(query.trim().toLowerCase())
  const filtering = maker !== 'All' || query.trim() !== ''
  const go = id => { setMaker('All'); setQuery(''); setTimeout(() => document.getElementById('cat-' + id).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })) }
  return (
    <section id="explore" className="pad explore">
      <h2>FIND YOUR MACHINE.</h2>
      <p>Discover extraordinary machines engineered for those who live beyond limits.</p>
      <div className="catnav">{categories.map(c => <button className="btn" key={c.id} onClick={() => go(c.id)}>{c.title}</button>)}</div>
      <Garage saved={saved} toggle={toggle} open={setCar} />
      <label className="filter">Manufacturer <select value={maker} onChange={e => setMaker(e.target.value)}>{makers.map(m => <option key={m}>{m}</option>)}</select></label>
      <div className="finder">
        <input type="search" aria-label="Search cars" placeholder="Search a car" value={query} onChange={e => setQuery(e.target.value)} />
        <select aria-label="Sort cars" value={sort} onChange={e => setSort(e.target.value)}><option value="">Default order</option><option value="power">Most power</option><option value="acc">Quickest 0-100</option></select>
      </div>
      {!Object.values(vehicles).some(matches) && <p role="status">No cars match your search.</p>}
      {categories.map(cat => {
        const found = cat.cars.filter(matches)
        if (sort) found.sort((a, b) => rank(a) - rank(b))
        if (!found.length) return null
        const open = all[cat.id] || filtering, list = open ? found : found.slice(0, 3)
        return (
          <div className="category" id={'cat-' + cat.id} key={cat.id}>
            <h3>{cat.title}</h3><p>{cat.text}</p>
            <div className="cars">{list.map(c => <article className="vcard" key={c.id}>
              <Photo car={c} />
              <small>{c.maker}{c.year && `, ${c.year}`}</small><h4>{c.model}</h4>
              <p>{show(c.power)} power<br />0-100 km/h: {show(c.acc, ' s')}</p>
              <button className="btn" onClick={() => setCar(c)}>Explore vehicle</button>
              <button className="btn" aria-pressed={saved.includes(c.id)} onClick={() => toggle(c.id)}>{saved.includes(c.id) ? '♥ Saved' : '♡ Save'}</button>
              <button className="btn" aria-pressed={duel.includes(c.id)} disabled={duel.length > 1 && !duel.includes(c.id)} onClick={() => pick(c.id)}>{duel.includes(c.id) ? 'Added' : 'Compare'}</button></article>)}
            </div>
            {!filtering && found.length > 3 && <button className="btn" aria-expanded={!!all[cat.id]} onClick={() => setAll({ ...all, [cat.id]: !all[cat.id] })}>{open ? 'Show less' : `View all ${found.length}`}</button>}
          </div>
        )
      })}
      <Credits />
      <Compare ids={duel} clear={() => setDuel([])} />
      {car && <div className="modal" onClick={() => setCar(null)}>
        <div role="dialog" aria-modal="true" aria-label={`${car.maker} ${car.model}`} onClick={e => e.stopPropagation()}>
          <button autoFocus className="close" aria-label="Close" onClick={() => setCar(null)}><X /></button>
          <Photo key={car.id} car={car} />
          <h3>{car.maker} {car.model}</h3><p>{text(car)}</p>
          <dl>{[['Model year', show(car.year)], ['Body type', car.body], ['Powertrain (general reference)', car.engine], ['Power', show(car.power)], ['0-100 km/h', show(car.acc, ' s')], ['Top speed', show(car.top, ' km/h')]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>}
    </section>
  )
}
