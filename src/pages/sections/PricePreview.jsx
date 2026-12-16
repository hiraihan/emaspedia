import { useState } from 'react'
import { ArrowRight, Check, TrendingUp } from 'lucide-react'
import { gold, goldSeries } from '../../data/gold'
import { formatPercent, rupiah } from '../../utils/format'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import LazyGoldPriceChart from '../../components/gold/LazyGoldPriceChart'

const highlights = [
  'Harga beli dan buyback yang transparan',
  'Riwayat pergerakan harga hingga satu tahun',
  'Pembaruan acuan harga setiap hari kerja',
]

export default function PricePreview() {
  const [rangeKey, setRangeKey] = useState('1M')
  const series = goldSeries.find((item) => item.id === rangeKey) ?? goldSeries[2]
  const positive = series.change >= 0

  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-deep py-20 md:py-32">
      <div className="grid-lines absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-1/2 right-0 h-80 w-80 -translate-y-1/2 rounded-full bg-gold/[0.05] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-lux relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Harga Emas Hari Ini"
            title="Harga yang jujur, diperbarui setiap hari."
            description="Kami menampilkan harga beli dan buyback berdampingan, sehingga Anda dapat melihat nilai emas Anda dengan jelas — tanpa kejutan."
          />

          <ul className="mt-7 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[12.5px] text-muted/80">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/[0.07] text-gold">
                  <Check className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button to="/harga-emas" iconRight={ArrowRight}>
              Lihat Harga Lengkap
            </Button>
            <span className="text-[9.5px] tracking-[0.12em] text-muted/40 uppercase">
              Pembaruan {gold.updatedAt}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="card-lux relative overflow-hidden rounded-2xl p-5 sm:p-6">
            <div className="gold-bg absolute inset-x-0 top-0 h-px opacity-50" aria-hidden="true" />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-[8.5px] tracking-[0.14em] text-muted/45 uppercase">Emas 24K / gram</p>
                <p className="nums mt-2 font-serif text-[2.4rem] leading-none text-white sm:text-[2.7rem]">
                  {rupiah(gold.sellPerGram)}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-[10px] text-gold-light/80">
                  <TrendingUp className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                  {formatPercent(gold.dayChangePct)}
                  <span className="text-muted/40">hari ini</span>
                </p>
              </div>

              <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-full border border-white/10 p-1">
                {goldSeries.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRangeKey(item.id)}
                    aria-pressed={rangeKey === item.id}
                    className={`shrink-0 rounded-full px-2.5 py-1.5 text-[9px] font-medium tracking-[0.04em] transition ${
                      rangeKey === item.id ? 'bg-gold text-ink' : 'text-muted/60 hover:text-gold-light'
                    }`}
                  >
                    {item.id}
                  </button>
                ))}
              </div>
            </div>

            <LazyGoldPriceChart data={series.data} height={248} className="mt-5" idSuffix="-preview" />

            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/[0.07] pt-4">
              {[
                ['Tertinggi', series.high],
                ['Terendah', series.low],
                ['Perubahan', series.change],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[8px] tracking-[0.16em] text-muted/40 uppercase">{label}</p>
                  <p
                    className={`mt-1 text-[11px] font-medium ${
                      label === 'Perubahan' ? (positive ? 'text-gold-light' : 'text-danger') : 'text-white/85'
                    }`}
                  >
                    {label === 'Perubahan'
                      ? `${positive ? '+' : ''}${rupiah(value)}`
                      : rupiah(value)}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-3 text-[8.5px] text-muted/30">
              *Data simulasi untuk keperluan tampilan, bukan harga real-time.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
