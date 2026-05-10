import { useMemo, useState } from 'react'
import { useAuth } from '@/lib/AuthContext.jsx'
import { FEATURES } from '@/lib/data.js'
import * as Icon from '@/icons/index.jsx'

export default function Calls() {
  const { calls } = useAuth()
  const [filter, setFilter] = useState({ provider: 'all', feature: 'all', q: '' })

  const filtered = useMemo(() => {
    return calls
      .filter(
        (c) =>
          (filter.provider === 'all' || c.provider === filter.provider) &&
          (filter.feature === 'all' || c.feature === filter.feature) &&
          (filter.q === '' ||
            c.model.toLowerCase().includes(filter.q.toLowerCase()) ||
            c.feature.toLowerCase().includes(filter.q.toLowerCase()))
      )
      .slice(0, 200)
  }, [calls, filter])

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-soft">Live ledger</div>
          <h1 className="font-display text-4xl font-semibold mt-1">All API calls</h1>
        </div>
        <div className="text-xs font-mono text-soft">
          Showing {filtered.length} of {calls.length}
        </div>
      </div>

      <div className="border border-ink bg-paper p-4 flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[200px] flex items-center border border-ink bg-paper focus-within:bg-vellum transition-colors">
          <span className="pl-3 text-soft">
            <Icon.Search size={16} />
          </span>
          <input
            placeholder="Search model or feature…"
            value={filter.q}
            onChange={(e) => setFilter((f) => ({ ...f, q: e.target.value }))}
            className="flex-1 bg-transparent px-3 py-2 outline-none text-sm font-medium"
          />
        </div>
        <select
          value={filter.provider}
          onChange={(e) => setFilter((f) => ({ ...f, provider: e.target.value }))}
          className="px-3 py-2 border border-ink bg-paper text-sm font-mono uppercase cursor-pointer"
        >
          <option value="all">All providers</option>
          <option value="openai">OpenAI</option>
          <option value="anthropic">Anthropic</option>
        </select>
        <select
          value={filter.feature}
          onChange={(e) => setFilter((f) => ({ ...f, feature: e.target.value }))}
          className="px-3 py-2 border border-ink bg-paper text-sm font-mono uppercase cursor-pointer"
        >
          <option value="all">All features</option>
          {FEATURES.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      <div className="border border-ink bg-paper overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink text-paper">
            <tr>
              {['Time', 'Provider', 'Model', 'Feature', 'In', 'Out', 'Cost', 'Latency', 'Status'].map(
                (h) => (
                  <th
                    key={h}
                    className="text-left p-3 font-mono uppercase tracking-widest text-[10px] whitespace-nowrap"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr
                key={c.id}
                className={`${i % 2 ? 'bg-vellum' : ''} hover:bg-accent/10 transition-colors`}
              >
                <td className="p-3 font-mono text-xs text-soft whitespace-nowrap">
                  {new Date(c.ts).toLocaleString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </td>
                <td className="p-3">
                  <span className={`tag ${c.provider === 'anthropic' ? 'tag-accent' : ''}`}>
                    {c.provider}
                  </span>
                </td>
                <td className="p-3 font-mono text-xs whitespace-nowrap">{c.modelLabel}</td>
                <td className="p-3 capitalize">{c.feature}</td>
                <td className="p-3 font-mono text-xs">{c.inT.toLocaleString()}</td>
                <td className="p-3 font-mono text-xs">{c.outT.toLocaleString()}</td>
                <td className="p-3 font-mono text-xs font-semibold">${c.totalCost.toFixed(4)}</td>
                <td className="p-3 font-mono text-xs">{c.latency}ms</td>
                <td className="p-3">
                  {c.status === 'success' ? (
                    <span className="inline-flex items-center gap-1 text-xs text-moss font-mono uppercase">
                      ●OK
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-accent-deep font-mono uppercase">
                      ●ERR
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
