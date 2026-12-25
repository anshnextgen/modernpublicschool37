import React, { useEffect, useRef } from 'react'
import { cn, prefersReducedMotion } from '../../lib/utils'

export interface TiltCard3DProps {
  children: React.ReactNode
  className?: string
  maxTilt?: number
}

export function TiltCard3D({
  children,
  className,
  maxTilt = 8,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const enabledRef = useRef(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const supportsHover = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches
    enabledRef.current = supportsHover && !prefersReducedMotion()
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const applyTilt = (clientX: number, clientY: number) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const px = (clientX - rect.left) / rect.width
    const py = (clientY - rect.top) / rect.height
    const clampedX = Math.max(0, Math.min(1, px))
    const clampedY = Math.max(0, Math.min(1, py))

    const rx = (0.5 - clampedY) * 2 * maxTilt
    const ry = (clampedX - 0.5) * 2 * maxTilt

    el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`)
    el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`)
    el.style.setProperty('--sheen-x', `${(clampedX * 100).toFixed(1)}%`)
    el.style.setProperty('--sheen-y', `${(clampedY * 100).toFixed(1)}%`)
    el.style.setProperty('--sheen-opacity', '1')
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabledRef.current || e.pointerType !== 'mouse') return
    const { clientX, clientY } = e
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => applyTilt(clientX, clientY))
  }

  const handlePointerLeave = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    const el = cardRef.current
    if (!el) return
    el.style.setProperty('--tilt-rx', '0deg')
    el.style.setProperty('--tilt-ry', '0deg')
    el.style.setProperty('--sheen-opacity', '0')
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          '--tilt-rx': '0deg',
          '--tilt-ry': '0deg',
          '--sheen-x': '50%',
          '--sheen-y': '50%',
          '--sheen-opacity': '0',
          transform:
            'perspective(1000px) rotateX(var(--tilt-rx)) rotateY(var(--tilt-ry))',
        } as React.CSSProperties
      }
      className={cn(
        'relative overflow-hidden transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform',
        className
      )}
    >
      {children}
      {/* Subtle antique-gold specular sheen tracking pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: 'var(--sheen-opacity)',
          background:
            'radial-gradient(360px circle at var(--sheen-x) var(--sheen-y), rgba(223, 185, 94, 0.16), rgba(238, 212, 143, 0.05) 38%, transparent 68%)',
        }}
      />
    </div>
  )
}
