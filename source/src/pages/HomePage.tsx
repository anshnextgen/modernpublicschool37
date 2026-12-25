import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BookOpen,
  Bus,
  CalendarDays,
  ChevronRight,
  Compass,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Images,
  Laptop,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Trophy,
  Users,
} from 'lucide-react'
import {
  ANNOUNCEMENTS,
  CLASS_X_TOPPERS,
  CLASS_XII_TOPPERS,
  GALLERY_PHOTOS,
  SCHOOL,
} from '../data/schoolData'
import { LightLifeLoveScene } from '../components/three/LightLifeLoveScene'
import { CampusModel3D } from '../components/three/CampusModel3D'
import { TiltCard3D } from '../components/ui/TiltCard3D'
import { SectionHeader } from '../components/ui/SectionHeader'
import { LightboxModal } from '../components/ui/LightboxModal'
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import confetti from 'canvas-confetti'
import { MessageCircle } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
}

export function HomePage() {
  const navigate = useNavigate()
  const [topperTab, setTopperTab] = useState<'X' | 'XII'>('X')
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const featuredGallery = GALLERY_PHOTOS.filter((g) => g.category === 'Events').slice(0, 8)
  const activeToppers = topperTab === 'X' ? CLASS_X_TOPPERS : CLASS_XII_TOPPERS

  return (
    <div className="overflow-x-clip">
      {/* 1. CINEMATIC HERO WITH 3D ARMILLARY & REAL CAMPUS BACKDROP */}
      <section className="relative bg-[#091C15] text-[#FAF7F2] heritage-grid overflow-hidden">
        {/* Blended real school facade backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-[0.18] mix-blend-luminosity scale-105"
          style={{ backgroundImage: "url('./assets/images/hero-campus.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#091C15] via-[#0F2E22]/92 to-[#153A2B]/80"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#C89B3C]/12 blur-3xl pointer-events-none"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-5 sm:space-y-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#DFB95E]/35 bg-[#0F2E22]/80 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#DFB95E] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Est. {SCHOOL.established} · {SCHOOL.yearsOfExcellence} Years of Excellence</span>
                <span className="hidden sm:inline opacity-40">|</span>
                <span className="hidden sm:inline font-mono-code">CBSE Aff. {SCHOOL.affiliationNo}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[66px] font-bold leading-[1.03] tracking-tight text-[#FAF7F2]">
                Modern Public School
                <span className="block italic font-medium text-[#DFB95E] mt-1 sm:mt-2 text-3xl sm:text-4xl lg:text-[50px]">
                  Light. Life. Love.
                </span>
              </h1>

              <p className="max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#FAF7F2]/80">
                Established in 1974 in Sarai Khwaja, Sector 37, Faridabad — affiliated to CBSE New Delhi up to Class XII. Delivering quality, value-based holistic education with modern pedagogy, air-conditioned Pre-Primary wing, and a warm, disciplined campus community.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  to="/admission"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C89B3C] px-6 py-3.5 text-sm font-bold text-[#091C15] shadow-[0_10px_30px_rgba(200,155,60,0.3)] hover:bg-[#DFB95E] transition active:scale-[0.98]"
                >
                  <GraduationCap className="h-4.5 w-4.5" />
                  Admissions 2027–28 Open
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#campus-3d"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF7F2]/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] backdrop-blur-sm hover:bg-white/10 hover:border-[#DFB95E]/50 transition"
                >
                  <Compass className="h-4 w-4 text-[#DFB95E]" />
                  Explore 3D Campus
                </a>
              </div>

              {/* Compact Key Stats Strip with Spring Animated Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
                <div className="rounded-xl bg-white/[0.04] px-3.5 py-2.5 border border-white/[0.08]">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#DFB95E] leading-none">
                    <AnimatedCounter value={52} suffix="+" />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-wider text-[#FAF7F2]/70">Years Heritage</div>
                </div>
                <div className="rounded-xl bg-white/[0.04] px-3.5 py-2.5 border border-white/[0.08]">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#DFB95E] leading-none">
                    <AnimatedCounter value={95} />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-wider text-[#FAF7F2]/70">Qualified Faculty</div>
                </div>
                <div className="rounded-xl bg-white/[0.04] px-3.5 py-2.5 border border-white/[0.08]">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#DFB95E] leading-none">
                    <AnimatedCounter value={81} />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-wider text-[#FAF7F2]/70">Classrooms</div>
                </div>
                <div className="rounded-xl bg-white/[0.04] px-3.5 py-2.5 border border-white/[0.08]">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#DFB95E] leading-none">
                    <AnimatedCounter value={98.4} decimals={1} suffix="%" />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-wider text-[#FAF7F2]/70">2026 Top Score</div>
                </div>
              </div>
            </motion.div>

            {/* Interactive 3D Hero Sanctuary */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl border border-[#C89B3C]/30 bg-gradient-to-b from-[#153A2B]/65 to-[#091C15]/85 p-2 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm">
                <div className="h-[290px] sm:h-[360px] lg:h-[430px] w-full overflow-hidden rounded-2xl">
                  <LightLifeLoveScene className="h-full w-full" />
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 text-[11px] text-[#FAF7F2]/75">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#DFB95E]" />
                    Interactive 3D Motto Emblem
                  </span>
                  <span className="hidden sm:inline font-mono-code text-[#DFB95E]/85">
                    Drag to rotate
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. MODERN ANNOUNCEMENTS TICKER (Replaces legacy <marquee>) */}
      <div className="border-b border-[#C89B3C]/35 bg-[#6E2328] text-[#FAF7F2] ticker-wrap overflow-hidden">
        <div className="mx-auto flex max-w-7xl items-center">
          <div className="shrink-0 relative flex items-center gap-2 bg-[#55181C] px-4 sm:px-5 py-3 text-xs font-bold uppercase tracking-widest text-[#DFB95E] z-10 border-r border-[#C89B3C]/30 shadow-[8px_0_18px_rgba(85,24,28,0.85)]">
            <CalendarDays className="h-3.5 w-3.5" />
            <span>Notices</span>
          </div>
          <div className="relative overflow-hidden flex-1 py-3 ticker-mask">
            <div className="ticker-track gap-10 pr-10">
              {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((item, i) => (
                <Link
                  key={`${item.id}-${i}`}
                  to={item.to}
                  className="inline-flex items-center gap-2.5 whitespace-nowrap text-xs sm:text-sm hover:text-[#DFB95E] transition"
                >
                  <span className="rounded bg-[#DFB95E]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#DFB95E]">
                    {item.badge}
                  </span>
                  <span className="font-semibold">{item.title}:</span>
                  <span className="text-[#FAF7F2]/85">{item.detail}</span>
                  <span className="text-[#DFB95E]/50 ml-3">◆</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. HERITAGE STORY + REAL CAMPUS SHOWCASE */}
      <section className="py-16 sm:py-22 surface-grain">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              className="lg:col-span-5"
            >
              <div className="relative">
                <div className="overflow-hidden rounded-3xl border border-[#E4DCCB] bg-white p-2 shadow-[0_20px_50px_rgba(15,46,34,0.1)]">
                  <img
                    src="./assets/images/hero-campus.jpg"
                    alt="Modern Public School, Sector 37, Faridabad main campus building"
                    className="aspect-[16/10] w-full rounded-2xl object-cover"
                    loading="eager"
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <img
                    src="./assets/images/campus-garden.jpg"
                    alt="Lush green campus lawns"
                    className="aspect-[4/3] w-full rounded-2xl border border-[#E4DCCB] object-cover shadow-sm"
                    loading="lazy"
                  />
                  <img
                    src="./assets/images/campus-park.jpg"
                    alt="Children's park and play area"
                    className="aspect-[4/3] w-full rounded-2xl border border-[#E4DCCB] object-cover shadow-sm"
                    loading="lazy"
                  />
                </div>
                <div className="hidden sm:flex items-center gap-3 rounded-2xl bg-[#0F2E22] px-4 py-3 text-[#FAF7F2] shadow-xl ring-1 ring-[#C89B3C]/40 absolute -top-5 -right-5">
                  <img
                    src="./assets/images/crest-hq-gold.png"
                    alt=""
                    className="h-10 w-10 object-contain"
                  />
                  <div>
                    <div className="font-mono-code text-xs text-[#DFB95E]">CODE {SCHOOL.schoolCode}</div>
                    <div className="text-[11px] font-semibold">CBSE Aff. {SCHOOL.affiliationNo}</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              className="lg:col-span-7 space-y-5"
            >
              <SectionHeader
                eyebrow="Since 1974 · Sarai Khwaja, Faridabad"
                title="Rooted in Values, Built for Tomorrow"
              />
              <p className="text-[15px] sm:text-base leading-relaxed text-[#33423B]">
                Modern Public School was established in 1974 in the historic walled town of Sarai Khwaja, Haryana. Ever since, the institution has earned eminence across Faridabad and the bordering localities of Delhi by delivering quality CBSE education at an affordable cost.
              </p>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#33423B]">
                Guided by the National Policy of Education, our curriculum harmoniously integrates personal, social, and national values alongside modern teaching methodology, psycho-electronic teaching aids, three computer labs, an air-conditioned Pre-Primary wing, and a rich co-scholastic culture.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { icon: ShieldCheck, title: 'Leadership', text: `${SCHOOL.principal.name} (${SCHOOL.principal.qualification}) — Principal` },
                  { icon: Users, title: 'Governance', text: `${SCHOOL.president.name} — President, SMC` },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex items-start gap-3 rounded-2xl border border-[#E4DCCB] bg-[#FDFBF7] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EFE9] text-[#0F2E22]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#6E2328]">{title}</div>
                      <div className="text-sm font-semibold text-[#16211C] mt-0.5">{text}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/legacy"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F2E22] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#1D4E3A] transition"
                >
                  Read Our 52-Year Story
                  <ArrowRight className="h-4 w-4 text-[#DFB95E]" />
                </Link>
                <Link
                  to="/organisational-structure"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0F2E22]/25 px-5 py-2.5 text-sm font-semibold text-[#0F2E22] hover:bg-[#E5EFE9] transition"
                >
                  Management Committee
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. THE MOTTO TRIPTYCH: LIGHT! LIFE!! LOVE!!! */}
      <section className="py-14 sm:py-20 bg-[#F1ECE2]/70 border-y border-[#E4DCCB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Our Guiding Philosophy"
            title="Light! Life!! Love!!!"
            subtitle="Three enduring ideals that shape every classroom, playground, and citizen nurtured at Modern Public School."
            align="center"
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SCHOOL.motto.map((m, idx) => (
              <TiltCard3D
                key={m.word}
                className="h-full rounded-3xl border border-[#E4DCCB] bg-[#FDFBF7] p-7 sm:p-8 shadow-[0_14px_40px_rgba(15,46,34,0.06)]"
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="font-mono-code text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
                    style={{ backgroundColor: `${m.color}1F`, color: idx === 0 ? '#8E6716' : m.color }}
                  >
                    0{idx + 1} · {m.sanskrit}
                  </span>
                  <Sun className="h-5 w-5" style={{ color: m.color }} />
                </div>
                <h3 className="font-display text-4xl font-bold text-[#0F2E22]">{m.word}</h3>
                <div className="mt-3 h-0.5 w-12 rounded-full" style={{ backgroundColor: m.color }} />
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#33423B]">{m.meaning}</p>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 2026 CBSE BOARD TOPPERS HALL OF FAME */}
      <section className="relative py-16 sm:py-22 bg-[#0F2E22] text-[#FAF7F2] heritage-grid overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="CBSE Board Results 2026"
              title="Celebrating Our Scholars"
              subtitle="44 students in Class X and 13 students in Class XII scored 90% and above in aggregate."
              light
            />
            <div className="inline-flex rounded-full border border-[#C89B3C]/35 bg-[#091C15]/70 p-1 self-start sm:self-auto">
              {(['X', 'XII'] as const).map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setTopperTab(cls)}
                  className={`rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition ${
                    topperTab === cls
                      ? 'bg-[#C89B3C] text-[#091C15] shadow-md'
                      : 'text-[#FAF7F2]/80 hover:text-white'
                  }`}
                >
                  Class {cls} Toppers
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {activeToppers.map((student) => (
              <TiltCard3D
                key={student.name}
                className="rounded-3xl border border-[#C89B3C]/35 bg-gradient-to-b from-white/[0.08] to-white/[0.03] p-6 text-center backdrop-blur-sm"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C89B3C]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#DFB95E] mb-4">
                  <Trophy className="h-3.5 w-3.5" />
                  Rank #{student.rank} · {student.stream}
                </div>
                <div className="mx-auto h-32 w-32 sm:h-36 sm:w-36 overflow-hidden rounded-full ring-4 ring-[#C89B3C] shadow-[0_12px_35px_rgba(0,0,0,0.4)] bg-[#6E2328]">
                  <img
                    src={student.image}
                    alt={`${student.name} — ${student.pct}%`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <h3 className="mt-5 font-display text-2xl sm:text-[26px] font-bold text-[#FAF7F2]">
                  {student.name}
                </h3>
                <div className="mt-1 font-mono-code text-3xl font-bold text-[#DFB95E]">
                  {student.pct.toFixed(topperTab === 'XII' ? 2 : 1)}%
                </div>
              </TiltCard3D>
            ))}
          </div>

          <div className="mt-10 flex flex-col lg:flex-row items-center justify-between gap-4 rounded-2xl border border-[#C89B3C]/25 bg-[#091C15]/70 px-5 sm:px-6 py-4">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs sm:text-sm">
              <span className="rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-1.5">
                <strong className="text-[#DFB95E] font-mono-code">99</strong> students 90%+ in Class X English
              </span>
              <span className="rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-1.5">
                <strong className="text-[#DFB95E] font-mono-code">82</strong> students 90%+ in Class X IT
              </span>
              <span className="rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-1.5">
                <strong className="text-[#DFB95E] font-mono-code">32</strong> students 90%+ in Class XII English
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  confetti({
                    particleCount: 65,
                    spread: 70,
                    origin: { y: 0.65 },
                    colors: ['#DFB95E', '#C89B3C', '#296B50', '#FAF7F2'],
                  })
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB95E]/40 bg-[#153A2B] px-4 py-2.5 text-xs font-bold text-[#DFB95E] hover:bg-[#1D4E3A] transition cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Celebrate
              </button>
              <Link
                to="/result"
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-5 py-2.5 text-sm font-bold text-[#0F2E22] hover:bg-[#DFB95E] transition"
              >
                Full Results & Charts
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE 3D CAMPUS EXPLORER */}
      <section id="campus-3d" className="py-16 sm:py-22 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Interactive Architectural Preview"
            title="Explore Our 3D Campus"
            subtitle="Orbit around our three-floor campus miniature across 5,792.39 sq. mtrs. — select any zone to inspect facilities or jump directly to that wing."
            align="center"
          />
          <div className="mt-10">
            <CampusModel3D onNavigate={(to) => navigate(to)} />
          </div>
        </div>
      </section>

      {/* 7. LIFE AT SCHOOL — BENTO INFRASTRUCTURE GRID */}
      <section className="py-14 sm:py-20 bg-[#F1ECE2]/60 border-y border-[#E4DCCB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <SectionHeader
              eyebrow="At School"
              title="Spaces Crafted for Curiosity"
              subtitle="Air-conditioned early learning wings, networked labs, dedicated sports coaching, and safe transport."
            />
            <Link
              to="/at-school"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F2E22] hover:text-[#6E2328] transition shrink-0"
            >
              View All Facilities <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Labs & Library',
                subtitle: '3 Computer, Science, Maths & Geography labs + 91.97 sq.m. library',
                img: './assets/images/lab-computer-1.jpg',
                to: '/labs-and-library',
                icon: Laptop,
                span: 'lg:col-span-2',
              },
              {
                title: 'Pre-Primary AC Wing',
                subtitle: 'Colorful, climate-controlled classrooms & non-toxic toys',
                img: './assets/images/preprimary-class-1.jpg',
                to: '/pre-primary-wing',
                icon: Sparkles,
                span: '',
              },
              {
                title: 'Administrative Block',
                subtitle: 'Reception, Principal, Director & Accounts support',
                img: './assets/images/admin-reception-1.jpg',
                to: '/administrative-block',
                icon: ShieldCheck,
                span: '',
              },
              {
                title: 'Games & Sports',
                subtitle: 'Volleyball, Basketball, Cricket, Skating & Athletics',
                img: './assets/images/campus-park.jpg',
                to: '/games-and-sports',
                icon: Award,
                span: '',
              },
              {
                title: 'Book Lists & Library',
                subtitle: 'All 19 classes searchable online with DOCX downloads',
                img: './assets/images/lab-library.jpg',
                to: '/book-list',
                icon: BookOpen,
                span: '',
              },
              {
                title: 'Cultural & Stage Events',
                subtitle: 'Auditorium celebrations uniting heritage & modern spirit',
                img: './assets/gallery/dsc00265.jpg',
                to: '/gallery',
                icon: Images,
                span: 'lg:col-span-2',
              },
            ].map((card) => {
              const Icon = card.icon
              return (
                <Link
                  key={card.title}
                  to={card.to}
                  className={`group relative overflow-hidden rounded-3xl border border-[#E4DCCB] bg-[#0F2E22] min-h-[240px] sm:min-h-[260px] flex flex-col justify-end p-6 shadow-sm hover:shadow-xl transition-all duration-300 ${card.span}`}
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091C15]/95 via-[#091C15]/45 to-transparent" />
                  <div className="relative z-10 text-[#FAF7F2]">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#C89B3C]/90 text-[#091C15] mb-3 shadow-md">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="font-display text-2xl font-bold leading-tight group-hover:text-[#DFB95E] transition">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#FAF7F2]/80 line-clamp-2">{card.subtitle}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 8. QUICK PARENT PORTALS + ANNOUNCEMENTS */}
      <section className="py-16 sm:py-22 surface-grain">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Parent Essentials"
                title="Everything One Tap Away"
              />
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  { title: 'Fee Structure & Calculator', desc: '2026–27 New & Existing student estimator', to: '/admission#calculator', icon: GraduationCap },
                  { title: 'School Conveyance Zones', desc: '15 Faridabad & Delhi border bus routes', to: '/school-conveyance', icon: Bus },
                  { title: 'Class-wise Book Lists', desc: 'Pre-Nursery to XII searchable + DOCX', to: '/book-list', icon: BookOpen },
                  { title: 'Mandatory CBSE Disclosures', desc: 'Affiliation, Safety PDFs & Appendix-IX', to: '/mandatory-public-disclosure', icon: FileCheck2 },
                  { title: 'Homework & Circulars', desc: 'All 17 classes synced via CampusPro', to: '/homework', icon: CalendarDays },
                  { title: 'Transfer Certificate (TC)', desc: 'Verification & office contact guidance', to: '/transfer-certificate', icon: ShieldCheck },
                ].map(({ title, desc, to, icon: Icon }) => (
                  <Link
                    key={title}
                    to={to}
                    className="group flex items-start gap-3.5 rounded-2xl border border-[#E4DCCB] bg-[#FDFBF7] p-4 hover:border-[#C89B3C] hover:shadow-md transition"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F2E22] text-[#DFB95E] group-hover:bg-[#C89B3C] group-hover:text-[#091C15] transition">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-[#0F2E22] group-hover:text-[#6E2328] transition">
                        {title}
                      </div>
                      <p className="text-xs text-[#56665F] mt-0.5">{desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <a
                href={SCHOOL.campusProUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-between rounded-2xl bg-[#0F2E22] px-5 py-4 text-[#FAF7F2] ring-1 ring-[#C89B3C]/40 hover:bg-[#1D4E3A] transition shadow-md"
              >
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#DFB95E] font-semibold">Official ERP Portal</div>
                  <div className="font-display text-xl font-bold mt-0.5">CampusPro Login & Online Fee Payment</div>
                  <div className="text-xs text-[#FAF7F2]/70">Login support: {SCHOOL.campusProSupportName} · {SCHOOL.campusProSupportPhone}</div>
                </div>
                <ExternalLink className="h-5 w-5 text-[#DFB95E] shrink-0" />
              </a>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E4DCCB] bg-[#FDFBF7] p-6 shadow-[0_14px_40px_rgba(15,46,34,0.06)] h-full flex flex-col">
                <div className="flex items-center justify-between pb-4 border-b border-[#E4DCCB]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6E2328]">Noticeboard</div>
                    <h3 className="font-display text-2xl font-bold text-[#0F2E22]">News & Announcements</h3>
                  </div>
                  <CalendarDays className="h-5 w-5 text-[#C89B3C]" />
                </div>
                <div className="mt-4 space-y-3 flex-1">
                  {ANNOUNCEMENTS.map((a) => (
                    <Link
                      key={a.id}
                      to={a.to}
                      className="block rounded-2xl border border-[#E4DCCB]/80 bg-[#FAF7F2] p-3.5 hover:border-[#C89B3C] transition"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="rounded-full bg-[#E5EFE9] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0F2E22]">
                          {a.badge}
                        </span>
                        <span className="font-mono-code text-[11px] text-[#6E2328]">{a.date}</span>
                      </div>
                      <div className="text-sm font-bold text-[#16211C]">{a.title}</div>
                      <p className="text-xs text-[#56665F] mt-0.5 leading-relaxed">{a.detail}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. PHOTO GALLERY STRIP (Swipeable on Mobile, Grid on Desktop) */}
      <section className="py-14 sm:py-20 bg-[#FAF7F2] border-t border-[#E4DCCB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <SectionHeader
              eyebrow="Campus Moments"
              title="Photo Gallery"
              subtitle="Highlights from Christmas, New Year 2027 & Tulsi Pujan Diwas celebrations at our auditorium."
            />
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-[#0F2E22]/25 px-5 py-2 text-sm font-semibold text-[#0F2E22] hover:bg-[#0F2E22] hover:text-[#FAF7F2] transition shrink-0 self-start sm:self-auto"
            >
              All 32 Photos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar lg:grid lg:grid-cols-4 lg:overflow-visible">
            {featuredGallery.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative shrink-0 w-[78vw] sm:w-[44vw] lg:w-auto snap-start overflow-hidden rounded-2xl border border-[#E4DCCB] bg-[#0F2E22] text-left focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091C15]/90 to-transparent p-3.5 text-[#FAF7F2]">
                  <div className="text-xs font-semibold truncate">{photo.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 10. ADMISSIONS CTA BANNER */}
      <section className="py-14 sm:py-18 bg-[#6E2328] text-[#FAF7F2] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-15 heritage-grid pointer-events-none"
        />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 text-center space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#DFB95E]">
            Session 2027–28 Admissions
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
            Give Your Child a Foundation of Light, Life & Love
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#FAF7F2]/85">
            Admissions open for classes Pre-Nursery to VIII on a stress-free, transparent basis. Visit our Reception on any working day between {SCHOOL.receptionHours}.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/admission"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#DFB95E] px-7 py-3.5 text-sm font-bold text-[#091C15] hover:bg-[#EED48F] transition shadow-lg"
            >
              Start Admission Enquiry & Fee Calculator
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:${SCHOOL.phones[0].tel}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/35 px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] hover:bg-white/10 transition"
            >
              <Phone className="h-4 w-4 text-[#DFB95E]" />
              Call {SCHOOL.primaryPhone}
            </a>
            <a
              href={`https://wa.me/${SCHOOL.whatsappNumber}?text=${encodeURIComponent('Namaste! I would like admission details for Session 2027-28 at Modern Public School, Sector 37, Faridabad.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1E874B] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#176E3C] transition shadow-lg ring-1 ring-white/20"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Desk
            </a>
          </div>
        </div>
      </section>

      <LightboxModal
        items={featuredGallery}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChange={setLightboxIdx}
      />
    </div>
  )
}
