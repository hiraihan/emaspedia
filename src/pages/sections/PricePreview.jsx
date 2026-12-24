import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Info, Minus, TrendingDown, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSiteData } from '../../context/SiteDataContext'
import { formatPercent, rupiah, stripPurityPercent } from '../../utils/format'
import { CmsButton, CmsSplitHeading } from '../../components/ui/CmsIcon'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import LazyGoldPriceChart from '../../components/gold/LazyGoldPriceChart'

export default function PricePreview() {
  const { gold, goldPrices, goldSeries, customization, fillTokens } = useSiteData()
  const [rangeKey, setRangeKey] = useState('1M')
  const [categoryFilter, setCategoryFilter] = useState('Semua')
  const series = goldSeries.find((item) => item.id === rangeKey) ?? goldSeries[2]
  const positive = series.change >= 0

  const cfg = customization.home.pricePreview
  const visibleHighlights = (cfg.highlights ?? []).filter((item) => item && item.enabled !== false)
  const featuredIds = Array.isArray(cfg.featuredKaratIds) ? cfg.featuredKaratIds : []
  const [updatedDate, ...updatedTimeParts] = String(gold.updatedAt ?? '').split(',')
  const updatedTime = updatedTimeParts.join(',').trim()

  const featuredKarats = featuredIds
    .map((id) => goldPrices.find((p) => p.id === id))
    .filter(Boolean)
  const previewRows = featuredKarats.length > 0 ? featuredKarats : goldPrices.slice(0, 4)

  const counts = useMemo(() => {
    const lm = goldPrices.filter((p) => p.category === 'Logam Mulia').length
    const perhiasan = goldPrices.filter((p) => p.category === 'Perhiasan').length
    return { all: goldPrices.length, lm, perhiasan }
  }, [goldPrices])

  const filteredPrices = useMemo(() => {
    if (categoryFilter === 'Semua') return goldPrices
    return goldPrices.filter((item) => item.category === categoryFilter)
  }, [goldPrices, categoryFilter])

  const tableEyebrow = fillTokens(cfg.tableEyebrow)
  const tableTitle = fillTokens(cfg.tableTitle)
  const tableDescription = fillTokens(cfg.tableDescription)
  const tableDisclaimer = fillTokens(cfg.tableDisclaimer)

  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const liveDate = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now)
  const liveTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now)

  return (
    <section className="relative overflow-hidden border-y border-edge-subtle bg-surface-inset py-20 md:py-32">
      <div className="grid-lines absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-1/2 right-0 h-80 w-80 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-lux relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow={fillTokens(cfg.eyebrow)}
              title={
                <CmsSplitHeading
                  title={fillTokens(cfg.title)}
                  titleAccent={fillTokens(cfg.titleAccent)}
                  brClassName="hidden sm:block"
                />
              }
              description={fillTokens(cfg.description)}
            />

            {visibleHighlights.length > 0 ? (
              <ul className="mt-7 space-y-3">
                {visibleHighlights.map((item, index) => (
                  <li
                    key={item.id || `${item.text}-${index}`}
                    className="flex items-start gap-3 text-[13.5px] text-fg-muted"
                  >
                    <span className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full border border-accent-border bg-accent-soft text-accent-ink">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    {fillTokens(item.text)}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary-border bg-secondary-soft px-2.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.01em] text-secondary-ink uppercase sm:gap-2 sm:px-3 sm:text-[11px] sm:tracking-[0.05em]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-positive opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-positive" />
                </span>
                <span className="min-w-0">
                  Live Report · Pembaruan {updatedDate}
                  {updatedTime ? <span className="hidden min-[380px]:inline">, {updatedTime}</span> : null}
                </span>
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {previewRows.map((row) => (
                <div
                  key={row.id}
                  className="rounded-xl border border-edge bg-surface px-3.5 py-3"
                >
                  <p className="font-mono text-[11px] font-medium text-accent-ink">{row.karat}</p>
                  <p className="nums mt-1 text-[13px] font-semibold text-fg">{rupiah(row.sellPrice)}</p>
                  <p className="nums mt-0.5 font-mono text-[11px] text-fg-muted">
                    Buyback {rupiah(row.buybackPrice)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {fillTokens(cfg.ctaLabel) ? (
                <CmsButton href={cfg.ctaHref} fallbackHref="/harga-emas" iconRight={ArrowRight}>
                  {fillTokens(cfg.ctaLabel)}
                </CmsButton>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="card-lux relative overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-fg-muted uppercase">
                    {fillTokens(cfg.chartLabel)}
                  </p>
                  <p className="nums mt-2 font-serif text-[2.4rem] leading-none text-fg sm:text-[2.7rem]">
                    {rupiah(gold.sellPerGram)}
                  </p>
                  <p
                    className={`mt-1.5 flex items-center gap-1.5 text-[12px] font-medium ${
                      gold.dayChangePct < 0 ? 'text-danger' : 'text-positive'
                    }`}
                  >
                    <TrendingUp className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    {formatPercent(gold.dayChangePct)}
                    <span className="font-normal text-fg-muted">hari ini</span>
                  </p>
                </div>

                <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-full border border-edge bg-surface-inset p-1">
                  {goldSeries.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRangeKey(item.id)}
                      aria-pressed={rangeKey === item.id}
                      className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-[0.04em] transition ${
                        rangeKey === item.id
                          ? 'bg-accent-solid text-accent-solid-fg'
                          : 'text-fg-muted hover:bg-surface-hover hover:text-fg'
                      }`}
                    >
                      {item.id}
                    </button>
                  ))}
                </div>
              </div>

              <LazyGoldPriceChart data={series.data} height={248} className="mt-5" idSuffix="-preview" />

              <div className="mt-4 grid grid-cols-3 gap-3 border-t border-edge pt-4">
                {[
                  ['Tertinggi', series.high],
                  ['Terendah', series.low],
                  ['Perubahan', series.change],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-[11px] tracking-[0.12em] text-fg-muted uppercase">{label}</p>
                    <p
                      className={`mt-1 text-[13.5px] font-semibold ${
                        label === 'Perubahan' ? (positive ? 'text-positive' : 'text-danger') : 'text-fg'
                      }`}
                    >
                      {label === 'Perubahan'
                        ? `${positive ? '+' : ''}${rupiah(value)}`
                        : rupiah(value)}
                    </p>
                  </div>
                ))}
              </div>

              {fillTokens(cfg.chartFootnote) ? (
                <p className="mt-3 text-[11.5px] text-fg-faint">
                  {fillTokens(cfg.chartFootnote)}
                </p>
              ) : null}
            </div>
          </Reveal>
        </div>

        <div id="tabel-harga" className="mt-16 scroll-mt-28 md:mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <SectionHeading eyebrow={tableEyebrow} title={tableTitle} description={tableDescription}>
                <div className="mt-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-secondary-border bg-secondary-soft px-3 py-1.5 font-mono text-[10.5px] font-medium tracking-[0.03em] text-secondary-ink uppercase sm:text-[11px]">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-positive opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-positive" />
                  </span>
                  <span>Live Update</span>
                  <span className="text-fg-faint" aria-hidden="true">·</span>
                  <span className="normal-case tracking-normal">{liveDate}</span>
                  <span className="text-fg-faint" aria-hidden="true">·</span>
                  <span className="nums font-semibold tracking-normal text-fg tabular-nums">{liveTime} WIB</span>
                </div>
              </SectionHeading>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-wrap items-center gap-3">
              <div className="no-scrollbar inline-flex max-w-full items-center overflow-x-auto rounded-full border border-edge bg-surface-inset p-1">
                {[
                  { key: 'Semua', label: `Semua (${counts.all})` },
                  { key: 'Logam Mulia', label: `Logam Mulia (${counts.lm})` },
                  { key: 'Perhiasan', label: `Perhiasan (${counts.perhiasan})` },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setCategoryFilter(tab.key)}
                    aria-pressed={categoryFilter === tab.key}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition ${
                      categoryFilter === tab.key
                        ? 'bg-accent-solid text-accent-solid-fg'
                        : 'text-fg-muted hover:bg-surface-hover hover:text-fg'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="mt-8">
            <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase sm:hidden">
              Geser tabel untuk melihat semua kolom
              <span aria-hidden="true">→</span>
            </p>
            <div className="card-lux overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-edge bg-surface-table-head">
                      {['Kadar / Seri', 'Kategori', 'Harga Beli / gr', 'Harga Buyback / gr', 'Perubahan', ''].map(
                        (heading) => (
                          <th
                            key={heading}
                            scope="col"
                            className="px-5 py-4 font-mono text-[11px] font-medium tracking-[0.1em] text-fg-muted uppercase"
                          >
                            {heading}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPrices.map((item) => {
                      const diff = (item.sellPrice ?? 0) - (item.previousSellPrice ?? item.sellPrice ?? 0)
                      const pct = item.previousSellPrice > 0 ? (diff / item.previousSellPrice) * 100 : 0
                      const note = stripPurityPercent(item.purityLabel)
                      const isJewelry = item.category === 'Perhiasan'
                      return (
                        <tr
                          key={item.id}
                          className="group border-b border-edge-subtle transition-colors last:border-0 hover:bg-surface-hover"
                        >
                          <td className="px-5 py-4">
                            <span className="font-serif text-[15px] font-medium text-fg">
                              {item.karat}
                            </span>
                            {note ? (
                              <span className="mt-0.5 block text-[12px] text-fg-muted">
                                {note}
                              </span>
                            ) : null}
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${
                                isJewelry
                                  ? 'border-secondary-border bg-secondary-soft text-secondary-ink'
                                  : 'border-accent-border bg-accent-soft text-accent-ink'
                              }`}
                            >
                              {item.category}
                            </span>
                          </td>
                          <td className="px-5 py-4 font-mono text-[13.5px] font-semibold text-accent-ink">
                            {rupiah(item.sellPrice)}
                          </td>
                          <td className="px-5 py-4 font-mono text-[13.5px] text-fg-secondary">
                            {rupiah(item.buybackPrice)}
                          </td>
                          <td className="px-5 py-4">
                            {diff > 0 ? (
                              <span className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-positive">
                                <TrendingUp className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                                {formatPercent(pct)}
                              </span>
                            ) : diff < 0 ? (
                              <span className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-danger">
                                <TrendingDown className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                                {formatPercent(pct)}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 font-mono text-[12px] text-fg-muted">
                                <Minus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                                Tetap
                              </span>
                            )}
                          </td>
                          <td className="px-5 py-4 text-right">
                            <Link
                              to="/kalkulator"
                              className="inline-flex items-center gap-1 font-mono text-[11.5px] tracking-[0.06em] text-fg-muted uppercase transition group-hover:text-accent-ink"
                            >
                              Hitung
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            {tableDisclaimer ? (
              <p className="mt-3 flex items-center gap-2 text-[12px] text-fg-muted">
                <Info className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                {tableDisclaimer}
              </p>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
