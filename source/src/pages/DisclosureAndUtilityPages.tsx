import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileBadge2,
  FileCheck2,
  FileText,
  Info,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Play,
  Scale,
  ScrollText,
  Search,
  Shield,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeader } from '../components/ui/SectionHeader'
import { TiltCard3D } from '../components/ui/TiltCard3D'
import { LightboxModal } from '../components/ui/LightboxModal'
import {
  DISCLOSURE_DOCUMENTS,
  HOMEWORK_CLASSES,
  RESULTS_ACADEMICS_DOCS,
  SCHOOL,
  STAFF_STATEMENTS_DOCS,
} from '../data/schoolData'
import { cn } from '../lib/utils'

const VIEWPORT_ONCE = { once: true, amount: 'some' as const }

function DisclosureNavStrip({ current }: { current: string }) {
  const items = [
    { key: 'hub', label: 'Hub', to: '/mandatory-public-disclosure' },
    { key: 'A', label: 'A. General', to: '/disclosure/general-information' },
    { key: 'B', label: 'B. Documents', to: '/disclosure/documents-and-information' },
    { key: 'C', label: 'C. Results', to: '/disclosure/results-and-academics' },
    { key: 'D', label: 'D. Staff', to: '/disclosure/staff-teaching' },
    { key: 'E', label: 'E. Infrastructure', to: '/disclosure/school-infrastructure' },
    { key: 'F', label: 'F. Appendix-IX', to: '/disclosure/appendix-ix-cbse' },
    { key: 'TC', label: 'Transfer Cert.', to: '/transfer-certificate' },
  ]
  return (
    <nav
      aria-label="CBSE Mandatory Public Disclosure sections"
      className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2"
    >
      {items.map((item) => (
        <Link
          key={item.key}
          to={item.to}
          aria-current={current === item.key ? 'page' : undefined}
          className={cn(
            'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
            current === item.key
              ? 'border-forest-900 bg-forest-900 text-ivory-50 shadow-sm'
              : 'border-ivory-300 bg-ivory-50 text-ink-700 hover:border-gold-500',
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}

/* =========================================================================
   1. MANDATORY PUBLIC DISCLOSURE HUB
   ========================================================================= */
export function MandatoryDisclosureHubPage() {
  const sections = [
    {
      code: 'A',
      title: 'General Information',
      to: '/disclosure/general-information',
      desc: 'School name, CBSE Affiliation No. 530780, School Code 40753, address, Principal & contact details.',
      badge: '7 Fields',
      icon: Info,
    },
    {
      code: 'B',
      title: 'Documents & Information',
      to: '/disclosure/documents-and-information',
      desc: 'Self-attested PDFs: Affiliation letter, Society Registration, NOC, Recognition, Building, Fire & Sanitation.',
      badge: '8 Certified PDFs',
      icon: FileCheck2,
    },
    {
      code: 'C',
      title: 'Results & Academics',
      to: '/disclosure/results-and-academics',
      desc: 'Fee structure 2026–27, academic calendar, SMC & PTA lists, and 3-year board examination results.',
      badge: '5 Official PDFs',
      icon: BookOpen,
    },
    {
      code: 'D',
      title: 'Staff (Teaching)',
      to: '/disclosure/staff-teaching',
      desc: 'Principal, PGT, TGT, PRT totals, teacher–section ratio (1:1.5), Special Educator & Counsellor records.',
      badge: '95 Educators',
      icon: Users,
    },
    {
      code: 'E',
      title: 'School Infrastructure',
      to: '/disclosure/school-infrastructure',
      desc: 'Campus area (5,792.39 sq. mtr.), 81 rooms, 6 labs, library, internet, toilets & YouTube inspection video.',
      badge: '9 Exact Fields',
      icon: Building2,
    },
    {
      code: 'F',
      title: 'Appendix – IX (CBSE)',
      to: '/disclosure/appendix-ix-cbse',
      desc: 'Complete gallery of all 7 scanned official Appendix-IX compliance sheets with fullscreen viewer & downloads.',
      badge: '7 Scanned Sheets',
      icon: FileBadge2,
    },
    {
      code: 'TC',
      title: 'Transfer Certificate',
      to: '/transfer-certificate',
      desc: 'Guidance and office verification desk lookup for issued school Transfer Certificates.',
      badge: 'Verification Desk',
      icon: FileText,
    },
  ]

  return (
    <div>
      <PageHero
        eyebrow="CBSE Compliance · Appendix IX"
        title="Mandatory Public Disclosure"
        subtitle="Published transparently in compliance with Central Board of Secondary Education (CBSE), New Delhi guidelines for Affiliation No. 530780."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Mandatory Public Disclosure' },
        ]}
        image="./assets/images/admin-entrance.jpg"
        badge="Code 40753 · Aff. 530780"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Affiliation Verification Bar */}
          <div className="mb-10 grid gap-3 sm:grid-cols-3">
            {[
              { label: 'CBSE Affiliation No.', val: SCHOOL.affiliationNo, sub: 'Extended — 2026' },
              { label: 'CBSE School Code', val: SCHOOL.schoolCode, sub: 'Senior Secondary (up to XII)' },
              { label: 'Valid Safety Certificates', val: '2026–29', sub: 'Fire (26–27) · Sanitation (26–29)' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-gold-400/45 bg-forest-900 p-5 text-ivory-50 shadow-md"
              >
                <div className="text-[11px] font-semibold uppercase tracking-widest text-gold-300">
                  {item.label}
                </div>
                <div className="mt-1 font-mono-code text-2xl font-bold text-ivory-50">
                  {item.val}
                </div>
                <div className="mt-0.5 text-xs text-ivory-200">{item.sub}</div>
              </div>
            ))}
          </div>

          <SectionHeader
            eyebrow="Structured Sections A – F"
            title="Public Compliance Repository"
            subtitle="Select any section below to inspect certified records, download PDFs or verify official declarations."
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((sec, idx) => {
              const Icon = sec.icon
              return (
                <motion.div
                  key={sec.code}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                >
                  <TiltCard3D className="h-full" maxTilt={5}>
                    <Link
                      to={sec.to}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm transition-all hover:border-gold-500 hover:shadow-lg"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 font-display text-xl font-bold text-gold-400">
                            {sec.code}
                          </span>
                          <span className="rounded-full bg-gold-100 px-2.5 py-1 text-[11px] font-semibold text-gold-600">
                            {sec.badge}
                          </span>
                        </div>
                        <h3 className="mt-4 flex items-center gap-2 font-display text-2xl font-semibold text-forest-900">
                          <Icon className="h-4 w-4 shrink-0 text-maroon-700" />
                          {sec.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-700">{sec.desc}</p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-forest-800 transition-transform group-hover:translate-x-1">
                        Open section
                        <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
                      </span>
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
   2. SECTION A — GENERAL INFORMATION (WITH ONE-CLICK COPY)
   ========================================================================= */
export function GeneralInfoPage() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(null), 2000)
    } catch {
      setCopiedKey(null)
    }
  }

  const rows = [
    { sno: 1, label: 'Name of the School', value: SCHOOL.name, copyKey: '' },
    { sno: 2, label: 'Affiliation No. (If Applicable)', value: SCHOOL.affiliationNo, copyKey: 'aff' },
    { sno: 3, label: 'School Code (If Applicable)', value: SCHOOL.schoolCode, copyKey: 'code' },
    { sno: 4, label: 'Complete Address with Pin Code', value: SCHOOL.address, copyKey: '' },
    {
      sno: 5,
      label: 'Principal Name & Qualification',
      value: `${SCHOOL.principal.name} (${SCHOOL.principal.qualification})`,
      copyKey: '',
    },
    { sno: 6, label: 'School Email ID', value: SCHOOL.email, copyKey: 'email' },
    {
      sno: 7,
      label: 'Contact Details (Landline / Mobile)',
      value: SCHOOL.phones.map((p) => p.display).join(', '),
      copyKey: 'phone',
      copyText: SCHOOL.primaryPhone,
    },
  ]

  return (
    <div>
      <PageHero
        eyebrow="Mandatory Disclosure · Section A"
        title="A. General Information"
        subtitle="Core institutional credentials and official communication details registered with CBSE, New Delhi."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Disclosure', to: '/mandatory-public-disclosure' },
          { label: 'General Information' },
        ]}
        image="./assets/images/admin-reception-1.jpg"
        badge="Table A"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <DisclosureNavStrip current="A" />

          <div
            className="mps-table-wrap shadow-sm"
            tabIndex={0}
            role="region"
            aria-label="Table A General Information"
          >
            <table className="mps-table mps-table-stack">
              <thead>
                <tr>
                  <th scope="col" className="w-20">
                    SL. No.
                  </th>
                  <th scope="col" className="w-72">
                    Information
                  </th>
                  <th scope="col">Details</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.sno}>
                    <td data-label="SL. No." className="font-mono-code text-xs font-semibold text-ink-500">
                      0{r.sno}
                    </td>
                    <td data-label="Information" className="font-semibold text-forest-900">
                      {r.label}
                    </td>
                    <td data-label="Details">
                      <div className="flex flex-wrap items-center justify-end gap-2.5 sm:justify-between">
                        <span className="text-[12.5px] sm:text-sm font-medium text-ink-900 break-words sm:whitespace-nowrap">
                          {r.value}
                        </span>
                        {r.copyKey && (
                          <button
                            type="button"
                            onClick={() => copyValue(r.copyKey, r.copyText || r.value)}
                            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-ivory-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-forest-900 transition-colors hover:border-gold-500"
                            aria-label={`Copy ${r.label}`}
                          >
                            {copiedKey === r.copyKey ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-forest-600" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 text-gold-600" />
                                Copy
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="sr-only" aria-live="polite">
            {copiedKey ? 'Value copied to clipboard.' : ''}
          </p>

          <div className="mt-8 flex flex-wrap justify-between gap-3">
            <Link
              to="/mandatory-public-disclosure"
              className="rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-xs font-semibold text-ink-700 hover:border-gold-500"
            >
              ← Disclosure Hub
            </Link>
            <Link
              to="/disclosure/documents-and-information"
              className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-4 py-2.5 text-xs font-semibold text-ivory-50 hover:bg-forest-700"
            >
              Next: B. Documents & Information
              <ArrowRight className="h-3.5 w-3.5 text-gold-400" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   3. SECTION B — DOCUMENTS & INFORMATION
   ========================================================================= */
export function DocumentsInfoPage() {
  const [cat, setCat] = useState('All')
  const categories = ['All', 'Affiliation', 'Legal', 'Recognition', 'Safety']

  const visibleDocs =
    cat === 'All'
      ? DISCLOSURE_DOCUMENTS
      : DISCLOSURE_DOCUMENTS.filter((d) => d.category === cat)

  return (
    <div>
      <PageHero
        eyebrow="Mandatory Disclosure · Section B"
        title="B. Documents & Information"
        subtitle="Eight official statutory certificates covering CBSE affiliation, society registration, NOC, recognition, building safety, fire safety and sanitation."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Disclosure', to: '/mandatory-public-disclosure' },
          { label: 'Documents & Information' },
        ]}
        image="./assets/images/admin-reception-2.jpg"
        badge="8 Official PDFs"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <DisclosureNavStrip current="B" />

          <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter documents">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                  cat === c
                    ? 'border-forest-900 bg-forest-900 text-ivory-50'
                    : 'border-ivory-300 bg-ivory-50 text-ink-700 hover:border-gold-500',
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div
            className="mps-table-wrap shadow-sm"
            tabIndex={0}
            role="region"
            aria-label="Table B Official Documents and Information"
          >
            <table className="mps-table mps-table-stack">
              <thead>
                <tr>
                  <th scope="col" className="w-20">
                    SL. No.
                  </th>
                  <th scope="col">Documents / Information</th>
                  <th scope="col" className="w-32">
                    Category
                  </th>
                  <th scope="col" className="w-56">
                    Upload Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleDocs.map((doc) => (
                  <tr key={doc.sno}>
                    <td data-label="SL. No." className="font-mono-code text-xs font-semibold text-ink-500">
                      0{doc.sno}
                    </td>
                    <td data-label="Document" className="font-semibold text-forest-900">
                      {doc.title}
                    </td>
                    <td data-label="Category">
                      <span className="inline-block rounded-full bg-forest-50 px-2.5 py-0.5 text-xs font-semibold text-forest-800">
                        {doc.category}
                      </span>
                    </td>
                    <td data-label="Upload Details">
                      <div className="flex flex-wrap justify-end gap-2 sm:justify-start">
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-forest-900 px-3 py-1.5 text-xs font-semibold text-ivory-50 hover:bg-forest-700"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </a>
                        <a
                          href={doc.url}
                          download
                          className="inline-flex items-center gap-1 rounded-lg border border-ivory-300 bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 hover:border-gold-500"
                        >
                          <Download className="h-3.5 w-3.5 text-gold-600" />
                          Download
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gold-400/45 bg-gold-100/55 p-5 text-xs leading-relaxed text-ink-700 sm:text-sm">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest-900" />
            <p>
              <strong className="text-forest-900">Note on Self-Attestation:</strong> All copies of
              documents uploaded above are self-attested by the Principal / authorised school
              representative in accordance with CBSE Mandatory Public Disclosure guidelines. Original
              certificates are maintained on campus for inspection by statutory authorities.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   4. SECTION C — RESULTS & ACADEMICS
   ========================================================================= */
export function ResultsAcademicsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Mandatory Disclosure · Section C"
        title="C. Results & Academics"
        subtitle="Download official fee schedules, academic calendar, SMC & PTA rosters and three-year CBSE board result statements."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Disclosure', to: '/mandatory-public-disclosure' },
          { label: 'Results & Academics' },
        ]}
        image="./assets/images/hero-campus.jpg"
        badge="Table C · 5 PDFs"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <DisclosureNavStrip current="C" />

          <div
            className="mps-table-wrap shadow-sm"
            tabIndex={0}
            role="region"
            aria-label="Table C Results and Academics Documents"
          >
            <table className="mps-table mps-table-stack">
              <thead>
                <tr>
                  <th scope="col" className="w-20">
                    SL. No.
                  </th>
                  <th scope="col">Documents / Information</th>
                  <th scope="col" className="w-56">
                    Download / View
                  </th>
                </tr>
              </thead>
              <tbody>
                {RESULTS_ACADEMICS_DOCS.map((doc) => (
                  <tr key={doc.sno}>
                    <td data-label="SL. No." className="font-mono-code text-xs font-semibold text-ink-500">
                      0{doc.sno}
                    </td>
                    <td data-label="Document" className="font-semibold text-forest-900">
                      {doc.title}
                    </td>
                    <td data-label="Download / View">
                      <div className="flex flex-wrap justify-end gap-2 sm:justify-start">
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-forest-900 px-3 py-1.5 text-xs font-semibold text-ivory-50 hover:bg-forest-700"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </a>
                        <a
                          href={doc.url}
                          download
                          className="inline-flex items-center gap-1 rounded-lg border border-ivory-300 bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 hover:border-gold-500"
                        >
                          <Download className="h-3.5 w-3.5 text-gold-600" />
                          Download
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Interactive Companion Pages */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Interactive Board Results 2026',
                desc: 'Explore Class X & XII topper portraits, Recharts subject analytics and searchable 90%+ rolls.',
                to: '/result',
              },
              {
                title: 'Admissions & Fee Calculator',
                desc: 'Review the 2026–27 fee structure, installment calendar and document checklist.',
                to: '/admission',
              },
              {
                title: 'School Management Committee',
                desc: 'View all 11 SMC members with roles, occupations and contact transparency.',
                to: '/organisational-structure',
              },
            ].map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm transition-all hover:border-gold-500 hover:shadow-md"
              >
                <h3 className="font-display text-2xl font-semibold text-forest-900">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-700 sm:text-sm">{card.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-maroon-700 group-hover:translate-x-1 transition-transform">
                  Open interactive page
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   5. SECTION D — STAFF (TEACHING)
   ========================================================================= */
export function StaffTeachingPage() {
  const rows = [
    { sno: 1, info: 'Principal', detail: `01 (${SCHOOL.principal.name}, ${SCHOOL.principal.qualification})` },
    { sno: 2, info: 'Vice Principal', detail: '00' },
    { sno: 3, info: 'Headmistress', detail: '00' },
    { sno: 4, info: 'Total No. of Teachers', detail: '95' },
    { sno: '↳', info: 'PGT (Post Graduate Teachers)', detail: '10' },
    { sno: '↳', info: 'TGT (Trained Graduate Teachers)', detail: '39' },
    { sno: '↳', info: 'PRT (Primary Teachers)', detail: '46' },
    { sno: 5, info: 'Teachers Section Ratio', detail: '1:1.5' },
    { sno: 6, info: 'Details of Special Educator', detail: '01' },
    { sno: 7, info: 'Details of Counsellor and Wellness Teacher', detail: '01' },
  ]

  return (
    <div>
      <PageHero
        eyebrow="Mandatory Disclosure · Section D"
        title="D. Staff (Teaching)"
        subtitle="Official teaching cadre summary, teacher–section ratio and certified Sept 2026 faculty roster statements submitted to CBSE."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Disclosure', to: '/mandatory-public-disclosure' },
          { label: 'Staff (Teaching)' },
        ]}
        image="./assets/images/lab-library.jpg"
        badge="Table D · 95 Staff"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <DisclosureNavStrip current="D" />

          <div
            className="mps-table-wrap shadow-sm"
            tabIndex={0}
            role="region"
            aria-label="Table D Teaching Staff Information"
          >
            <table className="mps-table mps-table-stack">
              <thead>
                <tr>
                  <th scope="col" className="w-20">
                    SL. No.
                  </th>
                  <th scope="col">Information</th>
                  <th scope="col" className="w-72">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr
                    key={`${r.info}-${i}`}
                    className={r.sno === '↳' ? '!bg-ivory-100/70' : ''}
                  >
                    <td data-label="SL. No." className="font-mono-code text-xs font-semibold text-ink-500">
                      {r.sno}
                    </td>
                    <td
                      data-label="Information"
                      className={cn(
                        'font-semibold',
                        r.sno === '↳' ? 'pl-6 text-ink-700 sm:pl-10' : 'text-forest-900',
                      )}
                    >
                      {r.info}
                    </td>
                    <td data-label="Details" className="font-mono-code text-sm font-bold text-forest-900">
                      {r.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeader
                eyebrow="Certified Statements"
                title="Download Faculty Roster PDFs (2026)"
              />
              <Link
                to="/faculty"
                className="inline-flex w-fit items-center gap-2 rounded-xl bg-forest-900 px-4 py-2.5 text-xs font-semibold text-ivory-50 hover:bg-forest-700"
              >
                Search All 95 Educators
                <ArrowRight className="h-3.5 w-3.5 text-gold-400" />
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STAFF_STATEMENTS_DOCS.map((doc) => (
                <div
                  key={doc.url}
                  className="flex flex-col justify-between rounded-2xl border border-ivory-300 bg-ivory-50 p-5 shadow-sm"
                >
                  <div>
                    <span className="font-mono-code text-xs font-bold text-maroon-700">
                      {doc.count}
                    </span>
                    <h3 className="mt-1.5 text-sm font-semibold text-forest-900">{doc.title}</h3>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-forest-900 px-3 py-1.5 text-xs font-semibold text-ivory-50 hover:bg-forest-700"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </a>
                    <a
                      href={doc.url}
                      download
                      className="inline-flex items-center gap-1 rounded-lg border border-ivory-300 bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 hover:border-gold-500"
                    >
                      <Download className="h-3.5 w-3.5 text-gold-600" />
                      PDF
                    </a>
                  </div>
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
   6. SECTION E — SCHOOL INFRASTRUCTURE
   ========================================================================= */
export function SchoolInfrastructurePage() {
  const rows = [
    { sno: 1, info: 'Total Campus Area of the School (in sq. mtr.)', detail: '5792.39' },
    { sno: 2, info: 'No. and Size of the Class Rooms (in sq. mtr.)', detail: '81 (38.46 sq. mtr. each)' },
    {
      sno: 3,
      info: 'No. and Size of Laboratories including Computer Labs (in sq. mtr.)',
      detail: '06 (Composite Science: 61.45 · Computer ×3: 69.67 · Maths: 38.46 · Geography: 38.46)',
    },
    { sno: 4, info: 'Library (Area in sq. mtr.)', detail: '91.974' },
    { sno: 5, info: 'Internet Facility (Y/N)', detail: 'Yes' },
    { sno: 6, info: 'No. of Girls Toilets', detail: '18' },
    { sno: 7, info: 'No. of Boys Toilets', detail: '13' },
    { sno: 8, info: 'No. of CWSN Toilets', detail: '02' },
    {
      sno: 9,
      info: 'Link of YouTube Video of the Inspection of School Covering the Infrastructure of the School',
      detail: SCHOOL.youtubeInspectionUrl,
      isLink: true,
    },
  ]

  return (
    <div>
      <PageHero
        eyebrow="Mandatory Disclosure · Section E"
        title="E. School Infrastructure"
        subtitle="Exact campus area, room sizes, laboratory dimensions, sanitation units and official CBSE inspection video link."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Disclosure', to: '/mandatory-public-disclosure' },
          { label: 'School Infrastructure' },
        ]}
        image="./assets/images/campus-premises-wide.jpg"
        badge="Table E"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <DisclosureNavStrip current="E" />

          {/* Prominent YouTube Inspection Video Card */}
          <div className="mb-10 overflow-hidden rounded-3xl border border-gold-400/50 bg-forest-950 text-ivory-50 shadow-xl">
            <div className="grid md:grid-cols-12">
              <div className="relative md:col-span-6">
                <img
                  src="./assets/images/campus-premises-wide.jpg"
                  alt="Modern Public School Sector 37 campus inspection video thumbnail"
                  className="h-full min-h-[220px] w-full object-cover opacity-85"
                  loading="lazy"
                />
                <a
                  href={SCHOOL.youtubeInspectionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch CBSE School Infrastructure Inspection Video on YouTube"
                  className="absolute inset-0 flex items-center justify-center bg-forest-950/35 transition-colors hover:bg-forest-950/20"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-400 bg-maroon-700/95 text-ivory-50 shadow-2xl transition-transform hover:scale-110">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                </a>
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-6">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-500/20 px-3 py-1 text-xs font-semibold text-gold-300">
                  Official CBSE Inspection Video
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold text-ivory-50">
                  Virtual Campus Walkthrough
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ivory-200">
                  Watch the complete infrastructure inspection recording covering classrooms,
                  laboratories, library, corridors, playgrounds and campus safety measures.
                </p>
                <a
                  href={SCHOOL.youtubeInspectionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-gold-500 px-5 py-2.5 text-sm font-bold text-forest-950 hover:bg-gold-400"
                >
                  Watch on YouTube
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div
            className="mps-table-wrap shadow-sm"
            tabIndex={0}
            role="region"
            aria-label="Table E School Infrastructure Details"
          >
            <table className="mps-table mps-table-stack">
              <thead>
                <tr>
                  <th scope="col" className="w-20">
                    SL. No.
                  </th>
                  <th scope="col" className="w-80">
                    Information
                  </th>
                  <th scope="col">Details</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.sno}>
                    <td data-label="SL. No." className="font-mono-code text-xs font-semibold text-ink-500">
                      0{r.sno}
                    </td>
                    <td data-label="Information" className="font-semibold text-forest-900">
                      {r.info}
                    </td>
                    <td data-label="Details">
                      {r.isLink ? (
                        <a
                          href={r.detail}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 break-all font-mono-code text-xs font-semibold text-maroon-700 underline underline-offset-2 hover:text-forest-900"
                        >
                          {r.detail}
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      ) : (
                        <span className="font-mono-code text-sm font-semibold text-ink-900">
                          {r.detail}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { title: 'Building Safety Certificate', url: './assets/docs/B5-Building-Safety2025.pdf' },
              { title: 'Fire Safety Certificate (2026–27)', url: './assets/docs/copy-of-valid-fire-safety-certificate-26-27.pdf' },
              { title: 'Water & Sanitation (2026–29)', url: './assets/docs/copies-of-valid-water-health-and-sanitation-certificate-26-29.pdf' },
            ].map((cert) => (
              <a
                key={cert.url}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-2xl border border-ivory-300 bg-ivory-50 px-5 py-4 text-xs font-semibold text-forest-900 shadow-xs hover:border-gold-500"
              >
                <span>{cert.title}</span>
                <Download className="h-4 w-4 shrink-0 text-gold-600" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   7. SECTION F — APPENDIX IX (ALL 7 SCANNED SHEETS)
   ========================================================================= */
const APPENDIX_SHEETS = Array.from({ length: 7 }, (_, i) => ({
  page: i + 1,
  src: `./assets/appendix/appendix-ix-${i + 1}.jpg`,
  title: `Appendix – IX (CBSE Compliance Sheet ${i + 1} of 7)`,
  caption: `Modern Public School, Sector 37, Faridabad — Official Scanned Page ${i + 1}`,
}))

export function AppendixIXPage() {
  const [activeSheet, setActiveSheet] = useState(0)
  const [lbIdx, setLbIdx] = useState<number | null>(null)

  const current = APPENDIX_SHEETS[activeSheet]

  return (
    <div>
      <PageHero
        eyebrow="Mandatory Disclosure · Section F"
        title="Appendix – IX (CBSE)"
        subtitle="Inspect all seven official scanned Appendix-IX compliance sheets filed with the Central Board of Secondary Education."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Disclosure', to: '/mandatory-public-disclosure' },
          { label: 'Appendix – IX' },
        ]}
        image="./assets/images/campus-garden.jpg"
        badge="7 Scanned Sheets"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <DisclosureNavStrip current="F" />

          {/* Interactive Page Viewer */}
          <div className="rounded-3xl border border-ivory-300 bg-ivory-50 p-5 shadow-md sm:p-7">
            <div className="flex flex-col gap-4 border-b border-ivory-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-maroon-700">
                  Sheet {current.page} of {APPENDIX_SHEETS.length}
                </span>
                <h2 className="font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
                  {current.title}
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setLbIdx(activeSheet)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-forest-900 px-4 py-2 text-xs font-semibold text-ivory-50 hover:bg-forest-700"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-gold-400" />
                  Zoom Fullscreen
                </button>
                <a
                  href={current.src}
                  download
                  className="inline-flex items-center gap-1.5 rounded-xl border border-ivory-300 bg-white px-4 py-2 text-xs font-semibold text-forest-900 hover:border-gold-500"
                >
                  <Download className="h-3.5 w-3.5 text-gold-600" />
                  Download JPG
                </a>
              </div>
            </div>

            {/* Page Number Strip */}
            <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Select Appendix-IX page">
              {APPENDIX_SHEETS.map((s, idx) => (
                <button
                  key={s.page}
                  type="button"
                  role="tab"
                  aria-selected={activeSheet === idx}
                  onClick={() => setActiveSheet(idx)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 font-mono-code text-xs font-semibold transition-all',
                    activeSheet === idx
                      ? 'border-gold-500 bg-forest-900 text-gold-300'
                      : 'border-ivory-300 bg-white text-ink-700 hover:border-forest-700',
                  )}
                >
                  Page {s.page}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setLbIdx(activeSheet)}
              className="mt-5 block w-full overflow-hidden rounded-2xl border border-ivory-300 bg-white p-2 sm:p-4"
              aria-label={`Zoom Appendix-IX sheet ${current.page}`}
            >
              <img
                src={current.src}
                alt={current.title}
                className="mx-auto max-h-[720px] w-auto rounded-lg object-contain shadow-sm"
              />
            </button>
          </div>

          {/* Thumbnail Grid */}
          <div className="mt-12">
            <SectionHeader
              eyebrow="All Sheets Overview"
              title="Complete Appendix – IX Archive"
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {APPENDIX_SHEETS.map((sheet, idx) => (
                <div
                  key={sheet.page}
                  className={cn(
                    'overflow-hidden rounded-2xl border bg-ivory-50 p-3 shadow-sm transition-all',
                    activeSheet === idx ? 'border-gold-500 ring-2 ring-gold-400/30' : 'border-ivory-300',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSheet(idx)
                      setLbIdx(idx)
                    }}
                    className="group relative block w-full overflow-hidden rounded-xl border border-ivory-200 bg-white"
                  >
                    <img
                      src={sheet.src}
                      alt={sheet.title}
                      className="aspect-[3/4] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </button>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-bold text-forest-900">
                      Sheet 0{sheet.page}
                    </span>
                    <a
                      href={sheet.src}
                      download
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-maroon-700 hover:underline"
                    >
                      <Download className="h-3 w-3" />
                      Save
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={APPENDIX_SHEETS}
        index={lbIdx}
        onClose={() => setLbIdx(null)}
        onChange={setLbIdx}
      />
    </div>
  )
}

/* =========================================================================
   8. HOMEWORK PORTAL (HONEST CAMPUSPRO INTEGRATION)
   ========================================================================= */
export function HomeworkPage() {
  const [selectedClass, setSelectedClass] = useState<string>(HOMEWORK_CLASSES[3] || 'I')

  return (
    <div>
      <PageHero
        eyebrow="Student & Parent Desk"
        title="Daily Homework & Circulars"
        subtitle="Select your child’s class to access live daily homework instructions published through the official CampusPro Parent Portal."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Homework' }]}
        image="./assets/images/preprimary-class-2.jpg"
        badge="Live on CampusPro"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm sm:p-8">
            <SectionHeader
              eyebrow="Select Class"
              title="All 17 Classes & Streams"
              subtitle="Choose your class below to open the official parent portal guidance."
            />
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Select class for homework">
              {HOMEWORK_CLASSES.map((cls) => {
                const active = selectedClass === cls
                return (
                  <button
                    key={cls}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedClass(cls)}
                    className={cn(
                      'rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all',
                      active
                        ? 'border-forest-900 bg-forest-900 text-ivory-50 shadow-sm'
                        : 'border-ivory-300 bg-white text-ink-700 hover:border-gold-500',
                    )}
                  >
                    Class {cls}
                  </button>
                )
              })}
            </div>

            {/* Honest Live Portal Notice */}
            <div className="mt-8 grid gap-6 rounded-3xl border border-gold-400/50 bg-forest-900 p-6 text-ivory-50 shadow-xl sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/20 px-3 py-1 text-xs font-semibold text-gold-300">
                  <Smartphone className="h-3.5 w-3.5" />
                  Selected: Class {selectedClass}
                </span>
                <h3 className="mt-3 font-display text-3xl font-semibold text-ivory-50">
                  Live Daily Homework Is Published on CampusPro
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory-200">
                  To ensure parents and students always receive accurate, real-time subject
                  worksheets, holiday homework, circulars and teacher remarks — and never outdated
                  static postings — daily assignments for{' '}
                  <strong className="text-gold-300">Class {selectedClass}</strong> are updated
                  directly inside the official <strong className="text-ivory-50">CampusPro</strong>{' '}
                  Parent Portal and mobile app.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={SCHOOL.campusProUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-3 text-sm font-bold text-forest-950 transition-colors hover:bg-gold-400"
                  >
                    Open CampusPro Portal
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <Link
                    to="/book-list"
                    className="inline-flex items-center gap-2 rounded-xl border border-ivory-50/25 px-5 py-3 text-sm font-semibold text-ivory-50 hover:border-gold-400"
                  >
                    View Book List (2026–27)
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-ivory-50/15 bg-forest-800/85 p-5 lg:col-span-4">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-300">
                  Portal Login Helpline
                </p>
                <h4 className="mt-2 font-display text-2xl font-semibold text-ivory-50">
                  {SCHOOL.campusProSupportName}
                </h4>
                <p className="mt-1 text-xs text-ivory-200">
                  Need help activating your CampusPro parent login or mobile app?
                </p>
                <a
                  href={`tel:+91${SCHOOL.campusProSupportPhone}`}
                  className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-ivory-50 px-4 py-2.5 font-mono-code text-sm font-bold text-forest-900 hover:bg-gold-100"
                >
                  <Phone className="h-4 w-4 text-maroon-700" />
                  {SCHOOL.campusProSupportPhone}
                </a>
                <p className="mt-2 text-center text-[11px] text-ivory-200/75">
                  Or call School Reception: {SCHOOL.primaryPhone}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Link
              to="/evaluation-and-assessment"
              className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm hover:border-gold-500"
            >
              <h3 className="font-display text-2xl font-semibold text-forest-900">
                Evaluation & Assessment Pattern
              </h3>
              <p className="mt-1.5 text-sm text-ink-700">
                Understand periodic tests, formative checks and notebook expectations across all
                four wings.
              </p>
            </Link>
            <Link
              to="/contact"
              className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm hover:border-gold-500"
            >
              <h3 className="font-display text-2xl font-semibold text-forest-900">
                Academic Enquiry Desk
              </h3>
              <p className="mt-1.5 text-sm text-ink-700">
                Visit Main Reception between {SCHOOL.receptionHours} for timetable or worksheet
                assistance.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   9. TRANSFER CERTIFICATE (HONEST VERIFICATION GUIDANCE)
   ========================================================================= */
export function TransferCertificatePage() {
  const [admissionNo, setAdmissionNo] = useState('')
  const [studentName, setStudentName] = useState('')
  const [session, setSession] = useState('2025–26')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!admissionNo.trim() && !studentName.trim()) return
    setSubmitted(true)
  }

  return (
    <div>
      <PageHero
        eyebrow="Disclosures · Student Records"
        title="Transfer Certificate (TC) Desk"
        subtitle="Request guidance or submit a reference inquiry to verify issued Transfer Certificates directly through the School Office."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Disclosure', to: '/mandatory-public-disclosure' },
          { label: 'Transfer Certificate' },
        ]}
        image="./assets/images/admin-reception-1.jpg"
        badge="Official Verification"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <DisclosureNavStrip current="TC" />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm sm:p-8 lg:col-span-7">
              <h2 className="font-display text-3xl font-semibold text-forest-900">
                TC Reference Lookup
              </h2>
              <p className="mt-1.5 text-sm text-ink-700">
                Enter available details below to generate a quick verification checklist for the
                School Office or CampusPro portal.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="tc-adm"
                    className="block text-xs font-semibold uppercase tracking-wide text-ink-700"
                  >
                    Admission Number / TC Serial No.
                  </label>
                  <input
                    id="tc-adm"
                    type="text"
                    value={admissionNo}
                    onChange={(e) => {
                      setAdmissionNo(e.target.value)
                      setSubmitted(false)
                    }}
                    placeholder="e.g., enter your school Admission No. or TC No."
                    className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-sm text-ink-900 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-gold-400/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tc-name"
                    className="block text-xs font-semibold uppercase tracking-wide text-ink-700"
                  >
                    Student Full Name
                  </label>
                  <input
                    id="tc-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value)
                      setSubmitted(false)
                    }}
                    placeholder="As recorded in school register"
                    className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-sm text-ink-900 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-gold-400/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tc-session"
                    className="block text-xs font-semibold uppercase tracking-wide text-ink-700"
                  >
                    Academic Session
                  </label>
                  <select
                    id="tc-session"
                    value={session}
                    onChange={(e) => {
                      setSession(e.target.value)
                      setSubmitted(false)
                    }}
                    className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-sm text-ink-900 focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-gold-400/40"
                  >
                    <option value="2026–27">2026–27</option>
                    <option value="2025–26">2025–26</option>
                    <option value="2024–25">2024–25</option>
                    <option value="2023–24">2023–24</option>
                    <option value="Earlier">Earlier Session</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={!admissionNo.trim() && !studentName.trim()}
                  className="inline-flex items-center gap-2 rounded-xl bg-forest-900 px-5 py-3 text-sm font-semibold text-ivory-50 transition-colors hover:bg-forest-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Search className="h-4 w-4 text-gold-400" />
                  Verify Reference Guidance
                </button>
              </form>

              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-2xl border border-gold-500 bg-gold-100/70 p-5 text-sm text-ink-900"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-maroon-700" />
                    <div>
                      <h3 className="font-semibold text-forest-900">
                        Live TC Records Are Verified Directly by the School Office
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-700 sm:text-sm">
                        To protect student privacy and prevent unauthorized publication of personal
                        records, this website does not host an open public database of issued
                        certificates. Please quote reference{' '}
                        <strong className="font-mono-code text-forest-900">
                          {admissionNo || studentName} ({session})
                        </strong>{' '}
                        when contacting Main Reception at{' '}
                        <a
                          href={`tel:${SCHOOL.phones[0].tel}`}
                          className="font-semibold text-forest-900 underline"
                        >
                          {SCHOOL.primaryPhone}
                        </a>
                        , emailing{' '}
                        <a
                          href={`mailto:${SCHOOL.email}?subject=${encodeURIComponent(
                            `TC Verification Request - ${admissionNo || studentName} (${session})`,
                          )}`}
                          className="font-semibold text-forest-900 underline"
                        >
                          {SCHOOL.email}
                        </a>
                        , or checking inside the CampusPro portal.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-3xl bg-forest-900 p-6 text-ivory-50 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
                  Official Verification Channels
                </p>
                <div className="mt-4 space-y-3 text-sm">
                  <a
                    href={`tel:${SCHOOL.phones[0].tel}`}
                    className="flex items-center gap-3 rounded-xl border border-ivory-50/15 bg-forest-800/80 p-3.5 hover:border-gold-400"
                  >
                    <Phone className="h-4 w-4 text-gold-400" />
                    <div>
                      <div className="font-mono-code font-bold">{SCHOOL.primaryPhone}</div>
                      <div className="text-[11px] text-ivory-200">{SCHOOL.receptionHours}</div>
                    </div>
                  </a>
                  <a
                    href={`mailto:${SCHOOL.email}`}
                    className="flex items-center gap-3 rounded-xl border border-ivory-50/15 bg-forest-800/80 p-3.5 hover:border-gold-400"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{SCHOOL.email}</div>
                      <div className="text-[11px] text-ivory-200">For schools & employer verification</div>
                    </div>
                  </a>
                  <a
                    href={SCHOOL.campusProUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl bg-gold-500 px-4 py-3 text-xs font-bold text-forest-950 hover:bg-gold-400"
                  >
                    <span>Open CampusPro Parent Portal</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm">
                <h3 className="font-display text-2xl font-semibold text-forest-900">
                  Applying for a New TC
                </h3>
                <ul className="mt-3 space-y-2.5 text-xs text-ink-700 sm:text-sm">
                  {[
                    'Submit a written application signed by parents/legal guardian at Reception.',
                    'Clear library books, lab items and applicable fee dues up to date.',
                    'Carry student Admission No. and parent government ID for collection.',
                    'CBSE/Haryana Education Rules apply for countersigning when transferring out of state.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   10. PRIVACY POLICY (DPDP ACT 2023 COMPLIANT)
   ========================================================================= */
const PRIVACY_SECTIONS = [
  {
    id: 'scope',
    title: '1. Scope & Commitment',
    content: [
      `This Privacy Policy explains how Modern Public School, Sector 37, Faridabad, Haryana – 121003 (CBSE Affiliation No. ${SCHOOL.affiliationNo}, School Code ${SCHOOL.schoolCode}) (“MPS”, “School”, “we”, “us”) collects, uses, stores, discloses and protects personal data belonging to students, parents, legal guardians, applicants, staff and website visitors.`,
      'This Policy is framed in alignment with India’s Digital Personal Data Protection (DPDP) Act, 2023, the Information Technology Act, 2000 (and applicable SPDI Rules), CBSE Affiliation Bye-Laws, and Haryana Education Rules, 2003.',
    ],
  },
  {
    id: 'data-collected',
    title: '2. Personal Data We Collect',
    content: [
      'During admissions, enrollment, transport opt-in, examinations and day-to-day school operations, we may collect: student full name, date of birth certificate, gender, photographs, previous school Transfer Certificate, academic records and assessment scores.',
      'We also collect parent/guardian contact details (phone numbers, email, residential address), Aadhaar copies (voluntarily/statutorily furnished as permitted by applicable guidelines), Parivar Pehchan Patra (PPP / Family ID for Haryana residents), caste category certificates (if applicable), emergency medical notes and school conveyance stop preferences.',
      'When visiting modernpublicschool37.in, standard technical server logs (such as IP address, browser type, device viewport and timestamps) may be processed strictly for website stability and security.',
    ],
  },
  {
    id: 'purpose',
    title: '3. Purpose & Lawful Basis of Processing',
    content: [
      'Personal data is processed solely for legitimate educational, statutory and safety purposes: administering admissions and enrollment, CBSE registration and board examination filings, attendance and progress tracking, fee accounting and receipt issuance, bus route coordination, parent–teacher communication and campus safety.',
      'We never sell, rent or trade student or parent personal data to advertisers, data brokers or unrelated commercial third parties.',
    ],
  },
  {
    id: 'children',
    title: '4. Children’s Privacy & Parental Consent (DPDP Act 2023, Sec. 9)',
    content: [
      'Because our students are predominantly minors (under 18 years of age), MPS collects and processes children’s personal data only with the verifiable consent of a parent or legal guardian, or as required under applicable law and CBSE / State Education Department directives.',
      'MPS strictly avoids behavioural tracking, targeted advertising or profiling directed at children.',
    ],
  },
  {
    id: 'campuspro',
    title: '5. CampusPro Parent Portal & Online Fee Payments',
    content: [
      `Online fee payments, circulars, attendance updates and daily homework are delivered through our authorised school ERP partner, CampusPro (${SCHOOL.campusProUrl}). Payments initiated via CampusPro are processed by RBI-authorised payment gateways using encrypted channels.`,
      `MPS does not store your full debit/credit card numbers, CVV codes or UPI PINs on this website. Parents requiring login or portal assistance may reach our designated support contact, ${SCHOOL.campusProSupportName}, at ${SCHOOL.campusProSupportPhone}.`,
    ],
  },
  {
    id: 'cctv',
    title: '6. CCTV Surveillance & Campus Safety',
    content: [
      'Key common areas, entrances, corridors and campus perimeters are monitored by CCTV solely to safeguard student welfare, deter misconduct and support emergency response.',
      'CCTV recordings are access-restricted to authorised school leadership, retained for a limited operational cycle and disclosed only where legally required (for example, to law enforcement or statutory authorities).',
    ],
  },
  {
    id: 'gallery',
    title: '7. Event Photography & Gallery Consent',
    content: [
      'Photographs of school celebrations, stage performances, Annual Sports Day and academic achievers (such as Board Result Toppers) are curated to celebrate institutional life on our official website, noticeboards and annual publications.',
      'Parents who prefer that their child’s individual photograph not appear in online gallery showcases may submit a written request at Main Reception or email us, and we will act promptly on all reasonable requests.',
    ],
  },
  {
    id: 'sharing',
    title: '8. Regulatory Sharing & Mandatory Disclosures',
    content: [
      'Student and governance records are shared strictly on a need-to-know basis with: CBSE (New Delhi), Haryana School Education Department, District Education Office (Faridabad), statutory safety/audit bodies, and authorised service providers (such as CampusPro) bound by confidentiality obligations.',
      'Information published in our Mandatory Public Disclosure pages (e.g., SMC roster) appears solely in fulfilment of mandatory CBSE Affiliation transparency rules.',
    ],
  },
  {
    id: 'security',
    title: '9. Data Security, Retention & Cookies',
    content: [
      'We implement reasonable physical, administrative and technical safeguards — including locked paper records, role-based digital access and HTTPS encryption — to protect personal data against unauthorised access, loss or misuse.',
      'Academic registers, Transfer Certificate counterfoils and statutory accounts are retained in accordance with CBSE and State Education retention mandates. Our public website uses only minimal essential functionality and does not deploy invasive advertising cookies.',
    ],
  },
  {
    id: 'third-party',
    title: '10. External Third-Party Links',
    content: [
      'Our website links to external services including CampusPro (app.campuspro.in), YouTube (for our official CBSE campus inspection video) and official government/CBSE portals. Those sites operate under their own independent privacy notices; we encourage parents to review them before sharing additional information.',
    ],
  },
  {
    id: 'rights',
    title: '11. Rights of Parents / Data Principals',
    content: [
      'Subject to applicable law and mandatory school record-keeping obligations, parents and legal guardians have the right to: (a) request a summary of personal data processed regarding their ward; (b) request correction, completion or updating of inaccurate details; (c) withdraw consent where processing rests solely on consent; and (d) seek grievance redressal or nominate a representative as recognised under the DPDP Act, 2023.',
    ],
  },
  {
    id: 'grievance',
    title: '12. Grievance Redressal Officer & Contact Details',
    content: [
      `For any privacy question, data correction request, photo removal request or grievance under the DPDP Act, 2023, please contact the Principal / Grievance Officer at: Modern Public School, ${SCHOOL.address}.`,
      `Telephone: ${SCHOOL.primaryPhone} (${SCHOOL.receptionHours}) · Email: ${SCHOOL.email}. Written requests are acknowledged promptly during working days.`,
    ],
  },
]

export function PrivacyPolicyPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal & Privacy · DPDP Act 2023"
        title="Privacy Policy"
        subtitle="Authentic, transparent data-protection commitments written specifically for students, parents, guardians and visitors of Modern Public School, Sector 37, Faridabad."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
        image="./assets/images/admin-entrance.jpg"
        badge="Updated 2026"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm">
                <div className="flex items-center gap-2 text-maroon-700">
                  <Shield className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Policy Contents
                  </span>
                </div>
                <p className="mt-2 font-mono-code text-[11px] text-ink-500">
                  Effective Year: 2026 · Affiliation No. {SCHOOL.affiliationNo}
                </p>
                <nav aria-label="Privacy policy sections" className="mt-4 space-y-1.5">
                  {PRIVACY_SECTIONS.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-700 transition-colors hover:bg-forest-50 hover:text-forest-900"
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>
                <div className="mt-6 border-t border-ivory-200 pt-4 text-xs text-ink-500">
                  See also:{' '}
                  <Link
                    to="/terms-conditions"
                    className="font-semibold text-forest-900 underline underline-offset-2"
                  >
                    Terms & Conditions
                  </Link>
                </div>
              </div>
            </aside>

            {/* Policy Body */}
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-2xl border border-gold-400/50 bg-gold-100/55 p-5 text-xs leading-relaxed text-ink-700 sm:text-sm">
                <strong className="text-forest-900">Institutional Notice:</strong> This policy
                supersedes all older website notices and accurately reflects Modern Public School’s
                school-specific practices — including admissions documentation, CampusPro online
                payments, CCTV campus safety, event photography and India’s{' '}
                <strong className="text-ink-900">DPDP Act, 2023</strong>.
              </div>

              {PRIVACY_SECTIONS.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-xs sm:p-8"
                >
                  <h2 className="font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
                    {sec.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                    {sec.content.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}

              <div className="rounded-3xl bg-forest-900 p-6 text-ivory-50 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-gold-300">
                  Grievance Redressal Office
                </h3>
                <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    <span>
                      {SCHOOL.name}, {SCHOOL.address}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    <span>
                      {SCHOOL.primaryPhone} · {SCHOOL.receptionHours}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 sm:col-span-2">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    <a href={`mailto:${SCHOOL.email}`} className="underline underline-offset-2">
                      {SCHOOL.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* =========================================================================
   11. TERMS & CONDITIONS (CBSE / HARYANA EDUCATION RULES 2003)
   ========================================================================= */
const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    title: '1. Acceptance & Institutional Identity',
    content: [
      `By accessing or using ${SCHOOL.website} (“Website”), parents, guardians, students and visitors agree to these Terms & Conditions governing the digital services and institutional policies of Modern Public School, Sector 37, Faridabad, Haryana – 121003.`,
      `Modern Public School is a Senior Secondary institution affiliated to the Central Board of Secondary Education (CBSE), New Delhi under Affiliation No. ${SCHOOL.affiliationNo} (School Code ${SCHOOL.schoolCode}), functioning in compliance with the Haryana Education Rules, 2003.`,
    ],
  },
  {
    id: 'admissions',
    title: '2. Admissions Eligibility & Document Authenticity',
    content: [
      'Registrations for eligible classes (including Session 2027–28 openings from Pre-Nursery to Class VIII) are processed on a first-come, first-served basis subject to seat availability, age criteria and completion of school formalities.',
      'Parents/guardians must submit genuine, self-attested documents — including Student Aadhaar, Date of Birth Certificate, PPP / Family ID (for Haryana residents), passport photographs, parent Aadhaar copies, caste certificate (where applicable) and previous school Transfer Certificate where required. Submission of forged, altered or misleading documentation may result in cancellation of admission.',
    ],
  },
  {
    id: 'fees',
    title: '3. Fee Payment Schedule, Late Fine & Cheque Dishonour Rules',
    content: [
      'As required under Haryana Education Rules, 2003, school fees are accepted via cheque, demand draft or authorised online mode. All fee installments must be deposited strictly on or before the 10th of the specified due month.',
      'A late payment fine of ₹5 per day applies automatically after the due date until full payment is received by the School Accounts Office.',
      'Cheques must be drawn in favour of “Modern Public School” (New Delhi clearing banks only), with the student’s full name, class and admission number clearly written on the reverse. A dishonoured cheque penalty of ₹200 plus applicable late fees will be levied for every returned instrument.',
      'Composite school tuition fees exclude optional services such as school conveyance, educational trips, excursions and CBSE board examination fees.',
    ],
  },
  {
    id: 'campuspro',
    title: '4. CampusPro Online Payment Portal Disclaimers',
    content: [
      `Parents may pay school fees and track student updates online via CampusPro (${SCHOOL.campusProUrl}) or the official “CampusPro” mobile app. For portal login assistance, contact ${SCHOOL.campusProSupportName} (${SCHOOL.campusProSupportPhone}).`,
      'While the School coordinates reconciliation promptly, online payment processing depends on third-party banking networks and RBI-authorised gateways. Failed or pending debits should be reported promptly to the Accounts Counter with the transaction reference number before assuming fee clearance.',
    ],
  },
  {
    id: 'conveyance',
    title: '5. School Conveyance & Optional Services',
    content: [
      'School bus conveyance is an optional service across 15 defined fare zones calculated on an 11-month academic session schedule. Routes, pickup points and timings are fixed by safety considerations and operational feasibility.',
      'Withdrawal from the conveyance facility requires prior written notice submitted at the School Office in accordance with prevailing school rules.',
    ],
  },
  {
    id: 'academics-conduct',
    title: '6. Academic Policies, Attendance & Code of Conduct',
    content: [
      'Students are expected to observe school timings, wear proper uniform, attend periodic assessments and board-mandated practicals, uphold academic honesty and treat teachers, peers and campus property with dignity.',
      'Disciplinary matters — including bullying, vandalism or repeated breach of school ethos — are handled fairly by the Principal and Managing Committee in alignment with CBSE and Haryana Education Department guidelines.',
    ],
  },
  {
    id: 'ip',
    title: '7. Intellectual Property & Acceptable Website Use',
    content: [
      'All content on this Website — including the Modern Public School crest, emblems, photographs, toppers posters, layout, text, downloadable book lists and design assets — is the intellectual property of Modern Public School, Sector 37, Faridabad or used with permission.',
      'Visitors may download publicly provided PDFs, DOCX book lists and disclosure sheets solely for personal, parental or official verification purposes. Commercial redistribution, scraping, impersonation, defamatory submissions or attempts to disrupt website security are strictly prohibited.',
    ],
  },
  {
    id: 'accuracy',
    title: '8. Accuracy of Information & Mandatory Updates',
    content: [
      'While we strive to keep fee tables, book lists, bus zone fares, dates and notices accurate and up to date, typographical errors or mid-session statutory revisions may occasionally occur. In the event of any discrepancy between a web page and signed school office circulars or official CBSE filings, the signed official record maintained at Main Reception shall prevail.',
    ],
  },
  {
    id: 'liability',
    title: '9. Limitation of Liability & External Links',
    content: [
      'MPS is not liable for temporary website downtime, third-party network failures, or content published on external third-party platforms (such as CampusPro, YouTube or external examination boards). Nothing in these Terms limits rights or remedies mandated under Indian law.',
    ],
  },
  {
    id: 'jurisdiction',
    title: '10. Amendments, Governing Law & Jurisdiction',
    content: [
      'The School Management Committee reserves the right to amend these Terms & Conditions periodically to reflect CBSE circulars, Haryana Education Rules updates or operational improvements. Continued use of the Website signifies acceptance of the updated Terms.',
      'These Terms & Conditions are governed by the laws of India and the State of Haryana. Any dispute arising in connection with these Terms or website usage shall be subject to the exclusive jurisdiction of the competent courts at Faridabad, Haryana.',
    ],
  },
]

export function TermsConditionsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal & Institutional Policies"
        title="Terms & Conditions"
        subtitle="Clear, fair institutional terms tailored specifically for Modern Public School, Sector 37, Faridabad — referencing CBSE Affiliation No. 530780 and Haryana Education Rules, 2003."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]}
        image="./assets/images/campus-premises-wide.jpg"
        badge="Faridabad Jurisdiction"
      />

      <section className="surface-grain py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Sticky Navigation */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-sm">
                <div className="flex items-center gap-2 text-maroon-700">
                  <Scale className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Terms Outline
                  </span>
                </div>
                <p className="mt-2 font-mono-code text-[11px] text-ink-500">
                  CBSE Aff. {SCHOOL.affiliationNo} · Code {SCHOOL.schoolCode}
                </p>
                <nav aria-label="Terms and conditions sections" className="mt-4 space-y-1.5">
                  {TERMS_SECTIONS.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-700 transition-colors hover:bg-forest-50 hover:text-forest-900"
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>
                <div className="mt-6 border-t border-ivory-200 pt-4 text-xs text-ink-500">
                  See also:{' '}
                  <Link
                    to="/privacy-policy"
                    className="font-semibold text-forest-900 underline underline-offset-2"
                  >
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </aside>

            <div className="space-y-6 lg:col-span-8">
              {/* Quick Fee Penalties Callout */}
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: 'Due Date', val: '10th', sub: 'Of specified month' },
                  { label: 'Late Payment Fine', val: '₹5 / day', sub: 'Beyond due date' },
                  { label: 'Dishonoured Cheque', val: '₹200', sub: 'Plus applicable late fee' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-gold-400/45 bg-forest-900 p-4 text-center text-ivory-50 shadow-sm"
                  >
                    <div className="font-display text-2xl font-bold text-gold-400 sm:text-3xl">
                      {stat.val}
                    </div>
                    <div className="mt-0.5 text-[11px] font-semibold uppercase tracking-wide text-ivory-100">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-ivory-200/80">{stat.sub}</div>
                  </div>
                ))}
              </div>

              {TERMS_SECTIONS.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-xs sm:p-8"
                >
                  <h2 className="font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
                    {sec.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                    {sec.content.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-gold-400/45 bg-gold-100/55 p-6">
                <div className="flex items-start gap-3">
                  <ScrollText className="mt-0.5 h-5 w-5 shrink-0 text-maroon-700" />
                  <p className="text-xs leading-relaxed text-ink-700 sm:text-sm">
                    <strong className="text-forest-900">Questions on School Terms?</strong> Speak
                    directly with Main Reception at{' '}
                    <strong className="text-forest-900">{SCHOOL.primaryPhone}</strong> or email{' '}
                    <a
                      href={`mailto:${SCHOOL.email}`}
                      className="font-semibold text-forest-900 underline"
                    >
                      {SCHOOL.email}
                    </a>
                    .
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-forest-900 px-4 py-2 text-xs font-semibold text-ivory-50 hover:bg-forest-700"
                >
                  Contact School
                  <ArrowRight className="h-3.5 w-3.5 text-gold-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
