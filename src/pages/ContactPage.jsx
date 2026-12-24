import { ArrowUpRight, Clock, Mail, MapPin } from 'lucide-react'
import BranchMap from '../components/branches/BranchMap'
import ContactForm from '../components/contact/ContactForm'
import Button from '../components/ui/Button'
import CmsIcon, { CmsSplitHeading } from '../components/ui/CmsIcon'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SocialLinks from '../components/ui/SocialLinks'
import WhatsAppIcon from '../components/ui/WhatsAppIcon'
import { useSiteData } from '../context/SiteDataContext'

export default function ContactPage() {
  const { contactInfo, branches, customization, fillTokens } = useSiteData()
  const pageCfg = customization.pages.contact
  const heroCfg = pageCfg.hero
  const visiblePills = (heroCfg.pills ?? []).filter((pill) => pill && pill.enabled !== false)
  const mapFootnote = fillTokens(pageCfg.mapFootnote)
  const flagship = branches.find((branch) => branch.isFlagship) ?? branches[0]

  const contactCards = [
    {
      icon: MapPin,
      label: 'Cabang Utama',
      content: contactInfo.address,
      wide: true,
    },
    {
      icon: WhatsAppIcon,
      label: 'WhatsApp',
      content: contactInfo.whatsappDisplay,
      href: `https://wa.me/${contactInfo.whatsappHref}`,
      external: true,
    },
    {
      icon: Mail,
      label: 'Email',
      content: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
    },
    {
      icon: Clock,
      label: 'Jam Operasional',
      content: contactInfo.operationalHours,
      secondary: contactInfo.showroomHours,
      wide: true,
    },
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
          <div className="flex flex-wrap items-center justify-center gap-3">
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
          className="pointer-events-none absolute top-24 right-[-8%] h-80 w-80 rounded-full bg-accent/[0.08] blur-[120px]"
          aria-hidden="true"
        />
        <div className="container-lux relative grid items-start gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {contactCards.map((card, index) => {
              const Icon = card.icon
              const content = card.href ? (
                <a
                  href={card.href}
                  target={card.external ? '_blank' : undefined}
                  rel={card.external ? 'noopener noreferrer' : undefined}
                  className="transition hover:text-accent-ink"
                >
                  {card.content}
                </a>
              ) : (
                card.content
              )

              return (
                <Reveal
                  key={card.label}
                  delay={index * 0.05}
                  className={card.wide ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''}
                >
                  <div className="card-lux h-full rounded-2xl p-5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent-border bg-accent-soft text-accent-ink">
                      <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-mono text-[11px] font-medium tracking-[0.1em] text-accent-ink uppercase">
                      {card.label}
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-fg">{content}</p>
                    {card.secondary ? (
                      <p className="mt-1 text-[12px] text-fg-muted">{card.secondary}</p>
                    ) : null}
                  </div>
                </Reveal>
              )
            })}

            <Reveal delay={0.25} className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
              <div className="card-lux flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
                <div>
                  <p className="font-mono text-[11px] font-medium tracking-[0.1em] text-accent-ink uppercase">
                    {fillTokens(pageCfg.socialTitle)}
                  </p>
                  <p className="mt-1.5 text-[13px] text-fg-muted">{fillTokens(pageCfg.socialSubtitle)}</p>
                </div>
                <SocialLinks />
              </div>
            </Reveal>

            <Reveal delay={0.3} className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
              <div className="flex items-start gap-3 rounded-2xl border border-accent-border bg-accent-soft p-5">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                <div>
                  <p className="font-serif text-[1.15rem] text-fg">{fillTokens(pageCfg.quickResponseTitle)}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-fg-secondary">
                    {fillTokens(pageCfg.quickResponsePrefix)}{' '}
                    <a
                      href={`https://wa.me/${contactInfo.whatsappHref}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-accent-ink transition hover:text-accent"
                    >
                      {contactInfo.whatsappDisplay}
                    </a>{' '}
                    {fillTokens(pageCfg.quickResponseSuffix)}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <ContactForm />
          </Reveal>
        </div>

        <div className="container-lux relative mt-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-edge">
              <BranchMap
                branch={flagship}
                className="h-[340px] w-full sm:h-[380px]"
              />
              <div className="absolute right-4 bottom-4 left-4 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-sm">
                <div className="glass rounded-xl border-t-2 border-t-card-top-accent p-5">
                  <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">
                    {fillTokens(pageCfg.mapCardEyebrow)}
                  </p>
                  <p className="mt-2 font-serif text-[1.15rem] text-fg">{fillTokens(pageCfg.mapCardTitle)}</p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-fg-muted">{contactInfo.address}</p>
                  <Button
                    href={contactInfo.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    iconRight={ArrowUpRight}
                  >
                    {fillTokens(pageCfg.mapCardCtaLabel)}
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
          {mapFootnote ? (
            <p className="mt-3 text-center text-[11.5px] text-fg-faint">
              {mapFootnote}
            </p>
          ) : null}
        </div>
      </section>
    </>
  )
}
