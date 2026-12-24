import { useSiteData } from '../../context/SiteDataContext'
import WhatsAppIcon from './WhatsAppIcon'

function BrandIcon({ name, className = '' }) {
  const common = { viewBox: '0 0 24 24', className, 'aria-hidden': 'true' }

  switch (name) {
    case 'whatsapp':
      return <WhatsAppIcon className={className} />
    case 'facebook':
      return (
        <svg {...common} fill="currentColor">
          <path d="M14 13.5h2.5l1-4H14V7.5c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.45-.14-2.64-.14C12.2 2 10.3 3.66 10.3 6.7v2.8H8v4h2.3V22H14v-8.5z" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg {...common} fill="currentColor">
          <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
      )
    case 'instagram':
    default:
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
  }
}

function isSafeExternalHref(rawHref) {
  const href = String(rawHref ?? '').trim()
  if (!href) return false
  const lower = href.toLowerCase()
  return (
    !lower.startsWith('javascript:') &&
    !lower.startsWith('vbscript:') &&
    !lower.startsWith('data:text/html')
  )
}

export default function SocialLinks({ className = '' }) {
  const { socials, brand } = useSiteData()
  const safeSocials = socials.filter((social) => isSafeExternalHref(social?.href))
  if (safeSocials.length === 0) return null

  const brandLabel = brand?.name || 'Emaspedia'

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {safeSocials.map((social) => (
        <a
          key={social.name}
          href={social.href.trim()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${brandLabel} di ${social.name}`}
          className="grid h-9 w-9 place-items-center rounded-full border border-edge bg-surface-inset/60 text-fg-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-border hover:bg-accent-soft hover:text-accent-ink"
        >
          <BrandIcon name={social.icon} className="h-4 w-4" />
        </a>
      ))}
    </div>
  )
}
