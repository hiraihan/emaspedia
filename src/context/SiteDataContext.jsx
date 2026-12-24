import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { branchRegions as defaultBranchRegions, branches as defaultBranches } from '../data/branches'
import {
  buybackForWeight as defaultBuybackForWeight,
  gold as defaultGold,
  goldSeries as defaultGoldSeries,
  marketStats as defaultMarketStats,
  priceForWeight as defaultPriceForWeight,
  weightOptions,
  weightPrices as defaultWeightPrices,
} from '../data/gold'
import {
  bullionBars as defaultBullionBars,
  jewelryKarats as defaultJewelryKarats,
} from '../data/metals'
import { rupiah, stripPurityPercent } from '../utils/format'
import { fillTemplate, mergeSiteCustomization } from '../data/siteCustomization'
import { ThemeContext } from './ThemeContext'
import {
  brand as defaultBrand,
  contactInfo as defaultContactInfo,
  navLinks as defaultNavLinks,
  socials as defaultSocials,
} from '../data/site'
import {
  testimonials as defaultTestimonials,
  testimonialSummary as defaultTestimonialSummary,
} from '../data/testimonials'

const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')
const CURRENT_YEAR = String(new Date().getFullYear())

const ROUTE_MENU_META = {
  '/': { menuId: 'menu-beranda', menuLabel: 'Beranda' },
  '/harga-emas': { menuId: 'menu-harga', menuLabel: 'Harga Emas' },
  '/kalkulator': { menuId: 'menu-kalkulator', menuLabel: 'Kalkulator Emas' },
  '/testimoni': { menuId: 'menu-testimoni', menuLabel: 'Testimoni' },
  '/lokasi-cabang': { menuId: 'menu-cabang', menuLabel: 'Lokasi Cabang' },
  '/tentang': { menuId: 'menu-tentang', menuLabel: 'Tentang Kami' },
  '/kontak': { menuId: 'menu-kontak', menuLabel: 'Kontak' },
}

function generateClientId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

function getVisitorId() {
  try {
    let vid = localStorage.getItem('emaspedia_vid')
    if (!vid) {
      vid = generateClientId('v')
      localStorage.setItem('emaspedia_vid', vid)
    }
    return vid
  } catch {
    return generateClientId('v')
  }
}

function getSessionId() {
  try {
    let sid = sessionStorage.getItem('emaspedia_sid')
    if (!sid) {
      sid = generateClientId('s')
      sessionStorage.setItem('emaspedia_sid', sid)
    }
    return sid
  } catch {
    return generateClientId('s')
  }
}

function detectChannel() {
  try {
    const saved = sessionStorage.getItem('emaspedia_channel')
    if (saved) return saved

    const params = new URLSearchParams(window.location.search)
    const utm = (params.get('utm_source') || '').toLowerCase()
    const ref = (document.referrer || '').toLowerCase()

    let channel = 'organic'
    if (utm.includes('ig') || utm.includes('instagram') || ref.includes('instagram.com') || ref.includes('l.instagram.com')) {
      channel = 'instagram'
    } else if (utm.includes('wa') || utm.includes('whatsapp') || ref.includes('wa.me') || ref.includes('whatsapp.com')) {
      channel = 'whatsapp'
    }

    sessionStorage.setItem('emaspedia_channel', channel)
    return channel
  } catch {
    return 'organic'
  }
}

function detectDeviceType() {
  if (typeof window === 'undefined') return 'desktop'
  if (window.innerWidth < 768) return 'mobile'
  if (typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) {
    return 'mobile'
  }
  return 'desktop'
}

const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')

function normalizeAppPath(rawPath) {
  let clean = String(rawPath || '/').split('?')[0].split('#')[0]
  if (BASE_PATH && BASE_PATH !== '/' && (clean === BASE_PATH || clean.startsWith(`${BASE_PATH}/`))) {
    clean = clean.slice(BASE_PATH.length) || '/'
  }
  if (!clean.startsWith('/')) {
    clean = `/${clean}`
  }
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1)
  }
  return clean
}

function resolveMenuMeta(pathname) {
  const normalized = normalizeAppPath(pathname)
  return ROUTE_MENU_META[normalized] ?? { menuId: 'menu-beranda', menuLabel: 'Beranda' }
}

