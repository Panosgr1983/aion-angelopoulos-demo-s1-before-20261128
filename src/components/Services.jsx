import { business, services, servicesNote } from '../data/content'

export default function Services() {
  return (
    <section id="ypiresies" className="relative bg-surface py-20 sm:py-28">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">{services.eyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,5.6vw,3.4rem)] font-light leading-[1] tracking-[-0.02em]">
              {services.title}
              <br />
              <span className="italic text-accent">{services.titleAccent}</span>
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ink/70">{services.intro}</p>

            {servicesNote && (
              <div className="mt-8 border border-line bg-mute p-5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-accent">{services.noteLabel}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/70">{servicesNote}</p>
              </div>
            )}

            <a href="#epikoinonia" className="btn-dark mt-6 hidden lg:inline-flex">
              {services.sideCta}
            </a>
          </div>

          <ol>
            {services.list.map((s) => (
              <li key={s.num} className="group border-t border-line py-8 first:border-t-0 first:pt-0 sm:py-10">
                <div className="flex gap-5 sm:gap-8">
                  <span className="num pt-1.5">{s.num}</span>
                  <div>
                    <h3 className="font-display text-[clamp(1.5rem,3.8vw,2.1rem)] font-normal leading-tight transition-colors group-hover:text-accent">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/70">{s.copy}</p>
                    {s.items?.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
                        {s.items.map((it) => (
                          <li
                            key={it}
                            className="border border-line px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-ink/60"
                          >
                            {it}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-[14px] leading-relaxed text-ink/60">{services.footerNote}</p>
          <a href={business.phoneHref} className="btn-dark shrink-0">
            {business.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
