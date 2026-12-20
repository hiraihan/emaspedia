import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Calculator, Clock, Info, Minus, TrendingDown, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import GoldPriceCard from '../components/gold/GoldPriceCard'
import LazyGoldPriceChart from '../components/gold/LazyGoldPriceChart'
import CmsIcon, { CmsButton, CmsSplitHeading } from '../components/ui/CmsIcon'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { useSiteData } from '../context/SiteDataContext'
import { formatPercent, rupiah, stripPurityPercent } from '../utils/format'

export default function GoldPricePage() {
  const { gold, goldPrices, goldSeries, marketStats, isLiveSynced, customization, fillTokens } = useSiteData()
  const [rangeKey, setRangeKey] = useState('1M')
  const [categoryFilter, setCategoryFilter] = useState('Semua')

  const pageCfg = customization.pages.goldPrice
  const heroCfg = pageCfg.hero
  const tableCfg = pageCfg.table
  const bottomCta = pageCfg.bottomCta
  const visibleInfoCards = (pageCfg.infoCards ?? []).filter((item) => item && item.enabled !== false)
  const tableCtaLabel = fillTokens(tableCfg.ctaLabel)
  const bottomTitle = fillTokens(bottomCta.title)
  const bottomDesc = fillTokens(bottomCta.description)
  const bottomCtaLabel = fillTokens(bottomCta.ctaLabel)

  const series = goldSeries.find((item) => item.id === rangeKey) ?? goldSeries[2]
  const positive = series.change >= 0

  const counts = useMemo(() => {
    const lm = goldPrices.filter((p) => p.category === 'Logam Mulia').length
    const perhiasan = goldPrices.filter((p) => p.category === 'Perhiasan').length
    return { all: goldPrices.length, lm, perhiasan }
  }, [goldPrices])

  const filteredPrices = useMemo(() => {
    if (categoryFilter === 'Semua') return goldPrices
    return goldPrices.filter((item) => item.category === categoryFilter)
  }, [goldPrices, categoryFilter])

  return (
    <>
      <PageHero
        eyebrow={fillTokens(heroCfg.eyebrow)}
        current={fillTokens(heroCfg.breadcrumb)}
        title={
          <CmsSplitHeading
            title={fillTokens(heroCfg.title)}
            titleAccent={fillTokens(heroCfg.titleAccent)}
          />
        }
        description={fillTokens(heroCfg.description)}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-edge bg-surface-elevated px-4 py-2 font-mono text-[11.5px] tracking-[0.04em] text-fg-muted">
            <Clock className="h-3.5 w-3.5 text-accent" strokeWidth={1.6} aria-hidden="true" />
            Diperbarui {gold.updatedAt}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-secondary-border bg-secondary-soft px-4 py-2 font-mono text-[11.5px] font-medium tracking-[0.04em] text-secondary-ink">
            <Info className="h-3.5 w-3.5 text-secondary" strokeWidth={1.6} aria-hidden="true" />
            {isLiveSynced ? fillTokens(heroCfg.syncedPillLabel) : fillTokens(heroCfg.fallbackPillLabel)}
          </span>
        </div>
      </PageHero>

      <section className="section-pad relative overflow-hidden">
        <div className="container-lux relative">
          <div className="grid items-start gap-5 lg:grid-cols-[0.94fr_1.06fr]">
            <Reveal>
              <GoldPriceCard />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card-lux relative overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-accent-ink uppercase">
                      {fillTokens(pageCfg.chartTitle)}
                    </p>
                    <p className="mt-2 font-serif text-[2.2rem] leading-none text-fg sm:text-[2.5rem]">
                      {rupiah(gold.sellPerGram)}
                    </p>
                    <p className={`mt-2 flex items-center gap-1.5 font-mono text-[12px] font-medium ${positive ? 'text-positive' : 'text-danger'}`}>
                      {positive ? (
                        <TrendingUp className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      )}
                      {formatPercent(series.changePct)}
                      <span className="font-normal text-fg-muted">· {series.label}</span>
                    </p>
                  </div>

                  <div className="no-scrollbar flex gap-1 self-start overflow-x-auto rounded-full border border-edge bg-surface-inset p-1">
                    {goldSeries.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setRangeKey(item.id)}
                        aria-pressed={rangeKey === item.id}
                        className={`shrink-0 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium transition ${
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

                <LazyGoldPriceChart data={series.data} height={286} className="mt-6" idSuffix="-page" />

                <div className="mt-4 grid grid-cols-3 gap-3 border-t border-edge pt-4">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">Tertinggi</p>
                    <p className="mt-1 font-serif text-[14.5px] font-semibold text-fg">{rupiah(series.high)}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">Terendah</p>
                    <p className="mt-1 font-serif text-[14.5px] font-semibold text-fg">{rupiah(series.low)}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">Perubahan</p>
                    <p className={`mt-1 font-serif text-[14.5px] font-semibold ${positive ? 'text-positive' : 'text-danger'}`}>
                      {positive ? '+' : ''}
                      {rupiah(series.change)}
                    </p>
                  </div>
                </div>

                {fillTokens(pageCfg.chartFootnote) ? (
                  <p className="mt-3 text-[11.5px] text-fg-faint">
                    {fillTokens(pageCfg.chartFootnote)}
                  </p>
                ) : null}
              </div>
            </Reveal>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ['Tertinggi hari ini', marketStats.high],
              ['Terendah hari ini', marketStats.low],
              ['Harga pembukaan', marketStats.open],
              ['Harga penutupan', marketStats.close],
            ].map(([label, value], index) => (
              <Reveal key={label} delay={index * 0.05}>
                <div className="rounded-xl border border-edge bg-surface p-4">
                  <p className="font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">{label}</p>
                  <p className="mt-1.5 font-serif text-[16px] font-semibold text-fg">{rupiah(value)}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-fg-faint">per gram</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <Reveal>
                <SectionHeading
                  eyebrow={fillTokens(tableCfg.eyebrow)}
                  title={fillTokens(tableCfg.title)}
                  description={fillTokens(tableCfg.description)}
                />
              </Reveal>
              <Reveal delay={0.1} className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-edge bg-surface-inset p-1">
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
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition ${
                        categoryFilter === tab.key
                          ? 'bg-accent-solid text-accent-solid-fg'
                          : 'text-fg-muted hover:bg-surface-hover hover:text-fg'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                {tableCtaLabel ? (
                  <CmsButton href={tableCfg.ctaHref} fallbackHref="/kalkulator" variant="ghost" size="sm" icon={Calculator}>
                    {tableCtaLabel}
                  </CmsButton>
                ) : null}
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
              {fillTokens(tableCfg.disclaimer) ? (
                <p className="mt-3 flex items-center gap-2 text-[12px] text-fg-muted">
                  <Info className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {fillTokens(tableCfg.disclaimer)}
                </p>
              ) : null}
            </Reveal>
          </div>

          {visibleInfoCards.length > 0 ? (
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {visibleInfoCards.map((item, index) => (
                <Reveal key={item.id || `${item.title}-${index}`} delay={index * 0.06}>
                  <div className="h-full rounded-xl border border-edge bg-surface p-5">
                    <CmsIcon name={item.icon} className="h-5 w-5 text-accent-ink" strokeWidth={1.6} aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-[1.2rem] leading-snug text-fg">{fillTokens(item.title)}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-fg-muted">{fillTokens(item.description)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : null}

          {bottomTitle || bottomDesc || bottomCtaLabel ? (
            <Reveal className="mt-10">
              <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-accent-border border-t-2 border-t-card-top-accent bg-accent-soft p-6 sm:flex-row sm:items-center">
                <div>
                  {bottomTitle ? <p className="font-serif text-[1.25rem] text-fg">{bottomTitle}</p> : null}
                  {bottomDesc ? (
                    <p className="mt-1 text-[13.5px] text-fg-secondary">{bottomDesc}</p>
                  ) : null}
                </div>
                {bottomCtaLabel ? (
                  <CmsButton href={bottomCta.ctaHref} fallbackHref="/kalkulator" iconRight={ArrowRight} className="shrink-0">
                    {bottomCtaLabel}
                  </CmsButton>
                ) : null}
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>
    </>
  )
}
