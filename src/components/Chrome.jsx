import { useEffect, useState } from 'react'
import { Menu, X, Instagram, Youtube, Twitter } from 'lucide-react'
const links = [['Home','home'],['Collection','explore'],['Featured','collection'],['Performance','performance'],['Journal','journal']]

const Logo = () => <b className="logo">Red<em>Line</em>.</b>

export function Loader({ done }) {
  const [n, set] = useState(0)
  useEffect(() => {
    if (n >= 100) { const t = setTimeout(done, 250); return () => clearTimeout(t) }
    const t = setTimeout(() => set(n + 4), 40); return () => clearTimeout(t)
  }, [n])
  return <div className="loader"><Logo /><small>BEYOND THE LIMIT.</small><i style={{ width: n * 2 }} /><span>{n}%</span></div>
}
export function Nav() {
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setSolid(scrollY > 40); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return (
    <header className={solid || open ? 'nav solid' : 'nav'}>
      <a href="#home" aria-label="RedLine home"><Logo /></a>
      <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'open' : ''}>{links.map(([l, id]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{l}</a>)}</nav>
    </header>
  )
}
export function Footer() {
  const [mail, setMail] = useState(''), [msg, setMsg] = useState('')
  const submit = e => { e.preventDefault()
    setMsg(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) ? 'Address looks good. This concept site does not send or store it.' : 'Enter a valid email, like name@example.com.') }
  return (
    <footer>
      <div><Logo /><p>BEYOND THE LIMIT.</p></div>
      <div className="links">{links.map(([l, id]) => <a key={id} href={'#' + id}>{l}</a>)}</div>
      <form onSubmit={submit} noValidate>
        <label htmlFor="mail">Newsletter</label>
        <div className="row"><input id="mail" type="email" value={mail} onChange={e => setMail(e.target.value)} placeholder="Email address" /><button className="btn">Sign up</button></div>
        <small role="status">{msg}</small>
      </form>
      <div className="links">{[[Instagram,'instagram'],[Youtube,'youtube'],[Twitter,'x']].map(([I, s]) => <a key={s} aria-label={s} href={`https://www.${s}.com`} target="_blank" rel="noreferrer"><I /></a>)}</div>
      <small>© 2026 RedLine. Fictional concept brand.</small>
    </footer>
  )
}
