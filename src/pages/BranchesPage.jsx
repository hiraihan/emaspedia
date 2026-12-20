import { ArrowRight, Check, Clock, MapPin, MessageCircle, ScanLine, ShieldCheck, Sparkles } from 'lucide-react'
import BranchExplorer from '../components/branches/BranchExplorer'
import Button from '../components/ui/Button'
import MapPlaceholder from '../components/ui/MapPlaceholder'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { googleMapsUrl, whatsappUrl } from '../data/branches'
import { useSiteData } from '../context/SiteDataContext'

const services = [
  {
    icon: Sparkles,
    title: 'Konsultasi privat',
    description: 'Ruang tenang untuk membahas tujuan, produk, dan alokasi emas bersama advisor.',
  },
  {
    icon: ShieldCheck,
    title: 'Buyback di tempat',
    description: 'Kadar diuji dengan mesin XRF dan penawaran nilai disampaikan transparan di depan Anda.',
  },
  {
    icon: ScanLine,
    title: 'Uji kadar XRF',
    description: 'Pengujian non-destruktif untuk logam mulia maupun perhiasan, hasilnya bisa langsung dilihat.',
  },
]

export default function BranchesPage() {
  const { branches } = useSiteData()
  const flagship = branches.find((b) => b.isFlagship) ?? branches[0]
  const branchNames = branches.map((b) => b.shortName || b.city).join(', ')

  return (
    <>
      <PageHero
        eyebrow="Lokasi Cabang"
        current="Lokasi Cabang"
        title={
          <>
            Cabang kami,
            <br />
            dekat dengan <span className="gold-text">Anda.</span>
          </>
        }
        description={`Cabang resmi Emaspedia di ${branchNames || 'Seturan, Godean, Magelang, dan Klaten'}. Setiap kunjungan dapat dijadwalkan agar waktu Anda digunakan sebaik mungkin.`}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-secondary-border bg-secondary-soft px-4 py-2 font-mono text-[11.5px] font-medium tracking-[0.04em] text-secondary-ink">
            <MapPin className="h-3.5 w-3.5 text-secondary" strokeWidth={1.6} aria-hidden="true" />
            {branches.length} cabang resmi
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-edge bg-surface-elevated px-4 py-2 font-mono text-[11.5px] tracking-[0.04em] text-fg-muted">
            <Clock className="h-3.5 w-3.5 text-accent" strokeWidth={1.6} aria-hidden="true" />
            Jam operasional per cabang
          </span>
        </div>
      </PageHero>

      <section className="section-pad relative overflow-hidden">
        <div className="container-lux relative">
          <Reveal>
            <BranchExplorer />
          </Reveal>

          {flagship ? (
          <div className="mt-16 grid items-stretch gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-2xl border border-edge">
                <MapPlaceholder className="h-72 w-full sm:h-full sm:min-h-[360px]" />
                <div className="absolute top-5 right-5 left-5 flex flex-col gap-3 sm:left-auto sm:w-[260px]">
                  <div className="glass rounded-xl border-t-2 border-t-card-top-accent p-5">
                    <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">
                      Cabang Utama · Pusat
                    </p>
                    <p className="mt-2 font-serif text-[1.15rem] text-fg">{flagship.name}</p>
                    <p className="mt-2 font-mono text-[11.5px] leading-relaxed text-fg-muted">{flagship.address}</p>
                    <a
                      href={googleMapsUrl(flagship)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium tracking-[0.08em] text-accent-ink uppercase transition hover:text-accent"
                    >
                      Buka Google Maps
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-lux flex h-full flex-col rounded-2xl border-t-2 border-t-card-top-accent p-6 sm:p-8">
                <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">Kunjungan Privat</span>
                <h2 className="mt-4 font-serif text-[2rem] leading-[1.1] text-fg sm:text-[2.3rem]">
                  Waktu Anda layak
                  <span className="gold-text block">mendapat perhatian penuh.</span>
                </h2>
                <p className="mt-4 text-[14px] leading-relaxed text-fg-muted">
                  Jadwalkan kunjungan dan tim kami akan menyiapkan koleksi yang sesuai dengan minat
                  Anda. Tanpa antre, tanpa tekanan untuk membeli.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {['Ruang konsultasi privat', 'Hasil uji XRF di depan Anda', 'Layanan buyback hari yang sama'].map(
                    (item) => (
                      <li key={item} className="flex items-center gap-2.5 text-[13.5px] text-fg-secondary">
                        <Check className="h-3.5 w-3.5 text-accent-ink" strokeWidth={2} aria-hidden="true" />
                        {item}
                      </li>
                    ),
                  )}
                </ul>

                <div className="mt-auto grid gap-2.5 pt-7">
                  <Button to="/kontak" fullWidth iconRight={ArrowRight}>
                    Jadwalkan Kunjungan
                  </Button>
                  <Button
                    href={whatsappUrl(flagship)}
                    target="_blank"
                    rel="noreferrer"
                    variant="ghost"
                    fullWidth
                    icon={MessageCircle}
                  >
                    WhatsApp {flagship.whatsapp}
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
          ) : null}

          <div className="mt-16">
            <Reveal>
              <SectionHeading
                eyebrow="Layanan Cabang"
                title="Lebih dari sekadar tempat membeli."
                description="Setiap cabang Emaspedia dirancang untuk memberikan pengalaman yang tenang, personal, dan terbukti kadar."
              />
            </Reveal>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <Reveal key={service.title} delay={index * 0.06}>
                    <div className="card-lux h-full rounded-2xl p-6">
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-accent-border bg-accent-soft text-accent-ink">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-serif text-[1.2rem] leading-snug text-fg">{service.title}</h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">{service.description}</p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
