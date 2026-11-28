import { business } from '../data/content'
import { PhoneIcon, PinIcon } from './Header'

export default function CallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-surface/95 backdrop-blur md:hidden">
      <div className="flex items-center gap-2 px-4 py-3">
        <a href={business.phoneHref} className="btn flex-1 bg-deep text-paper">
          <PhoneIcon />
          {business.ctaShort}
        </a>
        <a
          href={business.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="grid h-12 w-12 place-items-center border border-ink/15 text-ink"
          aria-label="Άνοιγμα χάρτη"
        >
          <PinIcon size={18} />
        </a>
      </div>
    </div>
  )
}
