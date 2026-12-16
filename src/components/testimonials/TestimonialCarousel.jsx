import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, BadgeCheck, Quote, User } from 'lucide-react'
import StarRating from '../ui/StarRating'

export default function TestimonialCarousel({ items = [], className = '' }) {
  const [[index, direction], setState] = useState([0, 0])
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()

  const paginate = useCallback(
    (step) => {
      if (items.length === 0) return
      setState(([current]) => [(current + step + items.length) % items.length, step])
    },
    [items.length],
  )

  const goTo = (target) => {
    setState(([current]) => [target, target > current ? 1 : -1])
  }

  useEffect(() => {
    if (paused || items.length < 2) return undefined
    const timer = setInterval(() => {
      setState(([current]) => [(current + 1) % items.length, 1])
    }, 8000)
    return () => clearInterval(timer)
  }, [paused, items.length])

  if (!items || items.length === 0) return null

  const safeIndex = index % items.length
  const active = items[safeIndex]

  const variants = {
    enter: (step) => ({ opacity: 0, x: step > 0 ? 36 : -36 }),
    center: { opacity: 1, x: 0 },
    exit: (step) => ({ opacity: 0, x: step > 0 ? -28 : 28 }),
  }

  return (
    <div
      className={`card-lux relative overflow-hidden rounded-2xl ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="gold-bg absolute inset-x-0 top-0 h-px opacity-60" aria-hidden="true" />
      <Quote
        className="pointer-events-none absolute top-6 right-6 h-20 w-20 text-gold/[0.06]"
        strokeWidth={1}
        aria-hidden="true"
      />

      <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
        <div className="relative flex flex-col justify-between gap-8 border-b border-white/[0.07] p-7 lg:border-r lg:border-b-0 lg:p-8">
          <div>
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <span className="absolute -inset-1 rounded-full border border-gold/25" aria-hidden="true" />
                <span
                  className="grid h-16 w-16 place-items-center rounded-full bg-gold/[0.08] text-gold-light ring-1 ring-gold/25"
                  aria-hidden="true"
                >
                  <User className="h-7 w-7" strokeWidth={1.5} />
                </span>
              </div>
              <div>
                <p className="font-serif text-[1.2rem] leading-none text-white">{active.name}</p>
                <p className="mt-1 text-[12.5px] text-muted">
                  {active.role} · {active.city}
                </p>
                <StarRating rating={active.rating} className="mt-2" />
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t border-white/[0.08] pt-5 text-[12px] text-muted">
              <p className="flex items-center gap-2">
                <BadgeCheck className="h-3.5 w-3.5 text-gold" strokeWidth={1.7} aria-hidden="true" />
                Pelanggan terverifikasi
              </p>
              <p className="pl-[22px]">Cabang {active.branch}</p>
            </div>
          </div>

          <div className="hidden lg:block">
            <p className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">Testimoni pilihan</p>
            <p className="mt-2 font-serif text-3xl text-white/10">
              {String(safeIndex + 1).padStart(2, '0')}
              <span className="text-base text-white/20"> / {String(items.length).padStart(2, '0')}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col p-7 sm:p-8 lg:p-9">
          <div className="min-h-[190px] flex-1 sm:min-h-[200px]">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.blockquote
                key={active.id}
                custom={direction}
                variants={reduceMotion ? undefined : variants}
                initial={reduceMotion ? false : 'enter'}
                animate="center"
                exit={reduceMotion ? undefined : 'exit'}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[15px] leading-relaxed text-white/90 sm:text-[17px] sm:leading-[1.75]">
                  “{active.quote}”
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="h-px w-7 bg-gold/70" aria-hidden="true" />
                  <p className="text-[12px] tracking-[0.06em] text-gold-light">{active.highlight}</p>
                </div>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Testimoni sebelumnya"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-muted transition hover:border-gold/50 hover:text-gold-light"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Testimoni berikutnya"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-muted transition hover:border-gold/50 hover:text-gold-light"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {items.map((item, itemIndex) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(itemIndex)}
                  aria-label={`Tampilkan testimoni ${item.name}`}
                  aria-current={itemIndex === safeIndex}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    itemIndex === safeIndex ? 'w-6 bg-gold' : 'w-1.5 bg-white/20 hover:bg-gold/50'
                  }`}
                />
              ))}
            </div>

            <p className="text-[11px] tracking-[0.12em] text-muted uppercase lg:hidden">
              {safeIndex + 1} / {items.length}
            </p>
            <p className="hidden text-[11px] tracking-[0.12em] text-muted uppercase lg:block">{active.date}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
