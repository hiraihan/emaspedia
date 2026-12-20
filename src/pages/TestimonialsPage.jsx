import { ArrowRight, BadgeCheck, Star } from 'lucide-react'
import TestimonialCard from '../components/testimonials/TestimonialCard'
import TestimonialCarousel from '../components/testimonials/TestimonialCarousel'
import Button from '../components/ui/Button'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import StarRating from '../components/ui/StarRating'
import { useSiteData } from '../context/SiteDataContext'

export default function TestimonialsPage() {
  const { testimonials, testimonialSummary } = useSiteData()

  return (
    <>
      <PageHero
        eyebrow="Testimoni Pelanggan"
        current="Testimoni"
        title={
          <>
            Kepercayaan yang
            <br />
            hadir dari <span className="gold-text">pengalaman.</span>
          </>
        }
        description="Kami tidak meminta pelanggan untuk sekadar membeli. Kami ingin mereka merasa yakin. Inilah cerita mereka."
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-3 rounded-full border border-edge bg-surface-elevated py-2 pr-5 pl-3">
            <span
              className="grid h-7 w-7 place-items-center rounded-full bg-accent-soft text-accent-ink ring-1 ring-accent-border"
              aria-hidden="true"
            >
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            </span>
            <p className="font-mono text-[11.5px] text-fg-muted">
              <span className="font-semibold text-fg">{testimonialSummary.average.toFixed(1).replace('.', ',')} / 5</span> ·{' '}
              {testimonialSummary.total.toLocaleString('id-ID')} ulasan
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-secondary-border bg-secondary-soft px-4 py-2 font-mono text-[11.5px] font-medium text-secondary-ink">
            <BadgeCheck className="h-3.5 w-3.5 text-secondary" strokeWidth={1.6} aria-hidden="true" />
            Pelanggan terverifikasi
          </span>
        </div>
      </PageHero>

      <section className="section-pad relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-20 right-[-10%] h-80 w-80 rounded-full bg-accent/[0.08] blur-[120px]"
          aria-hidden="true"
        />
        <div className="container-lux relative">
          <div className="grid items-center gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
            <Reveal>
              <div className="card-lux relative overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent p-6 sm:p-7">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">Rating keseluruhan</p>
                <div className="mt-4 flex items-end gap-3">
                  <p className="gold-text nums font-serif text-[3.4rem] leading-none">
                    {testimonialSummary.average.toFixed(1).replace('.', ',')}
                  </p>
                  <span className="mb-1.5 font-mono text-[11.5px] text-fg-muted">/ 5,0</span>
                </div>
                <StarRating rating={5} size="md" className="mt-3" />
                <p className="mt-2 text-[12px] text-fg-muted">
                  Berdasarkan {testimonialSummary.total.toLocaleString('id-ID')} ulasan terverifikasi
                </p>

                <div className="mt-6 space-y-2.5 border-t border-edge pt-5">
                  {testimonialSummary.distribution.map((row) => (
                    <div key={row.stars} className="flex items-center gap-3">
                      <span className="flex w-9 shrink-0 items-center gap-1 font-mono text-[11px] text-fg-muted">
                        {row.stars}
                        <Star className="h-3 w-3 fill-accent text-accent" aria-hidden="true" />
                      </span>
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-inset">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-accent-deep to-accent"
                          style={{ width: `${row.percent}%` }}
                        />
                      </span>
                      <span className="w-10 text-right font-mono text-[11px] text-fg-muted">{row.percent}%</span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 flex items-center gap-2 text-[11.5px] text-fg-muted">
                  <BadgeCheck className="h-3.5 w-3.5 text-accent" strokeWidth={1.6} aria-hidden="true" />
                  Ulasan dikumpulkan dari pelanggan cabang
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <TestimonialCarousel items={testimonials} />
            </Reveal>
          </div>

          <div className="mt-16">
            <Reveal>
              <SectionHeading
                eyebrow="Semua Cerita"
                title="Mereka yang telah mempercayakan nilainya."
                description="Setiap testimoni adalah pengingat bagi kami untuk terus menjaga standar — dari harga hingga pelayanan."
              />
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <Reveal key={testimonial.id} delay={(index % 3) * 0.06} className="h-full">
                  <TestimonialCard testimonial={testimonial} />
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-12">
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-accent-border border-t-2 border-t-card-top-accent bg-accent-soft p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-serif text-[1.25rem] text-fg">Sudah memiliki pengalaman dengan Emaspedia?</p>
                <p className="mt-1 text-[13.5px] text-fg-secondary">
                  Ceritakan kepada kami. Masukan Anda membantu kami menjaga standar layanan.
                </p>
              </div>
              <Button to="/kontak" iconRight={ArrowRight} className="shrink-0">
                Bagikan Pengalaman
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
