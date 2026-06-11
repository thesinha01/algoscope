import { useState } from 'react'
import type { Approach } from '../types'
import Visualizer from './Visualizer'

interface Props { approach: Approach; idx: number; vizActive: boolean; setVizActive: (active: boolean) => void }

//const tcBg: Record<string, string> = { green: 'var(--green-dim)', amber: 'var(--amber-dim)', red: 'var(--red-dim)' }
const tcColor: Record<string, string> = { green: 'var(--green)', amber: 'var(--amber)', red: 'var(--red)' }

export default function ApproachPanel({ approach, vizActive, setVizActive }: Props) {
  const [copied, setCopied] = useState(false)

  function copy() {
    const tmp = document.createElement('pre')
    tmp.innerHTML = approach.code
    navigator.clipboard.writeText(tmp.innerText)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  const complexityCards = [
    { label: 'Time', val: approach.tc, cls: approach.tcClass },
    { label: 'Space', val: approach.sc, cls: approach.scClass },
    { label: 'Approach', val: approach.name.split(' ')[0], cls: 'neutral' as const },
  ]

  // If visualization is active and approach has viz, show split view
  if (vizActive && approach.viz) {
    return (
      <div style={{ display: 'flex', height: '100%', minHeight: 0 }}>
        {/* Left: Code */}
        <div style={{ flex: '0 0 50%', borderRight: '1px solid var(--border)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '1.25rem 1.5rem', background: 'var(--s1)', borderBottom: '1px solid var(--border)', flexShrink: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '.65rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--dim)' }}>Solution</span>
            <button onClick={() => setVizActive(false)} style={{ fontFamily: 'var(--mono)', fontSize: '.65rem', padding: '4px 12px', borderRadius: 4, border: '1px solid var(--border)', background: 'var(--s2)', color: 'var(--text)', cursor: 'pointer', transition: 'all .15s' }}>← Back</button>
          </div>
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: '#07090f', flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 14px', background: 'var(--s2)', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '.6rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--dim)' }}>Java</span>
                <button onClick={copy} style={{ fontFamily: 'var(--mono)', fontSize: '.65rem', padding: '3px 8px', borderRadius: 4, border: '1px solid var(--border)', background: 'none', color: copied ? 'var(--green)' : 'var(--muted)', cursor: 'pointer' }}>
                  {copied ? '✓ copied' : 'copy'}
                </button>
              </div>
              <pre style={{ padding: '1rem 1.25rem', overflowX: 'auto', flex: 1, fontFamily: 'var(--mono)', fontSize: '.74rem', lineHeight: 1.9, color: 'var(--muted)', margin: 0 }}
                dangerouslySetInnerHTML={{ __html: approach.code }} />
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div style={{ flex: '0 0 50%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '1.25rem 1.5rem', background: 'var(--s1)', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '.65rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--dim)' }}>Interactive Trace</span>
          </div>
          <div style={{ flex: 1, overflow: 'auto', padding: '1.5rem 1.75rem' }}>
            <Visualizer approach={approach} />
          </div>
        </div>
      </div>
    )
  }

  // Default view: Complexity + Code + Visualize button
  return (
    <div style={{ padding: '1.5rem 1.75rem', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      {/* Complexity cards */}
      <div style={{ display: 'flex', gap: 10, marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {complexityCards.map(c => (
          <div key={c.label} style={{ background: 'var(--s2)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 18px', flex: 1, minWidth: 100 }}>
            <div style={{ fontSize: '.6rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 4, fontFamily: 'var(--mono)' }}>{c.label}</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '1rem', fontWeight: 700, color: c.cls === 'neutral' ? 'var(--text)' : tcColor[c.cls] }}>{c.val}</div>
          </div>
        ))}
      </div>

      {/* Idea */}
      <SecLabel>Core Idea</SecLabel>
      <div style={{ background: 'var(--s2)', border: '1px solid var(--border)', borderLeft: '3px solid var(--accent)', borderRadius: 10, padding: '14px 16px', fontSize: '.84rem', lineHeight: 1.72, color: 'var(--muted)', marginBottom: '1.25rem' }}
        dangerouslySetInnerHTML={{ __html: approach.idea }} />

      {/* Code */}
      <SecLabel>Java Implementation</SecLabel>
      <div style={{ background: '#07090f', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 14px', background: 'var(--s2)', borderBottom: '1px solid var(--border)' }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '.6rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--dim)' }}>Java</span>
          <button onClick={copy} style={{ fontFamily: 'var(--mono)', fontSize: '.65rem', padding: '3px 8px', borderRadius: 4, border: '1px solid var(--border)', background: 'none', color: copied ? 'var(--green)' : 'var(--muted)', cursor: 'pointer' }}>
            {copied ? '✓ copied' : 'copy'}
          </button>
        </div>
        <pre style={{ padding: '1rem 1.25rem', overflowX: 'auto', fontFamily: 'var(--mono)', fontSize: '.74rem', lineHeight: 1.9, color: 'var(--muted)', margin: 0 }}
          dangerouslySetInnerHTML={{ __html: approach.code }} />
      </div>

      {/* Visualize button or no-viz message */}
      {approach.viz ? (
        <button 
          onClick={() => setVizActive(true)} 
          style={{
            marginTop: '1.25rem', 
            padding: '12px 16px', 
            borderRadius: 10, 
            border: '1px solid var(--accent)', 
            background: 'rgba(var(--accent-rgb), 0.08)', 
            color: 'var(--accent)', 
            fontFamily: 'var(--sans)', 
            fontSize: '.85rem', 
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all .15s'
          }}
        >
          📊 Visualize Solution
        </button>
      ) : (
        <div style={{ marginTop: '1.25rem', background: 'var(--s2)', border: '1px solid var(--border)', borderRadius: 10, padding: '1rem 1.25rem', color: 'var(--muted)', fontSize: '.82rem', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '1.25rem' }}>💡</span>
          <span>Visualizer available on the <strong style={{ color: 'var(--text)' }}>Optimal</strong> tab for this question.</span>
        </div>
      )}
    </div>
  )
}

function SecLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '.6rem', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: '.6rem' }}>
      {children}
      <div style={{ flex: 1, borderTop: '1px solid var(--border)' }} />
    </div>
  )
}
