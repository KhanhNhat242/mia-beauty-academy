type Props = {
  /** Tên section — hiển thị cạnh số thứ tự, chữ thường */
  eyebrow: string
  title: string
  lead?: string
  /** Số thứ tự section kiểu Swiss Modernism (REQUIREMENTS 9.5), VD "02" */
  index?: string
  /** stack: dọc trong cột hẹp · split: tiêu đề trái, đoạn dẫn phải (section rộng) */
  layout?: 'stack' | 'split'
  /** Căn lề: mặc định trái; center: giữa mọi cỡ màn hình (VD thư viện); center-lg: chỉ căn giữa từ desktop (VD đào tạo) */
  align?: 'left' | 'center' | 'center-lg'
  id?: string
  className?: string
}

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as React.CSSProperties

/**
 * Tiêu đề section kiểu Swiss (REQUIREMENTS 9.4): kẻ sand 1px → số + tên section →
 * tiêu đề serif → thanh sand 64px (15.1) → đoạn dẫn ≤ 640px. Mặc định căn trái.
 */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  index,
  layout = 'stack',
  align = 'left',
  id,
  className = '',
}: Props) {
  const center = align !== 'left'
  const split = layout === 'split' && !center
  const c =
    align === 'center'
      ? { text: 'text-center', justify: 'justify-center', mx: 'mx-auto' }
      : align === 'center-lg'
        ? { text: 'lg:text-center', justify: 'lg:justify-center', mx: 'lg:mx-auto' }
        : { text: '', justify: '', mx: '' }
  return (
    <div className={`border-t border-sand pt-5 lg:pt-6 ${split ? 'grid gap-x-12 lg:grid-cols-12' : ''} ${c.text} ${className}`}>
      <p data-reveal="up" className={`flex items-baseline gap-4 text-[0.8125rem] text-brown lg:col-span-12 ${c.justify}`}>
        {index && <span className="font-semibold tabular-nums text-espresso">{index}</span>}
        <span className="font-medium">{eyebrow}</span>
      </p>

      <div className={split ? 'lg:col-span-7' : ''}>
        <h2
          id={id}
          data-reveal="up"
          style={delay(80)}
          className={`mt-6 max-w-[40rem] font-serif text-[clamp(2.125rem,1.55rem+2.2vw,3.5rem)] font-medium leading-[1.08] text-espresso lg:mt-8 ${c.mx}`}
        >
          {title}
        </h2>
        <span
          data-reveal="grow-x"
          style={delay(200)}
          className={`mt-5 block h-0.5 w-16 bg-sand ${c.mx}`}
          aria-hidden
        />
      </div>

      {lead && (
        <p
          data-reveal="up"
          style={delay(160)}
          className={`mt-5 max-w-[36rem] ${c.mx} text-[0.9375rem] leading-relaxed text-espresso/75 sm:text-base lg:text-[1.0625rem] ${
            split ? 'lg:col-span-5 lg:mt-0 lg:self-end lg:pb-7' : ''
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  )
}
