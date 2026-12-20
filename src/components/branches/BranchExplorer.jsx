import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Clock, MapPin, MessageCircle, Sparkles } from 'lucide-react'
import { googleMapsUrl, whatsappUrl } from '../../data/branches'
import { fillTemplate } from '../../data/siteCustomization'
import { useSiteData } from '../../context/SiteDataContext'
import Button from '../ui/Button'
import MapPlaceholder from '../ui/MapPlaceholder'
import Modal from '../ui/Modal'

const DEFAULT_MAP_COORDS = '6°12′S 106°49′E'

function buildBranchWhatsappHref(branch, template, brandName, fillTokens) {
  const baseUrl = whatsappUrl(branch)
  const raw = String(template ?? '').trim()
  if (!raw) return baseUrl
  const text = fillTokens(
    fillTemplate(raw, {
      branchName: branch.name ?? '',
      branchCity: branch.city ?? '',
      branchShortName: branch.shortName || branch.city || '',
      brandName: brandName ?? '',
    }),
  ).trim()
  return text ? `${baseUrl}?text=${encodeURIComponent(text)}` : baseUrl
}

function HoursList({ hours, className = '' }) {
  return (
    <div className={`space-y-1 ${className}`}>
      {hours.map((item) => (
        <p key={item.days} className="flex items-baseline justify-between gap-3">
          <span className="shrink-0">{item.days}</span>
          <span className="text-right text-fg-secondary">{item.time}</span>
        </p>
      ))}
    </div>
  )
}

