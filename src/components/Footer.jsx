import { business } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-surface py-10">
      <div className="wrap flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-[1.4rem] leading-none">{business.fullName}</p>
          <p className="mt-2 text-[13px] text-ink/55">
            {business.street} · {business.area} · {business.phone}
          </p>
        </div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-ink/40">
          © {new Date().getFullYear()} {business.fullName}
        </p>
      </div>
      <div className="wrap mt-6 border-t border-ink/10 pt-6">
        <a
          href="https://www.aionweb.gr"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] tracking-wide text-ink/45 transition-opacity hover:text-ink/80"
        >
          Κατασκευή ιστοσελίδας: AION Web Solutions ↗
        </a>
      </div>
    </footer>
  )
}
