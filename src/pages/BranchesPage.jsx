import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import BranchExplorer from '../components/branches/BranchExplorer'
import Button from '../components/ui/Button'
import CmsIcon, { CmsButton, CmsSplitHeading } from '../components/ui/CmsIcon'
import MapPlaceholder from '../components/ui/MapPlaceholder'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { googleMapsUrl, whatsappUrl } from '../data/branches'
import { fillTemplate } from '../data/siteCustomization'
import { useSiteData } from '../context/SiteDataContext'

const DEFAULT_MAP_COORDS = '6°12′S 106°49′E'

function buildBranchWhatsappHref(branch, template, brandName, fillTokens) {
  const baseUrl = whatsappUrl(branch)
  const raw = String(template ?? '').trim()
  if (!raw) return baseUrl
  const text = fillTokens(
    fillTemplate(raw, {
      branchName: branch.name ?? '',
      branchCity: branch.city ?? '',
      branchShortName: branch.shortName || branch.city || '',
      brandName: brandName ?? '',
    }),
  ).trim()
  return text ? `${baseUrl}?text=${encodeURIComponent(text)}` : baseUrl
}

export default function BranchesPage() {
  const { branches, brand, customization, fillTokens } = useSiteData()
  const flagship = branches.find((b) => b.isFlagship) ?? branches[0]
  const pageCfg = customization.pages.branches
  const heroCfg = pageCfg.hero
  const privateVisit = pageCfg.privateVisit
  const servicesSection = pageCfg.servicesSection

  const visiblePills = (heroCfg.pills ?? []).filter((pill) => pill && pill.enabled !== false)
  const visibleChecklist = (privateVisit.checklist ?? []).filter((item) => item && item.enabled !== false)
  const visibleServices = (servicesSection.items ?? []).filter((item) => item && item.enabled !== false)
  const privateVisitCtaLabel = fillTokens(privateVisit.primaryCtaLabel)
  const customMapCoords = fillTokens(pageCfg.mapCoordinates).trim()
  const hasCustomMapCoords = Boolean(customMapCoords && customMapCoords !== DEFAULT_MAP_COORDS)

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
          <div className="flex flex-wrap items-center justify-center gap-3">
            {visiblePills.map((pill, index) => {
              const isSecondary = index % 2 === 0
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
        <div className="container-lux relative">
          <Reveal>
            <BranchExplorer />
          </Reveal>

          {flagship ? (
          <div className="mt-16 grid items-stretch gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-2xl border border-edge">
                <MapPlaceholder className="h-72 w-full sm:h-full sm:min-h-[360px]" />
                {hasCustomMapCoords ? (
                  <span className="pointer-events-none absolute right-4 bottom-3 hidden rounded bg-surface-inset px-1.5 font-mono text-[11px] tracking-[0.12em] text-accent-ink sm:block">
                    {customMapCoords}
                  </span>
                ) : null}
                <div className="absolute top-5 right-5 left-5 flex flex-col gap-3 sm:left-auto sm:w-[260px]">
                  <div className="glass rounded-xl border-t-2 border-t-card-top-accent p-5">
                    <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">
                      {fillTokens(pageCfg.flagshipCardLabel)}
                    </p>
                    <p className="mt-2 font-serif text-[1.15rem] text-fg">{flagship.name}</p>
                    <p className="mt-2 font-mono text-[11.5px] leading-relaxed text-fg-muted">{flagship.address}</p>
                    <a
                      href={googleMapsUrl(flagship)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium tracking-[0.08em] text-accent-ink uppercase transition hover:text-accent"
                    >
                      {fillTokens(pageCfg.flagshipMapsLinkLabel)}
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-lux flex h-full flex-col rounded-2xl border-t-2 border-t-card-top-accent p-6 sm:p-8">
                <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">
                  {fillTokens(privateVisit.eyebrow)}
                </span>
                <h2 className="mt-4 font-serif text-[2rem] leading-[1.1] text-fg sm:text-[2.3rem]">
                  <CmsSplitHeading
                    title={fillTokens(privateVisit.title)}
                    titleAccent={fillTokens(privateVisit.titleAccent)}
                    accentBlock
                    accentClassName="gold-text block"
                  />
                </h2>
                <p className="mt-4 text-[14px] leading-relaxed text-fg-muted">
                  {fillTokens(privateVisit.description)}
                </p>

                {visibleChecklist.length > 0 ? (
                  <ul className="mt-5 space-y-2.5">
                    {visibleChecklist.map((item, index) => (
                      <li
                        key={item.id || `${item.text}-${index}`}
                        className="flex items-center gap-2.5 text-[13.5px] text-fg-secondary"
                      >
                        <Check className="h-3.5 w-3.5 text-accent-ink" strokeWidth={2} aria-hidden="true" />
                        {fillTokens(item.text)}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-auto grid gap-2.5 pt-7">
                  {privateVisitCtaLabel ? (
                    <CmsButton href={privateVisit.primaryCtaHref} fallbackHref="/kontak" fullWidth iconRight={ArrowRight}>
                      {privateVisitCtaLabel}
                    </CmsButton>
                  ) : null}
                  <Button
                    href={buildBranchWhatsappHref(flagship, customization.whatsapp.branchVisit, brand.name, fillTokens)}
                    target="_blank"
                    rel="noreferrer"
                    variant="ghost"
                    fullWidth
                    icon={MessageCircle}
                  >
                    WhatsApp {flagship.whatsapp}
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
          ) : null}

          <div className="mt-16">
            <Reveal>
              <SectionHeading
                eyebrow={fillTokens(servicesSection.eyebrow)}
                title={fillTokens(servicesSection.title)}
                description={fillTokens(servicesSection.description)}
              />
            </Reveal>

            {visibleServices.length > 0 ? (
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {visibleServices.map((service, index) => (
                  <Reveal key={service.id || `${service.title}-${index}`} delay={index * 0.06}>
                    <div className="card-lux h-full rounded-2xl p-6">
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-accent-border bg-accent-soft text-accent-ink">
                        <CmsIcon name={service.icon} className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-serif text-[1.2rem] leading-snug text-fg">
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
          </div>
        </div>
      </section>
    </>
  )
}
