import Image from 'next/image'
import { content } from '@/lib/content'
import SectionHeading from '@/components/ui/SectionHeading'
import { gridGap } from '@/components/ui/styles'
import { ArrowRightIcon } from '@/components/ui/Icons'

export default function About() {
  const a = content.about
  return (
    <section id="gioi-thieu" aria-labelledby="about-title" className="relative bg-cream py-16 lg:py-28">
      <div className={`container-mia grid items-center lg:grid-cols-12 ${gridGap} lg:gap-x-16 xl:gap-x-24`}>
        {/* Ảnh */}
        <div className="relative order-2 mx-auto w-full max-w-[34rem] pb-10 lg:order-1 lg:col-span-6 lg:max-w-none lg:pb-14" data-reveal="left">
          <div className="relative ml-[8%] aspect-[4/5] overflow-hidden rounded-[999px_999px_1.25rem_1.25rem] bg-beige">
            <Image src={a.mainImage.src} alt={a.mainImage.alt} fill sizes="(min-width: 1024px) 42vw, 90vw" className="reveal-zoom object-cover object-[50%_20%]" />
          </div>
          <div
            className="absolute bottom-0 left-0 w-[42%] overflow-hidden rounded-2xl border-[6px] border-cream shadow-[0_30px_60px_-30px_rgb(62_48_39/0.55)]"
            data-reveal="up"
            style={{ '--reveal-delay': '250ms' } as React.CSSProperties}
          >
            <div className="relative aspect-[3/4]">
              <Image src={a.sideImage.src} alt={a.sideImage.alt} fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
            </div>
          </div>
          <span className="absolute top-[12%] right-0 hidden h-[56%] w-px bg-sand sm:block" aria-hidden />
        </div>

        {/* Nội dung */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <SectionHeading eyebrow={a.eyebrow} title={a.title} align="left" id="about-title" />
          <p data-reveal="up" className="mt-8 max-w-[40rem] text-[0.9375rem] leading-[1.85] text-espresso/80 sm:text-base lg:mt-12 lg:text-[1.0625rem]">
            {a.body}
          </p>

          <dl className={`mt-8 grid sm:grid-cols-2 ${gridGap} lg:mt-10`}>
            {a.highlights.map((it, i) => (
              <div
                key={it.title}
                data-reveal="up"
                style={{ '--reveal-delay': `${120 + i * 120}ms` } as React.CSSProperties}
                className="rounded-2xl border border-beige bg-ivory p-5 lg:p-6"
              >
                <dt className="font-serif text-[1.625rem] leading-tight text-olive-deep">{it.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-espresso/75">{it.text}</dd>
              </div>
            ))}
          </dl>

          <a
            href="#dich-vu"
            data-reveal="up"
            className="group mt-8 inline-flex items-center gap-2 border-b border-brown/40 pb-1 text-[0.9375rem] font-medium text-brown transition-colors hover:border-brown hover:text-espresso lg:mt-10"
          >
            Khám phá dịch vụ
            <ArrowRightIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
