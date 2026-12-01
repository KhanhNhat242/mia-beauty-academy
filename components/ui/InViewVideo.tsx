'use client'

import { useEffect, useRef, useState } from 'react'
import { PlayIcon } from './Icons'

type Props = { src: string; poster: string; label: string; className?: string }

/**
 * Video tắt tiếng, chỉ phát khi nằm trong màn hình (R5, REQUIREMENTS 9.5).
 * Không tự phát khi prefers-reduced-motion; luôn có nút Phát/Tạm dừng (WCAG 2.2.2).
 */
export default function InViewVideo({ src, poster, label, className = '' }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [userPaused, setUserPaused] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || userPaused) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.4 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [userPaused])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      setUserPaused(false)
      v.play().catch(() => {})
    } else {
      setUserPaused(true)
      v.pause()
    }
  }

  return (
    <div className={`relative ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Tạm dừng video' : 'Phát video'}
        className="absolute right-2.5 bottom-2.5 grid size-11 place-items-center rounded-full bg-ivory/90 text-olive-deep shadow-md backdrop-blur transition-transform duration-300 hover:scale-105"
      >
        {playing ? (
          <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <PlayIcon width={16} height={16} className="ml-0.5" />
        )}
      </button>
    </div>
  )
}
