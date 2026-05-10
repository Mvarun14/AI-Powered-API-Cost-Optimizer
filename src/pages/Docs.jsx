import CodeBlock from '@/components/CodeBlock.jsx'
import CTAStrip from '@/components/CTAStrip.jsx'

export default function Docs() {
  const sdkRef = [
    ['tokenlens.init({ apiKey })', 'Initialize the SDK with your project key.'],
    ['tokenlens.wrap(client)', 'Wrap an OpenAI client. Returns a tracked client.'],
    ['tokenlens.wrapClaude(client)', 'Wrap an Anthropic client. Returns a tracked client.'],
    ['tokenlens.tag(meta)', 'Set default metadata for the next request.'],
    ['tokenlens.flush()', 'Flush pending events. Useful in serverless.'],
  ]

  return (
    <main className="animate-page-in">
      <section className="mesh-bg">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-12 pb-12">
          <div className="rule-thick mb-6" />
          <h1 className="font-display text-[clamp(56px,11vw,180px)] font-light leading-[0.88] tracking-tighter">
            Two minutes to <em className="italic font-semibold grad-accent">first call.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-soft leading-relaxed">
            A guided tour from <code className="font-mono text-sm bg-vellum px-1.5">npm install</code>{' '}
            to your first metric.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-12 gap-8">
          <aside className="col-span-12 lg:col-span-3 lg:sticky lg:top-32 lg:h-fit">
            <div className="text-xs font-mono uppercase tracking-widest text-soft mb-3">
              On this page
            </div>
            <ul className="space-y-2 text-sm border-l border-ink">
              {[
                ['Quickstart', 'quickstart'],
                ['OpenAI integration', 'openai-integration'],
                ['Claude integration', 'claude-integration'],
                ['Tagging calls', 'tagging-calls'],
                ['SDK reference', 'sdk-reference'],
              ].map(([label, id]) => (
                <li key={id}>
                  <a href={`#${id}`} className="block px-4 py-1.5 uline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="col-span-12 lg:col-span-9 space-y-12">
            <div>
              <h2 id="quickstart" className="font-display text-4xl font-semibold mb-4">
                Quickstart
              </h2>
              <p className="text-soft mb-4 leading-relaxed">
                Three commands. Two providers. One dashboard.
              </p>
              <CodeBlock
                filename="terminal"
                code={`# 1. install
npm install @tokenlens/sdk

# 2. wrap your clients
import { tokenlens } from '@tokenlens/sdk'
tokenlens.init({ apiKey: 'tlk_live_...' })

# 3. ship`}
              />
            </div>

            <div>
              <h2 id="openai-integration" className="font-display text-4xl font-semibold mb-4">
                OpenAI integration
              </h2>
              <CodeBlock
                filename="openai.ts"
                code={`import OpenAI from 'openai';
import { tokenlens } from '@tokenlens/sdk';

tokenlens.init({ apiKey: process.env.TOKENLENS_KEY });
const openai = tokenlens.wrap(new OpenAI());

const r = await openai.chat.completions.create({
  model: 'gpt-4-turbo',
  messages: [{ role: 'user', content: 'Hi.' }],
  user: 'user_123',
  metadata: { feature: 'chat', environment: 'production' }
});`}
              />
            </div>

            <div>
              <h2 id="claude-integration" className="font-display text-4xl font-semibold mb-4">
                Claude integration
              </h2>
              <CodeBlock
                filename="claude.ts"
                code={`import Anthropic from '@anthropic-ai/sdk';
import { tokenlens } from '@tokenlens/sdk';

const anthropic = tokenlens.wrapClaude(new Anthropic());

const r = await anthropic.messages.create({
  model: 'claude-opus-4-7',
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Hi.' }],
  metadata: { feature: 'analysis' }
});`}
              />
            </div>

            <div>
              <h2 id="tagging-calls" className="font-display text-4xl font-semibold mb-4">
                Tagging calls
              </h2>
              <p className="text-soft mb-4 leading-relaxed">
                Tag every call so the dashboard can split spend by feature, environment, customer,
                or any custom dimension.
              </p>
              <CodeBlock
                filename="tagging.ts"
                code={`metadata: {
  feature: 'search',           // bucket by product surface
  environment: 'production',   // separate prod from staging
  customer_id: 'cus_42',       // for per-tenant cost
  experiment: 'v3-prompts'     // anything you want
}`}
              />
            </div>

            <div>
              <h2 id="sdk-reference" className="font-display text-4xl font-semibold mb-4">
                SDK reference
              </h2>
              <div className="border border-ink divide-y divide-rule">
                {sdkRef.map(([sig, desc]) => (
                  <div key={sig} className="grid grid-cols-1 md:grid-cols-3 gap-2 p-4">
                    <code className="font-mono text-sm font-semibold">{sig}</code>
                    <p className="text-sm text-soft md:col-span-2">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTAStrip />
    </main>
  )
}
