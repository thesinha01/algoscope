import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function SignUp() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // TODO: Add actual authentication logic
      if (!name || !email || !password || !confirmPassword) {
        setError('Please fill in all fields')
        return
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('Please enter a valid email')
        return
      }
      if (password.length < 8) {
        setError('Password must be at least 8 characters')
        return
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match')
        return
      }

      // Simulate successful signup
      console.log('Sign up:', { name, email, password })
      navigate('/learn')
    } catch (err) {
      setError('Failed to sign up. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'var(--s1)',
      padding: '2rem',
    }}>
      <div style={{
        width: '100%',
        maxWidth: 420,
        background: 'var(--s1)',
        borderRadius: 12,
      }}>
        {/* Header */}
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={{
            fontSize: '1.75rem',
            fontWeight: 800,
            letterSpacing: '-.03em',
            marginBottom: '1.5rem',
            color: 'var(--text)',
            cursor: 'pointer',
          }}>
            Algo<span style={{ color: 'var(--accent)' }}>Scope</span>
          </div>
        </Link>

        <h1 style={{
          fontSize: '1.5rem',
          fontWeight: 700,
          marginBottom: '.5rem',
          color: 'var(--text)',
        }}>
          Get started
        </h1>
        <p style={{
          fontSize: '.95rem',
          color: 'var(--muted)',
          marginBottom: '2rem',
        }}>
          Create an account to begin learning
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Name */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '.8rem',
              fontWeight: 600,
              marginBottom: '.5rem',
              color: 'var(--text)',
            }}>
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              style={{
                width: '100%',
                padding: '10px 14px',
                fontSize: '.95rem',
                border: '1px solid var(--border)',
                borderRadius: 8,
                background: 'var(--s2)',
                color: 'var(--text)',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Email */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '.8rem',
              fontWeight: 600,
              marginBottom: '.5rem',
              color: 'var(--text)',
            }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{
                width: '100%',
                padding: '10px 14px',
                fontSize: '.95rem',
                border: '1px solid var(--border)',
                borderRadius: 8,
                background: 'var(--s2)',
                color: 'var(--text)',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Password */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '.8rem',
              fontWeight: 600,
              marginBottom: '.5rem',
              color: 'var(--text)',
            }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: '100%',
                padding: '10px 14px',
                fontSize: '.95rem',
                border: '1px solid var(--border)',
                borderRadius: 8,
                background: 'var(--s2)',
                color: 'var(--text)',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
              }}
            />
            <p style={{
              fontSize: '.75rem',
              color: 'var(--muted)',
              marginTop: '.4rem',
              margin: '.4rem 0 0 0',
            }}>
              At least 8 characters
            </p>
          </div>

          {/* Confirm Password */}
          <div>
            <label style={{
              display: 'block',
              fontSize: '.8rem',
              fontWeight: 600,
              marginBottom: '.5rem',
              color: 'var(--text)',
            }}>
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: '100%',
                padding: '10px 14px',
                fontSize: '.95rem',
                border: '1px solid var(--border)',
                borderRadius: 8,
                background: 'var(--s2)',
                color: 'var(--text)',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Error message */}
          {error && (
            <div style={{
              fontSize: '.85rem',
              color: 'var(--red)',
              background: 'var(--red-dim)',
              border: '1px solid var(--red)',
              borderRadius: 8,
              padding: '10px 12px',
            }}>
              {error}
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '12px 16px',
              fontSize: '.95rem',
              fontWeight: 600,
              border: 'none',
              borderRadius: 8,
              background: 'var(--accent)',
              color: '#000',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'inherit',
              opacity: loading ? 0.7 : 1,
              transition: 'opacity .2s',
            }}
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        {/* Divider */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '.75rem',
          margin: '1.75rem 0',
        }}>
          <div style={{ flex: 1, borderTop: '1px solid var(--border)' }} />
          <span style={{ fontSize: '.8rem', color: 'var(--muted)' }}>or</span>
          <div style={{ flex: 1, borderTop: '1px solid var(--border)' }} />
        </div>

        {/* Sign in link */}
        <p style={{
          fontSize: '.9rem',
          color: 'var(--muted)',
          textAlign: 'center',
        }}>
          Already have an account?{' '}
          <Link to="/signin" style={{
            color: 'var(--accent)',
            textDecoration: 'none',
            fontWeight: 600,
            cursor: 'pointer',
          }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
