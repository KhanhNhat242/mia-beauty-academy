import Image from 'next/image'
import type { CSSProperties, ComponentType, SVGProps } from 'react'
import { content } from '@/lib/content'
import SectionHeading from '@/components/ui/SectionHeading'
import PrefillButton from '@/components/ui/PrefillButton'
import { btn } from '@/components/ui/styles'
import { ClockIcon, GlobeIcon, LashIcon } from '@/components/ui/Icons'
import './WhyUs.css'

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as React.CSSProperties
const ICONS: ComponentType<SVGProps<SVGSVGElement>>[] = [ClockIcon, LashIcon, GlobeIcon]

/**
 * Hình học cụm ảnh bên phải (theo ảnh mẫu người dùng gửi). Đơn vị: nửa đường chéo ô nhỏ = 1, khe 0.08.
 * Ô nhỏ: trên (0,−1.08) · trái (−1.08,0) · dưới (0,1.08). Ô lớn: tâm (2.79,0), nửa chéo 2.6 — bị mép phải cắt
 * gần tâm nên trông như tam giác. Khung: x ∈ [−2.15, 2.99], y ∈ [−2.2, 2.2] → 5.14 × 4.4.
 */
const SMALL = [
  { left: '22.37%', top: '2.73%' },
  { left: '1.36%', top: '27.27%' },
  { left: '22.37%', top: '51.82%' },
].map((p) => ({ ...p, width: '38.91%', height: '45.45%' }))
const BIG: CSSProperties = { left: '45.53%', top: '-9.09%', width: '101.17%', height: '118.18%' }

/** Ô hình thoi bo góc: hình vuông xoay 45° trong hộp bao, ảnh xoay ngược lại để luôn đứng thẳng. */
function Diamond({ src, alt, sizes, className = '', ...rest }: { src: string; alt: string; sizes: string; className?: string } & Record<`data-${string}`, string>) {
  return (
    <div className={`absolute inset-[14.645%] rotate-45 overflow-hidden rounded-[1.5rem] bg-beige lg:rounded-[1.75rem] ${className}`} {...rest}>
      <div className="absolute inset-[-20.71%] -rotate-45">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  )
}

/**
 * Vì sao chọn MIA (cập nhật 01/12/2026, theo ảnh mẫu người dùng gửi): 3 lý do bên trái (icon hình thoi, xếp so le),
 * cụm ảnh hình thoi bên phải tràn ra mép màn hình. Mặc định 3 ảnh nhỏ đen trắng; hover lý do nào thì ảnh tương ứng
 * về màu gốc (WhyUs.css). Ảnh lớn ngoài cùng luôn giữ màu gốc. Kết thúc bằng nút viền "Đăng ký học" (9.6).
 */
export default function WhyUs() {
  const w = content.why

  return (
    <section id="vi-sao" aria-labelledby="why-title" className="why overflow-x-clip bg-ivory py-16 lg:py-26">
      <div className="container-mia grid items-center gap-12 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-6">
          <SectionHeading index="04" eyebrow={w.eyebrow} title={w.title} id="why-title" />

          <ol className="mt-10 flex flex-col gap-8 lg:mt-12 lg:gap-10">
            {w.items.map((it, i) => {
              const Icon = ICONS[i % ICONS.length]
              return (
                <li
                  key={it.no}
                  data-why-item={String(i + 1)}
                  data-reveal="up"
                  style={delay(120 + i * 120)}
                  className={`flex cursor-default items-start gap-6 sm:gap-7 ${i % 2 === 0 ? 'lg:ml-14 xl:ml-20' : ''}`}
                >
                  {/* Icon trong ô hình thoi viền mảnh */}
                  <span
                    className="why-icon mt-1 grid size-14 shrink-0 rotate-45 place-items-center rounded-xl border border-olive-deep/60 bg-ivory text-olive-deep lg:size-16"
                    aria-hidden
                  >
                    <Icon width={26} height={26} className="-rotate-45" />
                  </span>
                  <div className="relative max-w-[26rem] flex-1 pb-4">
                    <p className="text-[0.8125rem] font-semibold tabular-nums text-olive-deep">{it.no}</p>
                    <h3 className="mt-1 font-serif text-[1.5rem] leading-tight text-espresso lg:text-[1.75rem]">{it.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso/75">{it.text}</p>
                    {/* Đường kẻ dưới chạy từ trái sang phải khi hover (WhyUs.css) */}
                    <span className="why-line absolute inset-x-0 bottom-0 h-0.5 bg-olive-deep" aria-hidden />
                  </div>
                </li>
              )
            })}
          </ol>

          {/* CTA cuối section: nút viền "Đăng ký học" (REQUIREMENTS 9.6) */}
          {/* <div data-reveal="up" className="mt-10 lg:mt-12 lg:ml-14 xl:ml-20">
            <PrefillButton target="enroll" value="Cần tư vấn lộ trình" className={`${btn.outline} ${btn.lg}`}>
              {w.cta}
            </PrefillButton>
          </div> */}
        </div>

        {/* Cụm ảnh hình thoi — desktop tràn tới mép phải màn hình (bù padding + phần trống ngoài max-width của container-mia) */}
        <div
          data-reveal="right"
          className="lg:col-span-6 lg:-mr-[calc((100vw-min(100vw,90rem))/2+2rem)] xl:-mr-[calc((100vw-min(100vw,90rem))/2+3rem)] min-[150rem]:-mr-[calc((100vw-100rem)/2+3rem)]"
        >
          <div className="relative aspect-[5.14/4.4] w-full overflow-hidden">
            <div className="absolute" style={BIG}>
              <Diamond src={w.image.src} alt={w.image.alt} sizes="(min-width: 1024px) 40vw, 90vw" className="lg:rounded-[2.5rem]" />
            </div>
            {w.items.map((it, i) => (
              <div key={it.no} className="absolute" style={SMALL[i]}>
                <Diamond
                  src={it.image.src}
                  alt={it.image.alt}
                  sizes="(min-width: 1024px) 18vw, 40vw"
                  className="why-img"
                  data-why-img={String(i + 1)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
