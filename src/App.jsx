import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/lib/AuthContext.jsx'

import Masthead from '@/components/Masthead.jsx'
import Footer from '@/components/Footer.jsx'
import AppShell from '@/components/AppShell.jsx'

// Marketing pages
import Home from '@/pages/Home.jsx'
import Product from '@/pages/Product.jsx'
import Pricing from '@/pages/Pricing.jsx'
import Docs from '@/pages/Docs.jsx'
import About from '@/pages/About.jsx'
import Auth from '@/pages/Auth.jsx'

// App pages
import Overview from '@/pages/app/Overview.jsx'
import Calls from '@/pages/app/Calls.jsx'
import Models from '@/pages/app/Models.jsx'
import Optimize from '@/pages/app/Optimize.jsx'
import Team from '@/pages/app/Team.jsx'
import Profile from '@/pages/app/Profile.jsx'

function NotFound() {
  return (
    <main className="min-h-[80vh] grid place-items-center animate-page-in">
      <div className="text-center">
        <div className="font-display text-9xl font-semibold">404</div>
        <div className="text-sm font-mono uppercase tracking-widest text-soft mt-2">
          Page not found in this edition
        </div>
        <a href="/">
          <button className="mt-6 btn-primary px-6 py-3 text-base font-medium inline-flex items-center gap-2">
            Back to front page →
          </button>
        </a>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <div className="grain min-h-screen flex flex-col">
        <Masthead />

        <div className="flex-1">
          <Routes>
            {/* Marketing */}
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/about" element={<About />} />

            {/* Auth */}
            <Route path="/login" element={<Auth mode="login" />} />
            <Route path="/signup" element={<Auth mode="signup" />} />

            {/* App (protected, nested) */}
            <Route path="/app" element={<AppShell />}>
              <Route index element={<Navigate to="/app/overview" replace />} />
              <Route path="overview" element={<Overview />} />
              <Route path="calls" element={<Calls />} />
              <Route path="models" element={<Models />} />
              <Route path="optimize" element={<Optimize />} />
              <Route path="team" element={<Team />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </AuthProvider>
  )
}
