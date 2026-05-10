import { useState } from 'react'
import { NavLink, Link, Outlet, Navigate, useLocation } from 'react-router-dom'
import * as Icon from '@/icons/index.jsx'
import Avatar from '@/components/Avatar.jsx'
import Button from '@/components/Button.jsx'
import { useAuth } from '@/lib/AuthContext.jsx'

const navItems = [
  { to: '/app/overview', label: 'Overview', icon: <Icon.Chart size={18} /> },
  { to: '/app/calls', label: 'Live calls', icon: <Icon.Eye size={18} /> },
  { to: '/app/models', label: 'Models', icon: <Icon.Bolt size={18} /> },
  { to: '/app/optimize', label: 'Optimize', icon: <Icon.Sparkle size={18} /> },
  { to: '/app/team', label: 'Team', icon: <Icon.Cards size={18} /> },
  { to: '/app/profile', label: 'Profile', icon: <Icon.Settings size={18} /> },
]

export default function AppShell() {
  const { booted, isAuthenticated, profile, logout, refreshCalls } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { pathname } = useLocation()

  if (!booted) {
    return (
      <div className="min-h-screen grid place-items-center bg-paper">
        <div className="text-center">
          <div className="grid place-items-center w-12 h-12 bg-ink text-accent rounded-sm mx-auto animate-pulse">
            <Icon.Lens size={22} />
          </div>
          <div className="mt-4 text-xs font-mono uppercase tracking-widest text-soft">
            Loading TokenLens…
          </div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!profile) return <Navigate to="/login" replace />

  // Page title from route
  const current = navItems.find((n) => pathname.startsWith(n.to))
  const title = current?.label || 'Dashboard'

  return (
    <div className="min-h-screen flex bg-paper animate-page-in">
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-ink/60 lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 w-64 h-screen bg-ink text-paper flex flex-col sidebar-mobile ${
          sidebarOpen ? 'open' : ''
        } lg:translate-x-0`}
      >
        <div className="flex items-center gap-2.5 p-5 border-b border-white/10">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid place-items-center w-8 h-8 bg-accent text-ink rounded-sm">
              <Icon.Lens size={18} />
            </span>
            <span className="font-display text-lg font-semibold">TokenLens</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden ml-auto"
            aria-label="Close menu"
          >
            <Icon.X size={20} />
          </button>
        </div>

        <div className="p-5 border-b border-white/10">
          <div className="text-[10px] font-mono uppercase tracking-widest text-whisper">
            Workspace
          </div>
          <div className="text-sm font-semibold mt-1 truncate">{profile.company}</div>
          <div className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest bg-accent text-ink px-2 py-0.5 rounded-sm">
            {profile.plan} plan
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto scroll-thin">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors ${
                  isActive
                    ? 'bg-accent text-ink font-semibold'
                    : 'text-paper/70 hover:bg-white/5'
                }`
              }
            >
              <span className="flex-shrink-0">{n.icon}</span>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-3 p-2">
            <Avatar seed={profile.avatarSeed} name={profile.name} size={36} />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{profile.name}</div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-whisper truncate">
                {profile.email}
              </div>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full mt-2 flex items-center gap-2 px-3 py-2 text-sm text-paper/70 hover:bg-white/5 rounded-sm transition-colors"
          >
            <Icon.Logout size={16} /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 bg-paper/90 backdrop-blur-md border-b border-rule">
          <div className="px-6 lg:px-8 py-4 flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2"
              aria-label="Open menu"
            >
              <Icon.Menu size={22} />
            </button>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-widest text-soft truncate">
                {profile.company}
              </div>
              <div className="font-display text-xl font-semibold capitalize truncate">{title}</div>
            </div>
            <div className="hidden md:flex items-center gap-2 text-xs font-mono text-soft uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 live-dot" />
              Streaming live
            </div>
            <Button variant="ghost" size="sm" onClick={refreshCalls}>
              <Icon.Refresh size={14} /> Refresh
            </Button>
          </div>
        </header>

        <div className="p-6 lg:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
