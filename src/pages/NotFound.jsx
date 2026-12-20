import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CmsButton, CmsLink } from '../components/ui/CmsIcon'
import { useSiteData } from '../context/SiteDataContext'

export default function NotFound() {
  const { customization, fillTokens } = useSiteData()
  const nf = customization.pages.notFound
  const primaryLabel = fillTokens(nf.primaryCtaLabel)
  const secondaryLabel = fillTokens(nf.secondaryCtaLabel)
  const contactPrefix = fillTokens(nf.contactPrefix)
  const contactLinkLabel = fillTokens(nf.contactLinkLabel)
  const contactSuffix = fillTokens(nf.contactSuffix)

  return (
    <section className="relative flex min-h-[82svh] items-center justify-center overflow-hidden px-5 pt-32 pb-20">
      <div className="grid-lines absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.09] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative max-w-2xl text-center">
        <p className="font-mono text-[11.5px] font-medium tracking-[0.14em] text-accent-ink uppercase">
          {fillTokens(nf.eyebrow)}
        </p>
        <p className="gold-text nums mt-5 font-serif text-[7rem] leading-[0.85] sm:text-[9rem]">
          {fillTokens(nf.code)}
        </p>
        <h1 className="mt-7 text-balance font-serif text-[2rem] leading-[1.12] tracking-[-0.035em] text-fg sm:text-[2.6rem]">
          {fillTokens(nf.title)}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-fg-muted">
          {fillTokens(nf.description)}
        </p>

        {primaryLabel || secondaryLabel ? (
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {primaryLabel ? (
              <CmsButton href={nf.primaryCtaHref} fallbackHref="/" icon={ArrowLeft}>
                {primaryLabel}
              </CmsButton>
            ) : null}
            {secondaryLabel ? (
              <CmsButton href={nf.secondaryCtaHref} fallbackHref="/harga-emas" variant="outline" iconRight={ArrowRight}>
                {secondaryLabel}
              </CmsButton>
            ) : null}
          </div>
        ) : null}

        {contactPrefix || contactLinkLabel || contactSuffix ? (
          <p className="mt-10 text-[12px] text-fg-muted">
            {contactPrefix}{' '}
            {contactLinkLabel ? (
              <CmsLink
                href={nf.contactLinkHref}
                fallbackHref="/kontak"
                className="font-medium text-accent-ink underline underline-offset-4 transition hover:text-accent"
              >
                {contactLinkLabel}
              </CmsLink>
            ) : null}{' '}
            {contactSuffix}
          </p>
        ) : null}
      </div>
    </section>
  )
}
