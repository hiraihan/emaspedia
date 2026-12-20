import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeftRight, ArrowUpRight, BadgeCheck, Gem, MapPin, ScanLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import xrfAnalyzer from '../../assets/xrf-analyzer.jpg'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'

const features = [
  {
    icon: ArrowLeftRight,
    title: 'Buyback transparan',
    description:
      'Nilai buyback dihitung di depan Anda, tanpa potongan tersembunyi. Dana dibayarkan pada hari yang sama.',
  },
  {
    icon: ScanLine,
    title: 'Uji kadar XRF',
    description:
      'Setiap emas diuji dengan mesin XRF di depan Anda. Kadar terbaca akurat tanpa merusak koleksi.',
  },
  {
    icon: Gem,
    title: 'Layanan privat',
    description: 'Konsultasi satu lawan satu di ruang cabang yang tenang, atau dari rumah melalui video call.',
  },
  {
    icon: MapPin,
    title: 'Empat cabang resmi',
    description: 'Seturan, Godean, Magelang, dan Klaten — dekat dengan tempat Anda.',
  },
]

export default function Features() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="section-pad relative overflow-hidden border-b border-edge-subtle">
      <div className="container-lux relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Mengapa Emaspedia"
              title={
                <>
                  Standar yang membedakan
                  <br className="hidden sm:block" /> sebuah <span className="gold-text">warisan.</span>
                </>
              }
              description="Kami percaya kemewahan sejati lahir dari ketenangan: harga yang jelas, kualitas yang bisa dibuktikan, dan layanan yang tidak terburu-buru."
            />
          </Reveal>
          <Reveal delay={0.15} className="shrink-0">
            <Link
              to="/tentang"
              className="group inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[0.1em] text-accent-ink uppercase"
            >
              Kenali standar kami
              <span className="grid h-8 w-8 place-items-center rounded-full border border-accent-border transition group-hover:border-accent group-hover:bg-accent-soft">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-4">
            <motion.article
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.3 }}
              className="card-lux group relative h-full overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent p-7 sm:p-8"
            >
              <img
                src={xrfAnalyzer}
                alt=""
                className="absolute inset-y-0 right-0 h-full w-1/2 object-cover object-[42%_center] opacity-35 transition-opacity duration-700 group-hover:opacity-50"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/95 via-55% to-transparent" aria-hidden="true" />

              <div className="relative max-w-sm">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-accent-border bg-accent-soft text-accent-ink">
                  <BadgeCheck className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-serif text-[1.8rem] leading-[1.1] tracking-[-0.03em] text-fg">
                  Kemurnian tanpa kompromi
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-fg-secondary">
                  Setiap gram emas Emaspedia melewati uji kadar dengan mesin XRF dan disertai sertifikat.
                  Anda tidak hanya membeli logam mulia — Anda memiliki kepastian.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['XRF Analyzer', '99,99% Fine Gold', 'Sertifikat Digital'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-secondary-border bg-secondary-soft px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] text-secondary-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex -space-x-1">
                    {[0, 1, 2, 3, 4].map((index) => (
                      <span
                        key={index}
                        className="h-5 w-2 rounded-[2px] border border-accent-border bg-gradient-to-b from-accent-bright via-accent to-accent-deep shadow-sm"
                      />
                    ))}
                  </div>
                  <p className="font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">
                    Fine gold 999.9 · sejak 2020
                  </p>
                </div>
              </div>
            </motion.article>
          </Reveal>

          <div className="md:col-span-2 grid gap-4">
            {features.slice(0, 2).map((feature, index) => {
              const Icon = feature.icon
              return (
                <Reveal key={feature.title} delay={0.05 + index * 0.05}>
                  <motion.article
                    whileHover={reduceMotion ? undefined : { y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="card-lux group flex h-full flex-col rounded-2xl p-6 transition-colors duration-300 hover:border-accent-border"
                  >
                    <div className="flex items-start justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-edge bg-surface-inset text-accent-ink transition-colors duration-300 group-hover:border-accent-border group-hover:bg-accent-soft">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.1em] text-fg-faint">0{index + 2}</span>
                    </div>
                    <h3 className="mt-5 font-serif text-[1.4rem] leading-snug text-fg">{feature.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">{feature.description}</p>
                  </motion.article>
                </Reveal>
              )
            })}
          </div>

          {features.slice(2).map((feature, index) => {
            const Icon = feature.icon
            return (
              <Reveal key={feature.title} delay={0.15 + index * 0.05} className="md:col-span-3">
                <motion.article
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="card-lux group h-full rounded-2xl p-6 transition-colors duration-300 hover:border-accent-border"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-lg border border-edge bg-surface-inset text-accent-ink transition-colors duration-300 group-hover:border-accent-border group-hover:bg-accent-soft">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.1em] text-fg-faint">0{index + 4}</span>
                  </div>
                  <h3 className="mt-5 font-serif text-[1.4rem] leading-snug text-fg">{feature.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">{feature.description}</p>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
