import {
  ArrowRight,
  Award,
  Check,
  Coins,
  Compass,
  Eye,
  Gem,
  HandCoins,
  HeartHandshake,
  Scale,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Target,
  Wallet,
} from 'lucide-react'
import brandLogo from '../assets/logo-brand.webp'
import goldDetail from '../assets/gold-detail.jpg'
import xrfAnalyzer from '../assets/xrf-analyzer.jpg'
import Button from '../components/ui/Button'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import ContactCTA from './sections/ContactCTA'

const values = [
  {
    icon: Scale,
    title: 'Integritas',
    description:
      'Kami menyampaikan apa adanya — termasuk risiko, biaya, dan batasan dari setiap produk.',
  },
  {
    icon: Gem,
    title: 'Kemurnian',
    description:
      'Setiap gram diuji kadar dengan mesin XRF. Standar fine gold bukan slogan, melainkan proses yang kami jalankan.',
  },
  {
    icon: Eye,
    title: 'Transparansi',
    description:
      'Harga beli dan buyback ditampilkan terbuka. Tidak ada angka yang disembunyikan di balik kalimat.',
  },
  {
    icon: HeartHandshake,
    title: 'Warisan',
    description:
      'Kami membantu Anda membangun nilai yang dapat diteruskan, bukan sekadar transaksi sesaat.',
  },
]

const mission = [
  'Menyediakan emas bersertifikat dengan proses verifikasi yang jelas dan dapat dipertanggungjawabkan.',
  'Menghadirkan pengalaman membeli dan menjual emas yang tenang, personal, dan bebas tekanan.',
  'Mendampingi pelanggan memahami emas sebagai bagian dari perencanaan nilai jangka panjang.',
]

const milestones = [
  {
    year: '2020',
    title: 'Lahir di Seturan',
    description:
      'Emaspedia membuka cabang pertama di Seturan, Sleman, dengan satu prinsip: harga harus bisa dijelaskan.',
  },
  {
    year: '2022',
    title: 'Uji kadar XRF',
    description:
      'Kami menghadirkan mesin XRF agar setiap kadar emas dapat diverifikasi langsung di depan pelanggan, tanpa merusak koleksi.',
  },
  {
    year: '2023',
    title: 'Cabang Godean',
    description:
      'Cabang kedua hadir di Godean, memperluas layanan konsultasi privat dan buyback bagi pelanggan Sleman.',
  },
  {
    year: '2025',
    title: 'Magelang & Klaten',
    description:
      'Jaringan Emaspedia hadir di Magelang dan Klaten, memperluas layanan buyback emas & logam mulia di Jawa Tengah dan DIY.',
  },
  {
    year: '2026',
    title: 'Empat cabang, satu standar',
    description:
      'Hari ini, Emaspedia melayani empat cabang dengan standar uji kadar XRF serta buyback emas & logam mulia yang terpercaya.',
  },
]

const services = [
  {
    icon: HandCoins,
    title: 'Jual emas segala kondisi',
    description:
      'Perhiasan emas, emas tanpa surat, surat luar kota atau luar negeri, emas rusak berbagai kadar, hingga batangan bermerk maupun non-merk — kami beli sesuai kadar dan berat, tanpa potongan.',
  },
  {
    icon: Coins,
    title: 'Jual beli logam mulia',
    description:
      'Melayani jual beli logam mulia Antam, UBS, Dinar, King Halim, Gift Series, dan emas batangan lain dengan harga pasaran hari ini.',
  },
  {
    icon: ScanLine,
    title: 'Cek kadar & timbang gratis',
    description:
      'Timbang digital dilakukan di depan Anda dan kadar emas diuji dengan mesin XRF — gratis saat berkunjung ke cabang.',
  },
  {
    icon: Wallet,
    title: 'Pembayaran aman & COD',
    description:
      'Pembayaran tunai atau transfer M-Banking langsung di lokasi (BCA, BNI, Mandiri, BRI, BSI). Layanan COD tersedia untuk area Yogyakarta–Jawa Tengah.',
  },
]

const servicePerks = [
  'Harga terbaik sesuai kadar, bukan jenis, kondisi, atau model',
  'Timbang digital di depan Anda',
  'Toko fisik nyata di Google Maps',
  'Cek kadar & timbang gratis',
]

