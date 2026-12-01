'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { logo } from '@/lib/content'
import { navItems, site } from '@/lib/site-config'
import { btn } from '@/components/ui/styles'
import { CloseIcon, MenuIcon, PhoneIcon } from '@/components/ui/Icons'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // Đánh dấu mục menu tương ứng section đang xem
    const ids = ['trang-chu', ...navItems.map((n) => n.id), 'vi-sao', 'dat-lich', 'tuyen-hoc-vien']
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Section con thuộc nhóm menu nào
  const groupOf: Record<string, string> = { 'vi-sao': 'dao-tao', 'dat-lich': 'lien-he', 'tuyen-hoc-vien': 'lien-he' }
  const current = groupOf[active] ?? active

  return (
    <header
      className={`sticky top-0 z-50 h-(--header-h) transition-[background-color,box-shadow,border-color] duration-500 ${
        scrolled || open
          ? 'glass-panel border-b border-beige/80 shadow-[0_8px_30px_-20px_rgb(62_48_39/0.35)]'
          : 'border-b border-transparent bg-ivory'
      }`}
    >
      <div className="container-mia flex h-full items-center justify-between gap-6">
        <a href="#trang-chu" className="shrink-0" aria-label={`${site.name} — về đầu trang`} onClick={() => setOpen(false)}>
          <Image
            src={logo.espresso.src}
            width={logo.espresso.w}
            height={logo.espresso.h}
            alt={site.name}
            preload
            className="h-10 w-auto lg:h-12"
            sizes="120px"
          />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navItems.map((n) => {
              const isActive = current === n.id
              return (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative block px-4 py-2 text-[0.9375rem] transition-colors ${
                      isActive ? 'text-espresso' : 'text-espresso/70 hover:text-espresso'
                    }`}
                  >
                    {n.label}
                    <span
                      className={`absolute inset-x-4 -bottom-0.5 h-px origin-center bg-olive-deep transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      aria-hidden
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="#dat-lich" className={`${btn.primary} ${btn.md} max-sm:h-10 max-sm:px-4`}>
            Đặt lịch
          </a>
          <a href="#tuyen-hoc-vien" className={`${btn.outline} ${btn.md} max-md:hidden`}>
            Đăng ký học
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            className="grid size-11 place-items-center rounded-full border border-beige text-espresso transition-colors hover:bg-cream xl:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Menu mobile / tablet */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fade-in fixed inset-x-0 top-(--header-h) h-[calc(100dvh-var(--header-h))] overflow-y-auto bg-ivory xl:hidden"
      >
        <nav aria-label="Điều hướng di động" className="container-mia flex min-h-full flex-col py-8">
          <ul className="divide-y divide-beige border-y border-beige">
            {navItems.map((n, i) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-serif text-[1.75rem] leading-tight text-espresso"
                >
                  {n.label}
                  <span className="font-sans text-xs tracking-[0.2em] text-taupe">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href="#dat-lich" onClick={() => setOpen(false)} className={`${btn.primary} ${btn.lg}`}>
              Đặt lịch làm đẹp
            </a>
            <a href="#tuyen-hoc-vien" onClick={() => setOpen(false)} className={`${btn.outline} ${btn.lg}`}>
              Đăng ký học
            </a>
          </div>
          <a href={site.telHref} className="mt-auto flex items-center gap-3 pt-10 text-espresso/80">
            <PhoneIcon className="text-olive-deep" />
            Hotline / Zalo: <strong className="font-semibold text-espresso">{site.phoneDisplay}</strong>
          </a>
        </nav>
      </div>
    </header>
  )
}
