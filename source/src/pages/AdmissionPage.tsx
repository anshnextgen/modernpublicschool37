import { useState, useMemo } from 'react'
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Calculator,
  Calendar,
  Phone,
  Bus,
  ZoomIn,
  MessageCircle,
} from 'lucide-react'
import { toast } from 'sonner'
import {
  ADMISSION_DOCUMENTS,
  CONVEYANCE_ZONES,
  FEE_STRUCTURE_2026,
  SCHOOL,
} from '../data/schoolData'
import { formatINR } from '../lib/utils'
import { buildSafeWhatsAppUrl } from '../lib/security'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeader } from '../components/ui/SectionHeader'
import { LightboxModal } from '../components/ui/LightboxModal'

const OFFICIAL_SHEETS = [
  {
    src: './assets/docs/documents-required-list-2026.jpg',
    title: 'Documents Required for Admission (2026–27)',
    caption: 'Official Principal’s checklist for registration scrutiny.',
  },
  {
    src: './assets/docs/fee-structure-new-2026-27.jpg',
    title: 'Fee Structure — New Admission (2026–27)',
    caption: 'Official Haryana Education Rules 2003 Form-6 schedule.',
  },
  {
    src: './assets/docs/fee-structure-old-2026-27.jpg',
    title: 'Fee Structure — Existing Students (2026–27)',
    caption: 'Official composite monthly & bi-monthly schedule.',
  },
  {
    src: './assets/docs/conveyance-list-2026.jpg',
    title: 'Conveyance Fee Chart (2026–27)',
    caption: '15 Faridabad & Delhi border zones (charged for 11 months).',
  },
]

