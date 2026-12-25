import React, { Component } from 'react'
import { ShieldAlert, RotateCcw, Phone } from 'lucide-react'
import { SCHOOL } from '../../data/schoolData'

interface State {
  hasError: boolean
}

export class AppErrorBoundary extends Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(): void {
    // Intentionally suppress raw stack trace leakage in production UI
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="flex min-h-[100svh] items-center justify-center bg-[#FAF7F2] px-6 py-16 text-[#16211C]">
        <div className="w-full max-w-md rounded-3xl border border-[#E4DCCB] bg-[#FDFBF7] p-8 text-center shadow-xl">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F6E7E8] text-[#6E2328]">
            <ShieldAlert className="h-7 w-7" />
          </span>
          <h1 className="mt-5 font-display text-3xl font-bold text-[#0F2E22]">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#56665F]">
            We could not display this view right now. Please refresh the page or reach Modern Public School reception directly.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2E22] px-5 py-2.5 text-sm font-bold text-[#DFB95E] hover:bg-[#1D4E3A] transition cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Reload Page
            </button>
            <a
              href={`tel:${SCHOOL.phones[0].tel}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E4DCCB] px-5 py-2.5 text-sm font-semibold text-[#0F2E22] hover:bg-[#F1ECE2] transition"
            >
              <Phone className="h-4 w-4" />
              {SCHOOL.primaryPhone}
            </a>
          </div>
        </div>
      </div>
    )
  }
}
