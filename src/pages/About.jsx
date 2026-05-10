import CTAStrip from '@/components/CTAStrip.jsx'

export default function About() {
  const stats = [
    ['Founded', '2026'],
    ['HQ', 'Bengaluru, IN'],
    ['Customers saved', '$1.2M+'],
  ]

  return (
    <main className="animate-page-in">
      <section className="mesh-bg">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-12 pb-16">
          <div className="rule-thick mb-6" />
          <h1 className="font-display text-[clamp(56px,11vw,180px)] font-light leading-[0.88] tracking-tighter">
            We've all <em className="italic font-semibold grad-accent">paid that bill.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-soft leading-relaxed">
            TokenLens started after a $47,000 OpenAI invoice in a startup that thought it was
            spending $5,000. We built the tool we wished existed that morning. Now we ship it for
            everyone.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {stats.map(([k, v]) => (
            <div key={k}>
              <div className="text-xs font-mono uppercase tracking-widest text-soft mb-2">{k}</div>
              <div className="font-display text-3xl font-semibold">{v}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-vellum">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="rule-thick mb-6" />
          <h2 className="font-display text-5xl lg:text-6xl font-light tracking-tighter mb-10">
            Our principles.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              [
                'Engineers are the customer',
                'Every decision starts with: would an engineer love this? If not, we redo it. Finance and founders matter, but engineers are the ones who actually use the tool every day.',
              ],
              [
                'Honesty over hype',
                'We will tell you when GPT-4 is the right choice and when it is not. We will tell you when you do not need our paid plan. The relationship matters more than the conversion.',
              ],
              [
                'Fast > comprehensive',
                'A daily insight delivered Tuesday is worth more than a perfect report delivered next month. We ship small things often.',
              ],
              [
                'India first, world next',
                "Indian AI startups punch above their weight. We're built here, priced for here, and supported in your timezone — but the product is for the world.",
              ],
            ].map(([t, d]) => (
              <div key={t} className="border-t border-ink pt-4">
                <h3 className="font-display text-2xl font-semibold mb-2">{t}</h3>
                <p className="text-sm text-soft leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip />
    </main>
  )
}
