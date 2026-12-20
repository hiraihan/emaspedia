import { useId, useLayoutEffect, useRef, useState } from 'react'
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
  metalTypeLabel,
  metalTypes,
} from '../../data/metals'
import { fillTemplate } from '../../data/siteCustomization'
import { useSiteData } from '../../context/SiteDataContext'
import { formatGram, rupiah } from '../../utils/format'
import Button from '../ui/Button'

const withinRange = (value) => Math.min(Math.max(value, 0.5), 100)

// Mengecilkan ukuran font nominal agar angka rupiah panjang tidak terpotong.
function FitAmount({ value, className = '' }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    const parent = el?.parentElement
    if (!el || !parent) return undefined

    const fit = () => {
      el.style.fontSize = ''
      const max = parent.clientWidth
      if (!max) return
      let size = parseFloat(getComputedStyle(el).fontSize)
      let guard = 0
      while (el.scrollWidth > max && size > 14 && guard < 60) {
        size -= 1
        el.style.fontSize = `${size}px`
        guard += 1
      }
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(parent)
    return () => observer.disconnect()
  }, [value])

  return (
    <p ref={ref} className={className}>
      {value}
    </p>
  )
}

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
  const {
    bullionBars,
    jewelryKarats,
    variantsFor,
    findVariant,
    contactInfo,
    trackPriceCheck,
    customization,
    fillTokens,
  } = useSiteData()
  const uid = useId().replace(/:/g, '')
  const [metalType, setMetalType] = useState('bullion')
  const [variantId, setVariantId] = useState(bullionBars[0]?.id ?? 'lm-antam-2026')
  const [weight, setWeight] = useState('1')
  const [manualPrice, setManualPrice] = useState(false)
  const [manualPriceValue, setManualPriceValue] = useState(String(bullionBars[0]?.pricePerGram ?? 1372000))
  const [result, setResult] = useState(null)
  const [errors, setErrors] = useState({})

  const calcCfg = customization.home.calculator
  const allowManualPrice = calcCfg.allowManualPrice !== false
  const isManualPriceActive = allowManualPrice && manualPrice
  const quickWeights = (Array.isArray(calcCfg.quickWeights) ? calcCfg.quickWeights : [])
    .map(Number)
    .filter((value) => Number.isFinite(value) && value > 0)

  const variant = findVariant(metalType, variantId)
  const pricePerGram = isManualPriceActive ? parseAmount(manualPriceValue) : variant.pricePerGram
  const numericWeight = parseAmount(weight)
  const sliderValue = Number.isFinite(numericWeight) ? withinRange(numericWeight) : 0.5
  const sliderProgress = ((sliderValue - 0.5) / 99.5) * 100
  const signature = `${metalType}|${variant.id}|${weight}|${pricePerGram}|${isManualPriceActive}`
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
      signature,
    })
    trackPriceCheck('/kalkulator', `Kalkulator ${metalTypeLabel(metalType)} ${variant.label}`)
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

  const waMessage = result
    ? fillTokens(
        fillTemplate(customization.whatsapp.calculatorResult, {
          type: result.typeLabel,
          variant: result.variantLabel,
          weight: formatGram(result.weight),
          value: rupiah(result.value),
        }),
      )
    : fillTokens(customization.whatsapp.calculatorEmpty)

  const waLink = waMessage.trim()
    ? `https://wa.me/${contactInfo.whatsappHref}?text=${encodeURIComponent(waMessage)}`
    : `https://wa.me/${contactInfo.whatsappHref}`

  const widgetBadgeText = fillTokens(calcCfg.widgetBadge)
  const disclaimerText = fillTokens(calcCfg.disclaimer)

  return (
    <div className={`card-lux relative overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent ${className}`}>
      <div
        className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative border-b border-edge bg-card-header/60 p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent-border bg-accent-soft text-accent-ink">
              <Calculator className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-accent-ink uppercase">
                {fillTokens(calcCfg.widgetKicker)}
              </p>
              <h3 className="mt-1.5 font-serif text-[1.55rem] leading-none text-fg">
                {fillTokens(calcCfg.widgetTitle)}
              </h3>
            </div>
          </div>
          {widgetBadgeText ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary-border bg-secondary-soft px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-secondary-ink uppercase">
              <Sparkles className="h-3 w-3 text-secondary" aria-hidden="true" />
              {widgetBadgeText}
            </span>
          ) : null}
        </div>
      </div>

      <div className="relative grid gap-8 p-6 sm:p-7 xl:grid-cols-[1.05fr_0.95fr] xl:gap-7">
        <form onSubmit={handleCalculate} noValidate className="flex flex-col">
          <div>
            <p className="mb-2.5 font-mono text-[11px] tracking-[0.1em] text-fg-muted uppercase">Jenis emas</p>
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
                    className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition ${
                      active
                        ? 'border-accent-border bg-accent-soft text-fg ring-1 ring-accent-border'
                        : 'border-edge bg-surface-inset/70 text-fg-muted hover:border-accent-border hover:bg-surface-hover hover:text-fg'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${active ? 'text-accent-ink' : 'text-fg-muted'}`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-semibold">{type.label}</span>
                      <span
                        className={`mt-0.5 block truncate font-mono text-[11px] ${
                          active ? 'text-accent-ink' : 'text-fg-muted'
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
            <p className="mb-2.5 font-mono text-[11px] tracking-[0.1em] text-fg-muted uppercase">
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
                      className={`rounded-lg border px-3 py-2.5 text-left transition ${
                        active
                          ? 'border-accent-border bg-accent-soft text-fg ring-1 ring-accent-border'
                          : 'border-edge bg-surface-inset/60 text-fg hover:border-accent-border hover:bg-surface-hover'
                      }`}
                    >
                      <span className="block truncate text-[12.5px] font-medium">{bar.label}</span>
                      {bar.detail ? (
                        <span
                          className={`mt-0.5 block truncate font-mono text-[11px] ${
                            active ? 'text-accent-ink' : 'text-fg-muted'
                          }`}
                        >
                          {bar.detail}
                        </span>
                      ) : null}
                      <span
                        className={`mt-1 block font-mono text-[11.5px] ${
                          active ? 'font-medium text-accent-ink' : 'text-fg-secondary'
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
                      className={`rounded-lg border px-1.5 py-2.5 text-center transition ${
                        active
                          ? 'border-accent-solid bg-accent-solid text-accent-solid-fg shadow-xs'
                          : 'border-edge bg-surface-inset/60 text-fg hover:border-accent-border hover:bg-surface-hover hover:text-accent-ink'
                      }`}
                    >
                      <span className="block font-sans text-[13px] font-semibold">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <div className="mt-6">
            <div className="mb-2.5 flex items-center justify-between">
              <label htmlFor={`weight-${uid}`} className="font-mono text-[11px] tracking-[0.1em] text-fg-muted uppercase">
                Berat emas
              </label>
              <span className="font-mono text-[11px] text-fg-muted">gram</span>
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
                className={`input-lux pr-16 font-serif text-xl ${errors.weight ? 'border-danger' : ''}`}
                placeholder="Contoh: 10,5"
              />
              <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[11.5px] tracking-[0.08em] text-fg-muted uppercase">
                gram
              </span>
            </div>

            {errors.weight ? (
              <p id={`weight-error-${uid}`} className="mt-2 text-[12px] text-danger">
                {errors.weight}
              </p>
            ) : null}

            {quickWeights.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {quickWeights.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setWeight(String(option))}
                    className={`rounded-lg border px-2.5 py-1.5 text-[11.5px] transition ${
                      Number(numericWeight) === option
                        ? 'border-secondary-border bg-secondary-soft font-medium text-secondary-ink'
                        : 'border-edge bg-surface-inset/50 text-fg-muted hover:border-secondary-border hover:bg-secondary-soft/60 hover:text-secondary-ink'
                    }`}
                  >
                    {formatGram(option)}
                  </button>
                ))}
              </div>
            ) : null}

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
            <div className="mt-2 flex justify-between text-[11px] tracking-wide text-fg-muted">
              <span>0,5 gr</span>
              <span>100 gr</span>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2.5 flex items-center justify-between gap-3">
              <label htmlFor={`price-${uid}`} className="font-mono text-[11px] tracking-[0.1em] text-fg-muted uppercase">
                Harga acuan per gram
              </label>
              {allowManualPrice ? (
                <button
                  type="button"
                  onClick={() => {
                    setManualPrice((current) => !current)
                    setManualPriceValue(String(pricePerGram || variant.pricePerGram))
                  }}
                  className="font-mono text-[11px] text-accent-ink underline-offset-2 transition hover:text-accent hover:underline"
                >
                  {isManualPriceActive ? 'Pakai harga acuan' : 'Ubah manual'}
                </button>
              ) : null}
            </div>

            {isManualPriceActive ? (
              <>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[12px] text-fg-muted">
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
                    className={`input-lux pl-11 font-serif text-[15px] ${errors.price ? 'border-danger' : ''}`}
                    placeholder={String(variant.pricePerGram)}
                  />
                </div>

                {errors.price ? (
                  <p id={`price-error-${uid}`} className="mt-2 text-[12px] text-danger">
                    {errors.price}
                  </p>
                ) : (
                  <p id={`price-hint-${uid}`} className="mt-2 font-mono text-[11px] text-fg-muted">
                    Acuan {variant.label} hari ini {rupiah(variant.pricePerGram)} per gram.
                  </p>
                )}
              </>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-edge bg-surface-inset/70 px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="truncate font-serif text-[15.5px] text-fg">{rupiah(variant.pricePerGram)}</p>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-fg-muted">
                    {variant.label} · buyback
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-secondary-border bg-secondary-soft px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.06em] text-secondary-ink uppercase">
                  Acuan
                </span>
              </div>
            )}
          </div>

          <div className="mt-7 flex items-center gap-2.5">
            <Button type="submit" icon={Calculator} fullWidth>
              {fillTokens(calcCfg.submitLabel)}
            </Button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset kalkulator"
              title="Reset kalkulator"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-edge bg-surface-inset/60 text-fg-muted transition hover:border-accent-border hover:bg-accent-soft hover:text-accent-ink"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </form>

        <div className="relative flex min-h-[280px] flex-col overflow-hidden rounded-xl border border-accent-border border-t-2 border-t-card-top-accent bg-surface-elevated p-5 shadow-sm sm:p-6 xl:self-start">
          <div
            className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-accent-soft blur-2xl"
            aria-hidden="true"
          />
          <div className="relative flex items-center justify-between">
            <p className="font-mono text-[11px] tracking-[0.1em] text-fg-muted uppercase">Hasil perhitungan</p>
            <ShieldCheck className="h-4 w-4 text-accent-ink" strokeWidth={1.6} aria-hidden="true" />
          </div>

          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative flex flex-1 flex-col items-center justify-center py-8 text-center"
              >
                <span className="relative grid h-14 w-14 place-items-center rounded-full border border-accent-border bg-accent-soft text-accent-ink">
                  <span className="absolute inset-0 animate-ping rounded-full border border-accent-border [animation-duration:3s]" />
                  <Coins className="h-6 w-6" strokeWidth={1.3} aria-hidden="true" />
                </span>
                <p className="mt-5 font-serif text-[1.3rem] text-fg">{fillTokens(calcCfg.emptyTitle)}</p>
                <p className="mt-2 max-w-[250px] text-[13px] leading-relaxed text-fg-muted">
                  {fillTokens(calcCfg.emptyDescription)}
                </p>
                <p className="nums mt-5 font-serif text-[1.8rem] text-fg-faint">Rp —</p>
              </motion.div>
            ) : (
              <motion.div
                key={result.signature}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="relative flex flex-1 flex-col pt-7"
              >
                <p className="font-mono text-[11px] tracking-[0.1em] text-fg-muted uppercase">Estimasi nilai emas</p>
                <FitAmount
                  value={rupiah(result.value)}
                  className="gold-text nums mt-2 whitespace-nowrap font-serif text-[2rem] leading-none sm:text-[2.8rem]"
                />
                <p className="mt-2.5 text-[12px] leading-relaxed text-fg-muted">
                  {formatGram(result.weight)} · {result.typeLabel} · {result.variantLabel}
                </p>

                <div
                  className={`mt-5 space-y-2.5 border-t border-edge pt-4 text-[13px] transition-opacity ${
                    isStale ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex justify-between gap-4">
                    <span className="text-fg-muted">Jenis</span>
                    <span className="font-medium text-fg">{result.typeLabel}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-fg-muted">{result.type === 'bullion' ? 'Merek / seri' : 'Kadar'}</span>
                    <span className="font-medium text-fg">{result.variantLabel}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-fg-muted">Berat</span>
                    <span className="font-medium text-fg">{formatGram(result.weight)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-fg-muted">Harga acuan</span>
                    <span className="font-medium text-fg">{rupiah(result.pricePerGram)}</span>
                  </div>
                </div>

                {isStale ? (
                  <p className="mt-3 flex items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-3 py-2 text-[11.5px] text-accent-ink">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Input berubah — hitung ulang untuk memperbarui.
                  </p>
                ) : null}

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-accent-border bg-accent-soft px-4 py-2.5 text-[13px] font-medium text-accent-ink transition hover:border-accent hover:bg-accent-solid hover:text-accent-solid-fg"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  {fillTokens(calcCfg.whatsappCtaLabel)}
                </a>

                {disclaimerText ? (
                  <div className="mt-auto flex items-start gap-2 pt-4">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.6} aria-hidden="true" />
                    <p className="text-[11.5px] leading-relaxed text-fg-muted">
                      {disclaimerText}
                    </p>
                  </div>
                ) : null}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
