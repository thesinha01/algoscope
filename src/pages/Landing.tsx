import { useNavigate } from 'react-router-dom'
import { QUESTIONS } from '../data/questions'

const features = [
  { icon: '🎯', title: 'Three-approach system', desc: 'Every question walks from naive O(n³) brute force through intermediate improvements to the optimal solution — explaining exactly why each step is better.' },
  { icon: '▶', title: 'Step-by-step visualizer', desc: 'Click Next Step to execute one iteration at a time. Watch every pointer move, HashMap insert, and window shift happen live in front of you.' },
  { icon: '✏️', title: 'Editable inputs', desc: 'Change the array and target k on any visualizer. Hit Apply and re-run immediately. Build real intuition by testing edge cases yourself.' },
  { icon: '📊', title: 'Complexity analysis', desc: 'Time and space complexity shown for every approach with clear colour-coding. See exactly what you gain moving from brute to optimal.' },
  { icon: '🗺', title: 'HashMap live view', desc: 'For prefix-sum approaches, the HashMap panel updates in real time — new entries glow blue, matched rem keys glow amber.' },
  { icon: '⚡', title: 'No account needed', desc: 'Open it and go. No login, no paywall. Every question, visualizer, and code block is immediately accessible.' },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 56px)', overflowY: 'auto' }}>
      {/* Hero */}
      <section style={{ padding: '5rem 3rem', maxWidth: 900, margin: '0 auto', width: '100%' }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 1, background: 'var(--accent)' }} />
          Visual DSA Learning
        </div>
        <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', fontWeight: 800, letterSpacing: '-.04em', lineHeight: 1.08, color: 'var(--text)', marginBottom: '1.25rem' }}>
          Algorithms you can<br /><span style={{ color: 'var(--accent)' }}>see move.</span>
        </h1>
        <p style={{ fontSize: '1rem', color: 'var(--muted)', lineHeight: 1.7, maxWidth: 560, marginBottom: '2rem' }}>
          AlgoScope turns static code into live, step-by-step traces. Every question ships with three approaches — Brute Force, Better, and Optimal — so you understand not just the answer, but the reasoning behind it.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/signup')} style={{ fontFamily: 'var(--sans)', fontSize: '.9rem', fontWeight: 700, padding: '12px 28px', borderRadius: 6, border: 'none', background: 'var(--accent)', color: '#000', cursor: 'pointer', transition: 'all .18s' }}>
            Start Learning →
          </button>
          <button onClick={() => navigate('/signin')} style={{ fontFamily: 'var(--sans)', fontSize: '.9rem', fontWeight: 600, padding: '12px 28px', borderRadius: 6, border: '1.5px solid var(--border2)', background: 'none', color: 'var(--text)', cursor: 'pointer' }}>
            View Questions
          </button>
        </div>
      </section>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'var(--border)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        {[['5', 'Questions (v1)'], ['3×', 'Approaches each'], ['O(1)', 'Best space goal'], ['∞', 'Custom inputs']].map(([n, l]) => (
          <div key={l} style={{ background: 'var(--s1)', padding: '1.5rem 2rem', textAlign: 'center' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent)', display: 'block' }}>{n}</span>
            <span style={{ fontSize: '.75rem', color: 'var(--muted)', marginTop: '.2rem', display: 'block' }}>{l}</span>
          </div>
        ))}
      </div>

      {/* Features */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 1, background: 'var(--border)' }}>
        {features.map(f => (
          <div key={f.title} style={{ background: 'var(--s1)', padding: '2rem', transition: 'background .18s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--s2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--s1)')}>
            <div style={{ fontSize: '1.5rem', marginBottom: '.75rem' }}>{f.icon}</div>
            <div style={{ fontSize: '.95rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.4rem' }}>{f.title}</div>
            <div style={{ fontSize: '.82rem', color: 'var(--muted)', lineHeight: 1.65 }}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Question list */}
      <div style={{ padding: '3rem', maxWidth: 900, margin: '0 auto', width: '100%' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '-.025em', marginBottom: '1.25rem', color: 'var(--text)' }}>Questions in v1</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
          {QUESTIONS.map((q, i) => {
            const diffColor: Record<string, string> = { easy: 'var(--green)', medium: 'var(--amber)', hard: 'var(--red)' }
            const diffBg: Record<string, string> = { easy: 'var(--green-dim)', medium: 'var(--amber-dim)', hard: 'var(--red-dim)' }
            return (
              <div key={q.id} onClick={() => navigate(`/signin`)}
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', background: 'var(--s1)', borderBottom: i < QUESTIONS.length - 1 ? '1px solid var(--border)' : 'none', cursor: 'pointer', transition: 'background .15s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--s2)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'var(--s1)')}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '.65rem', color: 'var(--dim)', width: 24, flexShrink: 0 }}>{q.id}</span>
                <span style={{ fontSize: '.88rem', fontWeight: 600, color: 'var(--text)', flex: 1 }}>{q.title}</span>
                <span style={{ fontSize: '.7rem', color: 'var(--muted)' }}>{q.topic}</span>
                <span style={{ fontSize: '.55rem', fontWeight: 700, padding: '2px 7px', borderRadius: 4, textTransform: 'uppercase', letterSpacing: '.05em', background: diffBg[q.difficulty], color: diffColor[q.difficulty] }}>{q.difficulty}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
