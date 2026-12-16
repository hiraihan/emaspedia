import { motion, useReducedMotion } from 'framer-motion'
import { BadgeCheck, Quote } from 'lucide-react'
import StarRating from '../ui/StarRating'

export default function TestimonialCard({ testimonial }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.3 }}
      className="card-lux relative flex h-full flex-col overflow-hidden rounded-2xl p-6"
    >
      <Quote className="absolute top-5 right-5 h-10 w-10 text-gold/[0.07]" strokeWidth={1} aria-hidden="true" />

      <StarRating rating={testimonial.rating} />
      <p className="mt-4 flex-1 font-serif text-[15.5px] leading-[1.7] text-white/85">“{testimonial.quote}”</p>
      <p className="mt-4 border-l border-gold/30 pl-3 font-mono text-[9px] leading-relaxed tracking-[0.03em] text-gold-light/70">
        {testimonial.highlight}
      </p>

      <div className="mt-5 flex items-center gap-3 border-t border-white/[0.07] pt-4">
        <img
          src={testimonial.avatar}
          alt={`Foto ${testimonial.name}`}
          className="h-10 w-10 rounded-full object-cover ring-1 ring-gold/30"
          loading="lazy"
        />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 truncate font-sans text-[11.5px] font-medium text-white">
            {testimonial.name}
            <BadgeCheck className="h-3 w-3 shrink-0 text-gold/70" strokeWidth={1.8} aria-hidden="true" />
          </p>
          <p className="mt-0.5 truncate text-[9px] text-muted/50">
            {testimonial.role} · {testimonial.city}
          </p>
        </div>
        <span className="shrink-0 text-[8px] tracking-[0.1em] text-muted/30 uppercase">{testimonial.date}</span>
      </div>
    </motion.article>
  )
}
