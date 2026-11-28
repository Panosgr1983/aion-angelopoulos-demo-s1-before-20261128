import { business, hero } from '../data/content'
import { img, priority } from '../lib/image'
import { PhoneIcon } from './Header'

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-deep">
      <div className="absolute inset-0 -z-10">
        <img
          src={img(hero.image)}
          alt={hero.imageAlt}
          className="h-full w-full object-cover"
          style={{ objectPosition: hero.imagePosition || '50% 40%' }}
          loading="eager"
          {...priority}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/96 via-deep/90 to-deep/62" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-deep/88 to-transparent" />
      </div>

      <div className="wrap flex min-h-[92svh] flex-col justify-between pb-10 pt-28 sm:pb-14 sm:pt-32">
        <div className="flex items-start justify-between gap-6 text-[10px] uppercase tracking-[0.3em] text-paper/60">
          <span>{hero.topLeft}</span>
          <span className="hidden text-right sm:block">{business.street}</span>
        </div>

        <div className="mt-16 max-w-[660px] sm:mt-0">
          <p className="animate-fadeUp eyebrow text-accentSoft">{hero.eyebrow}</p>

          <h1 className="animate-fadeUp mt-6 font-display text-[clamp(2.6rem,10.5vw,5.6rem)] font-light leading-[0.92] tracking-[-0.025em] text-paper [animation-delay:120ms]">
            {hero.titleLines.map((line, i) => (
              <span key={i} className={i === 1 ? 'block italic text-accentSoft' : 'block'}>
                {line}
              </span>
            ))}
          </h1>

          <div className="animate-fadeUp mt-9 max-w-xl border-l border-accentSoft/50 pl-5 [animation-delay:220ms]">
            <p className="text-[15px] leading-relaxed text-paper/90 sm:text-[16px]">{hero.intro}</p>
          </div>

          <div className="animate-fadeUp mt-9 flex flex-wrap items-center gap-3 [animation-delay:300ms]">
            <a href={business.phoneHref} className="btn bg-paper text-deep hover:bg-accentSoft">
              <PhoneIcon />
              {hero.primaryCta} {business.phone}
            </a>
            <a href={hero.secondaryHref} className="btn-ghost">
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.26em] text-paper/55">
          {hero.strip.map((s, i) => (
            <span key={s} className="flex items-center gap-6">
              {i > 0 && <span className="h-3 w-px bg-paper/25" aria-hidden="true" />}
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
