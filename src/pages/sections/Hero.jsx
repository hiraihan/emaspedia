import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Calculator, MapPin, TrendingUp } from 'lucide-react'
import storefront from '../../assets/storefront-interior.jpg'
import { useSiteData } from '../../context/SiteDataContext'
import { formatPercent, rupiah } from '../../utils/format'
import CmsIcon, { CmsButton, CmsLink } from '../../components/ui/CmsIcon'

const LEGACY_SEEDED_HERO_IMAGE = '/assets/images/hero_gold_atelier_1797324171065.jpg'
const UNSAFE_IMAGE_SCHEME_RE = /^(?:javascript|vbscript|data\s*:\s*text\/html):/i

function resolveHeroImage(customImageUrl, liveHeroImage, fallback) {
  const safe = (url) => {
    const trimmed = String(url ?? '').trim()
    if (!trimmed || UNSAFE_IMAGE_SCHEME_RE.test(trimmed)) return ''
    return trimmed
  }
  const fromCustomization = safe(customImageUrl)
  if (fromCustomization) return fromCustomization
  const fromHero = safe(liveHeroImage)
  if (fromHero && fromHero !== LEGACY_SEEDED_HERO_IMAGE) return fromHero
  return fallback
}

function splitHeadline(text) {
  const raw = String(text ?? '').trim()
  const nlIndex = raw.indexOf('\n')
  if (nlIndex > 0) {
    return [raw.slice(0, nlIndex).trim(), raw.slice(nlIndex + 1).trim()]
  }
  const commaIndex = raw.indexOf(',')
  if (commaIndex > 0 && commaIndex < raw.length - 1) {
    return [raw.slice(0, commaIndex + 1).trim(), raw.slice(commaIndex + 1).trim()]
  }
  return [raw, '']
}

