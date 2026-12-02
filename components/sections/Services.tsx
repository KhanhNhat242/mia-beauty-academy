import Image from 'next/image'
import { content } from '@/lib/content'
import SectionHeading from '@/components/ui/SectionHeading'
import PrefillButton from '@/components/ui/PrefillButton'
import { ServiceDetail } from '@/components/ui/ServiceDetail'
import { btn } from '@/components/ui/styles'
import { InfoIcon } from '@/components/ui/Icons'
import ServicesWheel from './ServicesWheel'

/** Chân section: lưu ý giá (7.2) + CTA đặc "Đặt lịch" (9.6) */
function ServicesFooter({ compact = false }: { compact?: boolean }) {
  const s = content.services
  return (
    <div className={`flex border-t border-beige ${compact ? 'flex-col items-start gap-3 pt-4' : 'flex-col gap-5 pt-8 lg:flex-row lg:items-end lg:justify-between'}`}>
      <p className={`flex gap-3 text-espresso/80 ${compact ? 'text-[0.75rem] leading-snug' : 'max-w-[44rem] text-sm leading-relaxed lg:text-[0.9375rem]'}`}>
        <InfoIcon width={18} height={18} className="mt-0.5 shrink-0 text-brown" />
        <span>
          <strong className="font-semibold text-espresso">{s.noteTitle}: </strong>
          {s.note}
        </span>
      </p>
      <PrefillButton target="booking" value="Cần tư vấn thêm" className={`${btn.primary} ${compact ? btn.md : btn.lg} self-start shrink-0`}>
        {s.cta}
      </PrefillButton>
    </div>
  )
}

/**
 * Dịch vụ (REQUIREMENTS 15.4, cập nhật 01/12/2026):
 * desktop + motion-safe → bánh xe ảnh theo cuộn (ServicesWheel: nửa bánh xe tâm ở mép trái, nội dung bên phải); mobile / reduced-motion → danh sách xếp dọc.
 * Chọn bản hiển thị bằng CSS (lg:motion-safe) → không cần JS, không lệch hydration.
 */
export default function Services() {
  const s = content.services
  const items = [...s.items]
  return (
    <section id="dich-vu" aria-labelledby="services-title" className="bg-ivory">
      <div className="hidden lg:motion-safe:block">
        <ServicesWheel items={items} heading={{ index: '02', eyebrow: s.eyebrow, title: s.title, lead: s.lead }} />
      </div>

      <div className="container-mia py-[4.5rem] lg:py-30 lg:motion-safe:hidden">
        <SectionHeading index="02" layout="split" eyebrow={s.eyebrow} title={s.title} lead={s.lead} id="services-title" />
        <ol className="mt-10 grid gap-12 lg:mt-14 lg:gap-16">
          {items.map((item, i) => (
            <li key={item.id} data-reveal="up" className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
              <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream ${i % 2 ? 'md:order-2' : ''}`}>
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 768px) 46vw, 100vw" className="object-cover" />
              </div>
              <ServiceDetail item={item} index={i} total={items.length} />
            </li>
          ))}
        </ol>
        <div className="mt-12 lg:mt-16">
          <ServicesFooter />
        </div>
      </div>
    </section>
  )
}
