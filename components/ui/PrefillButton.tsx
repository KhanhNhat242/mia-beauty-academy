'use client'

import type { ReactNode } from 'react'
import { requestPrefill, sectionIdOf, type PrefillTarget } from '@/lib/prefill'

type Props = { target: PrefillTarget; value: string; className?: string; children: ReactNode }

/** Link tới form + điền sẵn lựa chọn. Không có JS vẫn hoạt động như anchor thường. */
export default function PrefillButton({ target, value, className, children }: Props) {
  return (
    <a
      href={`#${sectionIdOf[target]}`}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        requestPrefill(target, value)
      }}
    >
      {children}
    </a>
  )
}
