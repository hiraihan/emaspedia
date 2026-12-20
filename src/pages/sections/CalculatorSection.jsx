import { ArrowRight, Check } from 'lucide-react'
import GoldCalculator from '../../components/calculator/GoldCalculator'
import CmsIcon, { CmsButton, CmsSplitHeading } from '../../components/ui/CmsIcon'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import { useSiteData } from '../../context/SiteDataContext'

export default function CalculatorSection() {
  const { customization, fillTokens } = useSiteData()
  const cfg = customization.home.calculator
  const visiblePoints = (cfg.points ?? []).filter((point) => point && point.enabled !== false)
  const visibleBadges = (cfg.badges ?? []).filter((badge) => badge && badge.enabled !== false)
  const ctaLabel = fillTokens(cfg.ctaLabel)

  return (
    <section className="section-pad relative overflow-hidden border-b border-edge-subtle">
      <div
        className="pointer-events-none absolute top-1/3 left-[-10%] h-96 w-96 rounded-full bg-accent/[0.08] blur-[130px]"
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
              description={fillTokens(cfg.description)}
            />
          </Reveal>

          {ctaLabel ? (
            <Reveal delay={0.12} className="lg:pb-2">
              <CmsButton href={cfg.ctaHref} fallbackHref="/kalkulator" variant="ghost" size="sm" iconRight={ArrowRight}>
                {ctaLabel}
              </CmsButton>
            </Reveal>
          ) : null}
        </div>

        <Reveal delay={0.1} className="mt-10">
          <GoldCalculator />
        </Reveal>

        {visiblePoints.length > 0 ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {visiblePoints.map((point, index) => (
              <Reveal key={point.id || `${point.text}-${index}`} delay={0.05 * index}>
                <div className="flex h-full items-start gap-3 rounded-xl border border-edge bg-surface p-4">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-accent-border bg-accent-soft text-accent-ink">
                    <Check className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <p className="text-[13px] leading-relaxed text-fg-muted">{fillTokens(point.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        ) : null}

        {visibleBadges.length > 0 ? (
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">
            {visibleBadges.map((badge, index) => (
              <span key={badge.id || `${badge.label}-${index}`} className="flex items-center gap-1.5">
                <CmsIcon name={badge.icon} className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {fillTokens(badge.label)}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
