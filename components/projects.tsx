'use client'

import type { CSSProperties } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { ArrowUpRight, Github, Lock } from 'lucide-react'
import { ProjectVideo } from './project-video'
import { showcaseProjects, type ShowcaseProject } from '@/lib/projects'

type ProjectLink = { label: string; href: string; target?: string; rel?: string }

const ext = { target: '_blank', rel: 'noopener noreferrer' }

const moreWork: { title: string; type: string; desc: string; links: ProjectLink[] }[] = [
  {
    title: 'ForgeAI',
    type: 'AGENTIC SOFTWARE ENGINEERING',
    desc: 'Multi-agent platform that turns natural-language requirements into application implementations through LangGraph orchestration, tool-driven agents and async Celery execution.',
    links: [{ label: '↗ SOURCE', href: 'https://github.com/RauhanAli/ForgeAI', ...ext }],
  },
  {
    title: 'Ponder',
    type: 'AI ROUTING / DECISION SUPPORT',
    desc: 'AI services behind a cross-chain intent aggregator, integrating Llama 3 and Mistral for contextual routing, yield optimization and decision support.',
    links: [
      { label: '↗ LIVE APP', href: 'https://ponder.one', ...ext },
      { label: '▤ WHITEPAPER', href: 'https://docsend.com/view/c24hgpffu5pkp8m3', ...ext },
    ],
  },
  {
    title: 'AI Smart Contract Auditor',
    type: 'LLM CODE ANALYSIS',
    desc: 'LLM-assisted auditing tool combining model-based analysis with static security checks to produce structured security reports.',
    links: [{ label: '↗ DEMO', href: 'https://contract-audit-agent-five.vercel.app/', ...ext }],
  },
  {
    title: 'AI Documentation Assistant',
    type: 'RAG',
    desc: 'RAG assistant combining documentation retrieval, semantic search and contextual LLM answers, tuned for retrieval relevance and answer quality.',
    links: [],
  },
  {
    title: 'DecentrAI',
    type: 'DISTRIBUTED AI COMPUTE',
    desc: 'Distributed AI compute network: task scheduling, validation, distributed execution and result aggregation.',
    links: [{ label: '↗ SITE', href: 'https://fe.decentr.ai/', ...ext }],
  },
  {
    title: 'EmplifAI',
    type: 'FINTECH BACKEND',
    desc: 'Backend services for strategy execution, vault management and real-time portfolio tracking.',
    links: [{ label: '↗ SITE', href: 'https://emplifai.mrhb.network/', ...ext }],
  },
  {
    title: 'MawaridCard POS',
    type: 'PAYMENTS',
    desc: 'Integration layer connecting POS terminals with traditional and digital payment rails.',
    links: [{ label: '↗ DEMO', href: 'https://mawaridcard.pixpel.io/', ...ext }],
  },
  {
    title: 'Pixpel Platform',
    type: 'MARKETPLACE',
    desc: 'Marketplace flows, merchant dashboards and payment modules for a digital commerce platform.',
    links: [{ label: '↗ SITE', href: 'https://home.pixpel.io/', ...ext }],
  },
  {
    title: 'Ethical Node',
    type: 'STAKING UI',
    desc: 'Modular UI for staking discovery, validator comparison and user onboarding.',
    links: [{ label: '↗ SITE', href: 'https://ethicalnode.com/', ...ext }],
  },
]

const hostOf = (href: string) => href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
}

function CaseLinks({ project }: { project: ShowcaseProject }) {
  return (
    <div className="case-links">
      <a href={project.live.href} target="_blank" rel="noopener noreferrer" className="case-btn case-btn--primary">
        {project.live.label}
        <ArrowUpRight size={15} strokeWidth={2} />
      </a>
      {project.repo ? (
        <a href={project.repo.href} target="_blank" rel="noopener noreferrer" className="case-btn">
          <Github size={15} strokeWidth={1.75} />
          {project.repo.label}
        </a>
      ) : project.repoNote ? (
        <span className="case-note">
          <Lock size={12} strokeWidth={2} />
          {project.repoNote}
        </span>
      ) : null}
    </div>
  )
}