const DEFAULT_HERO = {
  announcementEnabled: false,
  announcementText:
    'Harga buyback emas diperbarui harian pukul 09.00 WIB · Uji kadar XRF gratis di 4 cabang Emaspedia',
  headline: 'Kemilau yang abadi, nilai yang bertumbuh.',
  subheadline:
    'Buyback emas & logam mulia, jual emas terpercaya. Sejak 2020, Emaspedia melayani Seturan, Godean, Magelang, dan Klaten dengan uji kadar XRF, harga transparan, dan menerima jual emas tanpa surat emas.',
  primaryCtaLabel: 'Lihat Harga Emas',
  secondaryCtaLabel: 'Hitung Emas',
  showLivePriceStrip: true,
}

const DEFAULT_NAV_LINKS = defaultNavLinks.map((link) => {
  const idMap = {
    '/': 'menu-beranda',
    '/harga-emas': 'menu-harga',
    '/kalkulator': 'menu-kalkulator',
    '/testimoni': 'menu-testimoni',
    '/lokasi-cabang': 'menu-cabang',
    '/tentang': 'menu-tentang',
    '/kontak': 'menu-kontak',
  }
  return {
    id: idMap[link.to] ?? `menu-${link.to}`,
    label: link.label,
    to: link.to,
  }
})

const GOLD_PRICE_LABEL_OVERRIDES = {
  'lm-antam-2026': { karat: 'Antam 2026 - 2027' },
  'lm-antam-retro': {
    karat: 'Antam Retro/Non-RM',
    purityLabel: 'Kemasan tahun 2020 kebawah',
  },
  'lm-antam-old': { purityLabel: 'Berbagai kemasan tahun 2025 kebawah' },
  'lm-brand-lain': { purityLabel: 'Emas batangan berbagai merk kadar 99,99%' },
}

const EXTRA_GOLD_PRICES = [
  {
    id: 'lm-galeri24',
    karat: 'Galeri24',
    purityLabel: 'Segala jenis merk Galeri24 Pegadaian',
    purityRatio: 0.999,
    category: 'Logam Mulia',
    sellPrice: 1448000,
    buybackPrice: 1338000,
    previousSellPrice: 1436000,
    updatedAt: '16 Des 2026, 09.15',
    beforeId: 'lm-brand-lain',
  },
  {
    id: 'lm-perak',
    karat: 'Perak',
    purityLabel: 'Menerima Perak 99,99% dan Berbagai Kadar lainnya',
    purityRatio: 0.9999,
    category: 'Logam Mulia',
    sellPrice: 32000,
    buybackPrice: 27000,
    previousSellPrice: 31500,
    updatedAt: '16 Des 2026, 09.15',
    afterId: 'lm-brand-lain',
  },
]

