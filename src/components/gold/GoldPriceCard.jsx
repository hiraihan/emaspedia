import { useMemo, useState } from 'react'
import { ArrowUpRight, Minus, ShieldCheck, TrendingDown, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSiteData } from '../../context/SiteDataContext'
import { formatPercent, rupiah, stripPurityPercent } from '../../utils/format'

export default function GoldPriceCard({ className = '' }) {
  const { gold, goldPrices, isLiveSynced } = useSiteData()
  const [categoryTab, setCategoryTab] = useState('Logam Mulia')
  const [selectedId, setSelectedId] = useState('')

  const categoryItems = useMemo(() => {
    const filtered = goldPrices.filter((item) => item.category === categoryTab)
    return filtered.length > 0 ? filtered : goldPrices
  }, [goldPrices, categoryTab])

  const selected = useMemo(
    () => categoryItems.find((item) => item.id === selectedId) ?? categoryItems[0],
    [categoryItems, selectedId],
  )

  const sell = selected?.sellPrice ?? gold.sellPerGram
  const buyback = selected?.buybackPrice ?? gold.buybackPerGram
  const prevSell = selected?.previousSellPrice ?? sell
  const diff = sell - prevSell
  const pct = prevSell > 0 ? (diff / prevSell) * 100 : 0
  const purityNote = stripPurityPercent(selected?.purityLabel)
  const syncNote = isLiveSynced ? 'Tersinkron dengan dashboard' : 'Acuan per gram'

  return (
    <div className={`card-lux relative overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent p-6 sm:p-7 ${className}`}>
      <div
        className="pointer-events-none absolute -top-24 -right-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-secondary-border bg-secondary-soft px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-secondary-ink uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden="true" />
          {selected?.category ?? 'Logam Mulia'} · {selected?.karat ?? '24K'}
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.04em] text-fg-muted">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          {gold.updatedTime}
        </span>
      </div>

      <div className="relative mt-7">
        <p className="font-mono text-[11px] tracking-[0.12em] text-fg-muted uppercase">
          Harga beli per gram · {selected?.karat ?? '24K'}
        </p>
        <div className="mt-2 flex flex-wrap items-end gap-x-3 gap-y-2">
          <p className="nums font-serif text-[2.35rem] leading-none text-fg sm:text-[2.85rem]">
            {rupiah(sell)}
          </p>
          {diff > 0 ? (
            <span className="mb-1 inline-flex items-center gap-1 rounded-full border border-positive-border bg-positive-soft px-2.5 py-1 text-[12px] font-medium text-positive">
              <TrendingUp className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              {formatPercent(pct)}
            </span>
          ) : diff < 0 ? (
            <span className="mb-1 inline-flex items-center gap-1 rounded-full border border-danger-border bg-danger-soft px-2.5 py-1 text-[12px] font-medium text-danger">
              <TrendingDown className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              {formatPercent(pct)}
            </span>
          ) : (
            <span className="mb-1 inline-flex items-center gap-1 rounded-full border border-edge bg-surface-inset px-2.5 py-1 text-[12px] font-medium text-fg-muted">
              <Minus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              Tetap
            </span>
          )}
        </div>
        <p className="mt-2 text-[12px] text-fg-muted">
          {purityNote ? `${purityNote} · ${syncNote}` : syncNote}
        </p>
      </div>

      <div className="relative mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-edge bg-surface-inset/70 p-4">
          <p className="font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">Buyback / gr</p>
          <p className="nums mt-1.5 font-serif text-[1.2rem] text-accent-ink">{rupiah(buyback)}</p>
        </div>
        <div className="rounded-xl border border-edge bg-surface-inset/70 p-4">
          <p className="font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">Selisih Spread</p>
          <p className="nums mt-1.5 font-serif text-[1.2rem] text-fg">{rupiah(Math.max(0, sell - buyback))}</p>
        </div>
      </div>

      <div className="relative mt-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] tracking-[0.1em] text-fg-muted uppercase">Pilih kadar / seri</p>
          <div className="inline-flex rounded-full border border-edge bg-surface-inset p-0.5">
            {['Logam Mulia', 'Perhiasan'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategoryTab(cat)
                  setSelectedId('')
                }}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  categoryTab === cat
                    ? 'bg-accent-solid text-accent-solid-fg shadow-xs'
                    : 'text-fg-muted hover:text-fg'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {categoryItems.map((option) => {
            const isActive = option.id === selected?.id
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedId(option.id)}
                aria-pressed={isActive}
                className={`rounded-lg border px-2.5 py-2 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-accent-solid bg-accent-solid text-accent-solid-fg shadow-sm'
                    : 'border-edge bg-surface-inset/60 text-fg hover:border-accent-border hover:bg-surface-hover hover:text-accent-ink'
                }`}
              >
                <span className="block truncate text-[12px] font-semibold">{option.karat}</span>
                <span
                  className={`mt-0.5 block font-mono text-[11px] ${
                    isActive ? 'text-accent-solid-fg/85' : 'text-fg-muted'
                  }`}
                >
                  {rupiah(option.buybackPrice)}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="relative mt-6 flex items-center justify-between gap-4 border-t border-edge pt-4">
        <p className="flex items-center gap-1.5 font-mono text-[11px] text-fg-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-secondary" strokeWidth={1.7} aria-hidden="true" />
          Uji Kadar XRF · Bersertifikat
        </p>
        <Link
          to="/kalkulator"
          className="group inline-flex items-center gap-1 font-mono text-[11.5px] tracking-[0.04em] text-accent-ink transition hover:text-accent"
        >
          Hitung buyback
          <ArrowUpRight
            className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  )
}
