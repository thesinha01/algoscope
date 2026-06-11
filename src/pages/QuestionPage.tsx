import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { QUESTIONS } from '../data/questions'
import ApproachPanel from '../components/ApproachPanel'
import Sidebar from '../components/Sidebar'
import type { Approach } from '../types'

const dotColor: Record<string, string> = { 'dot-brute': 'var(--red)', 'dot-better': 'var(--amber)', 'dot-optimal': 'var(--green)' }

export default function QuestionPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const q = QUESTIONS.find(q => q.slug === slug)
  const [tab, setTab] = useState(0)
  const [vizActive, setVizActive] = useState(false)

  useEffect(() => { setTab(0); setVizActive(false) }, [slug])

  if (!q) {
    return (
      <div style={{ gridArea: 'main', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem', color: 'var(--muted)' }}>
        <div style={{ fontSize: '2rem' }}>🔍</div>
        <div style={{ fontSize: '.9rem' }}>Question not found</div>
        <button onClick={() => navigate('/learn')} style={{ fontFamily: 'var(--sans)', fontSize: '.8rem', padding: '8px 16px', borderRadius: 6, border: '1.5px solid var(--border)', background: 'var(--s2)', color: 'var(--text)', cursor: 'pointer' }}>← Back to Learn</button>
      </div>
    )
  }

  const diffColor: Record<string, string> = { easy: 'var(--green)', medium: 'var(--amber)', hard: 'var(--red)' }
  const diffBg: Record<string, string> = { easy: 'var(--green-dim)', medium: 'var(--amber-dim)', hard: 'var(--red-dim)' }

  return (
    <>
      <Sidebar />
      <div style={{ gridArea: 'main', display: 'flex', flexDirection: 'row', minHeight: 0, gap: 0 }}>
        
        {/* Left Panel: Description (hidden when vizActive) */}
        {!vizActive && (
          <div style={{ flex: '0 0 42%', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            {/* Header */}
            <div style={{ padding: '1.5rem 1.75rem 1.25rem', background: 'var(--s1)', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '.6rem' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '.6rem', color: 'var(--dim)' }}>Q{q.id}</span>
                <span style={{ fontSize: '.55rem', fontWeight: 700, padding: '2px 7px', borderRadius: 4, textTransform: 'uppercase', letterSpacing: '.05em', background: diffBg[q.difficulty], color: diffColor[q.difficulty] }}>{q.difficulty}</span>
                <span style={{ fontSize: '.55rem', fontWeight: 700, padding: '2px 7px', borderRadius: 4, textTransform: 'uppercase', letterSpacing: '.05em', background: 'var(--s3)', color: 'var(--muted)' }}>{q.topic}</span>
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.2, marginBottom: '.4rem' }}>{q.title}</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {q.tags.map(t => (
                  <span key={t} style={{ fontFamily: 'var(--mono)', fontSize: '.6rem', padding: '3px 8px', borderRadius: 4, background: 'var(--s2)', color: 'var(--muted)', border: '1px solid var(--border)' }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Description Content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 1.75rem' }}>
              <div style={{ fontSize: '.85rem', color: 'var(--muted)', lineHeight: 1.75, marginBottom: '1.5rem', whiteSpace: 'pre-wrap' }}>{q.desc}</div>
            </div>
          </div>
        )}

        {/* Right Panel: Approaches (expands to full width when vizActive) */}
        <div style={{ flex: vizActive ? '1' : '0 0 58%', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {/* Approach tabs */}
          <div style={{ display: 'flex', background: 'var(--s1)', borderBottom: '1px solid var(--border)', padding: '0 1.75rem', gap: 2, flexShrink: 0 }}>
            {q.approaches.map((a: Approach, i: number) => (
              <button key={i} onClick={() => { setTab(i); setVizActive(false) }} style={{
                fontFamily: 'var(--sans)', fontSize: '.78rem', fontWeight: 600, padding: '12px 18px',
                background: 'none', border: 'none', borderBottom: `2px solid ${tab === i ? 'var(--accent)' : 'transparent'}`,
                color: tab === i ? 'var(--text)' : 'var(--muted)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 7, transition: 'all .15s', whiteSpace: 'nowrap',
              }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: dotColor[a.dot], flexShrink: 0 }} />
                {a.name}
                <span style={{ fontFamily: 'var(--mono)', fontSize: '.58rem', padding: '2px 5px', borderRadius: 3, background: tab === i ? 'var(--s3)' : 'var(--s2)', color: 'var(--muted)' }}>{a.tc}</span>
              </button>
            ))}
          </div>

          {/* Approach Content */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {q.approaches.map((a: Approach, i: number) => (
              <div key={i} style={{ display: tab === i ? 'block' : 'none', height: '100%' }}>
                <ApproachPanel approach={a} idx={i} vizActive={vizActive} setVizActive={setVizActive} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
