import { Link } from 'react-router-dom'

const variants = {
  primary: 'btn-cta text-cta-fg',
  gold: 'btn-gold',
  outline:
    'border border-accent-border bg-transparent text-accent-ink hover:border-accent hover:bg-accent-soft',
  ghost:
    'border border-edge bg-surface-inset/80 text-fg hover:border-edge-strong hover:bg-surface-hover',
  ghostDark:
    'border border-brand-panel-fg/25 bg-brand-panel/50 text-brand-panel-fg hover:border-brand-panel-fg/40 hover:bg-brand-panel/75',
}

const sizes = {
  sm: 'h-9 px-4 text-[11.5px]',
  md: 'h-11 px-5 text-[12.5px]',
  lg: 'h-12 px-6 text-[13.5px]',
}

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconRight: IconRight,
  fullWidth = false,
  ...props
}) {
  const classes = `group relative inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium tracking-[0.01em] whitespace-nowrap transition-all duration-300 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${
    sizes[size] ?? sizes.md
  } ${variants[variant] ?? variants.primary} ${fullWidth ? 'w-full' : ''} ${className}`

  const content = (
    <>
      {Icon ? <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} aria-hidden="true" /> : null}
      <span className="btn-roll">
        <span className="btn-roll-in">{children}</span>
        <span className="btn-roll-out" aria-hidden="true">
          {children}
        </span>
      </span>
      {IconRight ? (
        <IconRight
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
          strokeWidth={1.7}
          aria-hidden="true"
        />
      ) : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  )
}
