import type { content } from '@/lib/content'
import { site } from '@/lib/site-config'
import PrefillButton from '@/components/ui/PrefillButton'
import { btn } from '@/components/ui/styles'
import { ArrowRightIcon } from '@/components/ui/Icons'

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

/** Nội dung 1 dịch vụ ở danh sách mobile / reduced-motion: số thứ tự, tên, mô tả (bỏ tag + nút + nhãn giá — 02/12/2026; lưu ý giá + "Đặt lịch" ở chân section) */
export function ServiceDetail({ item, index, total, headingLevel = 'h3' }: { item: ServiceItem; index: number; total: number; headingLevel?: 'h3' | 'p' }) {
  const Title = headingLevel
  return (
    <div>
      <p className="text-[0.8125rem] font-medium text-brown tabular-nums">
        <span className="font-semibold text-espresso">0{index + 1}</span> / 0{total}
      </p>
      <Title className="mt-3 font-serif text-[clamp(2rem,1.3rem+2vw,3.25rem)] leading-[1.05] font-medium text-espresso">{item.title}</Title>
      <p className="mt-4 max-w-[30rem] text-[0.9375rem] leading-relaxed text-espresso/80 lg:text-base">{item.text}</p>
    </div>
  )
}
