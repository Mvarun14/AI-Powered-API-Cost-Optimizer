import { useState } from 'react'
import * as Icon from '@/icons/index.jsx'
import clsx from 'clsx'

export default function Input({
  label,
  error,
  type = 'text',
  icon,
  hint,
  className = '',
  ...props
}) {
  const [show, setShow] = useState(false)
  const isPwd = type === 'password'

  return (
    <label className={clsx('block', className)}>
      {label && (
        <span className="block text-xs font-mono uppercase tracking-widest text-soft mb-2">
          {label}
        </span>
      )}
      <div
        className={clsx(
          'relative flex items-center border bg-paper transition-colors',
          error
            ? 'border-accent focus-within:bg-accent/5'
            : 'border-ink focus-within:bg-vellum'
        )}
      >
        {icon && <span className="pl-3 text-soft">{icon}</span>}
        <input
          {...props}
          type={isPwd ? (show ? 'text' : 'password') : type}
          className={clsx(
            'w-full bg-transparent px-3 py-3 outline-none text-ink placeholder:text-whisper font-medium',
            icon && 'pl-2'
          )}
        />
        {isPwd && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="px-3 text-soft hover:text-ink transition-colors"
            aria-label={show ? 'Hide password' : 'Show password'}
          >
            {show ? <Icon.EyeOff size={18} /> : <Icon.Eye size={18} />}
          </button>
        )}
      </div>
      {error && (
        <span className="block mt-1 text-xs font-mono text-accent-deep">▲ {error}</span>
      )}
      {hint && !error && <span className="block mt-1 text-xs text-soft">{hint}</span>}
    </label>
  )
}
