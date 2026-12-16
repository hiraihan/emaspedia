import { Link } from 'react-router-dom'

const variants = {
  primary:
    'gold-bg text-ink shadow-[0_12px_32px_-16px_rgba(212,175,55,0.7)] hover:brightness-[1.04] hover:shadow-[0_16px_40px_-14px_rgba(212,175,55,0.55)]',
  outline:
    'border border-gold/35 text-gold-light hover:border-gold/65 hover:bg-gold/[0.06]',
  ghost:
    'border border-white/10 bg-white/[0.03] text-white/90 hover:border-gold/30 hover:bg-white/[0.06]',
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
