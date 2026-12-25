import { useState } from 'react'
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { SCHOOL } from '../data/schoolData'
import { buildSafeMailtoUrl } from '../lib/security'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeader } from '../components/ui/SectionHeader'

export function ContactPage() {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  return (
    <div>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Modern Public School"
        subtitle="Parents seeking admission or academic guidance may visit our reception desk on any working day between 8:30 a.m. and 3:00 p.m."
        breadcrumbs={[{ label: 'Contact Us' }]}
        image="./assets/images/admin-entrance.jpg"
        badge={`CBSE Aff. ${SCHOOL.affiliationNo}`}
      />

      <section className="py-16 surface-grain">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Info Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl border border-[#E4DCCB] bg-[#0F2E22] p-6 sm:p-7 text-[#FAF7F2] shadow-lg space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C89B3C]/20 text-[#DFB95E]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-[#DFB95E]">Postal Address</div>
                    <p className="text-sm mt-1 leading-relaxed">{SCHOOL.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C89B3C]/20 text-[#DFB95E]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-[#DFB95E]">At Reception</div>
                    <p className="text-sm mt-1">{SCHOOL.receptionHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C89B3C]/20 text-[#DFB95E]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-[#DFB95E]">Email</div>
                    <a href={`mailto:${SCHOOL.email}`} className="text-[13px] sm:text-sm mt-1 block hover:text-[#DFB95E] whitespace-nowrap">
                      {SCHOOL.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C89B3C]/20 text-[#DFB95E]">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-[#DFB95E]">Affiliation</div>
                    <p className="text-sm mt-1 font-mono-code">CBSE Aff. No. {SCHOOL.affiliationNo} · School Code {SCHOOL.schoolCode}</p>
                  </div>
                </div>
              </div>

              {/* All 5 Real Telephone Lines */}
              <div className="rounded-3xl border border-[#E4DCCB] bg-[#FDFBF7] p-6 shadow-sm">
                <h3 className="font-display text-2xl font-bold text-[#0F2E22] mb-4">Official Telephone Lines</h3>
                <div className="space-y-2.5">
                  {SCHOOL.phones.map((p) => (
                    <a
                      key={p.display}
                      href={`tel:${p.tel}`}
                      className="flex items-center justify-between rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-4 py-3 hover:border-[#C89B3C] hover:bg-[#F1ECE2] transition"
                    >
                      <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#16211C]">
                        <Phone className="h-4 w-4 text-[#0F2E22]" />
                        {p.label}
                      </span>
                      <span className="font-mono-code text-sm font-bold text-[#6E2328]">{p.display}</span>
                    </a>
                  ))}
                </div>
                <div className="mt-4 rounded-xl bg-[#E5EFE9] p-3.5 text-xs text-[#0F2E22] flex items-center justify-between gap-2">
                  <span>CampusPro Login Support ({SCHOOL.campusProSupportName}):</span>
                  <a href={`tel:+91${SCHOOL.campusProSupportPhone}`} className="font-mono-code font-bold underline">
                    {SCHOOL.campusProSupportPhone}
                  </a>
                </div>
              </div>
            </div>

            {/* Write to Us Form + Map */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-3xl border border-[#E4DCCB] bg-[#FDFBF7] p-6 sm:p-8 shadow-sm">
                <SectionHeader
                  eyebrow="Write To Us"
                  title="We Love To Hear From You"
                  subtitle="Share your message below — or open your email app directly to reach our office."
                />
                {sent ? (
                  <div className="mt-6 rounded-2xl border border-[#296B50]/30 bg-[#E5EFE9] p-6 text-center space-y-2">
                    <CheckCircle2 className="mx-auto h-9 w-9 text-[#0F2E22]" />
                    <div className="font-display text-2xl font-bold text-[#0F2E22]">Ready to Send</div>
                    <p className="text-sm text-[#33423B]">
                      Click below to launch this message straight to <span className="font-semibold">{SCHOOL.email}</span>, or call <a href="tel:+911292272727" className="underline font-semibold text-[#6E2328]">0129-2272727</a>.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <a
                        href={buildSafeMailtoUrl(
                          SCHOOL.email,
                          `Website Enquiry from ${name}`,
                          `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`
                        )}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0F2E22] px-5 py-2.5 text-sm font-bold text-[#DFB95E]"
                      >
                        Send via Email App <ExternalLink className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSent(false)}
                        className="rounded-full border border-[#0F2E22]/25 px-5 py-2.5 text-sm font-semibold text-[#0F2E22]"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      setSent(true)
                    }}
                    className="mt-6 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block text-xs font-semibold text-[#33423B]">
                        Full Name *
                        <input
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-4 py-3 text-sm outline-none focus:border-[#0F2E22]"
                        />
                      </label>
                      <label className="block text-xs font-semibold text-[#33423B]">
                        Phone Number *
                        <input
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-4 py-3 text-sm outline-none focus:border-[#0F2E22]"
                        />
                      </label>
                    </div>
                    <label className="block text-xs font-semibold text-[#33423B]">
                      Email Address
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-4 py-3 text-sm outline-none focus:border-[#0F2E22]"
                      />
                    </label>
                    <label className="block text-xs font-semibold text-[#33423B]">
                      Message *
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#E4DCCB] bg-[#FAF7F2] px-4 py-3 text-sm outline-none focus:border-[#0F2E22]"
                      />
                    </label>
                    <button
                      type="submit"
                      className="rounded-full bg-[#0F2E22] px-7 py-3 text-sm font-bold text-[#DFB95E] hover:bg-[#1D4E3A] transition shadow-md"
                    >
                      Compose Message
                    </button>
                  </form>
                )}
              </div>

              {/* Embedded Map */}
              <div className="overflow-hidden rounded-3xl border border-[#E4DCCB] bg-white p-2 shadow-sm">
                <iframe
                  title="Modern Public School, Sector 37, Faridabad location map"
                  src="https://maps.google.com/maps?q=Modern%20Public%20School%20Sector%2037%20Faridabad%20Haryana%20121003&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="h-[300px] sm:h-[340px] w-full rounded-2xl border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Reception Photography Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { src: './assets/images/admin-entrance.jpg', label: 'Main Reception Entrance' },
              { src: './assets/images/admin-reception-1.jpg', label: 'Visitor Lounge & Reception Desk' },
              { src: './assets/images/admin-reception-2.jpg', label: 'Parent Help & Enquiry Counter' },
            ].map((img) => (
              <figure key={img.src} className="overflow-hidden rounded-2xl border border-[#E4DCCB] bg-[#FDFBF7] shadow-sm">
                <img src={img.src} alt={img.label} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <figcaption className="px-4 py-2.5 text-xs font-semibold text-[#0F2E22]">{img.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
