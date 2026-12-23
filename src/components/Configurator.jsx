import { useState } from 'react'
import './configurator.css'
// name, highlight, body, shadow
const colors = [['Obsidian Black', '#6a6d74', '#1b1c20', '#050506'], ['Racing Red', '#ff6a5e', '#c4141b', '#4d0508'],
  ['Arctic Silver', '#f4f6f8', '#a7adb4', '#4b5056'], ['Pearl White', '#ffffff', '#e8e5de', '#8d8a84']]
const wheels = [['Sport Wheels', 'Five spoke, silver', 5, 11, '#c9ccd1'], ['Performance Wheels', 'Ten spoke, graphite', 10, 5, '#8b9098'], ['Track Wheels', 'Seven spoke, satin black', 7, 8, '#4a4d53']]

function Wheel({ x, style: [, , n, width, metal] }) {
  return (
    <g transform={`translate(${x} 298)`}>
      <circle r="74" fill="#0b0b0c" /><circle r="66" fill="none" stroke="#202023" strokeWidth="5" />
      <circle r="55" fill="#17181a" stroke={metal} strokeWidth="5" />
      <circle r="39" fill="#3a3c40" /><path d="M18-38A42 42 0 0 1 41-8L27-5A28 28 0 0 0 12-25Z" fill="#D71920" />
      {Array.from({ length: n }, (_, i) => <path key={i} d={`M${-width / 3} -8L${-width / 2} -53H${width / 2}L${width / 3} -8Z`} fill={metal} transform={`rotate(${i * 360 / n})`} />)}
      <circle r="13" fill={metal} /><circle r="5" fill="#D71920" />
    </g>
  )
}
export function Car({ paint: [, hi, mid, low], wheel }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 70 1000 340" role="img" aria-label="Side view of your configured car">
      <defs>
        <linearGradient id="cfg-paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={hi} /><stop offset=".45" stopColor={mid} /><stop offset="1" stopColor={low} /></linearGradient>
        <linearGradient id="cfg-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a5663" /><stop offset=".5" stopColor="#11151a" /><stop offset="1" stopColor="#050607" /></linearGradient>
        <radialGradient id="cfg-shadow"><stop offset="0" stopColor="#000" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="500" cy="374" rx="480" ry="24" fill="url(#cfg-shadow)" />
      <path fill="url(#cfg-paint)" d="M68 284C62 254 66 228 88 208L150 200C195 192 235 189 285 184C362 134 432 112 522 112C606 113 668 144 726 189C808 197 884 213 924 238C948 254 952 278 936 298L855 303C855 254 819 213 770 213S685 251 685 300H315C315 251 279 213 230 213S145 254 145 303L86 298Z" />
      <path fill="url(#cfg-glass)" d="M322 185C385 142 446 123 520 123C592 124 646 148 700 188C580 193 440 193 322 185Z" />
      <path d="M502 124L520 191" stroke={low} strokeWidth="9" />
      <path d="M100 232C300 203 640 205 915 247" fill="none" stroke={hi} strokeWidth="2.5" opacity=".7" />
      <path d="M340 270C450 283 580 270 672 238" fill="none" stroke={low} strokeWidth="4" />
      <path d="M430 193C418 225 420 265 432 290M640 194C660 220 668 245 668 268" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="2" />
      <path d="M312 288H688L680 310H320Z" fill="#0c0c0d" />
      <path d="M664 186C676 172 704 172 712 184L690 193Z" fill={low} />
      <path d="M864 222C892 227 914 236 927 248C903 248 880 240 864 222Z" fill="#eef6ff" />
      <path d="M72 226L122 219L118 229L71 238Z" fill="#ff2630" />
      <path d="M936 282L948 290L934 303L880 303Z M68 280L112 290L116 300L84 298Z" fill="#0c0c0d" />
      <path d="M460 208H492" stroke={hi} strokeWidth="4" strokeLinecap="round" />
      <Wheel x={230} style={wheel} /><Wheel x={770} style={wheel} />
    </svg>
  )
}
export default function Configurator() {
  const [c, setC] = useState(0), [w, setW] = useState(0)
  return (
    <section id="configurator" className="pad alt">
      <h2>MAKE IT YOURS.</h2>
      <div className="cfg">
        <div className="cfg-stage"><Car paint={colors[c]} wheel={wheels[w]} /><p aria-live="polite">{colors[c][0]} / {wheels[w][0]}</p></div>
        <div className="cfg-panel">
          <fieldset><legend>Paint</legend>
            <div className="cfg-swatches">{colors.map(([n, hi, mid, low], i) => <button key={n} aria-label={n} title={n} aria-pressed={i === c} onClick={() => setC(i)} style={{ background: `linear-gradient(140deg,${hi},${mid} 50%,${low})` }} />)}</div>
            <p>{colors[c][0]}</p>
          </fieldset>
          <fieldset><legend>Wheels</legend>
            {wheels.map(([n, d], i) => <button key={n} className="cfg-wheel" aria-pressed={i === w} onClick={() => setW(i)}><b>{n}</b><span>{d}</span></button>)}
          </fieldset>
          <button className="btn" onClick={() => { setC(0); setW(0) }}>Reset configuration</button>
        </div>
      </div>
    </section>
  )
}
