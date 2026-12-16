import { ArrowRight, Info, ScanLine, ShieldCheck, Sparkles } from 'lucide-react'
import GoldCalculator from '../components/calculator/GoldCalculator'
import Button from '../components/ui/Button'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import { gold } from '../data/gold'
import { bullionBars, jewelryKarats } from '../data/metals'
import { rupiah } from '../utils/format'

const steps = [
  {
    title: 'Pilih jenis emas',
    description: 'Logam mulia batangan (Antam, UBS, Harta) atau perhiasan sesuai kadar karat.',
  },
  {
    title: 'Masukkan berat',
    description: 'Tentukan berat dalam gram — boleh pakai koma, misalnya 10,5 gram.',
  },
  {
    title: 'Lihat estimasi',
    description: 'Nilai dihitung dari berat × harga acuan kategori yang Anda pilih.',
  },
]

const priceGuide = [
  { group: 'Logam Mulia', variant: bullionBars[0].label, price: bullionBars[0].pricePerGram },
  { group: 'Perhiasan', variant: 'Kadar 24K', price: jewelryKarats.find((item) => item.karat === 24).pricePerGram },
  { group: 'Perhiasan', variant: 'Kadar 22K', price: jewelryKarats.find((item) => item.karat === 22).pricePerGram },
  { group: 'Perhiasan', variant: 'Kadar 18K', price: jewelryKarats.find((item) => item.karat === 18).pricePerGram },
]

export default function CalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Kalkulator Emas"
        current="Kalkulator Emas"
        title={
          <>
            Nilai emas Anda,
            <br />
            dalam <span className="gold-text">satu perhitungan.</span>
          </>
        }
        description="Perkirakan nilai logam mulia batangan maupun perhiasan berdasarkan kategori, berat, dan harga acuan per gram. Semua perhitungan dilakukan langsung di perangkat Anda menggunakan data simulasi."
      >
        <div className="flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[9px] tracking-[0.04em] text-muted/70">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
            Tanpa biaya · tanpa data pribadi
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/[0.06] px-4 py-2 font-mono text-[9px] tracking-[0.04em] text-gold-light/90">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            Acuan buyback simulasi {rupiah(gold.buybackPerGram)}/gram
          </span>
        </div>
      </PageHero>

      <section className="section-pad relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-20 left-[-10%] h-96 w-96 rounded-full bg-gold/[0.05] blur-[130px]"
          aria-hidden="true"
        />
        <div className="container-lux relative grid items-start gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <Reveal>
            <GoldCalculator />
          </Reveal>

          <div className="space-y-4 lg:sticky lg:top-28">
            <Reveal delay={0.08}>
              <div className="card-lux rounded-2xl p-5">
                <h3 className="font-mono text-[8.5px] font-medium tracking-[0.14em] text-gold uppercase">Panduan singkat</h3>
                <ol className="mt-4 space-y-4">
                  {steps.map((step, index) => (
                    <li key={step.title} className="flex gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold/25 bg-gold/[0.06] font-mono text-[8px] text-gold-light">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-[11.5px] font-medium text-white">{step.title}</p>
                        <p className="mt-1 text-[10px] leading-relaxed text-muted/55">{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="card-lux rounded-2xl p-5">
                <h3 className="font-mono text-[8.5px] font-medium tracking-[0.14em] text-gold uppercase">Acuan buyback</h3>
                <div className="mt-4 space-y-2.5">
                  {priceGuide.map((item) => (
                    <div
                      key={`${item.group}-${item.variant}`}
                      className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-2.5 last:border-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[11.5px] text-white/90">{item.group}</p>
                        <p className="mt-0.5 font-mono text-[8px] text-muted/40">{item.variant}</p>
                      </div>
                      <span className="shrink-0 font-mono text-[9px] text-gold-light/80">{rupiah(item.price)}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 font-mono text-[8px] leading-relaxed text-muted/30">Per gram · data simulasi</p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-5">
                <div className="flex items-center gap-2 font-mono text-[8.5px] font-medium tracking-[0.12em] text-muted/60 uppercase">
                  <Info className="h-3.5 w-3.5 text-gold/60" strokeWidth={1.6} aria-hidden="true" />
                  Catatan
                </div>
                <p className="mt-3 text-[10px] leading-relaxed text-muted/50">
                  Hasil kalkulator adalah estimasi untuk membantu perencanaan. Nilai transaksi final
                  ditentukan setelah verifikasi fisik dan konfirmasi harga oleh advisor Emaspedia.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <Button to="/harga-emas" variant="outline" fullWidth size="sm" iconRight={ArrowRight}>
                Lihat Harga Emas
              </Button>
            </Reveal>
          </div>
        </div>

        <div className="container-lux relative mt-12">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-gold/15 bg-[linear-gradient(115deg,#1a1710,#111)] p-7 sm:p-9">
              <div className="grid-lines absolute inset-0 opacity-30" aria-hidden="true" />
              <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-gold/25 bg-gold/[0.07] text-gold">
                    <ScanLine className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-serif text-[1.7rem] leading-tight text-white sm:text-[1.9rem]">
                      Butuh penilaian yang lebih personal?
                    </h2>
                    <p className="mt-1.5 max-w-xl text-[12px] leading-relaxed text-muted/65">
                      Bawa koleksi Anda ke cabang kami untuk diuji kadar dengan mesin XRF dan dinilai
                      langsung oleh appraiser. Konsultasi privat, tanpa kewajiban membeli.
                    </p>
                  </div>
                </div>
                <Button to="/lokasi-cabang" variant="outline" iconRight={ArrowRight} className="shrink-0">
                  Temukan Cabang
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
