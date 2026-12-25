import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import {
  ChevronDown,
  Phone,
  Search,
  Menu,
  X,
  ExternalLink,
  Mail,
  MapPin,
  Clock,
  Home,
  GraduationCap,
  BookOpen,
  LayoutGrid,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react'
import { NAV_ITEMS, SCHOOL } from '../../data/schoolData'
import { cn } from '../../lib/utils'
import { CommandSearch } from './CommandSearch'
import { FloatingWhatsApp } from '../ui/FloatingWhatsApp'
import { Toaster } from 'sonner'

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('Our Strength')
  const [scrolled, setScrolled] = useState(false)

  const drawerRef = useRef<HTMLDialogElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)

  const { scrollYProgress } = useScroll()

  // Sticky elevation state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Global Ctrl+K / Cmd+K search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((s) => !s)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Close menus & scroll top on route change
  useEffect(() => {
    setOpenMenu(null)
    closeDrawer()
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  // Native scroll-snap swipeable drawer lifecycle (per modern-web-guidance)
  useEffect(() => {
    const dialog = drawerRef.current
    const scroller = scrollerRef.current
    const sheet = sheetRef.current
    if (!dialog || !scroller || !sheet) return

    const onScrollSync = () => {
      const w = sheet.offsetWidth || 1
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / w))
      dialog.style.setProperty('--drawer-backdrop', String(ratio))
    }
    scroller.addEventListener('scroll', onScrollSync, { passive: true })

    const visibleThreshold = 1 / Math.max(320, window.innerWidth)
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)
        if (!entry || !dialog.open) return
        if (entry.intersectionRatio < visibleThreshold) {
          dialog.close()
          setDrawerOpen(false)
        } else if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true)
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.99] }
    )
    io.observe(sheet)

    return () => {
      scroller.removeEventListener('scroll', onScrollSync)
      io.disconnect()
    }
  }, [])

  const openDrawer = async () => {
    const dialog = drawerRef.current
    const scroller = scrollerRef.current
    if (!dialog || !scroller) return
    if (!dialog.open) dialog.showModal()
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' as ScrollBehavior })
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    scroller.scrollTo({ left: 0, behavior: 'auto' })
    setDrawerOpen(true)
  }

  const closeDrawer = () => {
    const dialog = drawerRef.current
    const scroller = scrollerRef.current
    if (!dialog || !dialog.open || !scroller) return
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' })
  }

  const isActive = (to: string, children?: { to: string }[]) => {
    if (to === '/') return pathname === '/'
    if (pathname === to || pathname.startsWith(to + '/')) return true
    return !!children?.some((c) => pathname === c.to)
  }

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#FAF7F2] text-[#16211C]">
      {/* Skip to main content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#0F2E22] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#DFB95E] focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-[#C89B3C] via-[#DFB95E] to-[#6E2328] pointer-events-none"
      />

      {/* Top Desktop Heritage Utility Strip */}
      <div className="hidden lg:block bg-[#091C15] text-[#FAF7F2]/85 text-xs border-b border-[#C89B3C]/20">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-6 py-2">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] tracking-wide text-[#DFB95E]">
              <ShieldCheck className="h-3.5 w-3.5" />
              CBSE Aff. No. {SCHOOL.affiliationNo} · Code {SCHOOL.schoolCode}
            </span>
            <span className="text-[#FAF7F2]/40">|</span>
            <span className="text-[#FAF7F2]/80">Estd. {SCHOOL.established} · {SCHOOL.yearsOfExcellence} Years of Excellence</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${SCHOOL.phones[0].tel}`}
              className="inline-flex items-center gap-1.5 hover:text-[#DFB95E] transition font-medium"
            >
              <Phone className="h-3.5 w-3.5 text-[#DFB95E]" />
              {SCHOOL.primaryPhone}
            </a>
            <a
              href={`tel:${SCHOOL.phones[1].tel}`}
              className="hover:text-[#DFB95E] transition text-[#FAF7F2]/75"
            >
              0129-4136037
            </a>
            <a
              href={`mailto:${SCHOOL.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#DFB95E] transition"
            >
              <Mail className="h-3.5 w-3.5 text-[#DFB95E]" />
              {SCHOOL.email}
            </a>
            <Link
              to="/transfer-certificate"
              className="hover:text-[#DFB95E] transition underline decoration-[#C89B3C]/40 underline-offset-4"
            >
              Verify TC
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Glass Header */}
      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300 border-b',
          scrolled
            ? 'bg-[#FDFBF7]/95 backdrop-blur-md border-[#E4DCCB] shadow-[0_8px_30px_rgba(15,46,34,0.08)]'
            : 'bg-[#FDFBF7]/90 backdrop-blur-sm border-[#E4DCCB]/70'
        )}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="mx-auto flex h-[68px] sm:h-[74px] lg:h-[80px] max-w-[1380px] items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-6">
          {/* Crest + School Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink group focus:outline-none">
            <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-full bg-[#0F2E22] p-1.5 ring-2 ring-[#C89B3C]/45 shadow-md transition-transform duration-300 group-hover:scale-105">
              <img
                src="./assets/images/crest-hq-gold.png"
                alt="Modern Public School Crest"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-display text-[17px] sm:text-xl lg:text-[22px] font-bold tracking-tight text-[#0F2E22] truncate whitespace-nowrap">
                Modern Public School
              </div>
              <div className="flex items-center gap-1.5 text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6E2328] truncate whitespace-nowrap">
                <span>Sector 37, Faridabad</span>
                <span className="hidden sm:inline text-[#C89B3C]">•</span>
                <span className="hidden sm:inline text-[#56665F]">Est. 1974</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation with Smooth Mega-Menus — single-line nowrap across 1024px–1920px */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to, item.children)
              const hasChildren = !!item.children?.length
              return (
                <div
                  key={item.label}
                  className="relative shrink-0"
                  onMouseEnter={() => hasChildren && setOpenMenu(item.label)}
                >
                  <Link
                    to={item.to}
                    onFocus={() => hasChildren && setOpenMenu(item.label)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-2 text-[12.5px] xl:text-[13.5px] font-semibold transition-colors',
                      active
                        ? 'text-[#0F2E22] bg-[#E5EFE9]'
                        : 'text-[#33423B] hover:text-[#0F2E22] hover:bg-[#F1ECE2]/80'
                    )}
                  >
                    {item.label}
                    {hasChildren && (
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 transition-transform duration-200',
                          openMenu === item.label && 'rotate-180 text-[#C89B3C]'
                        )}
                      />
                    )}
                  </Link>

                  <AnimatePresence>
                    {hasChildren && openMenu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3"
                      >
                        <div className="rounded-2xl border border-[#C89B3C]/30 bg-[#FDFBF7] p-3 shadow-[0_24px_60px_rgba(9,28,21,0.16)]">
                          <div className="grid grid-cols-2 gap-1.5">
                            {item.children!.map((sub) => (
                              <Link
                                key={sub.to}
                                to={sub.to}
                                onClick={() => setOpenMenu(null)}
                                className={cn(
                                  'group flex flex-col rounded-xl px-3.5 py-2.5 transition-colors',
                                  pathname === sub.to
                                    ? 'bg-[#0F2E22] text-[#FAF7F2]'
                                    : 'hover:bg-[#F1ECE2]'
                                )}
                              >
                                <span
                                  className={cn(
                                    'flex items-center justify-between text-sm font-semibold',
                                    pathname === sub.to ? 'text-[#DFB95E]' : 'text-[#0F2E22]'
                                  )}
                                >
                                  {sub.label}
                                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                                </span>
                                <span
                                  className={cn(
                                    'text-xs mt-0.5 leading-snug',
                                    pathname === sub.to ? 'text-[#FAF7F2]/80' : 'text-[#56665F]'
                                  )}
                                >
                                  {sub.description}
                                </span>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#FAF7F2] px-3.5 py-2 text-xs text-[#56665F] border border-[#E4DCCB]/70">
                            <span className="font-medium text-[#0F2E22]">“{SCHOOL.tagline}”</span>
                            <Link
                              to={item.to}
                              onClick={() => setOpenMenu(null)}
                              className="font-semibold text-[#6E2328] hover:underline"
                            >
                              Explore {item.label} Overview →
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </nav>

          {/* Desktop Right Actions — fixed sizing so Search icon is NEVER squished */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website (Ctrl+K)"
              className="inline-flex h-9 w-9 xl:w-auto xl:px-3.5 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#E4DCCB] bg-[#FAF7F2] text-xs font-medium text-[#56665F] hover:border-[#C89B3C] hover:text-[#0F2E22] transition cursor-pointer"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="hidden xl:inline rounded bg-[#E4DCCB]/70 px-1.5 py-0.5 font-mono-code text-[10px] text-[#33423B]">
                ⌘K
              </kbd>
            </button>
            <a
              href={SCHOOL.campusProUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0F2E22] px-3.5 xl:px-4 text-[12.5px] xl:text-[13px] font-semibold text-[#FAF7F2] ring-1 ring-[#C89B3C]/40 hover:bg-[#1D4E3A] transition shadow-sm"
            >
              <span>CampusPro</span>
              <span className="hidden xl:inline -ml-0.5">Login</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#DFB95E] shrink-0" />
            </a>
          </div>

          {/* Mobile Compact Header Actions (rock-solid squares on iPhone SE → Pro Max) */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website"
              className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 aspect-square items-center justify-center rounded-full border border-[#E4DCCB] bg-[#FAF7F2] text-[#0F2E22] active:scale-95 transition"
            >
              <Search className="h-4 w-4 shrink-0" />
            </button>
            <a
              href={`tel:${SCHOOL.phones[0].tel}`}
              aria-label="Call school reception"
              className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 aspect-square items-center justify-center rounded-full bg-[#E5EFE9] text-[#0F2E22] active:scale-95 transition"
            >
              <Phone className="h-4 w-4 shrink-0" />
            </a>
            <button
              ref={menuBtnRef}
              type="button"
              onClick={openDrawer}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mps-mobile-drawer"
              className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 aspect-square items-center justify-center rounded-full bg-[#0F2E22] text-[#DFB95E] active:scale-95 transition shadow-sm"
            >
              <Menu className="h-4.5 w-4.5 shrink-0" />
            </button>
          </div>
        </div>
      </header>

      {/* Native Swipeable Mobile Navigation Drawer (<dialog> + CSS Scroll Snap) */}
      <dialog
        id="mps-mobile-drawer"
        ref={drawerRef}
        aria-label="Navigation menu"
        className="mps-drawer"
        onCancel={(e) => {
          if (e.cancelable) {
            e.preventDefault()
            closeDrawer()
          }
        }}
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer()
          }
        }}
      >
        <div ref={scrollerRef} className="mps-drawer-scroller">
          <nav ref={sheetRef} className="mps-drawer-sheet flex flex-col">
            <div className="flex items-center justify-between border-b border-[#C89B3C]/20 px-5 py-4">
              <div className="flex items-center gap-3">
                <img
                  src="./assets/images/crest-hq-gold.png"
                  alt="MPS Crest"
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <div className="font-display text-lg font-bold text-[#FAF7F2] leading-tight">
                    Modern Public School
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.15em] text-[#DFB95E]">
                    CBSE Aff. {SCHOOL.affiliationNo}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close menu"
                autoFocus
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#FAF7F2] hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const hasChildren = !!item.children?.length
                const expanded = mobileExpanded === item.label
                if (!hasChildren) {
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition',
                        pathname === item.to
                          ? 'bg-[#C89B3C] text-[#091C15]'
                          : 'text-[#FAF7F2] hover:bg-white/10'
                      )}
                    >
                      {item.label}
                      <ArrowUpRight className="h-4 w-4 opacity-70" />
                    </Link>
                  )
                }
                return (
                  <div key={item.label} className="rounded-xl bg-white/[0.04] overflow-hidden">
                    <div className="flex items-center">
                      <Link
                        to={item.to}
                        className="flex-1 px-4 py-3 text-[15px] font-semibold text-[#FAF7F2]"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(expanded ? null : item.label)}
                        aria-expanded={expanded}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="px-4 py-3 text-[#DFB95E]"
                      >
                        <ChevronDown
                          className={cn('h-4 w-4 transition-transform', expanded && 'rotate-180')}
                        />
                      </button>
                    </div>
                    {expanded && (
                      <div className="border-t border-white/10 px-2 py-2 space-y-0.5 bg-[#091C15]/40">
                        {item.children!.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            className={cn(
                              'block rounded-lg px-3 py-2 text-sm transition',
                              pathname === sub.to
                                ? 'bg-[#C89B3C]/20 text-[#DFB95E] font-semibold'
                                : 'text-[#FAF7F2]/80 hover:bg-white/10 hover:text-white'
                            )}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}

              <div className="pt-3 mt-3 border-t border-white/10 space-y-2 px-1">
                <a
                  href={SCHOOL.campusProUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C89B3C] px-4 py-3 text-sm font-bold text-[#091C15]"
                >
                  CampusPro Parent Portal
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${SCHOOL.phones[0].tel}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DFB95E]/40 px-4 py-2.5 text-sm font-semibold text-[#DFB95E]"
                >
                  <Phone className="h-4 w-4" />
                  Call {SCHOOL.primaryPhone}
                </a>
              </div>
            </div>

            <div className="border-t border-[#C89B3C]/20 bg-[#091C15] px-5 py-3.5 text-[11px] text-[#FAF7F2]/70 flex items-center justify-between">
              <Link to="/privacy-policy" className="hover:text-[#DFB95E]">Privacy Policy</Link>
              <Link to="/terms-conditions" className="hover:text-[#DFB95E]">Terms</Link>
              <Link to="/transfer-certificate" className="hover:text-[#DFB95E]">Verify TC</Link>
            </div>
          </nav>
        </div>
      </dialog>

      {/* Main Content */}
      <main id="main-content" className="flex-1 pb-[76px] lg:pb-0">
        {children}
      </main>

      {/* Prestigious Heritage Footer */}
      <footer className="relative bg-[#091C15] text-[#FAF7F2] heritage-grid border-t-2 border-[#C89B3C]/40 pb-[82px] lg:pb-0">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 pt-16 pb-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-flex items-center gap-3.5">
                <img
                  src="./assets/images/crest-hq-gold.png"
                  alt="Modern Public School Crest"
                  className="h-14 w-14 object-contain"
                />
                <div>
                  <div className="font-display text-2xl font-bold text-[#FAF7F2] leading-tight">
                    Modern Public School
                  </div>
                  <div className="text-xs uppercase tracking-[0.15em] text-[#DFB95E] mt-0.5">
                    Sector 37, Faridabad · Est. 1974
                  </div>
                </div>
              </Link>
              <p className="text-sm leading-relaxed text-[#FAF7F2]/75 max-w-sm">
                Affiliated to {SCHOOL.board} up to Class XII (Aff. No.{' '}
                <span className="font-mono-code text-[#DFB95E]">{SCHOOL.affiliationNo}</span>, School
                Code <span className="font-mono-code text-[#DFB95E]">{SCHOOL.schoolCode}</span>).
                Nurturing ideal, confident, and compassionate citizens for {SCHOOL.yearsOfExcellence} years.
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/35 bg-[#0F2E22] px-4 py-1.5 text-xs font-semibold text-[#DFB95E]">
                “{SCHOOL.tagline}”
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-lg font-semibold text-[#DFB95E] mb-4">Our Strength</h3>
              <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
                <li><Link to="/our-strength" className="hover:text-[#DFB95E] transition">Overview</Link></li>
                <li><Link to="/organisational-structure" className="hover:text-[#DFB95E] transition">Organisational Structure</Link></li>
                <li><Link to="/faculty" className="hover:text-[#DFB95E] transition">Faculty (95 Staff)</Link></li>
                <li><Link to="/result" className="hover:text-[#DFB95E] transition">Board Results 2026</Link></li>
                <li><Link to="/evaluation-and-assessment" className="hover:text-[#DFB95E] transition">Evaluation System</Link></li>
                <li><Link to="/achievements" className="hover:text-[#DFB95E] transition">Achievements</Link></li>
                <li><Link to="/legacy" className="hover:text-[#DFB95E] transition">52 Years of Legacy</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-lg font-semibold text-[#DFB95E] mb-4">Campus & Info</h3>
              <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
                <li><Link to="/admission" className="hover:text-[#DFB95E] transition">Admissions 2027–28</Link></li>
                <li><Link to="/book-list" className="hover:text-[#DFB95E] transition">Class-wise Book Lists</Link></li>
                <li><Link to="/school-conveyance" className="hover:text-[#DFB95E] transition">Bus Fleet & Routes</Link></li>
                <li><Link to="/labs-and-library" className="hover:text-[#DFB95E] transition">Labs & Library</Link></li>
                <li><Link to="/gallery" className="hover:text-[#DFB95E] transition">Photo Gallery</Link></li>
                <li><Link to="/mandatory-public-disclosure" className="hover:text-[#DFB95E] transition">Mandatory Public Disclosure</Link></li>
                <li><Link to="/disclosure/appendix-ix-cbse" className="hover:text-[#DFB95E] transition">Appendix – IX (CBSE)</Link></li>
                <li><Link to="/transfer-certificate" className="hover:text-[#DFB95E] transition">View Transfer Certificate</Link></li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="lg:col-span-4 space-y-3.5 text-sm text-[#FAF7F2]/80 min-w-0">
              <h3 className="font-display text-lg font-semibold text-[#DFB95E] mb-4">Reach Us</h3>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#DFB95E] shrink-0 mt-0.5" />
                <span>{SCHOOL.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#DFB95E] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <a href="tel:+911292272727" className="block hover:text-[#DFB95E] font-mono-code">0129-2272727</a>
                  <a href="tel:+911294136037" className="block hover:text-[#DFB95E] font-mono-code">0129-4136037</a>
                  <a href="tel:+911292276373" className="block hover:text-[#DFB95E] font-mono-code">0129-2276373</a>
                  <span className="block text-xs text-[#FAF7F2]/55 font-mono-code">0129-2252525 · 0129-2254112</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 text-[#DFB95E] shrink-0" />
                <a
                  href={`mailto:${SCHOOL.email}`}
                  className="hover:text-[#DFB95E] whitespace-nowrap text-[12px] sm:text-[13px] transition"
                >
                  {SCHOOL.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#DFB95E] shrink-0 mt-0.5" />
                <span className="text-xs">{SCHOOL.receptionHours}</span>
              </div>
              <a
                href={SCHOOL.campusProUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-xl border border-[#C89B3C]/45 bg-[#0F2E22] px-4 py-2 text-xs font-semibold text-[#DFB95E] hover:bg-[#1D4E3A] transition"
              >
                Open CampusPro Portal
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF7F2]/65 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Modern Public School, Sector 37, Faridabad. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link to="/privacy-policy" className="hover:text-[#DFB95E] transition">Privacy Policy</Link>
              <Link to="/terms-conditions" className="hover:text-[#DFB95E] transition">Terms & Conditions</Link>
              <Link to="/mandatory-public-disclosure" className="hover:text-[#DFB95E] transition">CBSE Disclosure</Link>
              <Link to="/contact" className="hover:text-[#DFB95E] transition">Contact</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Dedicated Mobile Bottom Quick-Action Dock */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-[#C89B3C]/30 bg-[#0F2E22]/95 backdrop-blur-lg pb-safe shadow-[0_-8px_30px_rgba(9,28,21,0.28)]"
      >
        <div className="grid grid-cols-5 h-[62px] items-center">
          {[
            { label: 'Home', to: '/', icon: Home },
            { label: 'Admissions', to: '/admission', icon: GraduationCap },
            { label: 'Homework', to: '/homework', icon: BookOpen },
            { label: 'Gallery', to: '/gallery', icon: LayoutGrid },
          ].map(({ label, to, icon: Icon }) => {
            const active = pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 py-1.5 text-[10px] font-semibold transition-colors',
                  active ? 'text-[#DFB95E]' : 'text-[#FAF7F2]/75 active:text-[#DFB95E]'
                )}
              >
                <Icon className={cn('h-5 w-5', active && 'scale-110 transition-transform')} />
                <span>{label}</span>
              </Link>
            )
          })}
          <a
            href={`tel:${SCHOOL.phones[0].tel}`}
            className="flex flex-col items-center justify-center gap-1 py-1.5 text-[10px] font-semibold text-[#DFB95E] active:scale-95 transition"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C89B3C] text-[#091C15] shadow-md">
              <Phone className="h-3.5 w-3.5" />
            </span>
            <span className="-mt-0.5">Call</span>
          </a>
        </div>
      </nav>

      {/* Global Command Search */}
      <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Floating WhatsApp Enquiry Helper */}
      <FloatingWhatsApp />

      {/* Luxury Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0F2E22',
            color: '#FAF7F2',
            border: '1px solid rgba(200, 155, 60, 0.45)',
          },
        }}
      />
    </div>
  )
}
