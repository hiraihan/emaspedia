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
  purityLabel,
} from '../data/metals'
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

const DEFAULT_GOLD_PRICES = [
  { id: 'lm-antam-2026', karat: 'Antam 2026', purityLabel: '99,99% · Certicard baru', purityRatio: 0.9999, category: 'Logam Mulia', sellPrice: 1485000, buybackPrice: 1372000, previousSellPrice: 1472500, updatedAt: '16 Des 2026, 09.15' },
  { id: 'lm-antam-retro', karat: 'Antam Retro', purityLabel: '99,99% · Non-RM', purityRatio: 0.9999, category: 'Logam Mulia', sellPrice: 1463000, buybackPrice: 1351000, previousSellPrice: 1451000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'lm-antam-old', karat: 'Antam Old', purityLabel: '99,99% · Seri lama', purityRatio: 0.9999, category: 'Logam Mulia', sellPrice: 1440000, buybackPrice: 1331000, previousSellPrice: 1428000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'lm-harta-ubs', karat: 'Harta / UBS', purityLabel: '99,9% · Galeri24 & ritel', purityRatio: 0.999, category: 'Logam Mulia', sellPrice: 1455000, buybackPrice: 1345000, previousSellPrice: 1443000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'lm-brand-lain', karat: 'Brand lain', purityLabel: '99,9% · Tanpa sertifikat', purityRatio: 0.999, category: 'Logam Mulia', sellPrice: 1418000, buybackPrice: 1310000, previousSellPrice: 1406000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k24', karat: '24K', purityLabel: 'Kadar 99,9%', purityRatio: 0.999, category: 'Perhiasan', sellPrice: 1365000, buybackPrice: 1262000, previousSellPrice: 1354000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k23', karat: '23K', purityLabel: 'Kadar 95,8%', purityRatio: 0.958, category: 'Perhiasan', sellPrice: 1308000, buybackPrice: 1209000, previousSellPrice: 1297000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k22', karat: '22K', purityLabel: 'Kadar 91,6%', purityRatio: 0.916, category: 'Perhiasan', sellPrice: 1251000, buybackPrice: 1157000, previousSellPrice: 1241000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k21', karat: '21K', purityLabel: 'Kadar 87,5%', purityRatio: 0.875, category: 'Perhiasan', sellPrice: 1194000, buybackPrice: 1104000, previousSellPrice: 1184000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k20', karat: '20K', purityLabel: 'Kadar 83,3%', purityRatio: 0.833, category: 'Perhiasan', sellPrice: 1137000, buybackPrice: 1052000, previousSellPrice: 1128000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k18', karat: '18K', purityLabel: 'Kadar 75,0%', purityRatio: 0.75, category: 'Perhiasan', sellPrice: 1024000, buybackPrice: 947000, previousSellPrice: 1015000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k17', karat: '17K', purityLabel: 'Kadar 70,8%', purityRatio: 0.708, category: 'Perhiasan', sellPrice: 967000, buybackPrice: 894000, previousSellPrice: 959000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k16', karat: '16K', purityLabel: 'Kadar 66,7%', purityRatio: 0.667, category: 'Perhiasan', sellPrice: 910000, buybackPrice: 841000, previousSellPrice: 902000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k14', karat: '14K', purityLabel: 'Kadar 58,5%', purityRatio: 0.585, category: 'Perhiasan', sellPrice: 796000, buybackPrice: 736000, previousSellPrice: 789000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k12', karat: '12K', purityLabel: 'Kadar 50,0%', purityRatio: 0.5, category: 'Perhiasan', sellPrice: 683000, buybackPrice: 631000, previousSellPrice: 677000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k10', karat: '10K', purityLabel: 'Kadar 41,7%', purityRatio: 0.417, category: 'Perhiasan', sellPrice: 569000, buybackPrice: 526000, previousSellPrice: 564000, updatedAt: '16 Des 2026, 09.15' },
  { id: 'k8', karat: '8K', purityLabel: 'Kadar 33,3%', purityRatio: 0.333, category: 'Perhiasan', sellPrice: 455000, buybackPrice: 421000, previousSellPrice: 451000, updatedAt: '16 Des 2026, 09.15' },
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
      ? bullionRows.map((p) => {
          const detailParts = String(p.purityLabel || '').split('·')
          const detail = detailParts.length > 1 ? detailParts.slice(1).join('·').trim() : p.purityLabel
          return {
            id: p.id,
            label: p.karat,
            detail: detail || `${purityLabel(p.purityRatio)}`,
            purity: p.purityRatio,
            pricePerGram: p.buybackPrice,
            sellPrice: p.sellPrice,
          }
        })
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
            detail: p.purityLabel || `Kadar ${purityLabel(p.purityRatio)}`,
            purity: p.purityRatio,
            pricePerGram: p.buybackPrice,
            sellPrice: p.sellPrice,
          }
        })
      : defaultJewelryKarats

  return { bullionBars, jewelryKarats }
}

