'use client'

import Image from 'next/image'
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import PrefillButton from '@/components/ui/PrefillButton'
import { btn } from '@/components/ui/styles'
import { ArrowRightIcon } from '@/components/ui/Icons'

/**
 * Các khóa học dạng "vòm ảnh" (theo poster tham khảo người dùng gửi, rút còn 3 ô = 3 khóa học):
 * ảnh tròn lớn ở giữa, phía trên là vòm 3 ô hình quạt (mỗi ô = 1 khóa), dải băng tên ở chân vòng tròn.
 * Hover / focus / chạm vào một ô → nội dung khóa đó hiện đè lên ảnh giữa (mobile: hiện ngay dưới vòm).
 * Bàn phím: mẫu tablist — mũi tên trái/phải chuyển ô, Tab đi vào nội dung (nút "Đăng ký khóa này").
 *
 * Hình học trong khung 600 × 560: tâm (300, 310); ảnh giữa r = 190; vòm từ r = 198 đến r = 295,
 * trải 210° (195° → −15°), khe giữa các ô 3°. Ô hình quạt = clip-path polygon (%) trên hộp bao của nó,
 * nên vùng bấm cũng đúng hình quạt.
 */

type Img = { src: string; w: number; h: number; alt: string }
export type ArchCourse = { no: string; title: string; text: string; prefill: string; image: Img }

const W = 600
const H = 560
const CX = 300
const CY = 310
const R_CENTER = 190
const R_IN = 198
const R_OUT = 295
const SEGMENTS: [number, number][] = [
  [195, 127],
  [124, 56],
  [53, -15],
]

const rad = (d: number) => (d * Math.PI) / 180
const pt = (a: number, r: number) => [CX + r * Math.cos(rad(a)), CY - r * Math.sin(rad(a))] as const
const pct = (v: number) => `${v.toFixed(3)}%`

/** Hộp bao + clip-path của một ô hình quạt, tính một lần lúc tải module (deterministic → không lệch hydrate). */
function sector(a0: number, a1: number) {
  const N = 28
  const outer = Array.from({ length: N + 1 }, (_, k) => pt(a0 + ((a1 - a0) * k) / N, R_OUT))
  const inner = Array.from({ length: N + 1 }, (_, k) => pt(a1 + ((a0 - a1) * k) / N, R_IN))
  const all = [...outer, ...inner]
  const x0 = Math.min(...all.map((p) => p[0]))
  const x1 = Math.max(...all.map((p) => p[0]))
  const y0 = Math.min(...all.map((p) => p[1]))
  const y1 = Math.max(...all.map((p) => p[1]))
  const bw = x1 - x0
  const bh = y1 - y0
  const mid = (a0 + a1) / 2
  const [lx, ly] = pt(mid, (R_IN + R_OUT) / 2)
  return {
    box: { left: pct((x0 / W) * 100), top: pct((y0 / H) * 100), width: pct((bw / W) * 100), height: pct((bh / H) * 100) },
    clip: `polygon(${all.map(([x, y]) => `${pct(((x - x0) / bw) * 100)} ${pct(((y - y0) / bh) * 100)}`).join(',')})`,
    /** Vị trí số thứ tự (giữa ô), theo % khung */
    label: { left: pct((lx / W) * 100), top: pct((ly / H) * 100) },
    /** Hướng đẩy ra ngoài khi được chọn */
    push: { x: Math.cos(rad(mid)), y: -Math.sin(rad(mid)) },
  }
}

const GEO = SEGMENTS.map(([a0, a1]) => sector(a0, a1))
const CENTER_BOX = {
  left: pct(((CX - R_CENTER) / W) * 100),
  top: pct(((CY - R_CENTER) / H) * 100),
  width: pct(((R_CENTER * 2) / W) * 100),
  height: pct(((R_CENTER * 2) / H) * 100),
}

