import type { CSSProperties } from 'react'

type Props = {
  text: string
  /** Độ đậm tối thiểu / tối đa — trong khoảng trục wght của font (Cormorant Garamond: 300–700) */
  minWeight?: number
  maxWeight?: number
  /** Thời gian 1 nhịp "thở" (giây) */
  animationDuration?: number
  /** Độ lệch pha giữa 2 chữ cái liền nhau (giây) */
  delayMultiplier?: number
  /** Dịch pha để nhiều dòng nối thành 1 làn sóng liên tục */
  indexOffset?: number
  /** Tổng số chữ cái của cả làn sóng (mặc định = text.length) */
  total?: number
  className?: string
}

/**
 * AnimatedText — chuyển từ mẫu shadcn "animated-text": từng chữ cái "thở" bằng trục wght của variable font.
 * Không cần hook (độ trễ tính khi render) → dùng được trong Server Component.
 * Keyframes `breath` nằm trong globals.css; tắt khi prefers-reduced-motion.
 * Các chữ cái aria-hidden — phần tử cha phải tự cung cấp chữ đọc được (VD sr-only).
 */
export function AnimatedText({
  text,
  minWeight = 400,
  maxWeight = 700,
  animationDuration = 1.5,
  delayMultiplier = 0.25,
  indexOffset = 0,
  total,
  className = '',
}: Props) {
  const count = total ?? text.length
  return (
    <span
      aria-hidden
      className={`animated-text ${className}`}
      style={{ '--breath-min': minWeight, '--breath-max': maxWeight } as CSSProperties}
    >
      {text.split('').map((char, i) => (
        <span
          key={i}
          className="animated-text__char"
          style={{
            animationDuration: `${animationDuration}s`,
            animationDelay: `${((i + indexOffset - count / 2) * delayMultiplier).toFixed(2)}s`,
          }}
        >
          {char}
        </span>
      ))}
    </span>
  )
}