const DEFAULT_GOLD_PRICES = [
  { id: 'lm-antam-2026', karat: 'Antam 2026 - 2027', purityLabel: 'Certicard baru', purityRatio: 0.9999, category: 'Logam Mulia', sellPrice: 1485000, buybackPrice: 1372000, previousSellPrice: 1472500, updatedAt: '16 Des 2026, 09.15' },
  { id: 'lm-antam-retro', karat: 'Antam Retro/Non-RM', purityLabel: 'Kemasan tahun 2020 kebawah', purityRatio: 0.9999, category: 'Logam Mulia', sellPrice: 1463000, buybackPrice: 1351000, previousSellPrice: 1451000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'lm-antam-old', karat: 'Antam Old', purityLabel: 'Berbagai kemasan tahun 2025 kebawah', purityRatio: 0.9999, category: 'Logam Mulia', sellPrice: 1440000, buybackPrice: 1331000, previousSellPrice: 1428000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'lm-harta-ubs', karat: 'Harta / UBS', purityLabel: 'Galeri24 & ritel', purityRatio: 0.999, category: 'Logam Mulia', sellPrice: 1455000, buybackPrice: 1345000, previousSellPrice: 1443000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'lm-brand-lain', karat: 'Brand lain', purityLabel: 'Emas batangan berbagai merk kadar 99,99%', purityRatio: 0.999, category: 'Logam Mulia', sellPrice: 1418000, buybackPrice: 1310000, previousSellPrice: 1406000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k24', karat: '24K', purityLabel: '', purityRatio: 0.999, category: 'Perhiasan', sellPrice: 1365000, buybackPrice: 1262000, previousSellPrice: 1354000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k23', karat: '23K', purityLabel: '', purityRatio: 0.958, category: 'Perhiasan', sellPrice: 1308000, buybackPrice: 1209000, previousSellPrice: 1297000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k22', karat: '22K', purityLabel: '', purityRatio: 0.916, category: 'Perhiasan', sellPrice: 1251000, buybackPrice: 1157000, previousSellPrice: 1241000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k21', karat: '21K', purityLabel: '', purityRatio: 0.875, category: 'Perhiasan', sellPrice: 1194000, buybackPrice: 1104000, previousSellPrice: 1184000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k20', karat: '20K', purityLabel: '', purityRatio: 0.833, category: 'Perhiasan', sellPrice: 1137000, buybackPrice: 1052000, previousSellPrice: 1128000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k18', karat: '18K', purityLabel: '', purityRatio: 0.75, category: 'Perhiasan', sellPrice: 1024000, buybackPrice: 947000, previousSellPrice: 1015000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k17', karat: '17K', purityLabel: '', purityRatio: 0.708, category: 'Perhiasan', sellPrice: 967000, buybackPrice: 894000, previousSellPrice: 959000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k16', karat: '16K', purityLabel: '', purityRatio: 0.667, category: 'Perhiasan', sellPrice: 910000, buybackPrice: 841000, previousSellPrice: 902000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k14', karat: '14K', purityLabel: '', purityRatio: 0.585, category: 'Perhiasan', sellPrice: 796000, buybackPrice: 736000, previousSellPrice: 789000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k12', karat: '12K', purityLabel: '', purityRatio: 0.5, category: 'Perhiasan', sellPrice: 683000, buybackPrice: 631000, previousSellPrice: 677000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k10', karat: '10K', purityLabel: '', purityRatio: 0.417, category: 'Perhiasan', sellPrice: 569000, buybackPrice: 526000, previousSellPrice: 564000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k8', karat: '8K', purityLabel: '', purityRatio: 0.333, category: 'Perhiasan', sellPrice: 455000, buybackPrice: 421000, previousSellPrice: 451000, updatedAt: '16 Des 2026, 09.15' },
]

const roundTo = (value, step = 500) => Math.round(value / step) * step

function buildGoldModel(goldPrices) {
  if (!Array.isArray(goldPrices) || goldPrices.length === 0) {
    return {
      gold: defaultGold,
      weightPrices: defaultWeightPrices,
      goldSeries: defaultGoldSeries,
      marketStats: defaultMarketStats,
      priceForWeight: defaultPriceForWeight,
      buybackForWeight: defaultBuybackForWeight,
    }
  }

  const primary =
    goldPrices.find((p) => p.id === 'lm-antam-2026') ??
    goldPrices.find((p) => p.category === 'Logam Mulia') ??
    goldPrices[0]

  const sellPerGram = Number(primary.sellPrice) || defaultGold.sellPerGram
  const buybackPerGram = Number(primary.buybackPrice) || defaultGold.buybackPerGram
  const prevSell = Number(primary.previousSellPrice) || sellPerGram - defaultGold.dayChange
  const dayChange = sellPerGram - prevSell
  const openPrice = prevSell > 0 ? prevSell : sellPerGram - defaultGold.dayChange
  const dayChangePct = openPrice > 0 ? (dayChange / openPrice) * 100 : 0

  const priceForWeight = (weight) => roundTo(sellPerGram * weight, 500)
  const buybackForWeight = (weight) => roundTo(buybackPerGram * weight, 500)

  const variations = [0.72, 0.85, 0.88, 0.94, 1.02, 1.08, 1.12, 1.16, 1.2, 1.24]
  const weightPrices = weightOptions.map((weight, index) => {
    const sell = priceForWeight(weight)
    const buy = buybackForWeight(weight)
    const pct = variations[index] ?? 0.85
    return {
      weight,
      sell,
      buy,
      changePct: pct,
      change: roundTo(sell * pct * 0.01, 500),
    }
  })

  const baseDefaultSell = defaultGold.sellPerGram || 1_485_000
  const goldSeries = defaultGoldSeries.map((series) => {
    const data = series.data.map((point, idx) => {
      if (idx === series.data.length - 1) {
        return { label: point.label, harga: sellPerGram }
      }
      const ratio = point.harga / baseDefaultSell
      return {
        label: point.label,
        harga: Math.max(500_000, Math.round((sellPerGram * ratio) / 1000) * 1000),
      }
    })
    const values = data.map((d) => d.harga)
    const first = values[0]
    const last = values[values.length - 1]
    return {
      ...series,
      data,
      high: Math.max(...values),
      low: Math.min(...values),
      change: last - first,
      changePct: first > 0 ? ((last - first) / first) * 100 : 0,
      startValue: first,
      endValue: last,
    }
  })

  const updatedAt = primary.updatedAt ? `${primary.updatedAt} WIB` : defaultGold.updatedAt
  const updatedTimeMatch = String(primary.updatedAt ?? '').match(/(\d{2}\.\d{2})/)
  const updatedTime = updatedTimeMatch ? `${updatedTimeMatch[1]} WIB` : defaultGold.updatedTime

  return {
    gold: {
      ...defaultGold,
      label: `Emas Batangan 24K · ${primary.karat}`,
      updatedAt,
      updatedTime,
      sellPerGram,
      buybackPerGram,
      dayChange,
      dayChangePct,
      openPrice,
    },
    weightPrices,
    goldSeries,
    marketStats: {
      ...defaultMarketStats,
      high: sellPerGram + 9_000,
      low: sellPerGram - 11_500,
      open: openPrice,
      close: sellPerGram,
    },
    priceForWeight,
    buybackForWeight,
  }
}

