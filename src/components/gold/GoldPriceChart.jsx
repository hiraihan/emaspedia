import { useId } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { compactRupiah, rupiah } from '../../utils/format'

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null

  return (
    <div className="rounded-xl border border-gold/25 bg-ink/95 px-4 py-3 shadow-2xl backdrop-blur">
      <p className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">{label}</p>
      <p className="mt-1 font-serif text-[1.2rem] text-gold-light">{rupiah(payload[0].value)}</p>
      <p className="font-mono text-[11px] text-muted">per gram · 24K</p>
    </div>
  )
}

export default function GoldPriceChart({
  data,
  height = 320,
  showYAxis = true,
  className = '',
  idSuffix = '',
}) {
  const gradientId = `gold-area-${useId().replace(/:/g, '')}${idSuffix}`
  const values = data.map((point) => point.harga)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const padding = Math.max(8000, Math.round((max - min) * 0.18))
  const domain = [Math.floor((min - padding) / 1000) * 1000, Math.ceil((max + padding) / 1000) * 1000]

  return (
    <div className={className} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.34} />
              <stop offset="55%" stopColor="#D4AF37" stopOpacity={0.12} />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="#3A3320" strokeOpacity={0.5} strokeDasharray="2 6" vertical={false} />

          <XAxis
            dataKey="label"
            tick={{ fill: '#b8b8b8', fontSize: 11.5 }}
            axisLine={false}
            tickLine={false}
            tickMargin={12}
            minTickGap={26}
            interval="preserveStartEnd"
          />

          {showYAxis ? (
            <YAxis
              domain={domain}
              tickFormatter={compactRupiah}
              tick={{ fill: '#b8b8b8', fontSize: 11.5 }}
              axisLine={false}
              tickLine={false}
              width={60}
            />
          ) : null}

          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: '#D4AF37', strokeOpacity: 0.35, strokeDasharray: '4 4' }}
          />

          <Area
            type="monotone"
            dataKey="harga"
            stroke="#D4AF37"
            strokeWidth={2}
            fill={`url(#${gradientId})`}
            activeDot={{ r: 4, fill: '#F2D675', stroke: '#0B0B0B', strokeWidth: 2 }}
            dot={false}
            animationDuration={900}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
