import type { CSSProperties, ComponentType, SVGProps } from 'react'
import { LashIcon, SeedlingIcon, TargetIcon } from '@/components/ui/Icons'
import './JourneyPath.css'

/**
 * Lộ trình học dạng infographic đường cong (REQUIREMENTS 13 — Đào tạo, theo ảnh mẫu người dùng gửi).
 * Desktop (≥ 640px): 3 cột; vòng tròn xếp thấp – cao – thấp trên một "đường ray" SVG nét chấm, chữ đặt sát vòng tròn
 * (chặng cao: chữ phía trên, chặng thấp: chữ phía dưới). Mobile: xếp dọc, đường nối dọc.
 * Hover/tap một chặng → thanh tiến trình olive-deep chạy tới chặng đó (thuần CSS bằng :has, không cần client JS).
 *
 * Toạ độ trong viewBox 600 × 160: tâm vòng tròn (100,118) · (300,42) · (500,118), bán kính 38
 * = 38% bề rộng mỗi cột. STOPS = % độ dài đường tại từng tâm (tính sẵn từ PATH, đổi PATH thì phải tính lại).
 */
const PATH = 'M0 150C40 150 60 118 100 118C180 118 220 42 300 42C390 42 410 118 500 118C545 118 565 70 595 30'
const STOPS = [15.7, 47.81, 80.04]
const ICONS: ComponentType<SVGProps<SVGSVGElement>>[] = [SeedlingIcon, LashIcon, TargetIcon]

type Step = { title: string; text: string }

export default function JourneyPath({ steps, label }: { steps: readonly Step[]; label: string }) {
  const vars = Object.fromEntries(STOPS.map((s, i) => [`--p${i + 1}`, s])) as CSSProperties

  return (
    <div data-reveal="up" className="journey" style={vars}>
      <svg className="journey__track" viewBox="0 0 600 160" aria-hidden>
        <path d={PATH} pathLength={100} className="journey__dots" />
        <path d={PATH} pathLength={100} className="journey__fill" />
        <circle cx="595" cy="30" r="4" className="journey__end" />
      </svg>

      <ol className="journey__steps" aria-label={label}>
        {steps.map((s, i) => {
          const Icon = ICONS[i % ICONS.length]
          return (
            <li key={s.title} className="journey__step" data-high={i % 2 === 1 || undefined} style={{ '--k': i + 1 } as CSSProperties}>
              <span className="journey__node" aria-hidden>
                <svg viewBox="0 0 100 100" className="journey__ring">
                  <circle cx="50" cy="50" r="46" className="journey__ring-bg" />
                  <circle cx="50" cy="50" r="46" pathLength={100} className="journey__ring-fill" />
                </svg>
                <span className="journey__icon">
                  <Icon width="100%" height="100%" strokeWidth={1.4} />
                </span>
              </span>
              <div className="journey__text">
                <p className="text-[0.8125rem] font-semibold tabular-nums text-olive-deep">Chặng 0{i + 1}</p>
                <span className="journey__bar" aria-hidden />
                <p className="mt-2 font-serif text-[1.25rem] leading-tight text-espresso lg:text-[1.375rem]">{s.title}</p>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-espresso/75 sm:text-sm">{s.text}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
