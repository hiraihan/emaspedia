import { ArrowRight, ArrowUpRight } from 'lucide-react'
import brandLogo from '../../assets/logo-brand.webp'
import CmsIcon, { CmsButton, CmsLink, CmsSplitHeading } from '../../components/ui/CmsIcon'
import Reveal from '../../components/ui/Reveal'
import { useSiteData } from '../../context/SiteDataContext'

const UNSAFE_IMAGE_SCHEME_RE = /^(?:javascript|vbscript|data\s*:\s*text\/html):/i

function resolveImageUrl(customUrl, fallback) {
  const trimmed = String(customUrl ?? '').trim()
  if (!trimmed || UNSAFE_IMAGE_SCHEME_RE.test(trimmed)) return fallback
  return trimmed
}

export default function AboutPreview() {
  const { customization, fillTokens } = useSiteData()
  const cfg = customization.home.aboutPreview
  const imageSrc = resolveImageUrl(cfg.imageUrl, brandLogo)
  const quoteText = fillTokens(cfg.quote)
  const paragraph1 = fillTokens(cfg.paragraph1)
  const paragraph2 = fillTokens(cfg.paragraph2)
  const visibleValues = (cfg.values ?? []).filter((value) => value && value.enabled !== false)
  const primaryCtaLabel = fillTokens(cfg.primaryCtaLabel)
  const secondaryCtaLabel = fillTokens(cfg.secondaryCtaLabel)

  return (
    <section className="relative overflow-hidden border-b border-edge-subtle bg-surface-inset py-20 md:py-32">
      <div className="grid-lines absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="container-lux relative grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md lg:mx-0">
          <div className="absolute -top-4 -left-4 h-28 w-28 border-t border-l border-accent-border" aria-hidden="true" />
          <div className="absolute -right-4 -bottom-4 h-28 w-28 border-r border-b border-accent-border" aria-hidden="true" />

          <div
            className="relative overflow-hidden rounded-2xl border border-brand-panel-edge bg-brand-panel"
            style={{
              backgroundImage:
                'radial-gradient(120% 100% at 50% 0%, color-mix(in srgb, var(--theme-brand-panel-accent) 22%, transparent), transparent 60%)',
            }}
          >
            <div className="flex aspect-[4/5] items-center justify-center p-8 sm:p-10">
              <img
                src={imageSrc}
                alt={fillTokens(cfg.imageAlt)}
                className="max-h-full w-full object-contain drop-shadow-2xl transition-transform duration-[2s] hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-panel/85 to-transparent"
              aria-hidden="true"
            />
          </div>

          {quoteText ? (
            <div className="glass relative z-10 mx-4 -mt-10 rounded-xl border-t-2 border-t-card-top-accent p-5 sm:mx-8">
              <p className="text-center font-serif text-[1.35rem] leading-snug text-fg italic sm:text-[1.45rem]">
                {quoteText}
              </p>
            </div>
          ) : null}
        </Reveal>

        <Reveal delay={0.12}>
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
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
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
