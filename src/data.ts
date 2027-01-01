export type Destination = 'career' | 'systems' | 'ai'

export const destinations = {
  career: {
    eyebrow: '01 / CAREER TERMINAL',
    title: 'A career built across mission-critical systems and software',
    summary: 'Software engineer focused on backend systems, cloud infrastructure, and AI-powered applications, with earlier experience in aerospace and satellite communications.',
    facts: [
      ['Current role', 'Endpoint / First American · Software Engineer · Jul 2021–Present'],
      ['Prior software roles', 'BTAS · Age of Learning · Meggitt Aerospace · Aerospace Corporation'],
      ['Earlier experience', 'Qualcomm Software Engineering Intern · U.S. Army Satellite Network Controller'],
      ['Education', 'BS, Aquatic Biology · UC Santa Barbara; CS coursework at CSUN'],
    ],
    tags: ['TypeScript', 'Python', 'Node.js', 'React', 'NestJS'],
  },
  systems: {
    eyebrow: '02 / INFRASTRUCTURE CORE',
    title: 'Production systems, data and operational reliability',
    summary: 'Built full-stack product capabilities and worked on transactional workflows, PostgreSQL performance, cloud deployments, and asynchronous integrations.',
    facts: [
      ['Application stack', 'TypeScript, NestJS, GraphQL, React, Next.js'],
      ['Cloud & delivery', 'AWS Lambda, EC2, queues, Docker, Terraform, Codefresh'],
      ['Data & messaging', 'PostgreSQL, indexing, query tuning, SendGrid events, SQS'],
      ['Resume-reported outcomes', '50% lower p95 response time; 40% fewer production incidents'],
    ],
    tags: ['PostgreSQL', 'AWS', 'Terraform', 'Docker', 'GraphQL'],
  },
  ai: {
    eyebrow: '03 / AI RESEARCH PORTAL',
    title: 'Retrieval-augmented and agentic workflows',
    summary: 'Designed an intelligent email-generation platform using multi-step orchestration, hybrid retrieval, schema validation, and tool integrations.',
    facts: [
      ['Orchestration', 'LangGraph, TypeScript, modular graph nodes, Zod'],
      ['Retrieval', 'PostgreSQL pgvector + full-text search + Reciprocal Rank Fusion'],
      ['Model providers', 'OpenAI and Ollama'],
      ['Tool integration', 'MCP-powered tools connecting workflows to external APIs'],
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