const Sparkle = ({ className }: { className: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path d="M12 2c.6 4.6 2.4 7.4 7 8-4.6.6-6.4 3.4-7 8-.6-4.6-2.4-7.4-7-8 4.6-.6 6.4-3.4 7-8z" fill="currentColor" />
  </svg>
)

type Props = {
  courses: readonly ArchCourse[]
  center: Img
  banner: { title: string; sub: string }
  priceLabel: string
  label: string
}

export default function CourseArch({ courses, center, banner, priceLabel, label }: Props) {
  const [active, setActive] = useState<number | null>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()
  const panelId = `${uid}-panel`
  const course = active === null ? null : courses[active]

  const onKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + courses.length) % courses.length
    tabs.current[next]?.focus()
  }

  return (
    <div
      className="relative"
      onPointerLeave={(e) => {
        if (e.pointerType !== 'touch') setActive(null)
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setActive(null)
      }}
    >
      {/* Khung vòm — tỉ lệ cố định 600 × 560 */}
      {/* Desktop: rộng tới 54rem nhưng không cao quá màn hình (chừa ~10rem cho tiêu đề nhỏ + khoảng thở) → tỉ lệ 600/560 */}
      <div className="relative mx-auto aspect-[600/560] w-full max-w-[40rem] lg:max-w-[min(54rem,calc((100svh-10rem)*600/560))]">
        <Sparkle className="absolute top-[52%] left-[1%] size-4 text-taupe sm:size-5" />
        <Sparkle className="absolute top-[52%] right-[1%] size-4 text-taupe sm:size-5" />

        {/* Ảnh giữa */}
        <div className="absolute overflow-hidden rounded-full bg-olive-soft" style={CENTER_BOX}>
          <Image src={center.src} alt={center.alt} fill sizes="(min-width: 1024px) 34rem, 63vw" className="object-cover object-[65%_35%]" />
        </div>

        {/* 3 ô khóa học trên vòm */}
        <div role="tablist" aria-label={label}>
          {courses.map((c, i) => {
            const g = GEO[i]
            const on = active === i
            const dim = active !== null && !on
            return (
              <button
                key={c.no}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${i}`}
                aria-selected={on}
                aria-controls={panelId}
                tabIndex={on || (active === null && i === 0) ? 0 : -1}
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'touch') setActive(i)
                }}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group absolute overflow-hidden bg-beige outline-none transition-[transform,filter] duration-500 ease-out focus-visible:brightness-110"
                style={
                  {
                    ...g.box,
                    clipPath: g.clip,
                    transform: on ? `translate(${(g.push.x * 10).toFixed(2)}px, ${(g.push.y * 10).toFixed(2)}px)` : undefined,
                    filter: dim ? 'saturate(0.6) brightness(0.92)' : undefined,
                  } as CSSProperties
                }
              >
                <Image
                  src={c.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 23rem, 36vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <span className="sr-only">{c.title}</span>
              </button>
            )
          })}
        </div>

        {/* Số thứ tự trên từng ô */}
        {courses.map((c, i) => (
          <span
            key={c.no}
            aria-hidden
            className={`pointer-events-none absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[0.8125rem] font-semibold tabular-nums shadow-md transition-colors duration-300 sm:size-10 ${
              active === i ? 'bg-olive-deep text-white' : 'bg-ivory/95 text-espresso'
            }`}
            style={GEO[i].label}
          >
            {c.no}
          </span>
        ))}

        {/* Nội dung khóa học — đè lên ảnh giữa (≥ 640px) */}
        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={active === null ? undefined : `${uid}-tab-${active}`}
          aria-label={active === null ? label : undefined}
          className={`absolute hidden overflow-hidden rounded-full bg-espresso/80 text-ivory transition-opacity duration-400 sm:grid sm:place-items-center ${
            course ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
          style={CENTER_BOX}
        >
          {course && (
            <div key={course.no} className="fade-in w-[76%] text-center">
              <p className="text-[0.8125rem] font-semibold tabular-nums text-olive-soft">Khóa {course.no}</p>
              <h4 className="mt-2 font-serif text-[1.375rem] leading-tight lg:text-[1.75rem]">{course.title}</h4>
              <p className="mx-auto mt-2 line-clamp-4 max-w-[18rem] text-[0.8125rem] leading-relaxed text-ivory/85 lg:max-w-[22rem] lg:text-[0.9375rem]">{course.text}</p>
              <p className="mt-2 text-[0.75rem] font-medium text-sand lg:text-[0.8125rem]">{priceLabel}</p>
              <PrefillButton target="enroll" value={course.prefill} className={`${btn.primary} ${btn.md} mt-3`}>
                Đăng ký khóa này
                <ArrowRightIcon width={16} height={16} />
              </PrefillButton>
            </div>
          )}
        </div>

        {/* Dải băng tên ở chân vòng tròn */}
        <div
          className="pointer-events-none absolute left-1/2 grid w-[78%] -translate-x-1/2 place-items-center bg-olive-ink py-2.5 text-ivory shadow-lg sm:py-3.5"
          style={{ top: pct((468 / H) * 100), clipPath: 'polygon(3% 0, 100% 0, 97% 100%, 0 100%)' }}
          aria-hidden
        >
          <span className="font-serif text-[1.125rem] leading-none sm:text-[1.625rem]">{banner.title}</span>
          <span className="mt-1.5 text-[0.625rem] font-medium tracking-[0.2em] text-olive-soft uppercase sm:text-[0.6875rem]">{banner.sub}</span>
        </div>
      </div>

      {/* Mobile: nội dung khóa đang chọn hiện dưới vòm */}
      <div className="text-center sm:hidden" aria-live="polite">
        {course ? (
          <div key={course.no} className="fade-in mt-6">
            <p className="text-[0.8125rem] font-semibold tabular-nums text-olive-deep">Khóa {course.no}</p>
            <h4 className="mt-1.5 font-serif text-[1.375rem] leading-tight text-espresso">{course.title}</h4>
            <p className="mx-auto mt-2 max-w-[28rem] text-[0.9375rem] leading-relaxed text-espresso/75">{course.text}</p>
            <p className="mt-2 text-[0.8125rem] font-medium text-brown">{priceLabel}</p>
            <PrefillButton target="enroll" value={course.prefill} className={`${btn.primary} ${btn.md} mt-4`}>
              Đăng ký khóa này
              <ArrowRightIcon width={16} height={16} />
            </PrefillButton>
          </div>
        ) : null}
      </div>
    </div>
  )
}
