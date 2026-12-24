import { ArrowRight, ArrowUpRight } from 'lucide-react'
import CmsIcon, { CmsButton, CmsLink, CmsSplitHeading } from '../../components/ui/CmsIcon'
import Reveal from '../../components/ui/Reveal'
import { useSiteData } from '../../context/SiteDataContext'

export default function AboutPreview() {
  const { customization, fillTokens } = useSiteData()
  const cfg = customization.home.aboutPreview
  const quoteText = fillTokens(cfg.quote)
  const paragraph1 = fillTokens(cfg.paragraph1)
  const paragraph2 = fillTokens(cfg.paragraph2)
  const visibleValues = (cfg.values ?? []).filter((value) => value && value.enabled !== false)
  const primaryCtaLabel = fillTokens(cfg.primaryCtaLabel)
  const secondaryCtaLabel = fillTokens(cfg.secondaryCtaLabel)

  return (
    <section className="relative overflow-hidden border-b border-edge-subtle bg-surface-inset py-20 md:py-32">
      <div className="grid-lines absolute inset-0 opacity-25" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-lux relative">
        <Reveal className="mx-auto max-w-3xl">
          {quoteText ? (
            <p className="mb-7 border-l-2 border-accent-border pl-5 font-serif text-[1.2rem] leading-snug text-fg italic sm:text-[1.4rem]">
              {quoteText}
            </p>
          ) : null}

          {fillTokens(cfg.eyebrow) ? <p className="kicker">{fillTokens(cfg.eyebrow)}</p> : null}

          <h2 className="mt-5 text-balance font-serif text-[2rem] leading-[1.08] tracking-[-0.035em] text-fg sm:text-[2.6rem] lg:text-[2.9rem]">
            <CmsSplitHeading
              title={fillTokens(cfg.title)}
              titleAccent={fillTokens(cfg.titleAccent)}
              accentBlock
              accentClassName="mt-1 block text-fg-secondary italic"
            />
          </h2>

          {paragraph1 ? (
            <p className="mt-6 text-[14.5px] leading-[1.8] text-fg-secondary sm:text-[15px]">
              {paragraph1}
            </p>
          ) : null}
          {paragraph2 ? (
            <p className="mt-4 text-[14.5px] leading-[1.8] text-fg-muted sm:text-[15px]">
              {paragraph2}
            </p>
          ) : null}

          {visibleValues.length > 0 ? (
            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {visibleValues.map((value, index) => (
                <div key={value.id || `${value.title}-${index}`} className="border-l-2 border-accent-border pl-4">
                  <CmsIcon name={value.icon} className="h-4.5 w-4.5 text-accent-ink" strokeWidth={1.6} aria-hidden="true" />
                  <p className="mt-3 font-serif text-[1.15rem] leading-snug text-fg">{fillTokens(value.title)}</p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-fg-muted">{fillTokens(value.description)}</p>
                </div>
              ))}
            </div>
          ) : null}

          {primaryCtaLabel || secondaryCtaLabel ? (
            <div className="mt-9 flex flex-wrap items-center gap-4">
              {primaryCtaLabel ? (
                <CmsButton href={cfg.primaryCtaHref} fallbackHref="/tentang" variant="outline" iconRight={ArrowRight}>
                  {primaryCtaLabel}
                </CmsButton>
              ) : null}
              {secondaryCtaLabel ? (
                <CmsLink
                  href={cfg.secondaryCtaHref}
                  fallbackHref="/lokasi-cabang"
                  className="group inline-flex items-center gap-1.5 font-mono text-[11.5px] tracking-[0.08em] text-fg-muted uppercase transition hover:text-accent-ink"
                >
                  {secondaryCtaLabel}
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </CmsLink>
              ) : null}
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  )
}
