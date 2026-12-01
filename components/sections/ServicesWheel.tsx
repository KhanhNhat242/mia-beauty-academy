'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ServiceDetail, type ServiceItem } from '@/components/ui/ServiceDetail'

/** Góc mỗi lát & khe ivory giữa các lát (độ) */
const STEP = 30
const GAP = 1.6
/** Mỗi dịch vụ chiếm bao nhiêu chiều cao màn hình khi cuộn */
const SCROLL_PER_ITEM = '70svh'

const mod = (n: number, m: number) => ((n % m) + m) % m

/** Lát hình quạt hướng sang trái từ tâm (50% 50%), vượt ra ngoài vòng tròn để cung tròn cha cắt mép */
const half = ((STEP - GAP) / 2) * (Math.PI / 180)
const spread = 70 * Math.tan(half)
const WEDGE = `polygon(50% 50%, -20% ${(50 - spread).toFixed(2)}%, -20% ${(50 + spread).toFixed(2)}%)`

type Props = {
  items: ServiceItem[]
  heading: { index: string; eyebrow: string; title: string }
  footer: React.ReactNode
}

/**
 * Dịch vụ — bánh xe ảnh theo cuộn (REQUIREMENTS 15.4, cập nhật 01/12/2026). Chỉ desktop & motion-safe.
 * Cuộn trong section → bánh xe quay (ảnh kế tiếp đi từ dưới lên), nội dung bên trái đổi theo.
 * Ảnh trong mỗi lát xoay ngược để luôn đứng thẳng. Góc quay ghi thẳng vào CSS var (không render lại mỗi khung hình).
 */
export default function ServicesWheel({ items, heading, footer }: Props) {
  const n = items.length
  const trackRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const wheelRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    const sticky = stickyRef.current
    const wheel = wheelRef.current
    if (!track || !sticky || !wheel) return

    let target = 0
    let current = 0
    let raf = 0

    const measure = () => {
      const r = track.getBoundingClientRect()
      const stickTop = parseFloat(getComputedStyle(sticky).top) || 0
      const travel = r.height - sticky.offsetHeight
      const p = travel > 0 ? Math.min(1, Math.max(0, (stickTop - r.top) / travel)) : 0
      target = p * (n - 1)
    }

    const loop = () => {
      current += (target - current) * 0.14
      if (Math.abs(target - current) < 0.0005) current = target
      wheel.style.setProperty('--rot', `${(current * STEP).toFixed(3)}deg`)
      setActive(Math.round(current))
      raf = current === target ? 0 : requestAnimationFrame(loop)
    }

    const onScroll = () => {
      // Bỏ qua khi bánh xe đang ẩn (mobile / reduced-motion)
      if (!wheel.offsetParent) return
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
  }, [n])

  /** Nhảy tới dịch vụ i: cuộn trang tới vị trí tương ứng trong section */
  const goTo = (i: number) => {
    const track = trackRef.current
    const sticky = stickyRef.current
    if (!track || !sticky) return
    const stickTop = parseFloat(getComputedStyle(sticky).top) || 0
    const travel = track.offsetHeight - sticky.offsetHeight
    const y = track.getBoundingClientRect().top + window.scrollY - stickTop + (i / (n - 1)) * travel
    window.scrollTo({ top: y + 2, behavior: 'smooth' })
  }

  // Lát hiển thị: đủ phủ góc nhìn ±90° quanh mọi vị trí active
  const ks: number[] = []
  for (let k = -3; k <= n + 2; k++) ks.push(k)

  return (
    <div ref={trackRef} className="relative" style={{ height: `calc(${n - 1} * ${SCROLL_PER_ITEM} + 100svh)` }}>
      <div ref={stickyRef} className="sticky top-(--header-h) h-[calc(100svh-var(--header-h))] overflow-hidden">
        {/* Bánh xe — trang trí (nội dung đọc được nằm ở cột trái) */}
        <div
          ref={wheelRef}
          aria-hidden
          className="absolute top-1/2 left-[47%] overflow-hidden rounded-full bg-ivory [transform:rotate(var(--rot,0deg))]"
          style={
            {
              '--R': '64vw',
              width: 'calc(var(--R) * 2)',
              height: 'calc(var(--R) * 2)',
              marginTop: 'calc(var(--R) * -1)',
            } as CSSProperties
          }
        >
          {ks.map((k) => {
            const item = items[mod(k, n)]
            const a = -k * STEP
            return (
              <div key={k} className="absolute inset-0" style={{ transform: `rotate(${a}deg)`, clipPath: WEDGE }}>
                {/* Ảnh xoay ngược (góc lát + góc bánh xe) → luôn đứng thẳng.
                    Khung 1.0R, tâm cách tâm bánh xe 0.58R: vừa đủ phủ phần lát nhìn thấy (0.17R → R, ±0.25R) ở mọi góc quay */}
                <div
                  className="absolute bg-beige"
                  style={{
                    left: 'calc(50% - var(--R) * 1.08)',
                    top: 'calc(50% - var(--R) * 0.5)',
                    width: 'var(--R)',
                    height: 'var(--R)',
                    transform: `rotate(calc(${-a}deg - var(--rot, 0deg)))`,
                  }}
                >
                  <Image src={item.image.src} alt="" fill sizes="85vw" className="object-cover" />
                </div>
              </div>
            )
          })}
        </div>

        {/* Cột trái — nội dung */}
        <div className="container-mia relative z-10 flex h-full flex-col justify-center py-8">
          <div className="max-w-[min(34rem,40vw)]">
            <div className="border-t border-sand pt-4">
              <p className="flex items-baseline gap-4 text-[0.8125rem] text-brown">
                <span className="font-semibold tabular-nums text-espresso">{heading.index}</span>
                <span className="font-medium">{heading.eyebrow}</span>
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.5rem,0.9rem+1.3vw,2.25rem)] leading-tight font-medium text-espresso">
                {heading.title}
              </h2>
            </div>

            {/* Nội dung dịch vụ đang ở giữa bánh xe — chồng cùng 1 ô lưới, đổi bằng trượt + mờ */}
            <div className="mt-8 grid [@media(max-height:760px)]:mt-5">
              {items.map((item, i) => {
                const state = i === active ? 'opacity-100 translate-y-0' : i < active ? 'opacity-0 -translate-y-6' : 'opacity-0 translate-y-6'
                return (
                  <div
                    key={item.id}
                    inert={i !== active}
                    className={`[grid-area:1/1] transition-[opacity,translate] duration-500 ease-(--ease-soft) ${state}`}
                  >
                    <ServiceDetail item={item} index={i} total={n} />
                  </div>
                )
              })}
            </div>

            {/* Dãy số — nhảy tới dịch vụ */}
            <div role="group" aria-label="Chọn dịch vụ" className="mt-8 flex gap-1 [@media(max-height:760px)]:mt-5">
              {items.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={item.title}
                  aria-current={i === active ? 'step' : undefined}
                  className={`relative h-11 min-w-11 px-2 text-sm font-semibold tabular-nums transition-colors ${
                    i === active ? 'text-espresso' : 'text-brown hover:text-espresso'
                  }`}
                >
                  0{i + 1}
                  <span
                    aria-hidden
                    className={`absolute inset-x-2 bottom-1.5 h-0.5 origin-left bg-olive-deep transition-transform duration-500 ${
                      i === active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="mt-6 [@media(max-height:760px)]:mt-4">{footer}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