const SiteDataContext = createContext(null)

export function SiteDataProvider({ children }) {
  const [liveData, setLiveData] = useState(null)
  const [isLiveSynced, setIsLiveSynced] = useState(false)
  const lastFetchedAtRef = useRef(0)

  useEffect(() => {
    const controller = new AbortController()
    let active = true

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

    const onFocus = () => {
      if (Date.now() - lastFetchedAtRef.current > 15_000) {
        void loadSiteData()
      }
    }
    const onMessage = (event) => {
      if (event?.data?.type === 'emaspedia:refresh') {
        void loadSiteData()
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

    const hero = liveData?.hero ? { ...DEFAULT_HERO, ...liveData.hero } : DEFAULT_HERO

    const site = liveData?.site
    const brand = site
      ? {
          name: site.brandName || defaultBrand.name,
          tagline: site.tagline || defaultBrand.tagline,
          established: site.established || defaultBrand.established,
          description: site.description || defaultBrand.description,
        }
      : defaultBrand

    const contactInfo = site
      ? {
          address: site.address || defaultContactInfo.address,
          phoneDisplay: site.phoneDisplay || defaultContactInfo.phoneDisplay,
          phoneHref: site.phoneHref || defaultContactInfo.phoneHref,
          whatsappDisplay: site.whatsappDisplay || defaultContactInfo.whatsappDisplay,
          whatsappHref: site.whatsappHref || defaultContactInfo.whatsappHref,
          email: site.email || defaultContactInfo.email,
          operationalHours: site.operationalHours || defaultContactInfo.operationalHours,
          showroomHours: site.showroomHours || defaultContactInfo.showroomHours,
          mapsUrl: site.mapsUrl || defaultContactInfo.mapsUrl,
        }
      : defaultContactInfo

    const socials = site
      ? [
          site.instagramUrl ? { name: 'Instagram', icon: 'instagram', href: site.instagramUrl } : null,
          site.tiktokUrl ? { name: 'TikTok', icon: 'tiktok', href: site.tiktokUrl } : null,
          site.facebookUrl ? { name: 'Facebook', icon: 'facebook', href: site.facebookUrl } : null,
        ].filter(Boolean)
      : defaultSocials

    const goldPrices =
      Array.isArray(liveData?.goldPrices) && liveData.goldPrices.length > 0
        ? liveData.goldPrices
        : DEFAULT_GOLD_PRICES

    const goldModel = buildGoldModel(goldPrices)
    const metalsModel = buildMetalsModel(goldPrices)

    const variantsFor = (type) => (type === 'jewelry' ? metalsModel.jewelryKarats : metalsModel.bullionBars)
    const findVariant = (type, id) => {
      const list = variantsFor(type)
      return list.find((item) => item.id === id) ?? list[0]
    }

    const branches =
      Array.isArray(liveData?.branches) && liveData.branches.length > 0
        ? liveData.branches
        : defaultBranches

    const branchRegions =
      branches.length > 0
        ? ['Semua', ...Array.from(new Set(branches.map((b) => b.region).filter(Boolean)))]
        : defaultBranchRegions

    const testimonials =
      Array.isArray(liveData?.testimonials) && liveData.testimonials.length > 0
        ? liveData.testimonials
        : defaultTestimonials

    const testimonialSummary = liveData?.testimonialSummary ?? defaultTestimonialSummary

    return {
      isLiveSynced,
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
    isLiveSynced,
    trackMenuClick,
    trackPageView,
    trackPriceCheck,
    trackWhatsappClick,
    trackPageDuration,
    submitContact,
  ])

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext)
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider')
  }
  return ctx
}
