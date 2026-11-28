import { business, about } from '../data/content'
import { img } from '../lib/image'

export default function About() {
  return (
    <section id="choros" className="relative bg-mute py-20 sm:py-28">
      <div className="wrap">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <figure className="relative overflow-hidden">
            <img
              src={img(about.image)}
              alt={about.imageAlt}
              className="h-[340px] w-full object-cover sm:h-[500px]"
              loading="lazy"
            />
            {about.caption && (
              <figcaption className="absolute bottom-3 left-3 bg-surface/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-ink/70 backdrop-blur">
                {about.caption}
              </figcaption>
            )}
          </figure>

          <div>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,5.6vw,3.4rem)] font-light leading-[1] tracking-[-0.02em]">
              {about.title}
              <br />
              <span className="italic text-accent">{about.titleAccent}</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/70">{about.copy}</p>

            <div className="mt-8 grid gap-px bg-line sm:grid-cols-3">
              {about.facts.map(([n, t, c]) => (
                <div key={n} className="bg-surface p-5">
                  <span className="num">{n}</span>
                  <h3 className="mt-3 font-display text-[1.2rem] leading-tight">{t}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink/65">{c}</p>
                </div>
              ))}
            </div>

            {about.quote && (
              <div className="mt-10 flex flex-col items-start gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-display text-[clamp(1.25rem,3.2vw,1.65rem)] font-light italic">{about.quote}</p>
                <a href={business.phoneHref} className="btn-dark shrink-0">
                  {about.cta}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
