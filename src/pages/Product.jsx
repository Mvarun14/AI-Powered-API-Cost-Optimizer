import * as Icon from '@/icons/index.jsx'
import CTAStrip from '@/components/CTAStrip.jsx'

export default function Product() {
  return (
    <main className="animate-page-in">
      <section className="mesh-bg">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-12 pb-16">
          <div className="rule-thick mb-6" />
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-soft mb-12">
            <span>Section F · The Product</span>
            <span>For engineering teams</span>
          </div>

          <h1 className="font-display text-[clamp(56px,11vw,180px)] font-light leading-[0.88] tracking-tighter">
            Built for the team. <em className="italic font-semibold grad-accent">Not the bill.</em>
          </h1>

          <p className="mt-8 max-w-2xl text-lg text-soft leading-relaxed">
            TokenLens is an observability platform for AI/LLM costs — designed for the engineers
            shipping the features and the founders paying the invoice.
          </p>
        </div>
      </section>

      <FeatureGrid />
      <ComparisonTable />
      <CTAStrip />
    </main>
  )
}

function FeatureGrid() {
  const features = [
    {
      icon: <Icon.Eye size={20} />,
      t: 'Live activity feed',
      d: 'Watch every API call land in real-time. Model, tokens, cost, latency. The data is already there — we just put it in front of you.',
    },
    {
      icon: <Icon.Chart size={20} />,
      t: 'Attribution by feature',
      d: 'Tag every call with feature, environment, user. Find out exactly which product surface is burning the most tokens.',
    },
    {
      icon: <Icon.Sparkle size={20} />,
      t: 'AI-powered recommendations',
      d: 'Our engine analyzes your prompt patterns and suggests cheaper models, smarter caching, and prompt compressions.',
    },
    {
      icon: <Icon.Bolt size={20} />,
      t: 'Cross-provider A/B testing',
      d: 'Send half your calls to GPT-4, half to Claude Opus 4.7. Measure cost, latency, quality. Switch with one click.',
    },
    {
      icon: <Icon.Bell size={20} />,
      t: 'Spike alerts',
      d: 'When usage suddenly 10×s in an hour, you hear about it before the bill does. Slack, email, webhook — your call.',
    },
    {
      icon: <Icon.Cards size={20} />,
      t: 'CFO-ready reports',
      d: 'Monthly PDFs broken down by department, project, customer. Export to QuickBooks. Your finance team will love you.',
    },
  ]

  return (
    <section className="py-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-ink border border-ink">
          {features.map((f) => (
            <div key={f.t} className="bg-paper p-8 lg:p-10 card-hover">
              <div className="grid place-items-center w-12 h-12 bg-ink text-accent rounded-sm mb-5">
                {f.icon}
              </div>
              <h3 className="font-display text-2xl font-semibold mb-2">{f.t}</h3>
              <p className="text-sm text-soft leading-relaxed">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ComparisonTable() {
  const rows = [
    ['Tracks OpenAI + Claude', true, true, false, false],
    ['Web app (not desktop)', true, false, true, false],
    ['Team workspaces & roles', true, false, true, false],
    ['Cross-provider A/B testing', true, false, false, false],
    ['AI optimization recommendations', true, false, false, false],
    ['Token-level attribution', true, false, false, false],
    ['Setup under 2 minutes', true, true, false, true],
    ['Free forever tier', true, false, false, true],
  ]

  return (
    <section className="py-20 bg-vellum">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="rule-thick mb-6" />
        <h2 className="font-display text-5xl lg:text-6xl font-light tracking-tighter mb-10">
          Compared.
        </h2>

        <div className="border border-ink bg-paper overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b-2 border-ink bg-ink text-paper">
              <tr>
                <th className="text-left p-4 font-mono uppercase tracking-widest text-xs">
                  Capability
                </th>
                <th className="text-center p-4 font-mono uppercase tracking-widest text-xs bg-accent text-ink">
                  TokenLens
                </th>
                <th className="text-center p-4 font-mono uppercase tracking-widest text-xs">
                  CostGoat
                </th>
                <th className="text-center p-4 font-mono uppercase tracking-widest text-xs">
                  Datadog
                </th>
                <th className="text-center p-4 font-mono uppercase tracking-widest text-xs">
                  Spreadsheets
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className={i % 2 ? 'bg-vellum' : ''}>
                  <td className="p-4 font-medium">{row[0]}</td>
                  {row.slice(1).map((v, j) => (
                    <td
                      key={j}
                      className={`p-4 text-center ${
                        j === 0 ? 'bg-accent/10 font-semibold' : ''
                      }`}
                    >
                      {v ? (
                        <span className="text-moss inline-flex">
                          <Icon.Check size={20} />
                        </span>
                      ) : (
                        <span className="text-whisper inline-flex">
                          <Icon.X size={16} />
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
