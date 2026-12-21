import { useSiteData } from '../../context/SiteDataContext'
import CmsIcon from '../../components/ui/CmsIcon'
import Reveal from '../../components/ui/Reveal'
import StatCounter from '../../components/ui/StatCounter'

const NUMERIC_RE = /^-?\d+(?:\.\d+)?$/

const STAT_ICON_BY_ID = {
  'trust-experience': 'Award',
  'trust-xrf': 'ScanLine',
  'trust-no-cert': 'HandCoins',
  'trust-branches': 'MapPin',
}

const STAT_ICON_BY_LABEL = [
  [/tahun|pengalaman/i, 'Award'],
  [/xrf|kadar/i, 'ScanLine'],
  [/tanpa surat|surat/i, 'HandCoins'],
  [/cabang/i, 'MapPin'],
]

function resolveStatIcon(stat) {
  if (stat?.icon) return stat.icon
  if (stat?.id && STAT_ICON_BY_ID[stat.id]) return STAT_ICON_BY_ID[stat.id]
  const label = String(stat?.label ?? '')
  return STAT_ICON_BY_LABEL.find(([pattern]) => pattern.test(label))?.[1] ?? 'Sparkles'
}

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
                  className={`group flex h-full min-w-0 flex-col lg:px-8 ${
                    index !== 0 ? 'lg:border-l lg:border-edge' : 'lg:pl-0'
                  } ${index !== stats.length - 1 ? 'lg:pr-8' : 'lg:pr-0'}`}
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-accent-border bg-accent-soft text-accent-ink transition-colors duration-300 group-hover:border-accent">
                    <CmsIcon
                      name={resolveStatIcon(stat)}
                      className="h-4.5 w-4.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <p className="nums mt-5 font-serif text-[2.4rem] leading-none text-fg sm:text-[3.1rem] lg:text-[3.6rem]">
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
