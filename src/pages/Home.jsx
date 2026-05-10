import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import Button from '@/components/Button.jsx'
import Stamp from '@/components/Stamp.jsx'
import CodeBlock from '@/components/CodeBlock.jsx'
import * as Icon from '@/icons/index.jsx'
import { useAuth } from '@/lib/AuthContext.jsx'

export default function Home() {
  const { isAuthenticated } = useAuth()
  const target = isAuthenticated ? '/app/overview' : '/signup'

  return (
    <main className="animate-page-in">
      <Hero target={target} isAuthenticated={isAuthenticated} />
      <ProviderMarquee />
      <ProblemSection />
      <PillarsSection />
      <DashboardPreview />
      <HowItWorks />
      <Testimonials />
      <FinalCTA target={target} isAuthenticated={isAuthenticated} />
    </main>
  )
}

/* ============ HERO ============ */
function Hero({ target, isAuthenticated }) {
  return (
    <section className="mesh-bg relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-12 pb-20">
        <div className="rule-thick mb-6 animate-wipe" />
        <div
          className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-soft mb-12 animate-rise"
          style={{ animationDelay: '0.05s' }}
        >
          <span>The TokenLens Daily · Section A</span>
          <span>Edition № 0427</span>
        </div>

        <div className="grid grid-cols-12 gap-6 lg:gap-10">
          <div
            className="col-span-12 lg:col-span-2 flex lg:flex-col items-start gap-3 animate-rise"
            style={{ animationDelay: '0.1s' }}
          >
            <Stamp>Bulletin №01</Stamp>
            <div className="hidden lg:block mt-8 text-[10px] font-mono text-soft uppercase tracking-widest">
              FILED FROM
              <br />
              <span className="text-ink">Bengaluru, IN</span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-10">
            <h1 className="font-display font-light leading-[0.88] tracking-tighter">
              <span
                className="block text-[clamp(48px,9vw,156px)] animate-rise"
                style={{ animationDelay: '0.15s' }}
              >
                See every <em className="font-semibold italic grad-accent">token.</em>
              </span>
              <span
                className="block text-[clamp(48px,9vw,156px)] animate-rise"
                style={{ animationDelay: '0.3s' }}
              >
                Save every <em className="font-semibold italic">dollar.</em>
              </span>
            </h1>

            <div className="mt-8 grid grid-cols-12 gap-6">
              <div
                className="col-span-12 lg:col-span-7 animate-rise"
                style={{ animationDelay: '0.45s' }}
              >
                <p className="text-lg lg:text-xl text-ink leading-relaxed font-medium">
                  The first cost-observability platform built for engineering teams shipping with{' '}
                  <span className="bg-ink text-accent px-1.5">OpenAI</span> and{' '}
                  <span className="bg-ink text-paper px-1.5">Claude</span>. One dashboard, two
                  providers, zero bill shock.
                </p>
              </div>
              <div
                className="col-span-12 lg:col-span-5 lg:border-l lg:border-rule lg:pl-6 animate-rise"
                style={{ animationDelay: '0.6s' }}
              >
                <p className="text-sm text-soft leading-relaxed">
                  <strong className="text-ink">By the editors</strong> — Companies waste an average
                  of <strong className="text-accent-deep">42%</strong> of their LLM budget on the
                  wrong model for the task. We built a tool that tells you which task should run on
                  which model — before the bill arrives.
                </p>
              </div>
            </div>

            <div
              className="mt-10 flex flex-wrap items-center gap-4 animate-rise"
              style={{ animationDelay: '0.75s' }}
            >
              <Link to={target}>
                <Button variant="primary" size="lg">
                  {isAuthenticated ? 'Open dashboard' : 'Start tracking — free'}{' '}
                  <Icon.Arrow size={18} />
                </Button>
              </Link>
              <Link to="/product">
                <Button variant="ghost" size="lg">
                  See the product
                </Button>
              </Link>
              <span className="text-xs font-mono text-soft uppercase tracking-widest">
                No card · Setup in 2 minutes
              </span>
            </div>
          </div>
        </div>

        <div className="rule-thin mt-16 mb-6" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { k: 'Avg. saved p/customer', v: '$3,847', s: 'per month' },
            { k: 'Models tracked', v: '8', s: 'OpenAI · Anthropic' },
            { k: 'Calls observed', v: '2.4B', s: 'and counting' },
            { k: 'Setup time', v: '< 2m', s: 'one line of SDK' },
          ].map((s, i) => (
            <div key={s.k} className="animate-rise" style={{ animationDelay: `${0.9 + i * 0.07}s` }}>
              <div className="text-[10px] font-mono uppercase tracking-widest text-soft">{s.k}</div>
              <div className="font-display text-4xl lg:text-5xl font-semibold mt-1">{s.v}</div>
              <div className="text-xs text-soft mt-1">{s.s}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============ MARQUEE ============ */
function ProviderMarquee() {
  const providers = [
    'OpenAI',
    'Anthropic',
    'Cohere',
    'Mistral',
    'Gemini',
    'Bedrock',
    'Together',
    'Groq',
    'Replicate',
  ]
  return (
    <section className="dark-section py-8 border-y border-white/10 overflow-hidden">
      <div className="marquee-track">
        {[1, 2].map((rep) => (
          <div key={rep} className="flex items-center gap-16 px-8">
            {[...providers, ...providers].map((p, i) => (
              <span
                key={`${rep}-${i}`}
                className="font-display text-3xl lg:text-5xl font-light tracking-tight whitespace-nowrap"
              >
                {p} <span className="text-accent mx-4">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

/* ============ PROBLEM ============ */
function ProblemSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10">
          <div className="col-span-12 lg:col-span-3 lg:sticky lg:top-24 lg:h-fit">
            <div className="text-xs font-mono uppercase tracking-widest text-accent-deep mb-3">
              ⏤ Section B
            </div>
            <h2 className="font-display text-5xl lg:text-6xl font-light leading-[0.95] tracking-tighter">
              The bill arrives. <em className="font-semibold italic">Then panic.</em>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8 lg:col-start-5">
            <p className="font-display text-2xl lg:text-3xl leading-snug font-light lead-cap">
              Monday morning. Inbox. Subject:{' '}
              <em className="not-italic font-semibold">"OpenAI Bill — $47,832.16."</em> Last month
              it was $5,000. You ask the team. Nobody knows which feature did it. Nobody knows
              which engineer's PR caused it. Nobody can say what next month will cost. This is the
              modern AI startup, and it is bleeding money in the dark.
            </p>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                ['No attribution', "You see 'Twilio: $5K'. Not which feature. Not which engineer. Not which user."],
                ['No comparison', 'Should this run on GPT-4 or Claude Sonnet? Nobody knows until the bill comes.'],
                ['No alarm bell', 'A bug runs an infinite loop overnight. You discover it at 9am — $8,000 later.'],
              ].map(([t, d]) => (
                <div key={t} className="border-t border-ink pt-4">
                  <div className="font-display text-2xl font-semibold mb-2">{t}</div>
                  <div className="text-sm text-soft leading-relaxed">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============ PILLARS ============ */
function PillarsSection() {
  const pillars = [
    {
      num: '01',
      title: 'Live attribution',
      lede: 'Every API call tagged with feature, user, environment, and engineer.',
      body: 'Stop asking "where did the money go." Start answering "which features are profitable."',
      accent: 'var(--accent)',
    },
    {
      num: '02',
      title: 'Cross-provider A/B',
      lede: 'Run GPT-4 and Claude Opus 4.7 in parallel. We measure cost, latency, and quality.',
      body: 'When the data agrees, switch with one click. Customers save 40–60% on average.',
      accent: 'var(--moss)',
    },
    {
      num: '03',
      title: 'Team-first dashboards',
      lede: 'Engineers see costs in PRs. Finance gets monthly reports. Founders sleep at night.',
      body: 'Built for engineering teams from day one. Roles, projects, budgets, alerts.',
      accent: 'var(--gold)',
    },
  ]

  return (
    <section className="py-24 lg:py-32 bg-vellum">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="rule-thick mb-6" />
        <div className="flex items-baseline justify-between flex-wrap gap-4 mb-16">
          <h2 className="font-display text-6xl lg:text-7xl font-light tracking-tighter">
            Three pillars.
          </h2>
          <span className="font-mono text-xs uppercase tracking-widest text-soft">
            Section C · The Product
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <article key={p.num} className="bg-paper border border-ink p-8 card-hover relative">
              <div className="flex items-start justify-between mb-6">
                <span
                  className="font-display text-7xl font-semibold leading-none"
                  style={{ color: p.accent }}
                >
                  {p.num}
                </span>
                <span className="tag">Pillar</span>
              </div>
              <h3 className="font-display text-3xl font-semibold mb-3 leading-tight">
                {p.title}
              </h3>
              <p className="text-base text-ink leading-relaxed mb-4 font-medium">{p.lede}</p>
              <p className="text-sm text-soft leading-relaxed">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============ DASHBOARD PREVIEW ============ */
function DashboardPreview() {
  const data = useMemo(() => {
    const d = []
    for (let i = 29; i >= 0; i--) {
      const t = new Date()
      t.setDate(t.getDate() - i)
      d.push({
        d: `${t.getMonth() + 1}/${t.getDate()}`,
        OpenAI: 30 + Math.round(Math.random() * 40 + (29 - i) * 0.8),
        Claude: 12 + Math.round(Math.random() * 30 + (29 - i) * 0.5),
      })
    }
    return d
  }, [])

  const pie = [
    { name: 'GPT-4 Turbo', value: 612, fill: '#0a0a0a' },
    { name: 'Claude Opus 4.7', value: 312, fill: '#ff5b1f' },
    { name: 'Claude Sonnet 4.6', value: 123, fill: '#2d4a32' },
    { name: 'GPT-3.5 Turbo', value: 200, fill: '#c9a961' },
  ]

  return (
    <section className="py-24 lg:py-32 bg-paper relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="rule-thick mb-6" />
        <div className="flex items-baseline justify-between flex-wrap gap-4 mb-10">
          <h2 className="font-display text-6xl lg:text-7xl font-light tracking-tighter">
            Live, on press.
          </h2>
          <span className="font-mono text-xs uppercase tracking-widest text-soft">
            Section C′ · Specimen issue
          </span>
        </div>

        <div className="border border-ink bg-paper overflow-hidden shadow-brutal">
          <div className="flex items-center justify-between px-4 py-3 border-b border-ink bg-vellum">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-accent" />
              <span className="w-3 h-3 rounded-full bg-gold" />
              <span className="w-3 h-3 rounded-full bg-moss" />
            </div>
            <span className="font-mono text-xs text-soft">tokenlens.io/app/overview</span>
            <span className="flex items-center gap-2 text-xs font-mono text-soft">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 live-dot" /> Streaming
            </span>
          </div>

          <div className="grid grid-cols-12 gap-0">
            <aside className="hidden md:flex col-span-2 flex-col border-r border-ink bg-ink text-paper p-4 gap-2">
              <div className="text-[10px] font-mono uppercase tracking-widest text-whisper mb-2">
                Workspace
              </div>
              <div className="text-sm font-semibold mb-4">Acme AI</div>
              {['Overview', 'Calls', 'Models', 'Optimize', 'Team', 'Settings'].map((m, i) => (
                <div
                  key={m}
                  className={`flex items-center gap-2 px-3 py-2 text-sm ${
                    i === 0
                      ? 'bg-accent text-ink font-semibold'
                      : 'text-paper/70'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {m}
                </div>
              ))}
            </aside>

            <div className="col-span-12 md:col-span-10 p-6 lg:p-8 space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  ['Today', '$47.32', '+12% vs avg'],
                  ['This month', '$1,247.32', '60% of budget'],
                  ['Projected', '$2,058', '29% over'],
                  ['Saved (TL)', '$487', '24% reduction'],
                ].map(([k, v, s]) => (
                  <div key={k} className="border border-ink p-4">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-soft">
                      {k}
                    </div>
                    <div className="font-display text-3xl font-semibold mt-1">{v}</div>
                    <div className="text-xs text-soft mt-1">{s}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 border border-ink p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-mono text-xs uppercase tracking-widest text-soft">
                      Spend by provider · last 30 days
                    </div>
                    <div className="flex items-center gap-3 text-xs font-mono">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 bg-ink" />
                        OpenAI
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 bg-accent" />
                        Claude
                      </span>
                    </div>
                  </div>
                  <div style={{ height: 220 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                        <defs>
                          <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0a0a0a" stopOpacity={0.5} />
                            <stop offset="100%" stopColor="#0a0a0a" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ff5b1f" stopOpacity={0.55} />
                            <stop offset="100%" stopColor="#ff5b1f" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#e8e3d8" vertical={false} />
                        <XAxis
                          dataKey="d"
                          tick={{ fill: '#6b6657', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tick={{ fill: '#6b6657', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          contentStyle={{
                            background: '#0a0a0a',
                            border: 'none',
                            color: '#fafaf7',
                            fontFamily: 'JetBrains Mono',
                            fontSize: 12,
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="OpenAI"
                          stroke="#0a0a0a"
                          strokeWidth={2}
                          fill="url(#g1)"
                        />
                        <Area
                          type="monotone"
                          dataKey="Claude"
                          stroke="#ff5b1f"
                          strokeWidth={2}
                          fill="url(#g2)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="border border-ink p-4">
                  <div className="font-mono text-xs uppercase tracking-widest text-soft mb-2">
                    Cost by model
                  </div>
                  <div style={{ height: 220 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pie}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={50}
                          outerRadius={85}
                          stroke="#fafaf7"
                          strokeWidth={2}
                        >
                          {pie.map((e, i) => (
                            <Cell key={i} fill={e.fill} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            background: '#0a0a0a',
                            border: 'none',
                            color: '#fafaf7',
                            fontFamily: 'JetBrains Mono',
                            fontSize: 12,
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="border border-ink p-4 bg-vellum flex items-start gap-4">
                <div className="grid place-items-center w-10 h-10 bg-accent text-ink rounded-sm flex-shrink-0">
                  <Icon.Sparkle size={18} />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-accent-deep">
                    Recommendation · 94% confidence
                  </div>
                  <div className="font-display text-lg font-semibold mt-1">
                    Switch search feature to Claude Sonnet 4.6 · save $387/month
                  </div>
                  <div className="text-xs text-soft mt-1">
                    96% quality match across 5,432 sample queries · one-click A/B test available
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============ HOW IT WORKS ============ */
function HowItWorks() {
  const code = `import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { tokenlens } from '@tokenlens/sdk';

tokenlens.init({ apiKey: process.env.TOKENLENS_KEY });

const openai    = tokenlens.wrap(new OpenAI());
const anthropic = tokenlens.wrapClaude(new Anthropic());

await openai.chat.completions.create({
  model: 'gpt-4-turbo',
  messages: [{ role: 'user', content: '...' }],
  metadata: { feature: 'search' }
});

await anthropic.messages.create({
  model: 'claude-opus-4-7',
  messages: [{ role: 'user', content: '...' }],
  metadata: { feature: 'analysis' }
});

// Both providers, one dashboard. That's it.`

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="rule-thick mb-6" />
        <div className="flex items-baseline justify-between flex-wrap gap-4 mb-12">
          <h2 className="font-display text-6xl lg:text-7xl font-light tracking-tighter">
            How it works.
          </h2>
          <span className="font-mono text-xs uppercase tracking-widest text-soft">
            Section D · Two minutes flat
          </span>
        </div>

        <div className="grid grid-cols-12 gap-6 lg:gap-10">
          <div className="col-span-12 lg:col-span-5">
            {[
              ['I', 'Install the SDK', 'One npm command. We ship for OpenAI and Anthropic out of the box.'],
              ['II', 'Wrap your client', 'Replace your client with our wrapper. Five lines. We do the rest.'],
              ['III', 'Watch the dashboard', 'Real-time cost data, attribution by feature, optimization recommendations.'],
            ].map(([n, t, d], i) => (
              <div
                key={n}
                className={`grid grid-cols-12 gap-4 py-6 ${i !== 0 ? 'border-t border-rule' : ''}`}
              >
                <div className="col-span-2 font-display text-5xl font-light text-accent">{n}</div>
                <div className="col-span-10">
                  <h3 className="font-display text-2xl font-semibold mb-2">{t}</h3>
                  <p className="text-sm text-soft leading-relaxed">{d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="col-span-12 lg:col-span-7">
            <CodeBlock code={code} filename="app/server.ts" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============ TESTIMONIALS ============ */
function Testimonials() {
  const quotes = [
    [
      'CTO, Y-funded AI startup',
      'TokenLens caught a 14× cost spike at 9:14am. Saved us $7,200 before lunch.',
      '★★★★★',
    ],
    [
      'Founder, Bengaluru AI co.',
      'Switched 60% of search calls to Claude Sonnet. Quality identical, bill 70% smaller.',
      '★★★★★',
    ],
    [
      'Head of Eng, fintech AI',
      'First tool finance and engineering both actually use. The reports are gorgeous.',
      '★★★★★',
    ],
    [
      'Solo dev, indie SaaS',
      'Free tier is generous and the dashboard is genuinely beautiful. Rare combo.',
      '★★★★★',
    ],
  ]

  return (
    <section className="dark-section py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="col-span-12 lg:col-span-5">
            <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
              ⏤ Section E · Letters to the editor
            </div>
            <h2 className="font-display text-5xl lg:text-7xl font-light leading-[0.92] tracking-tighter">
              <em className="italic">"Paid for itself</em> in the first three days."
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            {quotes.map((q, i) => (
              <blockquote key={i} className="border border-white/15 p-6 bg-white/[0.03]">
                <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
                  {q[2]}
                </div>
                <p className="font-display text-lg leading-snug mb-4">"{q[1]}"</p>
                <footer className="text-xs font-mono text-whisper uppercase tracking-widest">
                  — {q[0]}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============ FINAL CTA ============ */
function FinalCTA({ target, isAuthenticated }) {
  return (
    <section className="py-24 lg:py-32 bg-vellum">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-center">
        <Stamp>Last page</Stamp>
        <h2 className="mt-6 font-display text-[clamp(56px,11vw,180px)] font-light leading-[0.88] tracking-tighter">
          Stop guessing. <em className="italic font-semibold grad-accent">Start measuring.</em>
        </h2>
        <p className="mt-8 max-w-2xl mx-auto text-lg text-soft leading-relaxed">
          Free forever up to $500 of tracked AI spend per month. Two providers. Real dashboards.
          Real savings.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to={target}>
            <Button variant="primary" size="lg">
              {isAuthenticated ? 'Open dashboard' : 'Create your workspace'} <Icon.Arrow size={18} />
            </Button>
          </Link>
          <Link to="/pricing">
            <Button variant="ghost" size="lg">
              See pricing
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
