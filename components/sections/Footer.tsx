import Image from 'next/image'
import { content, logo } from '@/lib/content'
import { navItems, site } from '@/lib/site-config'
import { noOrphan } from '@/lib/text'
import { FacebookIcon, LashOrnament, MapPinIcon, PhoneIcon, ZaloIcon } from '@/components/ui/Icons'

export default function Footer() {
  const f = content.footer
  return (
    <footer className="relative overflow-hidden bg-espresso pt-12 pb-8 text-ivory lg:pt-16 lg:pb-10">
      <LashOrnament className="pointer-events-none absolute -top-2 right-[6%] hidden w-44 text-ivory/10 lg:block" />
      <div className="container-mia">
        <div className="grid gap-10 md:grid-cols-12 lg:gap-12">
          <div className="md:col-span-5">
            <Image src={logo.ivory.src} width={logo.ivory.w} height={logo.ivory.h} alt={site.name} className="h-14 w-auto lg:h-16" sizes="140px" />
            <p className="mt-6 max-w-[26rem] text-[0.9375rem] leading-relaxed text-ivory/70">{f.text}</p>
          </div>

          <nav aria-label="Liên kết chân trang" className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-olive-soft">Khám phá</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
              {[...navItems, { id: 'dat-lich', label: 'Đặt lịch' }, { id: 'tuyen-hoc-vien', label: 'Tuyển học viên' }].map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-[0.9375rem] text-ivory/75 transition-colors hover:text-ivory">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-olive-soft">Liên hệ</p>
            <ul className="mt-5 grid gap-4 text-[0.9375rem] text-ivory/80">
              <li className="flex gap-3">
                <MapPinIcon className="mt-0.5 shrink-0 text-olive-soft" />
                <span>{noOrphan(site.address)}</span>
              </li>
              <li>
                <a href={site.telHref} className="flex items-center gap-3 transition-colors hover:text-ivory">
                  <PhoneIcon className="shrink-0 text-olive-soft" />
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a href={site.facebookHref} target="_blank" rel="noopener noreferrer" aria-label="Fanpage Facebook" className="grid size-11 place-items-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-espresso">
                <FacebookIcon />
              </a>
              <a href={site.zaloHref} target="_blank" rel="noopener noreferrer" aria-label="Zalo" className="grid size-11 place-items-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-espresso">
                <ZaloIcon width={24} height={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ivory/15 pt-6 text-[0.8125rem] text-ivory/55 sm:flex-row sm:items-center sm:justify-between lg:mt-14">
          <p>{f.copyright}</p>
          <p>{site.serviceArea}</p>
        </div>
      </div>
    </footer>
  )
}
