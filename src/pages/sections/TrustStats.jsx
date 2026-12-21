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
                  className={`group grid h-full min-w-0 grid-cols-[auto_minmax(0,1fr)] content-start items-start gap-x-3 sm:gap-x-4 lg:px-6 xl:px-8 ${
                    index !== 0 ? 'lg:border-l lg:border-edge' : 'lg:pl-0'
                  } ${index !== stats.length - 1 ? 'lg:pr-6 xl:pr-8' : 'lg:pr-0'}`}
                >
                  <span className="row-span-2 grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-accent-border bg-accent-soft text-accent-ink transition-colors duration-300 group-hover:border-accent sm:h-11 sm:w-11 xl:row-span-3">
                    <CmsIcon
                      name={resolveStatIcon(stat)}
                      className="h-5 w-5 sm:h-5.5 sm:w-5.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <p className="nums font-serif text-[2rem] leading-none text-fg sm:text-[2.6rem] lg:text-[2.5rem] xl:text-[3.2rem]">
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
                  <p className="mt-3 font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase sm:text-[11.5px]">
                    {fillTokens(stat.label)}
                  </p>
                  <p className="col-span-2 mt-2 max-w-[280px] text-[13px] leading-relaxed text-fg-muted sm:text-[13.5px] xl:col-span-1 xl:col-start-2 xl:max-w-[240px]">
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
