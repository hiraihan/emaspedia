import { ArrowRight, ArrowUpRight, Gem, HeartHandshake, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import brandLogo from '../../assets/logo-brand.webp'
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

          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(120%_100%_at_50%_0%,rgba(212,175,55,0.16),transparent_58%),linear-gradient(165deg,#161616,#0b0b0b)]">
            <div className="flex aspect-[4/5] items-center justify-center p-8 sm:p-10">
              <img
                src={brandLogo}
                alt="Logo Emaspedia — buyback emas & logam mulia"
                className="max-h-full w-full object-contain drop-shadow-[0_24px_50px_rgba(0,0,0,0.6)] transition-transform duration-[2s] hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/70 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="glass relative z-10 mx-4 -mt-10 rounded-xl p-5 sm:mx-8">
            <p className="text-center font-serif text-[1.35rem] leading-snug text-white italic sm:text-[1.45rem]">
              “Kemurnian adalah janji, bukan sekadar klaim.”
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="kicker">Tentang Emaspedia</p>

          <h2 className="mt-5 text-balance font-serif text-[2rem] leading-[1.08] tracking-[-0.035em] text-white sm:text-[2.6rem] lg:text-[2.9rem]">
            Bukan sekadar toko emas.
            <span className="mt-1 block text-white/80 italic">Sebuah rumah untuk nilai Anda.</span>
          </h2>

          <p className="mt-6 text-[14.5px] leading-[1.8] text-white/90 sm:text-[15px]">
            Berdiri sejak 2020, Emaspedia lahir dari keyakinan sederhana: emas seharusnya dapat dimiliki
            dengan tenang. Kami memadukan pengetahuan pasar, uji kadar XRF, dan layanan yang personal —
            agar setiap keputusan Anda terasa yakin.
          </p>
          <p className="mt-4 text-[14.5px] leading-[1.8] text-muted sm:text-[15px]">
            Dari emas batangan untuk investasi hingga perhiasan untuk momen istimewa, setiap koleksi
            dipilih dengan cermat dan disertai panduan yang jujur. Kami juga menerima emas perhiasan
            dan logam mulia dalam kondisi apa pun — tanpa surat sekalipun — dengan harga yang dihitung
            dari kadar dan berat.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div key={value.title} className="border-l border-gold/25 pl-4">
                  <Icon className="h-4.5 w-4.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
                  <p className="mt-3 font-serif text-[1.15rem] leading-snug text-white">{value.title}</p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{value.description}</p>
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
              className="group inline-flex items-center gap-1.5 font-mono text-[11.5px] tracking-[0.08em] text-muted uppercase transition hover:text-gold-light"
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
