const SELL_PER_GRAM = 1_485_000
const BUYBACK_PER_GRAM = 1_372_000
const DAY_CHANGE = 12_500

const roundTo = (value, step = 500) => Math.round(value / step) * step

export const weightOptions = [0.5, 1, 2, 5, 10, 25, 50, 100, 250, 1000]

export const gold = {
  label: 'Emas Batangan 24K',
  purity: '99,99%',
  updatedAt: '10 Desember 2026, 09.15 WIB',
  updatedTime: '09.15 WIB',
  disclaimer:
    'Seluruh harga pada halaman ini adalah data simulasi untuk keperluan tampilan. Emaspedia tidak mengklaim harga sebagai real-time. Harga final mengikuti konfirmasi resmi dari tim kami.',
  sellPerGram: SELL_PER_GRAM,
  buybackPerGram: BUYBACK_PER_GRAM,
  dayChange: DAY_CHANGE,
  dayChangePct: (DAY_CHANGE / (SELL_PER_GRAM - DAY_CHANGE)) * 100,
  openPrice: SELL_PER_GRAM - DAY_CHANGE,
}

export const priceForWeight = (weight) => roundTo(SELL_PER_GRAM * weight, 500)
export const buybackForWeight = (weight) => roundTo(BUYBACK_PER_GRAM * weight, 500)

export const weightPrices = weightOptions.map((weight, index) => {
  const variations = [0.72, 0.85, 0.88, 0.94, 1.02, 1.08, 1.12, 1.16, 1.2, 1.24]
  const sell = priceForWeight(weight)
  const buy = buybackForWeight(weight)
  return {
    weight,
    sell,
    buy,
    changePct: variations[index] ?? 0.85,
    change: roundTo(sell * (variations[index] ?? 0.85) * 0.01, 500),
  }
})

const monthShort = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

const pseudoRandom = (seed) => {
  const x = Math.sin(seed * 12.9898 + 4.1414) * 43758.5453
  return x - Math.floor(x)
}

function makeSeries({ count, start, end, labels, amplitude = 3500, seed = 1 }) {
  return Array.from({ length: count }, (_, index) => {
    if (index === count - 1) return { label: labels[index], harga: end }
    const progress = count === 1 ? 1 : index / (count - 1)
    const trend = start + (end - start) * progress
    const wave = Math.sin(index * 1.62 + seed) * amplitude + Math.sin(index * 0.57 + seed * 2.3) * amplitude * 0.55
    const noise = (pseudoRandom(index + seed * 17) - 0.5) * amplitude * 1.5
    return {
      label: labels[index],
      harga: Math.max(1_000_000, Math.round((trend + wave + noise) / 1000) * 1000),
    }
  })
}

function dateLabels(count, stepDays) {
  const end = new Date(Date.UTC(2026, 11, 10))
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(end)
    date.setUTCDate(end.getUTCDate() - (count - 1 - index) * stepDays)
    return `${date.getUTCDate()} ${monthShort[date.getUTCMonth()]}`
  })
}

const intradayLabels = [
  '09.00',
  '10.00',
  '11.00',
  '12.00',
  '13.00',
  '14.00',
  '15.00',
  '16.00',
  '17.00',
  '18.00',
  '19.00',
  '20.00',
]

const weeklyLabels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
const yearlyLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

const rawSeries = [
  {
    id: '1D',
    label: '1 Hari',
    data: makeSeries({
      count: 12,
      start: 1_472_500,
      end: SELL_PER_GRAM,
      labels: intradayLabels,
      amplitude: 2600,
      seed: 3,
    }),
  },
  {
    id: '1W',
    label: '1 Minggu',
    data: makeSeries({
      count: 7,
      start: 1_463_000,
      end: SELL_PER_GRAM,
      labels: weeklyLabels,
      amplitude: 4200,
      seed: 7,
    }),
  },
  {
    id: '1M',
    label: '1 Bulan',
    data: makeSeries({
      count: 20,
      start: 1_418_000,
      end: SELL_PER_GRAM,
      labels: dateLabels(20, 1),
      amplitude: 5200,
      seed: 11,
    }),
  },
  {
    id: '3M',
    label: '3 Bulan',
    data: makeSeries({
      count: 12,
      start: 1_352_000,
      end: SELL_PER_GRAM,
      labels: dateLabels(12, 8),
      amplitude: 7000,
      seed: 19,
    }),
  },
  {
    id: '1Y',
    label: '1 Tahun',
    data: makeSeries({
      count: 12,
      start: 1_215_000,
      end: SELL_PER_GRAM,
      labels: yearlyLabels,
      amplitude: 11_000,
      seed: 27,
    }),
  },
]

export const goldSeries = rawSeries.map((series) => {
  const values = series.data.map((point) => point.harga)
  const first = values[0]
  const last = values[values.length - 1]
  return {
    ...series,
    high: Math.max(...values),
    low: Math.min(...values),
    change: last - first,
    changePct: ((last - first) / first) * 100,
    startValue: first,
    endValue: last,
  }
})

export const marketStats = {
  high: priceForWeight(1) + 9_000,
  low: priceForWeight(1) - 11_500,
  open: gold.openPrice,
  close: SELL_PER_GRAM,
  volumeLabel: '1.248 kg',
  transactions: 386,
}
