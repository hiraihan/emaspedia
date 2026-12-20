import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Moon, Palette, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

function parseHexRgb(hex) {
  const clean = String(hex || '').replace('#', '')
  if (clean.length !== 6) return null
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ]
}

function isLightHex(hex) {
  const rgb = parseHexRgb(hex)
  if (!rgb) return false
  return (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255 > 0.62
}

function relativeLuminance(hex) {
  const rgb = parseHexRgb(hex)
  if (!rgb) return 0
  const [r, g, b] = rgb.map((channel) => {
    const s = channel / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function hexContrast(hexA, hexB) {
  const lumA = relativeLuminance(hexA)
  const lumB = relativeLuminance(hexB)
  const lighter = Math.max(lumA, lumB)
  const darker = Math.min(lumA, lumB)
  return (lighter + 0.05) / (darker + 0.05)
}

function MiniThemeTile({ option }) {
  const [sidebar, canvas, accent, secondary] = option.swatches
  const sidebarIsLight = isLightHex(sidebar)
  const isDarkTheme = option.polarity === 'dark'
  const sidebarDotColor =
    hexContrast(accent, sidebar) >= 2.2 ? accent : sidebarIsLight ? '#18181B' : canvas

  return (
    <span
      aria-hidden="true"
      className="relative flex h-9 w-12 shrink-0 overflow-hidden rounded-md border shadow-2xs"
      style={{
        backgroundColor: canvas,
        borderColor: isDarkTheme ? 'rgba(255,255,255,0.20)' : 'rgba(24,24,27,0.16)',
      }}
    >
      {/* Contrasting sidebar strip */}
      <span
        className="flex h-full w-[13px] shrink-0 flex-col items-center gap-[2.5px] border-r py-1.5"
        style={{
          backgroundColor: sidebar,
          borderColor: sidebarIsLight ? 'rgba(24,24,27,0.16)' : 'rgba(255,255,255,0.14)',
        }}
      >
        <span
          className="block h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: sidebarDotColor }}
        />
        <span
          className="block h-[2px] w-2 rounded-full"
          style={{
            backgroundColor: sidebarIsLight ? 'rgba(24,24,27,0.48)' : 'rgba(255,255,255,0.52)',
          }}
        />
        <span
          className="block h-[2px] w-2 rounded-full"
          style={{
            backgroundColor: sidebarIsLight ? 'rgba(24,24,27,0.28)' : 'rgba(255,255,255,0.30)',
          }}
        />
      </span>

      {/* Tinted canvas + ribbon + elevated card preview */}
      <span className="flex flex-1 flex-col gap-[3px] p-[3px]">
        <span
          className="block h-[2px] w-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${accent} 0%, ${secondary} 100%)`,
          }}
        />
        <span
          className="flex flex-1 flex-col justify-between rounded-[3px] border p-[3px]"
          style={{
            backgroundColor: isDarkTheme ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.88)',
            borderColor: isDarkTheme ? 'rgba(255,255,255,0.12)' : 'rgba(24,24,27,0.09)',
          }}
        >
          <span
            className="block h-[3px] w-4 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span className="flex items-center gap-[2.5px]">
            <span
              className="block h-[2.5px] flex-1 rounded-full opacity-75"
              style={{ backgroundColor: accent }}
            />
            <span
              className="block h-[2.5px] w-2.5 rounded-full"
              style={{ backgroundColor: secondary }}
            />
          </span>
        </span>
      </span>
    </span>
  )
}

function PolarityTabs({ filter, onChange, totalCount, lightCount, darkCount }) {
  const filterTabs = [
    { id: 'all', label: 'Semua', count: totalCount },
    { id: 'light', label: 'Terang', count: lightCount },
    { id: 'dark', label: 'Gelap', count: darkCount },
  ]

  return (
    <div
      role="tablist"
      aria-label="Filter tema berdasarkan mode"
      className="grid grid-cols-3 gap-1 rounded-lg border border-edge-subtle bg-surface-inset p-0.5"
    >
      {filterTabs.map((tab) => {
        const isSelected = filter === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            data-polarity-filter={tab.id}
            onClick={() => onChange(tab.id)}
            className={`inline-flex h-7 items-center justify-center gap-1.5 rounded-md px-2 text-[11px] font-medium whitespace-nowrap transition-colors ${
              isSelected
                ? 'bg-accent-solid text-accent-solid-fg shadow-xs'
                : 'text-fg-muted hover:bg-surface-hover hover:text-fg'
            }`}
          >
            {tab.id === 'light' ? <Sun className="h-3 w-3 shrink-0" aria-hidden="true" /> : null}
            {tab.id === 'dark' ? <Moon className="h-3 w-3 shrink-0" aria-hidden="true" /> : null}
            <span>{tab.label}</span>
            <span
              className={`inline-flex h-4 min-w-[18px] items-center justify-center rounded-full px-1 font-mono text-[10px] ${
                isSelected
                  ? 'bg-black/15 text-accent-solid-fg'
                  : 'border border-edge-subtle bg-surface text-fg-faint'
              }`}
            >
              {tab.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function ThemeOptionGrid({ title, items, activeTheme, onSelect }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between px-1">
        <p className="text-[10px] font-semibold tracking-[0.14em] text-fg-faint uppercase">
          {title}
        </p>
        <span className="font-mono text-[10px] text-fg-faint">{items.length}</span>
      </div>
      <div
        role="radiogroup"
        aria-label={title}
        className="grid grid-cols-1 gap-1.5 sm:grid-cols-2"
      >
        {items.map((option) => {
          const isActive = option.id === activeTheme
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              data-theme-option={option.id}
              onClick={() => onSelect(option.id)}
              className={`group flex w-full items-start gap-2.5 rounded-xl border p-2 text-left transition-all focus:ring-2 focus:ring-ring-accent/30 focus:outline-none ${
                isActive
                  ? 'border-accent-border bg-accent-soft text-accent-ink shadow-xs'
                  : 'border-edge-subtle bg-surface text-fg hover:border-edge-strong hover:bg-surface-hover'
              }`}
            >
              <MiniThemeTile option={option} />

              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-1.5">
                  <span
                    className={`truncate text-xs leading-tight font-semibold ${
                      isActive ? 'text-accent-ink' : 'text-fg'
                    }`}
                  >
                    {option.label}
                  </span>
                  {isActive ? (
                    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-solid text-accent-solid-fg">
                      <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                    </span>
                  ) : null}
                </span>

                <span
                  title={option.subtitle}
                  className={`mt-0.5 block truncate text-[10px] leading-snug ${
                    isActive ? 'text-accent-ink/80' : 'text-fg-muted'
                  }`}
                >
                  {option.subtitle}
                </span>

                <span className="mt-1.5 flex min-w-0 items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-2 w-12 shrink-0 overflow-hidden rounded-full ring-1 ring-black/15 dark:ring-white/20"
                  >
                    {option.swatches.map((swatch, idx) => (
                      <span
                        key={`${option.id}-strip-${idx}`}
                        className="h-full flex-1"
                        style={{ backgroundColor: swatch }}
                      />
                    ))}
                  </span>

                  {option.canvaSource ? (
                    <span
                      title={`Canva: ${option.canvaSource.name} (${option.canvaSource.hexes.join(', ')})`}
                      className={`inline-flex items-center truncate rounded border px-1.5 py-0.5 text-[9.5px] leading-none font-medium ${
                        isActive
                          ? 'border-accent-border bg-surface/80 text-accent-ink'
                          : 'border-edge-subtle bg-surface-inset text-fg-muted'
                      }`}
                    >
                      <span className="truncate">{option.canvaSource.name}</span>
                    </span>
                  ) : (
                    <span
                      className={`truncate text-[9.5px] leading-none font-medium ${
                        isActive ? 'text-accent-ink/75' : 'text-fg-faint'
                      }`}
                    >
                      {option.id === 'light' || option.id === 'dark' ? 'Klasik' : 'Emaspedia'}
                    </span>
                  )}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function ThemeToggle({ compact = false, align = 'right', inline = false }) {
  const { theme, setTheme, themeOption, options } = useTheme()
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const containerRef = useRef(null)
  const triggerRef = useRef(null)
  const popoverRef = useRef(null)
  const listRef = useRef(null)

  const lightThemes = options.filter((t) => t.polarity === 'light')
  const darkThemes = options.filter((t) => t.polarity === 'dark')

  useEffect(() => {
    if (inline || !open) return undefined

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('touchstart', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('touchstart', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [inline, open])

  useLayoutEffect(() => {
    if (inline || !open) return undefined

    const updateClamp = () => {
      const el = popoverRef.current
      if (!el) return
      el.style.transform = 'translateX(0px)'
      const rect = el.getBoundingClientRect()

      const gutter = 16
      let nextShift = 0
      if (rect.left < gutter) {
        nextShift = gutter - rect.left
      } else if (rect.right > window.innerWidth - gutter) {
        nextShift = window.innerWidth - gutter - rect.right
      }
      el.style.transform = nextShift !== 0 ? `translateX(${Math.round(nextShift)}px)` : ''
    }

    updateClamp()
    window.addEventListener('resize', updateClamp)
    return () => window.removeEventListener('resize', updateClamp)
  }, [inline, open, align])

  const handleToggleOpen = () => {
    setOpen((prev) => {
      if (!prev) {
        setFilter('all')
      }
      return !prev
    })
  }

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter)
    if (listRef.current) {
      listRef.current.scrollTop = 0
    }
  }

  const handleSelectPopover = (nextId) => {
    setTheme(nextId)
    setOpen(false)
    triggerRef.current?.focus()
  }

  if (inline) {
    return (
      <div className="overflow-hidden rounded-2xl border border-edge bg-surface/95">
        <button
          type="button"
          onClick={handleToggleOpen}
          aria-expanded={open}
          aria-label={`Tema Warna Website (aktif: ${themeOption.label})`}
          className="flex w-full items-center justify-between gap-2.5 px-3.5 py-3 text-left transition-colors hover:bg-surface-hover"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent">
              <Palette className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs leading-tight font-semibold text-fg">
                Tema Warna Website
              </span>
              <span className="mt-0.5 block truncate text-[11px] leading-tight text-fg-muted">
                Aktif: {themeOption.label}
              </span>
            </span>
          </span>

          <span className="flex shrink-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex h-3 w-9 overflow-hidden rounded-full ring-1 ring-black/15 dark:ring-white/25"
            >
              {themeOption.swatches.map((swatch, index) => (
                <span
                  key={`inline-${themeOption.id}-${index}`}
                  className="h-full flex-1"
                  style={{ backgroundColor: swatch }}
                />
              ))}
            </span>
            <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-ink">
              {options.length} tema
            </span>
            <ChevronDown
              className={`h-4 w-4 text-fg-faint transition-transform duration-150 ${
                open ? 'rotate-180 text-accent' : ''
              }`}
              aria-hidden="true"
            />
          </span>
        </button>

        {open ? (
          <div className="space-y-2.5 border-t border-edge-subtle bg-surface-elevated p-3">
            <PolarityTabs
              filter={filter}
              onChange={handleFilterChange}
              totalCount={options.length}
              lightCount={lightThemes.length}
              darkCount={darkThemes.length}
            />

            <div
              ref={listRef}
              className="max-h-[min(340px,48vh)] space-y-3 overflow-y-auto overscroll-contain pr-0.5"
            >
              {filter === 'all' || filter === 'light' ? (
                <ThemeOptionGrid
                  title="Tema Terang"
                  items={lightThemes}
                  activeTheme={theme}
                  onSelect={setTheme}
                />
              ) : null}
              {filter === 'all' ? <div className="border-t border-edge-subtle" /> : null}
              {filter === 'all' || filter === 'dark' ? (
                <ThemeOptionGrid
                  title="Tema Gelap"
                  items={darkThemes}
                  activeTheme={theme}
                  onSelect={setTheme}
                />
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative inline-flex shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggleOpen}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Pilih tema warna (aktif: ${themeOption.label})`}
        title={`Tema aktif: ${themeOption.label}`}
        className={`inline-flex h-9 shrink-0 items-center rounded-full border text-xs font-medium whitespace-nowrap transition-colors focus:border-ring-accent focus:ring-2 focus:ring-ring-accent/25 focus:outline-none ${
          compact ? 'gap-1 px-2' : 'gap-2 px-3'
        } ${
          open
            ? 'border-accent-border bg-accent-soft text-accent-ink'
            : 'border-edge bg-surface/90 text-fg-secondary hover:border-edge-strong hover:bg-surface-hover hover:text-fg'
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-flex h-3.5 shrink-0 overflow-hidden rounded-full ring-1 ring-black/15 dark:ring-white/25 ${
            compact ? 'w-7' : 'w-9'
          }`}
        >
          {themeOption.swatches.map((swatch, index) => (
            <span
              key={`${themeOption.id}-${swatch}-${index}`}
              className="h-full flex-1"
              style={{ backgroundColor: swatch }}
            />
          ))}
        </span>
        {!compact ? <span className="hidden sm:inline">{themeOption.label}</span> : null}
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-fg-faint transition-transform duration-150 ${
            open ? 'rotate-180 text-accent' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label="Pilihan tema warna website"
          className={`card-elevated absolute top-full z-50 mt-2 flex max-h-[calc(100vh-6.5rem)] w-[min(560px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-edge bg-surface-elevated shadow-2xl ${
            align === 'left' ? 'left-0' : 'right-0'
          }`}
        >
          {/* Sticky Header + Polarity Filter Tabs */}
          <div className="sticky top-0 z-10 shrink-0 space-y-2.5 border-b border-edge-subtle bg-surface-elevated px-3.5 pt-3 pb-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-accent-border bg-accent-soft text-accent">
                  <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs leading-tight font-semibold text-fg">
                    Tema Warna Website
                  </span>
                  <span className="block truncate text-[10px] leading-tight text-fg-faint">
                    Aktif: {themeOption.label}
                  </span>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center rounded-full border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-ink">
                {options.length} tema
              </span>
            </div>

            <PolarityTabs
              filter={filter}
              onChange={handleFilterChange}
              totalCount={options.length}
              lightCount={lightThemes.length}
              darkCount={darkThemes.length}
            />
          </div>

          {/* Scrollable 2-column theme grid */}
          <div
            ref={listRef}
            className="min-h-0 max-h-[min(540px,74vh)] flex-1 space-y-3 overflow-y-auto overscroll-contain p-2.5"
          >
            {filter === 'all' || filter === 'light' ? (
              <ThemeOptionGrid
                title="Tema Terang"
                items={lightThemes}
                activeTheme={theme}
                onSelect={handleSelectPopover}
              />
            ) : null}
            {filter === 'all' ? <div className="border-t border-edge-subtle" /> : null}
            {filter === 'all' || filter === 'dark' ? (
              <ThemeOptionGrid
                title="Tema Gelap"
                items={darkThemes}
                activeTheme={theme}
                onSelect={handleSelectPopover}
              />
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default ThemeToggle
