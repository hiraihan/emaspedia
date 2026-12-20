import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import { useSiteData } from '../context/SiteDataContext'

function isSafeMediaUrl(value) {
  const trimmed = String(value ?? '').trim()
  if (!trimmed) return false
  const lower = trimmed.toLowerCase()
  return (
    !lower.startsWith('javascript:') &&
    !lower.startsWith('vbscript:') &&
    !lower.startsWith('data:text/html')
  )
}

export default function Logo({ className = '', onClick }) {
  const { customization, brand, fillTokens } = useSiteData()
  const appearance = customization.appearance
  const customLogoUrl = isSafeMediaUrl(appearance.logoUrl) ? appearance.logoUrl.trim() : ''
  const [failedLogoUrl, setFailedLogoUrl] = useState('')

  const src = customLogoUrl && failedLogoUrl !== customLogoUrl ? customLogoUrl : logo
  const wordmark = fillTokens(appearance.logoWordmark || 'EMASPEDIA')
  const subtitle = fillTokens(appearance.logoSubtitle ?? '').trim()
  const ariaLabel = `${brand.name || 'Emaspedia'} — Beranda`

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap ${className}`}
    >
      <span className="relative grid h-9 w-9 shrink-0 place-items-center sm:h-10 sm:w-10">
        <span
          className="absolute inset-0 rounded-full bg-accent/25 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />
        <img
          src={src}
          alt=""
          width="40"
          height="40"
          draggable="false"
          onError={() => {
            if (customLogoUrl && failedLogoUrl !== customLogoUrl) {
              setFailedLogoUrl(customLogoUrl)
            }
          }}
          className="relative h-9 w-9 object-contain drop-shadow-sm transition-transform duration-500 group-hover:scale-105 sm:h-10 sm:w-10"
        />
      </span>

      <span className="flex flex-col whitespace-nowrap">
        <span className="font-sans text-[13.5px] font-semibold tracking-[0.22em] text-fg transition-colors duration-300 group-hover:text-accent-ink sm:text-[14.5px]">
          {wordmark}
        </span>
        {subtitle ? (
          <span className="mt-0.5 text-[8.5px] font-medium tracking-[0.26em] text-fg-muted uppercase">
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  )
}
