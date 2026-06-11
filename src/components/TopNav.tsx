import { useNavigate, useLocation } from 'react-router-dom'

export default function TopNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isLearn = pathname !== '/'

  return (
    <nav style={{
      gridArea: 'nav', background: 'var(--s1)', borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 1.5rem', position: 'sticky', top: 0, zIndex: 100, height: 56,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => navigate('/')}>
        <div style={{
          width: 28, height: 28, borderRadius: 7,
          background: 'linear-gradient(135deg, var(--accent), #7c3aed)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
          </svg>
        </div>
        <span style={{ fontSize: '1.05rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
          Algo<span style={{ color: 'var(--accent)' }}>Scope</span>
        </span>
      </div>

      <div style={{ display: 'flex', gap: 4 }}>
        {[{ label: 'About', path: '/' }, { label: 'Learn', path: '/learn' }].map(({ label, path }) => (
          <button key={path} onClick={() => navigate(path)} style={{
            fontSize: '0.78rem', fontWeight: 600, padding: '6px 14px', borderRadius: 6,
            border: 'none', background: (isLearn ? path !== '/' : path === '/') ? 'var(--s3)' : 'none',
            color: (isLearn ? path !== '/' : path === '/') ? 'var(--text)' : 'var(--muted)',
            cursor: 'pointer', transition: 'all .15s', fontFamily: 'var(--sans)',
          }}>{label}</button>
        ))}
      </div>

      <div style={{
        fontFamily: 'var(--mono)', fontSize: '0.6rem', fontWeight: 600,
        padding: '3px 8px', borderRadius: 20,
        background: 'var(--accent-dim)', color: 'var(--accent)',
        border: '1px solid rgba(0,212,255,.2)',
      }}>v1.0 beta</div>
    </nav>
  )
}
