import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataContext'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import Button from './ui/Button'

export default function Navbar() {
  const { navLinks, contactInfo, hero } = useSiteData()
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
            ? 'border-b border-topbar-border bg-topbar/90 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-topbar/85 to-transparent'
        }`}
      >
        <div className="topbar-ribbon h-[3px] w-full" aria-hidden="true" />

        {hasAnnouncement ? (
          <div className="border-b border-accent-border bg-accent-soft/95 px-4 py-2 text-center font-mono text-[11.5px] tracking-[0.04em] text-accent-ink">
            {hero.announcementText}
          </div>
        ) : null}

        <div className="mx-auto flex h-[68px] w-full max-w-[1360px] items-center justify-between gap-2.5 px-4 sm:px-8 lg:gap-2 lg:px-4 xl:gap-5 xl:px-10">
          <Logo onClick={() => setOpen(false)} />

          <nav
            className="hidden min-w-0 items-center justify-center gap-0 lg:flex xl:gap-1"
            aria-label="Navigasi utama"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `inline-flex h-9 shrink-0 items-center rounded-full px-1.5 text-[11.5px] tracking-[-0.005em] whitespace-nowrap transition-colors duration-300 xl:px-2.5 xl:text-[13px] 2xl:px-3 2xl:text-[13.5px] ${
                    isActive
                      ? 'bg-accent-soft text-accent-ink ring-1 ring-inset ring-accent-border/70'
                      : 'text-fg-muted hover:bg-surface-hover hover:text-fg'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 xl:gap-3">
            <a
              href={`tel:${contactInfo.phoneHref}`}
              className="hidden shrink-0 items-center gap-1.5 font-mono text-[11.5px] tracking-[0.02em] whitespace-nowrap text-fg-muted transition hover:text-accent-ink xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.6} aria-hidden="true" />
              <span>{contactInfo.phoneDisplay}</span>
            </a>

            <ThemeToggle compact align="right" />

            <span className="hidden shrink-0 sm:block">
              <Button to="/kontak" size="sm" iconRight={ArrowUpRight}>
                Konsultasi
              </Button>
            </span>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-edge bg-surface/85 text-fg transition hover:border-accent-border hover:bg-surface-hover hover:text-accent-ink lg:hidden"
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
            className={`fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-canvas lg:hidden ${
              hasAnnouncement ? 'top-[101px]' : 'top-[71px]'
            }`}
          >
            <div className="grid-lines absolute inset-0 opacity-25" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/[0.09] blur-[110px]"
              aria-hidden="true"
            />

            <div className="container-lux relative mx-auto flex min-h-full w-full max-w-md flex-col pt-5 pb-8">
              <div className="flex flex-1 flex-col justify-center py-4">
                <p className="mb-2.5 px-3.5 font-mono text-[11px] tracking-[0.18em] text-fg-faint uppercase">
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
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          `group flex items-center gap-3.5 rounded-xl border px-3.5 py-3.5 transition-colors duration-300 ${
                            isActive
                              ? 'border-accent-border/70 bg-accent-soft text-accent-ink'
                              : 'border-transparent text-fg-secondary hover:bg-surface-hover hover:text-fg'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span className="w-6 shrink-0 font-mono text-[11px] tracking-[0.08em] text-accent">
                              0{index + 1}
                            </span>
                            <span className="min-w-0 flex-1 truncate text-[15.5px] font-medium tracking-[-0.01em]">
                              {link.label}
                            </span>
                            <ArrowUpRight
                              className={`h-4 w-4 shrink-0 transition ${
                                isActive ? 'text-accent' : 'text-fg-faint group-hover:text-accent'
                              }`}
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>

                <div className="mt-5">
                  <ThemeToggle inline />
                </div>
              </div>

              <div className="grid gap-3.5 pt-5">
                <Button to="/kontak" size="lg" fullWidth iconRight={ArrowUpRight}>
                  Hubungi Emaspedia
                </Button>
                <a
                  href={`tel:${contactInfo.phoneHref}`}
                  className="flex items-center justify-center gap-2 font-mono text-[12px] tracking-[0.06em] text-fg-muted transition hover:text-accent-ink"
                >
                  <Phone className="h-3.5 w-3.5 text-accent" strokeWidth={1.6} aria-hidden="true" />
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
