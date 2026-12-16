import { useState } from 'react'
import { ArrowUpRight, ShieldCheck, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buybackForWeight, gold, priceForWeight, weightOptions, weightPrices } from '../../data/gold'
import { formatGram, formatPercent, rupiah } from '../../utils/format'

export default function GoldPriceCard({ className = '', initialWeight = 1, showWeights = true }) {
  const [weight, setWeight] = useState(initialWeight)
  const selected = weightPrices.find((item) => item.weight === weight) ?? weightPrices[1]
  const sell = priceForWeight(weight)
  const buyback = buybackForWeight(weight)

  return (
    <div className={`card-lux relative overflow-hidden rounded-2xl p-6 sm:p-7 ${className}`}>
      <div className="gold-bg absolute inset-x-0 top-0 h-px opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 -right-16 h-48 w-48 rounded-full bg-gold/[0.08] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/[0.05] px-3 py-1.5 font-mono text-[8.5px] tracking-[0.12em] text-gold-light uppercase">
          <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
          {gold.label}
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[8.5px] tracking-[0.06em] text-muted/60">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
          {gold.updatedTime}
        </span>
      </div>

      <div className="relative mt-8">
        <p className="font-mono text-[8.5px] tracking-[0.14em] text-muted/60 uppercase">
          Harga beli · {formatGram(weight)}
        </p>
        <div className="mt-2 flex flex-wrap items-end gap-x-3 gap-y-2">
          <p className="nums font-serif text-[2.5rem] leading-none text-white sm:text-[3rem]">
            {rupiah(sell)}
          </p>
          <span className="mb-1 inline-flex items-center gap-1 rounded-full border border-gold/20 bg-gold/[0.07] px-2.5 py-1 text-[10px] font-medium text-gold-light">
            <TrendingUp className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            {formatPercent(selected.changePct)}
          </span>
        </div>
        <p className="mt-2 text-[10px] text-muted/60">Estimasi hari ini · harga simulasi</p>
      </div>

      <div className="relative mt-7 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
          <p className="font-mono text-[8px] tracking-[0.12em] text-muted/55 uppercase">Harga buyback</p>
          <p className="nums mt-1.5 font-serif text-[1.15rem] text-gold-light">{rupiah(buyback)}</p>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
          <p className="font-mono text-[8px] tracking-[0.12em] text-muted/55 uppercase">Per gram (24K)</p>
          <p className="nums mt-1.5 font-serif text-[1.15rem] text-white">{rupiah(gold.sellPerGram)}</p>
        </div>
      </div>

      {showWeights ? (
        <div className="relative mt-7">
          <div className="mb-2.5 flex items-center justify-between">
            <p className="font-mono text-[8.5px] tracking-[0.12em] text-muted/55 uppercase">Pilih berat</p>
            <p className="font-mono text-[8.5px] text-muted/40">0,5 – 1.000 gram</p>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {weightOptions.slice(0, 10).map((option) => {
              const isActive = option === weight
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setWeight(option)}
                  aria-pressed={isActive}
                  className={`rounded-lg border px-1 py-2.5 text-[10px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'gold-bg border-gold text-ink shadow-[0_6px_18px_-8px_rgba(212,175,55,0.8)]'
                      : 'border-white/[0.08] bg-white/[0.02] text-muted hover:border-gold/40 hover:text-gold-light'
                  }`}
                >
                  {formatGram(option)}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      <div className="relative mt-6 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
        <p className="flex items-center gap-1.5 font-mono text-[8.5px] text-muted/55">
          <ShieldCheck className="h-3.5 w-3.5 text-gold/70" strokeWidth={1.7} aria-hidden="true" />
          Bersertifikat · 99,99%
        </p>
        <Link
          to="/harga-emas"
          className="group inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.06em] text-gold-light"
        >
          Detail harga
          <ArrowUpRight
            className="h-3 w-3 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  )
}
