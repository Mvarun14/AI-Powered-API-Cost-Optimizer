import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import * as Icon from '@/icons/index.jsx'
import Button from '@/components/Button.jsx'
import { useAuth } from '@/lib/AuthContext.jsx'

export default function Masthead() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated } = useAuth()
  const { pathname } = useLocation()

  // App routes have their own chrome
  if (pathname.startsWith('/app')) return null

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/product', label: 'Product' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/docs', label: 'Docs' },
    { to: '/about', label: 'About' },
  ]

  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-rule">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between py-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="grid place-items-center w-8 h-8 bg-ink text-accent rounded-sm group-hover:rotate-6 transition-transform">
              <Icon.Lens size={18} />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">TokenLens</span>
            <span className="hidden lg:inline-block ml-2 text-[10px] font-mono text-soft uppercase tracking-widest">
              Vol.II — Issue 03
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `uline text-sm font-medium ${isActive ? 'text-accent-deep' : 'text-ink'}`
                }
                end={l.to === '/'}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* CTAs */}
          <div className="flex items-center gap-3">
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="hidden sm:inline-block uline text-sm font-medium">
                  Sign in
                </Link>
                <Link to="/signup">
                  <Button variant="primary" size="sm">
                    Start free <Icon.Arrow size={14} />
                  </Button>
                </Link>
              </>
            ) : (
              <Link to="/app/overview">
                <Button variant="primary" size="sm">
                  Open app <Icon.Arrow size={14} />
                </Button>
              </Link>
            )}
            <button
              className="lg:hidden p-2"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <Icon.X size={22} /> : <Icon.Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="lg:hidden pb-4 flex flex-col gap-4 border-t border-rule pt-4">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `uline text-sm font-medium ${isActive ? 'text-accent-deep' : 'text-ink'}`
                }
                end={l.to === '/'}
              >
                {l.label}
              </NavLink>
            ))}
            {!isAuthenticated && (
              <Link to="/login" onClick={() => setOpen(false)} className="uline text-sm font-medium">
                Sign in
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Dateline strip */}
      <div className="border-t border-rule bg-vellum">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-1.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-soft">
          <span>The TokenLens Daily · Friday, May 8, 2026</span>
          <span className="hidden sm:flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent live-dot" />
            Live · Tracking 1,247,832 tokens · Saving $4,892 today
          </span>
        </div>
      </div>
    </header>
  )
}
