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
            className="mb-8 flex items-center gap-2.5 font-mono text-[11.5px] tracking-[0.12em] text-muted uppercase"
          >
            <Link to="/" className="transition-colors hover:text-gold-light">
              Beranda
            </Link>
            <span className="h-1 w-1 rounded-full bg-gold/70" aria-hidden="true" />
            <span className="text-white/90">{current}</span>
          </nav>

          {eyebrow ? <p className="kicker">{eyebrow}</p> : null}

          <h1 className="mt-6 max-w-5xl text-balance font-serif text-[1.95rem] leading-[1.08] tracking-[-0.04em] text-white sm:text-[3.1rem] lg:text-[3.9rem]">
            {title}
          </h1>

          {description ? (
            <p className="mt-6 max-w-[50ch] text-[15px] leading-[1.8] text-muted">{description}</p>
          ) : null}

          {children ? (
            <div className="mt-9 flex w-full flex-col items-center justify-center">{children}</div>
          ) : null}
        </Reveal>
      </div>
    </section>
  )
}
