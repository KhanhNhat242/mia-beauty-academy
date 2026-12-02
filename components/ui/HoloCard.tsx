'use client'

/**
 * HoloCard — chuyển thể hiệu ứng "ProfileCard" của React Bits (JS + CSS) sang TypeScript strict, chỉ giữ phần ảnh:
 * nghiêng 3D theo con trỏ (lò xo), ảnh trượt parallax, vệt sáng (glare), bóng (shade) và ánh foil.
 * Khác bản gốc:
 * - Bỏ chân thẻ (handle / trạng thái / nút Contact) → không cần thư viện `@hugeicons` (REQUIREMENTS R4).
 * - Ánh foil dùng tông màu thương hiệu thay cho dải cầu vồng (R3) — xem HoloCard.css.
 * - Ảnh là `children` (dùng next/image `fill`), thẻ giãn theo khung cha thay vì rộng cố định 340px.
 * - "Bắt sáng" lúc xuất hiện chạy khi thẻ vào màn hình (IntersectionObserver), không chạy lúc tải trang.
 * - `prefers-reduced-motion`: không nghiêng, không parallax, không intro.
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import './HoloCard.css'

type Props = {
  children: ReactNode
  className?: string
  /** Độ mạnh ánh foil 0–1 */
  holo?: number
  /** Độ mạnh vệt sáng theo con trỏ 0–1 */
  glare?: number
  /** Góc nghiêng tối đa (độ) */
  tiltStrength?: number
  /** Ảnh trượt tối đa khi nghiêng (px) */
  parallax?: number
  /** Bo góc ảnh (px) */
  radius?: number
  intro?: boolean
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

export default function HoloCard({ children, className = '', holo = 0.5, glare = 0.5, tiltStrength = 6, parallax = 10, radius = 16, intro = true }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const settingsRef = useRef({ tiltStrength, parallax, intro })

  useEffect(() => {
    settingsRef.current = { tiltStrength, parallax, intro }
  }, [tiltStrength, parallax, intro])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const size = { width: root.offsetWidth, height: root.offsetHeight }
    const x = { p: 0, v: 0, target: 0 }
    const y = { p: 0, v: 0, target: 0 }
    const light = { p: 0, target: 0 }
    let raf = 0
    let last = 0
    let slowUntil = 0
    let touchId: number | null = null

    const write = () => {
      const { tiltStrength: strength, parallax: depth } = settingsRef.current
      const angle = reduced ? 0 : strength
      const tilt = Math.min(1, Math.hypot(x.p, y.p))
      const s = root.style
      s.setProperty('--hc-light-x', `${((x.p + 1) * 0.5 * size.width).toFixed(1)}px`)
      s.setProperty('--hc-light-y', `${((y.p + 1) * 0.5 * size.height).toFixed(1)}px`)
      s.setProperty('--hc-pointer-x', `${((x.p + 1) * 50).toFixed(2)}%`)
      s.setProperty('--hc-pointer-y', `${((y.p + 1) * 50).toFixed(2)}%`)
      s.setProperty('--hc-band-x', `${(50 + x.p * 15).toFixed(2)}%`)
      s.setProperty('--hc-band-y', `${(50 + y.p * 15).toFixed(2)}%`)
      s.setProperty('--hc-rotate-x', `${(y.p * angle).toFixed(3)}deg`)
      s.setProperty('--hc-rotate-y', `${(-x.p * angle).toFixed(3)}deg`)
      s.setProperty('--hc-shift-x', `${(x.p * (reduced ? 0 : depth)).toFixed(2)}px`)
      s.setProperty('--hc-shift-y', `${(y.p * (reduced ? 0 : depth)).toFixed(2)}px`)
      s.setProperty('--hc-tilt', (tilt * light.p).toFixed(4))
      s.setProperty('--hc-active', light.p.toFixed(4))
    }

    // Lò xo tắt dần cho góc nghiêng; ánh sáng mờ dần theo hàm mũ (giữ nguyên thông số bản gốc)
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      const slow = now < slowUntil
      const stiffness = slow ? 24 : 120
      const damping = slow ? 9 : 16
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)))
      const h = dt / steps
      for (let i = 0; i < steps; i++) {
        for (const axis of [x, y]) {
          axis.v += (stiffness * (axis.target - axis.p) - damping * axis.v) * h
          axis.p += axis.v * h
        }
      }
      const tau = light.target > light.p ? 0.18 : slow ? 0.9 : 0.45
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau))
      write()
      const moving =
        Math.abs(x.target - x.p) > 0.0005 ||
        Math.abs(y.target - y.p) > 0.0005 ||
        Math.abs(x.v) > 0.0005 ||
        Math.abs(y.v) > 0.0005 ||
        Math.abs(light.target - light.p) > 0.002
      if (moving) {
        raf = requestAnimationFrame(frame)
      } else {
        x.p = x.target
        y.p = y.target
        light.p = light.target
        write()
        raf = 0
      }
    }

    const wake = () => {
      if (raf) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    const aim = (nx: number, ny: number, on = true) => {
      x.target = clamp(nx, -1, 1)
      y.target = clamp(ny, -1, 1)
      light.target = on ? 1 : 0
      slowUntil = 0
      wake()
    }

    const aimAt = (e: PointerEvent) => {
      const r = root.getBoundingClientRect()
      if (!r.width || !r.height) return
      aim(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1)
    }
    const release = () => aim(0, 0, false)

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') aimAt(e)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || e.pointerId === touchId) aimAt(e)
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') release()
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      touchId = e.pointerId
      aimAt(e)
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== touchId) return
      touchId = null
      release()
    }

    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointerdown', onDown)
    root.addEventListener('pointerup', onUp)
    root.addEventListener('pointercancel', onUp)

    const resize = new ResizeObserver(() => {
      size.width = root.offsetWidth
      size.height = root.offsetHeight
      write()
    })
    resize.observe(root)
    write()

    // "Bắt sáng" 1 lần khi thẻ vào màn hình
    let io: IntersectionObserver | null = null
    if (settingsRef.current.intro && !reduced) {
      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((en) => en.isIntersecting)) return
          io?.disconnect()
          if (light.target) return // người dùng đang trỏ chuột vào thẻ
          x.p = 0.62
          y.p = -0.55
          light.p = 1
          slowUntil = performance.now() + 1400
          write()
          wake()
        },
        { threshold: 0.35 },
      )
      io.observe(root)
    }

    return () => {
      cancelAnimationFrame(raf)
      resize.disconnect()
      io?.disconnect()
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointerdown', onDown)
      root.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className={`holo-card ${className}`.trim()}
      style={
        {
          '--hc-radius': `${Math.max(0, radius)}px`,
          '--hc-holo': clamp(holo, 0, 1),
          '--hc-glare': clamp(glare, 0, 1),
          '--hc-parallax': `${Math.max(0, parallax)}px`,
        } as CSSProperties
      }
    >
      <div className="holo-card__body">
        <div className="holo-card__photo">{children}</div>
        <span className="holo-card__holo" aria-hidden />
        <span className="holo-card__glare" aria-hidden />
        <span className="holo-card__shade" aria-hidden />
        <span className="holo-card__rim" aria-hidden />
      </div>
    </div>
  )
}
