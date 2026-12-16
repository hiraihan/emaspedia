import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataContext'
import Logo from './Logo'
import Button from './ui/Button'

export default function Navbar() {
  const { navLinks, contactInfo, hero, trackMenuClick } = useSiteData()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [activePath, setActivePath] = useState(location.pathname)
  if (activePath !== location.pathname) {
    setActivePath(location.pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const solid = scrolled || open
  const hasAnnouncement = Boolean(hero?.announcementEnabled && hero?.announcementText?.trim())

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? 'border-b border-white/[0.07] bg-ink/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-ink/85 to-transparent'
        }`}
      >
        {hasAnnouncement ? (
          <div className="border-b border-gold/25 bg-ink/95 px-4 py-2 text-center font-mono text-[11.5px] tracking-[0.04em] text-gold-light">
            {hero.announcementText}
          </div>
        ) : null}

        <div className="mx-auto flex h-[68px] w-full max-w-[1360px] items-center justify-between gap-3 px-5 sm:px-8 lg:gap-4 lg:px-8 xl:gap-5 xl:px-10">
          <Logo onClick={() => setOpen(false)} />

          <nav className="hidden min-w-0 items-center justify-center gap-0.5 lg:flex xl:gap-1" aria-label="Navigasi utama">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => trackMenuClick(link.id, link.label)}
                className={({ isActive }) =>
                  `inline-flex h-9 shrink-0 items-center rounded-full px-2 text-[12.5px] tracking-[-0.005em] whitespace-nowrap transition-colors duration-300 xl:px-2.5 xl:text-[13px] 2xl:px-3 2xl:text-[13.5px] ${
                    isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-muted hover:bg-white/[0.04] hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5 xl:gap-3">
            <a
              href={`tel:${contactInfo.phoneHref}`}
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[11.5px] tracking-[0.02em] text-muted transition hover:text-gold-light xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-gold/80" strokeWidth={1.6} aria-hidden="true" />
              <span>{contactInfo.phoneDisplay}</span>
            </a>

            <span className="hidden shrink-0 sm:block">
              <Button
                to="/kontak"
                size="sm"
                iconRight={ArrowUpRight}
                onClick={() => trackMenuClick('menu-kontak', 'Konsultasi')}
              >
                Konsultasi
              </Button>
            </span>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-white transition hover:border-gold/40 hover:text-gold-light lg:hidden"
            >
              {open ? (
                <X className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Menu className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={`fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-ink lg:hidden ${
              hasAnnouncement ? 'top-[98px]' : 'top-[68px]'
            }`}
          >
            <div className="grid-lines absolute inset-0 opacity-25" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/[0.07] blur-[110px]"
              aria-hidden="true"
            />

            <div className="container-lux relative mx-auto flex min-h-full w-full max-w-md flex-col pt-5 pb-8">
              <div className="flex flex-1 flex-col justify-center py-6">
                <p className="mb-2.5 px-3.5 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                  Navigasi
                </p>
                <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.to}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 + index * 0.04, duration: 0.4 }}
                    >
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        onClick={() => {
                          setOpen(false)
                          trackMenuClick(link.id, link.label)
                        }}
                        className={({ isActive }) =>
                          `group flex items-center gap-3.5 rounded-xl px-3.5 py-3.5 transition-colors duration-300 ${
                            isActive
                              ? 'bg-white/[0.06] text-gold-light'
                              : 'text-white/85 hover:bg-white/[0.035] hover:text-white'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span className="w-6 shrink-0 font-mono text-[11px] tracking-[0.08em] text-gold/80">
                              0{index + 1}
                            </span>
                            <span className="min-w-0 flex-1 truncate text-[15.5px] font-medium tracking-[-0.01em]">
                              {link.label}
                            </span>
                            <ArrowUpRight
                              className={`h-4 w-4 shrink-0 transition ${
                                isActive ? 'text-gold' : 'text-muted/75 group-hover:text-gold'
                              }`}
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="grid gap-3.5 pt-6">
                <Button to="/kontak" size="lg" fullWidth iconRight={ArrowUpRight}>
                  Hubungi Emaspedia
                </Button>
                <a
                  href={`tel:${contactInfo.phoneHref}`}
                  className="flex items-center justify-center gap-2 font-mono text-[12px] tracking-[0.06em] text-muted"
                >
                  <Phone className="h-3.5 w-3.5 text-gold/80" strokeWidth={1.6} aria-hidden="true" />
                  {contactInfo.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
