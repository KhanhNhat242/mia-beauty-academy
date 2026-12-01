const NBSP = String.fromCharCode(0xa0) // khoảng trắng không ngắt dòng (NBSP)

/** Cụm luôn đi liền nhau, không bao giờ bị tách xuống dòng */
const BOUND_PHRASES = ['MIA Beauty & Academy', 'TP. Hồ Chí Minh', 'Phường Tân Định', 'Trần Khắc Chân', 'Since 2015', '0362 625 106', 'Brow Lamination']

/** Tiêu đề cỡ lớn: tên thương hiệu được phép xuống dòng trước "&" để không tràn cột */
const TITLE_BOUND = ['MIA Beauty', '& Academy', 'TP. Hồ Chí Minh', 'Since 2015', 'Brow Lamination']

/** Từ ghép tiếng Việt không nên tách đôi trong tiêu đề */
const TITLE_COMPOUNDS = [
  'làm đẹp',
  'chân mày',
  'đào tạo',
  'tư vấn',
  'khóa học',
  'học viên',
  'tận tâm',
  'chỉn chu',
  'khác biệt',
  'dịch vụ',
  'Đặt lịch hẹn',
  'Đặt lịch',
  'đăng ký',
  'Ghé thăm',
  'Khoảnh khắc',
  'tinh tế',
  'vững vàng',
  'tay nghề',
  'bài bản',
  'Học nghề',
]

const bind = (s: string, phrase: string) => s.split(phrase).join(phrase.replace(/ /g, NBSP))

/** Nối các cụm cố định bằng NBSP */
export function bindPhrases(text: string, phrases: readonly string[] = BOUND_PHRASES): string {
  return phrases.reduce(bind, text)
}

/**
 * Chống "rớt 1 chữ" xuống dòng cuối: nối 2 chữ cuối bằng khoảng trắng không ngắt,
 * đồng thời giữ liền các cụm cố định. Kết hợp CSS text-wrap: pretty/balance.
 */
export function noOrphan(text: string, phrases: readonly string[] = BOUND_PHRASES): string {
  const trimmed = bindPhrases(text.trim(), phrases)
  const i = trimmed.lastIndexOf(' ')
  if (i <= 0) return trimmed
  // Cụm cuối đã có ≥ 2 chữ (đã nối NBSP) → không cần nối thêm
  if (trimmed.slice(i + 1).includes(NBSP)) return trimmed
  return trimmed.slice(0, i) + NBSP + trimmed.slice(i + 1)
}

/** Cho tiêu đề: giữ liền từ ghép, nhưng không khóa cả cụm thương hiệu dài */
export function noBreakTitle(text: string): string {
  return noOrphan(text, [...TITLE_BOUND, ...TITLE_COMPOUNDS])
}

type Deep<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Deep<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Deep<T[K]> }
      : T

const SKIP_KEYS = /^(src|href|id|poster|type|key|value|prefill|target|tag|alt)$/i
const TITLE_KEYS = /^(title|titleLead|titleAccent|titleTail)$/

/** Áp dụng chống rớt chữ cho toàn bộ chuỗi trong object nội dung (bỏ qua src/href/id...). */
export function withNoOrphans<T>(value: T, key = ''): Deep<T> {
  if (typeof value === 'string') {
    if (SKIP_KEYS.test(key)) return value as Deep<T>
    return (TITLE_KEYS.test(key) ? noBreakTitle(value) : noOrphan(value)) as Deep<T>
  }
  if (Array.isArray(value)) return value.map((v) => withNoOrphans(v, key)) as Deep<T>
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) out[k] = withNoOrphans(v, k)
    return out as Deep<T>
  }
  return value as Deep<T>
}
