import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Baby,
  BookMarked,
  BookOpen,
  Building,
  Building2,
  Bus,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Flame,
  FlaskConical,
  GraduationCap,
  Images,
  Library,
  Mail,
  MapPin,
  Maximize2,
  Monitor,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Trees,
  Trophy,
  Users,
  X,
} from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeader } from '../components/ui/SectionHeader'
import { TiltCard3D } from '../components/ui/TiltCard3D'
import { LightboxModal } from '../components/ui/LightboxModal'
import {
  CONVEYANCE_ZONES,
  GALLERY_PHOTOS,
  INFRASTRUCTURE_STATS,
  LAB_BREAKDOWN,
  SCHOOL,
  SPORTS_LIST,
} from '../data/schoolData'
import booklistsRaw from '../data/booklists.json'
import facultyRaw from '../data/faculty.json'
import { cn, formatINR } from '../lib/utils'

interface BookListDoc {
  id: string
  fileName: string
  downloadUrl: string
  label: string
  wing: string
  notes: string[]
  rows: string[][]
}

interface FacultyMember {
  id: number
  name: string
  guardian: string
  qualification: string
  post: string
  category: string
}

const BOOKLISTS = booklistsRaw as BookListDoc[]
const FACULTY_DATA = facultyRaw as FacultyMember[]
const VIEWPORT_ONCE = { once: true, amount: 'some' as const }

const AT_SCHOOL_HUB_CARDS = [
  {
    title: 'Book List (2026–27)',
    to: '/book-list',
    eyebrow: '19 Class Lists',
    desc: 'Searchable textbooks, notebooks & NCERT lists parsed from official school DOCX sheets.',
    image: './assets/images/lab-library.jpg',
    icon: BookMarked,
  },
  {
    title: 'Administrative Block',
    to: '/administrative-block',
    eyebrow: 'Visitor Desk',
    desc: 'Modern reception lounge, Director, Principal and Accounts offices open 8:30 AM – 3:00 PM.',
    image: './assets/images/admin-entrance.jpg',
    icon: Building2,
  },
  {
    title: 'Building & Premises',
    to: '/school-building',
    eyebrow: '5,792 Sq. Mtrs.',
    desc: 'Three-floor campus with 81 airy classrooms, lush green lawns, children’s park and stage.',
    image: './assets/images/campus-premises-wide.jpg',
    icon: Building,
  },
  {
    title: 'Pre-Primary Wing',
    to: '/pre-primary-wing',
    eyebrow: 'AC Early Years',
    desc: 'Colourful air-conditioned haven equipped with non-toxic toys, picture library & trained ayas.',
    image: './assets/images/preprimary-class-1.jpg',
    icon: Baby,
  },
  {
    title: 'Labs & Library',
    to: '/labs-and-library',
    eyebrow: '6 Labs + Library',
    desc: '3 Computer Labs, Composite Science, Maths & Geography labs plus reading corners.',
    image: './assets/images/lab-computer-1.jpg',
    icon: FlaskConical,
  },
  {
    title: 'Games & Sports',
    to: '/games-and-sports',
    eyebrow: '10 Disciplines',
    desc: 'Cricket, volleyball, basketball, badminton, skating, kabaddi & Annual Sports Day.',
    image: './assets/images/campus-park.jpg',
    icon: Trophy,
  },
  {
    title: 'School Conveyance',
    to: '/school-conveyance',
    eyebrow: '15 Fare Zones',
    desc: 'Safe bus fleet connecting Sector 37, Ashoka Enclave, Badarpur, Palla, NHPC and more.',
    image: './assets/images/campus-courtyard.jpg',
    icon: Bus,
  },
  {
    title: 'Photo Gallery',
    to: '/gallery',
    eyebrow: `${GALLERY_PHOTOS.length} Photographs`,
    desc: 'Explore celebrations, cultural stage moments, campus spaces, labs and early-years life.',
    image: './assets/gallery/dsc00216.jpg',
    icon: Images,
  },
]

/* =========================================================================
   1. AT SCHOOL HUB
   ========================================================================= */
