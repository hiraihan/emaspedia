import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import xrfAnalyzer from '../../assets/xrf-analyzer.jpg'
import CmsIcon, { CmsLink, CmsSplitHeading } from '../../components/ui/CmsIcon'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import { useSiteData } from '../../context/SiteDataContext'

const UNSAFE_IMAGE_SCHEME_RE = /^(?:javascript|vbscript|data\s*:\s*text\/html):/i

function resolveImageUrl(customUrl, fallback) {
  const trimmed = String(customUrl ?? '').trim()
  if (!trimmed || UNSAFE_IMAGE_SCHEME_RE.test(trimmed)) return fallback
  return trimmed
}

export default function Features() {
  const reduceMotion = useReducedMotion()
  const { customization, fillTokens } = useSiteData()

  const cfg = customization.home.features
  const spotlight = cfg.spotlight
  const spotlightImageSrc = resolveImageUrl(spotlight.imageUrl, xrfAnalyzer)
  const visibleTags = (spotlight.tags ?? []).filter((tag) => tag && tag.enabled !== false)
  const visibleFeatures = (cfg.items ?? []).filter((feature) => feature && feature.enabled !== false)
  const sideFeatures = visibleFeatures.slice(0, 2)
  const bottomFeatures = visibleFeatures.slice(2)

  return (
    <section className="section-pad relative overflow-hidden border-b border-edge-subtle">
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
          {fillTokens(cfg.linkLabel) ? (
            <Reveal delay={0.15} className="shrink-0">
              <CmsLink
                href={cfg.linkHref}
                fallbackHref="/tentang"
                className="group inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[0.1em] text-accent-ink uppercase"
              >
                {fillTokens(cfg.linkLabel)}
                <span className="grid h-8 w-8 place-items-center rounded-full border border-accent-border transition group-hover:border-accent group-hover:bg-accent-soft">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </CmsLink>
            </Reveal>
          ) : null}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-6">
          <Reveal className={sideFeatures.length > 0 ? 'md:col-span-4' : 'md:col-span-6'}>
            <motion.article
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.3 }}
              className="card-lux group relative h-full overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent p-7 sm:p-8"
            >
              <img
                src={spotlightImageSrc}
                alt=""
                className="absolute inset-y-0 right-0 h-full w-1/2 object-cover object-[42%_center] opacity-35 transition-opacity duration-700 group-hover:opacity-50"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/95 via-55% to-transparent" aria-hidden="true" />

              <div className="relative max-w-sm">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-accent-border bg-accent-soft text-accent-ink">
                  <CmsIcon
                    name={spotlight.icon}
                    fallback={BadgeCheck}
                    className="h-6 w-6"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-6 font-serif text-[1.8rem] leading-[1.1] tracking-[-0.03em] text-fg">
                  {fillTokens(spotlight.title)}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-fg-secondary">
                  {fillTokens(spotlight.description)}
                </p>
                {visibleTags.length > 0 ? (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {visibleTags.map((tag, index) => (
                      <span
                        key={tag.id || `${tag.label}-${index}`}
                        className="rounded-full border border-secondary-border bg-secondary-soft px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] text-secondary-ink"
                      >
                        {fillTokens(tag.label)}
                      </span>
                    ))}
                  </div>
                ) : null}
                {fillTokens(spotlight.footerCaption) ? (
                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex -space-x-1">
                      {[0, 1, 2, 3, 4].map((index) => (
                        <span
                          key={index}
                          className="h-5 w-2 rounded-[2px] border border-accent-border bg-gradient-to-b from-accent-bright via-accent to-accent-deep shadow-sm"
                        />
                      ))}
                    </div>
                    <p className="font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">
                      {fillTokens(spotlight.footerCaption)}
                    </p>
                  </div>
                ) : null}
              </div>
            </motion.article>
          </Reveal>

          {sideFeatures.length > 0 ? (
            <div className="md:col-span-2 grid gap-4">
              {sideFeatures.map((feature, index) => (
                <Reveal key={feature.id || `${feature.title}-${index}`} delay={0.05 + index * 0.05}>
                  <motion.article
                    whileHover={reduceMotion ? undefined : { y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="card-lux group flex h-full flex-col rounded-2xl p-6 transition-colors duration-300 hover:border-accent-border"
                  >
                    <div className="flex items-start justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-edge bg-surface-inset text-accent-ink transition-colors duration-300 group-hover:border-accent-border group-hover:bg-accent-soft">
                        <CmsIcon name={feature.icon} className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.1em] text-fg-faint">
                        {String(index + 2).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-[1.4rem] leading-snug text-fg">
                      {fillTokens(feature.title)}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">
                      {fillTokens(feature.description)}
                    </p>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          ) : null}

          {bottomFeatures.map((feature, index) => (
            <Reveal
              key={feature.id || `${feature.title}-${index + 2}`}
              delay={0.15 + index * 0.05}
              className="md:col-span-2"
            >
              <motion.article
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.3 }}
                className="card-lux group h-full rounded-2xl p-6 transition-colors duration-300 hover:border-accent-border"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-edge bg-surface-inset text-accent-ink transition-colors duration-300 group-hover:border-accent-border group-hover:bg-accent-soft">
                    <CmsIcon name={feature.icon} className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.1em] text-fg-faint">
                    {String(index + 4).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-[1.4rem] leading-snug text-fg">
                  {fillTokens(feature.title)}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">
                  {fillTokens(feature.description)}
                </p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
