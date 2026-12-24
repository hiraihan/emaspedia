import { ArrowUpRight } from 'lucide-react'
import { googleMapsUrl, mapEmbedUrl } from '../../data/branches'

export default function BranchMap({ branch, className = '', showMapsLink = true }) {
  if (!branch) return null

  return (
    <div className={`relative overflow-hidden bg-surface-inset ${className}`}>
      <iframe
        title={`Peta lokasi ${branch.name}`}
        src={mapEmbedUrl(branch)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-full w-full border-0"
      />
      {showMapsLink ? (
        <a
          href={googleMapsUrl(branch)}
          target="_blank"
          rel="noreferrer"
          className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-lg border border-edge bg-surface-elevated/95 px-2.5 py-1.5 text-[11.5px] font-semibold text-accent-ink shadow-sm backdrop-blur transition hover:border-accent-border hover:bg-surface-elevated"
        >
          Maps
          <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
        </a>
      ) : null}
    </div>
  )
}
