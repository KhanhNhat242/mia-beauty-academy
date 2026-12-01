'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { content, galleryItems, galleryTabs, type GalleryItem, type GalleryTab } from '@/lib/content'
import SectionHeading from '@/components/ui/SectionHeading'
import { btn } from '@/components/ui/styles'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, PlayIcon, ZoomIcon } from '@/components/ui/Icons'

const INITIAL = 12

function Lightbox({
  items,
  index,
  onClose,
  onNav,
}: {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onNav: (dir: 1 | -1) => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const item = items[index]

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      prev?.focus()
    }
  }, [onClose, onNav])

  const navBtn =
    'grid size-11 place-items-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-espresso lg:size-12'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fade-in fixed inset-0 z-[70] flex flex-col bg-espresso/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="container-mia flex h-16 shrink-0 items-center justify-between text-sm text-ivory/80" onClick={(e) => e.stopPropagation()}>
        <span className="tabular-nums">
          {index + 1} / {items.length}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} className={navBtn} aria-label="Đóng">
          <CloseIcon />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-20">
        <div key={item.src} className="lightbox-fade relative h-full w-full" onClick={(e) => e.stopPropagation()}>
          {item.kind === 'image' ? (
            <Image src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" />
          ) : (
            <video
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              muted
              playsInline
              className="mx-auto h-full max-w-full rounded-xl object-contain"
            >
              {item.alt}
            </video>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onNav(-1)
          }}
          className={`${navBtn} absolute top-1/2 left-3 -translate-y-1/2 bg-espresso/40 sm:left-6`}
          aria-label="Ảnh trước"
        >
          <ArrowLeftIcon />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onNav(1)
          }}
          className={`${navBtn} absolute top-1/2 right-3 -translate-y-1/2 bg-espresso/40 sm:right-6`}
          aria-label="Ảnh tiếp theo"
        >
          <ArrowRightIcon />
        </button>
      </div>

      <p className="container-mia shrink-0 pb-6 text-center text-sm text-ivory/75" onClick={(e) => e.stopPropagation()}>
        {item.alt}
      </p>
    </div>
  )
}

export default function Gallery() {
  const g = content.gallery
  const [tab, setTab] = useState<GalleryTab>('all')
  const [expanded, setExpanded] = useState(false)
  const [open, setOpen] = useState<number | null>(null)

  const filtered = useMemo(() => (tab === 'all' ? galleryItems : galleryItems.filter((i) => i.tag === tab)), [tab])
  const visible = tab === 'all' && !expanded ? filtered.slice(0, INITIAL) : filtered

  // Chọn số cột để hàng cuối luôn đầy
  const n = visible.length
  const cols = n % 4 === 0 ? (n % 3 === 0 ? 'sm:grid-cols-3 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-4') : n % 3 === 0 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'

  const close = useCallback(() => setOpen(null), [])
  const nav = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + filtered.length) % filtered.length)),
    [filtered.length],
  )

  return (
    <section id="thu-vien" aria-labelledby="gallery-title" className="bg-cream py-[4.5rem] lg:py-28">
      <div className="container-mia">
        <SectionHeading eyebrow={g.eyebrow} title={g.title} lead={g.lead} id="gallery-title" />

        {/* Tab lọc */}
        <div className="mt-8 -mx-5 overflow-x-auto px-5 [scrollbar-width:none] lg:mt-12 [&::-webkit-scrollbar]:hidden">
          <div role="tablist" aria-label="Lọc thư viện" className="mx-auto flex w-max gap-2 rounded-full border border-beige bg-ivory p-1.5">
            {galleryTabs.map((t) => {
              const active = t.key === tab
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="gallery-grid"
                  onClick={() => {
                    setTab(t.key)
                    setExpanded(false)
                  }}
                  className={`h-10 rounded-full px-4 text-sm whitespace-nowrap transition-colors duration-300 sm:px-5 ${
                    active ? 'bg-olive-deep text-white' : 'text-espresso/70 hover:bg-cream hover:text-espresso'
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>

        <ul
          id="gallery-grid"
          role="tabpanel"
          aria-label={galleryTabs.find((t) => t.key === tab)?.label}
          className={`mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-10 lg:gap-5 ${cols}`}
        >
          {visible.map((item, i) => (
            <li key={item.src} className="fade-in" style={{ animationDelay: `${(i % INITIAL) * 40}ms` }}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block aspect-square w-full overflow-hidden rounded-2xl bg-beige"
                aria-label={`Xem ${item.kind === 'video' ? 'video' : 'ảnh'}: ${item.alt}`}
              >
                <Image
                  src={item.kind === 'video' ? item.poster : item.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 31vw, 48vw"
                  className="object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/25" aria-hidden />
                {item.kind === 'video' ? (
                  <span className="absolute inset-0 grid place-items-center" aria-hidden>
                    <span className="grid size-14 place-items-center rounded-full bg-ivory/90 text-olive-deep shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <PlayIcon className="ml-0.5" />
                    </span>
                  </span>
                ) : (
                  <span
                    className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-ivory/90 text-espresso opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden
                  >
                    <ZoomIcon width={18} height={18} />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>

        {tab === 'all' && filtered.length > INITIAL && (
          <div className="mt-8 text-center lg:mt-10">
            <button type="button" onClick={() => setExpanded((v) => !v)} className={`${btn.outline} ${btn.lg}`} aria-expanded={expanded} aria-controls="gallery-grid">
              {expanded ? g.less : `${g.more} (${filtered.length - INITIAL})`}
            </button>
          </div>
        )}
      </div>

      {open !== null && <Lightbox items={filtered} index={open} onClose={close} onNav={nav} />}
    </section>
  )
}
