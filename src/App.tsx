import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, FileText, Gamepad2, Linkedin, MapPin, X } from 'lucide-react'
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
      <div className="facts">{item.facts.map(([label, value]) => <div className="fact" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <ArchitectureExplorer id={id} />
    </section>
  )
}

function RecruiterView({ onClose }: { onClose: () => void }) {
  return <div className="recruiter-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
    <section className="recruiter-view" role="dialog" aria-modal="true" aria-labelledby="recruiter-title">
      <button className="icon-button recruiter-close" onClick={onClose} aria-label="Close recruiter view"><X size={18}/></button>
      <p className="panel-eyebrow">HIRING MANAGER BRIEF · 90-SECOND READ</p>
      <h2 id="recruiter-title">Backend systems. Cloud platforms. Applied AI.</h2>
      <p className="recruiter-lede">I'm Juan Navarrete, a software engineer building data-intensive products, reliable backend services, and AI-assisted workflows. My recent work combines TypeScript, PostgreSQL, AWS, and agentic AI.</p>
      <div className="proof-metrics">
        <div><strong>50%</strong><span>reported reduction in p95 response time</span></div>
        <div><strong>40%</strong><span>fewer production incidents</span></div>
        <div><strong>8+ years</strong><span>software and systems experience</span></div>
      </div>
      <h3>Selected engineering work</h3>
      <div className="case-grid">
        <article><span>CASE STUDY 01 · APPLIED AI</span><h4>Multi-agent email generation</h4><p>Designed a TypeScript and LangGraph workflow using modular graph nodes, Zod validation, OpenAI and Ollama. Added MCP-powered tools to connect workflows with external APIs.</p><p className="tradeoff"><b>What to probe:</b> graph state design, retries, tool permissions, model fallback, evaluation and human review boundaries.</p></article>
        <article><span>CASE STUDY 02 · RETRIEVAL</span><h4>Hybrid RAG over PostgreSQL</h4><p>Combined pgvector semantic retrieval with PostgreSQL full-text search and Reciprocal Rank Fusion to retrieve context for escrow-closing communications.</p><p className="tradeoff"><b>What to probe:</b> chunking, ranking weights, relevance evaluation, freshness, tenant isolation and latency/cost tradeoffs.</p></article>
        <article><span>CASE STUDY 03 · RELIABILITY</span><h4>Transactional platform performance</h4><p>Worked on PostgreSQL schema and query optimization, indexing, TTL-based result caching, and an asynchronous email-send path. Resume-reported outcomes include a 50% p95 reduction and 40% fewer production incidents.</p><p className="tradeoff"><b>What to probe:</b> before/after measurement, cache invalidation, idempotency, failure handling and regression protection.</p></article>
      </div>
      <h3>Career timeline</h3>
      <ol className="career-timeline">
        <li><b>Endpoint / First American</b><span>Software Engineer · Jul 2021–Present</span></li>
        <li><b>BTAS</b><span>Software Engineer · Feb 2020–Jul 2021</span></li>
        <li><b>Age of Learning</b><span>Software Engineer · Sep 2019–Feb 2020</span></li>
        <li><b>Meggitt Aerospace</b><span>Software Engineer · Mar 2019–Sep 2019</span></li>
        <li><b>Aerospace Corporation</b><span>Member of Technical Staff · Oct 2017–Feb 2019</span></li>
        <li><b>Qualcomm</b><span>Software Engineer Intern · May 2016–Aug 2016</span></li>
        <li><b>U.S. Army</b><span>Satellite Network Controller · Mar 2010–Mar 2014</span></li>
      </ol>
      <h3>Selected projects & education</h3>
      <div className="project-row"><div><b>Bluebird · NestJS static analysis CLI</b><p>TypeScript tool assessing architecture, performance and security; integrated with ESLint and GitHub Code Scanning.</p></div><a href="https://www.npmjs.com/package/bluebird-nestjs" target="_blank" rel="noreferrer">npm package <ArrowUpRight size={14}/></a></div>
      <div className="project-row"><div><b>RAG-based email automation</b><p>PostgreSQL pgvector, GraphQL APIs and LangGraph.</p></div></div>
      <p className="education-note"><b>Education:</b> BS, Aquatic Biology — UC Santa Barbara. California State University, Northridge: three years of Computer Science coursework (GPA 3.67).</p>
      <div className="recruiter-actions"><button className="primary-action" onClick={() => window.print()}><FileText size={16}/> Print / Save this profile as PDF</button><a href="https://www.linkedin.com/in/juan-navarrete-07614b52" target="_blank" rel="noreferrer"><Linkedin size={14}/> LinkedIn profile</a><a href="https://github.com/navarretejuan09-coder/homepage" target="_blank" rel="noreferrer">Source repository <ArrowUpRight size={14}/></a></div>
      <p className="evidence-note">Evidence note: the impact figures above are stated in the supplied resume. Interview deep dives should be ready to explain the measurement window, baseline, attribution and your individual contribution. No unverified project code or private employer data is exposed here.</p>
    </section>
  </div>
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
  const [recruiterOpen, setRecruiterOpen] = useState(false)
  const pressDirection = (code: string) => window.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true }))
  const releaseDirection = (code: string) => window.dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true }))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.code === 'Escape') { closePanel(); setRecruiterOpen(false) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closePanel])

  return (
    <main className="game-shell">
      <div className="world-layer"><World /></div>
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark">JN</span><span>JUAN NAVARRETE <small>THE ENGINEERING WORLD</small></span></a>
        <div className="top-actions">
          <button className="subtle-button" onClick={() => setRecruiterOpen(true)}><FileText size={16}/> Recruiter view</button>
          <button className="subtle-button" onClick={() => setHelpOpen((v) => !v)}><Gamepad2 size={16}/> Controls</button>
          <a className="subtle-button linkedin-link" href="https://www.linkedin.com/in/juan-navarrete-07614b52" target="_blank" rel="noreferrer" aria-label="Visit Juan Navarrete on LinkedIn"><Linkedin size={15}/> LinkedIn</a>
          <a className="resume-link" href="https://github.com/navarretejuan09-coder/homepage" target="_blank" rel="noreferrer"><ArrowUpRight size={15}/> Source</a>
        </div>
      </header>
      <div className="intro-card">
        <p className="kicker"><span className="live-dot" /> INTERACTIVE PORTFOLIO / 001</p>
        <h1>Backend systems.<br/><em>Applied intelligence.</em></h1>
        <p>I'm Juan, a software engineer focused on backend platforms, cloud infrastructure, and AI-powered applications.</p>
        <div className="intro-meta"><span><MapPin size={14}/> San Diego, CA</span><span>8+ YEARS · SOFTWARE / CLOUD / AI</span></div>
        <button className="primary-action intro-action" onClick={() => setRecruiterOpen(true)}>Hiring manager? Start here <ArrowUpRight size={15}/></button>
      </div>
      <div className="touch-pad" aria-label="Touch movement controls">{[['ArrowUp','↑'],['ArrowLeft','←'],['ArrowDown','↓'],['ArrowRight','→']].map(([code,label]) => <button key={code} onPointerDown={() => pressDirection(code)} onPointerUp={() => releaseDirection(code)} onPointerLeave={() => releaseDirection(code)}>{label}</button>)}</div>
      <aside className="city-map" aria-label="City map and exploration progress">
        <div className="map-heading"><span>SECTOR MAP</span><strong>{discovered.length}/3 FOUND</strong></div>
        <div className="map-grid"><span className="map-road road-one"/><span className="map-road road-two"/><span className="map-station career-station"/><span className="map-station systems-station"/><span className="map-station ai-station"/><span className="map-player" style={{left: `${((player.x + 10) / 20) * 100}%`,top: `${((5 - player.z) / 15) * 100}%`}}/></div>
        <div className="map-legend"><span><i className="legend-player"/> YOU</span><span><i className="legend-station"/> STATION</span></div>
      </aside>
      <aside className="quest-card"><div className="quest-topline"><span>ACTIVE QUEST</span><strong>{discovered.length === 3 ? 'COMPLETE' : `0${discovered.length + 1} / 03`}</strong></div><p>{nextQuest ? questLabels[nextQuest] : 'City explorer certification earned'}</p><div className="quest-track">{questOrder.map((id) => <i key={id} className={discovered.includes(id) ? 'done' : ''}/>)}</div><small>{discovered.length} of 3 milestones complete</small></aside>
      <div className="bottom-hud"><div className="movement"><span className="key">W</span><span className="key-row"><span className="key">A</span><span className="key">S</span><span className="key">D</span></span><span className="movement-label">MOVE</span></div><div className="objective"><span className="objective-label">CURRENT OBJECTIVE</span><strong>{nearby ? `Nearby: ${destinations[nearby].eyebrow.split('/ ')[1]}` : nextQuest ? questLabels[nextQuest] : 'All objectives complete — city explored'}</strong></div><div className="orbit-hint"><span>DRAG TO ORBIT</span><ArrowDown size={15}/></div></div>
      {nearby && !activePanel && <button className="interaction-prompt" onClick={() => useGameStore.getState().openPanel(nearby)}><span className="key">E</span> EXPLORE {destinations[nearby].eyebrow.split('/ ')[1]}</button>}
      {activePanel && <Panel id={activePanel} onClose={closePanel}/>}
      {recruiterOpen && <RecruiterView onClose={() => setRecruiterOpen(false)}/>}
      {helpOpen && <aside className="help-popover"><button className="icon-button" onClick={() => setHelpOpen(false)} aria-label="Close controls"><X size={16}/></button><strong>Explore the city</strong><p><b>W A S D</b> to move · <b>Mouse drag</b> to orbit · <b>E</b> to interact · <b>Esc</b> to close a panel.</p><p>Touch devices: use the directional pad. Open all three stations to complete your city tour.</p></aside>}
      {discovered.length === 3 && <div className="completion-toast">CITY TOUR COMPLETE <span>ALL SYSTEMS EXPLORED · QUEST REWARD UNLOCKED</span></div>}
      <div className="corner-note">BUILT TO BE EXPLORED <span>© 2026</span></div>
    </main>
  )
}
