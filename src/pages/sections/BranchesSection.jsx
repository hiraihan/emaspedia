import { ArrowUpRight, MapPin } from 'lucide-react'
import BranchExplorer from '../../components/branches/BranchExplorer'
import { CmsLink, CmsSplitHeading } from '../../components/ui/CmsIcon'
import Reveal from '../../components/ui/Reveal'
import SectionHeading from '../../components/ui/SectionHeading'
import { useSiteData } from '../../context/SiteDataContext'

export default function BranchesSection() {
  const { customization, fillTokens } = useSiteData()
  const cfg = customization.home.branches
  const linkLabel = fillTokens(cfg.linkLabel)
  const maxDisplayed = Number.isFinite(Number(cfg.maxDisplayed)) && Number(cfg.maxDisplayed) > 0
    ? Math.floor(Number(cfg.maxDisplayed))
    : 4
  const summaryText = fillTokens(cfg.summaryText)
  const holidayNote = fillTokens(cfg.holidayNote)

  return (
    <section className="section-pad relative overflow-hidden border-b border-edge-subtle bg-surface-inset">
      <div className="container-lux relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow={fillTokens(cfg.eyebrow)}
              title={
                <CmsSplitHeading
                  title={fillTokens(cfg.title)}
                  titleAccent={fillTokens(cfg.titleAccent)}
                  brClassName="hidden sm:block"
                  breakBeforeAccent
                />
              }
              description={fillTokens(cfg.description)}
            />
          </Reveal>

          {linkLabel ? (
            <Reveal delay={0.12}>
              <CmsLink
                href={cfg.linkHref}
                fallbackHref="/lokasi-cabang"
                className="group inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[0.1em] text-accent-ink uppercase"
              >
                {linkLabel}
                <span className="grid h-8 w-8 place-items-center rounded-full border border-accent-border transition group-hover:border-accent group-hover:bg-accent-soft">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </CmsLink>
            </Reveal>
          ) : null}
        </div>

        <BranchExplorer limit={maxDisplayed} showFilters={false} className="mt-11" />

        {summaryText || holidayNote ? (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-edge pt-5">
            {summaryText ? (
              <p className="flex items-center gap-2 font-mono text-[11.5px] tracking-[0.04em] text-fg-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={1.6} aria-hidden="true" />
                {summaryText}
              </p>
            ) : (
              <span />
            )}
            {holidayNote ? (
              <p className="font-mono text-[11px] tracking-[0.06em] text-fg-muted uppercase">
                {holidayNote}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}
