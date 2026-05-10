import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Button from '@/components/Button.jsx'
import Input from '@/components/Input.jsx'
import Stamp from '@/components/Stamp.jsx'
import * as Icon from '@/icons/index.jsx'
import { useAuth } from '@/lib/AuthContext.jsx'
import { passwordStrength } from '@/lib/auth.js'

export default function Auth({ mode }) {
  const isSignup = mode === 'signup'
  const navigate = useNavigate()
  const { isAuthenticated, signup, login } = useAuth()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    company: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [globalErr, setGlobalErr] = useState('')

  // Already signed in? Bounce to app.
  useEffect(() => {
    if (isAuthenticated) navigate('/app/overview', { replace: true })
  }, [isAuthenticated, navigate])

  const update = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
    setGlobalErr('')
  }

  const validate = () => {
    const er = {}
    if (isSignup && !form.name.trim()) er.name = 'Required'
    if (!form.email) er.email = 'Required'
    else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(form.email))
      er.email = 'Enter a valid email'
    if (!form.password) er.password = 'Required'
    else if (form.password.length < 8) er.password = 'At least 8 characters'
    else if (isSignup && (!/[a-zA-Z]/.test(form.password) || !/[0-9]/.test(form.password)))
      er.password = 'Mix letters and numbers'
    if (isSignup && form.password !== form.confirm) er.confirm = 'Passwords do not match'
    if (isSignup && !form.company.trim()) er.company = 'Required'
    return er
  }

  const submit = async (e) => {
    e.preventDefault()
    setGlobalErr('')
    const er = validate()
    if (Object.keys(er).length) {
      setErrors(er)
      return
    }
    setLoading(true)

    try {
      if (isSignup) {
        await signup({
          name: form.name,
          email: form.email,
          password: form.password,
          company: form.company,
        })
      } else {
        await login({ email: form.email, password: form.password })
      }
      navigate('/app/overview')
    } catch (err) {
      setGlobalErr(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const strength = isSignup ? passwordStrength(form.password) : null

  return (
    <main className="min-h-[calc(100vh-100px)] grid grid-cols-1 lg:grid-cols-2 animate-page-in">
      <div className="flex items-center p-6 lg:p-12">
        <div className="w-full max-w-md mx-auto">
          <div className="text-xs font-mono uppercase tracking-widest text-soft mb-4">
            ⏤ {isSignup ? 'Open an account' : 'Returning subscriber'}
          </div>
          <h1 className="font-display text-5xl font-light leading-tight tracking-tighter mb-2">
            {isSignup ? 'Start your edition.' : 'Welcome back.'}
          </h1>
          <p className="text-sm text-soft mb-8">
            {isSignup
              ? 'Free forever up to $500 spend tracked. No card needed.'
              : 'Sign in to your TokenLens workspace.'}
          </p>

          {globalErr && (
            <div className="mb-5 border border-accent bg-accent/10 p-3 text-sm text-accent-deep font-medium">
              ▲ {globalErr}
            </div>
          )}

          <form onSubmit={submit} className="space-y-5">
            {isSignup && (
              <Input
                label="Full name"
                placeholder="Aisha Patel"
                value={form.name}
                onChange={update('name')}
                error={errors.name}
                autoComplete="name"
              />
            )}
            <Input
              label="Work email"
              type="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={update('email')}
              error={errors.email}
              autoComplete="email"
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={update('password')}
              error={errors.password}
              icon={<Icon.Lock size={16} />}
              autoComplete={isSignup ? 'new-password' : 'current-password'}
            />

            {isSignup && form.password && (
              <PasswordStrength score={strength.score} label={strength.label} />
            )}

            {isSignup && (
              <>
                <Input
                  label="Confirm password"
                  type="password"
                  placeholder="••••••••"
                  value={form.confirm}
                  onChange={update('confirm')}
                  error={errors.confirm}
                  icon={<Icon.Lock size={16} />}
                  autoComplete="new-password"
                />
                <Input
                  label="Company / workspace"
                  placeholder="Acme AI"
                  value={form.company}
                  onChange={update('company')}
                  error={errors.company}
                  icon={<Icon.Globe size={16} />}
                />
              </>
            )}

            <Button variant="primary" size="lg" disabled={loading} className="w-full">
              {loading ? 'Working…' : isSignup ? 'Create account' : 'Sign in'}{' '}
              <Icon.Arrow size={18} />
            </Button>
          </form>

          <div className="mt-6 text-sm text-soft">
            {isSignup ? (
              <>
                Already have an account?{' '}
                <Link to="/login" className="uline text-ink font-medium">
                  Sign in
                </Link>
              </>
            ) : (
              <>
                No account yet?{' '}
                <Link to="/signup" className="uline text-ink font-medium">
                  Start free
                </Link>
              </>
            )}
          </div>

          <div className="mt-8 text-[10px] font-mono uppercase tracking-widest text-soft flex items-center gap-2">
            <Icon.Lock size={12} /> Stored locally with hashed passwords. SOC 2 in production.
          </div>
        </div>
      </div>

      <div
        className="hidden lg:flex dark-section relative overflow-hidden items-center p-12"
        style={{
          background:
            'linear-gradient(135deg, #0a0a0a 0%, #1a1626 100%), radial-gradient(circle at 30% 20%, rgba(255,91,31,0.25), transparent 60%)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 30% 20%, rgba(255,91,31,0.25), transparent 60%), radial-gradient(circle at 80% 80%, rgba(45,74,50,0.25), transparent 60%)',
          }}
        />
        <div className="relative z-10 max-w-md">
          <Stamp>Vol. II</Stamp>
          <h2 className="mt-6 font-display text-7xl font-light leading-[0.92] tracking-tighter">
            One bill.
            <br />
            Two providers.
            <br />
            Zero <em className="italic font-semibold grad-accent">surprises.</em>
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-4 max-w-sm">
            {[
              ['$3,847', 'avg saved/mo'],
              ['2 min', 'to first metric'],
              ['8 models', 'tracked'],
              ['12,408', 'teams shipping'],
            ].map(([v, l]) => (
              <div key={l} className="border-t border-white/20 pt-3">
                <div className="font-display text-3xl font-semibold">{v}</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-whisper mt-1">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

function PasswordStrength({ score, label }) {
  const colors = [
    'bg-accent-deep',
    'bg-accent',
    'bg-gold',
    'bg-moss',
    'bg-moss',
    'bg-moss',
  ]
  return (
    <div>
      <div className="flex gap-1 mb-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 transition-colors ${
              i < score ? colors[score] : 'bg-vellum'
            }`}
          />
        ))}
      </div>
      <div className="text-[10px] font-mono uppercase tracking-widest text-soft">
        Password strength: <span className="text-ink">{label}</span>
      </div>
    </div>
  )
}
