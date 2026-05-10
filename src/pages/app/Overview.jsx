import { useMemo } from 'react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useAuth } from '@/lib/AuthContext.jsx'
import NumberTicker from '@/components/NumberTicker.jsx'
import Button from '@/components/Button.jsx'
import * as Icon from '@/icons/index.jsx'

export default function Overview() {
  const { profile, calls } = useAuth()

  const stats = useMemo(() => {
    const now = Date.now()
    const todayStart = new Date()
    todayStart.setHours(0, 0, 0, 0)
    const monthStart = new Date()
    monthStart.setDate(1)
    monthStart.setHours(0, 0, 0, 0)
    const weekStart = new Date(now - 7 * 86400000)

    const sumCost = (cs) => cs.reduce((a, c) => a + c.totalCost, 0)
    const today = calls.filter((c) => c.ts >= todayStart.getTime())
    const week = calls.filter((c) => c.ts >= weekStart.getTime())
    const month = calls.filter((c) => c.ts >= monthStart.getTime())

    // Daily series
    const days = {}
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now - i * 86400000)
      const k = `${d.getMonth() + 1}/${d.getDate()}`
      days[k] = { d: k, OpenAI: 0, Claude: 0 }
    }
    calls.forEach((c) => {
      const d = new Date(c.ts)
      const k = `${d.getMonth() + 1}/${d.getDate()}`
      if (days[k]) {
        if (c.provider === 'openai') days[k].OpenAI += c.totalCost
        else days[k].Claude += c.totalCost
      }
    })

    const byProv = {}
    month.forEach((c) => {
      byProv[c.provider] = (byProv[c.provider] || 0) + c.totalCost
    })

    const byFeat = {}
    month.forEach((c) => {
      byFeat[c.feature] = (byFeat[c.feature] || 0) + c.totalCost
    })

    const daysIntoMonth = (now - monthStart.getTime()) / 86400000 || 1
    const totalDaysInMonth = new Date(
      monthStart.getFullYear(),
      monthStart.getMonth() + 1,
      0
    ).getDate()
    const projected = (sumCost(month) / daysIntoMonth) * totalDaysInMonth

    return {
      todayCost: sumCost(today),
      weekCost: sumCost(week),
      monthCost: sumCost(month),
      projected,
      callsToday: today.length,
      series: Object.values(days),
      byProv,
      byFeat,
      budgetPct: Math.min(100, (sumCost(month) / profile.budgetUSD) * 100),
      saved: sumCost(month) * 0.42,
    }
  }, [calls, profile.budgetUSD])

  const featPie = Object.entries(stats.byFeat).map(([name, value], i) => ({
    name,
    value: Number(value.toFixed(2)),
    fill: ['#0a0a0a', '#ff5b1f', '#2d4a32', '#c9a961', '#1a1626', '#d63e0a'][i % 6],
  }))

  const provBars = Object.entries(stats.byProv).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value: Number(value.toFixed(2)),
  }))

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-soft">
            Good morning, {profile.name.split(' ')[0]}
          </div>
          <h1 className="font-display text-4xl font-semibold mt-1">Today's edition.</h1>
        </div>
        <div className="text-xs font-mono text-soft">
          {new Date().toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}{' '}
          · {new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            k: 'Today',
            v: stats.todayCost,
            s: `${stats.callsToday} calls`,
            color: 'var(--ink)',
          },
          {
            k: 'This month',
            v: stats.monthCost,
            s: `${Math.round(stats.budgetPct)}% of $${profile.budgetUSD}`,
            color: stats.budgetPct > 90 ? 'var(--accent-deep)' : 'var(--ink)',
          },
          {
            k: 'Projected',
            v: stats.projected,
            s: stats.projected > profile.budgetUSD ? 'over budget' : 'on track',
            color: stats.projected > profile.budgetUSD ? 'var(--accent-deep)' : 'var(--moss)',
          },
          {
            k: 'Saved',
            v: stats.saved,
            s: '42% reduction',
            color: 'var(--moss)',
          },
        ].map(({ k, v, s, color }) => (
          <div key={k} className="border border-ink bg-paper p-5 card-hover">
            <div className="text-[10px] font-mono uppercase tracking-widest text-soft">{k}</div>
            <div
              className="font-display text-3xl lg:text-4xl font-semibold mt-1"
              style={{ color }}
            >
              <NumberTicker value={v} prefix="$" decimals={2} />
            </div>
            <div className="text-xs text-soft mt-1">{s}</div>
          </div>
        ))}
      </div>

      <div className="border border-ink bg-paper p-5">
        <div className="flex items-center justify-between mb-2">
          <div className="text-xs font-mono uppercase tracking-widest text-soft">
            Monthly budget
          </div>
          <div className="text-xs font-mono">
            ${stats.monthCost.toFixed(2)} / ${profile.budgetUSD}
          </div>
        </div>
        <div className="h-2 bg-vellum overflow-hidden">
          <div
            className="h-full transition-all duration-1000"
            style={{
              width: `${stats.budgetPct}%`,
              background: stats.budgetPct > 90 ? 'var(--accent-deep)' : 'var(--ink)',
            }}
          />
        </div>
        <div className="flex items-center justify-between mt-2 text-[10px] font-mono uppercase tracking-widest text-soft">
          <span>0</span>
          <span>50%</span>
          <span>${profile.budgetUSD}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 border border-ink bg-paper p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-soft">
                Spend trend · last 30 days
              </div>
              <div className="font-display text-xl font-semibold mt-1">
                ${stats.monthCost.toFixed(2)} this month
              </div>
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
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.series} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="ag1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0a0a0a" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#0a0a0a" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="ag2" x1="0" y1="0" x2="0" y2="1">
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
                  formatter={(v) => `$${Number(v).toFixed(2)}`}
                />
                <Area
                  type="monotone"
                  dataKey="OpenAI"
                  stroke="#0a0a0a"
                  strokeWidth={2}
                  fill="url(#ag1)"
                />
                <Area
                  type="monotone"
                  dataKey="Claude"
                  stroke="#ff5b1f"
                  strokeWidth={2}
                  fill="url(#ag2)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="border border-ink bg-paper p-5">
          <div className="text-xs font-mono uppercase tracking-widest text-soft mb-1">
            Cost by feature
          </div>
          <div className="font-display text-xl font-semibold mb-3">This month</div>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={featPie}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={80}
                  stroke="#fafaf7"
                  strokeWidth={2}
                >
                  {featPie.map((e, i) => (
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
                  formatter={(v) => `$${Number(v).toFixed(2)}`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {featPie.slice(0, 5).map((f) => (
              <div key={f.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5" style={{ background: f.fill }} />
                  <span className="capitalize">{f.name}</span>
                </span>
                <span className="font-mono">${f.value.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border border-ink bg-paper p-5">
        <div className="text-xs font-mono uppercase tracking-widest text-soft mb-1">
          Spend by provider · this month
        </div>
        <div className="font-display text-xl font-semibold mb-4">Two-horse race</div>
        <div style={{ height: 160 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={provBars}
              layout="vertical"
              margin={{ top: 10, right: 30, left: 60, bottom: 10 }}
            >
              <XAxis
                type="number"
                tick={{ fill: '#6b6657', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{
                  fill: '#0a0a0a',
                  fontSize: 12,
                  fontFamily: 'Geist',
                  fontWeight: 600,
                }}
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
                formatter={(v) => `$${Number(v).toFixed(2)}`}
              />
              <Bar dataKey="value" radius={[0, 2, 2, 0]}>
                {provBars.map((e, i) => (
                  <Cell key={i} fill={e.name === 'Openai' ? '#0a0a0a' : '#ff5b1f'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="border border-ink bg-vellum p-6 flex items-start gap-4">
        <div className="grid place-items-center w-12 h-12 bg-accent text-ink rounded-sm flex-shrink-0">
          <Icon.Sparkle size={20} />
        </div>
        <div className="flex-1">
          <div className="font-mono text-[10px] uppercase tracking-widest text-accent-deep">
            Recommendation · 94% confidence
          </div>
          <div className="font-display text-xl font-semibold mt-1">
            Switch search to Claude Sonnet 4.6 · save ~$387/month
          </div>
          <div className="text-sm text-soft mt-1">
            Quality match 96% across 5,432 sample queries · run a 24-hour A/B test before rollout.
          </div>
        </div>
        <Button variant="primary" size="sm">
          View test <Icon.Arrow size={14} />
        </Button>
      </div>
    </div>
  )
}
