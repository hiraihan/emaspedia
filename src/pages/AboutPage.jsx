import {
  ArrowRight,
  Award,
  Check,
  Compass,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import brandLogo from '../assets/logo-brand.webp'
import goldDetail from '../assets/gold-detail.jpg'
import xrfAnalyzer from '../assets/xrf-analyzer.jpg'
import CmsIcon, { CmsButton, CmsSplitHeading } from '../components/ui/CmsIcon'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { useSiteData } from '../context/SiteDataContext'
import ContactCTA from './sections/ContactCTA'

const UNSAFE_IMAGE_SCHEME_RE = /^(?:javascript|vbscript|data\s*:\s*text\/html):/i

function resolveImageUrl(customUrl, fallback) {
  const trimmed = String(customUrl ?? '').trim()
  if (!trimmed || UNSAFE_IMAGE_SCHEME_RE.test(trimmed)) return fallback
  return trimmed
}

export default function AboutPage() {
  const { customization, fillTokens } = useSiteData()
  const pageCfg = customization.pages.about
  const heroCfg = pageCfg.hero
  const story = pageCfg.story
  const servicesSection = pageCfg.servicesSection
  const xrfSection = pageCfg.xrfSection
  const visionMission = pageCfg.visionMission
  const valuesSection = pageCfg.valuesSection
  const journey = pageCfg.journey
  const commitment = pageCfg.commitment

  const visibleKpis = (heroCfg.kpis ?? []).filter((kpi) => kpi && kpi.enabled !== false)
  const storyImageSrc = resolveImageUrl(story.imageUrl, brandLogo)
  const storyQuote = fillTokens(story.quote)
  const storyP1 = fillTokens(story.paragraph1)
  const storyP2 = fillTokens(story.paragraph2)
  const storyP3 = fillTokens(story.paragraph3)
  const storyPrimaryLabel = fillTokens(story.primaryCtaLabel)
  const storySecondaryLabel = fillTokens(story.secondaryCtaLabel)

  const visibleServices = (servicesSection.items ?? []).filter((item) => item && item.enabled !== false)
  const visiblePerks = (servicesSection.perks ?? []).filter((perk) => perk && perk.enabled !== false)

  const xrfImageSrc = resolveImageUrl(xrfSection.imageUrl, xrfAnalyzer)
  const xrfOverlayTitle = fillTokens(xrfSection.overlayTitle)
  const xrfOverlayDesc = fillTokens(xrfSection.overlayDescription)
  const visibleXrfPoints = (xrfSection.points ?? []).filter((pt) => pt && pt.enabled !== false)
  const xrfPrimaryLabel = fillTokens(xrfSection.primaryCtaLabel)
  const xrfSecondaryLabel = fillTokens(xrfSection.secondaryCtaLabel)

  const visibleMissions = (visionMission.missions ?? []).filter((item) => item && item.enabled !== false)
  const visibleValues = (valuesSection.items ?? []).filter((item) => item && item.enabled !== false)
  const visibleMilestones = (journey.milestones ?? []).filter((item) => item && item.enabled !== false)
  const journeyPeriod = fillTokens(journey.periodLabel)

  const commitmentImageSrc = resolveImageUrl(commitment.imageUrl, goldDetail)
  const commitmentEyebrow = fillTokens(commitment.eyebrow)
  const commitmentCtaLabel = fillTokens(commitment.ctaLabel)
  const commitmentBadge = fillTokens(commitment.badgeText)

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
        {visibleKpis.length > 0 ? (
          <div className="grid max-w-xl grid-cols-3 gap-6 border-t border-edge pt-6">
            {visibleKpis.map((kpi, index) => (
              <div key={kpi.id || `${kpi.label}-${index}`}>
                <p className="gold-text nums font-serif text-[1.7rem] leading-none sm:text-[2rem]">
                  {fillTokens(kpi.value)}
                </p>
                <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">
                  {fillTokens(kpi.label)}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </PageHero>

      <section className="section-pad relative overflow-hidden">
        <div className="container-lux grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-md lg:mx-0">
            <div className="absolute -top-4 -left-4 h-32 w-32 border-t border-l border-accent-border" aria-hidden="true" />
            <div className="absolute -right-4 -bottom-4 h-32 w-32 border-r border-b border-accent-border" aria-hidden="true" />
            <div
              className="relative overflow-hidden rounded-2xl border border-brand-panel-edge bg-brand-panel"
              style={{
                backgroundImage:
                  'radial-gradient(120% 100% at 50% 0%, color-mix(in srgb, var(--theme-brand-panel-accent) 22%, transparent), transparent 60%)',
              }}
            >
              <div className="flex aspect-[4/5] items-center justify-center p-8 sm:p-10">
                <img
                  src={storyImageSrc}
                  alt={fillTokens(story.imageAlt)}
                  className="max-h-full w-full object-contain drop-shadow-2xl transition-transform duration-[2s] hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-panel/85 to-transparent"
                aria-hidden="true"
              />
            </div>
            {storyQuote ? (
              <div className="glass relative z-10 mx-4 -mt-10 rounded-xl border-t-2 border-t-card-top-accent p-5 sm:mx-8">
                <Award className="h-5 w-5 text-accent-ink" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-3 text-center font-serif text-[1.35rem] leading-snug text-fg italic sm:text-[1.45rem]">
                  {storyQuote}
                </p>
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow={fillTokens(story.eyebrow)}
              title={
                <CmsSplitHeading
                  title={fillTokens(story.title)}
                  titleAccent={fillTokens(story.titleAccent)}
                  brClassName="hidden sm:block"
                />
              }
            />
            {storyP1 ? (
              <p className="mt-6 text-[14.5px] leading-relaxed text-fg-secondary">{storyP1}</p>
            ) : null}
            {storyP2 ? (
              <p className="mt-4 text-[14.5px] leading-relaxed text-fg-muted">{storyP2}</p>
            ) : null}
            {storyP3 ? (
              <p className="mt-4 text-[14.5px] leading-relaxed text-fg-muted">{storyP3}</p>
            ) : null}

            {storyPrimaryLabel || storySecondaryLabel ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {storyPrimaryLabel ? (
                  <CmsButton href={story.primaryCtaHref} fallbackHref="/lokasi-cabang" variant="outline" iconRight={ArrowRight}>
                    {storyPrimaryLabel}
                  </CmsButton>
                ) : null}
                {storySecondaryLabel ? (
                  <CmsButton href={story.secondaryCtaHref} fallbackHref="/kontak" variant="ghost">
                    {storySecondaryLabel}
                  </CmsButton>
                ) : null}
              </div>
            ) : null}
          </Reveal>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden border-t border-edge-subtle">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              eyebrow={fillTokens(servicesSection.eyebrow)}
              title={
                <CmsSplitHeading
                  title={fillTokens(servicesSection.title)}
                  titleAccent={fillTokens(servicesSection.titleAccent)}
                  brClassName="hidden sm:block"
                  breakBeforeAccent
                />
              }
              description={fillTokens(servicesSection.description)}
              className="max-w-2xl"
            />
          </Reveal>

          {visibleServices.length > 0 ? (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visibleServices.map((service, index) => (
                <Reveal key={service.id || `${service.title}-${index}`} delay={index * 0.06}>
                  <div className="card-lux group h-full rounded-2xl p-6 transition-colors duration-300 hover:border-accent-border">
                    <div className="flex items-start justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-edge bg-surface-inset text-accent-ink transition group-hover:border-accent-border group-hover:bg-accent-soft">
                        <CmsIcon name={service.icon} className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.1em] text-fg-faint">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-[1.25rem] leading-snug text-fg">
                      {fillTokens(service.title)}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">
                      {fillTokens(service.description)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : null}

          {visiblePerks.length > 0 ? (
            <Reveal delay={0.1}>
              <div className="mt-4 grid gap-3 rounded-2xl border border-secondary-border bg-secondary-soft px-6 py-5 sm:grid-cols-2 lg:grid-cols-4">
                {visiblePerks.map((perk, index) => (
                  <span
                    key={perk.id || `${perk.text}-${index}`}
                    className="flex items-start gap-2 text-[12.5px] leading-relaxed font-medium text-secondary-ink"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" strokeWidth={2.2} aria-hidden="true" />
                    {fillTokens(perk.text)}
                  </span>
                ))}
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-edge-subtle bg-surface-inset py-20 md:py-28">
        <div className="grid-lines absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="container-lux relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-brand-panel-edge bg-brand-panel">
              <img
                src={xrfImageSrc}
                alt={fillTokens(xrfSection.imageAlt)}
                className="h-[320px] w-full object-cover sm:h-[380px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-panel/88 via-brand-panel/25 to-transparent" aria-hidden="true" />
              {xrfOverlayTitle || xrfOverlayDesc ? (
                <div className="absolute right-5 bottom-5 left-5 flex items-center gap-3 rounded-xl border border-brand-panel-edge bg-brand-panel/85 p-4 text-brand-panel-fg backdrop-blur">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-brand-panel-accent/40 bg-brand-panel-accent/15 text-brand-panel-accent">
                    <ScanLine className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    {xrfOverlayTitle ? (
                      <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand-panel-accent uppercase">
                        {xrfOverlayTitle}
                      </p>
                    ) : null}
                    {xrfOverlayDesc ? (
                      <p className="mt-1 text-[12.5px] leading-relaxed text-brand-panel-fg">
                        {xrfOverlayDesc}
                      </p>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow={fillTokens(xrfSection.eyebrow)}
              title={
                <CmsSplitHeading
                  title={fillTokens(xrfSection.title)}
                  titleAccent={fillTokens(xrfSection.titleAccent)}
                  brClassName="hidden sm:block"
                  breakBeforeAccent
                />
              }
              description={fillTokens(xrfSection.description)}
            />

            {visibleXrfPoints.length > 0 ? (
              <ul className="mt-7 space-y-4">
                {visibleXrfPoints.map((point, index) => (
                  <li key={point.id || `${point.title}-${index}`} className="flex gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-accent-border bg-accent-soft text-accent-ink">
                      <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[14px] font-medium text-fg">{fillTokens(point.title)}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">
                        {fillTokens(point.description)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}

            {xrfPrimaryLabel || xrfSecondaryLabel ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {xrfPrimaryLabel ? (
                  <CmsButton href={xrfSection.primaryCtaHref} fallbackHref="/lokasi-cabang" iconRight={ArrowRight}>
                    {xrfPrimaryLabel}
                  </CmsButton>
                ) : null}
                {xrfSecondaryLabel ? (
                  <CmsButton href={xrfSection.secondaryCtaHref} fallbackHref="/kontak" variant="ghost">
                    {xrfSecondaryLabel}
                  </CmsButton>
                ) : null}
              </div>
            ) : null}
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-edge-subtle bg-surface-inset py-20 md:py-32">
        <div className="grid-lines absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="container-lux relative">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={fillTokens(visionMission.eyebrow)}
              title={fillTokens(visionMission.title)}
              description={fillTokens(visionMission.description)}
              className="max-w-3xl"
            />
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-5xl gap-4 lg:grid-cols-2">
            <Reveal>
              <div className="card-lux relative h-full overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent p-7 sm:p-9">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent-border bg-accent-soft text-accent-ink">
                  <Target className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">
                  {fillTokens(visionMission.visionLabel)}
                </p>
                <p className="mt-3 font-serif text-[1.5rem] leading-[1.35] text-fg sm:text-[1.7rem]">
                  {fillTokens(visionMission.visionText)}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-lux h-full rounded-2xl border-t-2 border-t-card-top-accent p-7 sm:p-9">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent-border bg-accent-soft text-accent-ink">
                  <Compass className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">
                  {fillTokens(visionMission.missionLabel)}
                </p>
                {visibleMissions.length > 0 ? (
                  <ul className="mt-4 space-y-4">
                    {visibleMissions.map((item, index) => (
                      <li key={item.id || `${item.text}-${index}`} className="flex gap-3">
                        <span className="mt-0.5 grid h-5.5 w-5.5 shrink-0 place-items-center rounded-full border border-accent-border bg-accent-soft text-[11px] font-semibold text-accent-ink">
                          {index + 1}
                        </span>
                        <p className="text-[13.5px] leading-relaxed text-fg-muted">{fillTokens(item.text)}</p>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              eyebrow={fillTokens(valuesSection.eyebrow)}
              title={
                <CmsSplitHeading
                  title={fillTokens(valuesSection.title)}
                  titleAccent={fillTokens(valuesSection.titleAccent)}
                  brClassName="hidden sm:block"
                />
              }
              description={fillTokens(valuesSection.description)}
            />
          </Reveal>

          {visibleValues.length > 0 ? (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visibleValues.map((value, index) => (
                <Reveal key={value.id || `${value.title}-${index}`} delay={index * 0.06}>
                  <div className="card-lux group h-full rounded-2xl p-6 transition-colors duration-300 hover:border-accent-border">
                    <div className="flex items-start justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-edge bg-surface-inset text-accent-ink transition group-hover:border-accent-border group-hover:bg-accent-soft">
                        <CmsIcon name={value.icon} className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.1em] text-fg-faint">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-[1.25rem] leading-snug text-fg">
                      {fillTokens(value.title)}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">
                      {fillTokens(value.description)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="relative border-y border-edge-subtle bg-surface-inset py-20 md:py-32">
        <div className="container-lux">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow={fillTokens(journey.eyebrow)}
                  title={
                    <CmsSplitHeading
                      title={fillTokens(journey.title)}
                      titleAccent={fillTokens(journey.titleAccent)}
                    />
                  }
                  description={fillTokens(journey.description)}
                />
                {journeyPeriod ? (
                  <div className="mt-8 flex items-center gap-3">
                    <span className="h-px w-8 bg-accent" aria-hidden="true" />
                    <p className="font-mono text-[11px] tracking-[0.12em] text-fg-muted uppercase">
                      {journeyPeriod}
                    </p>
                  </div>
                ) : null}
              </div>
            </Reveal>

            {visibleMilestones.length > 0 ? (
              <div>
                {visibleMilestones.map((milestone, index) => (
                  <Reveal key={milestone.id || `${milestone.year}-${index}`} delay={index * 0.04}>
                    <div className="relative border-l border-edge-strong pb-9 pl-8 last:pb-0">
                      <span
                        className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-accent-soft"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-[11.5px] font-medium tracking-[0.08em] text-accent-ink">
                        {fillTokens(milestone.year)}
                      </p>
                      <h3 className="mt-2 font-serif text-[1.3rem] leading-snug text-fg">
                        {fillTokens(milestone.title)}
                      </h3>
                      <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-fg-muted">
                        {fillTokens(milestone.description)}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-lux">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-brand-panel-edge bg-brand-panel">
              <img
                src={commitmentImageSrc}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-panel via-brand-panel/88 to-brand-panel/45" aria-hidden="true" />
              <div className="relative flex items-center p-8 sm:p-12 lg:min-h-[420px] lg:p-16">
                <div className="max-w-lg">
                  {commitmentEyebrow ? (
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.1em] text-brand-panel-accent uppercase">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {commitmentEyebrow}
                    </span>
                  ) : null}
                  <h2 className="mt-4 text-balance font-serif text-[1.9rem] leading-[1.12] tracking-[-0.035em] text-brand-panel-fg sm:text-[2.35rem] lg:text-[2.7rem]">
                    <CmsSplitHeading
                      title={fillTokens(commitment.title)}
                      titleAccent={fillTokens(commitment.titleAccent)}
                      accentBlock
                      accentClassName="block text-brand-panel-accent"
                    />
                  </h2>
                  <p className="mt-4 max-w-md text-[14px] leading-relaxed text-brand-panel-muted">
                    {fillTokens(commitment.description)}
                  </p>
                  {commitmentCtaLabel || commitmentBadge ? (
                    <div className="mt-7 flex flex-wrap gap-3">
                      {commitmentCtaLabel ? (
                        <CmsButton
                          href={commitment.ctaHref}
                          fallbackHref="/kontak"
                          iconRight={ArrowRight}
                          className="ring-1 ring-brand-panel-fg/15"
                        >
                          {commitmentCtaLabel}
                        </CmsButton>
                      ) : null}
                      {commitmentBadge ? (
                        <span className="inline-flex items-center gap-2 rounded-full border border-brand-panel-edge bg-brand-panel/75 px-4 py-2.5 text-[11px] font-medium tracking-[0.1em] text-brand-panel-fg uppercase">
                          <ShieldCheck className="h-3.5 w-3.5 text-brand-panel-accent" aria-hidden="true" />
                          {commitmentBadge}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