export function AtSchoolPage() {
  return (
    <div>
      <PageHero
        eyebrow="Campus Life & Facilities"
        title="Life at Modern Public School"
        subtitle="A serene, pollution-free 5,792.39 sq. mtr. campus in Sector 37, Faridabad thoughtfully equipped for joyful learning, discovery and holistic growth."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'At School' }]}
        image="./assets/images/campus-garden.jpg"
        badge="Sector 37 Campus"
      />

      {/* Quick Campus Stats */}
      <section className="relative -mt-8 z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {INFRASTRUCTURE_STATS.slice(0, 4).map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-gold-400/40 bg-ivory-50 p-4 text-center shadow-lg shadow-forest-950/10"
            >
              <div className="font-display text-3xl font-bold text-forest-900 sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-maroon-700">
                {stat.label}
              </div>
              <div className="mt-0.5 text-[11px] text-ink-500">{stat.note}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Explore Every Wing"
            title="Spaces Designed Around the Learner"
            subtitle="From our illustrated air-conditioned Pre-Primary wing to networked computer labs and landscaped lawns, every corner invites curiosity."
            align="center"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AT_SCHOOL_HUB_CARDS.map((card, idx) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.to}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
                >
                  <TiltCard3D className="h-full" maxTilt={5}>
                    <Link
                      to={card.to}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ivory-300 bg-ivory-50 shadow-sm transition-all hover:border-gold-500 hover:shadow-xl"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-forest-900">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-transparent" />
                        <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded-full bg-forest-950/85 px-2.5 py-0.5 text-[11px] font-semibold text-gold-300 backdrop-blur-xs">
                          <Icon className="h-3 w-3" />
                          {card.eyebrow}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <h3 className="font-display text-2xl font-semibold text-forest-900">
                            {card.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-700 sm:text-sm">
                            {card.desc}
                          </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-forest-800 transition-transform group-hover:translate-x-1">
                          Open guide
                          <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
                        </span>
                      </div>
                    </Link>
                  </TiltCard3D>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   2. BOOK LIST (ALL 19 CLASSES FROM booklists.json)
   ========================================================================= */
const BOOK_WINGS = ['All', 'Pre-Primary', 'Primary', 'Middle', 'Secondary', 'Senior Secondary'] as const

interface ParsedBookRow {
  type: 'section' | 'note' | 'item'
  sn: string
  publication: string
  title: string
  qty: string
}

function parseBookRows(doc: BookListDoc): ParsedBookRow[] {
  const result: ParsedBookRow[] = []
  let activeCounter = 0

  doc.rows.forEach((row, idx) => {
    const cells = row.map((c) => (c ?? '').trim())
    const nonEmpty = cells.filter(Boolean)
    if (nonEmpty.length === 0) return

    // Skip title row (row 0) and column header row (row 1)
    if (idx === 0 && nonEmpty.length === 1) return
    const joinedLower = cells.join(' ').toLowerCase()
    if (
      idx <= 2 &&
      (joinedLower.includes('publication') || joinedLower.includes('s.n.') || joinedLower.includes('s.no'))
    ) {
      return
    }

    // Handle 1-element malformed DOCX row gracefully (e.g., class12-arts row 6)
    if (cells.length === 1) {
      activeCounter += 1
      result.push({
        type: 'item',
        sn: String(activeCounter),
        publication: 'Stationery / Copy',
        title: cells[0],
        qty: '1',
      })
      return
    }

    const sn = cells[0] || ''
    const publication = cells[1] || ''
    const title = cells[2] || ''
    const qty = cells[3] || ''

    // Detect section divider row (e.g. "NCERT Books", "NCERT Hindi elective")
    if (!sn && !publication && !qty && title) {
      result.push({
        type: 'section',
        sn: '',
        publication: '',
        title,
        qty: '',
      })
      return
    }

    if (sn && !Number.isNaN(Number(sn))) {
      activeCounter = Number(sn)
    }

    result.push({
      type: 'item',
      sn: sn || '—',
      publication: publication || (title.toLowerCase().includes('copy') ? 'Notebook / Stationery' : 'NCERT / Prescribed'),
      title: title || nonEmpty.join(' · '),
      qty: qty || '1',
    })
  })

  return result
}

export function BookListPage() {
  const [selectedWing, setSelectedWing] = useState<string>('All')
  const [selectedClassId, setSelectedClassId] = useState<string>(BOOKLISTS[0]?.id ?? '')
  const [bookSearch, setBookSearch] = useState('')

  const visibleClasses = useMemo(
    () =>
      selectedWing === 'All'
        ? BOOKLISTS
        : BOOKLISTS.filter((b) => b.wing === selectedWing),
    [selectedWing],
  )

  const currentDoc = useMemo(() => {
    const inWing = visibleClasses.find((b) => b.id === selectedClassId)
    return inWing ?? visibleClasses[0] ?? BOOKLISTS[0]
  }, [visibleClasses, selectedClassId])

  const parsedRows = useMemo(() => (currentDoc ? parseBookRows(currentDoc) : []), [currentDoc])

  const filteredRows = useMemo(() => {
    const q = bookSearch.trim().toLowerCase()
    if (!q) return parsedRows
    return parsedRows.filter(
      (r) =>
        r.type !== 'section' &&
        (r.title.toLowerCase().includes(q) ||
          r.publication.toLowerCase().includes(q) ||
          r.sn.toLowerCase().includes(q)),
    )
  }, [parsedRows, bookSearch])

  const itemCount = filteredRows.filter((r) => r.type === 'item').length

  return (
    <div>
      <PageHero
        eyebrow="At School · Academic Session 2026–27"
        title="Prescribed Book Lists"
        subtitle="Browse official class-wise textbooks, NCERT editions and stationery lists across all 19 classes — parsed directly from the school’s official DOCX records."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'At School', to: '/at-school' },
          { label: 'Book List' },
        ]}
        image="./assets/images/lab-library.jpg"
        badge="19 Official Lists"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Declaration of Books Banner */}
          <div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-gold-400/45 bg-forest-900 p-6 text-ivory-50 shadow-lg sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500/20 text-gold-300">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-300">
                  CBSE Transparency Compliance
                </p>
                <h2 className="font-display text-2xl font-semibold text-ivory-50">
                  Official Declaration of Books (2025–26 / 2026–27)
                </h2>
                <p className="mt-0.5 text-xs text-ivory-200 sm:text-sm">
                  View the school’s signed certificate confirming curriculum-aligned textbooks and
                  responsible publisher selection.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <a
                href="./assets/docs/books-certificate2025.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-forest-950 transition-colors hover:bg-gold-400"
              >
                <FileText className="h-4 w-4" />
                Books Certificate PDF
              </a>
            </div>
          </div>

          {/* Wing Filter */}
          <div className="rounded-3xl border border-ivory-300 bg-ivory-50 p-5 shadow-sm sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-maroon-700">
              1. Filter by Wing
            </p>
            <div
              className="mt-3 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter book lists by wing"
            >
              {BOOK_WINGS.map((wing) => {
                const active = selectedWing === wing
                return (
                  <button
                    key={wing}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedWing(wing)
                      const nextList =
                        wing === 'All' ? BOOKLISTS : BOOKLISTS.filter((b) => b.wing === wing)
                      if (nextList[0] && !nextList.some((b) => b.id === selectedClassId)) {
                        setSelectedClassId(nextList[0].id)
                      }
                      setBookSearch('')
                    }}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                      active
                        ? 'border-forest-900 bg-forest-900 text-ivory-50 shadow-sm'
                        : 'border-ivory-300 bg-white text-ink-700 hover:border-gold-500',
                    )}
                  >
                    {wing}
                  </button>
                )
              })}
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-maroon-700">
              2. Select Class ({visibleClasses.length} Available)
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {visibleClasses.map((cls) => {
                const active = currentDoc?.id === cls.id
                return (
                  <button
                    key={cls.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedClassId(cls.id)
                      setBookSearch('')
                    }}
                    className={cn(
                      'rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all',
                      active
                        ? 'border-gold-500 bg-gold-100 text-forest-900 shadow-xs'
                        : 'border-ivory-300 bg-white text-ink-700 hover:border-forest-700',
                    )}
                  >
                    {cls.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Selected Class Book Table */}
          {currentDoc && (
            <div className="mt-8">
              <div className="flex flex-col gap-4 rounded-t-3xl border border-b-0 border-ivory-300 bg-ivory-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-semibold text-forest-800">
                    {currentDoc.wing} Wing
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-forest-900">
                    {currentDoc.label} — Book & Stationery List
                  </h2>
                  <p className="mt-0.5 text-xs text-ink-500" aria-live="polite">
                    Source: <span className="font-mono-code">{currentDoc.fileName}</span> · Showing{' '}
                    <strong className="text-forest-900">{itemCount}</strong> items
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
                    <input
                      type="search"
                      value={bookSearch}
                      onChange={(e) => setBookSearch(e.target.value)}
                      placeholder="Search book or publisher..."
                      aria-label={`Search items inside ${currentDoc.label} book list`}
                      className="w-full rounded-xl border border-ivory-300 bg-white py-2 pl-9 pr-8 text-xs focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-gold-400/40 sm:w-56"
                    />
                    {bookSearch && (
                      <button
                        type="button"
                        onClick={() => setBookSearch('')}
                        aria-label="Clear book search"
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-500 hover:bg-ivory-200"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <a
                    href={currentDoc.downloadUrl}
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest-900 px-4 py-2.5 text-xs font-semibold text-ivory-50 transition-colors hover:bg-forest-700"
                  >
                    <Download className="h-3.5 w-3.5 text-gold-400" />
                    Download DOCX
                  </a>
                </div>
              </div>

              <div
                className="mps-table-wrap rounded-t-none shadow-sm"
                tabIndex={0}
                role="region"
                aria-label={`${currentDoc.label} prescribed books table`}
              >
                <table className="mps-table mps-table-stack">
                  <thead>
                    <tr>
                      <th scope="col" className="w-16">
                        S.No.
                      </th>
                      <th scope="col" className="w-56">
                        Publication / Source
                      </th>
                      <th scope="col">Name of Book / Item</th>
                      <th scope="col" className="w-28">
                        Quantity
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRows.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-10 text-center text-sm text-ink-500">
                          No books match “{bookSearch}” in {currentDoc.label}.
                        </td>
                      </tr>
                    ) : (
                      filteredRows.map((row, idx) =>
                        row.type === 'section' ? (
                          <tr key={`sec-${idx}`} className="!bg-gold-100/75">
                            <td
                              colSpan={4}
                              className="!py-2.5 text-xs font-bold uppercase tracking-wider text-forest-900"
                            >
                              {row.title}
                            </td>
                          </tr>
                        ) : (
                          <tr key={`item-${idx}`}>
                            <td data-label="S.No." className="font-mono-code text-xs font-semibold text-ink-500">
                              {row.sn}
                            </td>
                            <td data-label="Publication" className="text-sm font-medium text-maroon-700">
                              {row.publication}
                            </td>
                            <td data-label="Book / Item" className="font-semibold text-forest-900">
                              {row.title}
                            </td>
                            <td data-label="Quantity" className="font-mono-code text-xs font-semibold text-ink-700">
                              {row.qty}
                            </td>
                          </tr>
                        ),
                      )
                    )}
                  </tbody>
                </table>
              </div>

              {currentDoc.notes.length > 0 && (
                <div className="mt-4 rounded-2xl border border-gold-400/40 bg-gold-100/50 p-4 text-xs leading-relaxed text-ink-700">
                  <strong className="text-forest-900">Official Notes:</strong>
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    {currentDoc.notes.map((n, i) => (
                      <li key={i}>{n}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Direct Download Index for All 19 DOCX Files */}
          <div className="mt-16">
            <SectionHeader
              eyebrow="Quick Archive"
              title="Direct Download — All 19 Class DOCX Files"
              subtitle="Save or print the original document formatted by the school academic department."
            />
            <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {BOOKLISTS.map((doc) => (
                <a
                  key={doc.id}
                  href={doc.downloadUrl}
                  download
                  className="group flex items-center justify-between gap-2 rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-3 text-xs transition-all hover:border-gold-500 hover:bg-white hover:shadow-sm"
                >
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-forest-900">{doc.label}</div>
                    <div className="text-[11px] text-ink-500">{doc.wing}</div>
                  </div>
                  <Download className="h-4 w-4 shrink-0 text-gold-600 transition-transform group-hover:translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   3. ADMINISTRATIVE BLOCK
   ========================================================================= */
export function AdminBlockPage() {
  const [lbIdx, setLbIdx] = useState<number | null>(null)
  const photos = [
    {
      src: './assets/images/admin-entrance.jpg',
      title: 'Administrative Block Entry',
      caption: 'Modern glass entry leading smoothly to the main reception and offices.',
    },
    {
      src: './assets/images/admin-reception-1.jpg',
      title: 'Main School Reception',
      caption: 'Welcoming visitor helpdesk and comfortable parent seating lounge.',
    },
    {
      src: './assets/images/admin-reception-2.jpg',
      title: 'Parent Assistance Counter',
      caption: 'Admissions, certificates & general enquiries handled during working hours.',
    },
  ]

  const offices = [
    {
      title: 'Director & Management Office',
      detail: 'Strategic oversight, school governance and institutional stewardship led by Managing Committee President Mr. Sohan Lal Gupta.',
    },
    {
      title: 'Principal’s Office',
      detail: `${SCHOOL.principal.name} (${SCHOOL.principal.qualification}) — academic leadership, parent meetings by appointment and faculty mentoring.`,
    },
    {
      title: 'Accounts & Fee Counter',
      detail: 'Fee cheque submissions, receipts, CampusPro portal guidance and reconciliation queries (Login support: Mr. Vijay — 9910036615).',
    },
    {
      title: 'Reception & Admissions Desk',
      detail: 'Prospectus, admission registration, Transfer Certificate verification, conveyance enquiries and visitor assistance.',
    },
  ]

  return (
    <div>
      <PageHero
        eyebrow="At School · Administration"
        title="Administrative Block"
        subtitle="The welcoming first point of contact for parents, visitors and prospective families — built for clarity, courtesy and efficient support."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'At School', to: '/at-school' },
          { label: 'Administrative Block' },
        ]}
        image="./assets/images/admin-entrance.jpg"
        badge="8:30 AM – 3:00 PM"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 3-photo gallery */}
          <div className="grid gap-4 md:grid-cols-3">
            {photos.map((p, idx) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setLbIdx(idx)}
                className="group relative overflow-hidden rounded-2xl border border-ivory-300 text-left shadow-sm"
              >
                <img
                  src={p.src}
                  alt={p.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-ivory-50">
                  <div>
                    <div className="font-display text-xl font-semibold leading-tight">{p.title}</div>
                    <div className="text-[11px] text-ivory-200 line-clamp-1">{p.caption}</div>
                  </div>
                  <Maximize2 className="h-4 w-4 shrink-0 text-gold-300" />
                </div>
              </button>
            ))}
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {offices.map((o) => (
                <div
                  key={o.title}
                  className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm"
                >
                  <Building2 className="h-5 w-5 text-gold-600" />
                  <h3 className="mt-3 font-display text-2xl font-semibold text-forest-900">
                    {o.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{o.detail}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-forest-900 p-7 text-ivory-50 shadow-xl lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
                Visiting Hours & Desk Lines
              </p>
              <div className="mt-4 flex items-start gap-3 rounded-xl border border-ivory-50/15 bg-forest-800/80 p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                <div>
                  <div className="text-sm font-semibold">Reception Hours</div>
                  <div className="text-xs text-ivory-200">{SCHOOL.receptionHours}</div>
                </div>
              </div>
              <div className="mt-4 space-y-2.5">
                {SCHOOL.phones.map((ph) => (
                  <a
                    key={ph.tel}
                    href={`tel:${ph.tel}`}
                    className="flex items-center justify-between rounded-xl border border-ivory-50/10 bg-forest-800/45 px-4 py-2.5 text-sm transition-colors hover:border-gold-400"
                  >
                    <span className="flex items-center gap-2 text-ivory-200">
                      <Phone className="h-3.5 w-3.5 text-gold-400" />
                      {ph.label}
                    </span>
                    <span className="font-mono-code font-semibold text-ivory-50">{ph.display}</span>
                  </a>
                ))}
              </div>
              <a
                href={`mailto:${SCHOOL.email}`}
                className="mt-4 flex items-center gap-2 text-xs text-gold-300 hover:underline"
              >
                <Mail className="h-4 w-4" />
                {SCHOOL.email}
              </a>
              <p className="mt-2 flex items-start gap-2 text-xs text-ivory-200/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                {SCHOOL.address}
              </p>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={photos}
        index={lbIdx}
        onClose={() => setLbIdx(null)}
        onChange={setLbIdx}
      />
    </div>
  )
}

/* =========================================================================
   4. SCHOOL BUILDING & PREMISES
   ========================================================================= */
export function BuildingPremisesPage() {
  const [lbIdx, setLbIdx] = useState<number | null>(null)
  const campusPhotos = [
    { src: './assets/images/hero-campus.jpg', title: 'Main School Facade', caption: 'Three-floor academic building in Sector 37, Faridabad' },
    { src: './assets/images/campus-premises-wide.jpg', title: 'Campus Premises Panoramic View', caption: '5,792.39 sq. mtr. well-planned campus compound' },
    { src: './assets/images/campus-garden.jpg', title: 'Lush Green Lawns', caption: 'Pollution-free green perimeter framing classrooms' },
    { src: './assets/images/campus-park.jpg', title: 'Children’s Park & Swings', caption: 'Safe landscaped play area for younger students' },
    { src: './assets/images/campus-courtyard.jpg', title: 'Sunlit Courtyard Entrance', caption: 'Wide corridors, natural ventilation and clean walkways' },
  ]

  const highlights = [
    {
      icon: Building,
      title: 'Three Floors · 81 Airy Classrooms',
      desc: 'Spacious 38.46 sq. mtr. classrooms flooded with natural light and cross-ventilation across Ground, First and Second floors.',
    },
    {
      icon: Trees,
      title: 'Lush Lawns & Assembly Stage',
      desc: 'Pollution-free green perimeter, dedicated children’s park with swings, open courtyard and covered stage for morning assemblies and events.',
    },
    {
      icon: Flame,
      title: 'Fire-Fighting & Safety Systems',
      desc: 'Equipped with fire extinguishers, hose reels, emergency egress and certified annual Fire & Building Safety compliance.',
    },
    {
      icon: ShieldCheck,
      title: 'Hygiene & Accessible Sanitation',
      desc: '18 Girls toilets, 13 Boys toilets, 2 CWSN-accessible toilets and clean drinking water stations audited under valid 2026–29 Sanitation Certification.',
    },
  ]

  return (
    <div>
      <PageHero
        eyebrow="At School · Infrastructure"
        title="School Building & Premises"
        subtitle="Thoughtfully designed architecture where daylight, fresh air, greenery and safety support focused learning every day."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'At School', to: '/at-school' },
          { label: 'Building & Premises' },
        ]}
        image="./assets/images/campus-premises-wide.jpg"
        badge="5,792.39 Sq. Mtrs."
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INFRASTRUCTURE_STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-ivory-300 bg-ivory-50 p-5 shadow-sm"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-maroon-700">
                  {s.label}
                </div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-display text-3xl font-bold text-forest-900">{s.value}</span>
                  <span className="text-xs font-medium text-ink-500">{s.unit}</span>
                </div>
                <p className="mt-1 text-xs text-ink-500">{s.note}</p>
              </div>
            ))}
          </div>

          {/* Photo Showcase */}
          <div className="mt-14 grid gap-4 md:grid-cols-12">
            <button
              type="button"
              onClick={() => setLbIdx(0)}
              className="group relative overflow-hidden rounded-3xl border border-ivory-300 md:col-span-7"
            >
              <img
                src={campusPhotos[0].src}
                alt={campusPhotos[0].title}
                className="h-full min-h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <span className="absolute bottom-3 left-4 rounded-full bg-forest-950/85 px-3 py-1 text-xs font-semibold text-gold-300">
                {campusPhotos[0].title}
              </span>
            </button>
            <div className="grid grid-cols-2 gap-4 md:col-span-5">
              {campusPhotos.slice(1).map((p, idx) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setLbIdx(idx + 1)}
                  className="group relative overflow-hidden rounded-2xl border border-ivory-300"
                >
                  <img
                    src={p.src}
                    alt={p.title}
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 right-2.5 truncate text-left text-[11px] font-semibold text-ivory-50">
                    {p.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Architectural Highlights */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {highlights.map((h) => {
              const Icon = h.icon
              return (
                <div
                  key={h.title}
                  className="rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-forest-900">
                    {h.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{h.desc}</p>
                </div>
              )
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-gold-400/40 bg-forest-900 p-6 text-ivory-50 sm:p-8">
            <div>
              <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                Official CBSE Infrastructure Disclosure & Campus Tour
              </h3>
              <p className="mt-1 text-sm text-ivory-200">
                Verify exact dimensions in Table E or watch the full school inspection video.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/disclosure/school-infrastructure"
                className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-forest-950 hover:bg-gold-400"
              >
                View Table E
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={SCHOOL.youtubeInspectionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-ivory-50/25 px-4 py-2.5 text-xs font-semibold text-ivory-50 hover:border-gold-400"
              >
                Watch YouTube Tour
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={campusPhotos}
        index={lbIdx}
        onClose={() => setLbIdx(null)}
        onChange={setLbIdx}
      />
    </div>
  )
}

/* =========================================================================
   5. PRE-PRIMARY WING
   ========================================================================= */
export function PrePrimaryPage() {
  const [lbIdx, setLbIdx] = useState<number | null>(null)
  const photos = [
    {
      src: './assets/images/preprimary-corridor.jpg',
      title: 'Pre-Primary Wing Corridor',
      caption: 'Bright, festive, child-friendly hallways welcoming our youngest learners.',
    },
    {
      src: './assets/images/preprimary-class-1.jpg',
      title: 'Illustrated AC Classroom',
      caption: 'Vibrant air-conditioned classrooms designed for joyful early discovery.',
    },
    {
      src: './assets/images/preprimary-class-2.jpg',
      title: 'Interactive Learning Session',
      caption: 'Confidence-building activities guided with warmth and patience.',
    },
  ]

  const features = [
    { title: 'Fully Air-Conditioned Wing', desc: 'Comfortable, climate-controlled classrooms protecting tiny tots from harsh summers and dust.' },
    { title: 'Non-Toxic Toys & Play Kits', desc: 'Safe, age-appropriate wooden blocks, puzzles, clay and sensory manipulatives encouraging tactile learning.' },
    { title: 'Dedicated Trained Ayas', desc: 'Caring female attendants accompany children gently for hygiene, washroom visits and corridor safety.' },
    { title: 'Audio-Visual Smart Devices', desc: 'Interactive rhymes, phonics stories and visual storytelling make early concepts unforgettable.' },
    { title: 'Colourful Picture Library', desc: 'Illustrated storybooks fostering early reading love, imagination and vocabulary building.' },
    { title: 'Outdoor Children’s Park', desc: 'Dedicated swings and soft play time developing motor coordination, balance and friendship.' },
  ]

  return (
    <div>
      <PageHero
        eyebrow="At School · Early Years (Pre-Nursery – UKG)"
        title="Pre-Primary Wing"
        subtitle="A warm, air-conditioned second home where every tiny step is greeted with colour, music, patience and boundless encouragement."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'At School', to: '/at-school' },
          { label: 'Pre-Primary Wing' },
        ]}
        image="./assets/images/preprimary-corridor.jpg"
        badge="AC Early Years Wing"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {photos.map((p, idx) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setLbIdx(idx)}
                className="group relative overflow-hidden rounded-3xl border border-ivory-300 text-left shadow-sm"
              >
                <img
                  src={p.src}
                  alt={p.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-ivory-50">
                  <div className="font-display text-xl font-semibold">{p.title}</div>
                  <div className="text-[11px] text-ivory-200 line-clamp-1">{p.caption}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-14">
            <SectionHeader
              eyebrow="Thoughtful Care & Play-Way Learning"
              title="Everything Little Learners Need to Thrive"
              subtitle="Designed specifically for Pre-Nursery, LKG and UKG students stepping into school life for the very first time."
              align="center"
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-gold-400/35 bg-ivory-50 p-6 shadow-sm"
                >
                  <Sparkles className="h-5 w-5 text-gold-600" />
                  <h3 className="mt-3 font-display text-2xl font-semibold text-forest-900">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-forest-900 p-7 text-ivory-50 shadow-xl sm:p-8">
            <div>
              <h3 className="font-display text-3xl font-semibold text-gold-300">
                Admissions Open for Pre-Nursery, LKG & UKG
              </h3>
              <p className="mt-1 text-sm text-ivory-200">
                Session 2027–28 registrations are open on a first-come, first-served basis.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/admission"
                className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-2.5 text-sm font-bold text-forest-950 hover:bg-gold-400"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/book-list"
                className="inline-flex items-center gap-2 rounded-xl border border-ivory-50/25 px-5 py-2.5 text-sm font-semibold text-ivory-50 hover:border-gold-400"
              >
                Pre-Primary Book Lists
              </Link>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={photos}
        index={lbIdx}
        onClose={() => setLbIdx(null)}
        onChange={setLbIdx}
      />
    </div>
  )
}

/* =========================================================================
   6. LABS & LIBRARY
   ========================================================================= */
export function LabsLibraryPage() {
  const [lbIdx, setLbIdx] = useState<number | null>(null)
  const photos = [
    {
      src: './assets/images/lab-computer-1.jpg',
      title: 'Senior Computer Lab',
      caption: 'Networked LCD workstations, printers & supervised broadband internet.',
    },
    {
      src: './assets/images/lab-computer-2.jpg',
      title: 'Junior Computer Lab',
      caption: 'Guided ICT literacy beginning right from Class I.',
    },
    {
      src: './assets/images/lab-library.jpg',
      title: 'Central School Library',
      caption: '91.974 sq. mtr. reading hall stocked with fiction, journals & encyclopedias.',
    },
  ]

  const csCount = FACULTY_DATA.filter((f) => f.category === 'Computer Science').length
  const librarian = FACULTY_DATA.find((f) => f.category === 'Library')

  const getIcon = (name: string) => {
    if (name.includes('Computer')) return Monitor
    if (name.includes('Science')) return FlaskConical
    if (name.includes('Library')) return Library
    return BookOpen
  }

  return (
    <div>
      <PageHero
        eyebrow="At School · Discovery & Inquiry"
        title="Laboratories & Central Library"
        subtitle="Six dedicated practical laboratories and a 91.974 sq. mtr. library turn textbook theory into curiosity, experimentation and lifelong reading."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'At School', to: '/at-school' },
          { label: 'Labs & Library' },
        ]}
        image="./assets/images/lab-computer-1.jpg"
        badge="6 Labs + Library"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {photos.map((p, idx) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setLbIdx(idx)}
                className="group relative overflow-hidden rounded-3xl border border-ivory-300 text-left shadow-sm"
              >
                <img
                  src={p.src}
                  alt={p.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-ivory-50">
                  <div className="font-display text-xl font-semibold">{p.title}</div>
                  <div className="text-[11px] text-ivory-200 line-clamp-1">{p.caption}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-14">
            <SectionHeader
              eyebrow="CBSE Verified Specifications"
              title="Dedicated Facilities Breakdown"
              subtitle="Exact unit counts and floor areas recorded under CBSE Mandatory Public Disclosure."
            />

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {LAB_BREAKDOWN.map((lab) => {
                const Icon = getIcon(lab.name)
                return (
                  <div
                    key={lab.name}
                    className="flex flex-col justify-between rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-400">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-gold-100 px-3 py-1 font-mono-code text-xs font-bold text-gold-600">
                          {lab.count} {lab.count === 1 ? 'Unit' : 'Units'}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-semibold text-forest-900">
                        {lab.name}
                      </h3>
                      <p className="mt-1 font-mono-code text-xs font-semibold text-maroon-700">
                        Area: {lab.size}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-700">{lab.desc}</p>
                    </div>
                  </div>
                )
              })}

              {/* Class I-II Corner Libraries Callout */}
              <div className="flex flex-col justify-between rounded-3xl border border-gold-400/50 bg-forest-900 p-6 text-ivory-50 shadow-lg">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/20 px-3 py-1 text-xs font-semibold text-gold-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Early Reading Initiative
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-ivory-50">
                    Class I–II Corner Libraries
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory-200">
                    Alongside our central reading hall, dedicated classroom corner libraries bring
                    illustrated storybooks directly within reach of Classes I and II — nurturing
                    curiosity and daily reading joy right from the primary years.
                  </p>
                </div>
                <p className="mt-5 border-t border-ivory-50/15 pt-4 text-xs text-gold-300">
                  Staffed by {csCount} Computer Science educators
                  {librarian ? ` & Librarian ${librarian.name} (${librarian.qualification})` : ''}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={photos}
        index={lbIdx}
        onClose={() => setLbIdx(null)}
        onChange={setLbIdx}
      />
    </div>
  )
}

/* =========================================================================
   7. GAMES & SPORTS
   ========================================================================= */
const SPORT_DETAILS: Record<string, { type: string; desc: string }> = {
  Volleyball: { type: 'Outdoor Team', desc: 'Court drills building agility, reflexes and coordinated team defence.' },
  Badminton: { type: 'Racquet Sport', desc: 'Footwork, precision rallies and competitive singles/doubles practice.' },
  Cricket: { type: 'Outdoor Team', desc: 'Batting, bowling and fielding sessions cultivating patience and strategy.' },
  Handball: { type: 'Outdoor Team', desc: 'Fast-paced passing, spatial awareness and dynamic stamina building.' },
  Netball: { type: 'Outdoor Team', desc: 'Accurate shooting, teamwork and non-contact court discipline.' },
  Basketball: { type: 'Outdoor Team', desc: 'Dribbling mastery, court transitions and spirited inter-house matches.' },
  'Kho-Kho': { type: 'Traditional Indian', desc: 'High-speed tag tactics celebrating indigenous athletic agility.' },
  Kabaddi: { type: 'Traditional Indian', desc: 'Strength, breath control and courageous team strategy.' },
  Skating: { type: 'Individual Skill', desc: 'Balance, posture and graceful speed training on smooth campus surfaces.' },
  'Track & Field Athletics': { type: 'Athletics', desc: 'Sprints, relays and field events building enduring personal fitness.' },
}

export function GamesSportsPage() {
  const [sportFilter, setSportFilter] = useState('All')
  const peFaculty = FACULTY_DATA.filter((f) => f.category === 'Physical Education')
  const categories = ['All', 'Outdoor Team', 'Traditional Indian', 'Racquet Sport', 'Individual Skill', 'Athletics']

  const filteredSports = SPORTS_LIST.filter(
    (s) => sportFilter === 'All' || SPORT_DETAILS[s]?.type === sportFilter,
  )

  return (
    <div>
      <PageHero
        eyebrow="At School · Physical Education"
        title="Games, Sports & Athletics"
        subtitle="Healthy bodies anchor sharp minds. Ten vibrant sporting disciplines foster stamina, fair play, grit and school pride."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'At School', to: '/at-school' },
          { label: 'Games & Sports' },
        ]}
        image="./assets/images/campus-park.jpg"
        badge="10 Disciplines"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Annual Sports Day Highlight */}
          <div className="mb-14 rounded-3xl border border-gold-400/40 bg-forest-950 p-7 text-ivory-50 shadow-xl sm:p-10">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-300">
                  <Calendar className="h-3.5 w-3.5" />
                  Annual Highlight · 2026
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                  Annual Sports Day Celebrations
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ivory-200 sm:text-base">
                  Scheduled from{' '}
                  <strong className="text-gold-300">3rd December 2026 (Thursday)</strong> to{' '}
                  <strong className="text-gold-300">5th December 2026 (Saturday)</strong> — three
                  energising days of track races, relay heats, inter-house team finals and
                  celebration of true sportsmanship.
                </p>
              </div>
              <div className="rounded-2xl border border-gold-400/35 bg-forest-900/90 p-5 text-center lg:col-span-4">
                <div className="font-mono-code text-xs uppercase tracking-widest text-gold-300">
                  Mark Your Calendar
                </div>
                <div className="mt-1 font-display text-3xl font-bold text-ivory-50">
                  03 – 05 Dec
                </div>
                <div className="text-xs text-ivory-200">2026 · Thu – Sat</div>
              </div>
            </div>
          </div>

          <SectionHeader
            eyebrow="Sports Programme"
            title="Ten Active Sporting Disciplines"
            subtitle="Explore indoor, outdoor, court, traditional Indian and athletics training available on campus."
          />

          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter sports">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={sportFilter === cat}
                onClick={() => setSportFilter(cat)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                  sportFilter === cat
                    ? 'border-forest-900 bg-forest-900 text-ivory-50'
                    : 'border-ivory-300 bg-ivory-50 text-ink-700 hover:border-gold-500',
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSports.map((sport) => {
              const info = SPORT_DETAILS[sport] || { type: 'Sports', desc: '' }
              return (
                <div
                  key={sport}
                  className="rounded-2xl border border-ivory-300 bg-ivory-50 p-5 shadow-sm transition-all hover:border-gold-500 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-semibold text-forest-800">
                      {info.type}
                    </span>
                    <Trophy className="h-4 w-4 text-gold-600" />
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-forest-900">
                    {sport}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{info.desc}</p>
                </div>
              )
            })}
          </div>

          {/* PE Coaching Department */}
          <div className="mt-16 rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon-700">
                  Dedicated Coaching
                </span>
                <h3 className="mt-2 font-display text-3xl font-semibold text-forest-900">
                  Physical Education Mentors & State Representation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">
                  Guided by qualified Physical Education Teachers, students develop discipline,
                  injury-safe warm-up habits and competitive readiness for district and state-level
                  tournaments.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
                {peFaculty.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-ivory-200 bg-white p-4 text-center"
                  >
                    <Users className="mx-auto h-5 w-5 text-forest-800" />
                    <div className="mt-2 font-semibold text-forest-900">{p.name}</div>
                    <div className="text-xs text-maroon-700">{p.post}</div>
                    <div className="mt-1 font-mono-code text-[11px] text-ink-500">
                      {p.qualification}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   8. SCHOOL CONVEYANCE (15 ZONES + SEARCH + OFFICIAL SCHEDULE LIGHTBOX)
   ========================================================================= */
export function ConveyancePage() {
  const [query, setQuery] = useState('')
  const [posterOpen, setPosterOpen] = useState(false)

  const filteredZones = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return CONVEYANCE_ZONES
    return CONVEYANCE_ZONES.filter(
      (z) =>
        String(z.sno).includes(q) ||
        z.stops.some((stop) => stop.toLowerCase().includes(q)),
    )
  }, [query])

  const posterItems = [
    {
      src: './assets/docs/conveyance-list-2026.jpg',
      title: 'Official School Conveyance Fare Schedule (2026–27)',
      caption: 'All 15 route zones covering Faridabad & Badarpur adjoining sectors.',
    },
  ]

  const safetyRules = [
    'Students must reach their designated pickup point at least 5 minutes prior to arrival time.',
    'Bus routes, pickup stops and timings are determined by safety and practical feasibility.',
    'Conveyance is an optional facility charged for 11 months in the academic session alongside school fee schedule.',
    'Any request to discontinue or change a stop must be submitted in writing at the School Office well in advance.',
    'Students must remain seated, keep hands inside windows and follow instructions of the driver and attendant.',
  ]

  return (
    <div>
      <PageHero
        eyebrow="At School · Transport"
        title="School Conveyance & Route Zones"
        subtitle="Search all 15 official bus zones across Faridabad and adjoining Badarpur corridors, inspect monthly & annual fares, and view the official 2026 schedule."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'At School', to: '/at-school' },
          { label: 'School Conveyance' },
        ]}
        image="./assets/images/campus-courtyard.jpg"
        badge="15 Fare Zones"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="rounded-3xl border border-gold-400/45 bg-forest-900 p-6 text-ivory-50 shadow-xl sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
                  Instant Locality Finder
                </span>
                <h2 className="mt-1 font-display text-3xl font-semibold">
                  Check Your Bus Stop & Zone Fare
                </h2>
                <p className="mt-1 text-xs text-ivory-200 sm:text-sm">
                  Type a sector or colony (e.g., “Sector 37”, “Palla”, “NHPC”, “Molar Band”,
                  “Badarpur”) to find your exact monthly & 11-month annual conveyance total.
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search stop, sector or zone number..."
                    aria-label="Search conveyance stops and zones"
                    className="w-full rounded-2xl border border-ivory-200 bg-white py-3.5 pl-11 pr-10 text-sm text-ink-900 placeholder:text-ink-500 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear conveyance search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-ink-500 hover:bg-ivory-200"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <p className="mt-2 text-xs text-gold-300" aria-live="polite">
                  Showing {filteredZones.length} of {CONVEYANCE_ZONES.length} official zones
                </p>
              </div>
            </div>
          </div>

          {/* Table */}
          <div
            className="mps-table-wrap mt-8 shadow-sm"
            tabIndex={0}
            role="region"
            aria-label="School conveyance zones and fare schedule table"
          >
            <table className="mps-table mps-table-stack">
              <thead>
                <tr>
                  <th scope="col" className="w-24">
                    Zone #
                  </th>
                  <th scope="col">Covered Stops & Localities</th>
                  <th scope="col" className="w-40">
                    Monthly Fee
                  </th>
                  <th scope="col" className="w-48">
                    11-Month Annual Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredZones.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-10 text-center text-sm text-ink-500">
                      No stops match “{query}”. Please call Reception at{' '}
                      <a
                        href={`tel:${SCHOOL.phones[0].tel}`}
                        className="font-semibold text-forest-900 underline"
                      >
                        {SCHOOL.primaryPhone}
                      </a>{' '}
                      to confirm nearby pick-up feasibility.
                    </td>
                  </tr>
                ) : (
                  filteredZones.map((zone) => (
                    <tr key={zone.sno}>
                      <td data-label="Zone #" className="font-mono-code text-xs font-bold text-maroon-700">
                        Zone {String(zone.sno).padStart(2, '0')}
                      </td>
                      <td data-label="Covered Stops">
                        <div className="flex flex-wrap justify-end gap-1.5 sm:justify-start">
                          {zone.stops.map((stop) => {
                            const matched =
                              query.trim().length > 0 &&
                              stop.toLowerCase().includes(query.trim().toLowerCase())
                            return (
                              <span
                                key={stop}
                                className={cn(
                                  'rounded-full px-2.5 py-0.5 text-xs font-medium',
                                  matched
                                    ? 'bg-gold-400 text-forest-950 font-semibold'
                                    : 'bg-forest-50 text-forest-900',
                                )}
                              >
                                {stop}
                              </span>
                            )
                          })}
                        </div>
                      </td>
                      <td data-label="Monthly Fee" className="font-mono-code text-sm font-bold text-forest-900">
                        {formatINR(zone.monthlyFee)}/mo
                      </td>
                      <td data-label="11-Month Annual Total" className="font-mono-code text-sm font-semibold text-ink-700">
                        {formatINR(zone.monthlyFee * 11)}
                        <span className="ml-1 text-[11px] font-normal text-ink-500">(× 11 mos.)</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Safety Rules + Official Sheet Lightbox */}
          <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2 text-maroon-700">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Transport Guidelines
                </span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-semibold text-forest-900">
                Student Safety & Bus Rules
              </h3>
              <ul className="mt-5 space-y-3">
                {safetyRules.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-ivory-200/75 p-4 text-xs text-ink-700">
                For route confirmation, contact the Transport / Reception Desk at{' '}
                <strong className="text-forest-900">{SCHOOL.primaryPhone}</strong> (
                {SCHOOL.receptionHours}).
              </p>
            </div>

            <div className="rounded-3xl border border-gold-400/45 bg-ivory-50 p-6 shadow-sm sm:p-7 lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon-700">
                Official Circular
              </span>
              <h3 className="mt-1 font-display text-3xl font-semibold text-forest-900">
                Conveyance List 2026–27 Sheet
              </h3>
              <button
                type="button"
                onClick={() => setPosterOpen(true)}
                className="group relative mt-4 block w-full overflow-hidden rounded-2xl border border-ivory-300"
                aria-label="Open official conveyance fare list image in lightbox"
              >
                <img
                  src="./assets/docs/conveyance-list-2026.jpg"
                  alt="Official 2026 Conveyance Fare List of Modern Public School Sector 37"
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-forest-950/85 px-3 py-1 text-xs font-semibold text-gold-300">
                  <Maximize2 className="h-3.5 w-3.5" />
                  Zoom Circular
                </span>
              </button>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setPosterOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-forest-900 px-4 py-2 text-xs font-semibold text-ivory-50 hover:bg-forest-700"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-gold-400" />
                  Open Fullscreen
                </button>
                <a
                  href="./assets/docs/conveyance-list-2026.jpg"
                  download
                  className="inline-flex items-center gap-1.5 rounded-xl border border-ivory-300 bg-white px-4 py-2 text-xs font-semibold text-forest-900 hover:border-gold-500"
                >
                  <Download className="h-3.5 w-3.5 text-gold-600" />
                  Download Sheet
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={posterItems}
        index={posterOpen ? 0 : null}
        onClose={() => setPosterOpen(false)}
        onChange={() => {}}
      />
    </div>
  )
}

/* =========================================================================
   9. PHOTO GALLERY (ALL 32 PHOTOS + FILTER + LIGHTBOX)
   ========================================================================= */
const GALLERY_FILTERS = ['All', 'Events', 'Campus', 'Labs', 'Pre-Primary', 'Admin'] as const

export function GalleryPage() {
  const [filter, setFilter] = useState<string>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const filteredPhotos = useMemo(
    () =>
      filter === 'All'
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((p) => p.category === filter),
    [filter],
  )

  const lightboxItems = useMemo(
    () =>
      filteredPhotos.map((p) => ({
        src: p.src,
        title: p.title,
        caption: `${p.category} · ${p.caption}`,
      })),
    [filteredPhotos],
  )

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: GALLERY_PHOTOS.length }
    for (const p of GALLERY_PHOTOS) {
      map[p.category] = (map[p.category] || 0) + 1
    }
    return map
  }, [])

  return (
    <div>
      <PageHero
        eyebrow="At School · Memories & Spaces"
        title="Campus Photo Gallery"
        subtitle={`Explore ${GALLERY_PHOTOS.length} authentic moments across stage celebrations, lush campus lawns, computer & science labs, Pre-Primary classrooms and administration.`}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'At School', to: '/at-school' },
          { label: 'Photo Gallery' },
        ]}
        image="./assets/gallery/dsc00245.jpg"
        badge={`${GALLERY_PHOTOS.length} Photos`}
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div
              className="flex flex-wrap justify-center gap-2 sm:justify-start"
              role="group"
              aria-label="Filter gallery photos by category"
            >
              {GALLERY_FILTERS.map((cat) => {
                const active = filter === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setFilter(cat)
                      setActiveIndex(null)
                    }}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all',
                      active
                        ? 'border-forest-900 bg-forest-900 text-ivory-50 shadow-sm'
                        : 'border-ivory-300 bg-ivory-50 text-ink-700 hover:border-gold-500',
                    )}
                  >
                    <span>{cat}</span>
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.5 font-mono-code text-[10px]',
                        active ? 'bg-gold-500/25 text-gold-300' : 'bg-ivory-200 text-ink-500',
                      )}
                    >
                      {counts[cat] || 0}
                    </span>
                  </button>
                )
              })}
            </div>
            <p className="text-xs font-medium text-ink-500" aria-live="polite">
              Showing <strong className="text-forest-900">{filteredPhotos.length}</strong> photos ·
              Click any photo to enlarge
            </p>
          </div>

          <motion.div
            layout
            className="mt-10 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredPhotos.map((photo, idx) => (
                <motion.button
                  layout
                  key={photo.src}
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setActiveIndex(idx)}
                  className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-ivory-300 bg-ivory-50 text-left shadow-sm transition-shadow hover:shadow-xl"
                >
                  <img
                    src={photo.src}
                    alt={`${photo.title} — ${photo.caption}`}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/15 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                  <span className="absolute left-3 top-3 rounded-full bg-forest-950/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-300 backdrop-blur-xs">
                    {photo.category}
                  </span>
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-ivory-50">
                    <div>
                      <h3 className="font-display text-xl font-semibold leading-tight">
                        {photo.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-ivory-200 line-clamp-2">
                        {photo.caption}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500/90 text-forest-950 opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <LightboxModal
        items={lightboxItems}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChange={setActiveIndex}
      />
    </div>
  )
}
