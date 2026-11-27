// Showcase data for the Projects section.
// Content is sourced from each project's README / live site — keep it factual.

export type ProjectVideoAsset = {
  /** Web-optimised H.264 MP4 (cropped, faststart) generated from the original recording. */
  src: string
  /** The untouched original recording, offered as a fallback source. */
  fallback: { src: string; type?: string }
  poster: string
  /** Width / height of the encoded video, used to reserve space and avoid layout shift. */
  width: number
  height: number
  /** Duration in seconds, shown before metadata has loaded (videos use preload="none"). */
  duration: number
}

export type ShowcaseProject = {
  id: string
  name: string
  category: string
  tagline: string
  description: string
  capabilities: string[]
  stack: string[]
  signals: { value: string; label: string }[]
  /** Per-project accent drawn from the product's own UI; used sparingly. */
  accent: string
  layout: 'wide' | 'split'
  /** For split layouts: put the video on the right instead of the left. */
  mediaRight?: boolean
  live: { href: string; label: string }
  repo?: { href: string; label: string }
  /** Shown instead of a repo link when the code is proprietary. */
  repoNote?: string
  award?: string
  video: ProjectVideoAsset
}

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: 'nexus-rag',
    name: 'NEXUS RAG',
    category: 'RAG Platform · Retrieval Engineering',
    tagline: 'Enterprise knowledge intelligence where retrieval quality is measured, not assumed.',
    description:
      'A RAG platform that answers questions over company documents with verifiable citations, or declines to answer. Document permissions are enforced inside retrieval itself, and every pipeline change is judged against labelled evaluation data before it ships.',
    capabilities: [
      'Hybrid retrieval: pgvector dense search and true Okapi BM25, fused with RRF and reranked by a cross-encoder',
      'Evidence-gated abstention, plus a per-sentence support check on every citation',
      'Document ACLs filtered in the SQL of both retrievers, so restricted content never enters the candidate set',
      'Evaluation datasets, multi-arm experiments and an OpenTelemetry trace for every query stage',
    ],
    stack: ['FastAPI', 'PostgreSQL 16 + pgvector', 'Celery', 'Redis', 'ONNX · bge-small · MiniLM', 'OpenTelemetry', 'Next.js 16', 'React 19'],
    signals: [
      { value: '8', label: 'traced pipeline stages' },
      { value: '5-arm', label: 'A/B/n retrieval experiments' },
      { value: '0', label: 'hard-coded demo metrics' },
    ],
    accent: '#34d399',
    layout: 'wide',
    live: { href: 'https://nexus-rag-three.vercel.app/', label: 'Live demo' },
    repo: { href: 'https://github.com/RauhanAli/Nexus_RAG_System', label: 'Source' },
    video: {
      src: '/video/web/nexus-rag.mp4',
      fallback: { src: '/video/nexus-rag.webm', type: 'video/webm' },
      poster: '/video/web/nexus-rag-poster.webp',
      width: 1852,
      height: 874,
      duration: 135,
    },
  },
  {
    id: 'qlu-ai',
    name: 'QLU AI',
    category: 'AI Search · Multi-Agent Retrieval',
    tagline: 'AI-powered executive search for search firms.',
    description:
      'An executive sourcing platform: recruiters describe a role in plain language and get qualified candidates with career history, company financials and predicted openness, then run pipelines and multi-channel outreach. I engineered the company and people search layer behind it.',
    capabilities: [
      'L3 company search over crawled web data using hybrid BM25 + dense vector retrieval',
      'Multi-agent Reasoning Search that finds companies and executives, then validates each match by reasoning',
      'Natural-language queries such as “VP Sales with PE exit experience” resolved into ranked candidates',
    ],
    stack: ['Python', 'Elasticsearch', 'BM25', 'Vector Search', 'PostgreSQL', 'AI Agents', 'GCP'],
    signals: [
      { value: '~80% → 95%+', label: 'retrieval quality on sample sets' },
      { value: 'Weeks → min', label: 'research time' },
    ],
    accent: '#ff8a3d',
    layout: 'split',
    mediaRight: true,
    live: { href: 'https://www.qlu.ai/', label: 'qlu.ai' },
    repoNote: 'Proprietary · built at QLU.ai',
    video: {
      src: '/video/web/qlu-ai.mp4',
      fallback: { src: '/video/Qlu-ai.mp4' },
      poster: '/video/web/qlu-ai-poster.webp',
      width: 1920,
      height: 904,
      duration: 44,
    },
  },
  {
    id: 'prscout',
    name: 'PRScout',
    category: 'Developer Tool · Open Source',
    tagline: 'Will this repo actually merge your PR? Know before you write a line of code.',
    description:
      'Paste a GitHub repository and PRScout reads its recent pull requests to tell you, in plain English, whether outside contributors get replies, get merged, and where their work lands. It is read-only by design and never posts to GitHub.',
    capabilities: [
      'Rules decide, AI only explains: verdicts come from counted evidence, and LLM claims are checked against the record',
      'Four verdicts (Worth your time, Long shot, Not worth it, Not enough evidence), each linked to the PRs behind it',
      'One engine, three surfaces: web app, PyPI CLI with a terminal UI, and a GitHub browser extension',
    ],
    stack: ['Python', 'GitHub API', 'CLI + TUI', 'HTTP API', 'Web App', 'Browser Extension', 'Optional LLM'],
    signals: [
      { value: '3', label: 'surfaces, one engine' },
      { value: 'Read-only', label: 'never writes to GitHub' },
    ],
    accent: '#5ab8ff',
    layout: 'split',
    live: { href: 'https://pr-scout-murex.vercel.app/', label: 'Live app' },
    repo: { href: 'https://github.com/RauhanAli/PRScout', label: 'Source' },
    award: 'Winner · micro1 Frontier Engineering Challenge',
    video: {
      src: '/video/web/pr-scout.mp4',
      fallback: { src: '/video/pr-scout.mp4' },
      poster: '/video/web/pr-scout-poster.webp',
      width: 1920,
      height: 904,
      duration: 52,
    },
  },
  {
    id: 'noah-ai',
    name: 'Noah AI',
    category: 'Voice AI · Health',
    tagline: 'A voice-first AI companion for older adults living alone.',
    description:
      'Older adults talk to Noah naturally. It remembers medication and appointments, records and summarises doctor visits in simple language, and keeps family in the loop. Built at Pixpel on Claude and AWS.',
    capabilities: [
      'Push-to-talk voice conversation, available 24 hours a day',
      'Medication and appointment reminders, plus doctor-visit transcription with plain-language summaries',
      'Claude tool calling wired into scheduling and workflow APIs, with structured outputs for reliable automation',
    ],
    stack: ['Claude', 'Function Calling', 'Structured Outputs', 'Node.js', 'AWS', 'Docker'],
    signals: [
      { value: '24/7', label: 'voice companion' },
      { value: 'GDPR', label: 'encrypted health data' },
    ],
    accent: '#f0715f',
    layout: 'split',
    mediaRight: true,
    live: { href: 'https://noahlife.io/', label: 'noahlife.io' },
    repoNote: 'Proprietary · built at Pixpel',
    video: {
      src: '/video/web/noah-ai.mp4',
      fallback: { src: '/video/noah-ai.mp4' },
      poster: '/video/web/noah-ai-poster.webp',
      width: 1920,
      height: 904,
      duration: 17,
    },
  },
  {
    id: 'deploymind',
    name: 'DeployMind',
    category: 'AI Platform · Forward-Deployed Engineering',
    tagline: 'From AI prototype to production-ready enterprise systems.',
    description:
      'A multi-tenant platform for AI consulting and forward-deployed engineering. It follows a customer from first readiness assessment through discovery, architecture, delivery and deployment to a monitored production system. Its design rule: a deterministic core, with AI at the edges.',
    capabilities: [
      'AI readiness assessment with deterministic, explainable scoring and a ranked ROI opportunity matrix',
      'LangGraph agents draft discovery notes, architectures and proposals, each a labelled draft until an engineer approves it',
      'Real Docker deploy pipeline with approval gates, blue/green health checks and rollback; GitHub Actions and AWS ECS adapters',
      'Monitoring for P50/P95/P99 latency, token cost and eval regressions, with tenant isolation tested on every endpoint',
    ],
    stack: ['FastAPI', 'Next.js 15', 'PostgreSQL 16 + pgvector', 'Redis', 'Celery', 'LangGraph', 'OpenAI', 'Anthropic', 'OpenTelemetry', 'Terraform', 'AWS ECS'],
    signals: [
      { value: '4', label: 'modules: Assess · Build · Deploy · Run' },
      { value: '100+', label: 'backend, frontend and e2e tests' },
      { value: '3', label: 'environments per application' },
    ],
    accent: '#6b9eff',
    layout: 'wide',
    live: { href: 'https://deploymind.vercel.app/', label: 'Live site' },
    repo: { href: 'https://github.com/RauhanAli/DeployMind_AI_Consulting', label: 'Source' },
    video: {
      src: '/video/web/deploy-mind.mp4',
      fallback: { src: '/video/deploy-minds.mp4' },
      poster: '/video/web/deploy-mind-poster.webp',
      width: 1920,
      height: 904,
      duration: 83,
    },
  },
]
