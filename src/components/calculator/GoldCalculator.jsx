import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Calculator,
  Check,
  Coins,
  Gem,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import {
  bullionBars,
  findVariant,
  jewelryKarats,
  metalTypeLabel,
  metalTypes,
  purityLabel,
  variantsFor,
} from '../../data/metals'
import { contactInfo } from '../../data/site'
import { formatGram, formatNumber, rupiah } from '../../utils/format'
import Button from '../ui/Button'

const quickWeights = [0.5, 1, 2, 5, 10, 25, 50, 100]

const withinRange = (value) => Math.min(Math.max(value, 0.5), 100)

// Menerima "10,5", "10.5", maupun "1.000,5".
function parseAmount(raw) {
  const cleaned = String(raw).replace(/[^\d.,]/g, '')
  if (!cleaned) return Number.NaN
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(cleaned)) {
    return Number(cleaned.replace(/\./g, '').replace(',', '.'))
  }
  return Number(cleaned.replace(',', '.'))
}

export default function GoldCalculator({ className = '' }) {
  const uid = useId().replace(/:/g, '')
  const [metalType, setMetalType] = useState('bullion')
  const [variantId, setVariantId] = useState(bullionBars[0].id)
  const [weight, setWeight] = useState('1')
  const [manualPrice, setManualPrice] = useState(false)
  const [manualPriceValue, setManualPriceValue] = useState(String(bullionBars[0].pricePerGram))
  const [result, setResult] = useState(null)
  const [errors, setErrors] = useState({})

  const variant = findVariant(metalType, variantId)
  const pricePerGram = manualPrice ? parseAmount(manualPriceValue) : variant.pricePerGram
  const numericWeight = parseAmount(weight)
  const sliderValue = Number.isFinite(numericWeight) ? withinRange(numericWeight) : 0.5
  const sliderProgress = ((sliderValue - 0.5) / 99.5) * 100
  const signature = `${metalType}|${variant.id}|${weight}|${pricePerGram}|${manualPrice}`
  const isStale = Boolean(result) && result.signature !== signature

  const selectType = (type) => {
    setMetalType(type)
    setVariantId(variantsFor(type)[0].id)
  }

  const handleCalculate = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!Number.isFinite(numericWeight) || numericWeight <= 0) {
      nextErrors.weight = 'Masukkan berat emas lebih dari 0 gram.'
    }
    if (numericWeight > 10000) {
      nextErrors.weight = 'Untuk transaksi di atas 10.000 gram, hubungi advisor kami.'
    }
    if (!Number.isFinite(pricePerGram) || pricePerGram <= 0) {
      nextErrors.price = 'Masukkan harga acuan per gram yang valid.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setResult({
      value: numericWeight * pricePerGram,
      weight: numericWeight,
      pricePerGram,
      type: metalType,
      typeLabel: metalTypeLabel(metalType),
      variantLabel: variant.label,
      purity: variant.purity,
      signature,
    })
  }

  const handleReset = () => {
    setMetalType('bullion')
    setVariantId(bullionBars[0].id)
    setWeight('1')
    setManualPrice(false)
    setManualPriceValue(String(bullionBars[0].pricePerGram))
    setResult(null)
    setErrors({})
  }

  const waLink = `https://wa.me/${contactInfo.whatsappHref}?text=${encodeURIComponent(
    result
      ? `Halo Emaspedia, saya ingin konsultasi estimasi ${result.typeLabel} ${result.variantLabel} seberat ${formatGram(result.weight)} (${rupiah(result.value)}).`
      : 'Halo Emaspedia, saya ingin konsultasi nilai emas saya.',
  )}`

  return (
    <div className={`card-lux relative overflow-hidden rounded-2xl ${className}`}>
      <div className="gold-bg absolute inset-x-0 top-0 h-px opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-gold/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative border-b border-white/[0.07] p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold/25 bg-gold/[0.07] text-gold">
              <Calculator className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[8px] tracking-[0.14em] text-gold uppercase">Simulasi Nilai</p>
              <h3 className="mt-1.5 font-serif text-[1.55rem] leading-none text-white">Kalkulator Emas</h3>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 font-mono text-[8px] tracking-[0.1em] text-muted/55 uppercase">
            <Sparkles className="h-3 w-3 text-gold/70" aria-hidden="true" />
            Logam mulia & perhiasan
          </span>
        </div>
      </div>

      <div className="relative grid gap-8 p-6 sm:p-7 xl:grid-cols-[1.05fr_0.95fr] xl:gap-7">
        <form onSubmit={handleCalculate} noValidate className="flex flex-col">
          <div>
            <p className="mb-2.5 font-mono text-[8.5px] tracking-[0.12em] text-muted/60 uppercase">Jenis emas</p>
            <div className="grid grid-cols-2 gap-1.5">
              {metalTypes.map((type) => {
                const active = type.id === metalType
                const Icon = type.id === 'bullion' ? Coins : Gem
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => selectType(type.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2.5 text-left transition ${
                      active
                        ? 'border-gold/60 bg-gold/[0.08] text-white'
                        : 'border-white/[0.08] bg-white/[0.02] text-muted hover:border-gold/30'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${active ? 'text-gold' : 'text-muted/50'}`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-[12px] font-semibold">{type.label}</span>
                      <span
                        className={`mt-0.5 block truncate font-mono text-[7.5px] ${
                          active ? 'text-gold-light/80' : 'text-muted/40'
                        }`}
                      >
                        {type.description}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-2.5 font-mono text-[8.5px] tracking-[0.12em] text-muted/60 uppercase">
              {metalType === 'bullion' ? 'Merek / seri logam mulia' : 'Kadar perhiasan'}
            </p>

            {metalType === 'bullion' ? (
              <div className="grid grid-cols-2 gap-1.5">
                {bullionBars.map((bar) => {
                  const active = bar.id === variant.id
                  return (
                    <button
                      key={bar.id}
                      type="button"
                      onClick={() => setVariantId(bar.id)}
                      aria-pressed={active}
                      className={`rounded-lg border px-2.5 py-2 text-left transition ${
                        active
                          ? 'border-gold/60 bg-gold/[0.08] text-white'
                          : 'border-white/[0.08] bg-white/[0.02] text-muted hover:border-gold/30'
                      }`}
                    >
                      <span className="block truncate text-[11px] font-medium">{bar.label}</span>
                      <span
                        className={`mt-0.5 block truncate font-mono text-[7.5px] ${
                          active ? 'text-gold-light/80' : 'text-muted/40'
                        }`}
                      >
                        {bar.detail}
                      </span>
                      <span
                        className={`mt-1 block font-mono text-[9px] ${
                          active ? 'text-gold-light' : 'text-muted/60'
                        }`}
                      >
                        {rupiah(bar.pricePerGram)}
                      </span>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-1.5">
                {jewelryKarats.map((item) => {
                  const active = item.id === variant.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setVariantId(item.id)}
                      aria-pressed={active}
                      className={`rounded-lg border px-1 py-2 text-center transition ${
                        active
                          ? 'border-gold/60 bg-gold/[0.08] text-white'
                          : 'border-white/[0.08] bg-white/[0.02] text-muted hover:border-gold/30'
                      }`}
                    >
                      <span className="block font-sans text-[12px] font-semibold">{item.label}</span>
                      <span
                        className={`mt-0.5 block font-mono text-[7px] ${
                          active ? 'text-gold-light' : 'text-muted/45'
                        }`}
                      >
                        {formatNumber(item.purity * 100, 1)}%
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <div className="mt-6">
            <div className="mb-2.5 flex items-center justify-between">
              <label htmlFor={`weight-${uid}`} className="font-mono text-[8.5px] tracking-[0.12em] text-muted/60 uppercase">
                Berat emas
              </label>
              <span className="font-mono text-[8.5px] text-muted/35">gram</span>
            </div>

            <div className="relative">
              <input
                id={`weight-${uid}`}
                type="text"
                inputMode="decimal"
                value={weight}
                onChange={(event) => {
                  setWeight(event.target.value)
                  if (errors.weight) setErrors((current) => ({ ...current, weight: undefined }))
                }}
                aria-invalid={Boolean(errors.weight)}
                aria-describedby={errors.weight ? `weight-error-${uid}` : undefined}
                className={`input-lux pr-16 font-serif text-xl ${errors.weight ? 'border-danger/70' : ''}`}
                placeholder="Contoh: 10,5"
              />
              <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[10px] tracking-[0.1em] text-muted/50 uppercase">
                gram
              </span>
            </div>

            {errors.weight ? (
              <p id={`weight-error-${uid}`} className="mt-2 text-[10px] text-danger">
                {errors.weight}
              </p>
            ) : null}

            <div className="mt-3 flex flex-wrap gap-1.5">
              {quickWeights.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setWeight(String(option))}
                  className={`rounded-lg border px-2.5 py-1.5 text-[9.5px] transition ${
                    Number(numericWeight) === option
                      ? 'border-gold/60 bg-gold/[0.1] text-gold-light'
                      : 'border-white/[0.08] text-muted/55 hover:border-gold/30 hover:text-gold-light'
                  }`}
                >
                  {formatGram(option)}
                </button>
              ))}
            </div>

            <input
              type="range"
              min="0.5"
              max="100"
              step="0.5"
              value={sliderValue}
              onChange={(event) => setWeight(event.target.value)}
              aria-label="Atur berat emas"
              className="range-gold mt-4"
              style={{ '--range-progress': `${sliderProgress}%` }}
            />
            <div className="mt-2 flex justify-between text-[8px] tracking-wide text-muted/35">
              <span>0,5 gr</span>
              <span>100 gr</span>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2.5 flex items-center justify-between gap-3">
              <label htmlFor={`price-${uid}`} className="font-mono text-[8.5px] tracking-[0.12em] text-muted/60 uppercase">
                Harga acuan per gram
              </label>
              <button
                type="button"
                onClick={() => {
                  setManualPrice((current) => !current)
                  setManualPriceValue(String(pricePerGram || variant.pricePerGram))
                }}
                className="font-mono text-[8.5px] text-gold/70 underline-offset-2 transition hover:text-gold hover:underline"
              >
                {manualPrice ? 'Pakai harga acuan' : 'Ubah manual'}
              </button>
            </div>

            {manualPrice ? (
              <>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[11px] text-muted/50">
                    Rp
                  </span>
                  <input
                    id={`price-${uid}`}
                    type="text"
                    inputMode="numeric"
                    value={manualPriceValue}
                    onChange={(event) => {
                      setManualPriceValue(event.target.value)
                      if (errors.price) setErrors((current) => ({ ...current, price: undefined }))
                    }}
                    aria-invalid={Boolean(errors.price)}
                    aria-describedby={errors.price ? `price-error-${uid}` : `price-hint-${uid}`}
                    className={`input-lux pl-11 font-serif text-[15px] ${errors.price ? 'border-danger/70' : ''}`}
                    placeholder={String(variant.pricePerGram)}
                  />
                </div>

                {errors.price ? (
                  <p id={`price-error-${uid}`} className="mt-2 text-[10px] text-danger">
                    {errors.price}
                  </p>
                ) : (
                  <p id={`price-hint-${uid}`} className="mt-2 font-mono text-[8.5px] text-muted/35">
                    Acuan {variant.label} hari ini {rupiah(variant.pricePerGram)} per gram.
                  </p>
                )}
              </>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="truncate font-serif text-[15px] text-white">{rupiah(variant.pricePerGram)}</p>
                  <p className="mt-0.5 truncate font-mono text-[8px] text-muted/45">
                    {variant.label} · {purityLabel(variant.purity)} · buyback
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-gold/25 bg-gold/[0.06] px-2 py-1 font-mono text-[7.5px] tracking-[0.08em] text-gold-light/90 uppercase">
                  Acuan
                </span>
              </div>
            )}
          </div>

          <div className="mt-7 flex items-center gap-2.5">
            <Button type="submit" icon={Calculator} fullWidth>
              Hitung Estimasi
            </Button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset kalkulator"
              title="Reset kalkulator"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 text-muted transition hover:border-gold/40 hover:text-gold-light"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </form>

        <div className="relative flex min-h-[280px] flex-col overflow-hidden rounded-xl border border-gold/15 bg-[radial-gradient(120%_120%_at_100%_0%,rgba(212,175,55,0.1),transparent_55%),linear-gradient(160deg,#121212,#0d0d0d)] p-5 sm:p-6 xl:self-start">
          <div className="gold-bg absolute inset-x-0 top-0 h-px opacity-40" aria-hidden="true" />
          <div className="flex items-center justify-between">
            <p className="font-mono text-[8px] tracking-[0.12em] text-muted/50 uppercase">Hasil perhitungan</p>
            <ShieldCheck className="h-4 w-4 text-gold/60" strokeWidth={1.6} aria-hidden="true" />
          </div>

          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-1 flex-col items-center justify-center py-8 text-center"
              >
                <span className="relative grid h-14 w-14 place-items-center rounded-full border border-gold/20 bg-gold/[0.05] text-gold/70">
                  <span className="absolute inset-0 animate-ping rounded-full border border-gold/15 [animation-duration:3s]" />
                  <Coins className="h-6 w-6" strokeWidth={1.3} aria-hidden="true" />
                </span>
                <p className="mt-5 font-serif text-[1.25rem] text-white">Nilai emas Anda</p>
                <p className="mt-2 max-w-[230px] text-[11px] leading-relaxed text-muted/55">
                  Pilih logam mulia atau perhiasan, isi berat, lalu tekan hitung untuk melihat estimasi.
                </p>
                <p className="nums mt-5 font-serif text-[1.8rem] text-white/15">Rp —</p>
              </motion.div>
            ) : (
              <motion.div
                key={result.signature}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="flex flex-1 flex-col pt-7"
              >
                <p className="font-mono text-[8.5px] tracking-[0.12em] text-muted/55 uppercase">Estimasi nilai emas</p>
                <p className="gold-text nums mt-2 whitespace-nowrap font-serif text-[2rem] leading-none sm:text-[2.8rem]">
                  {rupiah(result.value)}
                </p>
                <p className="mt-2.5 text-[10px] leading-relaxed text-muted/60">
                  {formatGram(result.weight)} · {result.typeLabel} · {result.variantLabel}
                </p>

                <div
                  className={`mt-5 space-y-2.5 border-t border-white/[0.07] pt-4 text-[11px] transition-opacity ${
                    isStale ? 'opacity-50' : ''
                  }`}
                >
                  <div className="flex justify-between gap-4">
                    <span className="text-muted/60">Jenis</span>
                    <span className="text-white/90">{result.typeLabel}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted/60">{result.type === 'bullion' ? 'Merek / seri' : 'Kadar'}</span>
                    <span className="text-white/90">{result.variantLabel}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted/60">Kadar logam</span>
                    <span className="text-white/90">{purityLabel(result.purity)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted/60">Berat</span>
                    <span className="text-white/90">{formatGram(result.weight)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted/60">Harga acuan</span>
                    <span className="text-white/90">{rupiah(result.pricePerGram)}</span>
                  </div>
                </div>

                {isStale ? (
                  <p className="mt-3 flex items-center gap-1.5 rounded-lg border border-gold/15 bg-gold/[0.05] px-3 py-2 text-[9px] text-gold-light/80">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Input berubah — hitung ulang untuk memperbarui.
                  </p>
                ) : null}

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-gold/[0.08] px-4 py-2.5 text-[11px] font-medium text-gold-light transition hover:border-gold/60 hover:bg-gold/[0.12]"
                >
                  <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                  Konsultasi via WhatsApp
                </a>

                <div className="mt-auto flex items-start gap-2 pt-4">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/50" strokeWidth={1.6} aria-hidden="true" />
                  <p className="text-[9px] leading-relaxed text-muted/40">
                    Estimasi bukan penawaran final. Harga transaksi dikonfirmasi oleh advisor Emaspedia.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
