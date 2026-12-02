'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ServiceAction, type ServiceItem } from '@/components/ui/ServiceDetail'

/*
 * Dịch vụ (desktop ≥ 1024px, motion-safe) — 2 phần, theo bố cục mẫu người dùng gửi (02/12/2026):
 * - Phải: NỬA bánh xe ảnh — tâm đặt sát mép phải màn hình nên chỉ lộ nửa trái hình tròn (đảo bên 02/12/2026).
 *   Mỗi dịch vụ 1 ô quạt vành khuyên (360° / số dịch vụ, không lặp ảnh); ô ở vị trí 9 giờ là dịch vụ đang xem.
 *   Trong nửa vòng tròn trống ở giữa: số thứ tự 01 / 05.
 * - Trái: nhãn + tiêu đề + mô tả section, bên dưới là tên, mô tả, nhãn giá và nút của dịch vụ đang xem + thanh tiến độ.
 * Khung được ghim (sticky) khi cuộn. Cuộn nhẹ (quá SNAP quãng) là bánh xe tự quay hẳn sang dịch vụ kế (giữ hành vi đã chốt).
 * Ảnh xoay ngược để luôn đứng thẳng; góc quay ghi vào biến CSS --rot (không render lại React mỗi khung hình).
 */

/** Khe giữa các ô (độ) */
const GAP = 2.5
/** Vành khuyên trong hộp vuông 0..1 (tâm 0.5, 0.5) */
const R_OUT = 0.46
const R_IN = 0.26
/** Quãng cuộn cho mỗi lần chuyển dịch vụ; cuộn quá SNAP quãng là chuyển hẳn */
const SCROLL_PER_ITEM = '55svh'
const SNAP = 0.12

const rad = (deg: number) => (deg * Math.PI) / 180
const pt = (deg: number, r: number) => [0.5 + r * Math.cos(rad(deg)), 0.5 + r * Math.sin(rad(deg))] as const
const fmt = (p: readonly [number, number]) => `${p[0].toFixed(4)},${p[1].toFixed(4)}`

/** Bán kính hộp bánh xe: nửa bánh xe chiếm ~50% chiều rộng, tối đa 900px */
const WHEEL_R = 'min(50vw, 900px)'
const pad = (n: number) => String(n).padStart(2, '0')
/** Phần trăm làm tròn 4 chữ số — Math.cos/sin có thể lệch ở chữ số cuối giữa server và trình duyệt → lỗi hydration */
const pct = (v: number) => `${(v * 100).toFixed(4)}%`

type Props = {
  items: ServiceItem[]
  heading: { index: string; eyebrow: string; title: string; lead: string }
}

