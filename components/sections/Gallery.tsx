'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { content, galleryItems, galleryTabs, type GalleryItem, type GalleryTab } from '@/lib/content'
import SectionHeading from '@/components/ui/SectionHeading'
import { btn } from '@/components/ui/styles'
import FanDeckCard from '@/components/ui/FanDeckCard'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, PlayIcon, ZoomIcon } from '@/components/ui/Icons'

/** Số ảnh mỗi cụm hình thoi ở tab "Tất cả" */
const CLUSTER = 7

/**
 * Cụm 7 ô hình thoi (theo ảnh mẫu người dùng gửi): ô lớn giữa, mỗi bên 2 ô vừa xếp dọc + 1 ô nhỏ ngoài cùng.
 * Toạ độ tính theo đơn vị nửa đường chéo ô vừa = 1 (ô lớn = 2, ô nhỏ = 0.64) → khung 6.56 × 4.
 * Thứ tự: giữa, trái-trên, phải-trên, trái-dưới, phải-dưới, nhỏ-trái, nhỏ-phải.
 */
const SLOTS = [
  { left: 19.51, top: 0, w: 60.98, h: 100, sizes: '(min-width: 1024px) 37rem, 61vw', small: false },
  { left: 4.27, top: 0, w: 30.49, h: 50, sizes: '(min-width: 1024px) 18rem, 31vw', small: false },
  { left: 65.24, top: 0, w: 30.49, h: 50, sizes: '(min-width: 1024px) 18rem, 31vw', small: false },
  { left: 4.27, top: 50, w: 30.49, h: 50, sizes: '(min-width: 1024px) 18rem, 31vw', small: false },
  { left: 65.24, top: 50, w: 30.49, h: 50, sizes: '(min-width: 1024px) 18rem, 31vw', small: false },
  { left: 0, top: 34, w: 19.51, h: 32, sizes: '(min-width: 1024px) 12rem, 20vw', small: true },
  { left: 80.49, top: 34, w: 19.51, h: 32, sizes: '(min-width: 1024px) 12rem, 20vw', small: true },
] as const

const viewLabel = (item: GalleryItem) => `Xem ${item.kind === 'video' ? 'video' : 'ảnh'}: ${item.alt}`

/** Ảnh/poster + lớp phủ hover + icon (dùng chung cho ô hình thoi, lưới và fan deck) */
function Thumb({ item, sizes, small = false }: { item: GalleryItem; sizes: string; small?: boolean }) {
  return (
    <>
      <Image
        src={item.kind === 'video' ? item.poster : item.src}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.06]"
      />
      <span className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/25" aria-hidden />
      <span className="absolute inset-0 grid place-items-center" aria-hidden>
        {item.kind === 'video' ? (
          <span
            className={`grid place-items-center rounded-full bg-ivory/90 text-olive-deep shadow-lg transition-transform duration-300 group-hover:scale-110 ${small ? 'size-9' : 'size-14'}`}
          >
            <PlayIcon className="ml-0.5" />
          </span>
        ) : (
          <span className="grid size-10 place-items-center rounded-full bg-ivory/90 text-espresso opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <ZoomIcon width={18} height={18} />
          </span>
        )}
      </span>
    </>
  )
}

/** Thời lượng xem trước khi hover ô video (giây) */
const PREVIEW_SECONDS = 5

/**
 * Ô video tab "Video": hover (chuột thật) → phát tắt tiếng 5 giây đầu rồi dừng, quay về poster; rời chuột thì dừng ngay.
 * `preload="none"` — chỉ tải video khi hover. Bỏ qua xem trước nếu `prefers-reduced-motion`. Bấm → mở lightbox.
 */
