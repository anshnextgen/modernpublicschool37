import { useEffect, useState, useMemo, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, ArrowRight, FileText, Users, Phone, BookOpen, Award, Building2, ShieldCheck, X } from 'lucide-react'
import { NAV_ITEMS, SCHOOL } from '../../data/schoolData'
import facultyData from '../../data/faculty.json'

interface SearchItem {
  label: string
  category: string
  to: string
  description: string
  external?: boolean
}

const EXTRA_ITEMS: SearchItem[] = [
  { label: 'Class X & XII Fee Calculator (2026–27)', category: 'Admissions', to: '/admission#calculator', description: 'Calculate exact admission, monthly & annual tuition + bus fees' },
  { label: 'Bus Routes & Conveyance Zones', category: 'Transport', to: '/school-conveyance', description: '15 Faridabad & Delhi border zones from ₹1,400 to ₹2,070/mo' },
  { label: 'Privacy Policy (DPDP Act 2023)', category: 'Legal', to: '/privacy-policy', description: 'Student & parent data protection policy' },
  { label: 'Terms & Conditions', category: 'Legal', to: '/terms-conditions', description: 'Haryana Education Rules 2003, fee & website terms' },
  { label: 'CampusPro Parent / Fee Portal', category: 'Portal', to: SCHOOL.campusProUrl, description: 'Pay fees, view homework & attendance online', external: true },
  { label: 'Call School Reception (0129-2272727)', category: 'Contact', to: 'tel:+911292272727', description: 'Open working days 8:30 a.m. – 3:00 p.m.', external: true },
]

export function CommandSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const navigate = useNavigate()

  const allItems = useMemo<SearchItem[]>(() => {
    const navFlat: SearchItem[] = []
    for (const item of NAV_ITEMS) {
      navFlat.push({
        label: item.label,
        category: 'Navigation',
        to: item.to,
        description: item.description || `Go to ${item.label}`,
      })
      if (item.children) {
        for (const child of item.children) {
          navFlat.push({
            label: child.label,
            category: item.label,
            to: child.to,
            description: child.description,
          })
        }
      }
    }
    const facultyItems: SearchItem[] = facultyData.slice(0, 95).map((f) => ({
      label: f.name,
      category: 'Faculty',
      to: `/faculty?q=${encodeURIComponent(f.name)}`,
      description: `${f.post} · ${f.qualification}`,
    }))
    return [...navFlat, ...EXTRA_ITEMS, ...facultyItems]
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems.slice(0, 10)
    return allItems
      .filter(
        (it) =>
          it.label.toLowerCase().includes(q) ||
          it.category.toLowerCase().includes(q) ||
          it.description.toLowerCase().includes(q)
      )
      .slice(0, 12)
  }, [query, allItems])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      setQuery('')
      setActiveIdx(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const go = (item: SearchItem) => {
    onClose()
    if (item.external) {
      if (item.to.startsWith('tel:')) {
        window.location.href = item.to
      } else {
        window.open(item.to, '_blank', 'noopener,noreferrer')
      }
    } else {
      navigate(item.to)
    }
  }

  const getIcon = (cat: string) => {
    if (cat === 'Faculty') return <Users className="h-4 w-4" />
    if (cat === 'Contact') return <Phone className="h-4 w-4" />
    if (cat === 'Disclosures') return <ShieldCheck className="h-4 w-4" />
    if (cat === 'Admissions') return <BookOpen className="h-4 w-4" />
    if (cat === 'Our Strength') return <Award className="h-4 w-4" />
    if (cat === 'At School') return <Building2 className="h-4 w-4" />
    return <FileText className="h-4 w-4" />
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
      aria-label="Quick site search"
      className="fixed inset-0 z-50 m-auto w-[min(94dvw,40rem)] max-h-[82dvh] rounded-2xl border border-[#C89B3C]/35 bg-[#FDFBF7] p-0 text-[#16211C] shadow-2xl backdrop:bg-[#091C15]/65 backdrop:backdrop-blur-sm open:flex open:flex-col overflow-hidden"
    >
      <div className="flex items-center gap-3 border-b border-[#E4DCCB] px-4 py-3.5 bg-[#FAF7F2]">
        <Search className="h-5 w-5 text-[#153A2B] shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActiveIdx(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setActiveIdx((i) => Math.min(i + 1, results.length - 1))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setActiveIdx((i) => Math.max(i - 1, 0))
            } else if (e.key === 'Enter' && results[activeIdx]) {
              e.preventDefault()
              go(results[activeIdx])
            }
          }}
          placeholder="Search pages, fees, bus routes, CBSE disclosures, 95 teachers…"
          className="w-full bg-transparent text-sm sm:text-base outline-none placeholder:text-[#56665F]"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close search"
          className="rounded-lg p-1.5 text-[#56665F] hover:bg-[#E4DCCB]/50 hover:text-[#0F2E22] transition"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="overflow-y-auto overscroll-contain p-2 space-y-1 max-h-[60dvh]">
        {results.length === 0 ? (
          <div className="px-4 py-10 text-center text-sm text-[#56665F]">
            No matches for “{query}”. Try searching <span className="font-semibold text-[#0F2E22]">Fee</span>, <span className="font-semibold text-[#0F2E22]">Book List</span>, <span className="font-semibold text-[#0F2E22]">Appendix</span>, or a teacher’s name.
          </div>
        ) : (
          results.map((item, idx) => (
            <button
              key={`${item.category}-${item.label}-${idx}`}
              type="button"
              onClick={() => go(item)}
              onMouseEnter={() => setActiveIdx(idx)}
              className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                idx === activeIdx
                  ? 'bg-[#0F2E22] text-[#FAF7F2]'
                  : 'text-[#16211C] hover:bg-[#F1ECE2]'
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  idx === activeIdx
                    ? 'bg-[#C89B3C]/25 text-[#DFB95E]'
                    : 'bg-[#E5EFE9] text-[#153A2B]'
                }`}
              >
                {getIcon(item.category)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-semibold text-sm">{item.label}</span>
                  <span
                    className={`hidden sm:inline-block rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                      idx === activeIdx
                        ? 'bg-white/10 text-[#DFB95E]'
                        : 'bg-[#E4DCCB]/70 text-[#33423B]'
                    }`}
                  >
                    {item.category}
                  </span>
                </div>
                <p
                  className={`truncate text-xs mt-0.5 ${
                    idx === activeIdx ? 'text-[#FAF7F2]/75' : 'text-[#56665F]'
                  }`}
                >
                  {item.description}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 opacity-70" />
            </button>
          ))
        )}
      </div>

      <div className="hidden sm:flex items-center justify-between border-t border-[#E4DCCB] bg-[#FAF7F2] px-4 py-2 text-[11px] text-[#56665F]">
        <span>Use ↑ ↓ to navigate · Enter to open · Esc to close</span>
        <span className="font-mono-code text-[#0F2E22]">CBSE Aff. {SCHOOL.affiliationNo}</span>
      </div>
    </dialog>
  )
}
