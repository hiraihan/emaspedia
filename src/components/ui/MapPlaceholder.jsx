import { MapPin } from 'lucide-react'

export default function MapPlaceholder({
  className = '',
  label = 'Peta ilustrasi lokasi',
  showBadge = true,
}) {
  return (
    <div className={`relative overflow-hidden bg-surface-inset ${className}`}>
      <svg
        viewBox="0 0 400 240"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="400" height="240" fill="var(--theme-surface-inset)" />
        <g fill="var(--theme-surface)" stroke="var(--theme-edge)" strokeWidth="0.9">
          <rect x="18" y="18" width="64" height="42" rx="2" />
          <rect x="104" y="12" width="80" height="55" rx="2" />
          <rect x="208" y="22" width="52" height="34" rx="2" />
          <rect x="282" y="14" width="94" height="48" rx="2" />
          <rect x="22" y="86" width="50" height="56" rx="2" />
          <rect x="96" y="90" width="70" height="46" rx="2" />
          <rect x="226" y="82" width="66" height="52" rx="2" />
          <rect x="316" y="84" width="66" height="42" rx="2" />
          <rect x="16" y="170" width="72" height="52" rx="2" />
          <rect x="120" y="162" width="66" height="60" rx="2" />
          <rect x="230" y="164" width="72" height="44" rx="2" />
          <rect x="324" y="156" width="58" height="62" rx="2" />
        </g>
        <g stroke="var(--theme-edge-strong)" fill="none">
          <path d="M0 74h400" strokeWidth="10" />
          <path d="M0 152h400" strokeWidth="8" />
          <path d="M86 0v240" strokeWidth="9" />
          <path d="M300 0v240" strokeWidth="7" />
          <path d="M186 0v240" strokeWidth="4" />
          <path d="M0 206h400" strokeWidth="5" />
        </g>
        <path
          d="M8 226 L84 176 L150 158 L214 118 L286 96 L356 58 L400 44"
          fill="none"
          stroke="var(--theme-accent)"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="7 7"
        />
        <circle cx="214" cy="118" r="24" fill="var(--theme-secondary)" fillOpacity="0.14" />
        <circle cx="214" cy="118" r="13" fill="var(--theme-accent)" fillOpacity="0.18" />
      </svg>

      <div
        className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-surface/15"
        aria-hidden="true"
      />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-accent/20 [animation-duration:2.8s]" />
        <span className="absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-border" />
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-accent-solid text-accent-solid-fg shadow-lg">
          <MapPin className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-3">
        {label ? <p className="text-[11px] tracking-[0.14em] text-fg-muted uppercase">{label}</p> : <span />}
        <span className="hidden font-mono text-[11px] tracking-[0.12em] text-accent-ink sm:block">
          6°12′S 106°49′E
        </span>
      </div>

      {showBadge ? (
        <span className="absolute top-3 left-3 rounded-md border border-accent-border bg-surface-elevated/90 px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-accent-ink uppercase backdrop-blur-sm">
          Emaspedia
        </span>
      ) : null}
    </div>
  )
}
