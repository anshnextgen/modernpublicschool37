import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Download,
  Eye,
  GraduationCap,
  HeartHandshake,
  History,
  Layers,
  Maximize2,
  Medal,
  Search,
  ShieldCheck,
  Sparkles,
  Table2,
  LayoutGrid,
  Trophy,
  Users,
  X,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeader } from '../components/ui/SectionHeader'
import { TiltCard3D } from '../components/ui/TiltCard3D'
import { LightboxModal } from '../components/ui/LightboxModal'
import {
  ANNOUNCEMENTS,
  CLASS_XII_90_PLUS,
  CLASS_XII_SUBJECT_STATS,
  CLASS_XII_TOPPERS,
  CLASS_X_90_PLUS,
  CLASS_X_SUBJECT_STATS,
  CLASS_X_TOPPERS,
  SCHOOL,
  SPORTS_LIST,
  STAFF_STATEMENTS_DOCS,
} from '../data/schoolData'
import facultyRaw from '../data/faculty.json'
import smcRaw from '../data/smc.json'
import { cn } from '../lib/utils'

interface FacultyMember {
  id: number
  name: string
  guardian: string
  qualification: string
  post: string
  category: string
}

interface SmcMember {
  id: number
  name: string
  guardian: string
  designation: string
  occupation: string
  address: string
  phone: string
}

const FACULTY_DATA = facultyRaw as FacultyMember[]
const SMC_DATA = smcRaw as SmcMember[]

const VIEWPORT_ONCE = { once: true, amount: 'some' as const }

const STRENGTH_LINKS = [
  {
    title: 'Organisational Structure',
    to: '/organisational-structure',
    eyebrow: 'Governance',
    desc: 'Meet the 11-member School Management Committee guiding MPS with integrity and CBSE transparency.',
    stat: '11 SMC Members',
    icon: Building2,
  },
  {
    title: 'Faculty & Staff',
    to: '/faculty',
    eyebrow: 'Educators',
    desc: 'Browse all 95 qualified teachers across Leadership, PGT, TGT, PRT, Computer Science, PE & Library.',
    stat: '95 Educators',
    icon: Users,
  },
  {
    title: 'Evaluation & Assessment',
    to: '/evaluation-and-assessment',
    eyebrow: 'Pedagogy',
    desc: 'Age-appropriate continuous evaluation from joyful Pre-Primary observation to CBSE Board readiness.',
    stat: '4 Learning Wings',
    icon: BookOpen,
  },
  {
    title: 'Board Results 2026',
    to: '/result',
    eyebrow: 'Excellence',
    desc: 'Celebrate Class X & XII toppers, subject-wise 90%+ analytics and all 57 high-achiever records.',
    stat: '98.4% Highest',
    icon: Trophy,
  },
  {
    title: 'Achievements',
    to: '/achievements',
    eyebrow: 'Honors',
    desc: 'Scholastic distinctions, vibrant Saturday activities, cultural showcases and state-level sports.',
    stat: 'Holistic Growth',
    icon: Award,
  },
  {
    title: 'Students & Discipline',
    to: '/students',
    eyebrow: 'Character',
    desc: 'Self-discipline, moral values, mutual respect and the living ethos of Light, Life and Love.',
    stat: 'Values First',
    icon: HeartHandshake,
  },
  {
    title: '52 Years of Legacy',
    to: '/legacy',
    eyebrow: '1974 – 2026',
    desc: 'Half a century of trust spanning Sarai Khwaja origins to generations of alumni families today.',
    stat: 'Est. 1974',
    icon: History,
  },
]

const FACULTY_CATEGORIES = [
  'All',
  'Leadership',
  'PGT',
  'TGT',
  'PRT',
  'Computer Science',
  'Physical Education',
  'Pre-Primary',
  'Library',
] as const

const CATEGORY_COLORS: Record<string, string> = {
  Leadership: '#6E2328',
  PGT: '#0F2E22',
  TGT: '#296B50',
  PRT: '#C89B3C',
  'Computer Science': '#1D4E3A',
  'Physical Education': '#8C3036',
  'Pre-Primary': '#DFB95E',
  Library: '#56665F',
}

function PdfDocCard({
  title,
  meta,
  url,
}: {
  title: string
  meta?: string
  url: string
}) {
  return (
    <div className="group flex flex-col justify-between gap-4 rounded-2xl border border-ivory-300 bg-ivory-50 p-5 shadow-sm transition-all hover:border-gold-500 hover:shadow-md">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-2.5 py-1 text-xs font-semibold text-forest-800">
            <BookOpen className="h-3.5 w-3.5 text-gold-600" />
            Official PDF
          </span>
          {meta && (
            <span className="font-mono-code text-xs font-semibold text-maroon-700">
              {meta}
            </span>
          )}
        </div>
        <h3 className="text-base font-semibold leading-snug text-ink-900">
          {title}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2 pt-1">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-forest-900 px-3.5 py-2 text-xs font-semibold text-ivory-50 transition-colors hover:bg-forest-700"
        >
          <Eye className="h-3.5 w-3.5" />
          View PDF
        </a>
        <a
          href={url}
          download
          className="inline-flex items-center gap-1.5 rounded-lg border border-ivory-300 bg-white px-3.5 py-2 text-xs font-semibold text-ink-700 transition-colors hover:border-gold-500 hover:text-forest-900"
        >
          <Download className="h-3.5 w-3.5" />
          Download
        </a>
      </div>
    </div>
  )
}

/* =========================================================================
   1. OUR STRENGTH HUB
   ========================================================================= */
