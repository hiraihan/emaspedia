import { lazy, Suspense, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import PageTransition from './components/PageTransition'
import ScrollToTop from './components/ScrollToTop'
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
          <span className="absolute inset-0 animate-spin rounded-full border border-gold/20 border-t-gold [animation-duration:1.1s]" />
          <span className="h-2 w-2 rounded-full bg-gold/70" />
        </span>
        <p className="text-[9px] tracking-[0.28em] text-muted/50 uppercase">Memuat halaman</p>
      </div>
    </div>
  )
}

function App() {
  const location = useLocation()

  useEffect(() => {
    const routeTitles = {
      '/': 'Emaspedia — Buyback Emas & Logam Mulia Terpercaya',
      '/harga-emas': 'Harga Emas Hari Ini — Emaspedia',
      '/kalkulator': 'Kalkulator Nilai Emas — Emaspedia',
      '/testimoni': 'Testimoni Pelanggan — Emaspedia',
      '/lokasi-cabang': 'Lokasi Cabang — Emaspedia',
      '/tentang': 'Tentang Kami — Emaspedia',
      '/kontak': 'Kontak — Emaspedia',
    }
    document.title = routeTitles[location.pathname] ?? 'Halaman Tidak Ditemukan — Emaspedia'
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-ink"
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
