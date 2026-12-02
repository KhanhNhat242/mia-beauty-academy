'use client'

import Image from 'next/image'
import { useEffect, useId, useState } from 'react'
import type { content as Content } from '@/lib/content'
import { site } from '@/lib/site-config'
import { PREFILL_EVENT, type PrefillDetail } from '@/lib/prefill'
import { btn } from '@/components/ui/styles'
import { CheckIcon, ClockIcon, PhoneIcon, ZaloIcon } from '@/components/ui/Icons'
import HoloCard from '@/components/ui/HoloCard'
import BookingForm from './BookingForm'
import EnrollForm from './EnrollForm'

type Mode = 'beauty' | 'course'
type Props = { copy: (typeof Content)['booking'] & { hoursNote: string } }

/**
 * Section gộp Đặt lịch + Đăng ký học (REQUIREMENTS 13.1 #8, 15.4).
 * Cả 2 form luôn được mount (ẩn form không dùng) để vẫn nhận sự kiện điền sẵn.
 */
export default function BookingPanel({ copy }: Props) {
  const uid = useId()
  const [mode, setMode] = useState<Mode>('beauty')
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    // Vào thẳng bằng link #tuyen-hoc-vien → mở tab khóa học
    const syncHash = () => {
      if (window.location.hash === '#tuyen-hoc-vien') setMode('course')
    }
    const initial = window.setTimeout(syncHash, 0)
    window.addEventListener('hashchange', syncHash)

    // Nút "Đặt dịch vụ này" / "Đăng ký khóa này" → chuyển đúng tab + thông báo "Đã chọn…"
    let toastTimer: number | undefined
    const onPrefill = (e: Event) => {
      const { target, value } = (e as CustomEvent<PrefillDetail>).detail
      setMode(target === 'enroll' ? 'course' : 'beauty')
      setToast(value ? `Đã chọn: ${value}` : null)
      window.clearTimeout(toastTimer)
      toastTimer = window.setTimeout(() => setToast(null), 3500)
    }

    // Mọi link anchor trên trang (Header, Hero, Footer) → chuyển tab tương ứng
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#tuyen-hoc-vien"], a[href="#dat-lich"]')
      if (a) setMode(a.getAttribute('href') === '#tuyen-hoc-vien' ? 'course' : 'beauty')
    }

    window.addEventListener(PREFILL_EVENT, onPrefill)
    document.addEventListener('click', onClick, true)
    return () => {
      window.clearTimeout(initial)
      window.clearTimeout(toastTimer)
      window.removeEventListener('hashchange', syncHash)
      window.removeEventListener(PREFILL_EVENT, onPrefill)
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  const info = copy[mode]
  const tabId = (m: Mode) => `${uid}-tab-${m}`
  const panelId = (m: Mode) => `${uid}-panel-${m}`

  return (
    <div className="grid gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-12 xl:gap-16">
      {/* Cột trái: biểu mẫu có tab */}
      <div data-reveal="up" className="rounded-2xl border border-beige bg-cream/60 p-5 sm:p-8 lg:p-10 xl:p-12">
        {/* Micro-interaction: thanh trượt giữa 2 tab — tab làm đẹp nền đặc, tab học viên dạng viền (REQUIREMENTS 9.6) */}
        <div role="tablist" aria-label="Loại đăng ký" className="relative grid grid-cols-2 rounded-full border border-beige bg-ivory p-1">
          <span
            aria-hidden
            className={`absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              mode === 'beauty'
                ? 'translate-x-0 border border-olive-deep bg-olive-deep'
                : 'translate-x-full border border-olive-deep bg-olive-mist'
            }`}
          />
          {(['beauty', 'course'] as const).map((m) => {
            const active = mode === m
            return (
              <button
                key={m}
                id={tabId(m)}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={panelId(m)}
                onClick={() => setMode(m)}
                className={`relative z-10 h-11 rounded-full px-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors duration-300 sm:h-12 sm:text-[0.9375rem] ${
                  active ? (m === 'beauty' ? 'text-white' : 'text-olive-deep') : 'text-espresso/75 hover:text-espresso'
                }`}
              >
                {copy.tabs[m]}
              </button>
            )
          })}
        </div>

        {/* Micro-interaction: xác nhận lựa chọn vừa được điền sẵn */}
        <p role="status" aria-live="polite" className="min-h-0">
          {toast && (
            <span className="fade-in mt-4 flex items-center gap-2 rounded-xl bg-espresso px-4 py-3 text-[0.8125rem] text-ivory">
              <CheckIcon width={16} height={16} strokeWidth={2} className="shrink-0 text-olive-soft" />
              {toast}
            </span>
          )}
        </p>

        <div className="mt-7 lg:mt-8">
          <div id={panelId('beauty')} role="tabpanel" aria-labelledby={tabId('beauty')} hidden={mode !== 'beauty'}>
            <BookingForm successMessage={copy.beauty.success} />
          </div>
          <div id={panelId('course')} role="tabpanel" aria-labelledby={tabId('course')} hidden={mode !== 'course'}>
            <EnrollForm successMessage={copy.course.success} />
          </div>
        </div>
      </div>

      {/* Cột phải: thông tin đổi theo tab + liên hệ nhanh + ảnh */}
      <div data-reveal="up" style={{ '--reveal-delay': '120ms' } as React.CSSProperties} className="flex flex-col">
        {/* Ảnh giãn theo chiều cao form → không để khoảng trống thừa; không margin trên để mép trên thẳng hàng với form.
            Hiệu ứng thẻ 3D kiểu ProfileCard (HoloCard): nghiêng theo chuột, parallax, vệt sáng, ánh foil tông thương hiệu */}
        <figure className="relative min-h-[16rem] flex-1">
          <HoloCard className="absolute inset-0" radius={16}>
            <Image
              key={info.image.src}
              src={info.image.src}
              alt={info.image.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="fade-in object-cover object-[50%_42%]"
            />
          </HoloCard>
        </figure>
      </div>
    </div>
  )
}
