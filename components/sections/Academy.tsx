import Image from 'next/image'
import type { ComponentType, SVGProps } from 'react'
import { content } from '@/lib/content'
import PrefillButton from '@/components/ui/PrefillButton'
import CourseArch from '@/components/ui/CourseArch'
import { btn } from '@/components/ui/styles'
import { LashIcon, SeedlingIcon, TargetIcon } from '@/components/ui/Icons'
import './Academy.css'

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as React.CSSProperties
const ICONS: ComponentType<SVGProps<SVGSVGElement>>[] = [SeedlingIcon, LashIcon, TargetIcon]

/* Lề trong để nội dung khối full-bleed thẳng hàng với container-mia (max 90rem, padding 2rem → 3rem; ≥150rem: max 100rem) */
const alignLeft =
  'px-5 md:px-8 lg:pr-14 lg:pl-[calc((100vw-min(100vw,90rem))/2+2rem)] xl:pr-20 xl:pl-[calc((100vw-min(100vw,90rem))/2+3rem)] min-[150rem]:pl-[calc((100vw-100rem)/2+3rem)]'
const alignRight =
  'px-5 md:px-8 lg:pl-16 lg:pr-[calc((100vw-min(100vw,90rem))/2+2rem)] xl:pl-20 xl:pr-[calc((100vw-min(100vw,90rem))/2+3rem)] min-[150rem]:pr-[calc((100vw-100rem)/2+3rem)]'

/**
 * Đào tạo (cập nhật 01/12/2026, theo ảnh mẫu người dùng gửi):
 * 1) Khối giới thiệu chia đôi full-bleed — trái nền espresso: nhãn, tiêu đề 2 dòng (dòng 2 màu nhấn olive-soft), đoạn dẫn;
 *    phải nền olive-mist: 3 thẻ chặng lộ trình xếp dọc, vòng tròn ảnh đè lên đường ranh (desktop). Thẻ chặng 2 nhấn mặc định,
 *    hover thẻ nào thì nhấn thẻ đó (Academy.css).
 * 2) Các khóa học — vòm 3 ô ảnh quanh ảnh lớp học → CTA viền "Đăng ký học" (9.6).
 */
export default function Academy() {
  const a = content.academy
  return (
    <section id="dao-tao" aria-labelledby="academy-title" className="relative overflow-x-clip bg-olive-mist pb-[4.5rem] lg:pb-30">
      {/* 1) Khối giới thiệu chia đôi */}
      <div className="mission lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className={`bg-espresso py-16 text-ivory selection:bg-olive-soft selection:text-espresso lg:flex lg:flex-col lg:justify-center lg:py-28 ${alignLeft}`}>
          <p data-reveal="up" className="flex items-baseline gap-3 text-[0.75rem] font-semibold tracking-[0.2em] text-ivory/80 uppercase">
            <span className="tabular-nums">03</span>
            <span>{a.eyebrow}</span>
          </p>
          <h2
            id="academy-title"
            data-reveal="up"
            style={delay(80)}
            className="mt-6 max-w-[30rem] font-serif text-[clamp(2.25rem,1.6rem+2.4vw,3.75rem)] font-medium leading-[1.06] lg:mt-8"
          >
            {a.title} <span className="block text-olive-soft">{a.titleAccent}</span>
          </h2>
          <p data-reveal="up" style={delay(160)} className="mt-6 max-w-[26rem] text-[0.9375rem] leading-relaxed text-ivory/85 sm:text-base">
            {a.lead}
          </p>
        </div>

        <div className={`relative py-14 lg:flex lg:flex-col lg:justify-center lg:py-24 ${alignRight}`}>
          {/* Vòng tròn ảnh đè lên đường ranh hai nửa — chỉ desktop */}
          <div
            data-reveal="up"
            className="absolute top-1/2 left-0 z-10 hidden size-[17rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ivory p-3.5 shadow-[0_24px_60px_-30px_color-mix(in_srgb,var(--color-espresso)_60%,transparent)] lg:block xl:size-[20rem] xl:p-4"
          >
            <div className="size-full rounded-full bg-olive-soft p-5 xl:p-6">
              <div className="relative size-full overflow-hidden rounded-full border-[6px] border-ivory bg-beige">
                <Image src={a.journeyImage.src} alt={a.journeyImage.alt} fill sizes="20rem" className="object-cover object-[50%_30%]" />
              </div>
            </div>
          </div>

          {/* Thẻ chặng luồn dưới vòng tròn: lề trái cột (4–5rem) + lề trong thẻ (7.5–8.5rem) chừa chỗ cho nửa vòng tròn */}
          <h3 data-reveal="up" className="text-[0.8125rem] font-medium text-brown lg:pl-[7.5rem] xl:pl-[8.5rem]">
            {a.journeyLabel}
          </h3>
          <ol className="mt-5 flex flex-col gap-4 lg:gap-5">
            {a.journey.map((j, i) => {
              const Icon = ICONS[i % ICONS.length]
              return (
                <li key={j.title} data-reveal="up" style={delay(120 + i * 120)} className="mission-card flex items-start gap-5 rounded-2xl p-6 lg:gap-7 lg:p-7 lg:pl-[7.5rem] xl:pl-[8.5rem]">
                  <Icon width={40} height={40} strokeWidth={1.3} className="mt-1 shrink-0 text-espresso" />
                  <div>
                    <p className="text-[0.75rem] font-semibold tabular-nums text-olive-ink">Chặng 0{i + 1}</p>
                    <p className="mt-1 font-serif text-[1.375rem] leading-tight text-espresso lg:text-[1.5rem]">{j.title}</p>
                    <p className="mt-1.5 max-w-[30rem] text-sm leading-relaxed text-espresso/80">{j.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      {/* 2) Các khóa học */}
      <div className="container-mia pt-16 lg:pt-24">
        <div className="lg:mx-auto lg:max-w-[60rem]">
          {/* Vòm 3 ô ảnh quanh ảnh lớp học; hover/chạm ô nào thì nội dung khóa đó hiện đè lên ảnh giữa */}
          <h3 data-reveal="up" className="text-[0.8125rem] font-medium text-brown lg:text-center">
            {a.coursesLabel}
          </h3>
          <div data-reveal="up" className="mt-6 sm:mt-8">
            <CourseArch
              courses={a.courses}
              center={a.image}
              banner={a.coursesBanner}
              hint={a.coursesHint}
              priceLabel={a.priceLabel}
              label={a.coursesLabel}
            />
          </div>

          {/* CTA cuối section đào tạo: nút viền "Đăng ký học" (REQUIREMENTS 9.6) */}
          <div data-reveal="up" className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center lg:mt-10 lg:justify-center">
            <PrefillButton target="enroll" value="Cần tư vấn lộ trình" className={`${btn.outline} ${btn.lg} shrink-0`}>
              {a.cta}
            </PrefillButton>
            <p className="max-w-[24rem] text-sm leading-relaxed text-espresso/75">{a.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
