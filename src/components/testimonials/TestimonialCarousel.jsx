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
      className={`card-lux relative overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <Quote
        className="pointer-events-none absolute top-6 right-6 h-20 w-20 text-accent/10"
        strokeWidth={1}
        aria-hidden="true"
      />

      <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
        <div className="relative flex flex-col justify-between gap-8 border-b border-edge bg-card-header/40 p-7 lg:border-r lg:border-b-0 lg:p-8">
          <div>
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <span className="absolute -inset-1 rounded-full border border-accent-border" aria-hidden="true" />
                <span
                  className="grid h-16 w-16 place-items-center rounded-full bg-accent-soft text-accent-ink ring-1 ring-accent-border"
                  aria-hidden="true"
                >
                  <User className="h-7 w-7" strokeWidth={1.5} />
                </span>
              </div>
              <div>
                <p className="font-serif text-[1.2rem] leading-none text-fg">{active.name}</p>
                <p className="mt-1 text-[12.5px] text-fg-muted">
                  {active.role} · {active.city}
                </p>
                <StarRating rating={active.rating} className="mt-2" />
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t border-edge pt-5 text-[12px] text-fg-muted">
              <p className="flex items-center gap-2">
                <BadgeCheck className="h-3.5 w-3.5 text-accent" strokeWidth={1.7} aria-hidden="true" />
                Pelanggan terverifikasi
              </p>
              <p className="pl-[22px] text-fg-secondary">Cabang {active.branch}</p>
            </div>
          </div>

          <div className="hidden lg:block">
            <p className="font-mono text-[11px] tracking-[0.12em] text-fg-muted uppercase">Testimoni pilihan</p>
            <p className="mt-2 font-serif text-3xl text-fg-faint/55">
              {String(safeIndex + 1).padStart(2, '0')}
              <span className="text-base text-fg-faint/75"> / {String(items.length).padStart(2, '0')}</span>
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
                <p className="text-[15px] leading-relaxed text-fg sm:text-[17px] sm:leading-[1.75]">
                  “{active.quote}”
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="h-px w-7 bg-secondary" aria-hidden="true" />
                  <p className="text-[12px] font-medium tracking-[0.06em] text-secondary-ink">{active.highlight}</p>
                </div>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-edge pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Testimoni sebelumnya"
                className="grid h-9 w-9 place-items-center rounded-full border border-edge bg-surface-inset/60 text-fg-muted transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-ink"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Testimoni berikutnya"
                className="grid h-9 w-9 place-items-center rounded-full border border-edge bg-surface-inset/60 text-fg-muted transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-ink"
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
                    itemIndex === safeIndex ? 'w-6 bg-accent-solid' : 'w-1.5 bg-edge-strong hover:bg-accent/60'
                  }`}
                />
              ))}
            </div>

            <p className="text-[11px] tracking-[0.12em] text-fg-muted uppercase lg:hidden">
              {safeIndex + 1} / {items.length}
            </p>
            <p className="hidden text-[11px] tracking-[0.12em] text-fg-muted uppercase lg:block">{active.date}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
