import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Building2, Clock, MapPin, MessageCircle } from 'lucide-react'
import { googleMapsUrl, whatsappUrl } from '../../data/branches'
import { fillTemplate } from '../../data/siteCustomization'
import { useSiteData } from '../../context/SiteDataContext'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import BranchMap from './BranchMap'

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
        {filtered.map((branch, index) => {
          const waHref = buildBranchWhatsappHref(branch, branchVisitTemplate, brand.name, fillTokens)
          return (
            <motion.article
              key={branch.id}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className={`card-lux group relative flex flex-col overflow-hidden rounded-2xl p-5 transition-colors duration-300 hover:border-accent-border ${
                branch.isFlagship ? 'border-t-2 border-t-card-top-accent' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setSelected(branch)}
                aria-label={`Lihat detail ${branch.name}`}
                className="flex w-full items-center gap-3 text-left"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-accent-border bg-accent-soft text-accent-ink">
                  <Building2 className="h-5.5 w-5.5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  {branch.isFlagship ? (
                    <span className="mb-0.5 block font-mono text-[10px] font-medium tracking-[0.12em] text-accent-ink uppercase">
                      {branch.tag}
                    </span>
                  ) : null}
                  <span className="block font-sans text-[1.06rem] leading-snug font-semibold text-fg transition group-hover:text-accent-ink">
                    {branch.name}
                  </span>
                </span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-edge text-fg-muted transition group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent-ink">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                </span>
              </button>

              <p className="mt-4 flex items-start gap-2.5 text-[13px] leading-relaxed text-fg-secondary">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.7} aria-hidden="true" />
                <span className="min-w-0">
                  {branch.address}
                  {branch.addressNote ? (
                    <span className="mt-1 block text-[12px] leading-relaxed text-accent-ink italic">
                      {branch.addressNote}
                    </span>
                  ) : null}
                </span>
              </p>

              <BranchMap
                branch={branch}
                className="mt-4 h-44 w-full rounded-xl border border-edge"
              />

              <div className="mt-auto grid gap-2.5 pt-5">
                <Button
                  href={googleMapsUrl(branch)}
                  target="_blank"
                  rel="noreferrer"
                  variant="ghost"
                  icon={MapPin}
                  fullWidth
                  className="[&>svg]:h-4 [&>svg]:w-4 [&>svg]:text-accent"
                >
                  Buka di Google Maps
                </Button>
                <Button
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  variant="gold"
                  icon={MessageCircle}
                  fullWidth
                  className="[&>svg]:h-4 [&>svg]:w-4"
                >
                  Hubungi via WhatsApp
                </Button>
              </div>
            </motion.article>
          )
        })}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name}
        footer={
          selected ? (
            <div className="grid gap-2.5">
              <Button
                href={googleMapsUrl(selected)}
                target="_blank"
                rel="noreferrer"
                variant="ghost"
                icon={MapPin}
                fullWidth
                className="[&>svg]:h-4 [&>svg]:w-4 [&>svg]:text-accent"
              >
                Buka di Google Maps
              </Button>
              <Button
                href={buildBranchWhatsappHref(selected, branchVisitTemplate, brand.name, fillTokens)}
                target="_blank"
                rel="noreferrer"
                variant="gold"
                icon={MessageCircle}
                fullWidth
                className="[&>svg]:h-4 [&>svg]:w-4"
              >
                Hubungi via WhatsApp
              </Button>
            </div>
          ) : null
        }
      >
        {selected ? (
          <div>
            <BranchMap
              branch={selected}
              className="h-52 w-full rounded-2xl border border-edge sm:h-60"
            />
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
