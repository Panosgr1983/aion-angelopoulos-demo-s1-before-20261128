import { business, closing } from '../data/content'

export default function Cta() {
  return (
    <section className="relative z-10 -mt-px bg-surface">
      <div className="wrap py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 border border-line p-7 sm:p-10 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow">{closing.eyebrow}</p>
            <p className="mt-3 font-display text-[clamp(1.6rem,4.2vw,2.5rem)] font-light leading-tight">
              {closing.line} <span className="italic text-accent">{closing.lineAccent}</span>
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={business.phoneHref} className="btn-dark">
              {business.phone}
            </a>
            {business.mobile && (
              <a href={business.mobileHref} className="btn border border-ink/20 text-ink hover:bg-ink hover:text-paper">
                {business.mobile}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
