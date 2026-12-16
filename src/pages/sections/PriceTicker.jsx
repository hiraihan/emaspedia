import { TrendingUp } from 'lucide-react'
import { gold, weightPrices } from '../../data/gold'
import { formatGram, formatPercent, rupiah } from '../../utils/format'

const tickerItems = weightPrices.filter((item) =>
  [1, 2, 5, 10, 25, 100, 1000].includes(item.weight),
)

export default function PriceTicker() {
  const items = [...tickerItems, ...tickerItems]

  return (
    <div className="marquee-wrap relative overflow-hidden border-y border-white/[0.07] bg-deep py-3.5">
      <div className="mask-fade-x flex w-full overflow-hidden">
        <div className="animation-marquee flex w-max shrink-0 items-center">
          {items.map((item, index) => (
            <div
              key={`${item.weight}-${index}`}
              className="flex items-center gap-3.5 px-6 whitespace-nowrap"
              aria-hidden={index >= tickerItems.length}
            >
              <span className="font-mono text-[8px] font-medium tracking-[0.14em] text-muted/45 uppercase">
                Emas {formatGram(item.weight)}
              </span>
              <span className="nums font-mono text-[11px] font-medium text-white/85">{rupiah(item.sell)}</span>
              <span className="inline-flex items-center gap-0.5 font-mono text-[9px] text-gold-light/80">
                <TrendingUp className="h-2.5 w-2.5" strokeWidth={2} aria-hidden="true" />
                {formatPercent(item.changePct)}
              </span>
              <span className="ml-2 h-1 w-1 rounded-full bg-gold/30" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center border-r border-white/[0.07] bg-deep px-4 sm:px-5">
        <span className="flex items-center gap-2 font-mono text-[8px] font-medium tracking-[0.14em] text-gold uppercase">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
          Pasar Hari Ini
        </span>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-deep to-transparent" />

      <span className="sr-only">
        Ringkasan harga emas simulasi per {gold.updatedAt}. Harga emas 1 gram {rupiah(gold.sellPerGram)}.
      </span>
    </div>
  )
}