function Capabilities({ items }: { items: string[] }) {
  return (
    <div className="case-block">
      <div className="case-label">Key capabilities</div>
      <ul className="case-caps">
        {items.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </div>
  )
}

function Stack({ items }: { items: string[] }) {
  return (
    <div className="case-block">
      <div className="case-label">Stack</div>
      <ul className="case-stack">
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  )
}

function Signals({ items }: { items: ShowcaseProject['signals'] }) {
  return (
    <dl className="case-signals">
      {items.map((s) => (
        <div key={s.label} className="case-signal">
          <dt>{s.value}</dt>
          <dd>{s.label}</dd>
        </div>
      ))}
    </dl>
  )
}

function CaseIndex({ project, index }: { project: ShowcaseProject; index: number }) {
  return (
    <div className="case-index">
      <span className="case-num">{String(index + 1).padStart(2, '0')}</span>
      <span className="case-rule" />
      <span className="case-cat">{project.category}</span>
      {project.award && <span className="case-award">{project.award}</span>}
    </div>
  )
}

function CaseStudy({ project, index }: { project: ShowcaseProject; index: number }) {
  const media = (
    <ProjectVideo
      video={project.video}
      title={project.name}
      urlLabel={hostOf(project.live.href)}
      accent={project.accent}
    />
  )

  if (project.layout === 'wide') {
    return (
      <motion.article
        id={`project-${project.id}`}
        className="case case--wide"
        style={{ '--accent': project.accent } as CSSProperties}
        {...reveal}
      >
        <CaseIndex project={project} index={index} />
        <div className="case-wide-head">
          <h3 className="case-title">{project.name}</h3>
          <p className="case-tagline">{project.tagline}</p>
        </div>
        <div className="case-media">{media}</div>
        <div className="case-wide-body">
          <div className="case-col">
            <p className="case-desc">{project.description}</p>
            <Signals items={project.signals} />
            <CaseLinks project={project} />
          </div>
          <div className="case-col">
            <Capabilities items={project.capabilities} />
          </div>
          <div className="case-col">
            <Stack items={project.stack} />
          </div>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      id={`project-${project.id}`}
      className={`case case--split ${project.mediaRight ? 'case--media-right' : ''}`}
      style={{ '--accent': project.accent } as CSSProperties}
      {...reveal}
    >
      <CaseIndex project={project} index={index} />
      <div className="case-split-grid">
        <div className="case-media case-media--sticky">{media}</div>
        <div className="case-text">
          <h3 className="case-title">{project.name}</h3>
          <p className="case-tagline">{project.tagline}</p>
          <p className="case-desc">{project.description}</p>
          <Capabilities items={project.capabilities} />
          <Signals items={project.signals} />
          <Stack items={project.stack} />
          <CaseLinks project={project} />
        </div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  return (
    <MotionConfig reducedMotion="user">
      <style jsx global>{`
        .projects-section {
          background: #020408;
          padding: 120px 0 160px;
          position: relative;
        }
        .projects-header,
        .projects-wrapper,
        .more-work {
          max-width: 1320px;
          margin-left: auto;
          margin-right: auto;
          padding-left: 60px;
          padding-right: 60px;
        }
        .projects-header {
          margin-bottom: 110px;
        }
        .projects-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.6rem, 5.5vw, 4.2rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -1.5px;
          color: #fff;
        }
        .projects-intro {
          color: rgba(232, 244, 255, 0.55);
          max-width: 620px;
          font-size: 1.1rem;
          line-height: 1.7;
          margin-top: 24px;
        }
        .projects-toc {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 28px;
          margin-top: 44px;
          padding-top: 22px;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          list-style: none;
        }
        .projects-toc a {
          display: inline-flex;
          align-items: baseline;
          gap: 10px;
          font-family: 'Space Mono', monospace;
          font-size: 0.74rem;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: rgba(232, 244, 255, 0.5);
          text-decoration: none;
          transition: color 0.2s;
        }
        .projects-toc a span {
          color: rgba(232, 244, 255, 0.25);
          font-size: 0.66rem;
        }
        .projects-toc a:hover,
        .projects-toc a:focus-visible {
          color: #fff;
        }

        .projects-wrapper {
          display: flex;
          flex-direction: column;
          gap: 170px;
        }

        /* ---------- Case study ---------- */
        .case {
          position: relative;
          scroll-margin-top: 100px;
        }
        .case-index {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 36px;
          font-family: 'Space Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 2px;
          text-transform: uppercase;
        }
        .case-num {
          color: var(--accent);
        }
        .case-rule {
          width: 48px;
          height: 1px;
          background: rgba(255, 255, 255, 0.18);
        }
        .case-cat {
          color: rgba(232, 244, 255, 0.5);
        }
        .case-award {
          margin-left: auto;
          color: rgba(232, 244, 255, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.14);
          padding: 5px 10px;
          border-radius: 4px;
          letter-spacing: 1px;
          font-size: 0.64rem;
          white-space: nowrap;
        }
        .case-award::before {
          content: '◆';
          color: var(--accent);
          margin-right: 8px;
        }
        .case-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.2rem, 4.4vw, 3.6rem);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -1.5px;
          color: #fff;
        }
        .case-tagline {
          font-size: clamp(1.05rem, 1.6vw, 1.25rem);
          line-height: 1.5;
          color: rgba(232, 244, 255, 0.82);
          font-weight: 400;
        }
        .case-desc {
          color: rgba(232, 244, 255, 0.58);
          font-size: 1rem;
          line-height: 1.75;
        }
        .case-block {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .case-label {
          font-family: 'Space Mono', monospace;
          font-size: 0.66rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(232, 244, 255, 0.35);
        }
        .case-caps {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .case-caps li {
          position: relative;
          padding-left: 22px;
          color: rgba(232, 244, 255, 0.72);
          font-size: 0.94rem;
          line-height: 1.6;
        }
        .case-caps li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.8em;
          width: 10px;
          height: 1px;
          background: var(--accent);
        }
        .case-stack {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .case-stack li {
          font-family: 'Space Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.3px;
          color: rgba(232, 244, 255, 0.62);
          padding: 6px 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
          border-radius: 4px;
        }
        .case-signals {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(118px, 1fr));
          gap: 18px 28px;
          padding: 20px 0 0;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
        }
        .case-signal dt {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.35rem;
          color: #fff;
          letter-spacing: -0.3px;
          line-height: 1.2;
        }
        .case-signal dd {
          font-family: 'Space Mono', monospace;
          font-size: 0.64rem;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: rgba(232, 244, 255, 0.4);
          line-height: 1.5;
          margin-top: 6px;
        }
        .case-links {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px 14px;
        }
        .case-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 42px;
          padding: 0 18px;
          border-radius: 8px;
          font-size: 0.88rem;
          font-weight: 500;
          text-decoration: none;
          color: rgba(232, 244, 255, 0.88);
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.02);
          transition: border-color 0.2s, background 0.2s, color 0.2s, transform 0.2s;
        }
        .case-btn:hover,
        .case-btn:focus-visible {
          border-color: rgba(255, 255, 255, 0.32);
          background: rgba(255, 255, 255, 0.05);
          color: #fff;
        }
        .case-btn--primary {
          background: #e8f4ff;
          color: #020408;
          border-color: #e8f4ff;
        }
        .case-btn--primary:hover,
        .case-btn--primary:focus-visible {
          background: #fff;
          border-color: #fff;
          color: #020408;
          transform: translateY(-1px);
        }
        .case-btn:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }
        .case-note {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'Space Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.5px;
          color: rgba(232, 244, 255, 0.4);
        }

        /* Media halo: one soft, low-opacity wash of the project accent */
        .case-media {
          position: relative;
        }
        .case-media::before {
          content: '';
          position: absolute;
          inset: 8% 6% -6%;
          background: radial-gradient(60% 60% at 50% 50%, var(--accent), transparent 70%);
          opacity: 0.07;
          filter: blur(40px);
          z-index: 0;
          pointer-events: none;
        }
        .case-media > * {
          position: relative;
          z-index: 1;
        }

        /* Wide layout */
        .case-wide-head {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          align-items: end;
          gap: 24px 60px;
          margin-bottom: 40px;
        }
        .case-wide-head .case-tagline {
          max-width: 520px;
          justify-self: end;
        }
        .case-wide-body {
          display: grid;
          grid-template-columns: 1.15fr 1.2fr 0.9fr;
          gap: 48px 56px;
          margin-top: 48px;
        }
        .case-col {
          display: flex;
          flex-direction: column;
          gap: 28px;
          min-width: 0;
        }

        /* Split layout */
        .case-split-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr);
          gap: 64px;
          align-items: start;
        }
        .case--media-right .case-split-grid {
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.8fr);
        }
        .case--media-right .case-media {
          order: 2;
        }
        .case-media--sticky {
          position: sticky;
          top: 110px;
        }
        .case-text {
          display: flex;
          flex-direction: column;
          gap: 26px;
          min-width: 0;
        }
        .case-text .case-title {
          margin-bottom: -8px;
        }

        /* ---------- Video player ---------- */
        .pv-frame {
          position: relative;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 12px;
          overflow: hidden;
          background: #0a0f16;
          box-shadow: 0 50px 90px -50px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(0, 0, 0, 0.5);
        }
        .pv-chrome {
          height: 36px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          background: #0b1118;
          font-family: 'Space Mono', monospace;
          font-size: 0.66rem;
          letter-spacing: 0.5px;
          color: rgba(232, 244, 255, 0.42);
        }
        .pv-chrome-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--pv-accent);
          flex-shrink: 0;
        }
        .pv-chrome-url {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .pv-chrome-meta {
          flex-shrink: 0;
          letter-spacing: 1.5px;
        }
        .pv-stage {
          position: relative;
          width: 100%;
          background: #05080c;
        }
        .pv-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }
        .pv-cover {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          border: 0;
          padding: 0;
          color: #fff;
          background: linear-gradient(180deg, rgba(2, 4, 8, 0.05) 0%, rgba(2, 4, 8, 0.5) 100%);
          transition: background 0.3s;
          cursor: pointer;
        }
        .pv-cover:hover {
          background: linear-gradient(180deg, rgba(2, 4, 8, 0.02) 0%, rgba(2, 4, 8, 0.35) 100%);
        }
        .pv-play-ring {
          width: 76px;
          height: 76px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: rgba(6, 9, 14, 0.78);
          border: 1px solid rgba(255, 255, 255, 0.24);
          box-shadow: 0 0 0 7px color-mix(in srgb, var(--pv-accent) 20%, transparent), 0 20px 40px -10px rgba(0, 0, 0, 0.6);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s;
        }
        .pv-cover:hover .pv-play-ring,
        .pv-cover:focus-visible .pv-play-ring {
          transform: scale(1.07);
          box-shadow: 0 0 0 10px color-mix(in srgb, var(--pv-accent) 26%, transparent), 0 20px 40px -10px rgba(0, 0, 0, 0.6);
        }
        .pv-cover:focus-visible {
          outline: 2px solid var(--pv-accent);
          outline-offset: -4px;
        }
        .pv-play-icon {
          width: 26px;
          height: 26px;
          margin-left: 3px;
          fill: #fff;
          color: #fff;
        }
        .pv-cover-label {
          font-family: 'Space Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(6, 9, 14, 0.78);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: rgba(232, 244, 255, 0.85);
        }
        .pv-cover-time {
          color: var(--pv-accent);
          margin-left: 6px;
        }
        .pv-loading {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          pointer-events: none;
        }
        .pv-spin {
          width: 30px;
          height: 30px;
          color: rgba(255, 255, 255, 0.85);
          animation: pv-spin 0.9s linear infinite;
        }
        @keyframes pv-spin {
          to {
            transform: rotate(360deg);
          }
        }
        .pv-error {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          padding: 20px;
          text-align: center;
          font-size: 0.9rem;
          color: rgba(232, 244, 255, 0.7);
          background: rgba(5, 8, 12, 0.88);
        }
        .pv-controls {
          position: absolute;
          left: 12px;
          right: 12px;
          bottom: 12px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 6px 10px;
          border-radius: 10px;
          background: rgba(6, 9, 14, 0.84);
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: opacity 0.25s, transform 0.25s;
        }
        .pv-frame.is-playing .pv-controls {
          opacity: 0;
          transform: translateY(6px);
          pointer-events: none;
        }
        .pv-frame.is-playing:hover .pv-controls,
        .pv-frame.is-playing:focus-within .pv-controls {
          opacity: 1;
          transform: none;
          pointer-events: auto;
        }
        @media (hover: none) {
          .pv-frame.is-playing .pv-controls {
            opacity: 1;
            transform: none;
            pointer-events: auto;
          }
        }
        .pv-btn {
          width: 32px;
          height: 32px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border: 0;
          border-radius: 7px;
          background: transparent;
          color: #fff;
          cursor: pointer;
          transition: background 0.2s;
        }
        .pv-btn:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        .pv-btn:focus-visible {
          outline: 2px solid var(--pv-accent);
          outline-offset: 1px;
        }
        .pv-time {
          font-family: 'Space Mono', monospace;
          font-size: 0.68rem;
          color: rgba(232, 244, 255, 0.72);
          min-width: 34px;
          font-variant-numeric: tabular-nums;
        }
        .pv-track {
          position: relative;
          flex: 1;
          min-width: 0;
          height: 24px;
          display: flex;
          align-items: center;
        }
        .pv-track::before,
        .pv-track::after {
          content: '';
          position: absolute;
          left: 0;
          height: 3px;
          border-radius: 2px;
          pointer-events: none;
        }
        .pv-track::before {
          right: 0;
          background: rgba(255, 255, 255, 0.16);
        }
        .pv-track::after {
          width: calc(var(--pv-progress) * 100%);
          background: var(--pv-accent);
        }
        .pv-track input {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 24px;
          margin: 0;
          background: transparent;
          -webkit-appearance: none;
          appearance: none;
          cursor: pointer;
        }
        .pv-track input:focus {
          outline: none;
        }
        .pv-track input::-webkit-slider-runnable-track {
          height: 24px;
          background: transparent;
        }
        .pv-track input::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 12px;
          height: 12px;
          margin-top: 6px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.35);
        }
        .pv-track input::-moz-range-track {
          background: transparent;
        }
        .pv-track input::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border: 0;
          border-radius: 50%;
          background: #fff;
        }
        .pv-track input:focus-visible::-webkit-slider-thumb {
          box-shadow: 0 0 0 4px var(--pv-accent);
        }
        .pv-frame.is-fullscreen {
          border: 0;
          border-radius: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background: #000;
        }
        .pv-frame.is-fullscreen .pv-chrome {
          display: none;
        }
        .pv-frame.is-fullscreen .pv-stage {
          flex: 1;
          aspect-ratio: auto !important;
        }

        /* ---------- More work ---------- */
        .more-work {
          padding-top: 170px;
        }
        .more-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-top: 32px;
        }
        .more-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 10px;
          padding: 28px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 14px;
          transition: border-color 0.25s;
        }
        .more-card:hover {
          border-color: rgba(255, 255, 255, 0.14);
        }
        .more-type {
          font-family: 'Space Mono', monospace;
          font-size: 0.64rem;
          letter-spacing: 2px;
          color: rgba(232, 244, 255, 0.4);
        }
        .more-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.3rem;
          font-weight: 700;
          color: #fff;
          margin: 0;
        }
        .more-desc {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.9rem;
          line-height: 1.65;
          margin: 0;
          flex: 1;
        }
        .more-links {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }
        .project-link {
          color: #63c5ff;
          font-family: 'Space Mono', monospace;
          font-size: 0.78rem;
          letter-spacing: 1px;
          text-decoration: none;
        }
        .project-link:hover {
          color: #fff;
        }

        /* ---------- Responsive ---------- */
        @media (max-width: 1100px) {
          .case-wide-body {
            grid-template-columns: 1fr 1fr;
          }
          .case-wide-body .case-col:first-child {
            grid-column: 1 / -1;
            max-width: 720px;
          }
        }
        @media (max-width: 1024px) {
          .projects-header,
          .projects-wrapper,
          .more-work {
            padding-left: 40px;
            padding-right: 40px;
          }
          .projects-wrapper {
            gap: 130px;
          }
          .case-split-grid,
          .case--media-right .case-split-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 40px;
          }
          .case--media-right .case-media {
            order: 0;
          }
          .case-media--sticky {
            position: relative;
            top: auto;
          }
          .case-wide-head {
            grid-template-columns: minmax(0, 1fr);
            gap: 18px;
          }
          .case-wide-head .case-tagline {
            justify-self: start;
          }
          .case-text {
            max-width: 720px;
          }
          .more-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 768px) {
          .projects-section {
            padding: 90px 0 120px;
          }
          .projects-header,
          .projects-wrapper,
          .more-work {
            padding-left: 20px;
            padding-right: 20px;
          }
          .projects-header {
            margin-bottom: 80px;
          }
          .projects-wrapper {
            gap: 110px;
          }
          .case-index {
            flex-wrap: wrap;
            gap: 10px 14px;
            margin-bottom: 26px;
          }
          .case-rule {
            width: 28px;
          }
          .case-award {
            margin-left: 0;
            white-space: normal;
          }
          .case-wide-head {
            margin-bottom: 28px;
          }
          .case-wide-body {
            grid-template-columns: minmax(0, 1fr);
            gap: 36px;
            margin-top: 36px;
          }
          .more-work {
            padding-top: 120px;
          }
          .more-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 560px) {
          .pv-frame {
            border-radius: 10px;
          }
          .pv-chrome {
            height: 32px;
          }
          .pv-play-ring {
            width: 58px;
            height: 58px;
          }
          .pv-play-icon {
            width: 20px;
            height: 20px;
          }
          .pv-cover {
            gap: 10px;
          }
          .pv-cover-label {
            font-size: 0.6rem;
            padding: 4px 10px;
          }
          .pv-controls {
            left: 6px;
            right: 6px;
            bottom: 6px;
            gap: 4px;
            padding: 2px 6px;
          }
          .pv-time-total {
            display: none;
          }
          .case-btn {
            height: 40px;
            padding: 0 14px;
          }
        }
      `}</style>

      <section id="projects" className="projects-section">
        <div className="projects-header">
          <div className="section-label">WORK</div>
          <h2 className="projects-title">Projects That Shipped</h2>
          <p className="projects-intro">
            AI platforms, retrieval systems and agentic workflows, shown working. Every walkthrough below is a
            recording of the real application.
          </p>
          <ul className="projects-toc" aria-label="Projects">
            {showcaseProjects.map((p, i) => (
              <li key={p.id}>
                <a href={`#project-${p.id}`}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="projects-wrapper">
          {showcaseProjects.map((project, i) => (
            <CaseStudy key={project.id} project={project} index={i} />
          ))}
        </div>

        <div className="more-work">
          <div className="section-label">MORE WORK</div>
          <div className="more-grid">
            {moreWork.map((w) => (
              <div key={w.title} className="more-card">
                <span className="more-type">{w.type}</span>
                <h4 className="more-title">{w.title}</h4>
                <p className="more-desc">{w.desc}</p>
                {w.links.length > 0 && (
                  <div className="more-links">
                    {w.links.map((l) => (
                      <a key={l.label} href={l.href} target={l.target} rel={l.rel} className="project-link">
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
