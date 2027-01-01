import { useState } from 'react'
import type { Destination } from './data'

type Node = { id: string; title: string; role: string; detail: string }

const maps: Record<Destination, { heading: string; note: string; nodes: Node[] }> = {
  career: {
    heading: 'Career progression',
    note: 'A path from aerospace systems into full-stack software and AI-enabled applications.',
    nodes: [
      { id: 'army', title: 'U.S. Army', role: 'Satellite Network Controller · 2010–2014', detail: 'Operated and maintained satellite communications equipment and supported secure, mission-critical communications.' },
      { id: 'qualcomm', title: 'Qualcomm', role: 'Software Engineer Intern · 2016', detail: 'Contributed to a Python/Django backend service using MySQL.' },
      { id: 'aero', title: 'Aerospace Corporation', role: 'MTS · 2017–2019', detail: 'Contributed to software for aerospace and government-related environments.' },
      { id: 'meggitt', title: 'Meggitt Aerospace', role: 'Software Engineer · 2019', detail: 'Built a MERN application and REST APIs documented with Swagger.' },
      { id: 'learning', title: 'Age of Learning', role: 'Software Engineer · 2019–2020', detail: 'Delivered interactive frontend features and integration tests.' },
      { id: 'btas', title: 'BTAS', role: 'Software Engineer · 2020–2021', detail: 'Led a website overhaul using Vue.js and modern state management.' },
      { id: 'endpoint', title: 'Endpoint / First American', role: 'Software Engineer · 2021–Present', detail: 'Building data-intensive products, backend services, cloud infrastructure, and AI-assisted workflows.' },
    ],
  },
  systems: {
    heading: 'Infrastructure building blocks',
    note: 'Technologies used across production services and event-driven workflows.',
    nodes: [
      { id: 'api', title: 'Application services', role: 'NestJS · TypeScript · GraphQL', detail: 'Service and API layers that support product workflows and integrations.' },
      { id: 'data', title: 'Data layer', role: 'PostgreSQL · DynamoDB', detail: 'Relational data, search, and durable event/idempotency records.' },
      { id: 'events', title: 'Event processing', role: 'SQS · Lambda · SendGrid webhooks', detail: 'Asynchronous processing of communication events, with queue-based integration patterns.' },
      { id: 'ops', title: 'Operations', role: 'AWS · Docker · Terraform · Datadog', detail: 'Cloud infrastructure, deployment workflows, and application observability.' },
    ],
  },
  ai: {
    heading: 'AI email generation workflow',
    note: 'An interactive map of the technologies used in the intelligent email-generation platform.',
    nodes: [
      { id: 'request', title: 'Request', role: 'Application input', detail: 'A product workflow supplies the context and intent for an email generation request.' },
      { id: 'graph', title: 'Orchestration', role: 'LangGraph · TypeScript', detail: 'Modular graph nodes coordinate the multi-step generation workflow.' },
      { id: 'retrieval', title: 'Context retrieval', role: 'PostgreSQL · pgvector · full-text search', detail: 'Hybrid retrieval combines vector similarity and keyword search to find relevant context.' },
      { id: 'tools', title: 'Tooling & validation', role: 'MCP · Zod', detail: 'MCP exposes tools to the workflow; Zod validates structured inputs and outputs.' },
      { id: 'models', title: 'Model layer', role: 'OpenAI · Ollama', detail: 'Model providers support generation steps in the workflow.' },
    ],
  },
}

export default function ArchitectureExplorer({ id, onExplore }: { id: Destination; onExplore?: () => void }) {
  const map = maps[id]
  const [selected, setSelected] = useState(map.nodes[0].id)
  const [inspected, setInspected] = useState<string[]>([])
  const active = map.nodes.find((node) => node.id === selected) ?? map.nodes[0]

  return (
    <div className="architecture-explorer">
      <div className="architecture-heading">
        <span>INTERACTIVE SYSTEM MAP</span>
        <small>{inspected.length}/{map.nodes.length} INSPECTED · VIEW 2 TO UNLOCK</small>
      </div>
      <h3>{map.heading}</h3>
      <p className="architecture-note">{map.note}</p>
      <div className="architecture-flow">
        {map.nodes.map((node, index) => (
          <div className="architecture-step" key={node.id}>
            <button className={selected === node.id ? 'architecture-node selected' : 'architecture-node'} onClick={() => { setSelected(node.id); setInspected((current) => { const next = current.includes(node.id) ? current : [...current, node.id]; if (next.length >= 2) onExplore?.(); return next }) }} aria-pressed={selected === node.id}>
              <span>0{index + 1}</span>
              <strong>{node.title}</strong>
              <small>{node.role}</small>
            </button>
            {index < map.nodes.length - 1 && <span className="architecture-connector" aria-hidden="true">→</span>}
          </div>
        ))}
      </div>
      <div className="architecture-detail" aria-live="polite">
        <span>COMPONENT DETAIL</span>
        <strong>{active.title}</strong>
        <p>{active.detail}</p>
      </div>
    </div>
  )
}
