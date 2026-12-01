import Image from 'next/image'
import { content } from '@/lib/content'
import SectionHeading from '@/components/ui/SectionHeading'
import PrefillButton from '@/components/ui/PrefillButton'
import { btn, gridGap } from '@/components/ui/styles'
import { ArrowRightIcon, LashOrnament, SparkleIcon } from '@/components/ui/Icons'

export default function Academy() {
  const a = content.academy
  return (
    <section id="dao-tao" aria-labelledby="academy-title" className="relative overflow-hidden bg-olive-mist py-[4.5rem] lg:py-30">
      <LashOrnament className="deco-float pointer-events-none absolute top-16 right-[4%] hidden w-40 text-olive-soft lg:block" />

      <div className={`container-mia relative grid lg:grid-cols-12 ${gridGap} lg:gap-x-16 xl:gap-x-20`}>
        <div className="lg:col-span-7">
          <SectionHeading eyebrow={a.eyebrow} title={a.title} lead={a.lead} align="left" id="academy-title" />

          <ol className="mt-8 grid gap-4 sm:gap-5 lg:mt-12">
            {a.courses.map((c, i) => (
              <li
                key={c.no}
                data-reveal="up"
                style={{ '--reveal-delay': `${i * 110}ms` } as React.CSSProperties}
                className="group grid gap-4 rounded-2xl border border-ivory bg-ivory/75 p-6 transition-[background-color,box-shadow] duration-500 hover:bg-ivory hover:shadow-[0_24px_50px_-34px_rgb(62_48_39/0.5)] sm:grid-cols-[auto_1fr] sm:gap-6 lg:p-7"
              >
                <span className="font-serif text-[2.5rem] leading-none text-olive italic lg:text-[3rem]" aria-hidden>
                  {c.no}
                </span>
                <div>
                  <h3 className="font-serif text-[1.5rem] leading-tight text-espresso lg:text-[1.75rem]">{c.title}</h3>
                  <p className="mt-2 max-w-[38rem] text-[0.9375rem] leading-relaxed text-espresso/75">{c.text}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-brown">
                      <span className="size-1.5 rounded-full bg-taupe" aria-hidden />
                      {a.priceLabel}
                    </span>
                    <PrefillButton
                      target="enroll"
                      value={c.prefill}
                      className="group/l inline-flex items-center gap-1.5 text-[0.875rem] font-medium whitespace-nowrap text-olive-deep transition-colors hover:text-olive-ink"
                    >
                      Đăng ký khóa này
                      <ArrowRightIcon width={16} height={16} className="transition-transform group-hover/l:translate-x-0.5" />
                    </PrefillButton>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div data-reveal="up" className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center lg:mt-10">
            <PrefillButton target="enroll" value="Cần tư vấn lộ trình" className={`${btn.primary} ${btn.lg}`}>
              {a.cta}
            </PrefillButton>
            <p className="max-w-[24rem] text-sm leading-relaxed text-espresso/70">{a.note}</p>
          </div>
        </div>

        {/* Ảnh lớp học — sticky trên desktop */}
        <div className="mt-6 lg:col-span-5 lg:mt-0">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <figure data-reveal="right" className="relative mx-auto max-w-[30rem] lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[999px_999px_1.25rem_1.25rem] bg-olive-soft shadow-[0_40px_80px_-44px_rgb(62_48_39/0.6)] lg:aspect-[3/4]">
                <Image src={a.image.src} alt={a.image.alt} fill sizes="(min-width: 1024px) 38vw, 90vw" className="reveal-zoom object-cover object-[60%_30%]" />
              </div>
              <figcaption className="absolute -bottom-5 left-1/2 flex w-max max-w-[92%] -translate-x-1/2 items-center gap-2 rounded-full bg-espresso px-5 py-3 text-[0.8125rem] font-medium text-ivory shadow-lg">
                <SparkleIcon width={16} height={16} className="text-olive-soft" />
                {a.imageBadge}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
