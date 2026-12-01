/** Nút "Đặt dịch vụ này" / "Đăng ký khóa học" điền sẵn lựa chọn vào form bên dưới. */
export type PrefillTarget = 'booking' | 'enroll'

export const PREFILL_EVENT = 'mia:prefill'

export type PrefillDetail = { target: PrefillTarget; value: string }

export const sectionIdOf: Record<PrefillTarget, string> = {
  booking: 'dat-lich',
  enroll: 'tuyen-hoc-vien',
}

export function requestPrefill(target: PrefillTarget, value: string) {
  window.dispatchEvent(new CustomEvent<PrefillDetail>(PREFILL_EVENT, { detail: { target, value } }))
  document.getElementById(sectionIdOf[target])?.scrollIntoView({ block: 'start' }) // mượt theo CSS scroll-behavior, tắt khi reduced-motion
}