const xrfPoints = [
  {
    title: 'Akurasi kadar',
    description:
      'Mesin XRF membaca komposisi logam mulia dan perhiasan hingga kadar sepersekian persen.',
  },
  {
    title: 'Tanpa merusak emas',
    description:
      'Pengujian non-destruktif — bentuk, berat, dan kilau koleksi Anda tetap utuh setelah diuji.',
  },
  {
    title: 'Hasil di depan Anda',
    description:
      'Pengujian dilakukan saat Anda berada di cabang, dan hasilnya menjadi dasar perhitungan buyback.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang Kami"
        current="Tentang Kami"
        title={
          <>
            Kemilau yang lahir
            <br />
            dari <span className="gold-text">kepercayaan.</span>
          </>
        }
        description="Buyback emas & logam mulia, jual emas terpercaya. Sejak 2020, Emaspedia melayani Seturan, Godean, Magelang, dan Klaten dengan uji kadar XRF serta harga yang bisa dijelaskan."
      >
        <div className="grid max-w-xl grid-cols-3 gap-6 border-t border-white/[0.08] pt-6">
          {[
            ['2020', 'Tahun berdiri'],
            ['4', 'Cabang resmi'],
            ['XRF', 'Uji kadar'],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="gold-text nums font-serif text-[1.7rem] leading-none sm:text-[2rem]">{value}</p>
              <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">{label}</p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="section-pad relative overflow-hidden">
        <div className="container-lux grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-md lg:mx-0">
            <div className="absolute -top-4 -left-4 h-32 w-32 border-t border-l border-gold/25" aria-hidden="true" />
            <div className="absolute -right-4 -bottom-4 h-32 w-32 border-r border-b border-gold/25" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[radial-gradient(120%_100%_at_50%_0%,rgba(212,175,55,0.16),transparent_58%),linear-gradient(165deg,#161616,#0b0b0b)]">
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
              <Award className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <p className="mt-3 text-center font-serif text-[1.35rem] leading-snug text-white italic sm:text-[1.45rem]">
                “Kemurnian adalah janji, bukan sekadar klaim.”
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Kisah Kami"
              title={
                <>
                  Dimulai dari satu
                  <br className="hidden sm:block" /> keyakinan <span className="gold-text">sederhana.</span>
                </>
              }
            />
            <p className="mt-6 text-[14.5px] leading-relaxed text-white/90">
              Pendiri Emaspedia membuka cabang pertama di Seturan pada 2020 setelah melihat banyak orang
              membeli emas tanpa benar-benar memahami apa yang mereka miliki. Harga sering berubah tanpa
              penjelasan, dan nilai buyback kerap menjadi kejutan. Dari pengalaman itu, Emaspedia hadir
              sebagai portal edukasi, informasi, dan layanan buyback emas perhiasan serta logam mulia
              segala kondisi.
            </p>
            <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
              Kami memilih arah yang berbeda: menjelaskan dengan sabar, menguji kadar dengan mesin XRF,
              menampilkan harga dua arah, dan membangun hubungan jangka panjang. Dari satu cabang kecil
              di Seturan, Emaspedia tumbuh menjadi rumah emas dengan empat cabang resmi — berpusat di
              Kios Emaspedia Seturan, Sleman, serta hadir di Godean, Magelang, dan Klaten.
            </p>
            <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
              Hari ini, prinsipnya tetap sama — emas yang baik layak disertai penjelasan dan pembuktian
              yang baik.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/lokasi-cabang" variant="outline" iconRight={ArrowRight}>
                Kunjungi Cabang
              </Button>
              <Button to="/kontak" variant="ghost">
                Hubungi Kami
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden border-t border-white/[0.06]">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              eyebrow="Layanan Kami"
              title={
                <>
                  Ada yang bisa kami
                  <br className="hidden sm:block" /> <span className="gold-text">bantu?</span>
                </>
              }
              description="Solusi cepat, mudah, aman, dan terpercaya untuk kebutuhan emas Anda — mulai dari menjual emas tanpa surat hingga jual beli logam mulia."
              className="max-w-2xl"
            />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Reveal key={service.title} delay={index * 0.06}>
                  <div className="card-lux group h-full rounded-2xl p-6 transition-colors duration-300 hover:border-gold/30">
                    <div className="flex items-start justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.02] text-gold transition group-hover:border-gold/30">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.1em] text-muted/85">0{index + 1}</span>
                    </div>
                    <h3 className="mt-5 font-serif text-[1.25rem] leading-snug text-white">{service.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{service.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-4 grid gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5 sm:grid-cols-2 lg:grid-cols-4">
              {servicePerks.map((perk) => (
                <span key={perk} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-white/80">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2.2} aria-hidden="true" />
                  {perk}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-white/[0.06] bg-deep py-20 md:py-28">
        <div className="grid-lines absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="container-lux relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <img
                src={xrfAnalyzer}
                alt="Pengujian kadar emas dengan mesin XRF di Emaspedia"
                className="h-[320px] w-full object-cover sm:h-[380px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" aria-hidden="true" />
              <div className="absolute right-5 bottom-5 left-5 flex items-center gap-3 rounded-xl border border-gold/25 bg-ink/70 p-4 backdrop-blur">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-gold/30 bg-gold/10 text-gold">
                  <ScanLine className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-gold uppercase">XRF Gold Analyzer</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-white/90">
                    Kadar dibaca langsung dari logam, tanpa merusak emas Anda.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Uji Kadar XRF"
              title={
                <>
                  Kemurnian yang bisa
                  <br className="hidden sm:block" /> <span className="gold-text">Anda lihat sendiri.</span>
                </>
              }
              description="Kami tidak meminta Anda percaya pada klaim. Setiap emas yang masuk ke Emaspedia diuji kadar dengan mesin XRF, dan hasilnya dapat Anda saksikan langsung di cabang."
            />

            <ul className="mt-7 space-y-4">
              {xrfPoints.map((point) => (
                <li key={point.title} className="flex gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-gold/25 text-gold">
                    <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[14px] font-medium text-white">{point.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{point.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/lokasi-cabang" iconRight={ArrowRight}>
                Uji di Cabang Terdekat
              </Button>
              <Button to="/kontak" variant="ghost">
                Tanya Advisor
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-white/[0.06] bg-deep py-20 md:py-32">
        <div className="grid-lines absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="container-lux relative">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Visi & Misi"
              title="Arah yang kami jaga."
              description="Bukan sekadar menjadi besar, tetapi menjadi tempat yang layak dipercaya untuk nilai keluarga."
              className="max-w-3xl"
            />
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-5xl gap-4 lg:grid-cols-2">
            <Reveal>
              <div className="card-lux relative h-full overflow-hidden rounded-2xl p-7 sm:p-9">
                <div className="gold-bg absolute inset-x-0 top-0 h-px opacity-50" aria-hidden="true" />
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold/25 bg-gold/[0.07] text-gold">
                  <Target className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-[11px] font-medium tracking-[0.12em] text-gold uppercase">Visi</p>
                <p className="mt-3 font-serif text-[1.5rem] leading-[1.35] text-white sm:text-[1.7rem]">
                  Menjadi rumah emas paling dipercaya di Indonesia — tempat setiap keluarga dapat
                  menyimpan dan mewariskan nilai dengan tenang.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-lux h-full rounded-2xl p-7 sm:p-9">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold/25 bg-gold/[0.07] text-gold">
                  <Compass className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="mt-6 font-mono text-[11px] font-medium tracking-[0.12em] text-gold uppercase">Misi</p>
                <ul className="mt-4 space-y-4">
                  {mission.map((item, index) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-0.5 grid h-5.5 w-5.5 shrink-0 place-items-center rounded-full border border-gold/30 text-[11px] font-semibold text-gold-light">
                        {index + 1}
                      </span>
                      <p className="text-[13.5px] leading-relaxed text-muted">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              eyebrow="Nilai Perusahaan"
              title={
                <>
                  Empat prinsip yang
                  <br className="hidden sm:block" /> tidak kami <span className="gold-text">kompromikan.</span>
                </>
              }
              description="Nilai-nilai ini menjadi dasar setiap keputusan — dari memilih pemasok hingga menyusun kalimat dalam halaman ini."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={index * 0.06}>
                  <div className="card-lux group h-full rounded-2xl p-6 transition-colors duration-300 hover:border-gold/30">
                    <div className="flex items-start justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.02] text-gold transition group-hover:border-gold/30">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.1em] text-muted/85">0{index + 1}</span>
                    </div>
                    <h3 className="mt-5 font-serif text-[1.25rem] leading-snug text-white">{value.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{value.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="relative border-y border-white/[0.06] bg-deep py-20 md:py-32">
        <div className="container-lux">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Perjalanan Kami"
                  title={
                    <>
                      Tumbuh perlahan,
                      <br /> menjaga <span className="gold-text">standar.</span>
                    </>
                  }
                  description="Kami tidak mengejar jumlah cabang tercepat. Kami memilih tumbuh bersama kepercayaan pelanggan."
                />
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                  <p className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">2020 — 2026</p>
                </div>
              </div>
            </Reveal>

            <div>
              {milestones.map((milestone, index) => (
                <Reveal key={milestone.year} delay={index * 0.04}>
                  <div className="relative border-l border-white/[0.09] pb-9 pl-8 last:pb-0">
                    <span
                      className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_0_5px_rgba(212,175,55,0.08)]"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-[11.5px] tracking-[0.08em] text-gold-light">{milestone.year}</p>
                    <h3 className="mt-2 font-serif text-[1.3rem] leading-snug text-white">{milestone.title}</h3>
                    <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-muted">{milestone.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-lux">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <img
                src={goldDetail}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" aria-hidden="true" />
              <div className="relative flex items-center p-8 sm:p-12 lg:min-h-[420px] lg:p-16">
                <div className="max-w-lg">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.1em] text-gold uppercase">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Komitmen Emaspedia
                  </span>
                  <h2 className="mt-4 text-balance font-serif text-[1.9rem] leading-[1.12] tracking-[-0.035em] text-white sm:text-[2.35rem] lg:text-[2.7rem]">
                    Emas terbaik tidak hanya dinilai dari kilaunya,
                    <span className="gold-text block">tetapi dari cara ia diperoleh.</span>
                  </h2>
                  <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/85">
                    Kami menjaga rantai pasok, verifikasi, dan layanan purna jual dengan standar yang
                    sama seperti kami memilih setiap koleksi.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button to="/kontak" iconRight={ArrowRight}>
                      Mulai Konsultasi
                    </Button>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/50 px-4 py-2.5 text-[11px] tracking-[0.1em] text-muted uppercase">
                      <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      Uji Kadar XRF · SNI Standard
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