export function OurStrengthPage() {
  const coreMetrics = [
    { value: `${SCHOOL.yearsOfExcellence}`, label: 'Years of Legacy', sub: 'Since 1974' },
    { value: '95', label: 'Qualified Educators', sub: 'Dedicated faculty' },
    { value: '98.4%', label: 'Class X Topper 2026', sub: '44 students ≥ 90%' },
    { value: '95.8%', label: 'Class XII Topper 2026', sub: '13 students ≥ 90%' },
    { value: '1:1.5', label: 'Teacher : Section Ratio', sub: 'Personal attention' },
    { value: '5,792', label: 'Sq. Mtrs. Campus', sub: 'Lush & pollution-free' },
  ]

  return (
    <div>
      <PageHero
        eyebrow="Our Strength"
        title="People, Principles & Proven Excellence"
        subtitle="For 52 years, Modern Public School, Sector 37, Faridabad has anchored academic rigour in human warmth, ethical leadership and a deeply committed faculty."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Strength' }]}
        image="./assets/images/campus-premises-wide.jpg"
        badge="CBSE Aff. 530780"
      />

      {/* Core Metrics Strip */}
      <section className="relative -mt-8 z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {coreMetrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="rounded-2xl border border-gold-400/35 bg-ivory-50 p-4 text-center shadow-lg shadow-forest-950/10"
            >
              <div className="font-display text-3xl font-bold text-forest-900 sm:text-4xl">
                {m.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-ink-700">
                {m.label}
              </div>
              <div className="mt-0.5 text-[11px] text-ink-500">{m.sub}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leadership Highlights */}
      <section className="surface-grain py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Visionary Stewardship"
            title="Guided by Experienced Educators"
            subtitle="Unlike commercially driven institutions, MPS is stewarded by lifelong educators dedicated to moral clarity, academic sincerity and accessible excellence."
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl border border-ivory-300 bg-forest-900 p-7 text-ivory-50 shadow-xl sm:p-9"
            >
              <div className="heritage-grid pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {SCHOOL.president.role}
                </span>
                <h3 className="mt-4 font-display text-3xl font-semibold text-ivory-50 sm:text-4xl">
                  {SCHOOL.president.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-gold-300">
                  {SCHOOL.president.background}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ivory-200 sm:text-base">
                  A retired teacher whose vision turned a modest neighbourhood initiative in Sarai
                  Khwaja into one of Faridabad’s most respected Senior Secondary schools. His
                  enduring focus remains simple: character before accolades, fairness for every
                  family, and timeless educational values.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-ivory-50/15 pt-5 text-xs text-ivory-200">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-gold-400" />
                    Serving Since 1974
                  </span>
                  <Link
                    to="/organisational-structure"
                    className="gold-link ml-auto inline-flex items-center gap-1.5 font-semibold text-gold-300"
                  >
                    View SMC Directory
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="relative overflow-hidden rounded-3xl border border-gold-400/40 bg-ivory-50 p-7 text-ink-900 shadow-xl sm:p-9"
            >
              <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-gold-100/70" />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-maroon-700">
                  <GraduationCap className="h-3.5 w-3.5" />
                  {SCHOOL.principal.role}
                </span>
                <h3 className="mt-4 font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
                  {SCHOOL.principal.name}
                </h3>
                <p className="mt-1 font-mono-code text-xs font-semibold text-ink-500">
                  Qualification: {SCHOOL.principal.qualification}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-700 sm:text-base">
                  Leading daily academic culture, faculty mentoring and CBSE compliance with
                  approachable stewardship. Under his principalship, MPS continues to pair
                  outstanding Class X and XII board results with disciplined, compassionate student
                  development and transparent parent communication.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-ivory-300 pt-5 text-xs text-ink-500">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-forest-600" />
                    Head of Institution
                  </span>
                  <Link
                    to="/faculty"
                    className="gold-link ml-auto inline-flex items-center gap-1.5 font-semibold text-forest-900"
                  >
                    Meet 95 Educators
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hub Card Grid */}
      <section className="bg-ivory-200/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Explore Our Pillars"
            title="Seven Foundations of the MPS Difference"
            subtitle="Navigate every dimension of our governance, faculty, pedagogy, student achievements and heritage."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STRENGTH_LINKS.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                >
                  <TiltCard3D className="h-full" maxTilt={6}>
                    <Link
                      to={item.to}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm transition-all hover:border-gold-500 hover:shadow-lg"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-400 transition-transform group-hover:scale-105">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="rounded-full bg-gold-100 px-2.5 py-1 text-[11px] font-semibold text-gold-600">
                            {item.stat}
                          </span>
                        </div>
                        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-maroon-700">
                          {item.eyebrow}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-forest-900">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-700">
                          {item.desc}
                        </p>
                      </div>
                      <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 transition-transform group-hover:translate-x-1">
                        Explore section
                        <ArrowRight className="h-4 w-4 text-gold-600" />
                      </div>
                    </Link>
                  </TiltCard3D>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Motto Band */}
      <section className="relative overflow-hidden bg-forest-950 py-16 text-ivory-50">
        <div className="heritage-grid pointer-events-none absolute inset-0 opacity-35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Institutional Motto"
            title={SCHOOL.tagline}
            subtitle="Three timeless ideals shaping every classroom, assembly and community partnership."
            align="center"
            light
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SCHOOL.motto.map((m) => (
              <div
                key={m.word}
                className="rounded-2xl border border-ivory-50/15 bg-forest-900/75 p-6 backdrop-blur-xs"
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-3xl font-semibold" style={{ color: m.color }}>
                    {m.word}
                  </h3>
                  <span className="font-mono-code text-xs text-ivory-200/75">
                    {m.sanskrit}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ivory-200">{m.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   2. ORGANISATIONAL STRUCTURE & SMC
   ========================================================================= */
export function OrganisationalStructurePage() {
  const pillars = [
    {
      title: 'Managing Committee',
      count: 'Society & Board Nominees',
      desc: 'Provides strategic direction, financial probity, policy oversight and infrastructure stewardship in alignment with Haryana Education Rules, 2003.',
    },
    {
      title: 'School Leadership',
      count: 'Principal & Admin Team',
      desc: 'Translates educational vision into everyday classroom excellence, staff mentoring, student welfare and smooth parent–school coordination.',
    },
    {
      title: 'Parent & Peer Voice',
      count: 'Parents & External Educators',
      desc: 'Includes parent representatives, internal teacher nominees, educators from other schools and CBSE board nominees for balanced governance.',
    },
  ]

  return (
    <div>
      <PageHero
        eyebrow="Our Strength · Governance"
        title="Organisational Structure & SMC"
        subtitle="A transparent, educator-led governance framework anchored by our duly constituted 11-member School Management Committee (SMC)."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Strength', to: '/our-strength' },
          { label: 'Organisational Structure' },
        ]}
        image="./assets/images/admin-entrance.jpg"
        badge="11 SMC Members"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Institutional Governance"
                title="Balanced Oversight for Every Learner"
                subtitle="Modern Public School operates as a collaborative academic institution where society elders, school leadership, teachers, parents and external educators work together in the best interest of children."
              />
              <p className="mt-4 text-sm leading-relaxed text-ink-700 sm:text-base">
                The School Management Committee (SMC) reviews academic standards, infrastructure
                safety, staffing adequacy, fee transparency and compliance with CBSE Affiliation
                Bye-Laws. Regular committee deliberations ensure policies stay student-centred,
                fiscally responsible and responsive to the evolving needs of families in Sector 37
                and surrounding Faridabad neighbourhoods.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-gold-400/40 bg-forest-900 p-6 text-ivory-50 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
                  Official Committee Documents
                </p>
                <div className="mt-4 space-y-3">
                  <a
                    href="./assets/docs/C3-school-management-committee2025.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-ivory-50/15 bg-forest-800/80 px-4 py-3 text-sm font-medium transition-colors hover:border-gold-400"
                  >
                    <span>School Management Committee (SMC) PDF</span>
                    <Download className="h-4 w-4 shrink-0 text-gold-400" />
                  </a>
                  <a
                    href="./assets/docs/C4-Parents-teachers-association2025.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-ivory-50/15 bg-forest-800/80 px-4 py-3 text-sm font-medium transition-colors hover:border-gold-400"
                  >
                    <span>Parents Teachers Association (PTA) PDF</span>
                    <Download className="h-4 w-4 shrink-0 text-gold-400" />
                  </a>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-ivory-200/85">
                  Published under CBSE Mandatory Public Disclosure (Section C: Results &
                  Academics).
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-maroon-700">
                  {p.count}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-forest-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* SMC Table */}
          <div className="mt-14">
            <SectionHeader
              eyebrow="Mandatory Disclosure Record"
              title="School Management Committee (SMC) — All 11 Members"
              subtitle="Official roster as submitted to CBSE, New Delhi under Affiliation No. 530780."
            />

            <div
              className="mps-table-wrap mt-6 shadow-sm"
              tabIndex={0}
              role="region"
              aria-label="School Management Committee members table"
            >
              <table className="mps-table mps-table-stack">
                <thead>
                  <tr>
                    <th scope="col">S.No.</th>
                    <th scope="col">Member Name</th>
                    <th scope="col">Father / Spouse</th>
                    <th scope="col">Designation</th>
                    <th scope="col">Occupation</th>
                    <th scope="col">Address</th>
                    <th scope="col">Phone</th>
                  </tr>
                </thead>
                <tbody>
                  {SMC_DATA.map((member) => (
                    <tr key={member.id}>
                      <td data-label="S.No." className="font-mono-code text-xs font-semibold text-ink-500">
                        {String(member.id).padStart(2, '0')}
                      </td>
                      <td data-label="Member Name" className="font-semibold text-forest-900">
                        {member.name}
                      </td>
                      <td data-label="Father / Spouse" className="text-ink-700">
                        {member.guardian}
                      </td>
                      <td data-label="Designation">
                        <span className="inline-block rounded-full bg-forest-50 px-2.5 py-0.5 text-xs font-semibold text-forest-800">
                          {member.designation}
                        </span>
                      </td>
                      <td data-label="Occupation" className="text-ink-700">
                        {member.occupation}
                      </td>
                      <td data-label="Address" className="text-xs leading-relaxed text-ink-500">
                        {member.address}
                      </td>
                      <td data-label="Phone" className="font-mono-code text-xs text-forest-900">
                        <a
                          href={`tel:+91${member.phone.replace(/\D/g, '')}`}
                          className="underline decoration-gold-500/60 underline-offset-2 hover:text-maroon-700"
                        >
                          {member.phone}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Privacy & Official Contact Note */}
            <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-gold-400/45 bg-gold-100/55 p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest-900" />
              <div className="text-xs leading-relaxed text-ink-700 sm:text-sm">
                <strong className="text-forest-900">Privacy & Official Contact Notice:</strong>{' '}
                SMC member details above are published strictly to comply with CBSE Mandatory Public
                Disclosure norms and official governance correspondence. For admissions, fee queries,
                parent appointments or student matters, please contact the{' '}
                <strong className="text-ink-900">Main School Reception</strong> directly at{' '}
                <a
                  href={`tel:${SCHOOL.phones[0].tel}`}
                  className="font-semibold text-forest-900 underline underline-offset-2"
                >
                  {SCHOOL.primaryPhone}
                </a>{' '}
                ({SCHOOL.receptionHours}) or email{' '}
                <a
                  href={`mailto:${SCHOOL.email}`}
                  className="font-semibold text-forest-900 underline underline-offset-2"
                >
                  {SCHOOL.email}
                </a>
                .
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   3. FACULTY & STAFF DIRECTORY (95 EDUCATORS)
   ========================================================================= */
export function FacultyPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('All')
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table')

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: FACULTY_DATA.length }
    for (const f of FACULTY_DATA) {
      counts[f.category] = (counts[f.category] || 0) + 1
    }
    return counts
  }, [])

  const chartData = useMemo(
    () =>
      FACULTY_CATEGORIES.filter((c) => c !== 'All' && (categoryCounts[c] || 0) > 0).map(
        (cat) => ({
          name: cat,
          value: categoryCounts[cat] || 0,
          color: CATEGORY_COLORS[cat] || '#296B50',
        }),
      ),
    [categoryCounts],
  )

  const filteredFaculty = useMemo(() => {
    const q = search.trim().toLowerCase()
    return FACULTY_DATA.filter((f) => {
      const catMatch = category === 'All' || f.category === category
      if (!catMatch) return false
      if (!q) return true
      return (
        f.name.toLowerCase().includes(q) ||
        f.post.toLowerCase().includes(q) ||
        f.qualification.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.guardian.toLowerCase().includes(q)
      )
    })
  }, [search, category])

  return (
    <div>
      <PageHero
        eyebrow="Our Strength · Educators"
        title="Faculty & Teaching Staff"
        subtitle="95 dedicated, qualified mentors nurturing intellectual curiosity, conceptual clarity and moral confidence from Pre-Nursery through Class XII."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Strength', to: '/our-strength' },
          { label: 'Faculty & Staff' },
        ]}
        image="./assets/images/lab-library.jpg"
        badge="95 Educators"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Narrative + Donut Breakdown */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Our Greatest Asset"
                title="Qualified Mentors Across Every Wing"
                subtitle="At MPS, teachers are lifelong learners trained to combine subject mastery with empathetic guidance."
              />
              <p className="mt-4 text-sm leading-relaxed text-ink-700 sm:text-base">
                Our faculty holds postgraduate, graduate, B.Ed., B.P.Ed., M.C.A., M.Tech. and
                M.Lib. qualifications across Humanities, Commerce, Sciences, Mathematics, Languages,
                Computer Science, Physical Education and Early Childhood Education.
              </p>
              <div className="mt-6 rounded-2xl border border-ivory-300 bg-ivory-50 p-4 text-xs leading-relaxed text-ink-500">
                <strong className="text-forest-900">Cadre Categorisation Note:</strong> Below is the
                detailed departmental view of all <strong className="text-ink-900">95 records</strong>{' '}
                from the faculty roster (separating Computer Science, PE, Pre-Primary and Library
                specialists for convenient filtering). Official CBSE Table D statements aggregate
                specialists into formal PGT / TGT / PRT cadres.
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-forest-900 p-3.5 text-ivory-50">
                  <div className="font-display text-3xl font-bold text-gold-400">95</div>
                  <div className="text-xs text-ivory-200">Total Educators Listed</div>
                </div>
                <div className="rounded-xl border border-gold-400/40 bg-gold-100/60 p-3.5 text-forest-900">
                  <div className="font-display text-3xl font-bold">1:1.5</div>
                  <div className="text-xs text-ink-700">Teacher : Section Ratio</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-ivory-300 bg-ivory-50 p-5 shadow-md sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ivory-200">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-forest-900">
                      Faculty Wing Distribution
                    </h3>
                    <p className="text-xs text-ink-500">
                      Click any slice or legend item to filter the directory below
                    </p>
                  </div>
                  <span className="rounded-full bg-forest-50 px-3 py-1 font-mono-code text-xs font-semibold text-forest-800">
                    N = {FACULTY_DATA.length}
                  </span>
                </div>

                <div className="mt-5 grid gap-6 sm:grid-cols-12 sm:items-center">
                  <div className="h-[260px] w-full sm:col-span-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={62}
                          outerRadius={102}
                          paddingAngle={2}
                          stroke="#fdfbf7"
                          strokeWidth={2}
                          onClick={(entry) => {
                            if (entry && entry.name) {
                              setCategory((prev) =>
                                prev === entry.name ? 'All' : String(entry.name),
                              )
                            }
                          }}
                          className="cursor-pointer outline-none"
                        >
                          {chartData.map((entry) => (
                            <Cell
                              key={entry.name}
                              fill={entry.color}
                              opacity={category === 'All' || category === entry.name ? 1 : 0.35}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value: number, name: string) => [
                            `${value} educators (${((value / FACULTY_DATA.length) * 100).toFixed(1)}%)`,
                            name,
                          ]}
                          contentStyle={{
                            borderRadius: '12px',
                            border: '1px solid #e4dccb',
                            background: '#fdfbf7',
                            fontSize: '12px',
                            color: '#16211c',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:col-span-6">
                    {chartData.map((d) => {
                      const active = category === d.name
                      return (
                        <button
                          key={d.name}
                          type="button"
                          onClick={() =>
                            setCategory((prev) => (prev === d.name ? 'All' : d.name))
                          }
                          aria-pressed={active}
                          className={cn(
                            'flex items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left text-xs transition-all',
                            active
                              ? 'border-gold-500 bg-forest-900 text-ivory-50 shadow-sm'
                              : 'border-ivory-200 bg-white text-ink-700 hover:border-forest-600',
                          )}
                        >
                          <span className="flex items-center gap-2 font-semibold">
                            <span
                              className="h-3 w-3 shrink-0 rounded-full"
                              style={{ backgroundColor: d.color }}
                            />
                            {d.name}
                          </span>
                          <span className={cn('font-mono-code font-semibold', active ? 'text-gold-300' : 'text-forest-900')}>
                            {d.value}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Directory */}
          <div className="mt-14">
            <div className="flex flex-col gap-4 rounded-3xl border border-ivory-300 bg-ivory-50 p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name, post or qualification..."
                    aria-label="Search faculty directory"
                    className="w-full rounded-xl border border-ivory-300 bg-white py-2.5 pl-10 pr-9 text-sm text-ink-900 placeholder:text-ink-500/70 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-gold-400/40"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      aria-label="Clear faculty search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-500 hover:bg-ivory-200"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <p
                    className="text-xs font-medium text-ink-500"
                    aria-live="polite"
                  >
                    Showing <strong className="text-forest-900">{filteredFaculty.length}</strong> of{' '}
                    {FACULTY_DATA.length} educators
                  </p>
                  <div className="inline-flex rounded-xl border border-ivory-300 bg-ivory-200/70 p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode('table')}
                      aria-pressed={viewMode === 'table'}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors',
                        viewMode === 'table'
                          ? 'bg-forest-900 text-ivory-50'
                          : 'text-ink-700 hover:text-forest-900',
                      )}
                    >
                      <Table2 className="h-3.5 w-3.5" />
                      Table
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('cards')}
                      aria-pressed={viewMode === 'cards'}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors',
                        viewMode === 'cards'
                          ? 'bg-forest-900 text-ivory-50'
                          : 'text-ink-700 hover:text-forest-900',
                      )}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" />
                      Cards
                    </button>
                  </div>
                </div>
              </div>

              {/* Filter Pills */}
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter faculty by category"
              >
                {FACULTY_CATEGORIES.map((cat) => {
                  const active = category === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      aria-pressed={active}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                        active
                          ? 'border-forest-900 bg-forest-900 text-ivory-50 shadow-sm'
                          : 'border-ivory-300 bg-white text-ink-700 hover:border-gold-500 hover:text-forest-900',
                      )}
                    >
                      <span>{cat}</span>
                      <span
                        className={cn(
                          'rounded-full px-1.5 py-0.5 font-mono-code text-[10px]',
                          active ? 'bg-gold-500/25 text-gold-300' : 'bg-ivory-200 text-ink-500',
                        )}
                      >
                        {categoryCounts[cat] || 0}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {filteredFaculty.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-ivory-300 bg-ivory-50 p-10 text-center">
                <p className="font-display text-2xl text-forest-900">
                  No educators match your search
                </p>
                <p className="mt-1 text-sm text-ink-500">
                  Try clearing the search query or selecting a different category filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('')
                    setCategory('All')
                  }}
                  className="mt-4 rounded-xl bg-forest-900 px-4 py-2 text-xs font-semibold text-ivory-50 hover:bg-forest-700"
                >
                  Reset Filters
                </button>
              </div>
            ) : viewMode === 'table' ? (
              <div
                className="mps-table-wrap mt-6 shadow-sm"
                tabIndex={0}
                role="region"
                aria-label="Complete faculty directory table"
              >
                <table className="mps-table mps-table-stack">
                  <thead>
                    <tr>
                      <th scope="col">ID</th>
                      <th scope="col">Educator Name</th>
                      <th scope="col">Designation / Post</th>
                      <th scope="col">Category</th>
                      <th scope="col">Qualification</th>
                      <th scope="col">Father / Spouse</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFaculty.map((f) => (
                      <tr key={f.id}>
                        <td data-label="ID" className="font-mono-code text-xs text-ink-500">
                          {String(f.id).padStart(2, '0')}
                        </td>
                        <td data-label="Educator Name" className="font-semibold text-forest-900">
                          {f.name}
                        </td>
                        <td data-label="Designation / Post" className="text-ink-700">
                          {f.post}
                        </td>
                        <td data-label="Category">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold text-white"
                            style={{
                              backgroundColor: CATEGORY_COLORS[f.category] || '#296B50',
                            }}
                          >
                            {f.category}
                          </span>
                        </td>
                        <td data-label="Qualification" className="font-mono-code text-xs text-ink-700">
                          {f.qualification}
                        </td>
                        <td data-label="Father / Spouse" className="text-xs text-ink-500">
                          {f.guardian}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredFaculty.map((f) => (
                  <div
                    key={f.id}
                    className="rounded-2xl border border-ivory-300 bg-ivory-50 p-5 shadow-sm transition-all hover:border-gold-500 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                        style={{
                          backgroundColor: CATEGORY_COLORS[f.category] || '#296B50',
                        }}
                      >
                        {f.category}
                      </span>
                      <span className="font-mono-code text-[11px] text-ink-500">
                        #{String(f.id).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-forest-900">
                      {f.name}
                    </h3>
                    <p className="text-sm font-medium text-maroon-700">{f.post}</p>
                    <div className="mt-3 flex flex-col gap-1 border-t border-ivory-200 pt-3 text-xs text-ink-500">
                      <span>
                        <strong className="text-ink-900">Qualification:</strong>{' '}
                        <span className="font-mono-code">{f.qualification}</span>
                      </span>
                      <span>
                        <strong className="text-ink-900">C/o:</strong> {f.guardian}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Official Staff Statement PDFs */}
          <div className="mt-16">
            <SectionHeader
              eyebrow="CBSE Disclosure Downloads"
              title="Official Teaching Staff Statements (2026)"
              subtitle="Download the school-certified faculty rosters filed under Mandatory Public Disclosure."
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STAFF_STATEMENTS_DOCS.map((doc) => (
                <PdfDocCard
                  key={doc.url}
                  title={doc.title}
                  meta={doc.count}
                  url={doc.url}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   4. EVALUATION & ASSESSMENT
   ========================================================================= */
export function EvaluationPage() {
  const wings = [
    {
      stage: 'Stage 01',
      wing: 'Pre-Primary Wing',
      classes: 'Pre-Nursery · LKG · UKG',
      tone: 'bg-gold-100/70 border-gold-400/50',
      badge: 'No Formal Exams',
      summary:
        'A joyful, stress-free observation framework designed to protect early childhood wonder while nurturing foundational readiness.',
      points: [
        'Continuous informal observation across speech, motor skills, social interaction and creative expression.',
        'Play-way activities, storytelling, picture reading, rhymes and hands-on sensory tasks.',
        'Regular qualitative feedback shared warmly with parents during PTMs.',
      ],
    },
    {
      stage: 'Stage 02',
      wing: 'Primary Wing',
      classes: 'Classes I – V',
      tone: 'bg-forest-50 border-forest-600/30',
      badge: 'Skill & Habit Focus',
      summary:
        'Building strong literacy, numeracy, curiosity and neat study habits through continuous formative checks and encouraging feedback.',
      points: [
        'Periodic class worksheets, oral recitation, dictation and hands-on activity assessments.',
        'Ongoing notebook upkeep, reading corner participation and project-based learning.',
        'Balanced term evaluations focused on conceptual understanding rather than rote memorization.',
      ],
    },
    {
      stage: 'Stage 03',
      wing: 'Middle Wing',
      classes: 'Classes VI – VIII',
      tone: 'bg-ivory-50 border-ivory-300',
      badge: 'Structured CCE Pattern',
      summary:
        'Bridging foundational skills to subject-depth through periodic tests, practical lab exposure and structured term examinations.',
      points: [
        'Periodic Assessments combining pen-paper tests, notebook maintenance and subject enrichment.',
        'Science & Mathematics lab activities cultivating observation, reasoning and precision.',
        'Co-scholastic grading across Work Education, Art, Health & Physical Education and Discipline.',
      ],
    },
    {
      stage: 'Stage 04',
      wing: 'Secondary & Senior Secondary',
      classes: 'Classes IX – XII',
      tone: 'bg-maroon-100/55 border-maroon-600/25',
      badge: 'CBSE Board Aligned',
      summary:
        'Comprehensive preparation strictly aligned with CBSE curriculum guidelines, internal assessment rubrics and board examination standards.',
      points: [
        'Periodic Tests, Multiple Assessments, Portfolio submissions and Subject Enrichment Activities.',
        'Practical examinations, project files and viva voce guidance for Arts & Commerce streams.',
        'Pre-Board rehearsals, targeted remediation and individual doubt-clearing prior to Board exams.',
      ],
    },
  ]

  const pillars = [
    {
      title: 'Formative Checks',
      desc: 'Frequent low-stakes classwork, quizzes and oral checks catch learning gaps early.',
    },
    {
      title: 'Subject Enrichment',
      desc: 'Lab work, ASL, map practice and project tasks connect textbook concepts to life.',
    },
    {
      title: 'Portfolio & Notebooks',
      desc: 'Rewards consistency, neat presentation, punctuality and gradual student progress.',
    },
    {
      title: 'Co-Scholastic Values',
      desc: 'Physical education, arts, teamwork and moral discipline carry equal institutional pride.',
    },
  ]

  const testNotice = ANNOUNCEMENTS.find((a) => a.id === 'test')
  const ptmNotice = ANNOUNCEMENTS.find((a) => a.id === 'ptm')

  return (
    <div>
      <PageHero
        eyebrow="Our Strength · Pedagogy"
        title="Evaluation & Assessment"
        subtitle="Assessment at Modern Public School encourages curiosity, steady improvement and genuine comprehension — never fear or rote pressure."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Strength', to: '/our-strength' },
          { label: 'Evaluation & Assessment' },
        ]}
        image="./assets/images/preprimary-class-2.jpg"
        badge="CBSE Aligned"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Wing-by-Wing Progression"
            title="A Thoughtful Assessment Ladder"
            subtitle="Every stage of childhood demands a distinct balance of encouragement, structure and academic challenge."
            align="center"
          />

          <div className="mt-12 space-y-6">
            {wings.map((w, idx) => (
              <motion.article
                key={w.wing}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={cn(
                  'rounded-3xl border p-6 shadow-sm sm:p-8',
                  w.tone,
                )}
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-maroon-700">
                        {w.stage}
                      </span>
                      <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-forest-900 border border-ivory-300">
                        {w.badge}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-forest-900">
                      {w.wing}
                    </h3>
                    <p className="mt-1 font-mono-code text-xs font-semibold text-forest-700">
                      {w.classes}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-700">
                      {w.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-7">
                    <ul className="space-y-3 rounded-2xl border border-white/80 bg-white/80 p-5">
                      {w.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm text-ink-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* 4 Pillars */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-ivory-300 bg-ivory-50 p-5 shadow-sm"
              >
                <Layers className="h-5 w-5 text-gold-600" />
                <h3 className="mt-3 font-display text-2xl font-semibold text-forest-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Notices & Links */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-forest-900 p-7 text-ivory-50 shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
                Academic Schedule Updates
              </p>
              <div className="mt-4 space-y-4">
                {testNotice && (
                  <div className="rounded-xl border border-ivory-50/15 bg-forest-800/75 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-semibold text-ivory-50">{testNotice.title}</h4>
                      <span className="font-mono-code text-[11px] text-gold-300">
                        {testNotice.date}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ivory-200">{testNotice.detail}</p>
                  </div>
                )}
                {ptmNotice && (
                  <div className="rounded-xl border border-ivory-50/15 bg-forest-800/75 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-semibold text-ivory-50">{ptmNotice.title}</h4>
                      <span className="font-mono-code text-[11px] text-gold-300">
                        {ptmNotice.date}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ivory-200">{ptmNotice.detail}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-gold-400/45 bg-ivory-50 p-7 shadow-sm">
              <div>
                <Calendar className="h-7 w-7 text-maroon-700" />
                <h3 className="mt-3 font-display text-3xl font-semibold text-forest-900">
                  Academic Calendar & Results
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">
                  Review our official annual academic calendar or explore how consistent evaluation
                  translates into our 2026 CBSE Class X and Class XII board results.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="./assets/docs/C2-Annual-Calender2025.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-4 py-2.5 text-sm font-semibold text-ivory-50 transition-colors hover:bg-forest-700"
                >
                  <Download className="h-4 w-4 text-gold-400" />
                  Annual Calendar PDF
                </a>
                <Link
                  to="/result"
                  className="inline-flex items-center gap-2 rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-sm font-semibold text-forest-900 transition-colors hover:border-gold-500"
                >
                  View 2026 Results
                  <ArrowRight className="h-4 w-4 text-gold-600" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   5. BOARD RESULTS 2026
   ========================================================================= */
export function ResultsPage() {
  const [activeClass, setActiveClass] = useState<'X' | 'XII'>('X')
  const [search, setSearch] = useState('')
  const [posterOpen, setPosterOpen] = useState(false)

  const toppers = activeClass === 'X' ? CLASS_X_TOPPERS : CLASS_XII_TOPPERS
  const subjectStats = activeClass === 'X' ? CLASS_X_SUBJECT_STATS : CLASS_XII_SUBJECT_STATS
  const allNinetyPlus = activeClass === 'X' ? CLASS_X_90_PLUS : CLASS_XII_90_PLUS

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return allNinetyPlus
    return allNinetyPlus.filter(
      (s) => s.name.toLowerCase().includes(q) || String(s.pct).includes(q),
    )
  }, [allNinetyPlus, search])

  // Podium order: Rank 2 left, Rank 1 elevated center, Rank 3 right
  const podiumOrder = [toppers[1], toppers[0], toppers[2]]

  const posterItems = [
    {
      src: './assets/images/toppers-2026-banner.jpg',
      title: 'MPS Sector 37 — Official 2026 CBSE Board Results Poster',
      caption: 'Celebrating Class X & XII achievers, 90%+ merit scholars and subject distinctions.',
    },
  ]

  return (
    <div>
      <PageHero
        eyebrow="Our Strength · Board Results 2026"
        title="Academic Excellence in Numbers"
        subtitle="Saluting our CBSE Class X and Class XII toppers, 57 students scoring 90% and above, and hundreds of subject-wise distinctions."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Strength', to: '/our-strength' },
          { label: 'Board Results 2026' },
        ]}
        image="./assets/images/hero-campus.jpg"
        badge="Session 2026"
      />

      {/* Summary Bar */}
      <section className="relative -mt-8 z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'Class X Highest', val: '98.4%', sub: 'Aniket Kushwaha' },
            { label: 'Class X (90%+)', val: `${CLASS_X_90_PLUS.length}`, sub: 'Merit Scholars' },
            { label: 'Class XII Highest', val: '95.8%', sub: 'Vanshika Sinha' },
            { label: 'Class XII (90%+)', val: `${CLASS_XII_90_PLUS.length}`, sub: 'Merit Scholars' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-gold-400/40 bg-ivory-50 p-4 text-center shadow-lg shadow-forest-950/10"
            >
              <div className="font-display text-3xl font-bold text-forest-900 sm:text-4xl">
                {stat.val}
              </div>
              <div className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-maroon-700">
                {stat.label}
              </div>
              <div className="mt-0.5 text-[11px] text-ink-500">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Class Toggle Tabs */}
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div
              role="tablist"
              aria-label="Select board examination class"
              className="inline-flex rounded-2xl border border-ivory-300 bg-ivory-200/80 p-1.5 shadow-inner"
            >
              {(['X', 'XII'] as const).map((cls) => {
                const selected = activeClass === cls
                return (
                  <button
                    key={cls}
                    type="button"
                    role="tab"
                    id={`tab-class-${cls}`}
                    aria-selected={selected}
                    aria-controls={`panel-class-${cls}`}
                    onClick={() => {
                      setActiveClass(cls)
                      setSearch('')
                    }}
                    className={cn(
                      'relative rounded-xl px-6 py-2.5 text-sm font-semibold transition-all',
                      selected
                        ? 'bg-forest-900 text-ivory-50 shadow-md'
                        : 'text-ink-700 hover:text-forest-900',
                    )}
                  >
                    Class {cls} Results ({cls === 'X' ? CLASS_X_90_PLUS.length : CLASS_XII_90_PLUS.length} ≥ 90%)
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setPosterOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-gold-500 bg-gold-100/70 px-4 py-2.5 text-xs font-semibold text-forest-900 transition-colors hover:bg-gold-100"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                View Official Poster
              </button>
              <a
                href="./assets/docs/Last-three-year-result-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-4 py-2.5 text-xs font-semibold text-ivory-50 transition-colors hover:bg-forest-700"
              >
                <Download className="h-3.5 w-3.5 text-gold-400" />
                3-Year Result PDF
              </a>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeClass}
              id={`panel-class-${activeClass}`}
              role="tabpanel"
              aria-labelledby={`tab-class-${activeClass}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Topper Podium Medallions */}
              <div className="mt-12 rounded-3xl border border-ivory-300 bg-forest-950 p-6 text-ivory-50 shadow-xl sm:p-10">
                <div className="heritage-grid pointer-events-none hidden" aria-hidden="true" />
                <div className="text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold-300">
                    <Trophy className="h-3.5 w-3.5" />
                    School Toppers · Class {activeClass}
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-ivory-50 sm:text-4xl">
                    Top Three Merit Medallists
                  </h2>
                </div>

                <div className="mt-10 grid items-end gap-6 md:grid-cols-3">
                  {podiumOrder.map((topper) => {
                    const isFirst = topper.rank === 1
                    const isSecond = topper.rank === 2
                    const ringColor = isFirst
                      ? 'border-gold-400 shadow-[0_0_32px_rgba(223,185,94,0.3)]'
                      : isSecond
                        ? 'border-ivory-200/80'
                        : 'border-maroon-600'
                    const badgeBg = isFirst
                      ? 'bg-gold-500 text-forest-950'
                      : isSecond
                        ? 'bg-ivory-200 text-forest-950'
                        : 'bg-maroon-600 text-ivory-50'
                    return (
                      <div
                        key={topper.name}
                        className={cn(
                          'flex flex-col items-center rounded-3xl border border-ivory-50/10 bg-forest-900/75 p-6 text-center backdrop-blur-xs',
                          isFirst && 'md:-translate-y-4 md:border-gold-400/40 md:bg-forest-900',
                        )}
                      >
                        <div className="relative">
                          <div
                            className={cn(
                              'overflow-hidden rounded-full border-4 bg-forest-800',
                              isFirst ? 'h-36 w-36 sm:h-40 sm:w-40' : 'h-28 w-28 sm:h-32 sm:w-32',
                              ringColor,
                            )}
                          >
                            <img
                              src={topper.image}
                              alt={`${topper.name}, Class ${activeClass} Rank ${topper.rank} with ${topper.pct}%`}
                              className="h-full w-full object-cover object-top"
                              loading="lazy"
                            />
                          </div>
                          <span
                            className={cn(
                              'absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-bold shadow-md',
                              badgeBg,
                            )}
                          >
                            <Medal className="h-3.5 w-3.5" />
                            Rank {topper.rank}
                          </span>
                        </div>
                        <h3 className="mt-5 font-display text-2xl font-semibold text-ivory-50 sm:text-3xl">
                          {topper.name}
                        </h3>
                        <p className="mt-1 font-display text-4xl font-bold text-gold-400">
                          {topper.pct.toFixed(1)}%
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-widest text-ivory-200/75">
                          {topper.stream} · CBSE 2026
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Subject-wise Grouped BarChart */}
              <div className="mt-12 rounded-3xl border border-ivory-300 bg-ivory-50 p-5 shadow-sm sm:p-8">
                <SectionHeader
                  eyebrow={`Class ${activeClass} Subject Analytics`}
                  title="90%+ & 95%+ Score Distribution by Subject"
                  subtitle="Number of students achieving distinction thresholds across core subjects in the 2026 CBSE Board Examinations."
                />
                <div className="mt-6 h-[320px] w-full sm:h-[360px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={subjectStats}
                      margin={{ top: 12, right: 16, left: -12, bottom: 8 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e4dccb" vertical={false} />
                      <XAxis
                        dataKey="subject"
                        tick={{ fill: '#33423b', fontSize: 12, fontWeight: 600 }}
                        axisLine={{ stroke: '#e4dccb' }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: '#56665f', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        allowDecimals={false}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: '12px',
                          border: '1px solid #e4dccb',
                          background: '#fdfbf7',
                          fontSize: '12px',
                          color: '#16211c',
                        }}
                      />
                      <Legend
                        wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
                      />
                      <Bar
                        dataKey="above90"
                        name="90% & Above"
                        fill="#0F2E22"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={36}
                      />
                      <Bar
                        dataKey="above95"
                        name="95% & Above"
                        fill="#C89B3C"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={36}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Searchable Merit Roll */}
              <div className="mt-12">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <SectionHeader
                    eyebrow="Complete Merit Roll"
                    title={`All ${allNinetyPlus.length} Class ${activeClass} Students Scoring 90%+`}
                    subtitle="Every student listed below achieved an aggregate of 90.0% or higher in the 2026 CBSE Board Examinations."
                  />
                  <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Filter student name or %..."
                      aria-label={`Search Class ${activeClass} 90 percent and above merit list`}
                      className="w-full rounded-xl border border-ivory-300 bg-white py-2.5 pl-10 pr-8 text-sm focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-gold-400/40"
                    />
                    {search && (
                      <button
                        type="button"
                        onClick={() => setSearch('')}
                        aria-label="Clear merit list search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-ink-500 hover:bg-ivory-200"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-xs text-ink-500" aria-live="polite">
                  Showing <strong className="text-forest-900">{filteredStudents.length}</strong> of{' '}
                  {allNinetyPlus.length} merit scholars
                </p>

                <div
                  className="mps-table-wrap mt-4 shadow-sm"
                  tabIndex={0}
                  role="region"
                  aria-label={`Class ${activeClass} 90% and above merit roll`}
                >
                  <table className="mps-table mps-table-stack">
                    <thead>
                      <tr>
                        <th scope="col">Pos.</th>
                        <th scope="col">Student Name</th>
                        <th scope="col">Aggregate %</th>
                        <th scope="col">Distinction Band</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map((s) => {
                        const globalIndex = allNinetyPlus.indexOf(s) + 1
                        const is95Plus = s.pct >= 95
                        return (
                          <tr key={`${s.name}-${s.pct}`}>
                            <td data-label="Pos." className="font-mono-code text-xs font-semibold text-ink-500">
                              #{String(globalIndex).padStart(2, '0')}
                            </td>
                            <td data-label="Student Name" className="font-semibold text-forest-900">
                              {s.name}
                            </td>
                            <td data-label="Aggregate %">
                              <div className="flex items-center justify-end gap-3 sm:justify-start">
                                <span className="font-mono-code text-sm font-bold text-forest-900">
                                  {s.pct.toFixed(1)}%
                                </span>
                                <div className="hidden h-2 w-28 overflow-hidden rounded-full bg-ivory-200 sm:block">
                                  <div
                                    className={cn(
                                      'h-full rounded-full',
                                      is95Plus ? 'bg-gold-500' : 'bg-forest-700',
                                    )}
                                    style={{ width: `${Math.min(100, (s.pct - 85) * 6.6)}%` }}
                                  />
                                </div>
                              </div>
                            </td>
                            <td data-label="Distinction Band">
                              <span
                                className={cn(
                                  'inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold',
                                  is95Plus
                                    ? 'bg-gold-100 text-gold-600'
                                    : 'bg-forest-50 text-forest-800',
                                )}
                              >
                                {is95Plus ? '95%+ Scholar' : '90%+ Distinction'}
                              </span>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Official Results Poster Preview */}
          <div className="mt-14 overflow-hidden rounded-3xl border border-gold-400/45 bg-ivory-50 shadow-md">
            <div className="grid gap-6 p-6 md:grid-cols-12 md:items-center sm:p-8">
              <div className="md:col-span-5">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon-700">
                  Official Result Banner
                </span>
                <h3 className="mt-2 font-display text-3xl font-semibold text-forest-900">
                  2026 Board Merit Showcase Poster
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">
                  Inspect the school’s official published results poster in full resolution or
                  download the certified three-year comparative statement PDF submitted to CBSE.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setPosterOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-4 py-2.5 text-xs font-semibold text-ivory-50 hover:bg-forest-700"
                  >
                    <Maximize2 className="h-3.5 w-3.5 text-gold-400" />
                    Enlarge Poster
                  </button>
                  <a
                    href="./assets/docs/Last-three-year-result-2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-xs font-semibold text-forest-900 hover:border-gold-500"
                  >
                    <Download className="h-3.5 w-3.5 text-gold-600" />
                    Download PDF
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPosterOpen(true)}
                className="group relative overflow-hidden rounded-2xl border border-ivory-300 md:col-span-7"
                aria-label="Open official 2026 board results poster in lightbox"
              >
                <img
                  src="./assets/images/toppers-2026-banner.jpg"
                  alt="Official 2026 CBSE Board Results Banner of Modern Public School Sector 37"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-forest-950/85 px-3 py-1 text-xs font-semibold text-gold-300 backdrop-blur-xs">
                  <Maximize2 className="h-3.5 w-3.5" />
                  Tap to Zoom
                </span>
              </button>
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
   6. ACHIEVEMENTS
   ========================================================================= */
export function AchievementsPage() {
  const scholasticHighlights = [
    {
      title: '98.4% Class X Topper',
      metric: '44 Students ≥ 90%',
      desc: 'Led by Aniket Kushwaha (98.4%), Utkarsh Garg (97.0%) and Saanvi Pandey (96.8%) in the 2026 CBSE Class X Examinations.',
    },
    {
      title: '95.8% Class XII Topper',
      metric: '13 Students ≥ 90%',
      desc: 'Led by Vanshika Sinha (95.8%), Priyanshi (94.8%) and Princy (94.6%) across Senior Secondary streams.',
    },
    {
      title: 'Subject Mastery Milestones',
      metric: '99 English · 82 IT (90%+)',
      desc: 'Class X alone recorded 99 scores of 90%+ in English and 82 in IT, alongside 32 English and 21 Accounts 90%+ in Class XII.',
    },
  ]

  const saturdayActivities = [
    'Inter-House Debates, Elocution & Extempore',
    'General Knowledge & Subject Quizzes',
    'Drawing, Painting, Craft & Best-out-of-Waste',
    'Classical, Folk & Contemporary Dance & Music',
    'Rangoli, Poster Making & Calligraphy Competitions',
    'Cultural Assemblies — Tulsi Pujan Diwas & Winter Festivities',
  ]

  return (
    <div>
      <PageHero
        eyebrow="Our Strength · Honors"
        title="Scholastic & Co-Scholastic Achievements"
        subtitle="True excellence thrives where rigorous academics meet creative expression, spirited sportsmanship and community pride."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Strength', to: '/our-strength' },
          { label: 'Achievements' },
        ]}
        image="./assets/gallery/dsc00265.jpg"
        badge="Holistic Excellence"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Scholastic Distinction"
            title="Consistent Board Examination Honours"
            subtitle="Year after year, MPS students bring pride to their families and teachers through disciplined study and steady mentoring."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {scholasticHighlights.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-600">
                    <Trophy className="h-3.5 w-3.5" />
                    {item.metric}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-semibold text-forest-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{item.desc}</p>
                </div>
                <Link
                  to="/result"
                  className="gold-link mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-forest-900"
                >
                  Inspect 2026 Analytics
                  <ArrowRight className="h-4 w-4 text-gold-600" />
                </Link>
              </div>
            ))}
          </div>

          {/* Co-Scholastic & Saturday Activities */}
          <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Beyond the Textbook"
                title="Co-Scholastic & Saturday Activities"
                subtitle="Every weekend calendar balances academics with creative confidence, public speaking, arts and cultural harmony."
              />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {saturdayActivities.map((act) => (
                  <li
                    key={act}
                    className="flex items-start gap-2.5 rounded-xl border border-ivory-300 bg-ivory-50 p-3.5 text-sm text-ink-700 shadow-xs"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-5 py-2.5 text-sm font-semibold text-ivory-50 hover:bg-forest-700"
                >
                  Browse Event Photo Gallery
                  <ArrowRight className="h-4 w-4 text-gold-400" />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <img
                src="./assets/gallery/dsc00233.jpg"
                alt="Cultural dance ensemble performing on stage at Modern Public School"
                className="aspect-[4/5] w-full rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src="./assets/gallery/dsc00300.jpg"
                alt="Tulsi Pujan Diwas and New Year celebration at MPS auditorium"
                className="mt-6 aspect-[4/5] w-full rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
          </div>

          {/* Sports State / National Representation */}
          <div className="mt-16 rounded-3xl bg-forest-950 p-7 text-ivory-50 shadow-xl sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-300">
                  <Medal className="h-3.5 w-3.5" />
                  Sports & Athletics
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                  District, State & National Sporting Spirit
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ivory-200 sm:text-base">
                  With dedicated Physical Education coaching across ten active disciplines, MPS
                  students regularly participate in inter-school, district, state and national-level
                  competitions — building stamina, teamwork and resilient sportsmanship.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SPORTS_LIST.map((sport) => (
                    <span
                      key={sport}
                      className="rounded-full border border-gold-400/30 bg-forest-900 px-3 py-1 text-xs font-medium text-ivory-100"
                    >
                      {sport}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-gold-400/35 bg-forest-900/90 p-6 lg:col-span-5">
                <p className="font-mono-code text-xs uppercase tracking-wider text-gold-300">
                  Annual Highlight · 2026
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ivory-50">
                  Annual Sports Day Celebrations
                </h3>
                <p className="mt-2 text-sm text-ivory-200">
                  Held from <strong className="text-gold-300">3rd December 2026 (Thursday)</strong>{' '}
                  to <strong className="text-gold-300">5th December 2026 (Saturday)</strong> — uniting
                  track races, team finals and marching displays.
                </p>
                <Link
                  to="/games-and-sports"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-forest-950 transition-colors hover:bg-gold-400"
                >
                  Explore Games & Sports
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   7. STUDENTS & DISCIPLINE
   ========================================================================= */
export function StudentsPage() {
  const ethosPillars = [
    {
      title: 'Self-Discipline & Punctuality',
      desc: 'True discipline grows from within — arriving prepared, managing time wisely, respecting school schedules and taking ownership of homework and conduct.',
    },
    {
      title: 'Moral Values & Integrity',
      desc: 'Honesty in examinations, truthfulness in speech, humility in victory and grace in setbacks guide every student beyond classroom walls.',
    },
    {
      title: 'Empathy & Universal Brotherhood',
      desc: 'Rooted in Vasudhaiva Kutumbakam, our campus celebrates kindness across backgrounds, welcoming every learner as part of one extended family.',
    },
    {
      title: 'Cleanliness & Eco-Stewardship',
      desc: 'Students care for their lush green Sector 37 campus, conserving water, keeping corridors spotless and honouring shared spaces.',
    },
  ]

  const expectations = [
    'Greeting teachers, staff and elders warmly with courtesy and gratitude.',
    'Wearing neat, complete school uniform and maintaining personal hygiene daily.',
    'Respecting library books, lab apparatus, smart boards and campus greenery.',
    'Supporting classmates thoughtfully — zero tolerance for bullying or disrespect.',
    'Participating wholeheartedly in morning assembly, sports and Saturday activities.',
    'Balancing academic ambition with curiosity, sports, art and joyful friendship.',
  ]

  return (
    <div>
      <PageHero
        eyebrow="Our Strength · Student Ethos"
        title="Students, Values & Self-Discipline"
        subtitle="We believe a school’s proudest achievement is not merely the marks printed on a certificate, but the integrity and kindness carried into life."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Strength', to: '/our-strength' },
          { label: 'Students & Discipline' },
        ]}
        image="./assets/gallery/dsc00251.jpg"
        badge="Light · Life · Love"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Character Editorial"
                title="Shaping Confident, Grounded Young Citizens"
                subtitle="At Modern Public School, discipline is never harshness — it is calm self-mastery cultivated through warmth, clear routines and role-modelling."
              />
              <p className="mt-4 text-sm leading-relaxed text-ink-700 sm:text-base">
                Every school morning begins with quiet reflection, prayer and thought-provoking
                student assemblies. Across twelve formative years, learners discover how to listen
                patiently, express ideas respectfully, shoulder leadership roles and contribute
                positively to society.
              </p>
              <blockquote className="mt-6 rounded-2xl border-l-4 border-gold-500 bg-ivory-50 p-5 font-display text-2xl italic leading-snug text-forest-900 shadow-xs">
                “Education is not merely preparing to earn a living; it is learning to live with
                light, understanding, patience and universal love.”
              </blockquote>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <img
                src="./assets/gallery/dsc00264.jpg"
                alt="Students singing together in harmonious chorus at Modern Public School"
                className="aspect-[3/4] w-full rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src="./assets/gallery/dsc00279.jpg"
                alt="Confident young performer expressing cultural talent on stage"
                className="mt-8 aspect-[3/4] w-full rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2">
            {ethosPillars.map((p) => (
              <div
                key={p.title}
                className="rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm"
              >
                <HeartHandshake className="h-6 w-6 text-maroon-700" />
                <h3 className="mt-3 font-display text-2xl font-semibold text-forest-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl border border-gold-400/40 bg-forest-900 p-7 text-ivory-50 shadow-xl sm:p-10">
            <h3 className="font-display text-3xl font-semibold text-gold-300">
              Everyday Culture on Campus
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-ivory-200">
              Simple, consistent habits practiced across Pre-Primary, Primary, Middle and Senior
              Secondary wings nurture mutual trust between students, teachers and parents.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {expectations.map((ex) => (
                <div
                  key={ex}
                  className="flex items-start gap-2.5 rounded-xl border border-ivory-50/15 bg-forest-800/75 p-4 text-sm text-ivory-100"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>{ex}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   8. 52 YEARS OF LEGACY (1974–2026)
   ========================================================================= */
export function LegacyPage() {
  const milestones = [
    {
      era: '1974',
      title: 'Humble Beginnings in Sarai Khwaja',
      desc: 'Founded with a mission to bring sincere, affordable, value-based education to families of Sarai Khwaja, Faridabad — guided by the motto “Light! Life!! Love!!!”.',
    },
    {
      era: 'Early Decades',
      title: 'Growing Trust Across Generations',
      desc: 'As word of academic sincerity and compassionate mentorship spread, neighbourhood families entrusted successive generations of children to MPS.',
    },
    {
      era: 'CBSE Senior Secondary',
      title: 'Affiliation & Academic Expansion',
      desc: 'Achieved Senior Secondary affiliation with CBSE, New Delhi (Affiliation No. 530780, School Code 40753), empowering students in Arts and Commerce streams.',
    },
    {
      era: 'Campus Era',
      title: 'Modern Three-Floor Sector 37 Premises',
      desc: 'Expanded into a lush, pollution-free 5,792.39 sq. mtr. campus featuring 81 well-ventilated classrooms, an AC Pre-Primary Wing, 6 dedicated labs and a central library.',
    },
    {
      era: '2019 Milestone',
      title: '45 Glorious Years of Community Gratitude',
      desc: 'Marked forty-five years of dedicated service with heartfelt gratitude to parents, grandparents, alumni, faculty and local community elders.',
    },
    {
      era: '2026',
      title: '52 Years Strong — Looking Forward',
      desc: 'Celebrates 52 years of excellence with 95 educators, record 2026 Board Results (98.4% Class X, 95.8% Class XII) and digital parent connectivity via CampusPro.',
    },
  ]

  return (
    <div>
      <PageHero
        eyebrow="Our Strength · Heritage"
        title="1974–2026: 52 Years of Excellence"
        subtitle="From a modest community vision in Sarai Khwaja to fifty-two remarkable years shaping generations of principled, accomplished citizens."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Strength', to: '/our-strength' },
          { label: '52 Years of Legacy' },
        ]}
        image="./assets/images/campus-garden.jpg"
        badge="Est. 1974"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editorial Gratitude Letter */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="A Letter of Gratitude"
                title="Built by a Community, Sustained by Trust"
                subtitle="Having proudly crossed our 45-year milestone and now stepping into 52 glorious years of educational service, we owe this journey entirely to you."
              />
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-700 sm:text-base">
                <p>
                  Modern Public School began in <strong className="text-forest-900">1974</strong> in{' '}
                  <strong className="text-forest-900">{SCHOOL.originText}</strong> with a quiet
                  conviction: every child deserves light to dispel ignorance, wisdom to live a
                  meaningful life and compassion to embrace humanity as one family.
                </p>
                <p>
                  Across more than five decades, our deepest wealth has never been bricks alone —
                  it has been the unwavering faith of{' '}
                  <strong className="text-ink-900">parents</strong> who partner with our teachers,{' '}
                  <strong className="text-ink-900">grandparents</strong> who fondly recall walking
                  our corridors decades ago, and <strong className="text-ink-900">alumni</strong>{' '}
                  who now return proudly holding the hands of their own children.
                </p>
                <p>
                  As we stand in 2026 — 52 years young — our promise to the local community remains
                  unchanged: sincere education, ethical stewardship and a safe, joyful second home
                  for every learner.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/admission"
                  className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-5 py-2.5 text-sm font-semibold text-ivory-50 hover:bg-forest-700"
                >
                  Admissions 2027–28
                  <ArrowRight className="h-4 w-4 text-gold-400" />
                </Link>
                <Link
                  to="/our-strength"
                  className="inline-flex items-center gap-2 rounded-xl border border-ivory-300 bg-white px-5 py-2.5 text-sm font-semibold text-forest-900 hover:border-gold-500"
                >
                  Explore Our Strength
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <img
                src="./assets/images/hero-campus.jpg"
                alt="Modern Public School Sector 37 main building facade"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
                loading="lazy"
              />
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="./assets/images/campus-premises-wide.jpg"
                  alt="Wide view of Modern Public School campus premises"
                  className="aspect-[4/3] w-full rounded-2xl object-cover shadow-md"
                  loading="lazy"
                />
                <div className="flex flex-col justify-center rounded-2xl bg-forest-900 p-4 text-center text-ivory-50">
                  <div className="font-display text-4xl font-bold text-gold-400">52</div>
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-ivory-200">
                    Years · 1974–2026
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Heritage Timeline */}
          <div className="mt-20">
            <SectionHeader
              eyebrow="Heritage Timeline"
              title="Milestones Along Our Journey"
              align="center"
            />

            <div className="relative mx-auto mt-12 max-w-4xl">
              <div
                className="absolute bottom-0 left-5 top-0 w-px bg-gold-500/45 sm:left-1/2 sm:-translate-x-1/2"
                aria-hidden="true"
              />
              <div className="space-y-8">
                {milestones.map((m, idx) => {
                  const isEven = idx % 2 === 0
                  return (
                    <motion.div
                      key={m.era}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: 0.45, delay: idx * 0.05 }}
                      className={cn(
                        'relative flex flex-col pl-14 sm:w-1/2 sm:pl-0',
                        isEven
                          ? 'sm:mr-auto sm:pr-10 sm:text-right'
                          : 'sm:ml-auto sm:pl-10 sm:text-left',
                      )}
                    >
                      <span
                        className={cn(
                          'absolute left-3 top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 border-gold-400 bg-forest-900 shadow-sm',
                          isEven ? 'sm:left-auto sm:-right-2' : 'sm:-left-2',
                        )}
                        aria-hidden="true"
                      />
                      <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-5 shadow-sm">
                        <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-maroon-700">
                          {m.era}
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-forest-900">
                          {m.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-700">{m.desc}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
