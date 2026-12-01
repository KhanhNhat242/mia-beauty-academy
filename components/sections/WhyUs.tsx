import Image from 'next/image'
import { content } from '@/lib/content'
import SectionHeading from '@/components/ui/SectionHeading'
import { gridGap } from '@/components/ui/styles'

export default function WhyUs() {
  const w = content.why
  return (
    <section id="vi-sao" aria-labelledby="why-title" className="bg-ivory py-16 lg:py-26">
      <div className={`container-mia grid items-center lg:grid-cols-12 ${gridGap} lg:gap-x-16 xl:gap-x-20`}>
        <figure data-reveal="left" className="relative isolate order-2 mx-auto w-full max-w-[30rem] lg:order-1 lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream">
            <Image src={w.image.src} alt={w.image.alt} fill sizes="(min-width: 1024px) 38vw, 90vw" className="reveal-zoom object-cover object-[50%_35%]" />
          </div>
          <div className="pointer-events-none absolute -right-3 -bottom-3 -z-10 size-full rounded-2xl border border-sand sm:-right-5 sm:-bottom-5" aria-hidden />
          <figcaption className="absolute top-5 left-5 rounded-full bg-ivory/90 px-4 py-2 font-serif text-[1.0625rem] italic text-brown backdrop-blur">
            Since 2015
          </figcaption>
        </figure>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <SectionHeading eyebrow={w.eyebrow} title={w.title} align="left" id="why-title" />
          <ol className="mt-8 grid gap-3 sm:gap-4 lg:mt-12">
            {w.items.map((it, i) => (
              <li
                key={it.no}
                data-reveal="up"
                style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
                className="group grid grid-cols-[3.25rem_1fr] items-start gap-4 rounded-2xl border border-beige bg-ivory p-5 transition-[background-color,border-color] duration-500 hover:border-sand hover:bg-cream sm:grid-cols-[4rem_1fr] sm:items-center sm:p-6"
              >
                <span
                  className="grid size-12 place-items-center rounded-full bg-olive-mist font-serif text-xl text-olive-deep transition-colors duration-500 group-hover:bg-olive-deep group-hover:text-ivory sm:size-14 sm:text-[1.375rem]"
                  aria-hidden
                >
                  {it.no}
                </span>
                <div className="sm:grid sm:grid-cols-[minmax(0,15rem)_1fr] sm:items-center sm:gap-6">
                  <h3 className="font-serif text-[1.375rem] leading-tight text-espresso lg:text-[1.5rem]">{it.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-espresso/75 sm:mt-0">{it.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
