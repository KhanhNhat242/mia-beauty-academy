'use server'

import { todayInVietnam, validateBooking, validateEnroll, type FieldErrors } from '@/lib/validation'

export type FormResult = { ok: true } | { ok: false; errors: FieldErrors }

/**
 * Bản demo: validate phía server rồi trả kết quả, KHÔNG lưu trữ.
 * TODO(integration): gửi dữ liệu về kênh khách chọn (Email / Google Sheet / Zalo OA) — chờ Q6.
 * Form công khai (không đăng nhập) nên không cần kiểm tra quyền; chỉ nhận đúng các trường đã khai báo.
 */
export async function submitBooking(input: Record<string, unknown>): Promise<FormResult> {
  const { ok, errors } = validateBooking(input ?? {}, todayInVietnam(new Date()))
  if (!ok) return { ok: false, errors }
  return { ok: true }
}

export async function submitEnroll(input: Record<string, unknown>): Promise<FormResult> {
  const { ok, errors } = validateEnroll(input ?? {})
  if (!ok) return { ok: false, errors }
  return { ok: true }
}