function buildMetalsModel(goldPrices) {
  if (!Array.isArray(goldPrices) || goldPrices.length === 0) {
    return {
      bullionBars: defaultBullionBars,
      jewelryKarats: defaultJewelryKarats,
    }
  }

  const bullionRows = goldPrices.filter((p) => p.category === 'Logam Mulia')
  const jewelryRows = goldPrices.filter((p) => p.category === 'Perhiasan')

  const bullionBars =
    bullionRows.length > 0
      ? bullionRows.map((p) => ({
          id: p.id,
          label: p.karat,
          detail: p.purityLabel,
          purity: p.purityRatio,
          pricePerGram: p.buybackPrice,
          sellPrice: p.sellPrice,
        }))
      : defaultBullionBars

  const jewelryKarats =
    jewelryRows.length > 0
      ? jewelryRows.map((p) => {
          const numMatch = String(p.karat).match(/\d+/)
          const karat = numMatch ? Number(numMatch[0]) : Math.round(p.purityRatio * 24)
          return {
            id: p.id,
            karat,
            label: p.karat,
            detail: stripPurityPercent(p.purityLabel),
            purity: p.purityRatio,
            pricePerGram: p.buybackPrice,
            sellPrice: p.sellPrice,
          }
        })
      : defaultJewelryKarats

  return { bullionBars, jewelryKarats }
}

function isPlainObject(value) {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value))
}

function getAllowedPreviewOrigins() {
  const origins = new Set()
  if (typeof window !== 'undefined' && window.location?.origin) {
    origins.add(window.location.origin)
  }
  const configured = String(import.meta.env.VITE_DASHBOARD_ORIGIN ?? '')
  for (const raw of configured.split(',')) {
    const trimmed = raw.trim()
    if (!trimmed) continue
    try {
      origins.add(new URL(trimmed).origin)
    } catch {
      // Ignore malformed origin entries
    }
  }
  const isLocalHost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  if (import.meta.env.DEV || isLocalHost) {
    origins.add('http://localhost:3000')
    origins.add('http://127.0.0.1:3000')
  }
  return origins
}

const SiteDataContext = createContext(null)

