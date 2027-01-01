import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, CheckCircle2, FileText, Gamepad2, Linkedin, MapPin, X } from 'lucide-react'
import World from './World'
import ArchitectureExplorer from './ArchitectureExplorer'
import { destinations, type Destination } from './data'
import { useGameStore } from './store'

function Panel({ id, onClose, onComplete, completed }: { id: Destination; onClose: () => void; onComplete: () => void; completed: boolean }) {
  const item = destinations[id]
  const [explored, setExplored] = useState(false)
  return (
    <section className="info-panel" role="dialog" aria-modal="true" aria-labelledby="panel-title" tabIndex={-1}>
      <button className="icon-button close-button" onClick={onClose} aria-label="Close panel"><X size={18} /></button>
      <p className="panel-eyebrow">{item.eyebrow}</p>
      <h2 id="panel-title">{item.title}</h2>
      <p className="panel-summary">{item.summary}</p>
      <div className="facts">{item.facts.map(([label, value]) => <div className="fact" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <ArchitectureExplorer id={id} onExplore={() => setExplored(true)} />
      <div className="station-completion"><p>{completed ? 'You have completed this station.' : explored ? 'Good exploration. This station is ready to complete.' : 'Inspect at least two components in the system map to unlock completion.'}</p><button className="primary-action" onClick={onComplete} disabled={completed || !explored}><CheckCircle2 size={15}/>{completed ? 'Station completed' : explored ? 'Complete station' : 'Inspect 2 components'}</button></div>
    </section>
  )
}

function RecruiterView({ onClose }: { onClose: () => void }) {
  return <div className="recruiter-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
    <section className="recruiter-view" role="dialog" aria-modal="true" aria-labelledby="recruiter-title" tabIndex={-1}>
      <button className="icon-button recruiter-close" onClick={onClose} aria-label="Close recruiter view"><X size={18}/></button>
      <p className="panel-eyebrow">HIRING MANAGER BRIEF · 90-SECOND READ</p>
      <h2 id="recruiter-title">Backend systems. Cloud platforms. Applied AI.</h2>
      <p className="recruiter-lede">I'm Juan Navarrete, a software engineer building data-intensive products, reliable backend services, and AI-assisted workflows. My recent work combines TypeScript, PostgreSQL, AWS, and agentic AI.</p>
      <div className="proof-metrics"><div><strong>7+ years</strong><span>professional software engineering experience</span></div><div><strong>Backend + AI</strong><span>production systems and applied intelligence</span></div><div><strong>End-to-end</strong><span>APIs, data, cloud, and user-facing workflows</span></div></div>
      <h3>Selected engineering work</h3>
      <div className="case-grid">
        <article><span>CASE STUDY 01 · APPLIED AI</span><h4>Multi-agent email generation</h4><p>Built a TypeScript and LangGraph workflow using modular graph nodes, Zod validation, and OpenAI/Ollama model providers. Structured tool integration around explicit workflow boundaries.</p><p className="tradeoff"><b>Design walkthrough:</b> a request enters a typed workflow; graph nodes coordinate retrieval and generation; Zod validates structured boundaries; model calls are isolated behind provider integrations.</p><p className="tradeoff"><b>Tradeoffs to discuss:</b> deterministic validation versus flexible model output, workflow complexity versus maintainability, and where human review belongs.</p><details className="case-deep-dive"><summary>Technical walkthrough</summary><ol><li>Keep graph nodes focused so each step has a clear input and output contract.</li><li>Validate structured data at boundaries rather than trusting generated output.</li><li>Separate retrieval, orchestration, and model-provider concerns for easier testing.</li><li>Make failure paths and human approval points explicit before automating consequential actions.</li></ol></details></article>
        <article><span>CASE STUDY 02 · RETRIEVAL</span><h4>Hybrid RAG over PostgreSQL</h4><p>Combined pgvector semantic retrieval with PostgreSQL full-text search to retrieve relevant context for communication generation.</p><p className="tradeoff"><b>Design walkthrough:</b> retrieve candidate context through vector similarity and keyword search, then supply relevant material to the generation workflow.</p><p className="tradeoff"><b>Tradeoffs to discuss:</b> semantic recall versus keyword precision, indexing and freshness, retrieval latency, and tenant-aware filtering.</p><details className="case-deep-dive"><summary>Technical walkthrough</summary><ol><li>Use the existing PostgreSQL platform rather than introducing a separate search service prematurely.</li><li>Combine semantic and lexical retrieval to cover different query patterns.</li><li>Inspect retrieved context as part of prompt quality and failure analysis.</li><li>Evaluate relevance and latency against representative communication requests before tuning.</li></ol></details></article>
        <article><span>CASE STUDY 03 · RELIABILITY</span><h4>Transactional platform performance</h4><p>Worked on PostgreSQL-backed transactional workflows, schema and query improvements, indexing, and asynchronous email-event processing. Focus areas included reliability, observability, and safe handling of repeated events.</p><p className="tradeoff"><b>Design walkthrough:</b> asynchronous email events flow through a queue-backed processing path, with identifiers used to associate events with the originating communication.</p><p className="tradeoff"><b>Tradeoffs to discuss:</b> eventual consistency, duplicate delivery, observability, retry behavior, and operational recovery.</p><details className="case-deep-dive"><summary>Technical walkthrough</summary><ol><li>Verify webhook authenticity before accepting event payloads.</li><li>Carry stable communication identifiers through the queue boundary.</li><li>Design consumers to tolerate duplicate delivery and partial failure.</li><li>Use logs and monitoring to trace an event across the processing path.</li></ol></details></article>
      </div>
      <h3>Career timeline</h3>
      <ol className="career-timeline">
        <li><b>Endpoint / First American</b><span>Software Engineer · Jul 2021–Present</span></li>
        <li><b>BTAS</b><span>Software Engineer · Feb 2020–Jul 2021</span></li>
        <li><b>Age of Learning</b><span>Software Engineer · Sep 2019–Feb 2020</span></li>
        <li><b>Meggitt Aerospace</b><span>Software Engineer · Mar 2019–Sep 2019</span></li>
        <li><b>Aerospace Corporation</b><span>Member of Technical Staff · Oct 2017–Feb 2019</span></li>
        <li><b>Qualcomm</b><span>Software Engineer Intern · 2016</span></li>
        <li><b>U.S. Army</b><span>Satellite Network Controller · Mar 2010–Mar 2014</span></li>
      </ol>
      <h3>Selected projects & education</h3>
      <div className="project-row"><div><b>Independent engineering projects</b><p>Selected prototypes and tooling are available separately; employer-owned source code and private implementation details are intentionally excluded.</p></div></div>
      <div className="project-row"><div><b>RAG-based email automation</b><p>PostgreSQL pgvector, GraphQL APIs and LangGraph.</p></div></div>
      <p className="education-note"><b>Education:</b> BS, Aquatic Biology — UC Santa Barbara. California State University, Northridge: three years of Computer Science coursework (GPA 3.67).</p>
      <div className="recruiter-actions"><button className="primary-action" onClick={() => window.print()}><FileText size={16}/> Print / Save this profile as PDF</button><a href="https://www.linkedin.com/in/juan-navarrete-07614b52" target="_blank" rel="noreferrer"><Linkedin size={14}/> LinkedIn profile</a><a href="https://github.com/navarretejuan09-coder/homepage" target="_blank" rel="noreferrer">Source repository <ArrowUpRight size={14}/></a></div>
      <p className="evidence-note">Evidence standard: this overview focuses on technologies and responsibilities that can be discussed without exposing employer-confidential information. Specific performance or reliability metrics are intentionally omitted here until their measurement method and attribution can be documented.</p>
    </section>
  </div>
}

export default function App() {
  const activePanel = useGameStore((s) => s.activePanel)
  const nearby = useGameStore((s) => s.nearby)
  const discovered = useGameStore((s) => s.discovered)
  const completePanel = useGameStore((s) => s.completePanel)
  const player = useGameStore((s) => s.player)
  const questOrder: Destination[] = ['career', 'systems', 'ai']
  const nextQuest = questOrder.find((destination) => !discovered.includes(destination))
  const questLabels: Record<Destination, string> = { career: '01 · Trace the career timeline', systems: '02 · Inspect the infrastructure core', ai: '03 · Enter the AI research portal' }
  const closePanel = useGameStore((s) => s.closePanel)
  const [helpOpen, setHelpOpen] = useState(false)
  const [recruiterOpen, setRecruiterOpen] = useState(false)
  const pressDirection = (code: string) => useGameStore.getState().setInput(code, true)
  const releaseDirection = (code: string) => useGameStore.getState().setInput(code, false)
  const resetCamera = () => window.dispatchEvent(new Event('game:reset-camera'))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.code === 'Escape') { closePanel(); setRecruiterOpen(false); window.dispatchEvent(new Event('game:clear-input')) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closePanel])

  useEffect(() => {
    if (!activePanel && !recruiterOpen) return
    window.dispatchEvent(new Event('game:clear-input'))
    const previous = document.activeElement as HTMLElement | null
    const dialog = document.querySelector<HTMLElement>(recruiterOpen ? '.recruiter-view' : '.info-panel')
    const focusable = () => dialog ? Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), summary, [tabindex="0"]')) : []
    focusable()[0]?.focus()
    const trap = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const items = focusable()
      if (!items.length) return
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items[items.length - 1].focus() }
      else if (!event.shiftKey && document.activeElement === items[items.length - 1]) { event.preventDefault(); items[0].focus() }
    }
    document.addEventListener('keydown', trap)
    return () => { document.removeEventListener('keydown', trap); previous?.focus() }
  }, [activePanel, recruiterOpen])

  return (
    <main className="game-shell">
      <div className="world-layer"><World /></div>
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark">JN</span><span>JUAN NAVARRETE <small>THE ENGINEERING WORLD</small></span></a>
        <div className="top-actions">
          <button className="subtle-button" onClick={() => setRecruiterOpen(true)}><FileText size={16}/> Recruiter view</button>
          <button className="subtle-button" onClick={() => setHelpOpen((v) => !v)}><Gamepad2 size={16}/> Controls</button>
          <button className="subtle-button camera-reset" onClick={resetCamera}>Reset camera</button>
          <a className="subtle-button linkedin-link" href="https://www.linkedin.com/in/juan-navarrete-07614b52" target="_blank" rel="noreferrer" aria-label="Visit Juan Navarrete on LinkedIn"><Linkedin size={15}/> LinkedIn</a>
          <a className="resume-link" href="https://github.com/navarretejuan09-coder/homepage" target="_blank" rel="noreferrer"><ArrowUpRight size={15}/> Source</a>
        </div>
      </header>
      <div className="intro-card">
        <p className="kicker"><span className="live-dot" /> INTERACTIVE PORTFOLIO / 001</p>
        <h1>Backend systems.<br/><em>Applied intelligence.</em></h1>
        <p>I'm Juan, a software engineer building TypeScript backend platforms, PostgreSQL data systems, AWS services, and agentic AI workflows. Open the recruiter brief for selected work and my career timeline.</p>
        <div className="intro-meta"><span><MapPin size={14}/> San Diego, CA</span><span>8+ YEARS · SOFTWARE / CLOUD / AI</span></div>
        <button className="primary-action intro-action" onClick={() => setRecruiterOpen(true)}>Hiring manager? Start here <ArrowUpRight size={15}/></button>
      </div>
      <nav className="route-selector" aria-label="Choose an information route">
        <div className="route-selector-heading">CHOOSE A ROUTE</div>
        <button className="route-choice route-career" onClick={() => useGameStore.getState().openPanel('career')}><span>01</span><b>Career route</b><small>Experience & timeline</small><ArrowUpRight size={14}/></button>
        <button className="route-choice route-systems" onClick={() => useGameStore.getState().openPanel('systems')}><span>02</span><b>Systems route</b><small>Backend & infrastructure</small><ArrowUpRight size={14}/></button>
        <button className="route-choice route-ai" onClick={() => useGameStore.getState().openPanel('ai')}><span>03</span><b>AI route</b><small>Agents & retrieval</small><ArrowUpRight size={14}/></button>
      </nav>
      <div className="touch-pad" aria-label="Touch movement controls">{[['ArrowUp','↑'],['ArrowLeft','←'],['ArrowDown','↓'],['ArrowRight','→']].map(([code,label]) => <button key={code} onPointerDown={(e) => { e.preventDefault(); pressDirection(code) }} onPointerUp={() => releaseDirection(code)} onPointerLeave={() => releaseDirection(code)} onPointerCancel={() => releaseDirection(code)} onLostPointerCapture={() => releaseDirection(code)} onClick={(e) => { e.preventDefault(); pressDirection(code); window.setTimeout(() => releaseDirection(code), 180) }}>{label}</button>)}</div>
      <aside className="city-map" aria-label="City map and exploration progress">
        <div className="map-heading"><span>SECTOR MAP</span><strong>{discovered.length}/3 FOUND</strong></div>
        <div className="map-grid"><span className="map-road road-one"/><span className="map-road road-two"/><span className="map-station career-station"/><span className="map-station systems-station"/><span className="map-station ai-station"/><span className="map-player" style={{left: `${((player.x + 10) / 20) * 100}%`,top: `${((5 - player.z) / 15) * 100}%`}}/></div>
        <div className="map-legend"><span><i className="legend-player"/> YOU</span><span><i className="legend-station"/> STATION</span></div>
      </aside>
      <aside className="quest-card"><div className="quest-topline"><span>ACTIVE QUEST</span><strong>{discovered.length === 3 ? 'COMPLETE' : `0${discovered.length + 1} / 03`}</strong></div><p>{nextQuest ? questLabels[nextQuest] : 'City explorer certification earned'}</p><div className="quest-track">{questOrder.map((id) => <i key={id} className={discovered.includes(id) ? 'done' : ''}/>)}</div><small>{discovered.length} of 3 milestones complete</small></aside>
      <div className="bottom-hud"><div className="movement"><span className="key">W</span><span className="key-row"><span className="key">A</span><span className="key">S</span><span className="key">D</span></span><span className="movement-label">MOVE</span></div><div className="objective"><span className="objective-label">CURRENT OBJECTIVE</span><strong>{nearby ? `Nearby: ${destinations[nearby].eyebrow.split('/ ')[1]}` : nextQuest ? questLabels[nextQuest] : 'All objectives complete — city explored'}</strong></div><div className="orbit-hint"><span>DRAG TO ORBIT</span><ArrowDown size={15}/></div></div>
      {nearby && !activePanel && <button className="interaction-prompt" onClick={() => useGameStore.getState().openPanel(nearby)}><span className="key">E</span> EXPLORE {destinations[nearby].eyebrow.split('/ ')[1]}</button>}
      {activePanel && <Panel id={activePanel} onClose={closePanel} onComplete={() => completePanel(activePanel)} completed={discovered.includes(activePanel)}/>}
      {recruiterOpen && <RecruiterView onClose={() => setRecruiterOpen(false)}/>}
      {helpOpen && <aside className="help-popover"><button className="icon-button" onClick={() => setHelpOpen(false)} aria-label="Close controls"><X size={16}/></button><strong>Explore the city</strong><p><b>W A S D</b> or arrow keys to move · <b>Mouse drag</b> to orbit · <b>E</b> to interact · <b>Esc</b> to close a panel.</p><p>Use Reset camera if you lose your bearings. Movement pauses while a station is open.</p><p>Touch devices: choose one of the three route cards to open its information directly. Explore all three routes to complete your tour.</p></aside>}
      {discovered.length === 3 && <div className="completion-toast">CITY TOUR COMPLETE <span>ALL SYSTEMS EXPLORED · QUEST REWARD UNLOCKED</span></div>}
      <div className="corner-note">BUILT TO BE EXPLORED <span>© 2026</span></div>
    </main>
  )
}
