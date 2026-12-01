import Image from 'next/image'
import { content } from '@/lib/content'
import SectionHeading from '@/components/ui/SectionHeading'
import EnrollForm from '@/components/forms/EnrollForm'
import { CheckIcon } from '@/components/ui/Icons'

export default function Enroll() {
  const e = content.enroll
  return (
    <section id="tuyen-hoc-vien" aria-labelledby="enroll-title" className="bg-cream py-[4.5rem] lg:py-28">
      <div className="container-mia grid gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20">
        {/* Nội dung — bên phải trên desktop (đảo so với form Đặt lịch) */}
        <div className="lg:order-2 lg:col-span-5 lg:flex lg:flex-col">
          <SectionHeading eyebrow={e.eyebrow} title={e.title} lead={e.lead} align="left" id="enroll-title" />

          <ul className="mt-8 grid gap-3 lg:mt-12">
            {e.perks.map((p, i) => (
              <li key={p} data-reveal="up" style={{ '--reveal-delay': `${i * 100}ms` } as React.CSSProperties} className="flex items-center gap-3 text-[0.9375rem] text-espresso/80">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-olive-deep text-white" aria-hidden>
                  <CheckIcon width={14} height={14} strokeWidth={2.2} />
                </span>
                {p}
              </li>
            ))}
          </ul>

          {/* Ảnh giãn theo chiều cao form → không để khoảng trống thừa */}
          <figure data-reveal="up" className="relative mt-10 hidden min-h-[15rem] flex-1 overflow-hidden rounded-2xl lg:block">
            <div className="absolute inset-0">
              <Image src={e.image.src} alt={e.image.alt} fill sizes="34vw" className="reveal-zoom object-cover object-[50%_45%]" />
            </div>
          </figure>
        </div>

        <div className="lg:order-1 lg:col-span-7">
          <div data-reveal="up" className="rounded-2xl border border-beige bg-ivory p-5 shadow-[0_30px_70px_-50px_rgb(62_48_39/0.5)] sm:p-8 lg:p-10 xl:p-12">
            <p className="mb-6 font-serif text-[1.5rem] leading-tight text-espresso lg:mb-8 lg:text-[1.75rem]">Thông tin học viên</p>
            <EnrollForm successMessage={e.success} />
          </div>
        </div>
      </div>
    </section>
  )
}
