import { useEffect, useState } from 'react'
import { business, nav } from '../data/content'

export function PhoneIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 3.5h2.2l1.6 4-2 1.3a12 12 0 0 0 5.8 5.8l1.3-2 4 1.6v2.2c0 1.3-1 2.3-2.3 2.2C10.4 18 6 13.6 4.4 5.8 4.3 4.5 5.3 3.5 6.6 3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PinIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'bg-surface/95 shadow-[0_1px_0_rgba(0,0,0,0.08)] backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="wrap flex h-[68px] items-center justify-between gap-4 sm:h-[80px]">
        <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-3">
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center border text-[11px] font-medium tracking-[0.1em] ${
              scrolled || open ? 'border-ink/20 text-ink' : 'border-paper/40 text-paper'
            }`}
          >
            {business.monogram}
          </span>
          <span className="leading-none">
            <span
              className={`block font-display text-[20px] font-medium leading-tight tracking-[0.01em] sm:text-[24px] ${
                scrolled || open ? 'text-ink' : 'text-paper'
              }`}
            >
              {business.shortName}
            </span>
            <span
              className={`mt-1 block text-[9px] uppercase tracking-[0.3em] ${
                scrolled || open ? 'text-accent' : 'text-paper/75'
              }`}
            >
              {business.kicker}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`text-[11px] uppercase tracking-[0.22em] transition ${
                scrolled ? 'text-ink/60 hover:text-accent' : 'text-paper/80 hover:text-paper'
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={business.phoneHref}
            className={`hidden text-[12px] tracking-[0.16em] transition sm:block ${
              scrolled ? 'text-ink/70 hover:text-accent' : 'text-paper/80 hover:text-paper'
            }`}
          >
            {business.phone}
          </a>
          <a
            href={business.phoneHref}
            className={`hidden px-5 py-3 text-[11px] uppercase tracking-[0.18em] transition sm:inline-flex ${
              scrolled ? 'bg-deep text-paper hover:bg-deep/90' : 'bg-paper text-deep hover:bg-paper/85'
            }`}
          >
            {business.ctaShort}
          </a>
          <button
            type="button"
            aria-label="Μενού"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`grid h-10 w-10 place-items-center lg:hidden ${scrolled || open ? 'text-ink' : 'text-paper'}`}
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              ) : (
                <path d="M3 8h18M3 15h13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-surface lg:hidden">
          <nav className="wrap flex flex-col py-2">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink/5 py-4 text-[13px] uppercase tracking-[0.18em] text-ink/75"
              >
                {n.label}
              </a>
            ))}
            <a href={business.phoneHref} className="py-4 text-[13px] uppercase tracking-[0.18em] text-accent">
              Καλέστε {business.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
