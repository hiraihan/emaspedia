import { ArrowRight, Info, ScanLine } from 'lucide-react'
import GoldCalculator from '../components/calculator/GoldCalculator'
import CmsIcon, { CmsButton, CmsSplitHeading } from '../components/ui/CmsIcon'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import { useSiteData } from '../context/SiteDataContext'
import { rupiah } from '../utils/format'

export default function CalculatorPage() {
  const { gold, bullionBars, jewelryKarats, customization, fillTokens } = useSiteData()
  const pageCfg = customization.pages.calculator
  const heroCfg = pageCfg.hero
  const visiblePills = (heroCfg.pills ?? []).filter((pill) => pill && pill.enabled !== false)
  const visibleSteps = (pageCfg.steps ?? []).filter((step) => step && step.enabled !== false)
  const noteTitle = fillTokens(pageCfg.noteTitle)
  const noteBody = fillTokens(pageCfg.noteBody)
  const sidebarCtaLabel = fillTokens(pageCfg.sidebarCtaLabel)
  const appraisal = pageCfg.appraisalCta
  const appraisalTitle = fillTokens(appraisal.title)
  const appraisalDesc = fillTokens(appraisal.description)
  const appraisalCtaLabel = fillTokens(appraisal.ctaLabel)

  const k24 = jewelryKarats.find((item) => item.karat === 24) ?? jewelryKarats[0]
  const k22 = jewelryKarats.find((item) => item.karat === 22) ?? jewelryKarats[0]
  const k18 = jewelryKarats.find((item) => item.karat === 18) ?? jewelryKarats[0]

  const priceGuide = [
    { group: 'Logam Mulia', variant: bullionBars[0]?.label ?? 'Antam 2026', price: bullionBars[0]?.pricePerGram ?? gold.buybackPerGram },
    { group: 'Perhiasan', variant: 'Kadar 24K', price: k24?.pricePerGram ?? 0 },
    { group: 'Perhiasan', variant: 'Kadar 22K', price: k22?.pricePerGram ?? 0 },
    { group: 'Perhiasan', variant: 'Kadar 18K', price: k18?.pricePerGram ?? 0 },
  ]
  return (
    <>
      <PageHero
        eyebrow={fillTokens(heroCfg.eyebrow)}
        current={fillTokens(heroCfg.breadcrumb)}
        title={
          <CmsSplitHeading
            title={fillTokens(heroCfg.title)}
            titleAccent={fillTokens(heroCfg.titleAccent)}
          />
        }
        description={fillTokens(heroCfg.description)}
      >
        {visiblePills.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-3">
            {visiblePills.map((pill, index) => {
              const isSecondary = index % 2 === 1
              return (
                <span
                  key={pill.id || `${pill.label}-${index}`}
                  className={
                    isSecondary
                      ? 'inline-flex items-center gap-2 rounded-full border border-secondary-border bg-secondary-soft px-4 py-2 font-mono text-[11.5px] font-medium tracking-[0.04em] text-secondary-ink'
                      : 'inline-flex items-center gap-2 rounded-full border border-edge bg-surface-elevated px-4 py-2 font-mono text-[11.5px] tracking-[0.04em] text-fg-muted'
                  }
                >
                  <CmsIcon
                    name={pill.icon}
                    className={`h-3.5 w-3.5 ${isSecondary ? 'text-secondary' : 'text-accent'}`}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  {fillTokens(pill.label)}
                </span>
              )
            })}
          </div>
        ) : null}
      </PageHero>

      <section className="section-pad relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-20 left-[-10%] h-96 w-96 rounded-full bg-accent/[0.08] blur-[130px]"
          aria-hidden="true"
        />
        <div className="container-lux relative grid items-start gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <Reveal>
            <GoldCalculator />
          </Reveal>

          <div className="space-y-4 lg:sticky lg:top-28">
            {visibleSteps.length > 0 ? (
              <Reveal delay={0.08}>
                <div className="card-lux rounded-2xl border-t-2 border-t-card-top-accent p-5">
                  <h3 className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">
                    {fillTokens(pageCfg.guideTitle)}
                  </h3>
                  <ol className="mt-4 space-y-4">
                    {visibleSteps.map((step, index) => (
                      <li key={step.id || `${step.title}-${index}`} className="flex gap-3">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent-border bg-accent-soft font-mono text-[11px] font-semibold text-accent-ink">
                          {index + 1}
                        </span>
                        <div>
                          <p className="text-[13.5px] font-medium text-fg">{fillTokens(step.title)}</p>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
                            {fillTokens(step.description)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            ) : null}

            <Reveal delay={0.14}>
              <div className="card-lux rounded-2xl p-5">
                <h3 className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">
                  {fillTokens(pageCfg.priceGuideTitle)}
                </h3>
                <div className="mt-4 space-y-2.5">
                  {priceGuide.map((item) => (
                    <div
                      key={`${item.group}-${item.variant}`}
                      className="flex items-center justify-between gap-3 border-b border-edge-subtle pb-2.5 last:border-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-fg">{item.group}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-fg-muted">{item.variant}</p>
                      </div>
                      <span className="shrink-0 font-mono text-[12px] font-semibold text-accent-ink">{rupiah(item.price)}</span>
                    </div>
                  ))}
                </div>
                {fillTokens(pageCfg.priceGuideFootnote) ? (
                  <p className="mt-3 font-mono text-[11px] leading-relaxed text-fg-faint">
                    {fillTokens(pageCfg.priceGuideFootnote)}
                  </p>
                ) : null}
              </div>
            </Reveal>

            {noteTitle || noteBody ? (
              <Reveal delay={0.2}>
                <div className="rounded-xl border border-edge bg-surface p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.1em] text-accent-ink uppercase">
                    <Info className="h-3.5 w-3.5 text-accent" strokeWidth={1.6} aria-hidden="true" />
                    {noteTitle}
                  </div>
                  {noteBody ? (
                    <p className="mt-3 text-[12.5px] leading-relaxed text-fg-muted">{noteBody}</p>
                  ) : null}
                </div>
              </Reveal>
            ) : null}

            {sidebarCtaLabel ? (
              <Reveal delay={0.26}>
                <CmsButton
                  href={pageCfg.sidebarCtaHref}
                  fallbackHref="/harga-emas"
                  variant="outline"
                  fullWidth
                  size="sm"
                  iconRight={ArrowRight}
                >
                  {sidebarCtaLabel}
                </CmsButton>
              </Reveal>
            ) : null}
          </div>
        </div>

        {appraisalTitle || appraisalDesc || appraisalCtaLabel ? (
          <div className="container-lux relative mt-12">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-accent-border border-t-2 border-t-card-top-accent bg-surface-elevated p-7 sm:p-9">
                <div className="pointer-events-none absolute inset-0 bg-accent-soft/45" aria-hidden="true" />
                <div className="grid-lines absolute inset-0 opacity-30" aria-hidden="true" />
                <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-accent-border bg-accent-soft text-accent-ink">
                      <CmsIcon
                        name={appraisal.icon}
                        fallback={ScanLine}
                        className="h-5 w-5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      {appraisalTitle ? (
                        <h2 className="font-serif text-[1.7rem] leading-tight text-fg sm:text-[1.9rem]">
                          {appraisalTitle}
                        </h2>
                      ) : null}
                      {appraisalDesc ? (
                        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-fg-muted">
                          {appraisalDesc}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  {appraisalCtaLabel ? (
                    <CmsButton
                      href={appraisal.ctaHref}
                      fallbackHref="/lokasi-cabang"
                      variant="outline"
                      iconRight={ArrowRight}
                      className="shrink-0"
                    >
                      {appraisalCtaLabel}
                    </CmsButton>
                  ) : null}
                </div>
              </div>
            </Reveal>
          </div>
        ) : null}
      </section>
    </>
  )
}
