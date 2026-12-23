import { useState } from 'react'
import { img, P, cars } from '../data'

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-wrap"><img className="hero-img" src={img(P.hero, 2000)} alt="Sports car in a dramatic setting" /></div>
      <div className="hero-text">
        <p>RedLine / PERFORMANCE DIVISION</p>
        <h1><span className="line"><span>BEYOND</span></span><span className="line"><span>THE LIMIT.</span></span></h1>
        <p className="sub">Engineered for those who refuse to follow.</p>
        <a className="btn red" href="#explore">Explore collection</a>
        <a className="btn" href="#performance">Discover performance</a>
      </div>
      <dl className="tech"><div><dt>Featured</dt><dd>Ferrari LaFerrari</dd></div><div><dt>Power</dt><dd>963 cv</dd></div><div><dt>0-100 km/h</dt><dd>Under 3 s</dd></div></dl>
      <a href="#collection" className="scroll">Scroll</a>
    </section>
  )
}
export function Collection() {
  const [i, set] = useState(1), c = cars[i]
  const pick = n => { set(n); document.getElementById('featured').scrollIntoView({ block: 'center' }) }
  return (
    <section id="collection" className="pad">
      <h2>THE ART OF PERFORMANCE.</h2>
      <article id="featured" className="featured" key={c.name}>
        <img src={img(c.pic)} alt={c.name} />
        <div>
          <small>{c.cat}</small><h3>{c.name}</h3><p>{c.story}</p>
          <ul>{[[c.hp,'Power'],[c.t+' s','0-100 km/h'],[c.top+' km/h','Top speed']].map(([v,l]) => <li key={l}><strong>{v}</strong><span>{l}</span></li>)}</ul>
          <dl>{c.specs.map(([k,v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </article>
      <div className="grid">{cars.map((v, n) => (
        <article className={'card reveal' + (n === i ? ' on' : '')} key={v.name}>
          <div className="zoom"><img loading="lazy" src={img(v.pic, 800)} alt={v.name} /></div>
          <h3>{v.name}</h3><p>{v.cat}. {v.text}</p>
          <dl><div><dt>Power</dt><dd>{v.hp}</dd></div><div><dt>0-100 km/h</dt><dd>{v.t} s</dd></div><div><dt>Top speed</dt><dd>{v.top} km/h</dd></div></dl>
          <button className="btn" aria-pressed={n === i} onClick={() => pick(n)}>Explore</button>
        </article>))}
      </div>
    </section>
  )
}
export function Performance() {
  return (
    <section id="performance" className="perf pad" style={{ backgroundImage: `linear-gradient(#080808aa,#080808ee),url(${img(P.d, 2000)})` }}>
      <h2>BUILT BEYOND LIMITS.</h2>
      <p>Ferrari LaFerrari, by the numbers.</p>
      <div className="stats">{[[963,'cv','Total power'],[3,'s','0-100 km/h, under'],[350,'km/h','Top speed, over'],[499,'','Coupés built']].map(([v,u,l]) =>
        <div key={l}><strong><span data-count={v}>{v}</span> {u}</strong><p>{l}</p></div>)}
      </div>
    </section>
  )
}
