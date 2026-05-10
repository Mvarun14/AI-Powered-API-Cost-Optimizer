import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '@/components/Button.jsx'
import Stamp from '@/components/Stamp.jsx'
import * as Icon from '@/icons/index.jsx'
import CTAStrip from '@/components/CTAStrip.jsx'
import { useAuth } from '@/lib/AuthContext.jsx'

export default function Pricing() {
  const [annual, setAnnual] = useState(true)
  const { isAuthenticated } = useAuth()
  const target = isAuthenticated ? '/app/profile' : '/signup'

  const tiers = [
    {
      name: 'Free',
      priceM: 0,
      priceA: 0,
      tagline: 'For solo devs and side projects.',
      features: [
        'Track up to $500/month spend',
        'OpenAI + Anthropic',
        '30-day history',
        'Email alerts',
        '3 team members',
        'Community support',
      ],
      cta: 'Start free',
      highlight: false,
    },
    {
      name: 'Startup',
      priceM: 49,
      priceA: 39,
      tagline: 'For teams shipping AI features.',
      features: [
        'Track up to $5,000/month',
        'Cost attribution by feature',
        '90-day history',
        'Slack alerts',
        '10 team members',
        'Optimization recommendations',
      ],
      cta: 'Choose Startup',
      highlight: false,
    },
    {
      name: 'Growth',
      priceM: 199,
      priceA: 159,
      tagline: 'For scaling AI products.',
      features: [
        'Track up to $25,000/month',
        'Cross-provider A/B testing',
        '1-year history',
        'GitHub PR integration',
        'Unlimited members',
        'Priority support',
      ],
      cta: 'Choose Growth',
      highlight: true,
    },
    {
      name: 'Scale',
      priceM: 799,
      priceA: 639,
      tagline: 'For mature AI organizations.',
      features: [
        'Track up to $250,000/month',
        'SSO, audit logs',
        'Custom integrations',
        '99.9% SLA',
        'Dedicated CSM',
        'Quarterly reviews',
      ],
      cta: 'Choose Scale',
      highlight: false,
    },
  ]

  return (
    <main className="animate-page-in">
      <section className="mesh-bg">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-12 pb-12">
          <div className="rule-thick mb-6" />
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-soft mb-12">
            <span>Section G · Subscription Rates</span>
            <span>Effective immediately</span>
          </div>
          <h1 className="font-display text-[clamp(56px,11vw,180px)] font-light leading-[0.88] tracking-tighter">
            Pay for <em className="italic font-semibold grad-accent">savings.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-soft leading-relaxed">
            Free until you're ready. Then a price that's a rounding error compared to what we'll
            save you.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center gap-2 border border-ink p-1">
              <button
                onClick={() => setAnnual(false)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  !annual ? 'bg-ink text-paper' : 'text-ink'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-4 py-2 text-sm font-medium relative transition-colors ${
                  annual ? 'bg-ink text-paper' : 'text-ink'
                }`}
              >
                Annual{' '}
                <span className="ml-2 text-[10px] font-mono bg-accent text-ink px-1.5 rounded-sm">
                  −20%
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tiers.map((t) => {
              const price = annual ? t.priceA : t.priceM
              return (
                <div
                  key={t.name}
                  className={`border ${
                    t.highlight ? 'border-accent shadow-brutal-accent' : 'border-ink'
                  } bg-paper p-7 flex flex-col card-hover relative`}
                >
                  {t.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Stamp>Most popular</Stamp>
                    </div>
                  )}
                  <div className="mb-4">
                    <div className="font-mono text-xs uppercase tracking-widest text-soft mb-1">
                      Plan
                    </div>
                    <div className="font-display text-3xl font-semibold">{t.name}</div>
                  </div>
                  <div className="mb-4">
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-5xl font-semibold">${price}</span>
                      <span className="text-sm text-soft font-mono">/mo</span>
                    </div>
                    {annual && t.priceM > 0 && (
                      <div className="text-xs text-soft font-mono mt-1">
                        ${t.priceA * 12}/yr · save ${(t.priceM - t.priceA) * 12}
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-ink font-medium mb-5">{t.tagline}</p>
                  <ul className="space-y-2 mb-7 flex-1">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <span className="text-moss flex-shrink-0 mt-0.5">
                          <Icon.Check size={16} />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={target}>
                    <Button variant={t.highlight ? 'accent' : 'primary'} className="w-full">
                      {t.cta} <Icon.Arrow size={14} />
                    </Button>
                  </Link>
                </div>
              )
            })}
          </div>

          <div className="mt-10 border border-ink bg-vellum p-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2">
              <div className="text-xs font-mono uppercase tracking-widest text-accent-deep mb-2">
                No-subscription option
              </div>
              <h3 className="font-display text-3xl font-semibold mb-2">
                One-time AI Cost Audit · $299
              </h3>
              <p className="text-sm text-soft leading-relaxed">
                Connect your providers. We analyze the last 30 days, deliver a 20-page PDF with
                optimization opportunities, and host a 30-minute review call. No subscription
                required.
              </p>
            </div>
            <div className="flex justify-end">
              <Link to="/signup">
                <Button variant="primary" size="lg">
                  Order audit <Icon.Arrow size={18} />
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-20">
            <div className="rule-thick mb-6" />
            <h2 className="font-display text-5xl font-light tracking-tighter mb-8">
              Frequently asked.
            </h2>
            <FAQ />
          </div>
        </div>
      </section>

      <CTAStrip />
    </main>
  )
}

function FAQ() {
  const items = [
    [
      'How does the free tier work?',
      'You can track up to $500/month of AI spend forever, with both OpenAI and Anthropic included. No credit card required, no time limit.',
    ],
    [
      'Will adding the SDK slow down my app?',
      'No. The SDK uses fire-and-forget batched async requests. Latency added: under 5ms, imperceptible to users.',
    ],
    [
      'What happens if TokenLens goes down?',
      "Nothing — we're never in the request path. We only observe metadata. Your AI calls continue without interruption.",
    ],
    [
      'Can I self-host?',
      'Scale and Enterprise plans include a self-hosted option. Talk to us for compliance-heavy environments.',
    ],
    [
      'Do you store my prompts?',
      'By default, only metadata (tokens, costs, model, latency). Prompt content storage is opt-in and encrypted.',
    ],
    [
      'Which models are supported?',
      'All current OpenAI and Anthropic models, with new ones added the week they launch.',
    ],
  ]

  return (
    <div className="border-t border-ink">
      {items.map(([q, a], i) => (
        <FAQItem key={i} q={q} a={a} />
      ))}
    </div>
  )
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-ink">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="font-display text-xl font-medium pr-4">{q}</span>
        <span
          className="grid place-items-center w-8 h-8 border border-ink flex-shrink-0 transition-transform"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          <Icon.Plus size={14} />
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? '200px' : '0px' }}
      >
        <p className="pb-5 text-sm text-soft leading-relaxed max-w-3xl">{a}</p>
      </div>
    </div>
  )
}
