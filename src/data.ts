export type Destination = 'career' | 'systems' | 'ai'

export const destinations = {
  career: {
    eyebrow: '01 / CAREER TERMINAL',
    title: 'The engineer behind the world',
    summary: 'Software engineer focused on backend systems, cloud infrastructure, and AI-powered applications.',
    facts: [
      ['Current chapter', 'Endpoint / First American · Software Engineer · 2021–Present'],
      ['Previous chapters', 'BTAS · Software Engineer · 2020–2021; Aerospace · MTS · 2017–2019'],
      ['Career quest', 'Trace the path from aerospace systems to modern AI applications'],
      ['Experience', '7+ years building software and cloud-native systems'],
      ['Education', 'BS, Aquatic Biology'],
    ],
    tags: ['TypeScript', 'Python', 'Node.js', 'React', 'NestJS'],
  },
  systems: {
    eyebrow: '02 / INFRASTRUCTURE CORE',
    title: 'Systems built for scale',
    summary: 'Designed transactional services, optimized PostgreSQL workloads, and delivered cloud infrastructure for production systems.',
    facts: [
      ['Engineering focus', 'API design, PostgreSQL optimization, and reliable event processing'],
      ['Reliability', '40% fewer production incidents through testing and quality improvements'],
      ['Platform', 'AWS Lambda, EC2, queues, Docker, Terraform, PostgreSQL'],
    ],
    tags: ['PostgreSQL', 'AWS', 'Terraform', 'Docker', 'GraphQL'],
  },
  ai: {
    eyebrow: '03 / AI RESEARCH PORTAL',
    title: 'From retrieval to agentic workflows',
    summary: 'Built an intelligent email generation platform with multi-agent orchestration and hybrid retrieval.',
    facts: [
      ['Orchestration', 'LangGraph, OpenAI, Ollama, TypeScript, and Zod'],
      ['Retrieval', 'PostgreSQL pgvector + full-text search with Reciprocal Rank Fusion'],
      ['Tooling', 'MCP-powered tools connecting workflows to external APIs'],
    ],
    tags: ['LangGraph', 'RAG', 'pgvector', 'MCP', 'Ollama'],
  },
} satisfies Record<Destination, {
  eyebrow: string
  title: string
  summary: string
  facts: string[][]
  tags: string[]
}>
