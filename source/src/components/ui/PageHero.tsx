import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface PageHeroProps {
  eyebrow: string
  title: string
  subtitle: string
  breadcrumbs: BreadcrumbItem[]
  image?: string
  badge?: string
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  image,
  badge,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0F2E22] text-[#FAF7F2] border-b-2 border-[#C89B3C]/40">
      {/* Subtle heritage radial glow + architectural gold grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 heritage-grid opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(200,155,60,0.16),transparent_52%),radial-gradient(ellipse_at_85%_80%,rgba(9,28,21,0.9),transparent_60%)]"
      />

      {/* Subtle Crest Watermark */}
      <img
        src="./assets/images/crest-hq-gold.png"
        alt=""
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -right-14 -bottom-16 h-64 w-64 sm:h-80 sm:w-80 object-contain opacity-[0.055] select-none',
          image && 'lg:right-[36%] lg:opacity-[0.045]'
        )}
      />

      {/* Optional blended background photo on mobile/tablet */}
      {image && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
        >
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover opacity-20 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091C15] via-[#0F2E22]/85 to-[#0F2E22]/80" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 pt-8 pb-12 sm:pt-11 sm:pb-16 lg:pt-14 lg:pb-20">
        {/* Accessible Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-7">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#FAF7F2]/70">
            <li>
              <Link
                to="/"
                className="inline-flex items-center gap-1 rounded-md py-0.5 hover:text-[#DFB95E] transition"
              >
                <Home className="h-3.5 w-3.5 text-[#DFB95E]" />
                <span>Home</span>
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1
              return (
                <li
                  key={`${crumb.label}-${idx}`}
                  className="inline-flex items-center gap-1.5"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-[#C89B3C]/60" />
                  {crumb.to && !isLast ? (
                    <Link
                      to={crumb.to}
                      className="rounded-md py-0.5 hover:text-[#DFB95E] transition"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? 'page' : undefined}
                      className={cn(
                        isLast ? 'text-[#EED48F] font-semibold' : 'text-[#FAF7F2]/80'
                      )}
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
        </nav>

        <div
          className={cn(
            'grid grid-cols-1 gap-8 items-center',
            image && 'lg:grid-cols-12 lg:gap-10'
          )}
        >
          <div className={cn(image ? 'lg:col-span-7' : 'max-w-3xl')}>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#DFB95E]">
                <span
                  aria-hidden="true"
                  className="h-[1.5px] w-7 bg-gradient-to-r from-[#DFB95E] to-[#DFB95E]/30"
                />
                <span>{eyebrow}</span>
              </div>
              {badge && (
                <span className="inline-flex items-center rounded-full border border-[#DFB95E]/40 bg-[#091C15]/70 px-3 py-1 font-mono-code text-[10.5px] font-semibold tracking-wide text-[#EED48F]">
                  {badge}
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-tight text-[#FAF7F2] text-balance">
              {title}
            </h1>

            <div
              aria-hidden="true"
              className="mt-4 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#C89B3C] via-[#DFB95E] to-transparent"
            />

            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#FAF7F2]/82">
              {subtitle}
            </p>
          </div>

          {image && (
            <div className="hidden lg:block lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#DFB95E]/35 bg-[#091C15] p-1.5 shadow-[0_24px_60px_rgba(9,28,21,0.5)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                  <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-tr from-[#091C15]/55 via-transparent to-[#C89B3C]/10"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
