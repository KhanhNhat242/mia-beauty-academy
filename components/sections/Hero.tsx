import Image from 'next/image'
import { content } from '@/lib/content'
import { btn } from '@/components/ui/styles'
import { ArrowRightIcon, CheckIcon, LashOrnament } from '@/components/ui/Icons'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

/** Con dấu tròn chữ chạy vòng — nhận diện "Since 2015" */
function Seal() {
  return (
    <div className="relative grid size-28 place-items-center rounded-full bg-ivory shadow-[0_18px_40px_-20px_rgb(62_48_39/0.45)] ring-1 ring-beige lg:size-32">
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 size-full p-1.5 text-brown" aria-hidden>
        <defs>
          <path id="seal-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text fontSize="9.6" letterSpacing="3.1" fill="currentColor" fontFamily="var(--font-be-vietnam)">
          <textPath href="#seal-circle">MIA BEAUTY & ACADEMY · SINCE 2015 ·</textPath>
        </text>
      </svg>
      <span className="font-serif text-[1.75rem] italic leading-none text-olive-deep lg:text-[2rem]">2015</span>
    </div>
  )
}

export default function Hero() {
  const h = content.hero
  return (
    <section id="trang-chu" aria-labelledby="hero-title" className="relative overflow-hidden bg-ivory">
      {/* Nền trang trí: mảng olive-mist + cream mềm, hoạ tiết hàng mi */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] rounded-bl-[12rem] bg-cream lg:block" aria-hidden />
      <div className="pointer-events-none absolute -top-40 -left-40 size-[28rem] rounded-full bg-olive-mist blur-3xl" aria-hidden />
      <LashOrnament className="deco-float pointer-events-none absolute bottom-[12%] left-[3%] hidden w-36 text-sand 2xl:block" />

      <div className="container-mia relative flex min-h-[calc(100svh-var(--header-h))] flex-col gap-8 py-8 sm:gap-10 sm:py-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-12">
        {/* Cột trái — nội dung */}
        <div className="shrink-0 lg:col-span-6 xl:pr-6">
          <p
            className="hero-in inline-flex items-center gap-2.5 rounded-full border border-sand bg-ivory/80 px-4 py-2 text-[0.8125rem] font-medium tracking-[0.06em] text-brown"
            style={d(0)}
          >
            <span className="size-1.5 rounded-full bg-olive-deep" aria-hidden />
            {h.badge}
          </p>

          <h1
            id="hero-title"
            className="hero-in mt-5 font-serif sm:mt-6 text-[clamp(2.75rem,min(1.55rem+4.6vw,9.4svh),5.75rem)] font-medium leading-[1.02] tracking-[-0.01em] text-espresso"
            style={d(120)}
          >
            {h.titleLead}{' '}
            <em className="whitespace-nowrap font-normal text-olive-deep italic">{h.titleAccent}</em>{' '}
            <span className="whitespace-nowrap">{h.titleTail}</span>
          </h1>

          <p
            className="hero-in mt-5 max-w-[34rem] text-[0.9375rem] sm:mt-6 sm:text-base leading-relaxed text-espresso/75 lg:mt-7 lg:text-[1.125rem]"
            style={d(240)}
          >
            {h.lead}
          </p>

          <div className="hero-in mt-7 flex flex-wrap gap-3 sm:mt-8 lg:mt-10" style={d(360)}>
            <a href="#dat-lich" className={`${btn.primary} ${btn.lg} group max-sm:flex-1 max-sm:px-4 max-sm:text-sm`}>
              Đặt lịch làm đẹp
              <ArrowRightIcon className="max-sm:hidden transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="#dao-tao" className={`${btn.outline} ${btn.lg} max-sm:flex-1 max-sm:px-4 max-sm:text-sm`}>
              Tìm hiểu khóa học
            </a>
          </div>

          <ul className="hero-in mt-8 flex flex-wrap gap-x-6 gap-y-3 max-sm:hidden lg:mt-10" style={d(480)}>
            {h.chips.map((c) => (
              <li key={c} className="flex items-center gap-2 text-sm text-espresso/80">
                <span className="grid size-5 place-items-center rounded-full bg-olive-mist text-olive-deep" aria-hidden>
                  <CheckIcon width={12} height={12} strokeWidth={2.4} />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Cột phải — ảnh xếp lớp bất đối xứng */}
        <div className="relative min-h-[17rem] flex-1 lg:col-span-6 lg:min-h-0 lg:flex-none">
          <div className="absolute inset-y-0 right-0 w-[80%] sm:w-[74%] lg:relative lg:inset-auto lg:ml-auto lg:h-[min(calc(100svh-var(--header-h)-6rem),50rem)] lg:min-h-[28rem] lg:w-[80%]">
            <div className="hero-img-in arch absolute inset-0 overflow-hidden bg-cream shadow-[0_40px_80px_-40px_rgb(62_48_39/0.55)]" style={d(150)}>
              <Image
                src={h.mainImage.src}
                alt={h.mainImage.alt}
                fill
                preload
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover object-[58%_38%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent" aria-hidden />
            </div>
            {/* viền vòm mảnh lệch nhẹ tạo chiều sâu */}
            <div className="arch pointer-events-none absolute inset-0 translate-x-2.5 -translate-y-2.5 border border-sand sm:translate-x-4 sm:-translate-y-4" aria-hidden />
          </div>

          <figure
            className="hero-img-in absolute bottom-0 left-0 w-[38%] max-w-[13rem] sm:max-w-[16rem] lg:w-[44%] lg:max-w-[17rem] overflow-hidden rounded-2xl border-[6px] border-ivory bg-ivory shadow-[0_30px_60px_-28px_rgb(62_48_39/0.6)] lg:bottom-[6%]"
            style={d(500)}
          >
            <div className="relative aspect-[3/4]">
              <Image src={h.sideImage.src} alt={h.sideImage.alt} fill sizes="(min-width: 1024px) 17rem, 44vw" className="object-cover object-[50%_35%]" />
            </div>
            <figcaption className="px-2 py-2 text-center font-serif text-[0.9375rem] sm:px-3 sm:py-2.5 sm:text-[1.0625rem] italic text-brown">{h.sideCaption}</figcaption>
          </figure>

          <div className="hero-in absolute top-[4%] left-[6%] hidden sm:block" style={d(700)}>
            <Seal />
          </div>
        </div>
      </div>

      {/* Gợi ý cuộn */}
      <div className="container-mia pointer-events-none absolute inset-x-0 bottom-6 hidden lg:block [@media(max-height:780px)]:hidden">
        <a
          href="#gioi-thieu"
          className="pointer-events-auto inline-flex items-center gap-3 text-[0.6875rem] uppercase tracking-[0.3em] text-espresso/60 transition-colors hover:text-espresso"
        >
          <span className="relative h-9 w-5 rounded-full border border-espresso/30" aria-hidden>
            <span className="scroll-dot absolute top-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-olive-deep" />
          </span>
          {h.scrollHint}
        </a>
      </div>
    </section>
  )
}
