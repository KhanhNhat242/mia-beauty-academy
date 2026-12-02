import Image from 'next/image'
import { content } from '@/lib/content'
import { btn } from '@/components/ui/styles'
import FloatingProduct from '@/components/ui/FloatingProduct'
import ShinyText from '@/components/ui/ShinyText'
import { AnimatedText } from '@/components/ui/AnimatedText'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

/**
 * Hero — chia đôi full-bleed, kéo lên nằm dưới header trong suốt (-mt header-h) (REQUIREMENTS 15.4, cập nhật 01/12/2026):
 * trái nền olive-soft + chữ espresso (7.89:1), tên thương hiệu cỡ lớn ở đáy, 2 CTA (9.6);
 * phải ảnh lớp học phủ kín; ảnh sản phẩm giữa chiều dọc, tâm trên đường ranh, bồng bềnh + trôi theo chuột.
 * Desktop cao bằng màn hình nhưng tối đa 60rem (960px) — màn hình lớn/cao không kéo Hero dài thêm.
 * Phần chừa cho ảnh sản phẩm (≈ 20% chiều cao) cũng giới hạn theo: min(20svh, 12rem) = 20% × 60rem.
 */
export default function Hero() {
  const h = content.hero
  return (
    <section
      id="trang-chu"
      aria-labelledby="hero-title"
      className="relative -mt-(--header-h) overflow-hidden bg-olive-soft lg:grid lg:min-h-[min(100svh,60rem)] lg:grid-cols-2"
    >
      {/* Nửa trái — nội dung */}
      <div className="flex flex-col justify-between gap-12 px-5 pt-[calc(var(--header-h)+2.5rem)] pb-12 sm:px-8 sm:pt-[calc(var(--header-h)+3.5rem)] sm:pb-14 lg:pt-[calc(var(--header-h)+3rem)] lg:pb-12 lg:pr-14 lg:pl-8 xl:pt-[calc(var(--header-h)+3.5rem)] xl:pb-14 xl:pl-[max(3rem,calc((100vw-90rem)/2+3rem))]">
        <div>
          {/* Tên thương hiệu cỡ lớn: cỡ chữ theo bề rộng cột trừ phần ảnh sản phẩm lấn sang (≈ min(20svh,12rem)) → "& Academy" không bị che */}
          {/* 2 dòng "MIA Beauty" / "& Academy" cùng cỡ; chia 5.0 (thay 4.7) để chừa chỗ khi chữ "thở" lên wght 700 vẫn không tràn */}
          <h1
            id="hero-title"
            className="hero-in font-serif text-[min(calc((100vw-2.5rem)/5),8.5rem)] leading-[0.92] tracking-[-0.01em] text-espresso sm:text-[min(calc((100vw-4rem)/5),8.5rem)] lg:text-[min(calc((50vw-4rem-min(20svh,12rem))/5),9.5rem)] xl:text-[min(calc((50vw-max(3rem,calc((100vw-90rem)/2+3rem))-2rem-min(20svh,12rem))/5),9.5rem)]"
            style={d(150)}
          >
            <span className="sr-only">MIA Beauty &amp; Academy</span>
            {/* Hiệu ứng "thở" độ đậm từng chữ cái — 2 dòng nối thành 1 làn sóng (19 ký tự) */}
            {(
              [
                ['MIA Beauty', 0],
                ['& Academy', 10],
              ] as const
            ).map(([line, offset]) => (
              <AnimatedText
                key={line}
                text={line}
                indexOffset={offset}
                total={19}
                minWeight={400}
                maxWeight={700}
                animationDuration={1.5}
                delayMultiplier={0.12}
                className="block whitespace-nowrap"
              />
            ))}
          </h1>

                  <div className="hero-in max-w-[25rem] lg:max-w-[min(25rem,calc(50vw-min(20svh,12rem)-4rem))]" style={d(0)}>
          <p className="mt-4 text-sm leading-relaxed sm:text-[0.9375rem]">
            {/* Dải sáng brown lướt qua chữ espresso (7.89:1); đỉnh dải ≈ 3.6:1 chỉ trên vùng hẹp đang lướt; không glow */}
            <ShinyText color="var(--color-espresso)" shineColor="var(--color-brown)" speed={3} delay={1.2} angle={120} shineWidth={40} softness={0.8}>
              {h.lead}
            </ShinyText>
          </p>
        </div>

          {/* 2 CTA cho 2 nhóm khách (REQUIREMENTS 9.6) */}
          <div className="hero-in mt-8 flex flex-wrap gap-3 lg:mt-10 lg:max-w-[calc(50vw-min(20svh,12rem)-4rem)]" style={d(300)}>
            <a href="#dat-lich" className={`${btn.primary} ${btn.lg} max-sm:flex-1 max-sm:px-4 max-sm:text-sm`}>
              Đặt lịch làm đẹp
            </a>
            <a href="#tuyen-hoc-vien" className={`${btn.outline} ${btn.lg} max-sm:flex-1 max-sm:px-4 max-sm:text-sm`}>
              Đăng ký học
            </a>
          </div>
        </div>
      </div>

      {/* Nửa phải — ảnh lớp học phủ kín */}
      <div className="relative h-[24rem] sm:h-[32rem] lg:h-auto">
        <div className="hero-img-in absolute inset-0 overflow-hidden bg-beige" style={d(100)}>
          <Image
            src={h.mainImage.src}
            alt={h.mainImage.alt}
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[64%_50%]"
          />
        </div>

        {/* Ảnh sản phẩm — desktop: giữa chiều dọc, tâm trên đường ranh; bồng bềnh + trôi nhẹ theo chuột */}
        <div
          className="hero-in absolute bottom-4 left-[6%] z-10 h-[82%] sm:left-[10%] lg:top-1/2 lg:bottom-auto lg:left-0 lg:h-[72%] lg:-translate-x-1/2 lg:-translate-y-1/2"
          style={d(450)}
        >
          <FloatingProduct
            src={h.productImage.src}
            alt={h.productImage.alt}
            w={h.productImage.w}
            h={h.productImage.h}
            sizes="(min-width: 1024px) 18vw, 40vw"
          />
        </div>
      </div>
    </section>
  )
}
