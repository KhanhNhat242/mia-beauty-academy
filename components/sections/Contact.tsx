import { content } from '@/lib/content'
import { mapEmbedSrc, site } from '@/lib/site-config'
import { noOrphan } from '@/lib/text'
import SectionHeading from '@/components/ui/SectionHeading'
import { btn } from '@/components/ui/styles'
import { ClockIcon, FacebookIcon, MapPinIcon, PhoneIcon, ZaloIcon } from '@/components/ui/Icons'

export default function Contact() {
  const c = content.contact
  const rows = [
    {
      icon: <MapPinIcon />,
      label: 'Địa chỉ (tham khảo)',
      value: noOrphan(site.address),
      href: site.mapsShareHref,
      external: true,
    },
    { icon: <PhoneIcon />, label: 'Hotline / Zalo', value: site.phoneDisplay, href: site.telHref },
    { icon: <FacebookIcon />, label: 'Fanpage', value: site.facebookLabel, href: site.facebookHref, external: true },
    { icon: <ClockIcon />, label: 'Giờ hẹn', value: noOrphan(site.hoursNote) },
  ]

  return (
    <section id="lien-he" aria-labelledby="contact-title" className="bg-ivory py-16 lg:py-26">
      <div className="container-mia grid gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} align="left" id="contact-title" />

          <address className="mt-8 grid gap-3 not-italic lg:mt-12">
            {rows.map((r, i) => {
              const body = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-olive-mist text-olive-deep transition-colors group-hover:bg-olive-deep group-hover:text-white">
                    {r.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium uppercase tracking-[0.16em] text-taupe">{r.label}</span>
                    <span className="mt-1 block text-[0.9375rem] leading-snug text-espresso">{r.value}</span>
                  </span>
                </>
              )
              const cls = 'group flex items-center gap-4 rounded-2xl border border-beige p-4 transition-colors'
              return (
                <div key={r.label} data-reveal="up" style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}>
                  {r.href ? (
                    <a href={r.href} {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`${cls} hover:border-sand hover:bg-cream`}>
                      {body}
                    </a>
                  ) : (
                    <div className={`${cls} bg-cream/60`}>{body}</div>
                  )}
                </div>
              )
            })}
          </address>

          <div data-reveal="up" className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.telHref} className={`${btn.primary} ${btn.lg}`}>
              <PhoneIcon width={18} height={18} />
              Gọi ngay
            </a>
            <a href={site.zaloHref} target="_blank" rel="noopener noreferrer" className={`${btn.outline} ${btn.lg}`}>
              <ZaloIcon width={22} height={22} className="text-olive-deep" />
              Chat Zalo
            </a>
          </div>
        </div>

        <div data-reveal="right" className="lg:col-span-7">
          <div className="relative h-[22rem] overflow-hidden rounded-2xl border border-beige bg-cream sm:h-[28rem] lg:h-full lg:min-h-[34rem]">
            <iframe
              src={mapEmbedSrc}
              title={`Bản đồ đường đến ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0 grayscale-[35%] sepia-[12%]"
              allowFullScreen
            />
            <a
              href={site.mapsShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn.primary} ${btn.md} absolute right-4 bottom-4`}
            >
              <MapPinIcon width={18} height={18} />
              Chỉ đường
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
