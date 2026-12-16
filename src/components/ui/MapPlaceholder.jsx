import { MapPin } from 'lucide-react'

export default function MapPlaceholder({ className = '', label = 'Peta ilustrasi lokasi' }) {
  return (
    <div className={`relative overflow-hidden bg-deep ${className}`}>
      <svg
        viewBox="0 0 400 240"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="400" height="240" fill="#0f0f0f" />
        <g fill="#151515" stroke="#222222" strokeWidth="0.8">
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
        <g stroke="#242424" fill="none">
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
          stroke="#D4AF37"
          strokeOpacity="0.32"
          strokeWidth="2"
          strokeDasharray="7 7"
        />
        <circle cx="214" cy="118" r="22" fill="#D4AF37" fillOpacity="0.05" />
        <circle cx="214" cy="118" r="12" fill="#D4AF37" fillOpacity="0.08" />
      </svg>

      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20" aria-hidden="true" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-gold/10 [animation-duration:2.8s]" />
        <span className="absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/30" />
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gold text-ink shadow-[0_0_35px_rgba(212,175,55,0.55)]">
          <MapPin className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-3">
        <p className="text-[11px] tracking-[0.14em] text-muted uppercase">{label}</p>
        <span className="hidden text-[11px] tracking-[0.12em] text-gold/80 sm:block">6°12′S 106°49′E</span>
      </div>

      <span className="absolute top-3 left-3 border border-gold/25 bg-ink/70 px-2.5 py-1 text-[11px] tracking-[0.14em] text-gold-light uppercase">
        Emaspedia
      </span>
    </div>
  )
}
