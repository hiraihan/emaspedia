import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { contactInfo, navLinks } from '../data/site'
import Logo from './Logo'
import Button from './ui/Button'

export default function Navbar() {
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

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? 'border-b border-white/[0.07] bg-ink/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-ink/85 to-transparent'
        }`}
      >
        <div className="container-lux flex h-[68px] items-center gap-3 lg:gap-4 xl:gap-8">
          <Logo onClick={() => setOpen(false)} />

          <nav className="ml-1 mr-auto hidden items-center gap-0.5 lg:flex xl:ml-4" aria-label="Navigasi utama">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `inline-flex h-9 items-center rounded-full px-1.5 text-[12px] tracking-[-0.005em] whitespace-nowrap transition-colors duration-300 xl:px-3.5 xl:text-[13px] xl:tracking-normal ${
                    isActive
                      ? 'bg-white/[0.06] text-white'
                      : 'text-muted/80 hover:bg-white/[0.035] hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
            <a
              href={`tel:${contactInfo.phoneHref}`}
              className="mr-2 hidden items-center gap-2 text-[11.5px] text-muted/70 transition hover:text-gold-light 2xl:flex"
            >
              <Phone className="h-3.5 w-3.5 text-gold/80" strokeWidth={1.6} aria-hidden="true" />
              {contactInfo.phoneDisplay}
            </a>

            <span className="hidden sm:block">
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
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white transition hover:border-gold/40 hover:text-gold-light lg:hidden"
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
            className="fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto bg-ink lg:hidden"
          >
            <div className="grid-lines absolute inset-0 opacity-25" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/[0.07] blur-[110px]"
              aria-hidden="true"
            />

            <div className="container-lux relative mx-auto flex min-h-full w-full max-w-md flex-col pt-5 pb-8">
              <div className="flex flex-1 flex-col justify-center py-6">
                <p className="mb-2.5 px-3.5 font-mono text-[8.5px] tracking-[0.2em] text-muted/35 uppercase">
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
                          `group flex items-center gap-3.5 rounded-xl px-3.5 py-3.5 transition-colors duration-300 ${
                            isActive
                              ? 'bg-white/[0.06] text-gold-light'
                              : 'text-white/85 hover:bg-white/[0.035] hover:text-white'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span className="w-5 shrink-0 font-mono text-[9px] tracking-[0.1em] text-gold/45">
                              0{index + 1}
                            </span>
                            <span className="min-w-0 flex-1 truncate text-[15.5px] font-medium tracking-[-0.01em]">
                              {link.label}
                            </span>
                            <ArrowUpRight
                              className={`h-4 w-4 shrink-0 transition ${
                                isActive ? 'text-gold' : 'text-muted/30 group-hover:text-gold'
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
                  className="flex items-center justify-center gap-2 font-mono text-[10.5px] tracking-[0.08em] text-muted/70"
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
