import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { cn } from '../../lib/utils'

export interface LightboxItem {
  src: string
  title: string
  caption?: string
}

export interface LightboxModalProps {
  items: LightboxItem[]
  index: number | null
  onClose: () => void
  onChange: (i: number) => void
}

export function LightboxModal({
  items,
  index,
  onClose,
  onChange,
}: LightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const lastFocusedRef = useRef<HTMLElement | null>(null)
  const [zoomed, setZoomed] = useState(false)

  const isOpen = index !== null && items.length > 0 && index >= 0 && index < items.length
  const current = isOpen ? items[index] : null

  const goPrev = useCallback(() => {
    if (index === null || items.length < 2) return
    setZoomed(false)
    onChange((index - 1 + items.length) % items.length)
  }, [index, items.length, onChange])

  const goNext = useCallback(() => {
    if (index === null || items.length < 2) return
    setZoomed(false)
    onChange((index + 1) % items.length)
  }, [index, items.length, onChange])

  // Sync native <dialog> showModal() / close() + focus restoration
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null
      setZoomed(false)
      dialog.showModal()
      requestAnimationFrame(() => closeBtnRef.current?.focus())
    } else if (!isOpen && dialog.open) {
      dialog.close()
      setZoomed(false)
      const prev = lastFocusedRef.current
      lastFocusedRef.current = null
      if (prev && typeof prev.focus === 'function') {
        requestAnimationFrame(() => prev.focus())
      }
    }
  }, [isOpen])

  // Reset zoom when changing slides
  useEffect(() => {
    setZoomed(false)
  }, [index])

  // Keyboard navigation while open
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
      } else if (e.key === '+' || e.key === '=' || e.key.toLowerCase() === 'z') {
        e.preventDefault()
        setZoomed((z) => !z)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, goPrev, goNext])

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    // Light-dismiss only when clicking the outer backdrop area directly
    if (e.target === dialogRef.current) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={current ? `Image viewer: ${current.title}` : 'Image viewer'}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[80] m-0 h-[100dvh] w-[100dvw] max-h-none max-w-none overflow-hidden bg-transparent p-0 text-[#FAF7F2] backdrop:bg-[#091C15]/92 backdrop:backdrop-blur-md open:flex open:flex-col"
    >
      {current && index !== null && (
        <div
          className="relative flex h-full w-full flex-col justify-between p-3 sm:p-5"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          {/* Top toolbar */}
          <div className="relative z-20 flex items-center justify-between gap-3 rounded-2xl border border-[#C89B3C]/25 bg-[#091C15]/82 px-3.5 py-2.5 sm:px-5 backdrop-blur-md">
            <div className="flex items-center gap-3 min-w-0">
              <span className="shrink-0 rounded-full border border-[#DFB95E]/40 bg-[#0F2E22] px-2.5 py-1 font-mono-code text-[11px] font-semibold tabular-nums text-[#EED48F]">
                {index + 1} / {items.length}
              </span>
              <span className="truncate font-display text-base sm:text-lg font-semibold text-[#FAF7F2]">
                {current.title}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                aria-pressed={zoomed}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FAF7F2] hover:border-[#DFB95E] hover:text-[#DFB95E] transition cursor-pointer"
              >
                {zoomed ? (
                  <ZoomOut className="h-4 w-4" />
                ) : (
                  <ZoomIn className="h-4 w-4" />
                )}
              </button>

              <a
                href={current.src}
                download
                aria-label={`Download ${current.title}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FAF7F2] hover:border-[#DFB95E] hover:text-[#DFB95E] transition"
              >
                <Download className="h-4 w-4" />
              </a>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close image viewer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DFB95E]/45 bg-[#0F2E22] text-[#DFB95E] hover:bg-[#C89B3C] hover:text-[#091C15] transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Center image viewport + side navigation */}
          <div
            className="relative flex flex-1 min-h-0 items-center justify-center py-3 sm:py-5"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose()
            }}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-1 sm:left-3 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#DFB95E]/35 bg-[#091C15]/80 text-[#FAF7F2] hover:border-[#DFB95E] hover:bg-[#0F2E22] hover:text-[#DFB95E] shadow-lg transition backdrop-blur-md cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <div
              className={cn(
                'flex max-h-full max-w-full rounded-2xl',
                zoomed
                  ? 'overflow-auto w-full h-full items-start justify-start p-2'
                  : 'overflow-hidden items-center justify-center'
              )}
              onClick={(e) => {
                if (e.target === e.currentTarget) onClose()
              }}
            >
              <img
                src={current.src}
                alt={current.title}
                onClick={() => setZoomed((z) => !z)}
                className={cn(
                  'rounded-xl border border-[#C89B3C]/20 shadow-[0_24px_80px_rgba(0,0,0,0.6)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] select-none',
                  zoomed
                    ? 'm-auto max-h-none max-w-none w-[160vw] sm:w-[135vw] h-auto cursor-zoom-out shrink-0'
                    : 'max-h-[calc(100dvh-13.5rem)] max-w-[min(92vw,1200px)] object-contain cursor-zoom-in'
                )}
              />
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-1 sm:right-3 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#DFB95E]/35 bg-[#091C15]/80 text-[#FAF7F2] hover:border-[#DFB95E] hover:bg-[#0F2E22] hover:text-[#DFB95E] shadow-lg transition backdrop-blur-md cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          {/* Bottom caption bar */}
          <div className="relative z-20 mx-auto w-full max-w-3xl rounded-2xl border border-[#C89B3C]/20 bg-[#091C15]/82 px-4 py-3 text-center backdrop-blur-md">
            <p className="text-sm font-semibold text-[#FAF7F2]">
              {current.title}
            </p>
            {current.caption && (
              <p className="mt-0.5 text-xs sm:text-[13px] leading-relaxed text-[#FAF7F2]/75">
                {current.caption}
              </p>
            )}
            <p className="mt-1 hidden sm:block text-[10px] uppercase tracking-[0.14em] text-[#DFB95E]/70">
              Use ← / → keys to navigate · Click photo or Z to zoom · Esc to close
            </p>
          </div>
        </div>
      )}
    </dialog>
  )
}