export function AdmissionPage() {
  const [studentType, setStudentType] = useState<'new' | 'existing'>('new')
  const [selectedClass, setSelectedClass] = useState('Pre-Nursery')
  const [busZoneIdx, setBusZoneIdx] = useState<number>(-1)
  const [sheetIdx, setSheetIdx] = useState<number | null>(null)
  const [dob, setDob] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ parent: '', phone: '', student: '', targetClass: 'Pre-Nursery', message: '' })

  const calculation = useMemo(() => {
    const monthly = FEE_STRUCTURE_2026.monthlyComposite[selectedClass] ?? 3810
    const admFee = studentType === 'new' ? (FEE_STRUCTURE_2026.admissionFee[selectedClass] ?? 19000) : 0
    const busMonthly = busZoneIdx >= 0 ? CONVEYANCE_ZONES[busZoneIdx].monthlyFee : 0
    const annualTuition = monthly * 12
    const annualBus = busMonthly * 11
    return {
      monthly,
      admFee,
      busMonthly,
      annualTuition,
      annualBus,
      grandTotal: admFee + annualTuition + annualBus,
      schedule: FEE_STRUCTURE_2026.installments.map((inst) => ({
        ...inst,
        tuition: monthly * inst.multiplier,
        admission: inst.includesAdmission ? admFee : 0,
        total: monthly * inst.multiplier + (inst.includesAdmission ? admFee : 0),
      })),
    }
  }, [selectedClass, studentType, busZoneIdx])

  const ageEligibility = useMemo(() => {
    if (!dob) return null
    const birth = new Date(dob)
    const cutoff = new Date('2027-04-01')
    if (isNaN(birth.getTime()) || birth > cutoff) return { label: 'Please enter a valid date of birth', tone: 'neutral' }
    const years = (cutoff.getTime() - birth.getTime()) / (365.25 * 24 * 3600 * 1000)
    if (years >= 5) return { label: `Eligible for Upper K.G. / Class I (${years.toFixed(1)} yrs as on 1 Apr 2027)`, tone: 'ok' }
    if (years >= 4) return { label: `Eligible for Lower K.G. (${years.toFixed(1)} yrs as on 1 Apr 2027)`, tone: 'ok' }
    if (years >= 3) return { label: `Eligible for Pre-Nursery (${years.toFixed(1)} yrs as on 1 Apr 2027)`, tone: 'ok' }
    return { label: `Below minimum 3+ yrs age criteria (${years.toFixed(1)} yrs as on 1 Apr 2027)`, tone: 'warn' }
  }, [dob])

  return (
    <div>
      <PageHero
        eyebrow="Admissions · Session 2027–28"
        title="Simple, Transparent Admissions"
        subtitle="Admissions open in the first week of December each year. Explore eligibility, required documents, official 2026–27 fee charts, and our interactive annual estimator."
        breadcrumbs={[{ label: 'Admission' }]}
        image="./assets/images/admin-reception-1.jpg"
        badge="Pre-Nursery to VIII Open"
      />

      {/* Age Criteria & Eligibility Checker */}
      <section className="py-14 sm:py-18 surface-grain">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeader
                eyebrow="Pre-Primary & General Procedure"
                title="Stress-Free Entry for Young Learners"
              />
              <p className="text-[15px] leading-relaxed text-[#33423B]">
                The admission process for Pre-Primary classes is specially simplified so parents and children experience zero stress. Seats are limited and offered on a first-come, first-served basis without discrimination. Our Receptionist is available on every working day ({SCHOOL.receptionHours}) to assist you in person.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                {[
                  { cls: 'Pre-Nursery', age: '3+ Years', note: 'As on 1st April' },
                  { cls: 'Lower K.G.', age: '4+ Years', note: 'As on 1st April' },
                  { cls: 'Upper K.G.', age: '5+ Years', note: 'As on 1st April' },
                ].map((c) => (
                  <div key={c.cls} className="rounded-2xl border border-[#C89B3C]/35 bg-[#FDFBF7] p-5 text-center shadow-sm">
                    <div className="text-xs font-bold uppercase tracking-widest text-[#6E2328]">{c.cls}</div>
                    <div className="font-display text-3xl font-bold text-[#0F2E22] mt-1">{c.age}</div>
                    <div className="text-xs text-[#56665F] mt-0.5">{c.note}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E4DCCB] bg-[#0F2E22] text-[#FAF7F2] p-6 sm:p-7 shadow-xl">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DFB95E]">
                  <Calendar className="h-4 w-4" />
                  Pre-Primary Age Checker
                </div>
                <h3 className="font-display text-2xl font-bold mt-2">Check Session 2027–28 Eligibility</h3>
                <p className="text-xs text-[#FAF7F2]/75 mt-1">Calculated strictly as on 1st April 2027.</p>
                <label className="block mt-5 text-xs font-semibold text-[#DFB95E]">
                  Child’s Date of Birth
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#C89B3C]/40 bg-[#091C15] px-4 py-3 text-sm text-[#FAF7F2] outline-none focus:border-[#DFB95E]"
                  />
                </label>
                {ageEligibility && (
                  <div
                    className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium ${
                      ageEligibility.tone === 'ok'
                        ? 'bg-[#296B50]/40 text-[#EED48F] border border-[#DFB95E]/40'
                        : 'bg-[#6E2328]/50 text-[#FAF7F2] border border-white/15'
                    }`}
                  >
                    {ageEligibility.label}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Fee Structure & Calculator (2026–27) */}
      <section id="calculator" className="py-16 bg-[#F1ECE2]/75 border-y border-[#E4DCCB] scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Session 2026–27 Official Data"
            title="Interactive Fee Estimator & Schedule"
            subtitle="Transcribed directly from Modern Public School’s official Form-6 fee sheets. Select student status, class, and optional conveyance route."
          />

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Controls + Summary */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl border border-[#E4DCCB] bg-[#FDFBF7] p-6 shadow-sm space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0F2E22]">
                  <Calculator className="h-4 w-4 text-[#C89B3C]" />
                  Configure Estimate
                </div>

                <div className="grid grid-cols-2 rounded-full bg-[#F1ECE2] p-1">
                  {(['new', 'existing'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setStudentType(t)}
                      className={`rounded-full py-2 text-xs sm:text-sm font-bold transition ${
                        studentType === t ? 'bg-[#0F2E22] text-[#DFB95E] shadow' : 'text-[#33423B]'
                      }`}
                    >
                      {t === 'new' ? 'New Admission' : 'Existing Student'}
                    </button>
                  ))}
                </div>

                <label className="block text-xs font-bold uppercase tracking-wider text-[#56665F]">
                  Select Class
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-4 py-3 text-sm font-semibold text-[#16211C] outline-none focus:border-[#0F2E22]"
                  >
                    {FEE_STRUCTURE_2026.classes.map((c) => (
                      <option key={c} value={c}>Class {c}</option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs font-bold uppercase tracking-wider text-[#56665F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Bus className="h-3.5 w-3.5 text-[#C89B3C]" />
                    Optional School Conveyance (11 months)
                  </span>
                  <select
                    value={busZoneIdx}
                    onChange={(e) => setBusZoneIdx(Number(e.target.value))}
                    className="mt-2 w-full rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-4 py-3 text-sm font-medium text-[#16211C] outline-none focus:border-[#0F2E22]"
                  >
                    <option value={-1}>No Bus / Self Transport</option>
                    {CONVEYANCE_ZONES.map((z, idx) => (
                      <option key={z.sno} value={idx}>
                        Zone {z.sno}: {z.stops.join(', ')} ({formatINR(z.monthlyFee)}/mo)
                      </option>
                    ))}
                  </select>
                </label>

                {/* Result Breakdown */}
                <div className="rounded-2xl bg-[#0F2E22] text-[#FAF7F2] p-5 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#FAF7F2]/75">One-Time Admission Fee</span>
                    <span className="font-mono-code font-semibold">{formatINR(calculation.admFee)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#FAF7F2]/75">Monthly Composite Fee</span>
                    <span className="font-mono-code font-semibold">{formatINR(calculation.monthly)}/mo</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#FAF7F2]/75">Annual Composite (12 mos)</span>
                    <span className="font-mono-code font-semibold">{formatINR(calculation.annualTuition)}</span>
                  </div>
                  {calculation.busMonthly > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#FAF7F2]/75">Annual Conveyance (11 mos)</span>
                      <span className="font-mono-code font-semibold">{formatINR(calculation.annualBus)}</span>
                    </div>
                  )}
                  <div className="border-t border-[#C89B3C]/35 pt-3 flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-widest text-[#DFB95E] font-bold">
                      Estimated Annual Total
                    </span>
                    <span className="font-display text-3xl font-bold text-[#DFB95E]">
                      {formatINR(calculation.grandTotal)}
                    </span>
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed text-[#56665F]">
                  Excludes optional excursions & CBSE board exam fees. Always cross-verify with the official signed sheet below.
                </p>
              </div>
            </div>

            {/* 9-Installment Table */}
            <div className="lg:col-span-7 space-y-5">
              <div
                className="mps-table-wrap shadow-sm"
                tabIndex={0}
                role="region"
                aria-label={`Fee installment schedule for Class ${selectedClass}`}
              >
                <table className="mps-table mps-table-stack">
                  <thead>
                    <tr>
                      <th>S.No.</th>
                      <th>Period</th>
                      <th>Last Date</th>
                      <th>Admission</th>
                      <th>Composite</th>
                      <th>Total Payable</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calculation.schedule.map((row) => (
                      <tr key={row.sno}>
                        <td data-label="S.No." className="font-mono-code text-xs">{row.sno}</td>
                        <td data-label="Period" className="font-semibold text-[#0F2E22]">{row.month}</td>
                        <td data-label="Last Date" className="text-xs text-[#6E2328] font-medium">{row.due}</td>
                        <td data-label="Admission" className="font-mono-code text-sm">{row.admission ? formatINR(row.admission) : '—'}</td>
                        <td data-label="Composite" className="font-mono-code text-sm">{formatINR(row.tuition)}</td>
                        <td data-label="Total Payable" className="font-mono-code font-bold text-[#0F2E22]">{formatINR(row.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-2xl border border-[#E4DCCB] bg-[#FDFBF7] p-5">
                <h4 className="font-display text-xl font-bold text-[#0F2E22] mb-3">Important Fee Notes</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#33423B]">
                  {FEE_STRUCTURE_2026.notes.map((n) => (
                    <li key={n} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#296B50] shrink-0 mt-0.5" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents + Official Printable Sheets */}
      <section className="py-16 surface-grain">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Registration Checklist"
                title="Required Documents"
                subtitle="Registration form is issued only after verification and matching of all details across the documents below."
              />
              <ul className="mt-6 space-y-3">
                {ADMISSION_DOCUMENTS.map((doc, i) => (
                  <li key={doc} className="flex items-start gap-3 rounded-2xl border border-[#E4DCCB] bg-[#FDFBF7] p-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F2E22] font-mono-code text-xs font-bold text-[#DFB95E]">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-[#16211C] pt-0.5">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admission Enquiry Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#C89B3C]/35 bg-[#FDFBF7] p-6 sm:p-8 shadow-[0_18px_50px_rgba(15,46,34,0.08)]">
                <SectionHeader
                  eyebrow="Direct Desk"
                  title="Request Admission Callback"
                  subtitle={`Or call reception directly at ${SCHOOL.primaryPhone} / 0129-4136037.`}
                />
                {submitted ? (
                  <div className="mt-6 rounded-2xl border border-[#296B50]/30 bg-[#E5EFE9] p-6 text-center space-y-2">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#0F2E22]" />
                    <h4 className="font-display text-2xl font-bold text-[#0F2E22]">Enquiry Prepared</h4>
                    <p className="text-sm text-[#33423B]">
                      This static preview cannot auto-submit to the server yet. Please call our Admissions Desk at{' '}
                      <a href="tel:+911292272727" className="font-bold text-[#6E2328] underline">0129-2272727</a>{' '}
                      or email <a href={`mailto:${SCHOOL.email}`} className="font-bold text-[#6E2328] underline">{SCHOOL.email}</a>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-3 rounded-full bg-[#0F2E22] px-5 py-2 text-xs font-semibold text-[#FAF7F2]"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      setSubmitted(true)
                    }}
                    className="mt-6 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block text-xs font-semibold text-[#33423B]">
                        Parent / Guardian Name *
                        <input
                          required
                          type="text"
                          value={form.parent}
                          onChange={(e) => setForm({ ...form, parent: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0F2E22]"
                        />
                      </label>
                      <label className="block text-xs font-semibold text-[#33423B]">
                        Mobile Number *
                        <input
                          required
                          type="tel"
                          pattern="[0-9+\-\s]{10,14}"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXXXXXXX"
                          className="mt-1.5 w-full rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0F2E22]"
                        />
                      </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block text-xs font-semibold text-[#33423B]">
                        Student Name *
                        <input
                          required
                          type="text"
                          value={form.student}
                          onChange={(e) => setForm({ ...form, student: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0F2E22]"
                        />
                      </label>
                      <label className="block text-xs font-semibold text-[#33423B]">
                        Class Seeking Admission
                        <select
                          value={form.targetClass}
                          onChange={(e) => setForm({ ...form, targetClass: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0F2E22]"
                        >
                          {FEE_STRUCTURE_2026.classes.map((c) => (
                            <option key={c} value={c}>Class {c}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <label className="block text-xs font-semibold text-[#33423B]">
                      Questions / Locality (for Bus Route)
                      <textarea
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-3.5 py-2.5 text-sm outline-none focus:border-[#0F2E22]"
                      />
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="submit"
                        onClick={() => {
                          if (form.parent && form.phone && form.student) {
                            toast.success('Enquiry summary prepared! You can also send it via WhatsApp.')
                          }
                        }}
                        className="flex-1 rounded-full bg-[#0F2E22] px-5 py-3 text-sm font-bold text-[#DFB95E] hover:bg-[#1D4E3A] transition shadow-md"
                      >
                        Prepare Summary
                      </button>
                      <a
                        href={buildSafeWhatsAppUrl(
                          SCHOOL.whatsappNumber,
                          `Namaste! Admission 2027-28 Enquiry\nParent: ${form.parent || '-'}\nStudent: ${form.student || '-'}\nClass: ${form.targetClass}\nEst. Annual Fee (2026-27 ref): ${formatINR(calculation.grandTotal)}\nMessage: ${form.message || '-'}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => toast.success('Opening WhatsApp with your fee estimate')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1E874B] px-5 py-3 text-sm font-bold text-white hover:bg-[#176E3C] transition shadow-sm"
                      >
                        <MessageCircle className="h-4 w-4" /> WhatsApp
                      </a>
                      <a
                        href="tel:+911292272727"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0F2E22]/25 px-4 py-3 text-sm font-semibold text-[#0F2E22] hover:bg-[#E5EFE9] transition"
                      >
                        <Phone className="h-4 w-4" /> Call
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Official Scanned Sheets Gallery */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <SectionHeader
                eyebrow="Official Downloads"
                title="Signed Circulars & Fee Sheets"
              />
              <a
                href="./assets/docs/C1-fee-structure-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#6E2328] px-5 py-2.5 text-xs font-bold text-[#FAF7F2] hover:bg-[#55181C] transition self-start"
              >
                <FileText className="h-4 w-4" />
                Download Combined Fee PDF
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {OFFICIAL_SHEETS.map((sheet, idx) => (
                <div key={sheet.src} className="group rounded-2xl border border-[#E4DCCB] bg-[#FDFBF7] overflow-hidden shadow-sm">
                  <button
                    type="button"
                    onClick={() => setSheetIdx(idx)}
                    className="relative block w-full aspect-[4/3] overflow-hidden bg-[#F1ECE2]"
                  >
                    <img
                      src={sheet.src}
                      alt={sheet.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#091C15]/0 group-hover:bg-[#091C15]/45 transition">
                      <ZoomIn className="h-7 w-7 text-[#DFB95E] opacity-0 group-hover:opacity-100 transition" />
                    </span>
                  </button>
                  <div className="p-4 flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-sm text-[#0F2E22]">{sheet.title}</div>
                      <p className="text-xs text-[#56665F] mt-0.5">{sheet.caption}</p>
                    </div>
                    <a
                      href={sheet.src}
                      download
                      aria-label={`Download ${sheet.title}`}
                      className="shrink-0 rounded-lg bg-[#E5EFE9] p-2 text-[#0F2E22] hover:bg-[#0F2E22] hover:text-[#DFB95E] transition"
                    >
                      <Download className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={OFFICIAL_SHEETS}
        index={sheetIdx}
        onClose={() => setSheetIdx(null)}
        onChange={setSheetIdx}
      />
    </div>
  )
}
