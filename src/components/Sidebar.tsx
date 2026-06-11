import { useNavigate, useParams } from 'react-router-dom'
import { QUESTIONS } from '../data/questions'

export default function Sidebar() {
  const navigate = useNavigate()
  const { slug } = useParams()
  const groups: Record<string, typeof QUESTIONS> = {}
  QUESTIONS.forEach(q => { if (!groups[q.topic]) groups[q.topic] = []; groups[q.topic].push(q) })

  const diffColor: Record<string, string> = { easy: 'var(--green)', medium: 'var(--amber)', hard: 'var(--red)' }
  const diffBg: Record<string, string> = { easy: 'var(--green-dim)', medium: 'var(--amber-dim)', hard: 'var(--red-dim)' }

  return (
    <aside style={{
      gridArea: 'side', background: 'var(--s1)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', position: 'sticky', top: 56,
      height: 'calc(100vh - 56px)', overflowY: 'auto',
    }}>
      {Object.entries(groups).map(([topic, qs]) => (
        <div key={topic} style={{ padding: '1rem 0.75rem 0' }}>
          <div style={{
            fontSize: '0.6rem', fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase',
            color: 'var(--dim)', padding: '0 0.5rem 0.5rem',
          }}>{topic}</div>
          {qs.map((q) => {
            const active = q.slug === slug
            return (
              <div key={q.id} onClick={() => navigate(`/learn/${q.slug}`)} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 10px', borderRadius: 6, cursor: 'pointer',
                border: `1px solid ${active ? 'var(--border2)' : 'transparent'}`,
                background: active ? 'var(--s3)' : 'none',
                marginBottom: 2, transition: 'all .15s',
              }}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'var(--s2)' }}
                onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'none' }}
              >
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.6rem', color: active ? 'var(--accent)' : 'var(--dim)', width: 20, flexShrink: 0 }}>{q.id}</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 500, color: active ? 'var(--text)' : 'var(--muted)', flex: 1, lineHeight: 1.35 }}>{q.title}</span>
                <span style={{
                  fontSize: '0.55rem', fontWeight: 700, padding: '2px 7px', borderRadius: 4,
                  textTransform: 'uppercase', letterSpacing: '.05em', whiteSpace: 'nowrap',
                  background: diffBg[q.difficulty], color: diffColor[q.difficulty],
                }}>{q.difficulty}</span>
              </div>
            )
          })}
        </div>
      ))}

      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', display: 'flex', gap: 6, padding: '.75rem' }}>
        {[['5', 'Questions'], ['3×', 'Approaches'], ['2', 'Topics']].map(([n, l]) => (
          <div key={l} style={{ flex: 1, background: 'var(--s2)', borderRadius: 6, padding: '8px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '1rem', fontWeight: 700, color: 'var(--accent)' }}>{n}</div>
            <div style={{ fontSize: '0.6rem', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '.08em', marginTop: 1 }}>{l}</div>
          </div>
        ))}
      </div>
    </aside>
  )
}
