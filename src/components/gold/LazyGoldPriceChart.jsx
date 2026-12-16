import { lazy, Suspense } from 'react'

const GoldPriceChart = lazy(() => import('./GoldPriceChart'))

function ChartSkeleton({ height = 320, className = '' }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/[0.06] bg-ink/30 ${className}`}
      style={{ height }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 flex items-end gap-1.5 p-5 opacity-40">
        {[38, 52, 44, 66, 58, 74, 62, 82, 70, 88, 78, 94].map((value, index) => (
          <span
            key={index}
            className="flex-1 animate-pulse rounded-t-sm bg-gradient-to-t from-gold/25 to-gold/5"
            style={{ height: `${value}%`, animationDelay: `${index * 60}ms` }}
          />
        ))}
      </div>
      <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </div>
  )
}

export default function LazyGoldPriceChart(props) {
  return (
    <Suspense fallback={<ChartSkeleton height={props.height} className={props.className} />}>
      <GoldPriceChart {...props} />
    </Suspense>
  )
}
