import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import BranchExplorer from '../../components/branches/BranchExplorer'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'

export default function BranchesSection() {
  return (
    <section className="section-pad relative overflow-hidden border-b border-white/[0.06] bg-deep">
      <div className="container-lux relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Lokasi Cabang"
              title={
                <>
                  Temui kami di
                  <br className="hidden sm:block" /> <span className="gold-text">cabang terdekat.</span>
                </>
              }
              description="Ruang privat untuk melihat koleksi, berkonsultasi, atau menguji kadar emas dengan mesin XRF sebelum buyback."
            />
          </Reveal>

          <Reveal delay={0.12}>
            <Link
              to="/lokasi-cabang"
              className="group inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.12em] text-gold-light uppercase"
            >
              Semua cabang
              <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/30 transition group-hover:border-gold/70 group-hover:bg-gold/10">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </div>

        <BranchExplorer limit={4} showFilters={false} className="mt-11" />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
          <p className="flex items-center gap-2 font-mono text-[9px] tracking-[0.06em] text-muted/40">
            <MapPin className="h-3.5 w-3.5 text-gold/50" strokeWidth={1.6} aria-hidden="true" />
            Hadir di 4 cabang · Seturan, Godean, Magelang, Klaten
          </p>
          <p className="font-mono text-[8.5px] tracking-[0.08em] text-muted/30 uppercase">
            Jadwal dapat berubah pada hari libur nasional
          </p>
        </div>
      </div>
    </section>
  )
}
