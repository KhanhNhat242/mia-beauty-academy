import { site } from '@/lib/site-config'
import { PhoneIcon, ZaloIcon } from '@/components/ui/Icons'

/** Nút nổi góc phải dưới: Gọi điện + Zalo (REQUIREMENTS 13.1) */
export default function FloatingContact() {
  const item =
    'group relative grid size-12 place-items-center rounded-full shadow-[0_12px_28px_-10px_rgb(62_48_39/0.55)] transition-transform duration-300 hover:-translate-y-0.5 lg:size-14'
  const tip =
    'pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-espresso px-3 py-1.5 text-xs text-ivory opacity-0 transition-opacity group-hover:opacity-100 lg:block'
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3 sm:right-6 sm:bottom-6">
      <a href={site.zaloHref} target="_blank" rel="noopener noreferrer" aria-label={`Chat Zalo ${site.phoneDisplay}`} className={`${item} bg-ivory text-olive-deep ring-1 ring-beige`}>
        <ZaloIcon width={26} height={26} />
        <span className={tip}>Chat Zalo</span>
      </a>
      <a href={site.telHref} aria-label={`Gọi ${site.phoneDisplay}`} className={`${item} bg-olive-deep text-white`}>
        <span className="absolute inset-0 animate-ping rounded-full bg-olive-deep/30 motion-reduce:hidden" aria-hidden />
        <PhoneIcon className="relative" />
        <span className={tip}>Gọi {site.phoneDisplay}</span>
      </a>
    </div>
  )
}
