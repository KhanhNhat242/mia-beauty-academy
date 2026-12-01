'use client'

import { useEffect } from 'react'

/**
 * Gắn thuộc tính data-revealed cho phần tử [data-reveal] khi cuộn tới (hiện một lần).
 * Dùng thuộc tính React không quản lý thay vì className để không lệch hydration.
 */
export default function RevealObserver() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const reveal = (el: Element) => el.setAttribute('data-revealed', '')

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            reveal(e.target)
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    const observe = (root: ParentNode) => {
      root.querySelectorAll('[data-reveal]:not([data-revealed])').forEach((el) => {
        if (reduce) reveal(el)
        else io.observe(el)
      })
    }
    observe(document)
    // Bật chế độ ẩn-chờ-hiện chỉ sau khi đã gắn observer (globals.css)
    document.documentElement.setAttribute('data-reveal-ready', '')

    // Phần tử thêm sau (VD: đổi tab thư viện)
    const mo = new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => n instanceof Element && observe(n.parentNode ?? n))
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.documentElement.removeAttribute('data-reveal-ready')
      io.disconnect()
      mo.disconnect()
    }
  }, [])

  return null
}
