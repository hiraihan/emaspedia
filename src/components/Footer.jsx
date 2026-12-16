import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataContext'
import Logo from './Logo'
import SocialLinks from './ui/SocialLinks'

const currentYear = new Date().getFullYear()

const serviceLinks = [
  { label: 'Harga Emas Hari Ini', to: '/harga-emas' },
  { label: 'Kalkulator Nilai Emas', to: '/kalkulator' },
  { label: 'Buyback & Tukar Tambah', to: '/kontak' },
  { label: 'Sertifikasi Kemurnian XRF', to: '/tentang' },
]

function ColumnTitle({ children }) {
  return (
    <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-gold-light uppercase">
      {children}
    </h3>
  )
}

export default function Footer() {
  const { brand, contactInfo, navLinks, trackMenuClick } = useSiteData()

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink">
      <div className="grid-lines absolute inset-0 opacity-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-1/4 h-64 w-96 rounded-full bg-gold/[0.05] blur-[130px]"
        aria-hidden="true"
      />

      <div className="container-lux relative pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_0.7fr_0.9fr_1.1fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-6 max-w-[34ch] text-[13.5px] leading-[1.75] text-muted">{brand.description}</p>
            <SocialLinks className="mt-6" />
            <p className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              Seturan · buka setiap hari
            </p>
          </div>

          <div>
            <ColumnTitle>Navigasi</ColumnTitle>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => trackMenuClick(link.id, link.label)}
                    className="inline-block py-0.5 text-[13.5px] leading-snug text-muted transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnTitle>Layanan</ColumnTitle>
            <ul className="mt-5 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="inline-block py-0.5 text-[13.5px] leading-snug text-muted transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <ColumnTitle>Hubungi Kami</ColumnTitle>
            <ul className="mt-5 space-y-3.5 text-[13.5px] text-muted">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/60" strokeWidth={1.6} aria-hidden="true" />
                <span className="leading-relaxed">{contactInfo.address}</span>
              </li>
              <li>
                <a href={`tel:${contactInfo.phoneHref}`} className="flex gap-3 transition hover:text-gold-light">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/60" strokeWidth={1.6} aria-hidden="true" />
                  {contactInfo.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactInfo.email}`} className="flex gap-3 transition hover:text-gold-light">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/60" strokeWidth={1.6} aria-hidden="true" />
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/60" strokeWidth={1.6} aria-hidden="true" />
                <span className="leading-relaxed">{contactInfo.operationalHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mask-fade-b mt-14 overflow-hidden select-none sm:mt-16" aria-hidden="true">
          <p className="bg-gradient-to-b from-white/[0.1] to-transparent bg-clip-text text-center font-serif text-[clamp(52px,14.2vw,210px)] leading-[0.85] font-medium tracking-[-0.055em] text-transparent">
            EMASPEDIA
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/[0.08] py-6 text-[12px] text-muted/85 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} PT Emaspedia Mulia Abadi. Seluruh hak cipta dilindungi.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Harga acuan per gram Emaspedia.
          </p>
        </div>
      </div>
    </footer>
  )
}
