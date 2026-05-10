import Button from '@/components/Button.jsx'
import Avatar from '@/components/Avatar.jsx'
import * as Icon from '@/icons/index.jsx'
import { useAuth } from '@/lib/AuthContext.jsx'

export default function Team() {
  const { profile } = useAuth()
  const domain = profile.company.toLowerCase().replace(/\s+/g, '')

  const team = [
    {
      name: profile.name,
      email: profile.email,
      role: 'Admin',
      lastActive: 'Now',
      you: true,
    },
    {
      name: 'Rahul Verma',
      email: `rahul@${domain}.com`,
      role: 'Engineer',
      lastActive: '2 hrs ago',
    },
    {
      name: 'Priya Shah',
      email: `priya@${domain}.com`,
      role: 'Engineer',
      lastActive: 'Yesterday',
    },
    {
      name: 'Amit Khanna',
      email: `amit@${domain}.com`,
      role: 'Finance',
      lastActive: '3 days ago',
    },
    {
      name: 'Neha Iyer',
      email: `neha@${domain}.com`,
      role: 'Engineer',
      lastActive: 'Pending',
      pending: true,
    },
  ]

  const roles = [
    ['Admin', 'Full access to all features, billing, and team management.'],
    ['Engineer', 'View costs, use SDK, see optimization recommendations. Cannot change billing.'],
    ['Finance', 'View costs and reports, set budgets, export data. Cannot see code.'],
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-soft">Workspace</div>
          <h1 className="font-display text-4xl font-semibold mt-1">Team & permissions</h1>
        </div>
        <Button variant="primary" size="sm">
          <Icon.Plus size={14} /> Invite member
        </Button>
      </div>

      <div className="border border-ink bg-paper overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink text-paper">
            <tr>
              {['Name', 'Email', 'Role', 'Last active', ''].map((h) => (
                <th
                  key={h}
                  className="text-left p-4 font-mono uppercase tracking-widest text-[10px]"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {team.map((m, i) => (
              <tr key={m.email} className={i % 2 ? 'bg-vellum' : ''}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar seed={m.email} name={m.name} size={36} />
                    <div className="font-medium">
                      {m.name}{' '}
                      {m.you && (
                        <span className="text-xs font-mono text-soft">(you)</span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="p-4 font-mono text-xs">{m.email}</td>
                <td className="p-4">
                  <span className={`tag ${m.role === 'Admin' ? 'tag-accent' : ''}`}>
                    {m.role}
                  </span>
                </td>
                <td className="p-4 font-mono text-xs text-soft">
                  {m.pending ? (
                    <span className="text-accent-deep">● Invited</span>
                  ) : (
                    m.lastActive
                  )}
                </td>
                <td className="p-4 text-right">
                  <button className="text-xs font-mono uppercase tracking-widest text-soft hover:text-ink transition-colors">
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {roles.map(([r, d]) => (
          <div key={r} className="border border-ink bg-paper p-5">
            <div className="font-display text-xl font-semibold">{r}</div>
            <div className="text-sm text-soft leading-relaxed mt-2">{d}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