function VideoPreviewTile({ item, onOpen }: { item: Extract<GalleryItem, { kind: 'video' }>; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const hovering = useRef(false)

  const stop = () => {
    hovering.current = false
    const v = ref.current
    if (v) {
      v.pause()
      v.currentTime = 0
    }
    setPlaying(false)
  }

  const start = () => {
    const v = ref.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    hovering.current = true
    v.currentTime = 0
    v.play()
      .then(() => {
        if (hovering.current) setPlaying(true)
        else v.pause() // đã rời chuột trong lúc video đang tải
      })
      .catch(() => setPlaying(false)) // bị chặn autoplay / rời chuột trước khi kịp phát
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') start()
      }}
      onPointerLeave={stop}
      className="group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl bg-beige"
      aria-label={viewLabel(item)}
    >
      <Thumb item={item} sizes="(min-width: 1024px) 22vw, 48vw" />
      <video
        ref={ref}
        src={item.src}
        poster={item.poster}
        muted
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        onTimeUpdate={(e) => {
          if (e.currentTarget.currentTime >= PREVIEW_SECONDS) stop()
        }}
        onEnded={stop}
        className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500 ${playing ? 'opacity-100' : 'opacity-0'}`}
      />
      {/* Thanh tiến trình 5 giây xem trước */}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-ivory/30" aria-hidden hidden={!playing}>
        <span className="block h-full origin-left bg-ivory" style={{ animation: playing ? `preview-progress ${PREVIEW_SECONDS}s linear forwards` : undefined }} />
      </span>
    </button>
  )
}

function DiamondCluster({ items, offset, onOpen }: { items: GalleryItem[]; offset: number; onOpen: (i: number) => void }) {
  return (
    <ul className="fade-in relative mx-auto aspect-[6.56/4] w-full max-w-[60rem]">
      {items.map((item, i) => {
        const s = SLOTS[i]
        return (
          <li
            key={item.src}
            className="absolute focus-within:drop-shadow-[0_0_3px_var(--color-olive-deep)]"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: `${s.w}%`, height: `${s.h}%` }}
          >
            {/* clip-path giới hạn cả vùng bấm vào đúng hình thoi; viền focus vẽ bằng drop-shadow ở <li> */}
            <button
              type="button"
              onClick={() => onOpen(offset + i)}
              className="diamond group relative block size-full overflow-hidden bg-beige outline-none"
              aria-label={viewLabel(item)}
            >
              <Thumb item={item} sizes={s.sizes} small={s.small} />
            </button>
          </li>
        )
      })}
    </ul>
  )
}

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
      className="fade-in fixed inset-0 z-[70] flex flex-col bg-espresso/95"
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
  const tabLabel = galleryTabs.find((t) => t.key === tab)?.label ?? ''

  // Tab "Tất cả": chia thành các cụm 7 ô hình thoi; phần lẻ (< 7) xếp thành 1 hàng lưới đầy
  const shown = expanded ? filtered : filtered.slice(0, CLUSTER)
  const clusters: GalleryItem[][] = []
  for (let i = 0; i + CLUSTER <= shown.length; i += CLUSTER) clusters.push(shown.slice(i, i + CLUSTER))
  const rest = shown.slice(clusters.length * CLUSTER)

  const close = useCallback(() => setOpen(null), [])
  const nav = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + filtered.length) % filtered.length)),
    [filtered.length],
  )

  return (
    <section id="thu-vien" aria-labelledby="gallery-title" className="bg-cream py-[4.5rem] lg:py-28">
      <div className="container-mia">
        <SectionHeading index="05" align="center" eyebrow={g.eyebrow} title={g.title} id="gallery-title" />

        {/* Tab lọc — căn giữa; khi tràn trên mobile vẫn cuộn ngang được (mx-auto thay vì justify-center để không bị cắt đầu) */}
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
                  aria-controls="gallery-panel"
                  onClick={() => {
                    setTab(t.key)
                    setExpanded(false)
                  }}
                  className={`h-11 rounded-full px-4 text-sm whitespace-nowrap transition-colors duration-300 sm:px-5 ${
                    active ? 'bg-olive-deep text-white' : 'text-espresso/75 hover:bg-cream hover:text-espresso'
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>

        <div id="gallery-panel" role="tabpanel" aria-label={tabLabel} className="mt-8 lg:mt-12">
          {tab === 'all' ? (
            <>
              <div className="flex flex-col gap-3 sm:gap-5">
                {clusters.map((c, k) => (
                  <DiamondCluster key={c[0].src} items={c} offset={k * CLUSTER} onOpen={setOpen} />
                ))}
              </div>

              {rest.length > 0 && (
                <ul
                  className="fade-in mx-auto mt-3 grid max-w-[60rem] gap-3 sm:mt-5 sm:gap-5"
                  style={{ gridTemplateColumns: `repeat(${rest.length}, minmax(0, 1fr))` }}
                >
                  {rest.map((item, i) => (
                    <li key={item.src}>
                      <button
                        type="button"
                        onClick={() => setOpen(clusters.length * CLUSTER + i)}
                        className="group relative block aspect-square w-full overflow-hidden rounded-2xl bg-beige"
                        aria-label={viewLabel(item)}
                      >
                        <Thumb item={item} sizes="(min-width: 1024px) 20rem, 33vw" small />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {filtered.length > CLUSTER && (
                <div className="mt-8 text-center lg:mt-10">
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    className={`${btn.outline} ${btn.lg}`}
                    aria-expanded={expanded}
                    aria-controls="gallery-panel"
                  >
                    {expanded ? g.less : `${g.more} (${filtered.length - CLUSTER})`}
                  </button>
                </div>
              )}
            </>
          ) : tab === 'video' ? (
            /* Tab Video: lưới ô dọc 9:16 (đúng tỉ lệ video), hover xem trước 5 giây */
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {filtered.map((item, i) =>
                item.kind === 'video' ? (
                  <li key={item.src} className="fade-in" style={{ animationDelay: `${i * 40}ms` }}>
                    <VideoPreviewTile item={item} onOpen={() => setOpen(i)} />
                  </li>
                ) : null,
              )}
            </ul>
          ) : (
            <FanDeckCard
              key={tab}
              label={tabLabel}
              onOpen={(id) => setOpen(filtered.findIndex((i) => i.src === id))}
              cards={filtered.map((item) => ({
                id: item.src,
                title: item.alt,
                meta: item.kind === 'video' ? 'Video' : undefined,
                art: <Thumb item={item} sizes="17rem" />,
              }))}
            />
          )}
        </div>
      </div>

      {open !== null && <Lightbox items={filtered} index={open} onClose={close} onNav={nav} />}
    </section>
  )
}