export default function BranchExplorer({ limit = null, showFilters = true, className = '' }) {
  const { branches, branchRegions, brand, customization, fillTokens } = useSiteData()
  const [region, setRegion] = useState('Semua')
  const [selected, setSelected] = useState(null)
  const reduceMotion = useReducedMotion()

  const branchVisitTemplate = customization.whatsapp.branchVisit
  const customMapCoords = fillTokens(customization.pages.branches.mapCoordinates).trim()
  const hasCustomMapCoords = Boolean(customMapCoords && customMapCoords !== DEFAULT_MAP_COORDS)

  const filtered = useMemo(() => {
    const list = region === 'Semua' ? branches : branches.filter((branch) => branch.region === region)
    return limit ? list.slice(0, limit) : list
  }, [branches, region, limit])

  return (
    <div className={className}>
      {showFilters ? (
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {branchRegions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRegion(item)}
                aria-pressed={region === item}
                className={`shrink-0 rounded-full border px-4 py-2 font-mono text-[11.5px] tracking-[0.06em] uppercase transition ${
                  region === item
                    ? 'border-accent-solid bg-accent-solid text-accent-solid-fg shadow-xs'
                    : 'border-edge bg-surface-inset/70 text-fg-muted hover:border-accent-border hover:bg-surface-hover hover:text-fg'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="font-mono text-[11px] tracking-[0.08em] text-fg-muted uppercase">
            {filtered.length} cabang ditemukan
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {filtered.map((branch, index) => (
          <motion.article
            key={branch.id}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: index * 0.06 }}
            className={`card-lux group relative flex flex-col overflow-hidden rounded-2xl transition-colors duration-300 hover:border-accent-border ${
              branch.isFlagship ? 'border-t-2 border-t-card-top-accent' : ''
            }`}
          >
            <div className="relative h-36 overflow-hidden border-b border-edge">
              <MapPlaceholder className="h-full w-full" label="" showBadge={false} />
              {hasCustomMapCoords ? (
                <span className="pointer-events-none absolute right-4 bottom-3 hidden rounded bg-surface-inset px-1.5 font-mono text-[11px] tracking-[0.12em] text-accent-ink sm:block">
                  {customMapCoords}
                </span>
              ) : null}
              <div
                className="absolute inset-0 bg-gradient-to-t from-surface/95 via-surface/35 to-transparent"
                aria-hidden="true"
              />

              <span
                className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium tracking-[0.1em] uppercase ${
                  branch.isFlagship
                    ? 'border-accent-solid bg-accent-solid text-accent-solid-fg shadow-xs'
                    : 'border-secondary-border bg-secondary-soft text-secondary-ink backdrop-blur-md'
                }`}
              >
                {branch.isFlagship ? <Sparkles className="h-3 w-3" aria-hidden="true" /> : null}
                {branch.tag}
              </span>

              <p className="absolute bottom-3 left-4 font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">
                {branch.city}
              </p>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-serif text-[1.18rem] leading-snug text-fg">{branch.name}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">{branch.address}</p>
              {branch.addressNote ? (
                <p className="mt-1.5 text-[12px] leading-relaxed text-accent-ink italic">{branch.addressNote}</p>
              ) : null}

              <div className="mt-4 space-y-2.5 text-[12.5px] text-fg">
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.6} aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <HoursList hours={branch.hours} />
                  </div>
                </div>
                <a
                  href={buildBranchWhatsappHref(branch, branchVisitTemplate, brand.name, fillTokens)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition hover:text-accent-ink"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.6} aria-hidden="true" />
                  WhatsApp {branch.whatsapp}
                </a>
              </div>

              <div className="mt-auto pt-5">
                <button
                  type="button"
                  onClick={() => setSelected(branch)}
                  className="flex w-full items-center justify-between border-t border-edge pt-4 text-left font-mono text-[11px] tracking-[0.1em] text-accent-ink uppercase transition hover:text-accent"
                >
                  <span>Lihat Lokasi</span>
                  <span className="grid h-7 w-7 place-items-center rounded-full border border-accent-border bg-accent-soft/50 transition group-hover:border-accent group-hover:bg-accent-solid group-hover:text-accent-solid-fg">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name}
        footer={
          selected ? (
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Button
                href={googleMapsUrl(selected)}
                target="_blank"
                rel="noreferrer"
                iconRight={ArrowUpRight}
                fullWidth
              >
                Buka di Google Maps
              </Button>
              <Button
                href={buildBranchWhatsappHref(selected, branchVisitTemplate, brand.name, fillTokens)}
                target="_blank"
                rel="noreferrer"
                variant="outline"
                icon={MessageCircle}
                fullWidth
              >
                Chat WhatsApp
              </Button>
            </div>
          ) : null
        }
      >
        {selected ? (
          <div>
            <div className="relative">
              <MapPlaceholder className="h-44 w-full rounded-2xl border border-edge sm:h-52" />
              {hasCustomMapCoords ? (
                <span className="pointer-events-none absolute right-4 bottom-3 hidden rounded bg-surface-inset px-1.5 font-mono text-[11px] tracking-[0.12em] text-accent-ink sm:block">
                  {customMapCoords}
                </span>
              ) : null}
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <p className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-accent-ink uppercase">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  Alamat
                </p>
                <p className="text-[13.5px] leading-relaxed text-fg">{selected.address}</p>
                {selected.addressNote ? (
                  <p className="mt-2 text-[12px] leading-relaxed text-accent-ink italic">{selected.addressNote}</p>
                ) : null}
              </div>
              <div>
                <p className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-accent-ink uppercase">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  Jam Operasional
                </p>
                <HoursList hours={selected.hours} className="text-[13px] leading-relaxed text-fg" />
                <a
                  href={buildBranchWhatsappHref(selected, branchVisitTemplate, brand.name, fillTokens)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex items-center gap-2 text-[13px] text-accent-ink transition hover:text-accent"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-accent" strokeWidth={1.6} aria-hidden="true" />
                  WhatsApp {selected.whatsapp}
                </a>
              </div>
            </div>
            <p className="mt-6 border-t border-edge pt-4 text-[12px] leading-relaxed text-fg-muted">
              Tombol di bawah membuka lokasi cabang langsung di Google Maps atau memulai percakapan
              WhatsApp dengan cabang terkait.
            </p>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
