import { ArrowRight, Check, Gem, ShieldCheck, Sparkles } from 'lucide-react'
import GoldCalculator from '../../components/calculator/GoldCalculator'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import Button from '../../components/ui/Button'

const points = [
  'Pilih logam mulia batangan atau perhiasan sesuai kadar Anda.',
  'Masukkan berat — boleh pakai koma, misalnya 10,5 gram.',
  'Lihat estimasi nilai, lalu lanjut konsultasi via WhatsApp.',
]

export default function CalculatorSection() {
  return (
    <section className="section-pad relative overflow-hidden border-b border-edge-subtle">
      <div
        className="pointer-events-none absolute top-1/3 left-[-10%] h-96 w-96 rounded-full bg-accent/[0.08] blur-[130px]"
        aria-hidden="true"
      />
      <div className="container-lux relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Kalkulator Emas"
              title={
                <>
                  Tahu nilai emas Anda
                  <br className="hidden sm:block" /> dalam <span className="gold-text">hitungan detik.</span>
                </>
              }
              description="Perkirakan nilai logam mulia batangan maupun perhiasan sebelum Anda mengambil keputusan."
            />
          </Reveal>

          <Reveal delay={0.12} className="lg:pb-2">
            <Button to="/kalkulator" variant="ghost" size="sm" iconRight={ArrowRight}>
              Buka Kalkulator Lengkap
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-10">
          <GoldCalculator />
        </Reveal>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {points.map((point, index) => (
            <Reveal key={point} delay={0.05 * index}>
              <div className="flex h-full items-start gap-3 rounded-xl border border-edge bg-surface p-4">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-accent-border bg-accent-soft text-accent-ink">
                  <Check className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <p className="text-[13px] leading-relaxed text-fg-muted">{point}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Perhitungan transparan
          </span>
          <span className="flex items-center gap-1.5">
            <Gem className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Standar kadar nasional
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Estimasi tanpa biaya
          </span>
        </div>
      </div>
    </section>
  )
}
