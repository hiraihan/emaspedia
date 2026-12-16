import { ArrowRight, BadgeCheck, Star } from 'lucide-react'
import TestimonialCard from '../components/testimonials/TestimonialCard'
import TestimonialCarousel from '../components/testimonials/TestimonialCarousel'
import Button from '../components/ui/Button'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import StarRating from '../components/ui/StarRating'
import { testimonials, testimonialSummary } from '../data/testimonials'

export default function TestimonialsPage() {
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
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] py-2 pr-5 pl-3">
            <span className="flex -space-x-2">
              {testimonials.slice(0, 4).map((person) => (
                <img
                  key={person.id}
                  src={person.avatar}
                  alt=""
                  className="h-7 w-7 rounded-full border border-ink object-cover ring-1 ring-gold/25"
                  loading="lazy"
                />
              ))}
            </span>
            <p className="font-mono text-[9px] text-muted/70">
              <span className="font-medium text-white">4,9/5</span> ·{' '}
              {testimonialSummary.total.toLocaleString('id-ID')} ulasan
            </p>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-[9px] text-muted/50">
            <BadgeCheck className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
            Pelanggan terverifikasi
          </span>
        </div>
      </PageHero>

      <section className="section-pad relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-20 right-[-10%] h-80 w-80 rounded-full bg-gold/[0.05] blur-[120px]"
          aria-hidden="true"
        />
        <div className="container-lux relative">
          <div className="grid items-center gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
            <Reveal>
              <div className="card-lux relative overflow-hidden rounded-2xl p-6 sm:p-7">
                <div className="gold-bg absolute inset-x-0 top-0 h-px opacity-50" aria-hidden="true" />
                <p className="font-mono text-[8px] font-medium tracking-[0.14em] text-gold uppercase">Rating keseluruhan</p>
                <div className="mt-4 flex items-end gap-3">
                  <p className="gold-text nums font-serif text-[3.4rem] leading-none">
                    {testimonialSummary.average.toFixed(1).replace('.', ',')}
                  </p>
                  <span className="mb-1.5 font-mono text-[9px] text-muted/40">/ 5,0</span>
                </div>
                <StarRating rating={5} size="md" className="mt-3" />
                <p className="mt-2 text-[10px] text-muted/50">
                  Berdasarkan {testimonialSummary.total.toLocaleString('id-ID')} ulasan terverifikasi
                </p>

                <div className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5">
                  {testimonialSummary.distribution.map((row) => (
                    <div key={row.stars} className="flex items-center gap-3">
                      <span className="flex w-8 shrink-0 items-center gap-1 font-mono text-[9px] text-muted/50">
                        {row.stars}
                        <Star className="h-2.5 w-2.5 fill-gold/60 text-gold/60" aria-hidden="true" />
                      </span>
                      <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-gold-dark to-gold"
                          style={{ width: `${row.percent}%` }}
                        />
                      </span>
                      <span className="w-8 text-right text-[9px] text-muted/40">{row.percent}%</span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 flex items-center gap-2 text-[9px] text-muted/40">
                  <BadgeCheck className="h-3.5 w-3.5 text-gold/60" strokeWidth={1.6} aria-hidden="true" />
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
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-gold/15 bg-gold/[0.04] p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-serif text-[1.2rem] text-white">Sudah memiliki pengalaman dengan Emaspedia?</p>
                <p className="mt-1 text-[11.5px] text-muted/60">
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
