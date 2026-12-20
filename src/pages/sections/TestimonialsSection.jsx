import { ArrowUpRight } from 'lucide-react'
import { CmsLink, CmsSplitHeading } from '../../components/ui/CmsIcon'
import StarRating from '../../components/ui/StarRating'
import TestimonialCarousel from '../../components/testimonials/TestimonialCarousel'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import { useSiteData } from '../../context/SiteDataContext'

export default function TestimonialsSection() {
  const { testimonials, testimonialSummary, customization, fillTokens } = useSiteData()
  const cfg = customization.home.testimonials
  const linkLabel = fillTokens(cfg.linkLabel)

  return (
    <section className="section-pad relative overflow-hidden border-b border-edge-subtle">
      <div
        className="pointer-events-none absolute top-1/4 right-[-10%] h-[340px] w-[340px] rounded-full bg-accent/[0.08] blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-lux relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow={fillTokens(cfg.eyebrow)}
              title={
                <CmsSplitHeading
                  title={fillTokens(cfg.title)}
                  titleAccent={fillTokens(cfg.titleAccent)}
                  brClassName="hidden sm:block"
                />
              }
              description={fillTokens(cfg.description)}
            />
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex items-center gap-5">
              <div>
                <p className="gold-text nums font-serif text-[2.8rem] leading-none">
                  {testimonialSummary.average.toFixed(1).replace('.', ',')}
                </p>
                <StarRating rating={5} className="mt-2" />
                <p className="mt-1.5 font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">
                  {testimonialSummary.total.toLocaleString('id-ID')} {fillTokens(cfg.verifiedLabel)}
                </p>
              </div>
              {linkLabel ? (
                <>
                  <div className="h-16 w-px bg-edge-strong" aria-hidden="true" />
                  <CmsLink
                    href={cfg.linkHref}
                    fallbackHref="/testimoni"
                    className="group inline-flex flex-col gap-2 font-mono text-[11.5px] tracking-[0.1em] text-accent-ink uppercase"
                  >
                    {linkLabel}
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-accent-border transition group-hover:border-accent group-hover:bg-accent-soft">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </CmsLink>
                </>
              ) : null}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-11">
          <TestimonialCarousel items={testimonials} />
        </Reveal>
      </div>
    </section>
  )
}
