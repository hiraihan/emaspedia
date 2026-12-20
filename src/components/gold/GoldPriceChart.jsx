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
import { useTheme } from '../../hooks/useTheme'
import { compactRupiah, rupiah } from '../../utils/format'

function ChartTooltip({ active, payload, label, chart }) {
  if (!active || !payload || !payload.length) return null

  return (
    <div
      className="rounded-xl border px-4 py-3 shadow-2xl backdrop-blur"
      style={{
        backgroundColor: chart.tooltipBg,
        borderColor: chart.tooltipBorder,
        color: chart.tooltipFg,
      }}
    >
      <p className="font-mono text-[11px] tracking-[0.12em] text-fg-muted uppercase">{label}</p>
      <p className="mt-1 font-serif text-[1.2rem]" style={{ color: chart.primary }}>
        {rupiah(payload[0].value)}
      </p>
      <p className="font-mono text-[11px] text-fg-muted">per gram · 24K</p>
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
  const { themeOption } = useTheme()
  const { chart, polarity } = themeOption
  const gradientId = `gold-area-${themeOption.id}-${useId().replace(/:/g, '')}${idSuffix}`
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
              <stop offset="0%" stopColor={chart.primary} stopOpacity={polarity === 'dark' ? 0.36 : 0.28} />
              <stop offset="55%" stopColor={chart.primary} stopOpacity={polarity === 'dark' ? 0.12 : 0.09} />
              <stop offset="100%" stopColor={chart.primary} stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            stroke={chart.grid}
            strokeOpacity={polarity === 'dark' ? 0.55 : 0.75}
            strokeDasharray="2 6"
            vertical={false}
          />

          <XAxis
            dataKey="label"
            tick={{ fill: chart.tick, fontSize: 11.5 }}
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
              tick={{ fill: chart.tick, fontSize: 11.5 }}
              axisLine={false}
              tickLine={false}
              width={60}
            />
          ) : null}

          <Tooltip
            content={<ChartTooltip chart={chart} />}
            cursor={{ stroke: chart.secondary, strokeOpacity: 0.5, strokeDasharray: '4 4' }}
          />

          <Area
            type="monotone"
            dataKey="harga"
            stroke={chart.primary}
            strokeWidth={2.2}
            fill={`url(#${gradientId})`}
            activeDot={{ r: 5, fill: chart.primary, stroke: chart.tooltipBg, strokeWidth: 2 }}
            dot={false}
            animationDuration={900}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
