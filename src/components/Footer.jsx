import { Link, useLocation } from 'react-router-dom'
import * as Icon from '@/icons/index.jsx'

export default function Footer() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/app')) return null

  const cols = [
    { title: 'Product', links: [['Overview', '/product'], ['Pricing', '/pricing'], ['Changelog', '/docs'], ['Status', '/']] },
    { title: 'Docs', links: [['Quickstart', '/docs'], ['SDK', '/docs'], ['API', '/docs'], ['Examples', '/docs']] },
    { title: 'Company', links: [['About', '/about'], ['Contact', '/about'], ['Privacy', '/about'], ['Terms', '/about']] },
  ]

  return (
    <footer className="dark-section mt-20 pt-20 pb-10 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 20%, var(--accent), transparent 50%), radial-gradient(circle at 70% 60%, var(--moss), transparent 50%)',
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative">
        <div className="mb-16">
          <div className="font-display text-[14vw] leading-[0.85] font-light tracking-tighter">
            Stop <em className="grad-accent not-italic font-semibold">overpaying</em>
            <br />
            for AI.
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="grid place-items-center w-8 h-8 bg-accent text-ink rounded-sm">
                <Icon.Lens size={18} />
              </span>
              <span className="font-display text-xl font-semibold">TokenLens</span>
            </div>
            <p className="text-whisper text-sm max-w-xs leading-relaxed">
              The team observability platform for AI/LLM costs. See every token. Save every dollar.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-whisper">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> All systems operational
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <div className="text-xs font-mono uppercase tracking-widest text-whisper mb-4">
                {col.title}
              </div>
              <ul className="space-y-2.5">
                {col.links.map(([l, u]) => (
                  <li key={l}>
                    <Link to={u} className="uline text-sm">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono text-whisper">
          <div>© MMXXVI TokenLens, Inc. · All rights reserved · Printed in Bengaluru</div>
          <div className="flex items-center gap-4">
            <span>Edition № 0427</span>
            <span>·</span>
            <span>Pressrun: 12,408</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
