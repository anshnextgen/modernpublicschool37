import { useState } from 'react'
import { MessageCircle, X, Phone, Send } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { SCHOOL } from '../../data/schoolData'
import { buildSafeWhatsAppUrl } from '../../lib/security'
import { toast } from 'sonner'

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false)
  const [cls, setCls] = useState('Pre-Nursery')
  const [note, setNote] = useState('')

  const waUrl = buildSafeWhatsAppUrl(
    SCHOOL.whatsappNumber,
    `Namaste! I am enquiring about Modern Public School, Sector 37, Faridabad (Admission 2027-28 for Class ${cls}). ${note}`
  )

  return (
    <div className="fixed right-4 bottom-[84px] lg:bottom-6 lg:right-6 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-[min(88vw,310px)] overflow-hidden rounded-2xl border border-[#C89B3C]/40 bg-[#FDFBF7] shadow-[0_24px_60px_rgba(9,28,21,0.28)]"
          >
            <div className="flex items-center justify-between bg-[#0F2E22] px-4 py-3 text-[#FAF7F2]">
              <div>
                <div className="font-display text-lg font-bold leading-none text-[#DFB95E]">
                  Admissions Helpdesk
                </div>
                <div className="text-[10px] text-[#FAF7F2]/75 mt-1">
                  MPS Sector 37 · {SCHOOL.receptionHours}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp helper"
                className="rounded-full p-1 text-[#FAF7F2]/80 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4 space-y-3 text-xs text-[#33423B]">
              <p className="leading-relaxed">
                Quick WhatsApp message for admissions, fee structure, or campus visits.
              </p>
              <label className="block font-semibold text-[#0F2E22]">
                Class Seeking Admission
                <select
                  value={cls}
                  onChange={(e) => setCls(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#E4DCCB] bg-[#FAF7F2] px-3 py-2 text-xs font-medium outline-none focus:border-[#0F2E22]"
                >
                  {['Pre-Nursery', 'LKG', 'UKG', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'XI'].map((c) => (
                    <option key={c} value={c}>Class {c}</option>
                  ))}
                </select>
              </label>
              <label className="block font-semibold text-[#0F2E22]">
                Optional Question
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Bus route / fee details / tour..."
                  className="mt-1 w-full rounded-lg border border-[#E4DCCB] bg-[#FAF7F2] px-3 py-2 text-xs outline-none focus:border-[#0F2E22]"
                />
              </label>
              <div className="flex gap-2 pt-1">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    toast.success('Opening WhatsApp Admissions enquiry')
                    setOpen(false)
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1E874B] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-[#176E3C] transition shadow-sm"
                >
                  <Send className="h-3.5 w-3.5" />
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${SCHOOL.phones[0].tel}`}
                  aria-label="Call reception"
                  className="inline-flex items-center justify-center rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-3 text-[#0F2E22] hover:border-[#C89B3C]"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
              <p className="text-[10px] text-[#56665F]">
                Landline: <span className="font-mono-code font-semibold">0129-2272727</span> · <span className="font-mono-code font-semibold">0129-4136037</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        aria-label="Open WhatsApp Admission Enquiry"
        className="group flex h-12 sm:h-13 items-center gap-2 rounded-full bg-[#1E874B] pl-3.5 pr-4 text-white shadow-[0_12px_32px_rgba(15,46,34,0.38)] ring-2 ring-[#DFB95E]/60 hover:bg-[#176E3C] active:scale-95 transition"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
          WhatsApp Enquiry
        </span>
      </button>
    </div>
  )
}