export default function Hero() {
  const { hero, brand, gold, priceForWeight, customization, fillTokens } = useSiteData()
  const reduceMotion = useReducedMotion()
  const [headlinePrimary, headlineAccent] = splitHeadline(hero.headline)
  const heroCfg = customization.home.hero

  const kickerText = fillTokens(heroCfg.kicker).trim() || brand.tagline
  const heroImageSrc = resolveHeroImage(heroCfg.imageUrl, hero.heroImage, storefront)
  const heroImageAlt = fillTokens(heroCfg.imageAlt)
  const visibleStats = (heroCfg.miniStats ?? []).filter((stat) => stat && stat.enabled !== false)
  const visibleBadges = (heroCfg.badges ?? []).filter((badge) => badge && badge.enabled !== false)
  const tertiaryCtaLabel = fillTokens(heroCfg.tertiaryCtaLabel ?? 'Cek Lokasi Terdekat Kami').trim()

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  }

  const containerDelayed = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section className="relative overflow-hidden bg-canvas lg:min-h-[100svh]">
      {/* Foto toko full-bleed (desktop), digeser ke kanan agar fasad tidak tertutup teks */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <img
          src={heroImageSrc}
          alt=""
          className="absolute top-1/2 left-[72vw] h-full max-h-[1100px] w-auto max-w-none -translate-x-[48.5%] -translate-y-1/2 object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-canvas/15" />
        <div className="absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-canvas via-canvas/75 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-[64%] bg-gradient-to-r from-canvas via-canvas/95 via-60% to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-canvas via-canvas/80 to-transparent" />
      </div>

      <div className="container-lux relative pt-28 pb-12 sm:pb-14 lg:flex lg:min-h-[100svh] lg:flex-col lg:pt-28 lg:pb-10">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : 'hidden'}
          animate="show"
          className="max-w-3xl"
        >
          <motion.p variants={item} className="kicker">
            {kickerText}
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-5 text-balance font-serif text-[clamp(1.95rem,3.9vw,3.5rem)] leading-[1.06] tracking-[-0.04em] text-fg lg:text-[clamp(2.15rem,3.4vw,3.3rem)]"
          >
            {headlinePrimary}
            {headlineAccent ? (
              <span className="gold-text mt-1 block italic">{headlineAccent}</span>
            ) : null}
          </motion.h1>
        </motion.div>

        <div className="relative mt-5 -mx-6 h-[230px] overflow-hidden sm:-mx-8 sm:h-[320px] lg:hidden">
          <img
            src={heroImageSrc}
            alt={heroImageAlt}
            className="h-full w-full object-cover object-[center_42%]"
            fetchPriority="high"
          />
          <div
            className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-canvas via-canvas/75 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas via-canvas/85 to-transparent"
            aria-hidden="true"
          />
        </div>

        <motion.div
          variants={containerDelayed}
          initial={reduceMotion ? false : 'hidden'}
          animate="show"
          className="grid grid-cols-1 gap-8 pt-9 lg:mt-auto lg:grid-cols-[minmax(0,550px)_1fr] lg:items-end lg:pt-12 xl:grid-cols-[minmax(0,640px)_1fr]"
        >
          <div>
            <motion.p
              variants={item}
              className="max-w-[46ch] text-[14.5px] leading-[1.85] text-fg-secondary sm:text-[15px] lg:max-w-[42ch]"
            >
              {hero.subheadline}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <CmsButton
                href={heroCfg.primaryCtaHref}
                fallbackHref="/harga-emas"
                size="lg"
                iconRight={ArrowRight}
                className="w-full sm:w-auto"
              >
                {hero.primaryCtaLabel}
              </CmsButton>
              <CmsButton
                href={heroCfg.secondaryCtaHref}
                fallbackHref="/kalkulator"
                size="lg"
                variant="ghost"
                icon={Calculator}
                className="w-full sm:w-auto"
              >
                {hero.secondaryCtaLabel}
              </CmsButton>
              {tertiaryCtaLabel ? (
                <CmsButton
                  href={heroCfg.tertiaryCtaHref}
                  fallbackHref="/lokasi-cabang"
                  size="lg"
                  variant="ghost"
                  icon={MapPin}
                  className="w-full sm:w-auto"
                >
                  {tertiaryCtaLabel}
                </CmsButton>
              ) : null}
            </motion.div>

            {visibleStats.length > 0 ? (
              <motion.div
                variants={item}
                className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-6"
              >
                {visibleStats.map((stat, index) => (
                  <div
                    key={stat.id || `${stat.label}-${index}`}
                    className="flex min-w-0 items-start gap-2.5 sm:gap-3"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent-border bg-accent-soft text-accent-ink sm:h-10 sm:w-10">
                      <CmsIcon
                        name={stat.icon}
                        className="h-5.5 w-5.5 sm:h-6 sm:w-6"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="font-sans text-[15px] leading-tight font-semibold break-words text-fg sm:text-[16px]">
                        {fillTokens(stat.value)}
                      </p>
                      <p className="mt-1.5 font-mono text-[10.5px] leading-[1.45] tracking-[0.05em] text-fg-muted uppercase sm:text-[11px]">
                        {fillTokens(stat.label)}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : null}

            {visibleBadges.length > 0 ? (
              <motion.div
                variants={item}
                className="mt-6 flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.06em] uppercase"
              >
                {visibleBadges.map((badge, index) => (
                  <span
                    key={badge.id || `${badge.label}-${index}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-secondary-border bg-secondary-soft px-3 py-1 font-medium text-secondary-ink"
                  >
                    <CmsIcon
                      name={badge.icon}
                      className="h-3.5 w-3.5 text-secondary"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    {fillTokens(badge.label)}
                  </span>
                ))}
              </motion.div>
            ) : null}
          </div>

          {heroCfg.showPriceCard !== false ? (
            <motion.div variants={item} className="hidden justify-self-end lg:block">
              <div className="glass flex items-center gap-6 rounded-xl border-t-2 border-t-card-top-accent px-5 py-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.1em] text-fg-muted uppercase">
                    {fillTokens(heroCfg.priceCardLabel)}
                  </p>
                  <p className="nums mt-1.5 font-serif text-[1.6rem] leading-none text-fg">
                    {rupiah(priceForWeight(1))}
                  </p>
                </div>
                <span className="h-10 w-px bg-edge-strong" aria-hidden="true" />
                <div className="flex flex-col items-start gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[11.5px] font-medium ${
                      gold.dayChangePct < 0 ? 'text-danger' : 'text-positive'
                    }`}
                  >
                    <TrendingUp className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    {formatPercent(gold.dayChangePct)}
                  </span>
                  <CmsLink
                    href={heroCfg.priceCardLinkHref}
                    fallbackHref="/harga-emas"
                    className="group inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.06em] text-fg-secondary uppercase transition hover:text-accent-ink"
                  >
                    {fillTokens(heroCfg.priceCardLinkLabel)}
                    <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" aria-hidden="true" />
                  </CmsLink>
                </div>
              </div>
            </motion.div>
          ) : null}
        </motion.div>
      </div>
    </section>
  )
}
