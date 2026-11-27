'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const experienceData = [
  {
    period: 'NOV 2024 — PRESENT',
    role: 'Senior Full Stack AI Engineer',
    company: 'Pixpel.io',
    location: 'Dubai',
    achievements: [
      'Lead development of production AI features and backend services, translating business requirements into technical designs and reliable application systems.',
      'Built Noah AI, a Claude-powered conversational assistant on Node.js and AWS, using function calling and structured outputs for medical appointment interactions and automated workflows.',
      'Designed and integrated LLM-powered services with OpenAI and Claude, using structured outputs and tool calling for application-level automation.',
      'Architected asynchronous backend workflows, background processing, REST APIs and event-driven integrations.',
      'Built an operations dashboard with RBAC, JWT authentication, MFA, audit logging and real-time monitoring.',
      'Own AWS deployments, Docker environments, CI/CD and infrastructure-as-code, and contribute to architecture decisions and technical reviews.',
    ],
  },
  {
    period: 'FEB 2026 — AUG 2026',
    role: 'Senior AI Engineer (Contract)',
    company: 'Reon Energy',
    location: 'Karachi',
    achievements: [
      'Architected and built an enterprise Automation Hub with configurable scheduling, business rules and action execution across enterprise systems.',
      'Improved an AI-driven analytics platform by identifying architectural gaps, optimizing prompts and reasoning workflows, and recommending production-ready engineering practices.',
    ],
  },
  {
    period: 'JAN 2023 — OCT 2024',
    role: 'AI Engineer',
    company: 'Qlu.ai',
    location: 'Silicon Valley-based AI startup, Karachi',
    achievements: [
      'Built the L3 Company Search platform: large-scale crawling, document processing and chunking feeding a hybrid BM25 + dense vector retrieval architecture.',
      'Evaluated retrieval with precision and recall, improving quality from roughly 80% toward 95%+ on sample datasets.',
      'Built a multi-agent Reasoning Search system that finds and validates relevant companies and executives, cutting research time from weeks to minutes.',
      'Built a Market Map Agent that pulls company and executive data from PostgreSQL, Elasticsearch and the web to generate structured market maps.',
      'Built reusable in-house agentic components with custom orchestration, logging and monitoring.',
      'Owned production deployments on GCP and worked on accuracy, latency and operating cost.',
    ],
  },
  {
    period: 'MAR 2022 — DEC 2022',
    role: 'Full Stack AI Engineer',
    company: 'Analog Mutations',
    location: 'United Kingdom',
    achievements: [
      'Architected backend infrastructure and REST APIs for a finance aggregation platform, covering transaction processing, integrations and real-time workflows.',
      'Integrated OpenAI, Claude, Gemini and Llama into application workflows, including generative AI and text-to-speech for multimodal interactions.',
      'Built AI services for Ponder, integrating Llama 3 and Mistral for contextual routing, yield optimization and decision support, plus a RAG chatbot for contextual market insights.',
      'Contributed to distributed AI compute orchestration: task scheduling, validation, distributed execution and result aggregation.',
    ],
  },
  {
    period: 'OCT 2021 — FEB 2022',
    role: 'Full Stack Developer',
    company: 'BrandH2O',
    location: 'Karachi',
    achievements: [
      'Built React and Node.js applications, REST APIs, database integrations, user management and transactional workflows.',
    ],
  },
  {
    period: 'JUL 2021 — SEP 2021',
    role: 'Blockchain Engineer',
    company: 'Visech Technologies',
    location: 'Karachi',
    achievements: [
      'Built an NFT marketplace with minting, listing, resale and on-chain ownership verification, connecting contracts with off-chain application data.',
    ],
  },
]

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  })

  // Dynamic timeline line height driven by scroll
  const scaleY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <>
      <style>{`
        .exp-section { 
          background: #020408; 
          padding: 120px 60px; 
          position: relative; 
          overflow: hidden;
        }

        .exp-container {
          max-width: 1000px;
          margin: 0 auto;
        }

        .exp-timeline { 
          position: relative; 
          padding-left: 60px; 
          margin-top: 64px;
        }

        .timeline-line-bg {
          position: absolute;
          left: 14px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: rgba(255,255,255,0.05);
        }

        .timeline-line-active {
          position: absolute;
          left: -1px;
          top: 0;
          bottom: 0;
          width: 4px;
          background: linear-gradient(180deg, #63c5ff 0%, #00ffa3 100%);
          transform-origin: top;
          box-shadow: 0 0 15px #63c5ff, 0 0 30px #00ffa3;
          border-radius: 4px;
        }

        .timeline-item {
          position: relative;
          margin-bottom: 80px;
        }

        .timeline-dot {
          position: absolute;
          left: -65px;
          top: 8px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #020408;
          border: 2px solid #63c5ff;
          box-shadow: 0 0 10px #63c5ff;
          z-index: 2;
        }

        .exp-period {
          font-family: 'Space Mono', monospace;
          font-size: 0.75rem;
          color: #63c5ff;
          letter-spacing: 2px;
          margin-bottom: 12px;
          display: inline-block;
          background: rgba(99,197,255,0.1);
          padding: 4px 12px;
          border-radius: 20px;
        }

        .exp-role {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.4rem, 2.5vw, 2rem);
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 8px;
        }

        .exp-company {
          font-size: 1rem;
          color: rgba(255,255,255,0.6);
          margin-bottom: 24px;
        }

        .exp-company span {
          color: #00ffa3;
        }

        .achievement-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .achievement-item {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.5);
          line-height: 1.7;
          position: relative;
          padding-left: 20px;
        }

        .achievement-item::before {
          content: '▹';
          position: absolute;
          left: 0;
          top: 0;
          color: #00ffa3;
        }

        @media (max-width: 768px) {
          .exp-section { padding: 80px 24px; }
          .exp-timeline { padding-left: 32px; }
          .timeline-line-bg { left: 4px; }
          .timeline-dot { left: -32.5px; width: 10px; height: 10px; }
          .exp-role { font-size: 1.4rem; }
          .achievement-item { font-size: 0.85rem; }
        }
      `}</style>

      <section id="experience" className="exp-section">
        <div className="exp-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-label">EXPERIENCE</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px', color: '#ffffff' }}>
              5+ Years. Real Production.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '600px', lineHeight: 1.8, fontSize: '1.05rem', marginTop: '24px' }}>
              From full stack web apps to AI platforms: each role added a layer, and every system shipped to real users.
            </p>
          </motion.div>

          <div ref={containerRef} className="exp-timeline">
            {/* Scroll-driven timeline line */}
            <div className="timeline-line-bg">
              <motion.div className="timeline-line-active" style={{ scaleY }} />
            </div>

            {experienceData.map((exp, i) => (
              <motion.div
                key={exp.period}
                className="timeline-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                whileHover={{ x: 10, transition: { duration: 0.3 } }}
              >
                <div className="timeline-dot" />
                <div className="exp-period">{exp.period}</div>
                <div className="exp-role">{exp.role}</div>
                <div className="exp-company">
                  {exp.company} <span>· {exp.location}</span>
                </div>
                
                <ul className="achievement-list">
                  {exp.achievements.map((item, j) => (
                    <motion.li 
                      key={j} 
                      className="achievement-item"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 + (j * 0.1) }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