export function SiteDataProvider({ children }) {
  const themeCtx = useContext(ThemeContext)
  const [liveData, setLiveData] = useState(null)
  const [previewDraft, setPreviewDraft] = useState(null)
  const [isLiveSynced, setIsLiveSynced] = useState(false)
  const lastFetchedAtRef = useRef(0)

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    const allowedOrigins = getAllowedPreviewOrigins()
    const isInIframe = typeof window !== 'undefined' && window.parent && window.parent !== window

    const loadSiteData = async (signal) => {
      try {
        const res = await fetch(`${API_BASE}/api/v1/public/site-data`, {
          signal,
          headers: { Accept: 'application/json' },
        })
        if (!res.ok || !active) return
        const json = await res.json()
        if (!active) return
        setLiveData(json)
        setIsLiveSynced(true)
        lastFetchedAtRef.current = Date.now()
      } catch {
        // Keep bundled static defaults when backend is offline
      }
    }

    void loadSiteData(controller.signal)

    if (isInIframe) {
      let targetOrigin = '*'
      let shouldNotify = true
      if (document.referrer) {
        try {
          const refOrigin = new URL(document.referrer).origin
          if (allowedOrigins.has(refOrigin)) {
            targetOrigin = refOrigin
          } else {
            shouldNotify = false
          }
        } catch {
          // Keep '*' fallback when referrer cannot be parsed
        }
      }
      if (shouldNotify) {
        try {
          window.parent.postMessage({ type: 'emaspedia:preview-ready' }, targetOrigin)
        } catch {
          // Ignore postMessage failures
        }
      }
    }

    const onFocus = () => {
      if (Date.now() - lastFetchedAtRef.current > 15_000) {
        void loadSiteData()
      }
    }
    const onMessage = (event) => {
      const data = event?.data
      if (!data || typeof data !== 'object') return

      if (data.type === 'emaspedia:refresh') {
        void loadSiteData()
        return
      }

      if (data.type === 'emaspedia:preview-draft') {
        if (!isInIframe || event.source !== window.parent || !allowedOrigins.has(event.origin)) {
          return
        }
        const payload = data.payload
        if (payload === null) {
          setPreviewDraft(null)
        } else if (isPlainObject(payload)) {
          setPreviewDraft(payload)
        }
      }
    }
    window.addEventListener('focus', onFocus)
    window.addEventListener('message', onMessage)
    return () => {
      active = false
      controller.abort()
      window.removeEventListener('focus', onFocus)
      window.removeEventListener('message', onMessage)
    }
  }, [])

  const trackEvent = useCallback(({ eventType, path, menuId, menuLabel, durationSec = 0 }) => {
    if (!eventType) return
    const targetPath = normalizeAppPath(path || (typeof window !== 'undefined' ? window.location.pathname : '/'))
    const meta = resolveMenuMeta(targetPath)
    const shouldKeepAlive = eventType === 'page_duration' || eventType === 'whatsapp_click'
    try {
      void fetch(`${API_BASE}/api/v1/public/events/track`, {
        method: 'POST',
        keepalive: shouldKeepAlive,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          visitorId: getVisitorId(),
          sessionId: getSessionId(),
          path: targetPath,
          menuId: menuId || meta.menuId,
          menuLabel: menuLabel || meta.menuLabel,
          channel: detectChannel(),
          deviceType: detectDeviceType(),
          durationSec: Math.max(0, Math.round(durationSec)),
        }),
      })
    } catch {
      // Non-blocking analytics
    }
  }, [])

  const trackMenuClick = useCallback(
    (menuId, menuLabel, targetPath) => {
      if (!menuId || !menuLabel) return
      trackEvent({
        eventType: 'menu_click',
        path: targetPath ? normalizeAppPath(targetPath) : undefined,
        menuId,
        menuLabel,
      })
    },
    [trackEvent],
  )

  const trackPageView = useCallback(
    (pathname) => {
      const meta = resolveMenuMeta(pathname)
      trackEvent({
        eventType: 'page_view',
        path: pathname,
        menuId: meta.menuId,
        menuLabel: meta.menuLabel,
      })
    },
    [trackEvent],
  )

  const trackPriceCheck = useCallback(
    (pathname, label = 'Cek Harga Emas') => {
      const meta = resolveMenuMeta(pathname)
      trackEvent({
        eventType: 'price_check',
        path: pathname,
        menuId: meta.menuId,
        menuLabel: label,
      })
    },
    [trackEvent],
  )

  const trackWhatsappClick = useCallback(
    (pathname, label = 'Klik Konsultasi WhatsApp') => {
      const meta = resolveMenuMeta(pathname)
      trackEvent({
        eventType: 'whatsapp_click',
        path: pathname,
        menuId: meta.menuId,
        menuLabel: label,
      })
    },
    [trackEvent],
  )

  const trackPageDuration = useCallback(
    (pathname, durationSec) => {
      if (!durationSec || durationSec < 2) return
      const meta = resolveMenuMeta(pathname)
      trackEvent({
        eventType: 'page_duration',
        path: pathname,
        menuId: meta.menuId,
        menuLabel: meta.menuLabel,
        durationSec,
      })
    },
    [trackEvent],
  )

  const submitContact = useCallback(async ({ nama, whatsapp, subjek, pesan }) => {
    const res = await fetch(`${API_BASE}/api/v1/public/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: nama,
        whatsapp,
        subject: subjek,
        message: pesan,
      }),
    })
    if (!res.ok) {
      let message = 'Gagal mengirim pesan. Silakan coba lagi atau hubungi kami via WhatsApp.'
      try {
        const body = await res.json()
        if (body?.error) message = body.error
      } catch {
        // ignore JSON parse failure
      }
      throw new Error(message)
    }
    return res.json()
  }, [])

  const value = useMemo(() => {
    const navLinks =
      liveData?.menus && liveData.menus.length > 0
        ? liveData.menus.map((m) => ({
            id: m.id,
            label: m.label,
            to: m.path,
          }))
        : DEFAULT_NAV_LINKS

    const previewHero = isPlainObject(previewDraft?.hero) ? previewDraft.hero : null
    const hero =
      liveData?.hero || previewHero
        ? { ...DEFAULT_HERO, ...(liveData?.hero ?? {}), ...(previewHero ?? {}) }
        : DEFAULT_HERO

    const previewSite =
      isPlainObject(previewDraft?.site) && Object.keys(previewDraft.site).length > 0
        ? previewDraft.site
        : null
    const site =
      liveData?.site || previewSite
        ? { ...(liveData?.site ?? {}), ...(previewSite ?? {}) }
        : null

    const rawCustomization =
      previewDraft &&
      Object.prototype.hasOwnProperty.call(previewDraft, 'customization') &&
      previewDraft.customization !== undefined
        ? previewDraft.customization
        : liveData?.customization
    const customization = mergeSiteCustomization(rawCustomization)

    const brand = site
      ? {
          name: site.brandName || defaultBrand.name,
          tagline: site.tagline || defaultBrand.tagline,
          established: site.established || defaultBrand.established,
          description: site.description || defaultBrand.description,
        }
      : defaultBrand

    const liveBranches =
      Array.isArray(liveData?.branches) && liveData.branches.length > 0
        ? liveData.branches
        : defaultBranches
    const seturanBranch =
      liveBranches.find((branch) => branch.isFlagship) ??
      liveBranches.find((branch) => /seturan/i.test(`${branch.name ?? ''} ${branch.city ?? ''}`)) ??
      defaultBranches[0]
    const seturanWhatsappDisplay =
      seturanBranch?.whatsapp || seturanBranch?.whatsappDisplay || defaultContactInfo.whatsappDisplay
    const seturanWhatsappHref = String(
      seturanBranch?.whatsappHref || defaultContactInfo.whatsappHref,
    ).replace(/\D/g, '')

    const contactInfo = {
      address: (site && site.address) || defaultContactInfo.address,
      phoneDisplay: seturanWhatsappDisplay,
      phoneHref: `+${seturanWhatsappHref}`,
      whatsappDisplay: seturanWhatsappDisplay,
      whatsappHref: seturanWhatsappHref,
      email: 'emaspedia38@gmail.com',
      operationalHours: (site && site.operationalHours) || defaultContactInfo.operationalHours,
      showroomHours: (site && site.showroomHours) || defaultContactInfo.showroomHours,
      mapsUrl: (site && site.mapsUrl) || defaultContactInfo.mapsUrl,
    }

    const hasSocialFields =
      site &&
      (site.instagramUrl !== undefined || site.tiktokUrl !== undefined || site.facebookUrl !== undefined)
    const whatsappSocial = {
      name: 'WhatsApp',
      icon: 'whatsapp',
      href: `https://wa.me/${contactInfo.whatsappHref}`,
    }
    const socials = hasSocialFields
      ? [
          site.instagramUrl ? { name: 'Instagram', icon: 'instagram', href: site.instagramUrl } : null,
          site.tiktokUrl ? { name: 'TikTok', icon: 'tiktok', href: site.tiktokUrl } : null,
          site.facebookUrl ? { name: 'Facebook', icon: 'facebook', href: site.facebookUrl } : null,
          whatsappSocial,
        ].filter(Boolean)
      : defaultSocials

    const rawGoldPrices =
      Array.isArray(liveData?.goldPrices) && liveData.goldPrices.length > 0
        ? liveData.goldPrices
        : DEFAULT_GOLD_PRICES

    const mappedGoldPrices = rawGoldPrices.map((p) => {
      const override = GOLD_PRICE_LABEL_OVERRIDES[p.id]
      return {
        ...p,
        karat: override?.karat ?? p.karat,
        purityLabel: override?.purityLabel ?? stripPurityPercent(p.purityLabel),
      }
    })
    for (const extra of EXTRA_GOLD_PRICES) {
      if (mappedGoldPrices.some((p) => p.id === extra.id)) continue
      const { beforeId, afterId, ...row } = extra
      const targetIndex = beforeId ? mappedGoldPrices.findIndex((p) => p.id === beforeId) : -1
      const afterIndex = afterId ? mappedGoldPrices.findIndex((p) => p.id === afterId) : -1
      if (targetIndex >= 0) mappedGoldPrices.splice(targetIndex, 0, row)
      else if (afterIndex >= 0) mappedGoldPrices.splice(afterIndex + 1, 0, row)
      else mappedGoldPrices.push(row)
    }
    const goldPrices = mappedGoldPrices

    const goldModel = buildGoldModel(goldPrices)
    const metalsModel = buildMetalsModel(goldPrices)

    const variantsFor = (type) => (type === 'jewelry' ? metalsModel.jewelryKarats : metalsModel.bullionBars)
    const findVariant = (type, id) => {
      const list = variantsFor(type)
      return list.find((item) => item.id === id) ?? list[0]
    }

    const branches = liveBranches

    const branchRegions =
      branches.length > 0
        ? ['Semua', ...Array.from(new Set(branches.map((b) => b.region).filter(Boolean)))]
        : defaultBranchRegions

    const testimonials =
      Array.isArray(liveData?.testimonials) && liveData.testimonials.length > 0
        ? liveData.testimonials
        : defaultTestimonials

    const testimonialSummary = liveData?.testimonialSummary ?? defaultTestimonialSummary

    const branchNames =
      branches
        .map((b) => b.shortName || b.city)
        .filter(Boolean)
        .join(', ') || 'Seturan, Godean, Magelang, dan Klaten'

    const tokenVars = {
      year: CURRENT_YEAR,
      brandName: brand.name,
      branchCount: String(branches.length),
      branchNames,
      phone: contactInfo.phoneDisplay,
      whatsapp: contactInfo.whatsappDisplay,
      buybackPrice: rupiah(goldModel.gold.buybackPerGram),
      updatedAt: goldModel.gold.updatedAt,
      reviewCount: Number(testimonialSummary?.total ?? 0).toLocaleString('id-ID'),
      averageRating: Number(testimonialSummary?.average ?? 0).toFixed(1).replace('.', ','),
    }

    const fillTokens = (str, extraVars) =>
      fillTemplate(str, extraVars ? { ...tokenVars, ...extraVars } : tokenVars)

    return {
      isLiveSynced,
      isPreviewMode: Boolean(previewDraft),
      customization,
      fillTokens,
      navLinks,
      hero,
      brand,
      contactInfo,
      socials,
      ...goldModel,
      ...metalsModel,
      goldPrices,
      variantsFor,
      findVariant,
      branches,
      branchRegions,
      testimonials,
      testimonialSummary,
      trackMenuClick,
      trackPageView,
      trackPriceCheck,
      trackWhatsappClick,
      trackPageDuration,
      submitContact,
    }
  }, [
    liveData,
    previewDraft,
    isLiveSynced,
    trackMenuClick,
    trackPageView,
    trackPriceCheck,
    trackWhatsappClick,
    trackPageDuration,
    submitContact,
  ])

  const syncAdminThemePolicy = themeCtx?.syncAdminThemePolicy
  const isPreviewMode = value.isPreviewMode
  const adminDefaultTheme = value.customization.appearance.defaultTheme
  const allowVisitorThemeSwitch = value.customization.appearance.allowVisitorThemeSwitch

  useEffect(() => {
    if (!syncAdminThemePolicy) return
    if (!isLiveSynced && !isPreviewMode) return
    syncAdminThemePolicy({
      defaultTheme: adminDefaultTheme,
      allowVisitorThemeSwitch,
      isPreview: isPreviewMode,
    })
  }, [
    syncAdminThemePolicy,
    isLiveSynced,
    isPreviewMode,
    adminDefaultTheme,
    allowVisitorThemeSwitch,
  ])

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useSiteData() {
  const ctx = useContext(SiteDataContext)
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider')
  }
  return ctx
}
