'use client'

import { useEffect, useState } from 'react'
import { Checkbox, Form } from 'antd'
import type { Rule } from 'antd/es/form'
import { PREFILL_EVENT, type PrefillDetail, type PrefillTarget } from '@/lib/prefill'
import { messages, NAME_MAX, NAME_MIN, normalizePhone, PHONE_REGEX } from '@/lib/validation'
import { CheckIcon } from '@/components/ui/Icons'
import { btn } from '@/components/ui/styles'

/** Rule antd khớp 100% với validate phía server (lib/validation.ts) */
export const rules = {
  name: [
    { required: true, whitespace: true, message: messages.nameRequired },
    { min: NAME_MIN, max: NAME_MAX, message: messages.nameLength },
  ] as Rule[],
  phone: [
    { required: true, whitespace: true, message: messages.phoneRequired },
    {
      validator: (_: unknown, v?: string) =>
        !v || PHONE_REGEX.test(normalizePhone(v)) ? Promise.resolve() : Promise.reject(new Error(messages.phoneInvalid)),
    },
  ] as Rule[],
}

/** Lắng nghe nút "Đặt dịch vụ này"/"Đăng ký khóa học" để điền sẵn + làm nổi field. */
export function usePrefill(target: PrefillTarget, apply: (value: string) => void) {
  const [flash, setFlash] = useState(false)
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const { target: t, value } = (e as CustomEvent<PrefillDetail>).detail
      if (t !== target) return
      apply(value)
      setFlash(true)
      window.setTimeout(() => setFlash(false), 1600)
    }
    window.addEventListener(PREFILL_EVENT, onPrefill)
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill)
  }, [target, apply])
  return flash
}

export function SuccessPanel({ message, onReset }: { message: string; onReset: () => void }) {
  return (
    <div role="status" aria-live="polite" className="fade-in flex min-h-[24rem] flex-col items-center justify-center text-center">
      <span className="grid size-16 place-items-center rounded-full bg-olive-deep text-white">
        <CheckIcon width={28} height={28} strokeWidth={2} />
      </span>
      <p className="mt-6 font-serif text-[1.75rem] leading-tight text-espresso">Gửi thành công!</p>
      <p className="mt-3 max-w-[26rem] text-[0.9375rem] leading-relaxed text-espresso/75">{message}</p>
      <button type="button" onClick={onReset} className={`${btn.outline} ${btn.md} mt-8`}>
        Gửi yêu cầu khác
      </button>
    </div>
  )
}

/**
 * Ô xác nhận đồng ý cung cấp thông tin (bắt buộc) — khớp `consent` trong lib/validation.ts.
 * `purpose`: phần mục đích liên hệ, vd. "liên hệ xác nhận lịch".
 */
export function ConsentField({ purpose }: { purpose: string }) {
  return (
    <Form.Item
      name="consent"
      valuePropName="checked"
      rules={[{ validator: (_, v?: boolean) => (v ? Promise.resolve() : Promise.reject(new Error(messages.consentRequired))) }]}
      className="mb-6"
    >
      {/* Ô tick cao 24px (controlHeight 48 / 2) = đúng 1 dòng chữ (leading-6) → bám đầu dòng, thẳng hàng cả khi xuống dòng trên mobile */}
      <Checkbox className="items-start! text-[0.9375rem] leading-6 text-espresso/85 [&_.ant-checkbox]:self-start!">
        Tôi đồng ý để MIA {purpose}; thông tin được bảo mật.
      </Checkbox>
    </Form.Item>
  )
}
