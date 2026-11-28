import { business, contact } from '../data/content'
import { img } from '../lib/image'
import { PinIcon } from './Header'

export default function Contact() {
  return (
    <section id="epikoinonia" className="relative isolate overflow-hidden bg-deep py-20 text-paper sm:py-28">
      <img
        src={img(contact.bgImage)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
        loading="lazy"
      />
      <div className="wrap relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow text-accentSoft">{contact.eyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,6.4vw,3.9rem)] font-light leading-[0.96] tracking-[-0.02em] text-paper">
              {contact.title}
              <br />
              <span className="italic text-accentSoft">{contact.titleAccent}</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-paper/70">{contact.copy}</p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <a
                href={business.phoneHref}
                className="group border border-paper/20 p-5 transition hover:border-accentSoft hover:bg-paper/5"
              >
                <span className="text-[10px] uppercase tracking-[0.26em] text-accentSoft">Τηλέφωνο</span>
                <span className="mt-2 block font-display text-[1.55rem] leading-none text-paper">
                  {business.phone}
                </span>
              </a>
              {business.mobile ? (
                <a
                  href={business.mobileHref}
                  className="group border border-paper/20 p-5 transition hover:border-accentSoft hover:bg-paper/5"
                >
                  <span className="text-[10px] uppercase tracking-[0.26em] text-accentSoft">Κινητό</span>
                  <span className="mt-2 block font-display text-[1.55rem] leading-none text-paper">
                    {business.mobile}
                  </span>
                </a>
              ) : (
                <a
                  href={business.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-paper/20 p-5 transition hover:border-accentSoft hover:bg-paper/5"
                >
                  <span className="text-[10px] uppercase tracking-[0.26em] text-accentSoft">Τοποθεσία</span>
                  <span className="mt-2 block font-display text-[1.3rem] leading-tight text-paper">
                    {business.street}
                  </span>
                </a>
              )}
            </div>
          </div>

          <div className="border border-paper/15 p-7 sm:p-9">
            <h3 className="font-display text-[1.5rem]">{contact.cardTitle}</h3>
            <dl className="mt-6 space-y-5 text-[14px]">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.26em] text-accentSoft">Διεύθυνση</dt>
                <dd className="mt-1.5 text-paper">{business.street}</dd>
                <dd className="text-paper/60">{business.area}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.26em] text-accentSoft">Ώρες</dt>
                <dd className="mt-1.5 text-paper/75">{contact.hours}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.26em] text-accentSoft">Υπηρεσίες</dt>
                <dd className="mt-1.5 text-paper/75">{contact.servicesLine}</dd>
              </div>
            </dl>

            <a
              href={business.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-8 w-full border border-paper/30 text-paper hover:bg-paper hover:text-deep"
            >
              <PinIcon />
              {contact.mapsCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
