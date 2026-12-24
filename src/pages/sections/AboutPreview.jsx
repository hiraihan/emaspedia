import { ArrowRight, ArrowUpRight } from 'lucide-react'
import CmsIcon, { CmsButton, CmsLink, CmsSplitHeading } from '../../components/ui/CmsIcon'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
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
    <section className="section-pad relative overflow-hidden border-b border-edge-subtle">
      <div
        className="pointer-events-none absolute top-1/3 right-[-10%] h-96 w-96 rounded-full bg-accent/[0.08] blur-[130px]"
        aria-hidden="true"
      />
      <div className="container-lux relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow={fillTokens(cfg.eyebrow)}
              title={
                <CmsSplitHeading
                  title={fillTokens(cfg.title)}
                  titleAccent={fillTokens(cfg.titleAccent)}
                  brClassName="hidden sm:block"
                />
              }
              description={paragraph1}
            />
          </Reveal>

          {primaryCtaLabel || secondaryCtaLabel ? (
            <Reveal delay={0.12} className="flex shrink-0 flex-wrap items-center gap-4 lg:pb-2">
              {primaryCtaLabel ? (
                <CmsButton
                  href={cfg.primaryCtaHref}
                  fallbackHref="/tentang"
                  variant="ghost"
                  size="sm"
                  iconRight={ArrowRight}
                >
                  {primaryCtaLabel}
                </CmsButton>
              ) : null}
              {secondaryCtaLabel ? (
                <CmsLink
                  href={cfg.secondaryCtaHref}
                  fallbackHref="/lokasi-cabang"
                  className="group inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[0.1em] text-accent-ink uppercase"
                >
                  {secondaryCtaLabel}
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-accent-border transition group-hover:border-accent group-hover:bg-accent-soft">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </CmsLink>
              ) : null}
            </Reveal>
          ) : null}
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="card-lux relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent p-6 sm:p-8">
              <div
                className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
                aria-hidden="true"
              />
              {quoteText ? (
                <p className="relative border-l-2 border-accent-border pl-5 font-serif text-[1.35rem] leading-snug text-fg italic sm:text-[1.6rem]">
                  {quoteText}
                </p>
              ) : null}
              {paragraph2 ? (
                <p className="relative mt-6 text-[14px] leading-[1.85] text-fg-muted sm:text-[14.5px]">
                  {paragraph2}
                </p>
              ) : null}
            </div>
          </Reveal>

          {visibleValues.length > 0 ? (
            <div className="grid gap-4">
              {visibleValues.map((value, index) => (
                <Reveal key={value.id || `${value.title}-${index}`} delay={0.05 + index * 0.05}>
                  <div className="card-lux group flex h-full items-start gap-4 rounded-2xl p-5 transition-colors duration-300 hover:border-accent-border sm:p-6">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-edge bg-surface-inset text-accent-ink transition-colors duration-300 group-hover:border-accent-border group-hover:bg-accent-soft">
                      <CmsIcon name={value.icon} className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-[1.3rem] leading-snug text-fg">
                        {fillTokens(value.title)}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-fg-muted">
                        {fillTokens(value.description)}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
