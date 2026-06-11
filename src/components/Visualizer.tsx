import { useState, useRef, useEffect } from 'react'
import type { Approach, VizState } from '../types'
import { useViz } from '../hooks/useViz'

interface Props { approach: Approach }

export default function Visualizer({ approach }: Props) {
  const { viz, defaultArr = [1, 2, 3], defaultK = 3 } = approach
  const { state, logs, stepOnce, runAll, reset } = useViz(viz, defaultArr, defaultK)
  const [arrInput, setArrInput] = useState(defaultArr.join(', '))
  const [kInput, setKInput] = useState(String(defaultK))
  const [arrErr, setArrErr] = useState('')
  const [kErr, setKErr] = useState('')
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [logs])

  function apply() {
    let ok = true
    const parts = arrInput.split(',').map(s => s.trim())
    const parsed = parts.map(Number)
    if (!arrInput.trim() || parts.some(p => p === '' || isNaN(Number(p)) || !Number.isInteger(Number(p)))) {
      setArrErr('Integers only'); ok = false
    } else if (parsed.length < 1 || parsed.length > 24) {
      setArrErr('1–24 elements'); ok = false
    } else setArrErr('')
    const pk = Number(kInput)
    if (kInput === '' || isNaN(pk) || !Number.isInteger(pk)) { setKErr('Integer required'); ok = false }
    else setKErr('')
    if (!ok) return
    reset(parsed, pk)
  }

  const answer = state.done
    ? (state.type === 'fixed_slide' ? `maxSum = ${state.fMax}` : state.type === 'hashmap' ? `maxLen = ${state.hmaxLen}` : `maxLen = ${state.maxLen}`)
    : null

  return (
    <div style={{ background: 'var(--s1)', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
      <div style={{ padding: '.75rem 1rem', background: 'var(--s2)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '.65rem', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted)' }}>Step-by-step trace</span>
        <span style={{ fontFamily: 'var(--mono)', fontSize: '.6rem', color: 'var(--dim)' }}>{viz}</span>
      </div>
      <div style={{ padding: '1rem' }}>
        {/* Inputs */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px auto', gap: 8, alignItems: 'end', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <label style={{ fontFamily: 'var(--mono)', fontSize: '.58rem', fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--dim)' }}>Array</label>
            <input value={arrInput} onChange={e => setArrInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && apply()}
              style={{ background: 'var(--s2)', border: `1.5px solid ${arrErr ? 'var(--red)' : 'var(--border)'}`, borderRadius: 6, color: 'var(--text)', fontFamily: 'var(--mono)', fontSize: '.78rem', padding: '8px 10px', outline: 'none', width: '100%' }} />
            {arrErr && <span style={{ fontFamily: 'var(--mono)', fontSize: '.6rem', color: 'var(--red)' }}>{arrErr}</span>}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <label style={{ fontFamily: 'var(--mono)', fontSize: '.58rem', fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--dim)' }}>k</label>
            <input type="number" value={kInput} onChange={e => setKInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && apply()}
              style={{ background: 'var(--s2)', border: `1.5px solid ${kErr ? 'var(--red)' : 'var(--border)'}`, borderRadius: 6, color: 'var(--text)', fontFamily: 'var(--mono)', fontSize: '.78rem', padding: '8px 10px', outline: 'none', width: '100%' }} />
            {kErr && <span style={{ fontFamily: 'var(--mono)', fontSize: '.6rem', color: 'var(--red)' }}>{kErr}</span>}
          </div>
          <Btn onClick={apply} style={{ background: 'var(--s3)', border: '1.5px solid var(--border2)' }}>Apply ↺</Btn>
        </div>

        {/* Array display */}
        <ArrayDisplay state={state} />

        {/* Stats */}
        <StatsDisplay state={state} />

        {/* HashMap */}
        {viz === 'hashmap' && (
          <>
            <SectionLabel>HashMap</SectionLabel>
            <HashMapDisplay state={state} />
          </>
        )}

        {/* Log */}
        <SectionLabel>Log</SectionLabel>
        <div ref={logRef} style={{ border: '1px solid var(--border)', borderRadius: 6, overflowY: 'auto', maxHeight: 140, background: '#07090f', marginBottom: '.75rem' }}>
          {logs.length === 0
            ? <div style={{ padding: 10, textAlign: 'center', color: 'var(--dim)', fontFamily: 'var(--mono)', fontSize: '.68rem' }}>click Next Step to begin</div>
            : logs.map(l => <div key={l.id} className="animate-fade-in" style={{ padding: '5px 10px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--mono)', fontSize: '.68rem', lineHeight: 1.55, color: 'var(--muted)' }} dangerouslySetInnerHTML={{ __html: l.html }} />)
          }
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
          <Btn onClick={stepOnce} disabled={state.done} primary>Next Step →</Btn>
          <Btn onClick={runAll} disabled={state.done}>Run All</Btn>
          <Btn onClick={() => { reset(); setArrInput(defaultArr.join(', ')); setKInput(String(defaultK)) }}>↺ Reset</Btn>
        </div>

        {answer && (
          <div className="animate-fade-in" style={{ marginTop: '.75rem', padding: '10px 14px', background: 'var(--green-dim)', border: '1px solid rgba(34,212,122,.3)', borderRadius: 6, color: 'var(--green)', fontFamily: 'var(--mono)', fontSize: '.78rem', fontWeight: 700 }}>
            ✓ Done — Answer: {answer}
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Sub-components ── */
function ArrayDisplay({ state }: { state: VizState }) {
  return (
    <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: '.9rem' }}>
      {state.arr.map((v, i) => {
        const boxStyle = getBoxStyle(state, i)
        const ptr = getPtrLabel(state, i)
        return (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <div style={{ width: 44, height: 44, border: `1.5px solid ${boxStyle.border}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontSize: '.85rem', fontWeight: 700, background: boxStyle.bg, color: boxStyle.color, transition: 'all .22s cubic-bezier(.34,1.56,.64,1)', transform: boxStyle.lift ? 'translateY(-4px)' : 'none' }}>{v}</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '.58rem', color: 'var(--dim)' }}>[{i}]</div>
            {ptr && <div style={{ fontFamily: 'var(--mono)', fontSize: '.58rem', fontWeight: 700, color: ptr.color }}>{ptr.label}</div>}
          </div>
        )
      })}
    </div>
  )
}

function getBoxStyle(st: VizState, i: number) {
  const base = { bg: 'var(--s2)', border: 'var(--border)', color: 'var(--dim)', lift: false }
  const done = { bg: 'var(--s1)', border: 'var(--border)', color: 'var(--dim)', lift: false }
  if (st.done) return done
  if (st.type === 'sliding') {
    if (i === st.left && i === st.right) return { bg: 'rgba(34,212,122,.12)', border: 'var(--green)', color: 'var(--green)', lift: true }
    if (i === st.left) return { bg: 'rgba(124,58,237,.12)', border: '#7c3aed', color: '#7c3aed', lift: true }
    if (i === st.right) return { bg: 'rgba(0,212,255,.1)', border: 'var(--accent)', color: 'var(--accent)', lift: true }
    if (i > st.left && i < st.right) return { bg: 'rgba(245,166,35,.08)', border: 'var(--amber)', color: 'var(--amber)', lift: false }
    if (i < st.left) return done
  } else if (st.type === 'hashmap') {
    const cur = st.step - 1
    if (i === cur) return { bg: 'rgba(0,212,255,.12)', border: 'var(--accent)', color: 'var(--accent)', lift: true }
    if (i < cur) return done
  } else if (st.type === 'fixed_slide') {
    const ws = st.fStep - st.fk
    if (i >= ws && i < st.fStep) return { bg: 'rgba(245,166,35,.08)', border: 'var(--amber)', color: 'var(--amber)', lift: false }
    if (i < ws) return done
  }
  return base
}

function getPtrLabel(st: VizState, i: number): { label: string; color: string } | null {
  if (st.done || st.type !== 'sliding') return null
  if (i === st.left && i === st.right) return { label: 'L·R', color: 'var(--green)' }
  if (i === st.left) return { label: 'L', color: '#a78bfa' }
  if (i === st.right) return { label: 'R', color: 'var(--accent)' }
  return null
}

function StatsDisplay({ state }: { state: VizState }) {
  const stats: { label: string; value: string | number; color?: string }[] = []
  if (state.type === 'sliding') {
    stats.push({ label: 'left', value: state.left, color: '#a78bfa' }, { label: 'right', value: state.right < state.arr.length ? state.right : '—', color: 'var(--accent)' }, { label: 'sum', value: state.sum }, { label: 'k', value: state.k }, { label: 'maxLen', value: state.maxLen, color: 'var(--green)' })
  } else if (state.type === 'hashmap') {
    stats.push({ label: 'i', value: state.step > 0 ? state.step - 1 : '—' }, { label: 'sum', value: state.hsum, color: 'var(--accent)' }, { label: 'k', value: state.k }, { label: 'maxLen', value: state.hmaxLen, color: 'var(--green)' })
  } else if (state.type === 'fixed_slide') {
    stats.push({ label: 'win sum', value: state.fWin, color: 'var(--amber)' }, { label: 'k', value: state.fk }, { label: 'maxSum', value: state.fMax, color: 'var(--green)' })
  }
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${stats.length}, 1fr)`, gap: 7, marginBottom: '.9rem' }}>
      {stats.map(s => (
        <div key={s.label} style={{ background: 'var(--s2)', border: '1px solid var(--border)', borderRadius: 6, padding: '9px 10px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '.55rem', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: 3 }}>{s.label}</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '1.2rem', fontWeight: 700, color: s.color || 'var(--text)', lineHeight: 1 }}>{s.value}</div>
        </div>
      ))}
    </div>
  )
}

function HashMapDisplay({ state }: { state: VizState }) {
  const entries = Object.entries(state.hmap)
  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden', background: 'var(--s2)', marginBottom: '.75rem' }}>
      {entries.length === 0
        ? <div style={{ padding: 12, textAlign: 'center', color: 'var(--dim)', fontFamily: 'var(--mono)', fontSize: '.72rem' }}>{'{ }'}</div>
        : <>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 12px', background: 'var(--s3)', borderBottom: '1px solid var(--border)', fontFamily: 'var(--mono)', fontSize: '.58rem', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--dim)' }}>
            <span>prefix_sum</span><span>index</span>
          </div>
          {entries.map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 12px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--mono)', fontSize: '.72rem', background: Number(k) === state.newEntry ? 'rgba(0,212,255,.06)' : Number(k) === state.remMatch ? 'rgba(245,166,35,.08)' : 'transparent', transition: 'background .18s' }}>
              <span style={{ color: '#c084fc' }}>{k}</span>
              <span style={{ color: '#60a5fa' }}>{v}</span>
            </div>
          ))}
        </>
      }
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '.6rem', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: '.6rem', marginTop: '.25rem' }}>
      {children}
      <div style={{ flex: 1, borderTop: '1px solid var(--border)' }} />
    </div>
  )
}

interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { primary?: boolean }
function Btn({ children, primary, style, ...rest }: BtnProps) {
  return (
    <button {...rest} style={{
      fontFamily: 'var(--sans)', fontSize: '.78rem', fontWeight: 600,
      padding: '8px 16px', borderRadius: 6,
      border: `1.5px solid ${primary ? 'var(--accent)' : 'var(--border)'}`,
      background: primary ? 'var(--accent)' : 'var(--s2)',
      color: primary ? '#000' : 'var(--text)',
      cursor: rest.disabled ? 'not-allowed' : 'pointer',
      opacity: rest.disabled ? 0.35 : 1,
      transition: 'all .15s', whiteSpace: 'nowrap',
      ...style,
    }}>{children}</button>
  )
}
