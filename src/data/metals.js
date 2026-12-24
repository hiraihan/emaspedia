import { gold } from './gold'

const roundTo = (value, step = 1000) => Math.round(value / step) * step

const bullionBase = gold.buybackPerGram

// Harga buyback simulasi per gram untuk logam mulia (batangan & koin).
export const bullionBars = [
  {
    id: 'antam-2026',
    label: 'Antam 2026 - 2027',
    detail: 'Certicard baru',
    purity: 0.9999,
    pricePerGram: bullionBase,
  },
  {
    id: 'antam-retro',
    label: 'Antam Retro/Non-RM',
    detail: 'Kemasan tahun 2020 kebawah',
    purity: 0.9999,
    pricePerGram: roundTo(bullionBase * 0.985),
  },
  {
    id: 'antam-old',
    label: 'Antam Old',
    detail: 'Berbagai kemasan tahun 2025 kebawah',
    purity: 0.9999,
    pricePerGram: roundTo(bullionBase * 0.97),
  },
  {
    id: 'harta-ubs',
    label: 'Harta / UBS',
    detail: 'Galeri24 & ritel',
    purity: 0.999,
    pricePerGram: roundTo(bullionBase * 0.98),
  },
  {
    id: 'galeri24',
    label: 'Galeri24',
    detail: 'Segala jenis merk Galeri24 Pegadaian',
    purity: 0.999,
    pricePerGram: roundTo(bullionBase * 0.975),
  },
  {
    id: 'brand-lain',
    label: 'Brand lain',
    detail: 'Emas batangan berbagai merk kadar 99,99%',
    purity: 0.999,
    pricePerGram: roundTo(bullionBase * 0.955),
  },
  {
    id: 'perak',
    label: 'Perak',
    detail: 'Menerima Perak 99,99% dan Berbagai Kadar lainnya',
    purity: 0.9999,
    pricePerGram: 27000,
  },
]

const jewelryBase = roundTo(bullionBase * 0.92)

// Harga buyback simulasi perhiasan mengikuti kadar karat.
export const jewelryKarats = [
  { karat: 24, purity: 0.999 },
  { karat: 23, purity: 0.958 },
  { karat: 22, purity: 0.916 },
  { karat: 21, purity: 0.875 },
  { karat: 20, purity: 0.833 },
  { karat: 18, purity: 0.75 },
  { karat: 17, purity: 0.708 },
  { karat: 16, purity: 0.667 },
  { karat: 14, purity: 0.585 },
  { karat: 12, purity: 0.5 },
  { karat: 10, purity: 0.417 },
  { karat: 8, purity: 0.333 },
].map((item) => ({
  ...item,
  id: `k${item.karat}`,
  label: `${item.karat}K`,
  detail: 'Perhiasan',
  pricePerGram: roundTo(jewelryBase * (item.karat / 24)),
}))

export const metalTypes = [
  {
    id: 'bullion',
    label: 'Logam Mulia',
    description: 'Batangan & koin',
    variantLabel: 'Merek / seri logam mulia',
  },
  {
    id: 'jewelry',
    label: 'Perhiasan',
    description: 'Cincin & kalung',
    variantLabel: 'Kadar perhiasan',
  },
]

export const metalTypeLabel = (id) =>
  metalTypes.find((type) => type.id === id)?.label ?? metalTypes[0].label

export function variantsFor(type) {
  return type === 'jewelry' ? jewelryKarats : bullionBars
}

export function findVariant(type, id) {
  const list = variantsFor(type)
  return list.find((item) => item.id === id) ?? list[0]
}
