import { Star } from 'lucide-react'

export default function StarRating({ rating = 5, className = '', size = 'sm' }) {
  const sizeClass = size === 'lg' ? 'h-4.5 w-4.5' : size === 'md' ? 'h-4 w-4' : 'h-3 w-3'

  return (
    <div
      className={`flex items-center gap-1 ${className}`}
      role="img"
      aria-label={`Rating ${rating} dari 5 bintang`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={`${sizeClass} ${
            index < Math.round(rating) ? 'fill-gold text-gold' : 'fill-transparent text-line'
          }`}
          strokeWidth={1.2}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}
