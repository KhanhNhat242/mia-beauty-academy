import Image from 'next/image'
import { content } from '@/lib/content'
import { site } from '@/lib/site-config'
import SectionHeading from '@/components/ui/SectionHeading'
import BookingForm from '@/components/forms/BookingForm'
import { PhoneIcon, ZaloIcon } from '@/components/ui/Icons'

export default function Booking() {
  const b = content.booking
  return (
    <section id="dat-lich" aria-labelledby="booking-title" className="bg-ivory py-[4.5rem] lg:py-28">
      <div className="container-mia grid gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20">
        <div className="lg:col-span-5 lg:flex lg:flex-col">
          <SectionHeading eyebrow={b.eyebrow} title={b.title} lead={b.lead} align="left" id="booking-title" />

          <ol className="mt-8 grid gap-4 lg:mt-12">
            {b.steps.map((s, i) => (
              <li key={s} data-reveal="up" style={{ '--reveal-delay': `${i * 100}ms` } as React.CSSProperties} className="flex items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-sand font-serif text-lg text-olive-deep italic">
                  {i + 1}
                </span>
                <span className="text-[0.9375rem] text-espresso/80">{s}</span>
              </li>
            ))}
          </ol>

          {/* Ảnh giãn theo chiều cao form → không để khoảng trống thừa */}
          <figure data-reveal="up" className="relative mt-10 hidden min-h-[15rem] flex-1 overflow-hidden rounded-2xl lg:block">
            <div className="absolute inset-0">
              <Image src={b.image.src} alt={b.image.alt} fill sizes="34vw" className="reveal-zoom object-cover object-[50%_40%]" />
            </div>
            <figcaption className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-ivory/90 px-4 py-3 backdrop-blur">
              <span className="text-[0.8125rem] text-espresso/70">Cần tư vấn nhanh?</span>
              <span className="flex items-center gap-2">
                <a href={site.telHref} className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-espresso hover:text-olive-deep">
                  <PhoneIcon width={16} height={16} className="text-olive-deep" />
                  {site.phoneDisplay}
                </a>
                <a href={site.zaloHref} target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo" className="text-olive-deep hover:text-olive-ink">
                  <ZaloIcon width={24} height={24} />
                </a>
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <div data-reveal="up" className="rounded-2xl border border-beige bg-cream/60 p-5 sm:p-8 lg:p-10 xl:p-12">
            <p className="mb-6 font-serif text-[1.5rem] leading-tight text-espresso lg:mb-8 lg:text-[1.75rem]">Thông tin đặt lịch</p>
            <BookingForm successMessage={b.success} />
          </div>
        </div>
      </div>
    </section>
  )
}
