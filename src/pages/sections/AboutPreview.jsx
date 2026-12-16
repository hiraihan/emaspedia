import { ArrowRight, ArrowUpRight, Gem, HeartHandshake, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import jewelry from '../../assets/jewelry.jpg'
import Button from '../../components/ui/Button'
import Reveal from '../../components/ui/Reveal'

const values = [
  {
    icon: ShieldCheck,
    title: 'Integritas',
    description: 'Setiap angka dan sertifikat dapat dipertanggungjawabkan.',
  },
  {
    icon: Gem,
    title: 'Kemurnian',
    description: 'Standar fine gold yang diuji kadar dengan mesin XRF.',
  },
  {
    icon: HeartHandshake,
    title: 'Warisan',
    description: 'Membantu Anda membangun nilai untuk generasi berikutnya.',
  },
]

export default function AboutPreview() {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-deep py-20 md:py-32">
      <div className="grid-lines absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="container-lux relative grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md lg:mx-0">
          <div className="absolute -top-4 -left-4 h-28 w-28 border-t border-l border-gold/25" aria-hidden="true" />
          <div className="absolute -right-4 -bottom-4 h-28 w-28 border-r border-b border-gold/25" aria-hidden="true" />

          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08]">
            <img
              src={jewelry}
              alt="Koleksi perhiasan emas Emaspedia dengan detail rantai halus"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[2s] hover:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden="true" />
          </div>

          <div className="glass absolute -right-3 bottom-8 left-8 rounded-xl p-5 sm:-right-8 sm:left-auto sm:w-[270px]">
            <p className="font-serif text-[1.45rem] leading-snug text-white italic">
              “Kemurnian adalah janji, bukan sekadar klaim.”
            </p>
            <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3">
              <span className="h-8 w-8 rounded-full bg-gold/15 ring-1 ring-gold/30" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-medium text-white/90">Ardhana Wijaya</p>
                <p className="font-mono text-[7.5px] tracking-[0.12em] text-muted/55 uppercase">Founder Emaspedia</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="kicker">Tentang Emaspedia</p>

          <h2 className="mt-5 text-balance font-serif text-[2rem] leading-[1.08] tracking-[-0.035em] text-white sm:text-[2.6rem] lg:text-[2.9rem]">
            Bukan sekadar toko emas.
            <span className="mt-1 block text-white/40 italic">Sebuah rumah untuk nilai Anda.</span>
          </h2>

          <p className="mt-6 text-[14px] leading-[1.8] text-muted sm:text-[14.5px]">
            Berdiri sejak 2020, Emaspedia lahir dari keyakinan sederhana: emas seharusnya dapat dimiliki
            dengan tenang. Kami memadukan pengetahuan pasar, uji kadar XRF, dan layanan yang personal —
            agar setiap keputusan Anda terasa yakin.
          </p>
          <p className="mt-4 text-[14px] leading-[1.8] text-muted/70 sm:text-[14.5px]">
            Dari emas batangan untuk investasi hingga perhiasan untuk momen istimewa, setiap koleksi
            dipilih dengan cermat dan disertai panduan yang jujur.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div key={value.title} className="border-l border-gold/20 pl-4">
                  <Icon className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden="true" />
                  <p className="mt-3 font-serif text-[1.1rem] leading-snug text-white">{value.title}</p>
                  <p className="mt-1 text-[10px] leading-relaxed text-muted/55">{value.description}</p>
                </div>
              )
            })}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button to="/tentang" variant="outline" iconRight={ArrowRight}>
              Kisah Kami
            </Button>
            <Link
              to="/lokasi-cabang"
              className="group inline-flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.1em] text-muted/60 uppercase transition hover:text-gold-light"
            >
              Kunjungi Cabang
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
