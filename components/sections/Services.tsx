import Image from 'next/image'
import { content } from '@/lib/content'
import { site } from '@/lib/site-config'
import SectionHeading from '@/components/ui/SectionHeading'
import PrefillButton from '@/components/ui/PrefillButton'
import { btn, gridGap } from '@/components/ui/styles'
import { ArrowRightIcon, InfoIcon } from '@/components/ui/Icons'

type Item = (typeof content.services.items)[number]

function CardAction({ item }: { item: Item }) {
  const cls = `${btn.outline} ${btn.md} group/btn`
  const inner = (
    <>
      {item.cta}
      <ArrowRightIcon width={16} height={16} className="transition-transform group-hover/btn:translate-x-0.5" />
    </>
  )
  if (item.target === 'zalo') {
    return (
      <a href={site.zaloHref} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    )
  }
  return (
    <PrefillButton target={item.target as 'booking' | 'enroll'} value={item.prefill} className={cls}>
      {inner}
    </PrefillButton>
  )
}

function ServiceCard({ item, index, wide }: { item: Item; index: number; wide: '' | 'md' | 'lg' }) {
  const row = wide === 'md' ? 'md:flex-row' : wide === 'lg' ? 'lg:flex-row' : ''
  const media =
    wide === 'md'
      ? 'aspect-[4/3] md:aspect-auto md:w-[46%] md:shrink-0'
      : wide === 'lg'
        ? 'aspect-[4/3] lg:aspect-auto lg:w-[46%] lg:shrink-0'
        : 'aspect-[4/3]'
  return (
    <article
      data-reveal="up"
      style={{ '--reveal-delay': `${(index % 3) * 110}ms` } as React.CSSProperties}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-beige bg-ivory transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgb(62_48_39/0.45)] ${row}`}
    >
      <div className={`relative overflow-hidden bg-cream ${media}`}>
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes={wide ? '(min-width: 1024px) 22vw, (min-width: 768px) 44vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw'}
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-ivory/90 px-3 py-1 font-serif text-sm italic text-brown backdrop-blur">
          0{index + 1}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <ul className="flex flex-wrap gap-1.5" aria-label="Phân loại">
          {item.tags.map((t) => (
            <li key={t} className="rounded-full bg-olive-mist px-2.5 py-1 text-[0.6875rem] font-medium tracking-wide text-olive-deep">
              {t}
            </li>
          ))}
        </ul>
        <h3 className="mt-4 font-serif text-[1.625rem] leading-tight text-espresso lg:text-[1.75rem]">{item.title}</h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso/75">{item.text}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-brown">
            <span className="size-1.5 rounded-full bg-taupe" aria-hidden />
            {item.priceLabel}
          </span>
          <CardAction item={item} />
        </div>
      </div>
    </article>
  )
}

export default function Services() {
  const s = content.services
  return (
    <section id="dich-vu" aria-labelledby="services-title" className="bg-ivory py-[4.5rem] lg:py-30">
      <div className="container-mia">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} lead={s.lead} id="services-title" />

        {/* Bento: 3 thẻ hàng trên, 2 thẻ ngang hàng dưới */}
        <div className={`mt-8 grid md:grid-cols-2 lg:mt-14 lg:grid-cols-6 ${gridGap}`}>
          {s.items.map((item, i) => {
            const bottomRow = i >= 3
            return (
              <div
                key={item.id}
                className={`${bottomRow ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === 4 ? 'md:col-span-2 lg:col-span-3' : ''}`}
              >
                <ServiceCard item={item} index={i} wide={i === 4 ? 'md' : i === 3 ? 'lg' : ''} />
              </div>
            )
          })}
        </div>

        {/* Hộp lưu ý giá bắt buộc (REQUIREMENTS 7.2) */}
        <aside
          data-reveal="up"
          className="mt-8 flex flex-col gap-3 rounded-2xl border border-dashed border-sand bg-cream px-6 py-5 sm:flex-row sm:items-start sm:gap-4 lg:mt-10 lg:px-8"
          aria-label={s.noteTitle}
        >
          <InfoIcon className="mt-0.5 shrink-0 text-brown" />
          <p className="text-sm leading-relaxed text-espresso/80 lg:text-[0.9375rem]">
            <strong className="font-semibold text-espresso">{s.noteTitle}: </strong>
            {s.note}
          </p>
        </aside>
      </div>
    </section>
  )
}
