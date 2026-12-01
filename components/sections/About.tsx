import Image from 'next/image'
import { content } from '@/lib/content'

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as React.CSSProperties

/** Toạ độ ảnh nền (desktop) — dùng chung cho ảnh và vùng cắt chữ ivory để khớp tuyệt đối */
const BACK = { left: '16%', width: '22%', height: '34rem' }
const TITLE_POS = 'lg:absolute lg:top-14 lg:left-[16%]'
const titleCls = 'font-serif font-medium leading-[0.9] tracking-[-0.01em] text-[clamp(4rem,2.4rem+7vw,9.5rem)] whitespace-nowrap'

/**
 * Giới thiệu (REQUIREMENTS 15.4, cập nhật 01/12/2026): tiêu đề rất lớn "Về MIA" đè lên ảnh nền vòm đáy —
 * phần chữ nằm trên ảnh đổi sang ivory; ảnh học viên phía trước bo góc dưới phải; cột phải 2 đoạn văn.
 */
export default function About() {
  const a = content.about
  return (
    <section id="gioi-thieu" aria-labelledby="about-title" className="relative overflow-hidden bg-cream py-16 lg:py-28">
      <div className="container-mia">
        <div className="relative">
          <h2 id="about-title" className={`${titleCls} relative z-10 text-espresso ${TITLE_POS}`}>
            {a.heading}
          </h2>

          {/* Cụm ảnh */}
          <div className="relative mt-8 h-[26rem] sm:h-[34rem] lg:absolute lg:inset-x-0 lg:top-0 lg:mt-0 lg:h-[40rem]">
            {/* Ảnh nền — đáy bo tròn */}
            <div
              className="absolute top-0 right-[6%] h-[84%] w-[50%] overflow-hidden rounded-b-[999px] bg-beige lg:right-auto lg:left-(--l) lg:h-(--h) lg:w-(--w)"
              style={{ '--l': BACK.left, '--w': BACK.width, '--h': BACK.height } as React.CSSProperties}
            >
              <Image src={a.mainImage.src} alt={a.mainImage.alt} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover object-[50%_24%]" />
            </div>

            {/* Chữ ivory chỉ hiện trong vùng ảnh nền (desktop) — bản trang trí, ẩn với trình đọc màn hình */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
              style={{ clipPath: `inset(0 calc(100% - ${BACK.left} - ${BACK.width}) calc(100% - ${BACK.height}) ${BACK.left})` }}
            >
              <p className={`${titleCls} text-ivory ${TITLE_POS}`}>{a.heading}</p>
            </div>

            {/* Ảnh học viên — phía trước, bo góc dưới phải */}
            <div
              data-reveal="up"
              style={delay(200)}
              className="absolute bottom-0 left-0 z-30 h-[62%] w-[54%] overflow-hidden rounded-br-[5rem] border-[6px] border-cream bg-beige lg:top-[12rem] lg:bottom-auto lg:h-[28rem] lg:w-[26%] lg:rounded-br-[8rem]"
            >
              <Image src={a.sideImage.src} alt={a.sideImage.alt} fill sizes="(min-width: 1024px) 26vw, 54vw" className="object-cover object-[50%_40%]" />
            </div>
          </div>

          {/* Cột chữ */}
          <div className="relative mt-10 max-w-[34rem] lg:mt-0 lg:ml-[50%] lg:min-h-[40rem] lg:max-w-none lg:pt-[13.5rem] xl:ml-[52%]">
            <p data-reveal="up" className="font-serif text-[1.75rem] leading-tight text-espresso lg:text-[2rem]">
              {a.title}
            </p>
            {a.body.map((para, i) => (
              <p
                key={i}
                data-reveal="up"
                style={delay(80 + i * 80)}
                className={`${i === 0 ? 'mt-5' : 'mt-4'} max-w-[32rem] text-[0.9375rem] leading-[1.8] text-espresso/80 sm:text-base`}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
