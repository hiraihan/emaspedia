import { useState } from 'react'
import { ArrowRight, Check, TrendingUp } from 'lucide-react'
import { useSiteData } from '../../context/SiteDataContext'
import { formatPercent, rupiah } from '../../utils/format'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import LazyGoldPriceChart from '../../components/gold/LazyGoldPriceChart'

const highlights = [
  'Harga beli dan buyback yang transparan untuk semua kadar',
  'Riwayat pergerakan harga hingga satu tahun',
  'Pembaruan acuan harga langsung dari dashboard Emaspedia',
]

export default function PricePreview() {
  const { gold, goldPrices, goldSeries } = useSiteData()
  const [rangeKey, setRangeKey] = useState('1M')
  const series = goldSeries.find((item) => item.id === rangeKey) ?? goldSeries[2]
  const positive = series.change >= 0

  const featuredKarats = ['lm-antam-2026', 'k24', 'k22', 'k18']
    .map((id) => goldPrices.find((p) => p.id === id))
    .filter(Boolean)
  const previewRows = featuredKarats.length > 0 ? featuredKarats : goldPrices.slice(0, 4)

  return (
    <section className="relative overflow-hidden border-y border-edge-subtle bg-surface-inset py-20 md:py-32">
      <div className="grid-lines absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-1/2 right-0 h-80 w-80 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-lux relative grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Harga Emas Hari Ini"
            title="Harga yang jujur, diperbarui setiap hari."
            description="Kami menampilkan harga beli dan buyback per gram untuk logam mulia dan perhiasan berdampingan, tanpa kejutan."
          />

          <ul className="mt-7 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[13.5px] text-fg-muted">
                <span className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full border border-accent-border bg-accent-soft text-accent-ink">
                  <Check className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-7 grid grid-cols-2 gap-2.5">
            {previewRows.map((row) => (
              <div
                key={row.id}
                className="rounded-xl border border-edge bg-surface px-3.5 py-3"
              >
                <p className="font-mono text-[11px] font-medium text-accent-ink">{row.karat}</p>
                <p className="nums mt-1 text-[13px] font-semibold text-fg">{rupiah(row.sellPrice)}</p>
                <p className="nums mt-0.5 font-mono text-[11px] text-fg-muted">
                  Buyback {rupiah(row.buybackPrice)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button to="/harga-emas" iconRight={ArrowRight}>
              Lihat Semua Kadar
            </Button>
            <span className="inline-flex items-center rounded-full border border-secondary-border bg-secondary-soft px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-secondary-ink uppercase">
              Pembaruan {gold.updatedAt}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="card-lux relative overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-fg-muted uppercase">Emas 24K / gram</p>
                <p className="nums mt-2 font-serif text-[2.4rem] leading-none text-fg sm:text-[2.7rem]">
                  {rupiah(gold.sellPerGram)}
                </p>
                <p
                  className={`mt-1.5 flex items-center gap-1.5 text-[12px] font-medium ${
                    gold.dayChangePct < 0 ? 'text-danger' : 'text-positive'
                  }`}
                >
                  <TrendingUp className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  {formatPercent(gold.dayChangePct)}
                  <span className="font-normal text-fg-muted">hari ini</span>
                </p>
              </div>

              <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-full border border-edge bg-surface-inset p-1">
                {goldSeries.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRangeKey(item.id)}
                    aria-pressed={rangeKey === item.id}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-[0.04em] transition ${
                      rangeKey === item.id
                        ? 'bg-accent-solid text-accent-solid-fg'
                        : 'text-fg-muted hover:bg-surface-hover hover:text-fg'
                    }`}
                  >
                    {item.id}
                  </button>
                ))}
              </div>
            </div>

            <LazyGoldPriceChart data={series.data} height={248} className="mt-5" idSuffix="-preview" />

            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-edge pt-4">
              {[
                ['Tertinggi', series.high],
                ['Terendah', series.low],
                ['Perubahan', series.change],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[11px] tracking-[0.12em] text-fg-muted uppercase">{label}</p>
                  <p
                    className={`mt-1 text-[13.5px] font-semibold ${
                      label === 'Perubahan' ? (positive ? 'text-positive' : 'text-danger') : 'text-fg'
                    }`}
                  >
                    {label === 'Perubahan'
                      ? `${positive ? '+' : ''}${rupiah(value)}`
                      : rupiah(value)}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-3 text-[11.5px] text-fg-faint">
              *Acuan harga resmi per gram dari dashboard Emaspedia.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
