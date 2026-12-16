import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function PageHero({ eyebrow, title, description, current, children }) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] pt-32 pb-14 md:pt-40 md:pb-20">
      <div className="grid-lines mask-fade-b absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-gold/[0.06] blur-[150px]"
        aria-hidden="true"
      />

      <div className="container-lux relative">
        <Reveal className="flex flex-col items-center text-center">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2.5 font-mono text-[9px] tracking-[0.16em] text-muted/40 uppercase"
          >
            <Link to="/" className="transition-colors hover:text-gold-light">
              Beranda
            </Link>
            <span className="h-0.5 w-0.5 rounded-full bg-gold/50" aria-hidden="true" />
            <span className="text-muted/70">{current}</span>
          </nav>

          {eyebrow ? <p className="kicker">{eyebrow}</p> : null}

          <h1 className="mt-6 max-w-5xl text-balance font-serif text-[1.95rem] leading-[1.08] tracking-[-0.04em] text-white sm:text-[3.1rem] lg:text-[3.9rem]">
            {title}
          </h1>

          {description ? (
            <p className="mt-6 max-w-[48ch] text-[14.5px] leading-[1.8] text-muted/80">{description}</p>
          ) : null}

          {children ? (
            <div className="mt-9 flex w-full flex-col items-center justify-center">{children}</div>
          ) : null}
        </Reveal>
      </div>
    </section>
  )
}
