import { useMemo } from 'react'
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useAuth } from '@/lib/AuthContext.jsx'

export default function Models() {
  const { calls } = useAuth()

  const byModel = useMemo(() => {
    const map = {}
    calls.forEach((c) => {
      if (!map[c.model]) {
        map[c.model] = {
          model: c.modelLabel,
          provider: c.provider,
          calls: 0,
          tokens: 0,
          cost: 0,
          lat: 0,
        }
      }
      map[c.model].calls++
      map[c.model].tokens += c.totalT
      map[c.model].cost += c.totalCost
      map[c.model].lat += c.latency
    })
    return Object.values(map)
      .map((m) => ({
        ...m,
        avgLat: Math.round(m.lat / m.calls),
        costPer1K: m.cost / (m.tokens / 1000),
      }))
      .sort((a, b) => b.cost - a.cost)
  }, [calls])

  const chartData = byModel.map((m) => ({
    name: m.model.split(' ').slice(-2).join(' '),
    cost: Number(m.cost.toFixed(2)),
    provider: m.provider,
  }))

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-mono uppercase tracking-widest text-soft">
          Performance & spend
        </div>
        <h1 className="font-display text-4xl font-semibold mt-1">Models in production</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="border border-ink bg-paper p-5">
          <div className="text-xs font-mono uppercase tracking-widest text-soft mb-1">
            Cost share by model
          </div>
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 30 }}>
                <CartesianGrid stroke="#e8e3d8" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#6b6657', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                  angle={-25}
                  textAnchor="end"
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
                <Bar dataKey="cost" radius={[4, 4, 0, 0]}>
                  {chartData.map((m, i) => (
                    <Cell key={i} fill={m.provider === 'openai' ? '#0a0a0a' : '#ff5b1f'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="border border-ink bg-paper p-5">
          <div className="text-xs font-mono uppercase tracking-widest text-soft mb-1">
            Latency vs cost per 1K tokens
          </div>
          <div className="space-y-3 mt-4">
            {byModel.map((m) => (
              <div key={m.model}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium flex items-center gap-2">
                    <span
                      className={`w-2 h-2 ${
                        m.provider === 'openai' ? 'bg-ink' : 'bg-accent'
                      }`}
                    />
                    {m.model}
                  </span>
                  <span className="font-mono text-xs text-soft">
                    {m.avgLat}ms · ${(m.costPer1K * 1000).toFixed(4)}/1K
                  </span>
                </div>
                <div className="h-1.5 bg-vellum mt-1.5 overflow-hidden">
                  <div
                    className="h-full transition-all duration-1000"
                    style={{
                      width: `${Math.min(100, m.avgLat / 30)}%`,
                      background: m.provider === 'openai' ? '#0a0a0a' : '#ff5b1f',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border border-ink bg-paper overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink text-paper">
            <tr>
              {['Model', 'Provider', 'Calls', 'Tokens', 'Cost', '$/1K', 'Avg latency'].map((h) => (
                <th
                  key={h}
                  className="text-left p-3 font-mono uppercase tracking-widest text-[10px] whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {byModel.map((m, i) => (
              <tr key={m.model} className={i % 2 ? 'bg-vellum' : ''}>
                <td className="p-3 font-medium whitespace-nowrap">{m.model}</td>
                <td className="p-3">
                  <span className={`tag ${m.provider === 'anthropic' ? 'tag-accent' : ''}`}>
                    {m.provider}
                  </span>
                </td>
                <td className="p-3 font-mono">{m.calls.toLocaleString()}</td>
                <td className="p-3 font-mono">{m.tokens.toLocaleString()}</td>
                <td className="p-3 font-mono font-semibold">${m.cost.toFixed(2)}</td>
                <td className="p-3 font-mono text-xs">${(m.costPer1K * 1000).toFixed(4)}</td>
                <td className="p-3 font-mono">{m.avgLat}ms</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
