import { ImageResponse } from 'next/og'

export const alt = 'Syed Rauhan Ali — Senior AI Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const projects = [
  { name: 'NEXUS RAG', color: '#34d399' },
  { name: 'QLU AI', color: '#ff8a3d' },
  { name: 'PRScout', color: '#5ab8ff' },
  { name: 'Noah AI', color: '#f0715f' },
  { name: 'DeployMind', color: '#6b9eff' },
]

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(160deg, #06101a 0%, #020408 60%)',
          color: '#e8f4ff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 6, color: '#63c5ff' }}>
          MERAUHAN.VERCEL.APP
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05 }}>Syed Rauhan Ali</div>
          <div style={{ fontSize: 44, color: '#63c5ff', marginTop: 12 }}>Senior AI Engineer</div>
          <div style={{ fontSize: 28, color: 'rgba(232,244,255,0.6)', marginTop: 28, maxWidth: 900, lineHeight: 1.4 }}>
            Production AI platforms, retrieval systems and agentic workflows, shipped and operated.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {projects.map((p) => (
            <div
              key={p.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 20px',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: 8,
                fontSize: 24,
                color: 'rgba(232,244,255,0.85)',
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: 5, background: p.color }} />
              {p.name}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
