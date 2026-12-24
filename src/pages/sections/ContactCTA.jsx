import { ArrowRight } from 'lucide-react'
import goldDetail from '../../assets/gold-detail.jpg'
import { useSiteData } from '../../context/SiteDataContext'
import Button from '../../components/ui/Button'
import { CmsButton, CmsSplitHeading } from '../../components/ui/CmsIcon'
import Reveal from '../../components/ui/Reveal'
import WhatsAppIcon from '../../components/ui/WhatsAppIcon'

const UNSAFE_IMAGE_SCHEME_RE = /^(?:javascript|vbscript|data\s*:\s*text\/html):/i

function resolveImageUrl(customUrl, fallback) {
  const trimmed = String(customUrl ?? '').trim()
  if (!trimmed || UNSAFE_IMAGE_SCHEME_RE.test(trimmed)) return fallback
  return trimmed
}

export default function ContactCTA() {
  const { contactInfo, customization, fillTokens } = useSiteData()
  const cfg = customization.home.contactCta
  const bgImageSrc = resolveImageUrl(cfg.imageUrl, goldDetail)
  const eyebrowText = fillTokens(cfg.eyebrow)
  const primaryCtaLabel = fillTokens(cfg.primaryCtaLabel)
  const showPhoneCta = cfg.showPhoneCta !== false
  const visibleAssurances = (cfg.assurances ?? []).filter((item) => item && item.enabled !== false)

  return (
    <section className="relative pb-20 pt-4 md:pb-24">
      <div className="container-lux">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-brand-panel-edge bg-brand-panel">
            <img
              src={bgImageSrc}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-brand-panel/80" aria-hidden="true" />
            <div
              className="absolute inset-0 bg-gradient-to-b from-brand-panel/50 via-brand-panel/70 to-brand-panel/92"
              aria-hidden="true"
            />

            <div className="relative flex min-h-[480px] flex-col items-center justify-center px-6 py-20 text-center md:min-h-[540px] md:py-24">
              {eyebrowText ? (
                <p className="inline-flex items-center gap-2.5 font-mono text-[11.5px] font-medium tracking-[0.14em] text-brand-panel-accent uppercase">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-brand-panel-accent ring-4 ring-brand-panel-accent/20"
                    aria-hidden="true"
                  />
                  {eyebrowText}
                </p>
              ) : null}
              <h2 className="mt-6 max-w-3xl text-balance font-serif text-[2.1rem] leading-[1.07] tracking-[-0.04em] text-brand-panel-fg sm:text-[2.85rem] lg:text-[3.5rem]">
                <CmsSplitHeading
                  title={fillTokens(cfg.title)}
                  titleAccent={fillTokens(cfg.titleAccent)}
                  accentBlock
                  accentClassName="block italic text-brand-panel-accent"
                />
              </h2>
              <p className="mt-5 max-w-[46ch] text-[14.5px] leading-[1.85] text-brand-panel-muted sm:text-[15px]">
                {fillTokens(cfg.description)}
              </p>

              {primaryCtaLabel || showPhoneCta ? (
                <div className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
                  {primaryCtaLabel ? (
                    <CmsButton
                      href={cfg.primaryCtaHref}
                      fallbackHref="/kontak"
                      size="lg"
                      iconRight={ArrowRight}
                      className="w-full ring-1 ring-brand-panel-fg/15 sm:w-auto"
                    >
                      {primaryCtaLabel}
                    </CmsButton>
                  ) : null}
                  {showPhoneCta ? (
                    <Button
                      href={`https://wa.me/${contactInfo.whatsappHref}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghostDark"
                      size="lg"
                      icon={WhatsAppIcon}
                      className="w-full sm:w-auto"
                    >
                      WhatsApp {contactInfo.whatsappDisplay}
                    </Button>
                  ) : null}
                </div>
              ) : null}

              {visibleAssurances.length > 0 ? (
                <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.1em] text-brand-panel-muted uppercase">
                  {visibleAssurances.map((item, index) => (
                    <li key={item.id || `${item.label}-${index}`} className="flex items-center gap-5">
                      {index > 0 ? (
                        <span className="h-1 w-1 rounded-full bg-brand-panel-accent/70" aria-hidden="true" />
                      ) : null}
                      {fillTokens(item.label)}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
