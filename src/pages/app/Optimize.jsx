import Button from '@/components/Button.jsx'
import * as Icon from '@/icons/index.jsx'

const RECS = [
  {
    title: 'Switch search feature from GPT-4 to Claude Sonnet 4.6',
    save: 387,
    conf: 94,
    risk: 'Low',
    detail:
      'Your search calls are simple classification. GPT-4 is overkill — Claude Sonnet 4.6 matches quality on 96% of queries at ~5× lower cost.',
    from: 'GPT-4 Turbo',
    to: 'Claude Sonnet 4.6',
  },
  {
    title: 'Cap max_tokens at 800 for chat replies',
    save: 73,
    conf: 88,
    risk: 'Low',
    detail:
      "95% of your chat responses end before 800 tokens. The default 4,000 is buying capacity you don't use.",
    from: 'max_tokens=4000',
    to: 'max_tokens=800',
  },
  {
    title: 'Add semantic caching for top 23% duplicate queries',
    save: 27,
    conf: 76,
    risk: 'Medium',
    detail:
      'A quarter of your queries are near-duplicates within 5 minutes. Cache hits skip the model entirely.',
    from: 'No cache',
    to: 'Semantic cache (5-min TTL)',
  },
  {
    title: 'Move classification calls from GPT-3.5 to Claude Haiku 4.5',
    save: 142,
    conf: 91,
    risk: 'Low',
    detail:
      'Claude Haiku 4.5 is half the price of GPT-3.5 with comparable accuracy on labeling tasks.',
    from: 'GPT-3.5 Turbo',
    to: 'Claude Haiku 4.5',
  },
]

export default function Optimize() {
  const total = RECS.reduce((a, r) => a + r.save, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-soft">AI engine</div>
          <h1 className="font-display text-4xl font-semibold mt-1">
            Optimization opportunities
          </h1>
        </div>
        <div className="border border-ink bg-vellum px-5 py-3">
          <div className="text-xs font-mono uppercase tracking-widest text-soft">
            Potential savings
          </div>
          <div className="font-display text-3xl font-semibold text-accent-deep">
            ${total}/mo
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {RECS.map((r, i) => (
          <div
            key={i}
            className="border border-ink bg-paper p-6 flex flex-col lg:flex-row gap-6 items-start card-hover"
          >
            <div className="grid place-items-center w-12 h-12 bg-accent text-ink rounded-sm flex-shrink-0">
              <Icon.Sparkle size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="tag">{r.conf}% confidence</span>
                <span
                  className="tag"
                  style={{
                    background: r.risk === 'Low' ? '#2d4a32' : '#c9a961',
                    borderColor: 'transparent',
                    color: '#fafaf7',
                  }}
                >
                  Risk: {r.risk}
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold leading-tight mb-2">
                {r.title}
              </h3>
              <p className="text-sm text-soft leading-relaxed mb-3">{r.detail}</p>
              <div className="flex items-center gap-3 text-xs font-mono flex-wrap">
                <span className="px-2 py-1 bg-vellum">{r.from}</span>
                <Icon.Arrow size={14} />
                <span className="px-2 py-1 bg-ink text-paper">{r.to}</span>
              </div>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-3 flex-shrink-0">
              <div className="lg:text-right">
                <div className="text-xs font-mono uppercase tracking-widest text-soft">
                  Save / month
                </div>
                <div className="font-display text-3xl font-semibold text-accent-deep">
                  ${r.save}
                </div>
              </div>
              <Button variant="primary" size="sm">
                Run A/B test <Icon.Arrow size={14} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
