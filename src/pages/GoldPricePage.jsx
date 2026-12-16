import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Calculator, Clock, Info, ShieldCheck, TrendingDown, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import GoldPriceCard from '../components/gold/GoldPriceCard'
import LazyGoldPriceChart from '../components/gold/LazyGoldPriceChart'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { gold, goldSeries, marketStats, weightPrices } from '../data/gold'
import { formatGram, formatPercent, rupiah } from '../utils/format'

export default function GoldPricePage() {
  const [rangeKey, setRangeKey] = useState('1M')
  const series = goldSeries.find((item) => item.id === rangeKey) ?? goldSeries[2]
  const positive = series.change >= 0

  return (
    <>
      <PageHero
        eyebrow="Harga Emas Hari Ini"
        current="Harga Emas"
        title={
          <>
            Harga yang jelas,
            <br />
            untuk keputusan yang <span className="gold-text">tenang.</span>
          </>
        }
        description="Harga beli dan buyback emas batangan 24K Emaspedia. Semua angka pada halaman ini merupakan data simulasi untuk keperluan tampilan antarmuka."
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[9px] tracking-[0.04em] text-muted/70">
            <Clock className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
            Diperbarui {gold.updatedAt}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/[0.06] px-4 py-2 font-mono text-[9px] tracking-[0.04em] text-gold-light/90">
            <Info className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            Data simulasi · bukan real-time
          </span>
        </div>
      </PageHero>

      <section className="section-pad relative overflow-hidden">
        <div className="container-lux relative">
          <div className="grid items-start gap-5 lg:grid-cols-[0.92fr_1.08fr]">
            <Reveal>
              <GoldPriceCard />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-lux relative overflow-hidden rounded-2xl p-5 sm:p-6">
                <div className="gold-bg absolute inset-x-0 top-0 h-px opacity-50" aria-hidden="true" />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-[8.5px] tracking-[0.14em] text-gold uppercase">
                      Pergerakan Harga · 24K / gram
                    </p>
                    <p className="mt-2 font-serif text-[2.2rem] leading-none text-white sm:text-[2.5rem]">
                      {rupiah(gold.sellPerGram)}
                    </p>
                    <p className={`mt-2 flex items-center gap-1.5 font-mono text-[9.5px] ${positive ? 'text-gold-light' : 'text-danger'}`}>
                      {positive ? (
                        <TrendingUp className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      )}
                      {formatPercent(series.changePct)}
                      <span className="text-muted/40">· {series.label}</span>
                    </p>
                  </div>

                  <div className="no-scrollbar flex gap-1 self-start overflow-x-auto rounded-full border border-white/10 p-1">
                    {goldSeries.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setRangeKey(item.id)}
                        aria-pressed={rangeKey === item.id}
                        className={`shrink-0 rounded-full px-3 py-1.5 font-mono text-[8.5px] transition ${
                          rangeKey === item.id ? 'bg-gold text-ink' : 'text-muted/60 hover:text-gold-light'
                        }`}
                      >
                        {item.id}
                      </button>
                    ))}
                  </div>
                </div>

                <LazyGoldPriceChart data={series.data} height={286} className="mt-6" idSuffix="-page" />

                <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/[0.07] pt-4">
                  <div>
                    <p className="font-mono text-[8px] tracking-[0.1em] text-muted/40 uppercase">Tertinggi</p>
                    <p className="mt-1 font-serif text-[13px] text-white/85">{rupiah(series.high)}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[8px] tracking-[0.1em] text-muted/40 uppercase">Terendah</p>
                    <p className="mt-1 font-serif text-[13px] text-white/85">{rupiah(series.low)}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[8px] tracking-[0.1em] text-muted/40 uppercase">Perubahan</p>
                    <p className={`mt-1 font-serif text-[13px] ${positive ? 'text-gold-light' : 'text-danger'}`}>
                      {positive ? '+' : ''}
                      {rupiah(series.change)}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-[8.5px] text-muted/30">
                  Grafik simulasi berdasarkan data dummy. Bukan indikator harga masa depan.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ['Tertinggi hari ini', marketStats.high],
              ['Terendah hari ini', marketStats.low],
              ['Harga pembukaan', marketStats.open],
              ['Harga penutupan', marketStats.close],
            ].map(([label, value], index) => (
              <Reveal key={label} delay={index * 0.05}>
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <p className="font-mono text-[8px] tracking-[0.1em] text-muted/40 uppercase">{label}</p>
                  <p className="mt-1.5 font-serif text-[15px] text-white/90">{rupiah(value)}</p>
                  <p className="mt-0.5 font-mono text-[8px] text-muted/30">per gram</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <Reveal>
                <SectionHeading
                  eyebrow="Daftar Harga"
                  title="Harga berdasarkan berat"
                  description="Pilih berat yang Anda butuhkan. Harga buyback dihitung berdasarkan acuan per gram."
                />
              </Reveal>
              <Reveal delay={0.1}>
                <Button to="/kalkulator" variant="ghost" size="sm" icon={Calculator}>
                  Hitung nilai emas
                </Button>
              </Reveal>
            </div>

            <Reveal delay={0.08} className="mt-8">
              <p className="mb-3 flex items-center gap-1.5 font-mono text-[8.5px] tracking-[0.08em] text-muted/35 uppercase sm:hidden">
                Geser tabel untuk melihat semua kolom
                <span aria-hidden="true">→</span>
              </p>
              <div className="card-lux overflow-hidden rounded-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-white/[0.08] bg-white/[0.015]">
                        {['Berat', 'Harga Beli', 'Harga Buyback', 'Perubahan', ''].map((heading) => (
                          <th
                            key={heading}
                            scope="col"
                            className="px-5 py-4 font-mono text-[8px] font-medium tracking-[0.12em] text-muted/50 uppercase"
                          >
                            {heading}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {weightPrices.map((item) => (
                        <tr
                          key={item.weight}
                          className="group border-b border-white/[0.05] transition-colors last:border-0 hover:bg-gold/[0.035]"
                        >
                          <td className="px-5 py-4">
                            <span className="font-serif text-[14px] text-white">
                              {formatGram(item.weight)}
                            </span>
                            <span className="ml-2 font-mono text-[8px] tracking-[0.08em] text-muted/30">24K</span>
                          </td>
                          <td className="px-5 py-4 text-[12px] font-medium text-gold-light/90">{rupiah(item.sell)}</td>
                          <td className="px-5 py-4 font-serif text-[13.5px] text-muted/80">{rupiah(item.buy)}</td>
                          <td className="px-5 py-4">
                            <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-gold-light/80">
                              <TrendingUp className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                              {formatPercent(item.changePct)}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-right">
                            <Link
                              to="/kalkulator"
                              className="inline-flex items-center gap-1 font-mono text-[8.5px] tracking-[0.1em] text-muted/40 uppercase transition group-hover:text-gold-light"
                            >
                              Hitung
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-2 text-[9px] text-muted/35">
                <Info className="h-3 w-3 text-gold/40" aria-hidden="true" />
                Harga dapat berubah sewaktu-waktu. Konfirmasi akhir dilakukan oleh advisor Emaspedia.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: TrendingUp,
                title: 'Harga beli',
                description:
                  'Harga yang berlaku saat Anda membeli emas dari Emaspedia, sudah termasuk standar kualitas dan sertifikasi.',
              },
              {
                icon: ShieldCheck,
                title: 'Harga buyback',
                description:
                  'Harga pembelian kembali oleh Emaspedia. Transparan, tanpa potongan tersembunyi, dan dibayarkan pada hari yang sama.',
              },
              {
                icon: Clock,
                title: 'Waktu pembaruan',
                description:
                  'Acuan harga diperbarui setiap hari kerja pagi dan sore. Halaman ini menampilkan data simulasi, bukan feed real-time.',
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <div className="h-full rounded-xl border border-white/[0.06] bg-white/[0.015] p-5">
                    <Icon className="h-4.5 w-4.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-[1.15rem] leading-snug text-white">{item.title}</h3>
                    <p className="mt-2 text-[11.5px] leading-relaxed text-muted/65">{item.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal className="mt-10">
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-gold/15 bg-gold/[0.04] p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-serif text-[1.2rem] text-white">Ingin menghitung nilai emas Anda?</p>
                <p className="mt-1 text-[11.5px] text-muted/60">
                  Gunakan kalkulator simulasi untuk memperkirakan nilai berdasarkan berat dan kadar.
                </p>
              </div>
              <Button to="/kalkulator" iconRight={ArrowRight} className="shrink-0">
                Buka Kalkulator
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
