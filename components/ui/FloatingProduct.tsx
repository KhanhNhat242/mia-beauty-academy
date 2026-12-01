'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

type Props = { src: string; alt: string; w: number; h: number; sizes: string; className?: string }

/** Biên độ theo chuột (px / độ) — nhỏ để chỉ "trôi" nhẹ */
const MAX_X = 18
const MAX_Y = 12
const MAX_ROT = 2.5

/**
 * Ảnh sản phẩm Hero: bồng bềnh như nổi trên mặt nước (CSS .water-float) +
 * trôi nhẹ theo con trỏ trong phạm vi section chứa nó.
 * Chỉ bật theo chuột với chuột thật (hover + pointer fine); tắt cả hai khi prefers-reduced-motion.
 */
export default function FloatingProduct({ src, alt, w, h, sizes, className = '' }: Props) {
  const followRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = followRef.current
    const section = el?.closest('section')
    if (!el || !section) return
    const ok = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!ok.matches) return

    let frame = 0
    const set = (x: number, y: number, r: number) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--fx', `${x.toFixed(2)}px`)
        el.style.setProperty('--fy', `${y.toFixed(2)}px`)
        el.style.setProperty('--fr', `${r.toFixed(2)}deg`)
      })
    }
    const onMove = (e: PointerEvent) => {
      const b = section.getBoundingClientRect()
      // -1 → 1 tính từ tâm hero
      const nx = Math.max(-1, Math.min(1, ((e.clientX - b.left) / b.width) * 2 - 1))
      const ny = Math.max(-1, Math.min(1, ((e.clientY - b.top) / b.height) * 2 - 1))
      set(nx * MAX_X, ny * MAX_Y, nx * MAX_ROT)
    }
    const onLeave = () => set(0, 0, 0)

    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={followRef}
      className={`h-full transition-transform duration-700 ease-out [transform:translate3d(var(--fx,0px),var(--fy,0px),0)_rotate(var(--fr,0deg))] ${className}`}
    >
      <div className="water-float h-full">
        <Image src={src} alt={alt} width={w} height={h} sizes={sizes} className="h-full w-auto drop-shadow-[0_0_28px_rgb(62_48_39/0.28)]" />
      </div>
    </div>
  )
}
