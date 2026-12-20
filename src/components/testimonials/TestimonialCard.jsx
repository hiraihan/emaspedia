import { motion, useReducedMotion } from 'framer-motion'
import { BadgeCheck, Quote, User } from 'lucide-react'
import StarRating from '../ui/StarRating'

export default function TestimonialCard({ testimonial }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.3 }}
      className="card-lux relative flex h-full flex-col overflow-hidden rounded-2xl p-6"
    >
      <Quote className="absolute top-5 right-5 h-10 w-10 text-accent/10" strokeWidth={1} aria-hidden="true" />

      <StarRating rating={testimonial.rating} />
      <p className="mt-4 flex-1 font-serif text-[15.5px] leading-[1.7] text-fg">“{testimonial.quote}”</p>
      <p className="mt-4 border-l-2 border-secondary pl-3 font-mono text-[11.5px] leading-relaxed tracking-[0.02em] text-secondary-ink">
        {testimonial.highlight}
      </p>

      <div className="mt-5 flex items-center gap-3 border-t border-edge pt-4">
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink ring-1 ring-accent-border"
          aria-hidden="true"
        >
          <User className="h-4 w-4" strokeWidth={1.6} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 truncate font-sans text-[13px] font-medium text-fg">
            {testimonial.name}
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.8} aria-hidden="true" />
          </p>
          <p className="mt-0.5 truncate text-[11.5px] text-fg-muted">
            {testimonial.role} · {testimonial.city}
          </p>
        </div>
        <span className="shrink-0 text-[11px] tracking-[0.06em] text-fg-faint uppercase">{testimonial.date}</span>
      </div>
    </motion.article>
  )
}
