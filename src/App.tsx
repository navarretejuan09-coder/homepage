import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Gamepad2, MapPin, X } from 'lucide-react'
import World from './World'
import { destinations, type Destination } from './data'
import { useGameStore } from './store'

function Panel({ id, onClose }: { id: Destination; onClose: () => void }) {
  const item = destinations[id]
  return (
    <section className="info-panel" aria-labelledby="panel-title">
      <button className="icon-button close-button" onClick={onClose} aria-label="Close panel"><X size={18} /></button>
      <p className="panel-eyebrow">{item.eyebrow}</p>
      <h2 id="panel-title">{item.title}</h2>
      <p className="panel-summary">{item.summary}</p>
      <div className="facts">
        {item.facts.map(([label, value]) => <div className="fact" key={label}>
          <span>{label}</span><strong>{value}</strong>
        </div>)}
      </div>
      <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
    </section>
  )
}

export default function App() {
  const activePanel = useGameStore((s) => s.activePanel)
  const nearby = useGameStore((s) => s.nearby)
  const closePanel = useGameStore((s) => s.closePanel)
  const [helpOpen, setHelpOpen] = useState(false)
  const pressDirection = (code: string) => window.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true }))
  const releaseDirection = (code: string) => window.dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true }))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.code === 'Escape') closePanel() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closePanel])

  return (
    <main className="game-shell">
      <div className="world-layer"><World /></div>
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark">JN</span><span>JUAN NAVARRETE <small>THE ENGINEERING WORLD</small></span></a>
        <div className="top-actions">
          <button className="subtle-button" onClick={() => setHelpOpen((v) => !v)}><Gamepad2 size={16} /> Controls</button>
          <a className="resume-link" href="https://github.com/navarretejuan09-coder/homepage" target="_blank" rel="noreferrer"><ArrowUpRight size={15} /> Source</a>
        </div>
      </header>
      <div className="intro-card">
        <p className="kicker"><span className="live-dot" /> INTERACTIVE PORTFOLIO / 001</p>
        <h1>Explore the<br /><em>engineering world.</em></h1>
        <p>Move through a world built around systems, software, and intelligent applications.</p>
        <div className="intro-meta"><span><MapPin size={14} /> San Diego, CA</span><span>SOFTWARE · CLOUD · AI</span></div>
      </div>
      <div className="touch-pad" aria-label="Touch movement controls">{[['ArrowUp','↑'],['ArrowLeft','←'],['ArrowDown','↓'],['ArrowRight','→']].map(([code,label]) => <button key={code} onPointerDown={() => pressDirection(code)} onPointerUp={() => releaseDirection(code)} onPointerLeave={() => releaseDirection(code)}>{label}</button>)}</div>
      <div className="bottom-hud">
        <div className="movement"><span className="key">W</span><span className="key-row"><span className="key">A</span><span className="key">S</span><span className="key">D</span></span><span className="movement-label">MOVE</span></div>
        <div className="objective"><span className="objective-label">CURRENT OBJECTIVE</span><strong>{nearby ? 'Explore the highlighted station' : 'Find a station in the city'}</strong></div>
        <div className="orbit-hint"><span>DRAG TO ORBIT</span><ArrowDown size={15} /></div>
      </div>
      {nearby && !activePanel && <button className="interaction-prompt" onClick={() => useGameStore.getState().openPanel(nearby)}><span className="key">E</span> EXPLORE {destinations[nearby].eyebrow.split('/ ')[1]}</button>}
      {activePanel && <Panel id={activePanel} onClose={closePanel} />}
      {helpOpen && <aside className="help-popover"><button className="icon-button" onClick={() => setHelpOpen(false)} aria-label="Close controls"><X size={16}/></button><strong>Explore the city</strong><p><b>W A S D</b> to move · <b>Mouse drag</b> to orbit · <b>E</b> to interact · <b>Esc</b> to close a panel.</p><p>On a touch device, use the on-screen movement pad (coming in the next milestone).</p></aside>}
      <a className="resume-download" href="https://raw.githubusercontent.com/navarretejuan09-coder/homepage/main/resume.pdf" target="_blank" rel="noreferrer"><Download size={15}/> RESUME <ArrowUpRight size={13}/></a>
      <div className="corner-note">BUILT TO BE EXPLORED <span>© 2026</span></div>
    </main>
  )
}
