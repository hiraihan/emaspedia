import { TrendingUp } from 'lucide-react'
import { useSiteData } from '../../context/SiteDataContext'
import { formatPercent, rupiah } from '../../utils/format'

export default function PriceTicker() {
  const { gold, goldPrices, hero } = useSiteData()

  if (!hero.showLivePriceStrip || goldPrices.length === 0) return null

  const items = [...goldPrices, ...goldPrices]

  return (
    <div className="marquee-wrap relative overflow-hidden border-y border-white/[0.08] bg-deep py-3.5">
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
                <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-muted uppercase">
                  {item.karat}
                </span>
                <span className="nums font-mono text-[12.5px] font-medium text-white">
                  {rupiah(item.sellPrice)}
                </span>
                <span className="nums font-mono text-[11.5px] text-gold-light">
                  Buyback {rupiah(item.buybackPrice)}
                </span>
                {pct !== 0 ? (
                  <span className="inline-flex items-center gap-0.5 font-mono text-[11px] text-gold-light/90">
                    <TrendingUp className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                    {formatPercent(pct)}
                  </span>
                ) : null}
                <span className="ml-2 h-1 w-1 rounded-full bg-gold/40" aria-hidden="true" />
              </div>
            )
          })}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center border-r border-white/[0.08] bg-deep px-4 sm:px-5">
        <span className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-gold uppercase">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
          Harga Hari Ini
        </span>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-deep to-transparent" />

      <span className="sr-only">
        Ringkasan harga emas per {gold.updatedAt}. Harga acuan 1 gram {rupiah(gold.sellPerGram)}.
      </span>
    </div>
  )
}
