'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { logo } from '@/lib/content'
import { navItems, site } from '@/lib/site-config'
import { btn } from '@/components/ui/styles'
import { CloseIcon, MenuIcon, PhoneIcon } from '@/components/ui/Icons'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  // Đang ở trong Hero → header trong suốt, ẩn 2 nút, menu dồn phải (REQUIREMENTS 9.6, 15.4)
  const [inHero, setInHero] = useState(true)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('trang-chu')
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const headerH = document.querySelector('header')?.offsetHeight ?? 0
      // Rời Hero khi mép dưới Hero đã lên tới đáy header
      setInHero(hero ? hero.getBoundingClientRect().bottom > headerH + 1 : false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // Đánh dấu mục menu tương ứng section đang xem
    const ids = ['trang-chu', ...navItems.map((n) => n.id), 'vi-sao', 'dat-lich']
    // Dự phòng: IO theo dõi Hero (không phụ thuộc sự kiện scroll bị gộp/bỏ lỡ khi nhảy cuộn xa)
    const heroIo = new IntersectionObserver(
      ([e]) => setInHero(e.isIntersecting),
      { rootMargin: `-${(document.querySelector('header')?.offsetHeight ?? 0) + 1}px 0px 0px 0px` },
    )
    if (hero) heroIo.observe(hero)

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
      heroIo.disconnect()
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
  const groupOf: Record<string, string> = { 'vi-sao': 'dao-tao', 'dat-lich': 'lien-he' }
  const current = groupOf[active] ?? active
  // Nền đặc khi đã rời Hero hoặc đang mở menu mobile
  const solid = !inHero || open
  // 2 nút CTA trên dòng logo: ẩn khi ở Hero (Hero đã có 2 CTA) và khi mở menu mobile (menu đã có 2 nút riêng)
  const showCta = !inHero && !open

  return (
    <header
      className={`sticky top-0 z-50 h-(--header-h) border-b transition-[background-color,border-color] duration-500 ease-out ${
        solid ? 'bg-ivory' : 'bg-transparent'
      } ${solid && (scrolled || open) ? 'border-beige' : 'border-transparent'}`}
    >
      <div className="container-mia flex h-full items-center">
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

        {/* Khoảng đệm 2 bên: flex-grow chuyển dần → menu trượt mượt từ giữa sang phải khi vào Hero */}
        <span className="min-w-6 grow transition-[flex-grow] duration-700 ease-(--ease-soft)" aria-hidden />

        <nav aria-label="Điều hướng chính" className="hidden xl:block">
          {/* Trong Hero menu nằm trên ảnh → nền ivory đặc dạng viên để chữ luôn đọc được */}
          <ul
            className={`flex items-center gap-1 rounded-full px-1.5 transition-colors duration-500 ${
              solid ? 'bg-transparent' : 'bg-ivory'
            }`}
          >
            {navItems.map((n) => {
              const isActive = current === n.id
              return (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative block px-4 py-2 text-[0.9375rem] transition-colors ${
                      isActive || !solid ? 'text-espresso' : 'text-espresso/75 hover:text-espresso'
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

        <span
          className={`min-w-6 transition-[flex-grow] duration-700 ease-(--ease-soft) ${solid ? 'grow' : 'grow-0'}`}
          aria-hidden
        />

        {/* 2 nút CTA: thu gọn khi ở Hero hoặc khi đang mở menu mobile */}
        <div
          inert={!showCta}
          className={`flex items-center gap-1.5 overflow-hidden transition-[max-width,opacity,margin] duration-500 ease-(--ease-soft) sm:gap-3 ${
            showCta ? 'max-w-[24rem] opacity-100' : 'max-w-0 opacity-0'
          }`}
        >
          <a href="#dat-lich" className={`${btn.primary} ${btn.md} max-sm:px-3.5 max-sm:text-[0.8125rem]`}>
            Đặt lịch
          </a>
          <a href="#tuyen-hoc-vien" className={`${btn.outline} ${btn.md} max-sm:px-3.5 max-sm:text-[0.8125rem]`}>
            Đăng ký học
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
          className="ml-1.5 grid size-11 shrink-0 place-items-center rounded-full border border-espresso/20 text-espresso transition-colors hover:bg-cream sm:ml-3 xl:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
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
                  <span className="font-sans text-xs tracking-[0.2em] text-brown">0{i + 1}</span>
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
