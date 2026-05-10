import { useState } from 'react'
import * as Icon from '@/icons/index.jsx'

export default function CodeBlock({ code, filename, lines }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div className="bg-ink text-paper font-mono text-sm border border-ink shadow-brutal-accent relative">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-accent" />
          <span className="w-3 h-3 rounded-full bg-gold" />
          <span className="w-3 h-3 rounded-full bg-moss" />
        </div>
        {filename && (
          <span className="text-[10px] uppercase tracking-widest text-whisper">{filename}</span>
        )}
        <button
          onClick={copy}
          className="text-[10px] uppercase tracking-widest text-whisper hover:text-accent flex items-center gap-1.5"
        >
          <Icon.Copy size={12} /> {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-5 overflow-x-auto leading-relaxed">{code}</pre>
    </div>
  )
}
