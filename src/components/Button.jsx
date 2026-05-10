import clsx from 'clsx'

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

const variants = {
  primary: 'btn-primary font-medium',
  ghost: 'btn-ghost font-medium',
  accent: 'bg-accent text-ink font-semibold hover:bg-accent-deep transition-all',
  invert: 'bg-paper text-ink font-medium hover:bg-vellum transition-all',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center gap-2',
        sizes[size],
        variants[variant],
        'disabled:opacity-50 disabled:cursor-not-allowed',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
