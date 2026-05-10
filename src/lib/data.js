/**
 * Deterministic synthetic data generator — produces realistic-looking
 * AI API call data for new accounts so dashboards have something to show.
 */

// Mulberry32 PRNG — seedable for reproducible data per user
function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function seedFromString(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export const OPENAI_MODELS = [
  { id: 'gpt-4-turbo', label: 'GPT-4 Turbo', inP: 0.01, outP: 0.03 },
  { id: 'gpt-4', label: 'GPT-4', inP: 0.03, outP: 0.06 },
  { id: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo', inP: 0.0005, outP: 0.0015 },
]

export const CLAUDE_MODELS = [
  { id: 'claude-opus-4-7', label: 'Claude Opus 4.7', inP: 0.015, outP: 0.075 },
  { id: 'claude-sonnet-4-6', label: 'Claude Sonnet 4.6', inP: 0.003, outP: 0.015 },
  { id: 'claude-haiku-4-5-20251001', label: 'Claude Haiku 4.5', inP: 0.001, outP: 0.005 },
]

export const FEATURES = [
  'search',
  'chat',
  'recommendations',
  'summarization',
  'classification',
  'translation',
]

export function generateSyntheticCalls(seed, days = 30) {
  const rnd = mulberry32(seed)
  const calls = []
  const now = Date.now()
  const totalCalls = Math.floor(800 + rnd() * 1400)

  for (let i = 0; i < totalCalls; i++) {
    const isOpenAI = rnd() > 0.4
    const pool = isOpenAI ? OPENAI_MODELS : CLAUDE_MODELS
    const model = pool[Math.floor(rnd() * pool.length)]
    const feature = FEATURES[Math.floor(rnd() * FEATURES.length)]
    const env = rnd() > 0.85 ? 'staging' : rnd() > 0.95 ? 'development' : 'production'

    const dayOffset = Math.floor(rnd() * days)
    const hourOffset = Math.floor(rnd() * 24)
    const minOffset = Math.floor(rnd() * 60)
    const ts = now - dayOffset * 86400000 - hourOffset * 3600000 - minOffset * 60000

    // Token volume varies by feature — realistic distributions
    let inT, outT
    if (feature === 'search') {
      inT = 200 + Math.floor(rnd() * 200)
      outT = 20 + Math.floor(rnd() * 80)
    } else if (feature === 'chat') {
      inT = 400 + Math.floor(rnd() * 600)
      outT = 200 + Math.floor(rnd() * 400)
    } else if (feature === 'summarization') {
      inT = 1500 + Math.floor(rnd() * 2500)
      outT = 300 + Math.floor(rnd() * 400)
    } else if (feature === 'recommendations') {
      inT = 300 + Math.floor(rnd() * 400)
      outT = 100 + Math.floor(rnd() * 200)
    } else if (feature === 'classification') {
      inT = 100 + Math.floor(rnd() * 200)
      outT = 5 + Math.floor(rnd() * 20)
    } else {
      inT = 200 + Math.floor(rnd() * 300)
      outT = 100 + Math.floor(rnd() * 200)
    }

    const inCost = (inT / 1000) * model.inP
    const outCost = (outT / 1000) * model.outP
    const totalCost = inCost + outCost
    const latency = 200 + Math.floor(rnd() * 1800)
    const status = rnd() > 0.985 ? 'error' : 'success'

    calls.push({
      id: 'c_' + i.toString(36) + Math.floor(rnd() * 1e6).toString(36),
      ts,
      provider: isOpenAI ? 'openai' : 'anthropic',
      model: model.id,
      modelLabel: model.label,
      inT,
      outT,
      totalT: inT + outT,
      inCost,
      outCost,
      totalCost,
      latency,
      status,
      feature,
      environment: env,
      userId: 'u_' + Math.floor(rnd() * 50).toString(36),
    })
  }
  return calls.sort((a, b) => b.ts - a.ts)
}