export default function ServicesWheel({ items, heading }: Props) {
  const n = items.length
  const STEP = 360 / n
  const trackRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const wheelRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  /*
   * Khung ảnh (đứng thẳng, xoay ngược) đặt quanh tâm hình bao của ô quạt, đủ lớn để phủ kín ô ở mọi góc quay:
   * tâm cách tâm bánh xe IMG_R, cạnh = 2 × khoảng cách xa nhất từ tâm đó tới góc ô.
   */
  const HALF = rad(STEP / 2 - GAP / 2)
  const IMG_R = (R_IN * Math.cos(HALF) + R_OUT) / 2
  const IMG_SIZE =
    2 *
    Math.max(
      Math.hypot(R_OUT * Math.cos(HALF) - IMG_R, R_OUT * Math.sin(HALF)),
      Math.hypot(IMG_R - R_IN * Math.cos(HALF), R_IN * Math.sin(HALF)),
    )
  /** Bề rộng thật của khung ảnh — khai báo đúng để Next không tải ảnh nhỏ rồi phóng to gây mờ */
  const IMG_SIZES = `(min-width: 1800px) ${Math.ceil(IMG_SIZE * 1800)}px, ${Math.ceil(IMG_SIZE * 100)}vw`

  /** Góc tâm ô i (tính từ hướng 3 giờ, chiều kim đồng hồ): ô 0 ở 9 giờ, ô sau nằm lệch xuống dưới (ngược chiều kim đồng hồ) */
  const angleOf = (i: number) => 180 - i * STEP

  /** Hình quạt vành khuyên, góc tính từ hướng 3 giờ, chiều kim đồng hồ */
  const sectorPath = (center: number) => {
    const a0 = center - STEP / 2 + GAP / 2
    const a1 = center + STEP / 2 - GAP / 2
    return `M${fmt(pt(a0, R_OUT))} A${R_OUT},${R_OUT} 0 0 1 ${fmt(pt(a1, R_OUT))} L${fmt(pt(a1, R_IN))} A${R_IN},${R_IN} 0 0 0 ${fmt(pt(a0, R_IN))} Z`
  }

  useEffect(() => {
    const track = trackRef.current
    const sticky = stickyRef.current
    const wheel = wheelRef.current
    if (!track || !sticky || !wheel) return

    let idx: number | null = null
    let lastP = 0
    let current = 0
    let raf = 0

    /** Vị trí cuộn → chỉ số dịch vụ, có "bắt dính" theo chiều cuộn */
    const measure = () => {
      const r = track.getBoundingClientRect()
      const stickTop = parseFloat(getComputedStyle(sticky).top) || 0
      const travel = r.height - sticky.offsetHeight
      const p = (travel > 0 ? Math.min(1, Math.max(0, (stickTop - r.top) / travel)) : 0) * (n - 1)
      let next: number
      if (idx === null) {
        next = Math.round(p)
        current = next
      } else if (p > lastP) next = Math.max(idx, Math.ceil(p - SNAP))
      else if (p < lastP) next = Math.min(idx, Math.floor(p + SNAP))
      else next = idx
      next = Math.min(n - 1, Math.max(0, next))
      lastP = p
      if (next !== idx) {
        idx = next
        setActive(next)
      }
    }

    const loop = () => {
      const target = idx ?? 0
      current += (target - current) * 0.1
      if (Math.abs(target - current) < 0.0005) current = target
      // Quay theo chiều kim đồng hồ: ô kế tiếp đi từ dưới lên vị trí 9 giờ
      wheel.style.setProperty('--rot', `${(current * STEP).toFixed(3)}deg`)
      raf = current === target ? 0 : requestAnimationFrame(loop)
    }

    const onScroll = () => {
      if (!wheel.offsetParent) return // đang ẩn (mobile / reduced-motion)
      measure()
      if (!raf) raf = requestAnimationFrame(loop)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [n, STEP])

  return (
    <div ref={trackRef} className="relative" style={{ height: `calc(${n - 1} * ${SCROLL_PER_ITEM} + 100svh)` }}>
      <div ref={stickyRef} className="sticky top-(--header-h) h-[calc(100svh-var(--header-h))] overflow-hidden">
        <svg aria-hidden width="0" height="0" className="absolute">
          <defs>
            {items.map((item, i) => (
              <clipPath key={item.id} id={`svc-wedge-${i}`} clipPathUnits="objectBoundingBox">
                <path d={sectorPath(angleOf(i))} />
              </clipPath>
            ))}
          </defs>
        </svg>

        {/* ===== Phải: nửa bánh xe — tâm ở mép phải màn hình ===== */}
        <div
          ref={wheelRef}
          aria-hidden
          className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 rotate-(--rot) will-change-transform"
          style={{ '--rot': '0deg', width: `calc(${WHEEL_R} * 2)`, height: `calc(${WHEEL_R} * 2)` } as CSSProperties}
        >
          {items.map((item, i) => {
            const [cx, cy] = pt(angleOf(i), IMG_R)
            return (
              <div key={item.id} className="absolute inset-0 bg-beige" style={{ clipPath: `url(#svc-wedge-${i})` }}>
                {/* Khung ảnh đặt giữa ô quạt, xoay ngược để ảnh luôn đứng thẳng */}
                <div
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    width: pct(IMG_SIZE),
                    height: pct(IMG_SIZE),
                    left: pct(cx),
                    top: pct(cy),
                    rotate: 'calc(var(--rot) * -1)',
                  }}
                >
                  <Image
                    src={item.wheelImage.src}
                    alt=""
                    fill
                    sizes={IMG_SIZES}
                    className={`object-cover transition-[filter] duration-700 ${i === active ? '' : 'blur-[2px]'}`}
                    style={{ objectPosition: item.wheelImage.position }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Số thứ tự trong nửa vòng tròn trống ở giữa */}
        <p aria-hidden className="absolute top-1/2 right-0 -translate-y-1/2 pr-[max(1.5rem,2vw)] text-right font-serif text-olive-deep italic tabular-nums">
          <span className="block text-[3.2rem] leading-none xl:text-[3.8rem]">{pad(active + 1)}</span>
          <span className="mt-1 block text-[0.9375rem] text-brown">/ {pad(n)}</span>
        </p>

        {/* ===== Trái: tiêu đề section + dịch vụ đang xem (lề trái thẳng hàng container-mia) ===== */}
        <div
          className="absolute inset-y-0 left-0 flex items-center pl-[calc((100vw-min(100vw,90rem))/2+2rem)] xl:pl-[calc((100vw-min(100vw,90rem))/2+3rem)] min-[150rem]:pl-[calc((100vw-100rem)/2+3rem)]"
          style={{ right: `calc(${WHEEL_R} * ${R_OUT * 2} + 5vw)` }}
        >
          <div className="w-full max-w-[34rem]">
            <p className="flex items-baseline gap-3 text-[0.75rem] font-medium tracking-[0.2em] text-olive-deep uppercase">
              <span className="font-semibold tabular-nums">{heading.index}</span>
              <span>{heading.eyebrow}</span>
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.25rem,1.2rem+2vw,3.25rem)] leading-[1.08] font-medium text-espresso">{heading.title}</h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-espresso/75 xl:text-base">{heading.lead}</p>

            <div className="mt-10 border-t border-espresso/15 pt-8 [@media(max-height:760px)]:mt-6 [@media(max-height:760px)]:pt-5">
              {/* Dịch vụ đang xem — chồng cùng 1 ô lưới để khung cao theo nội dung dài nhất */}
              <div className="grid">
                {items.map((item, i) => (
                  <div
                    key={item.id}
                    inert={i !== active}
                    className={`[grid-area:1/1] transition-[opacity,translate] duration-500 ease-(--ease-soft) ${
                      i === active ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
                    }`}
                  >
                    <h3 className="font-serif text-[1.9rem] leading-tight font-medium text-espresso xl:text-[2.2rem]">{item.title}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso/75">{item.text}</p>

                  </div>
                ))}
              </div>

              {/* Thanh tiến độ */}
              <ol className="mt-6 flex gap-2" aria-hidden>
                {items.map((item, i) => (
                  <li
                    key={item.id}
                    className={`h-0.5 transition-[width,background-color] duration-500 ${i === active ? 'w-8 bg-olive-deep' : 'w-4 bg-espresso/20'}`}
                  />
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
