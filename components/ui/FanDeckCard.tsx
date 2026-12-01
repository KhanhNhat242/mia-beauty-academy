'use client'

/**
 * Fan Deck — chuyển thể từ component "fan-deck-card" người dùng cung cấp (copy mã nguồn, không thêm thư viện).
 * Lúc nghỉ: xấp ảnh xếp chồng, ảnh trên cùng lộ ra. Rê chuột / focus: xòe thành hình quạt, ảnh đang trỏ nhấc lên.
 * Bấm ảnh bên dưới → nhấc khỏi xấp rồi đặt lên trên cùng; bấm ảnh trên cùng → `onOpen` (mở lightbox).
 * Vuốt, phím mũi tên hoặc nút ← → để chuyển ảnh. Tôn trọng `prefers-reduced-motion`.
 * Màu lấy từ token `@theme` (xem FanDeckCard.css), bỏ `tint`/`theme` hex lẻ của bản gốc.
 */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/ui/Icons'
import './FanDeckCard.css'

export type DeckCard = {
  id: string
  title: string
  meta?: string
  art: ReactNode
}

type Props = {
  cards: DeckCard[]
  label: string
  /** Bấm / Enter vào ảnh trên cùng */
  onOpen?: (id: string) => void
  className?: string
}

export default function FanDeckCard({ cards, label, onOpen, className = '' }: Props) {
  const [order, setOrder] = useState(() => cards.map((c) => c.id)) // order[0] nằm trên cùng
  const [open, setOpen] = useState(false)
  const [over, setOver] = useState<string | null>(null)
  const [lifting, setLifting] = useState<string | null>(null)
  const swipe = useRef<{ x: number; t: number } | null>(null)
  const swiped = useRef(false)
  const timers = useRef<number[]>([])
  const n = cards.length

  useEffect(() => {
    const list = timers.current
    return () => list.forEach((t) => window.clearTimeout(t))
  }, [])

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  /** Đưa một ảnh lên trên cùng: nhấc khỏi xấp trước, rồi mới đặt vào. */
  const toTop = (id: string | undefined) => {
    if (!id || order[0] === id || lifting) return
    const reorder = () => setOrder((o) => [id, ...o.filter((x) => x !== id)])
    if (reduced()) return reorder()
    setLifting(id)
    timers.current.push(window.setTimeout(reorder, 230))
    timers.current.push(window.setTimeout(() => setLifting(null), 560))
  }
  const deal = (dir: 1 | -1) => toTop(dir === 1 ? order[1] : order[n - 1])

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      deal(1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      deal(-1)
    }
  }

  const top = cards.find((c) => c.id === order[0])
  const topIndex = cards.findIndex((c) => c.id === order[0]) + 1

  return (
    <div
      className={`fd ${className}`}
      data-open={open || undefined}
      role="group"
      aria-roledescription="bộ ảnh"
      aria-label={label}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') setOpen(true)
      }}
      onPointerLeave={() => {
        setOpen(false)
        setOver(null)
      }}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false)
      }}
      onKeyDown={onKey}
    >
      <div
        className="fd__hand"
        onPointerDown={(e) => {
          swipe.current = { x: e.clientX, t: e.timeStamp }
          swiped.current = false
        }}
        onPointerUp={(e) => {
          const s = swipe.current
          swipe.current = null
          if (!s) return
          const dx = e.clientX - s.x
          if (Math.abs(dx) > 40 && e.timeStamp - s.t < 600) {
            swiped.current = true
            deal(dx < 0 ? 1 : -1)
          }
        }}
      >
        {cards.map((c) => {
          const i = order.indexOf(c.id)
          // Khi xòe: ảnh trên cùng ở bên phải, ảnh sâu hơn xòe dần sang trái. Lúc nghỉ: xấp hơi lệch.
          const f = n > 1 ? 0.5 - i / (n - 1) : 0
          const lift = lifting === c.id
          const isTop = i === 0
          const style = {
            '--i': i,
            '--f': f,
            '--r': `${(i % 2 ? -1 : 1) * Math.min(i, 4) * 1.5}deg`,
            zIndex: lift ? 100 : n - i,
          } as CSSProperties
          return (
            <button
              key={c.id}
              type="button"
              className="fd__card"
              data-top={isTop || undefined}
              data-over={over === c.id || undefined}
              data-lift={lift || undefined}
              style={style}
              onPointerEnter={() => setOver(c.id)}
              onPointerLeave={() => setOver((o) => (o === c.id ? null : o))}
              onClick={() => {
                if (swiped.current) return
                if (isTop) onOpen?.(c.id)
                else toTop(c.id)
              }}
              aria-label={isTop ? `Phóng to: ${c.title}` : `Đưa lên trên: ${c.title}`}
              tabIndex={isTop ? 0 : -1}
            >
              <span className="fd__art" aria-hidden>
                {c.art}
              </span>
              <span className="fd__body">
                {c.meta && <span className="fd__meta">{c.meta}</span>}
                <span className="fd__title">{c.title}</span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="fd__ctl">
        <button type="button" onClick={() => deal(-1)} aria-label="Ảnh trước">
          <ArrowLeftIcon width={18} height={18} />
        </button>
        <span aria-live="polite" className="tabular-nums">
          <span className="sr-only">{top?.title} · </span>
          {topIndex} / {n}
        </span>
        <button type="button" onClick={() => deal(1)} aria-label="Ảnh tiếp theo">
          <ArrowRightIcon width={18} height={18} />
        </button>
      </div>
    </div>
  )
}
