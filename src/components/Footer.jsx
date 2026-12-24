import { Clock, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataContext'
import Logo from './Logo'
import SocialLinks from './ui/SocialLinks'
import WhatsAppIcon from './ui/WhatsAppIcon'

function classifyHref(rawHref) {
  const href = String(rawHref ?? '').trim()
  if (!href) return null
  const lower = href.toLowerCase()
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('vbscript:') ||
    lower.startsWith('data:text/html')
  ) {
    return null
  }
  if (lower.startsWith('http://') || lower.startsWith('https://') || href.startsWith('//')) {
    return { kind: 'external', href }
  }
  if (lower.startsWith('mailto:') || lower.startsWith('tel:') || href.startsWith('#')) {
    return { kind: 'anchor', href }
  }
  return { kind: 'internal', href: href.startsWith('/') ? href : `/${href}` }
}

function ColumnTitle({ children }) {
  return (
    <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-accent-ink uppercase">
      {children}
    </h3>
  )
}

export default function Footer() {
  const { brand, contactInfo, navLinks, customization, fillTokens } = useSiteData()
  const footer = customization.footer

  const visibleServiceLinks = Array.isArray(footer.serviceLinks)
    ? footer.serviceLinks.filter((link) => link && link.enabled !== false && String(link.label ?? '').trim())
    : []

  const watermarkText = fillTokens(footer.watermarkText ?? '').trim()
  const showWatermark = footer.showWatermark !== false && Boolean(watermarkText)
  const copyrightText = fillTokens(footer.copyrightText ?? '')
  const bottomNote = fillTokens(footer.bottomNote ?? '').trim()

  return (
    <footer className="relative overflow-hidden border-t border-edge bg-surface">
      <div className="topbar-ribbon h-[3px] w-full" aria-hidden="true" />
      <div className="grid-lines absolute inset-0 opacity-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-1/4 h-64 w-96 rounded-full bg-accent/[0.07] blur-[130px]"
        aria-hidden="true"
      />

      <div className="container-lux relative pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_0.7fr_0.9fr_1.1fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-6 max-w-[34ch] text-[13.5px] leading-[1.75] text-fg-muted">
              {brand.description}
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <div>
            <ColumnTitle>{fillTokens(footer.navTitle || 'Navigasi')}</ColumnTitle>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block py-0.5 text-[13.5px] leading-snug text-fg-muted transition-colors hover:text-accent-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnTitle>{fillTokens(footer.servicesTitle || 'Layanan')}</ColumnTitle>
            <ul className="mt-5 space-y-2.5">
              {visibleServiceLinks.map((link, index) => {
                const label = fillTokens(link.label)
                const target = classifyHref(link.href)
                const itemKey = link.id || `${link.label}-${index}`
                return (
                  <li key={itemKey}>
                    {target ? (
                      target.kind === 'internal' ? (
                        <Link
                          to={target.href}
                          className="inline-block py-0.5 text-[13.5px] leading-snug text-fg-muted transition-colors hover:text-accent-ink"
                        >
                          {label}
                        </Link>
                      ) : (
                        <a
                          href={target.href}
                          target={target.kind === 'external' ? '_blank' : undefined}
                          rel={target.kind === 'external' ? 'noopener noreferrer' : undefined}
                          className="inline-block py-0.5 text-[13.5px] leading-snug text-fg-muted transition-colors hover:text-accent-ink"
                        >
                          {label}
                        </a>
                      )
                    ) : (
                      <span className="inline-block py-0.5 text-[13.5px] leading-snug text-fg-muted">
                        {label}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <ColumnTitle>{fillTokens(footer.contactTitle || 'Hubungi Kami')}</ColumnTitle>
            <ul className="mt-5 space-y-3.5 text-[13.5px] text-fg-muted">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.6} aria-hidden="true" />
                <span className="leading-relaxed">{contactInfo.address}</span>
              </li>
              <li>
                <a
                  href={`https://wa.me/${contactInfo.whatsappHref}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 transition hover:text-accent-ink"
                >
                  <WhatsAppIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  <span>
                    <span className="block font-mono text-[10.5px] tracking-[0.1em] text-accent-ink uppercase">
                      WhatsApp
                    </span>
                    {contactInfo.whatsappDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${contactInfo.email}`} className="flex gap-3 transition hover:text-accent-ink">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.6} aria-hidden="true" />
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.6} aria-hidden="true" />
                <span className="leading-relaxed">{contactInfo.operationalHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {showWatermark ? (
          <div className="mask-fade-b mt-14 overflow-hidden select-none sm:mt-16" aria-hidden="true">
            <p className="bg-gradient-to-b from-fg/[0.10] to-transparent bg-clip-text text-center font-serif text-[clamp(52px,14.2vw,210px)] leading-[0.85] font-medium tracking-[-0.055em] text-transparent">
              {watermarkText}
            </p>
          </div>
        ) : null}

        <div
          className={`flex flex-col gap-3 border-t border-edge py-6 text-[12px] text-fg-muted sm:flex-row sm:items-center sm:justify-between ${
            showWatermark ? '' : 'mt-14 sm:mt-16'
          }`}
        >
          <p>{copyrightText}</p>
          {bottomNote ? (
            <p className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {bottomNote}
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
