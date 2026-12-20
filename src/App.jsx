import { lazy, Suspense, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import PageTransition from './components/PageTransition'
import ScrollToTop from './components/ScrollToTop'
import { useSiteData } from './context/SiteDataContext'
import { DEFAULT_SITE_CUSTOMIZATION } from './data/siteCustomization'
import Home from './pages/Home'

const GoldPricePage = lazy(() => import('./pages/GoldPricePage'))
const CalculatorPage = lazy(() => import('./pages/CalculatorPage'))
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'))
const BranchesPage = lazy(() => import('./pages/BranchesPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteFallback() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center px-5 pt-32 pb-20">
      <div className="flex flex-col items-center gap-4">
        <span className="relative grid h-11 w-11 place-items-center">
          <span className="absolute inset-0 animate-spin rounded-full border border-accent-border border-t-accent [animation-duration:1.1s]" />
          <span className="h-2 w-2 rounded-full bg-accent" />
        </span>
        <p className="text-[11px] tracking-[0.22em] text-fg-muted uppercase">Memuat halaman</p>
      </div>
    </div>
  )
}

const APP_BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')

const ROUTE_MENU_META = {
  '/': { menuId: 'menu-beranda', menuLabel: 'Beranda' },
  '/harga-emas': { menuId: 'menu-harga', menuLabel: 'Harga Emas' },
  '/kalkulator': { menuId: 'menu-kalkulator', menuLabel: 'Kalkulator Emas' },
  '/testimoni': { menuId: 'menu-testimoni', menuLabel: 'Testimoni' },
  '/lokasi-cabang': { menuId: 'menu-cabang', menuLabel: 'Lokasi Cabang' },
  '/tentang': { menuId: 'menu-tentang', menuLabel: 'Tentang Kami' },
  '/kontak': { menuId: 'menu-kontak', menuLabel: 'Kontak' },
}

function normalizeRoutePath(rawPathname) {
  let clean = String(rawPathname || '/')
  if (APP_BASE_PATH && APP_BASE_PATH !== '/' && (clean === APP_BASE_PATH || clean.startsWith(`${APP_BASE_PATH}/`))) {
    clean = clean.slice(APP_BASE_PATH.length) || '/'
  }
  if (!clean.startsWith('/')) clean = `/${clean}`
  if (clean.length > 1 && clean.endsWith('/')) clean = clean.slice(0, -1)
  return clean
}

function isSafeUrl(url) {
  const trimmed = String(url ?? '').trim()
  if (!trimmed) return false
  const lower = trimmed.toLowerCase()
  return (
    !lower.startsWith('javascript:') &&
    !lower.startsWith('vbscript:') &&
    !lower.startsWith('data:text/html')
  )
}

function syncMetaTag(attrName, attrValue, nextValue) {
  const selector = `meta[${attrName}="${attrValue}"]`
  const existing = document.head.querySelector(selector)
  const normalized = typeof nextValue === 'string' ? nextValue.trim() : ''

  if (!normalized) {
    if (existing?.dataset?.cmsManaged === 'true') {
      existing.remove()
    }
    return
  }

  if (existing) {
    if (existing.getAttribute('content') !== normalized) {
      existing.setAttribute('content', normalized)
    }
    return
  }

  const meta = document.createElement('meta')
  meta.setAttribute(attrName, attrValue)
  meta.setAttribute('content', normalized)
  meta.dataset.cmsManaged = 'true'
  document.head.appendChild(meta)
}

function App() {
  const location = useLocation()
  const {
    customization,
    fillTokens,
    trackMenuClick,
    trackPageView,
    trackPriceCheck,
    trackWhatsappClick,
    trackPageDuration,
  } = useSiteData()

  const seo = customization.seo

  useEffect(() => {
    const normalizedPath = normalizeRoutePath(location.pathname)
    const routeTitles = seo?.routeTitles ?? {}
    const defaultRouteTitles = DEFAULT_SITE_CUSTOMIZATION.seo.routeTitles
    const isKnownRoute = Object.prototype.hasOwnProperty.call(defaultRouteTitles, normalizedPath)
    const rawTitle = isKnownRoute
      ? routeTitles[location.pathname]?.trim() ||
        routeTitles[normalizedPath]?.trim() ||
        defaultRouteTitles[normalizedPath]
      : routeTitles['*']?.trim() || defaultRouteTitles['*']
    const nextTitle = fillTokens(rawTitle)
    if (document.title !== nextTitle) {
      document.title = nextTitle
    }
  }, [location.pathname, seo?.routeTitles, fillTokens])

  useEffect(() => {
    syncMetaTag('name', 'description', fillTokens(seo?.metaDescription ?? ''))
    syncMetaTag('property', 'og:title', fillTokens(seo?.ogTitle ?? ''))
    syncMetaTag('property', 'og:description', fillTokens(seo?.ogDescription ?? ''))
    const safeOgImage = isSafeUrl(seo?.ogImage) ? seo.ogImage.trim() : ''
    syncMetaTag('property', 'og:image', safeOgImage)
    syncMetaTag('name', 'keywords', fillTokens(seo?.keywords ?? ''))
  }, [
    seo?.metaDescription,
    seo?.ogTitle,
    seo?.ogDescription,
    seo?.ogImage,
    seo?.keywords,
    fillTokens,
  ])

  useEffect(() => {
    const path = location.pathname
    trackPageView(path)
    if (path === '/harga-emas') {
      trackPriceCheck(path, 'Cek Halaman Harga Emas')
    }

    const enteredAt = Date.now()
    let sent = false
    const flushDuration = () => {
      if (sent) return
      sent = true
      const sec = Math.round((Date.now() - enteredAt) / 1000)
      trackPageDuration(path, sec)
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushDuration()
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      flushDuration()
    }
  }, [location.pathname, trackPageView, trackPriceCheck, trackPageDuration])

  useEffect(() => {
    const onDocumentClick = (event) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a[href]')
      if (!anchor) return
      const href = anchor.getAttribute('href') || ''
      if (href.includes('wa.me') || href.includes('whatsapp.com')) {
        const label = (anchor.textContent || '').trim() || 'Klik Konsultasi WhatsApp'
        trackWhatsappClick(location.pathname, label)
        return
      }

      if (anchor.hasAttribute('download') || anchor.getAttribute('target') === '_blank') return
      try {
        const url = new URL(anchor.href, window.location.href)
        if (url.origin !== window.location.origin) return
        const destPath = normalizeRoutePath(url.pathname)
        const meta = ROUTE_MENU_META[destPath]
        if (meta) {
          trackMenuClick(meta.menuId, meta.menuLabel, destPath)
        }
      } catch {
        // ignore invalid href
      }
    }
    document.addEventListener('click', onDocumentClick, { capture: true })
    return () => document.removeEventListener('click', onDocumentClick, { capture: true })
  }, [location.pathname, trackMenuClick, trackWhatsappClick])

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-accent-solid-fg"
      >
        Langsung ke konten
      </a>

      <ScrollToTop />
      <Navbar />

      <main id="main" className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              }
            />
            <Route
              path="/harga-emas"
              element={
                <PageTransition>
                  <Suspense fallback={<RouteFallback />}>
                    <GoldPricePage />
                  </Suspense>
                </PageTransition>
              }
            />
            <Route
              path="/kalkulator"
              element={
                <PageTransition>
                  <Suspense fallback={<RouteFallback />}>
                    <CalculatorPage />
                  </Suspense>
                </PageTransition>
              }
            />
            <Route
              path="/testimoni"
              element={
                <PageTransition>
                  <Suspense fallback={<RouteFallback />}>
                    <TestimonialsPage />
                  </Suspense>
                </PageTransition>
              }
            />
            <Route
              path="/lokasi-cabang"
              element={
                <PageTransition>
                  <Suspense fallback={<RouteFallback />}>
                    <BranchesPage />
                  </Suspense>
                </PageTransition>
              }
            />
            <Route
              path="/tentang"
              element={
                <PageTransition>
                  <Suspense fallback={<RouteFallback />}>
                    <AboutPage />
                  </Suspense>
                </PageTransition>
              }
            />
            <Route
              path="/kontak"
              element={
                <PageTransition>
                  <Suspense fallback={<RouteFallback />}>
                    <ContactPage />
                  </Suspense>
                </PageTransition>
              }
            />
            <Route
              path="*"
              element={
                <PageTransition>
                  <Suspense fallback={<RouteFallback />}>
                    <NotFound />
                  </Suspense>
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}

export default App
