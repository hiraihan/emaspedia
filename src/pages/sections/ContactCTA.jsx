import { ArrowRight, Phone } from 'lucide-react'
import goldDetail from '../../assets/gold-detail.jpg'
import { useSiteData } from '../../context/SiteDataContext'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'

const assurances = ['Uji Kadar XRF', 'SNI Standard', 'Buyback hari yang sama']

export default function ContactCTA() {
  const { contactInfo } = useSiteData()

  return (
    <section className="relative pb-20 pt-4 md:pb-24">
      <div className="container-lux">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-brand-panel-edge bg-brand-panel">
            <img
              src={goldDetail}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-brand-panel/80" aria-hidden="true" />
            <div
              className="absolute inset-0 bg-gradient-to-b from-brand-panel/50 via-brand-panel/70 to-brand-panel/92"
              aria-hidden="true"
            />

            <div className="relative flex min-h-[480px] flex-col items-center justify-center px-6 py-20 text-center md:min-h-[540px] md:py-24">
              <p className="inline-flex items-center gap-2.5 font-mono text-[11.5px] font-medium tracking-[0.14em] text-brand-panel-accent uppercase">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-brand-panel-accent ring-4 ring-brand-panel-accent/20"
                  aria-hidden="true"
                />
                Mulai Perjalanan Anda
              </p>
              <h2 className="mt-6 max-w-3xl text-balance font-serif text-[2.1rem] leading-[1.07] tracking-[-0.04em] text-brand-panel-fg sm:text-[2.85rem] lg:text-[3.5rem]">
                Mari mulai langkah pertama
                <span className="block italic text-brand-panel-accent">menuju emas Anda.</span>
              </h2>
              <p className="mt-5 max-w-[46ch] text-[14.5px] leading-[1.85] text-brand-panel-muted sm:text-[15px]">
                Konsultasi privat tanpa biaya bersama advisor Emaspedia. Kami akan membantu Anda
                memahami pilihan, bukan mendorong keputusan.
              </p>

              <div className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
                <Button
                  to="/kontak"
                  size="lg"
                  iconRight={ArrowRight}
                  className="w-full ring-1 ring-brand-panel-fg/15 sm:w-auto"
                >
                  Jadwalkan Konsultasi
                </Button>
                <Button
                  href={`tel:${contactInfo.phoneHref}`}
                  variant="ghostDark"
                  size="lg"
                  icon={Phone}
                  className="w-full sm:w-auto"
                >
                  {contactInfo.phoneDisplay}
                </Button>
              </div>

              <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.1em] text-brand-panel-muted uppercase">
                {assurances.map((item, index) => (
                  <li key={item} className="flex items-center gap-5">
                    {index > 0 ? (
                      <span className="h-1 w-1 rounded-full bg-brand-panel-accent/70" aria-hidden="true" />
                    ) : null}
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
