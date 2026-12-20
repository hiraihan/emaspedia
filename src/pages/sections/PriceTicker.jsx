import { TrendingDown, TrendingUp } from 'lucide-react'
import { useSiteData } from '../../context/SiteDataContext'
import { formatPercent, rupiah } from '../../utils/format'

export default function PriceTicker() {
  const { gold, goldPrices, hero, customization, fillTokens } = useSiteData()

  if (!hero.showLivePriceStrip || goldPrices.length === 0) return null

  const tickerCfg = customization.home.priceTicker
  const buybackPrefix = fillTokens(tickerCfg.buybackPrefix)
  const badgeLabel = fillTokens(tickerCfg.badgeLabel)
  const items = [...goldPrices, ...goldPrices]

  return (
    <div className="marquee-wrap relative overflow-hidden border-y border-edge bg-surface-inset py-3.5">
      <div className="mask-fade-x flex w-full overflow-hidden">
        <div className="animation-marquee flex w-max shrink-0 items-center">
          {items.map((item, index) => {
            const diff = (item.sellPrice ?? 0) - (item.previousSellPrice ?? item.sellPrice ?? 0)
            const pct = item.previousSellPrice > 0 ? (diff / item.previousSellPrice) * 100 : 0
            return (
              <div
                key={`${item.id}-${index}`}
                className="flex items-center gap-3.5 px-6 whitespace-nowrap"
                aria-hidden={index >= goldPrices.length}
              >
                <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-fg-muted uppercase">
                  {item.karat}
                </span>
                <span className="nums font-mono text-[12.5px] font-semibold text-fg">
                  {rupiah(item.sellPrice)}
                </span>
                <span className="nums font-mono text-[11.5px] font-medium text-accent-ink">
                  {buybackPrefix} {rupiah(item.buybackPrice)}
                </span>
                {pct !== 0 ? (
                  <span
                    className={`inline-flex items-center gap-0.5 font-mono text-[11px] font-medium ${
                      pct > 0 ? 'text-positive' : 'text-danger'
                    }`}
                  >
                    {pct > 0 ? (
                      <TrendingUp className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <TrendingDown className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                    )}
                    {formatPercent(pct)}
                  </span>
                ) : null}
                <span className="ml-2 h-1 w-1 rounded-full bg-accent/45" aria-hidden="true" />
              </div>
            )
          })}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center border-r border-edge bg-surface-inset px-4 sm:px-5">
        <span className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          {badgeLabel}
        </span>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-surface-inset to-transparent" />

      <span className="sr-only">
        Ringkasan harga emas per {gold.updatedAt}. Harga acuan 1 gram {rupiah(gold.sellPerGram)}.
      </span>
    </div>
  )
}
