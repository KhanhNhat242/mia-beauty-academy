type Props = {
  eyebrow: string
  title: string
  lead?: string
  align?: 'center' | 'left'
  id?: string
  className?: string
}

/** Tiêu đề section: eyebrow + tiêu đề serif + thanh sand 64px + đoạn dẫn ≤ 640px */
export default function SectionHeading({ eyebrow, title, lead, align = 'center', id, className = '' }: Props) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-[40rem] ${className}`}>
      <p
        data-reveal="up"
        className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-olive-deep ${center ? 'justify-center' : ''}`}
      >
        <span className="h-px w-6 bg-olive" aria-hidden />
        {eyebrow}
        {center && <span className="h-px w-6 bg-olive" aria-hidden />}
      </p>
      <h2
        id={id}
        data-reveal="up"
        style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
        className="mt-4 font-serif text-[clamp(2.125rem,1.55rem+2.2vw,3.5rem)] font-medium leading-[1.08] text-espresso"
      >
        {title}
      </h2>
      <span
        data-reveal={center ? 'grow-c' : 'grow-x'}
        style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
        className={`mt-5 block h-0.5 w-16 rounded-full bg-sand ${center ? 'mx-auto' : ''}`}
        aria-hidden
      />
      {lead && (
        <p
          data-reveal="up"
          style={{ '--reveal-delay': '160ms' } as React.CSSProperties}
          className={`mt-5 text-[0.9375rem] leading-relaxed text-espresso/75 sm:text-base lg:text-[1.0625rem] ${center ? 'mx-auto max-w-[36rem]' : 'max-w-[36rem]'}`}
        >
          {lead}
        </p>
      )}
    </div>
  )
}
