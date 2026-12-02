/**
 * Quy tắc validate dùng chung cho client (antd Form) và server (Server Action).
 * REQUIREMENTS mục 13.2.
 */
import {
  bookingServices,
  courseOptions,
  languageOptions,
  levelOptions,
  timeSlots,
} from './site-config'

export const PHONE_REGEX = /^(0|\+84)(3|5|7|8|9)\d{8}$/
export const NAME_MIN = 2
export const NAME_MAX = 60
export const NOTE_MAX = 500
export const STUDY_TIME_MAX = 120

export const normalizePhone = (v: string) => v.replace(/[\s.-]/g, '')

export const messages = {
  nameRequired: 'Vui lòng nhập họ và tên',
  nameLength: `Họ và tên cần từ ${NAME_MIN} đến ${NAME_MAX} ký tự`,
  phoneRequired: 'Vui lòng nhập số điện thoại / Zalo',
  phoneInvalid: 'Số điện thoại chưa đúng định dạng (VD: 0362 625 106)',
  serviceRequired: 'Vui lòng chọn dịch vụ',
  dateRequired: 'Vui lòng chọn ngày mong muốn',
  datePast: 'Vui lòng chọn ngày từ hôm nay trở đi',
  slotRequired: 'Vui lòng chọn khung giờ',
  courseRequired: 'Vui lòng chọn khóa học',
  levelRequired: 'Vui lòng chọn trình độ hiện tại',
  noteMax: `Ghi chú tối đa ${NOTE_MAX} ký tự`,
  consentRequired: 'Bạn vui lòng tick xác nhận để gửi yêu cầu.',
  generic: 'Thông tin chưa hợp lệ, vui lòng kiểm tra lại.',
} as const

export type BookingInput = {
  name: string
  phone: string
  service: string
  date: string // YYYY-MM-DD
  slot: string
  note?: string
  consent: boolean
}

export type EnrollInput = {
  name: string
  phone: string
  course: string
  level: string
  language?: string
  studyTime?: string
  note?: string
  consent: boolean
}

export type FieldErrors = Partial<Record<string, string>>

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

function checkCommon(name: string, phone: string, note: string, consent: boolean, errors: FieldErrors) {
  if (!name) errors.name = messages.nameRequired
  else if (name.length < NAME_MIN || name.length > NAME_MAX) errors.name = messages.nameLength
  if (!phone) errors.phone = messages.phoneRequired
  else if (!PHONE_REGEX.test(normalizePhone(phone))) errors.phone = messages.phoneInvalid
  if (note.length > NOTE_MAX) errors.note = messages.noteMax
  if (!consent) errors.consent = messages.consentRequired
}

/** `today` dạng YYYY-MM-DD theo giờ Việt Nam, truyền vào để hàm thuần (dễ test). */
export function validateBooking(input: Record<string, unknown>, today: string) {
  const data: BookingInput = {
    name: str(input.name),
    phone: str(input.phone),
    service: str(input.service),
    date: str(input.date),
    slot: str(input.slot),
    note: str(input.note),
    consent: input.consent === true,
  }
  const errors: FieldErrors = {}
  checkCommon(data.name, data.phone, data.note ?? '', data.consent, errors)
  if (!(bookingServices as readonly string[]).includes(data.service)) errors.service = messages.serviceRequired
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) errors.date = messages.dateRequired
  else if (data.date < today) errors.date = messages.datePast
  if (!(timeSlots as readonly string[]).includes(data.slot)) errors.slot = messages.slotRequired
  return { data, errors, ok: Object.keys(errors).length === 0 }
}

export function validateEnroll(input: Record<string, unknown>) {
  const data: EnrollInput = {
    name: str(input.name),
    phone: str(input.phone),
    course: str(input.course),
    level: str(input.level),
    language: str(input.language),
    studyTime: str(input.studyTime),
    note: str(input.note),
    consent: input.consent === true,
  }
  const errors: FieldErrors = {}
  checkCommon(data.name, data.phone, data.note ?? '', data.consent, errors)
  if (!(courseOptions as readonly string[]).includes(data.course)) errors.course = messages.courseRequired
  if (!(levelOptions as readonly string[]).includes(data.level)) errors.level = messages.levelRequired
  if (data.language && !(languageOptions as readonly string[]).includes(data.language)) errors.language = messages.generic
  if ((data.studyTime ?? '').length > STUDY_TIME_MAX) errors.studyTime = messages.generic
  return { data, errors, ok: Object.keys(errors).length === 0 }
}

/** Ngày hôm nay theo múi giờ Việt Nam, dạng YYYY-MM-DD */
export function todayInVietnam(now: Date): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(now)
}
