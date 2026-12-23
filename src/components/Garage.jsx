import { useEffect, useState } from 'react'
import { X, Heart } from 'lucide-react'
import { vehicles } from '../vehicles'
import './garage.css'

export function useGarage() {
  const [saved, set] = useState(() => {
    try { return JSON.parse(localStorage.getItem('redline-garage') || '[]').filter(id => vehicles[id]) } catch { return [] }
  })
  useEffect(() => { try { localStorage.setItem('redline-garage', JSON.stringify(saved)) } catch { /* storage blocked */ } }, [saved])
  return [saved, id => set(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])]
}
export function Garage({ saved, toggle, open }) {
  return (
    <div id="garage" className="garage">
      <h3><Heart size={22} /> My Garage ({saved.length})</h3>
      {!saved.length && <p>Press Save on any car to keep it here.</p>}
      {saved.map(id => { const c = vehicles[id]; return <span key={id}>
        <button onClick={() => open(c)}>{c.maker} {c.model}</button>
        <button aria-label={`Remove ${c.model}`} onClick={() => toggle(id)}><X size={14} /></button></span> })}
    </div>
  )
}
// PS and cv are the same unit; 1 hp is about 1.014 PS
const value = (car, key) => parseFloat(car[key]) * (key === 'power' && car.power.includes('hp') ? 1.014 : 1)
const rows = [['Power', 'power', '', 1], ['0-100 km/h', 'acc', ' s', -1], ['Top speed', 'top', ' km/h', 1], ['Body type', 'body'], ['Powertrain', 'engine']]

export function Compare({ ids, clear }) {
  const [open, set] = useState(false)
  const cars = ids.map(id => vehicles[id])
  useEffect(() => {
    if (!open) return
    const f = e => e.key === 'Escape' && set(false)
    addEventListener('keydown', f); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', f); document.body.style.overflow = '' }
  }, [open])
  if (!cars.length) return null
  const wins = (i, key, dir) => dir && cars.length === 2 && (value(cars[i], key) - value(cars[1 - i], key)) * dir > 0
  return <>
    <div className="tray">
      <span>{cars.map(c => c.model).join(' vs ')}</span>
      <button className="btn" disabled={cars.length < 2} onClick={() => set(true)}>{cars.length < 2 ? 'Pick one more' : 'Compare'}</button>
      <button className="btn" onClick={clear}>Clear</button>
    </div>
    {open && <div className="modal" onClick={() => set(false)}>
      <div role="dialog" aria-modal="true" aria-label="Compare cars" onClick={e => e.stopPropagation()}>
        <button autoFocus className="close" aria-label="Close" onClick={() => set(false)}><X /></button>
        <h3>Head to head</h3>
        <table className="versus">
          <thead><tr><th />{cars.map(c => <th key={c.id}>{c.maker} {c.model}</th>)}</tr></thead>
          <tbody>{rows.map(([label, key, unit = '', dir]) => <tr key={key}><th>{label}</th>
            {cars.map((c, i) => <td key={c.id} className={wins(i, key, dir) ? 'win' : ''}>{c[key] ? c[key] + unit : 'Not verified'}</td>)}</tr>)}</tbody>
        </table>
        <small>Red marks the better figure, only where both are verified.</small>
      </div>
    </div>}
  </>
}
