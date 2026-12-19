const numberFormatter = new Intl.NumberFormat('id-ID')

export function formatNumber(value, fractionDigits = 0) {
  if (!Number.isFinite(Number(value))) return '—'
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(Number(value))
}

export function rupiah(value) {
  if (!Number.isFinite(Number(value))) return '—'
  return `Rp ${numberFormatter.format(Math.round(Number(value)))}`
}

export function compactRupiah(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return '—'
  if (Math.abs(number) >= 1_000_000_000) return `${(number / 1_000_000_000).toFixed(1).replace('.', ',')} M`
  if (Math.abs(number) >= 1_000_000) return `${(number / 1_000_000).toFixed(2).replace('.', ',')} jt`
  if (Math.abs(number) >= 1_000) return `${Math.round(number / 1_000)} rb`
  return formatNumber(number)
}

export function formatGram(value) {
  return `${formatNumber(value, Number.isInteger(Number(value)) ? 0 : 1)} gr`
}

export function formatPercent(value, withSign = true) {
  const number = Number(value)
  if (!Number.isFinite(number)) return '—'
  const sign = withSign && number > 0 ? '+' : ''
  return `${sign}${number.toFixed(2).replace('.', ',')}%`
}

export function stripPurityPercent(label) {
  if (!label) return ''
  return String(label)
    .replace(/\b(?:kadar|kemurnian)\s+\d+(?:[.,]\d+)?\s*%/gi, '')
    .replace(/\d+(?:[.,]\d+)?\s*%/g, '')
    .replace(/\(\s*\)/g, '')
    .replace(/(?:\s+[·•|/—–-]\s+){2,}/g, ' · ')
    .replace(/(\s*[·•|]\s*){2,}/g, ' · ')
    .replace(/^[\s·•|/—–-]+|[\s·•|/—–-]+$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

export function formatDate(date = new Date()) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function formatTime(date = new Date()) {
  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  })
    .format(date)
    .replace('.', ':') + ' WIB'
}
