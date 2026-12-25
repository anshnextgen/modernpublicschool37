import { cn } from '../../lib/utils'

export interface SectionHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className,
}: SectionHeaderProps) {
  const centered = align === 'center'

  return (
    <div
      className={cn(
        'max-w-3xl',
        centered && 'mx-auto text-center',
        className
      )}
    >
      <div
        className={cn(
          'inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em]',
          centered && 'justify-center',
          light ? 'text-[#DFB95E]' : 'text-[#6E2328]'
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'h-[1.5px] w-7 shrink-0',
            light
              ? 'bg-gradient-to-r from-[#DFB95E] to-[#DFB95E]/30'
              : 'bg-gradient-to-r from-[#C89B3C] to-[#C89B3C]/30'
          )}
        />
        <span>{eyebrow}</span>
        {centered && (
          <span
            aria-hidden="true"
            className={cn(
              'h-[1.5px] w-7 shrink-0',
              light
                ? 'bg-gradient-to-l from-[#DFB95E] to-[#DFB95E]/30'
                : 'bg-gradient-to-l from-[#C89B3C] to-[#C89B3C]/30'
            )}
          />
        )}
      </div>

      <h2
        className={cn(
          'mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-balance',
          light ? 'text-[#FAF7F2]' : 'text-[#0F2E22]'
        )}
      >
        {title}
      </h2>

      <div
        aria-hidden="true"
        className={cn(
          'mt-4 h-[2px] w-14 rounded-full',
          centered && 'mx-auto',
          light
            ? 'bg-gradient-to-r from-[#DFB95E] via-[#EED48F] to-transparent'
            : 'bg-gradient-to-r from-[#C89B3C] via-[#DFB95E] to-transparent'
        )}
      />

      {subtitle && (
        <p
          className={cn(
            'mt-4 max-w-2xl text-sm sm:text-[15.5px] leading-relaxed',
            centered && 'mx-auto',
            light ? 'text-[#FAF7F2]/80' : 'text-[#56665F]'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
