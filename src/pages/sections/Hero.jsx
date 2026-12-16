import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Calculator, Clock, Gem, MapPin, ScanLine, ShieldCheck, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import storefront from '../../assets/storefront.webp'
import { gold, priceForWeight } from '../../data/gold'
import { formatPercent, rupiah } from '../../utils/format'
import Button from '../../components/ui/Button'

const stats = [
  { icon: Gem, value: '6+', label: 'Tahun pengalaman' },
  { icon: ScanLine, value: 'XRF', label: 'Uji kadar' },
  { icon: ShieldCheck, value: '99,99%', label: 'Kemurnian emas' },
]

export default function Hero() {
  const reduceMotion = useReducedMotion()

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  }

  const containerDelayed = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section className="relative overflow-hidden bg-ink lg:min-h-[100svh]">
      <div className="absolute inset-0 hidden lg:block" aria-hidden="true">
        <img
          src={storefront}
          alt=""
          className="h-full w-full origin-top scale-[1.08] object-cover object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-ink/20" />
        <div className="absolute inset-x-0 top-0 h-[34%] bg-gradient-to-b from-ink via-ink/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-t from-ink via-ink/80 to-transparent" />
        <div className="absolute inset-y-0 left-0 hidden w-[42%] bg-gradient-to-r from-ink/85 via-ink/30 to-transparent lg:block" />
      </div>

      <div className="container-lux relative pt-28 pb-12 sm:pb-14 lg:flex lg:min-h-[100svh] lg:flex-col lg:pb-10">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : 'hidden'}
          animate="show"
          className="max-w-3xl"
        >
          <motion.p variants={item} className="kicker">
            Buyback Emas &amp; Logam Mulia
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-5 text-balance font-serif text-[clamp(1.95rem,3.9vw,3.5rem)] leading-[1.06] tracking-[-0.04em] text-white"
          >
            Kemilau yang abadi,
            <span className="gold-text mt-1 block italic">nilai yang bertumbuh.</span>
          </motion.h1>
        </motion.div>

        <div className="relative mt-5 -mx-6 h-[230px] overflow-hidden sm:-mx-8 sm:h-[320px] lg:hidden">
          <img
            src={storefront}
            alt="Cabang Emaspedia saat malam hari"
            className="h-full w-full object-cover object-[center_70%]"
            fetchPriority="high"
          />
          <div
            className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-ink to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink to-transparent"
            aria-hidden="true"
          />
        </div>

        <motion.div
          variants={containerDelayed}
          initial={reduceMotion ? false : 'hidden'}
          animate="show"
          className="grid grid-cols-1 gap-8 pt-9 lg:mt-auto lg:grid-cols-[minmax(0,450px)_1fr] lg:items-end lg:pt-16"
        >
          <div>
            <motion.p
              variants={item}
              className="max-w-[44ch] text-[14px] leading-[1.85] text-white/70 sm:text-[14.5px]"
            >
              Buyback emas &amp; logam mulia, jual emas terpercaya. Sejak 2020, Emaspedia melayani
              Seturan, Godean, Magelang, dan Klaten dengan uji kadar XRF, harga transparan, serta standar
              kemurnian 99,99%.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center"
            >
              <Button to="/harga-emas" size="lg" iconRight={ArrowRight} className="w-full sm:w-auto">
                Lihat Harga Emas
              </Button>
              <Button
                to="/kalkulator"
                size="lg"
                variant="ghost"
                icon={Calculator}
                className="w-full sm:w-auto"
              >
                Hitung Emas
              </Button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-8 grid grid-cols-3 gap-3 sm:flex sm:items-start sm:gap-7"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className={`flex items-start gap-2 sm:gap-2.5 ${
                      index > 0 ? 'sm:border-l sm:border-white/10 sm:pl-7' : ''
                    }`}
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold/70" strokeWidth={1.4} aria-hidden="true" />
                    <div>
                      <p className="font-sans text-[16px] leading-none font-semibold text-white sm:text-[17px]">
                        {stat.value}
                      </p>
                      <p className="mt-1.5 font-mono text-[8.5px] leading-[1.5] tracking-[0.08em] text-muted/60 uppercase sm:text-[9px]">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                )
              })}
            </motion.div>

            <motion.div
              variants={item}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[8.5px] tracking-[0.1em] text-white/45 uppercase sm:text-[9px]"
            >
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-3 w-3 text-gold/70" strokeWidth={1.6} aria-hidden="true" />
                SNI Standard
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-gold/70" strokeWidth={1.6} aria-hidden="true" />
                4 cabang resmi
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3 text-gold/70" strokeWidth={1.6} aria-hidden="true" />
                Buka setiap hari
              </span>
            </motion.div>
          </div>

          <motion.div variants={item} className="hidden justify-self-end lg:block">
            <div className="glass flex items-center gap-6 rounded-xl px-5 py-4">
              <div>
                <p className="font-mono text-[8px] tracking-[0.14em] text-muted/55 uppercase">
                  Harga 1 gram · 24K
                </p>
                <p className="nums mt-1.5 font-serif text-[1.6rem] leading-none text-white">
                  {rupiah(priceForWeight(1))}
                </p>
              </div>
              <span className="h-10 w-px bg-white/10" aria-hidden="true" />
              <div className="flex flex-col items-start gap-1.5">
                <span className="inline-flex items-center gap-1 font-mono text-[9px] text-gold-light">
                  <TrendingUp className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                  {formatPercent(gold.dayChangePct)}
                </span>
                <Link
                  to="/harga-emas"
                  className="group inline-flex items-center gap-1 font-mono text-[8px] tracking-[0.06em] text-white/45 uppercase transition hover:text-gold-light"
                >
                  Hari ini
                  <ArrowRight className="h-2.5 w-2.5 transition group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
