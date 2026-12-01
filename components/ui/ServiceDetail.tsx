import type { content } from '@/lib/content'
import { site } from '@/lib/site-config'
import PrefillButton from '@/components/ui/PrefillButton'
import { btn } from '@/components/ui/styles'
import { ArrowRightIcon, CheckIcon } from '@/components/ui/Icons'

export type ServiceItem = (typeof content.services.items)[number]

/** REQUIREMENTS 9.6: dịch vụ → nút đặc; đào tạo → nút viền; dụng cụ → link Zalo */
export function ServiceAction({ item }: { item: ServiceItem }) {
  if (item.target === 'zalo') {
    return (
      <a
        href={site.zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group/btn inline-flex min-h-11 items-center gap-1.5 text-sm font-medium whitespace-nowrap text-olive-deep underline decoration-olive-deep/40 underline-offset-4 hover:text-olive-ink"
      >
        {item.cta}
        <ArrowRightIcon width={16} height={16} className="transition-transform group-hover/btn:translate-x-0.5" />
      </a>
    )
  }
  return (
    <PrefillButton
      target={item.target as 'booking' | 'enroll'}
      value={item.prefill}
      className={`${item.target === 'booking' ? btn.primary : btn.outline} ${btn.md}`}
    >
      {item.cta}
    </PrefillButton>
  )
}

/** Nội dung 1 dịch vụ — dùng chung cho bánh xe (desktop) và danh sách (mobile) */
export function ServiceDetail({ item, index, total, headingLevel = 'h3' }: { item: ServiceItem; index: number; total: number; headingLevel?: 'h3' | 'p' }) {
  const Title = headingLevel
  return (
    <div>
      <p className="text-[0.8125rem] font-medium text-brown tabular-nums">
        <span className="font-semibold text-espresso">0{index + 1}</span> / 0{total}
      </p>
      <Title className="mt-3 font-serif text-[clamp(2rem,1.3rem+2vw,3.25rem)] leading-[1.05] font-medium text-espresso">{item.title}</Title>
      <p className="mt-4 max-w-[30rem] text-[0.9375rem] leading-relaxed text-espresso/80 lg:text-base">{item.text}</p>

      {/* Tag hiển thị như dòng "tính năng" có icon viền vuông (theo ảnh tham khảo) — icon olive-deep (9.2.1) */}
      <ul className="mt-6 grid max-w-[28rem] grid-cols-2 gap-x-6 gap-y-3" aria-label="Phân loại">
        {item.tags.map((t) => (
          <li key={t} className="flex items-center gap-3 text-sm leading-snug text-espresso">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-brown/50 text-olive-deep" aria-hidden>
              <CheckIcon width={16} height={16} strokeWidth={1.8} />
            </span>
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <ServiceAction item={item} />
        <span className="text-[0.8125rem] font-medium text-brown">{item.priceLabel}</span>
      </div>
    </div>
  )
}
