import { Fragment } from 'react'
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Calculator,
  Check,
  Clock,
  Coins,
  Compass,
  Eye,
  Gem,
  HandCoins,
  Heart,
  HeartHandshake,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Wallet,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from './Button'

function GoldBar({ strokeWidth = 1.5, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M8.5 5h7l5.2 12.2a1.2 1.2 0 0 1-1.1 1.8H4.4a1.2 1.2 0 0 1-1.1-1.8z" />
      <path d="M6.5 10.5h11" />
    </svg>
  )
}

const ICON_MAP = {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Calculator,
  Check,
  Clock,
  Coins,
  Compass,
  Eye,
  Gem,
  GoldBar,
  HandCoins,
  Heart,
  HeartHandshake,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Wallet,
}

const UNSAFE_SCHEME_RE = /^(?:javascript|vbscript|data\s*:\s*text\/html):/i

function resolveLinkTarget(rawHref, fallbackHref = '/') {
  const trimmed = String(rawHref ?? '').trim()
  const candidate = trimmed || fallbackHref
  if (!candidate || UNSAFE_SCHEME_RE.test(candidate)) {
    return { kind: 'internal', href: fallbackHref || '/' }
  }
  if (/^wa\.me\//i.test(candidate)) {
    return { kind: 'external', href: `https://${candidate}` }
  }
  if (/^(?:https?:\/\/|\/\/)/i.test(candidate)) {
    return { kind: 'external', href: candidate }
  }
  if (/^(?:tel:|mailto:|#)/i.test(candidate)) {
    return { kind: 'protocol', href: candidate }
  }
  return { kind: 'internal', href: candidate }
}

export default function CmsIcon({ name, fallback = Sparkles, ...props }) {
  const Icon = (typeof name === 'string' && ICON_MAP[name]) || fallback || Sparkles
  return <Icon {...props} />
}

export function CmsLink({ href, fallbackHref = '/', children, ...props }) {
  const target = resolveLinkTarget(href, fallbackHref)
  if (target.kind === 'external') {
    return (
      <a href={target.href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    )
  }
  if (target.kind === 'protocol') {
    return (
      <a href={target.href} {...props}>
        {children}
      </a>
    )
  }
  return (
    <Link to={target.href} {...props}>
      {children}
    </Link>
  )
}

export function CmsButton({ href, fallbackHref = '/', ...props }) {
  const target = resolveLinkTarget(href, fallbackHref)
  if (target.kind === 'external') {
    return <Button href={target.href} target="_blank" rel="noopener noreferrer" {...props} />
  }
  if (target.kind === 'protocol') {
    return <Button href={target.href} {...props} />
  }
  return <Button to={target.href} {...props} />
}

export function CmsSplitHeading({
  title = '',
  titleAccent = '',
  brClassName,
  accentClassName = 'gold-text',
  breakBeforeAccent = false,
  accentBlock = false,
}) {
  const rawTitle = String(title ?? '')
  const lines = rawTitle.split('\n')
  const hasTitle = rawTitle.length > 0
  const accent = String(titleAccent ?? '')

  return (
    <>
      {hasTitle
        ? lines.map((line, index) => (
            <Fragment key={index}>
              {index > 0 ? (
                <>
                  <br className={brClassName} />
                  {brClassName ? ' ' : null}
                </>
              ) : null}
              {line}
            </Fragment>
          ))
        : null}
      {accent ? (
        accentBlock ? (
          <span className={accentClassName}>{accent}</span>
        ) : breakBeforeAccent ? (
          <>
            {hasTitle ? (
              <>
                <br className={brClassName} />
                {brClassName ? ' ' : null}
              </>
            ) : null}
            <span className={accentClassName}>{accent}</span>
          </>
        ) : (
          <>
            {hasTitle ? ' ' : null}
            <span className={accentClassName}>{accent}</span>
          </>
        )
      ) : null}
    </>
  )
}
