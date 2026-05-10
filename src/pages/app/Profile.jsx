import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '@/components/Button.jsx'
import Input from '@/components/Input.jsx'
import Avatar from '@/components/Avatar.jsx'
import * as Icon from '@/icons/index.jsx'
import { useAuth } from '@/lib/AuthContext.jsx'
import { genApiKey } from '@/lib/auth.js'

export default function Profile() {
  const { profile, updateProfile, deleteWorkspace } = useAuth()
  const navigate = useNavigate()
  const [draft, setDraft] = useState(profile)
  const [saved, setSaved] = useState(false)
  const [showKey, setShowKey] = useState(false)
  const [copied, setCopied] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    setDraft(profile)
  }, [profile])

  const save = () => {
    updateProfile(draft)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const regenKey = () => {
    const newKey = genApiKey()
    const updated = { ...draft, apiKey: newKey }
    setDraft(updated)
    updateProfile(updated)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const copyKey = () => {
    navigator.clipboard.writeText(draft.apiKey).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }
    deleteWorkspace()
    navigate('/')
  }

  // Mask API key for display
  const maskedKey = draft.apiKey
    ? draft.apiKey.slice(0, 12) + '•'.repeat(20) + draft.apiKey.slice(-4)
    : ''

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-mono uppercase tracking-widest text-soft">Account</div>
        <h1 className="font-display text-4xl font-semibold mt-1">Your profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="border border-ink bg-paper p-6 flex flex-col items-center text-center">
          <Avatar seed={profile.avatarSeed} name={profile.name} size={96} />
          <div className="font-display text-2xl font-semibold mt-4">{profile.name}</div>
          <div className="text-xs font-mono text-soft mt-1 break-all">{profile.email}</div>
          <div className="mt-4 text-xs font-mono uppercase tracking-widest text-soft">
            Member since
          </div>
          <div className="text-sm font-medium">
            {new Date(profile.memberSince).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest bg-accent text-ink px-2 py-1 rounded-sm">
            {profile.plan} plan
          </div>
        </div>

        <div className="lg:col-span-2 border border-ink bg-paper p-6 space-y-5">
          <div className="font-display text-xl font-semibold">Account details</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full name"
              value={draft.name}
              onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
            />
            <Input label="Email" value={draft.email} disabled hint="Cannot be changed" />
            <Input
              label="Company"
              value={draft.company}
              onChange={(e) => setDraft((d) => ({ ...d, company: e.target.value }))}
            />
            <Input
              label="Role"
              value={draft.role}
              onChange={(e) => setDraft((d) => ({ ...d, role: e.target.value }))}
            />
            <div>
              <span className="block text-xs font-mono uppercase tracking-widest text-soft mb-2">
                Monthly budget (USD)
              </span>
              <input
                type="number"
                min="0"
                value={draft.budgetUSD}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    budgetUSD: Number(e.target.value) || 0,
                  }))
                }
                className="w-full bg-paper border border-ink px-3 py-3 outline-none font-medium focus:bg-vellum transition-colors"
              />
            </div>
            <div>
              <span className="block text-xs font-mono uppercase tracking-widest text-soft mb-2">
                Plan
              </span>
              <select
                value={draft.plan}
                onChange={(e) => setDraft((d) => ({ ...d, plan: e.target.value }))}
                className="w-full bg-paper border border-ink px-3 py-3 outline-none font-medium focus:bg-vellum transition-colors cursor-pointer"
              >
                {['Free', 'Startup', 'Growth', 'Scale'].map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="border-t border-rule pt-5">
            <div className="font-display text-lg font-semibold mb-3">Notifications</div>
            <div className="space-y-2">
              {[
                ['alertsEmail', 'Email alerts when budget thresholds are crossed'],
                ['alertsSlack', 'Slack alerts to #engineering for cost spikes'],
              ].map(([k, l]) => (
                <label key={k} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!draft[k]}
                    onChange={(e) => setDraft((d) => ({ ...d, [k]: e.target.checked }))}
                    className="w-4 h-4 accent-accent"
                  />
                  <span className="text-sm">{l}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="primary" onClick={save}>
              Save changes
            </Button>
            {saved && <span className="text-xs font-mono text-moss">✓ Saved</span>}
          </div>
        </div>
      </div>

      <div className="border border-ink bg-paper p-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-3">
          <div>
            <div className="font-display text-xl font-semibold">API key</div>
            <div className="text-sm text-soft">
              Use this key in your SDK to identify your workspace.
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={regenKey}>
            <Icon.Refresh size={14} /> Regenerate
          </Button>
        </div>
        <div className="flex items-center gap-2 bg-ink text-paper px-4 py-3 font-mono text-sm overflow-x-auto">
          <Icon.Lock size={14} />
          <code className="flex-1 break-all">{showKey ? draft.apiKey : maskedKey}</code>
          <button
            onClick={() => setShowKey((s) => !s)}
            className="text-whisper hover:text-accent flex-shrink-0"
            aria-label={showKey ? 'Hide key' : 'Show key'}
          >
            {showKey ? <Icon.EyeOff size={14} /> : <Icon.Eye size={14} />}
          </button>
          <button
            onClick={copyKey}
            className="text-whisper hover:text-accent flex-shrink-0"
            aria-label="Copy key"
          >
            <Icon.Copy size={14} />
          </button>
        </div>
        {copied && <div className="text-xs font-mono text-moss mt-2">✓ Copied to clipboard</div>}
        <div className="text-[10px] font-mono uppercase tracking-widest text-soft mt-3 flex items-center gap-2">
          <Icon.Lock size={10} /> Treat this like a password. Anyone with this key can write to
          your workspace.
        </div>
      </div>

      <div className="border border-accent bg-accent/5 p-6">
        <div className="font-display text-xl font-semibold text-accent-deep">Danger zone</div>
        <div className="text-sm text-soft mt-2 mb-4">
          Permanently delete your workspace and all tracked data. This cannot be undone.
        </div>
        <button
          onClick={handleDelete}
          className="border border-accent-deep text-accent-deep px-4 py-2 text-sm font-medium hover:bg-accent-deep hover:text-paper transition-colors flex items-center gap-2"
        >
          <Icon.Trash size={14} />
          {confirmDelete ? 'Click again to confirm permanent deletion' : 'Delete workspace'}
        </button>
      </div>
    </div>
  )
}
