import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Gamepad2, MapPin, X } from 'lucide-react'
import World from './World'
import ArchitectureExplorer from './ArchitectureExplorer'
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
      <ArchitectureExplorer id={id} />
    </section>
  )
}

export default function App() {
  const activePanel = useGameStore((s) => s.activePanel)
  const nearby = useGameStore((s) => s.nearby)
  const discovered = useGameStore((s) => s.discovered)
  const player = useGameStore((s) => s.player)
  const questOrder: Destination[] = ['career', 'systems', 'ai']
  const nextQuest = questOrder.find((destination) => !discovered.includes(destination))
  const questLabels: Record<Destination, string> = { career: '01 · Trace the career timeline', systems: '02 · Inspect the infrastructure core', ai: '03 · Enter the AI research portal' }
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
      <aside className="city-map" aria-label="City map and exploration progress">
        <div className="map-heading"><span>SECTOR MAP</span><strong>{discovered.length}/3 FOUND</strong></div>
        <div className="map-grid">
          <span className="map-road road-one" /><span className="map-road road-two" />
          <span className="map-station career-station" /><span className="map-station systems-station" /><span className="map-station ai-station" />
          <span className="map-player" style={{ left: `${((player.x + 10) / 20) * 100}%`, top: `${((5 - player.z) / 15) * 100}%` }} />
        </div>
        <div className="map-legend"><span><i className="legend-player" /> YOU</span><span><i className="legend-station" /> STATION</span></div>
      </aside>
      <aside className="quest-card"><div className="quest-topline"><span>ACTIVE QUEST</span><strong>{discovered.length === 3 ? 'COMPLETE' : `0${discovered.length + 1} / 03`}</strong></div><p>{nextQuest ? questLabels[nextQuest] : 'City explorer certification earned'}</p><div className="quest-track">{questOrder.map((id) => <i key={id} className={discovered.includes(id) ? 'done' : ''} />)}</div><small>{discovered.length} of 3 milestones complete</small></aside>
      <div className="bottom-hud">
        <div className="movement"><span className="key">W</span><span className="key-row"><span className="key">A</span><span className="key">S</span><span className="key">D</span></span><span className="movement-label">MOVE</span></div>
        <div className="objective"><span className="objective-label">CURRENT OBJECTIVE</span><strong>{nearby ? `Nearby: ${destinations[nearby].eyebrow.split('/ ')[1]}` : nextQuest ? questLabels[nextQuest] : 'All objectives complete — city explored'}</strong></div>
        <div className="orbit-hint"><span>DRAG TO ORBIT</span><ArrowDown size={15} /></div>
      </div>
      {nearby && !activePanel && <button className="interaction-prompt" onClick={() => useGameStore.getState().openPanel(nearby)}><span className="key">E</span> EXPLORE {destinations[nearby].eyebrow.split('/ ')[1]}</button>}
      {activePanel && <Panel id={activePanel} onClose={closePanel} />}
      {helpOpen && <aside className="help-popover"><button className="icon-button" onClick={() => setHelpOpen(false)} aria-label="Close controls"><X size={16}/></button><strong>Explore the city</strong><p><b>W A S D</b> to move · <b>Mouse drag</b> to orbit · <b>E</b> to interact · <b>Esc</b> to close a panel.</p><p>Touch devices: use the directional pad. Open all three stations to complete your city tour.</p></aside>}
      {discovered.length === 3 && <div className="completion-toast">CITY TOUR COMPLETE <span>ALL SYSTEMS EXPLORED · QUEST REWARD UNLOCKED</span></div>}
      <div className="corner-note">BUILT TO BE EXPLORED <span>© 2026</span></div>
    </main>
  )
}
