import { useSiteData } from '../../context/SiteDataContext'
import Reveal from '../../components/ui/Reveal'
import StatCounter from '../../components/ui/StatCounter'

const NUMERIC_RE = /^-?\d+(?:\.\d+)?$/

export default function TrustStats() {
  const { customization, fillTokens } = useSiteData()
  const stats = (customization.home.trustStats.items ?? []).filter((item) => item && item.enabled !== false)

  if (stats.length === 0) return null

  return (
    <section className="relative border-b border-edge-subtle">
      <div className="container-lux py-14 md:py-16">
        <Reveal>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-edge pt-10 lg:grid-cols-4 lg:gap-0 lg:pt-12">
            {stats.map((stat, index) => {
              const resolvedValue = fillTokens(stat.value).trim()
              const resolvedSuffix = fillTokens(stat.suffix)
              const isNumeric = NUMERIC_RE.test(resolvedValue)
              const dotIndex = resolvedValue.indexOf('.')
              const decimals = dotIndex >= 0 ? resolvedValue.length - dotIndex - 1 : 0

              return (
                <div
                  key={stat.id || `${stat.label}-${index}`}
                  className={`lg:px-8 ${index !== 0 ? 'lg:border-l lg:border-edge' : 'lg:pl-0'} ${
                    index !== stats.length - 1 ? 'lg:pr-8' : 'lg:pr-0'
                  }`}
                >
                  <p className="nums font-serif text-[2.4rem] leading-none text-fg sm:text-[3.1rem] lg:text-[3.6rem]">
                    {isNumeric ? (
                      <StatCounter
                        value={Number(resolvedValue)}
                        suffix={resolvedSuffix}
                        decimals={decimals}
                        className="gold-text"
                      />
                    ) : (
                      <span className="gold-text">
                        {resolvedValue}
                        {resolvedSuffix}
                      </span>
                    )}
                  </p>
                  <p className="mt-4 font-mono text-[11.5px] font-medium tracking-[0.12em] text-accent-ink uppercase">
                    {fillTokens(stat.label)}
                  </p>
                  <p className="mt-2 max-w-[240px] text-[13.5px] leading-relaxed text-fg-muted">
                    {fillTokens(stat.description)}
                  </p>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
