/**
 * Dữ liệu doanh nghiệp — nguồn duy nhất (REQUIREMENTS mục 2, 7).
 * Mọi nơi hiển thị tên, SĐT, địa chỉ, link đều import từ file này.
 */
export const site = {
  name: 'MIA Beauty & Academy',
  since: 2015,
  city: 'TP. Hồ Chí Minh',
  phoneDisplay: '0362 625 106',
  phoneRaw: '0362625106',
  telHref: 'tel:0362625106',
  zaloHref: 'https://zalo.me/0362625106',
  facebookHref: 'https://www.facebook.com/MaiAnhLashes/',
  facebookLabel: 'MIA Beauty & Academy',
  mapsShareHref: 'https://share.google/v6NE88wN7SOoewFmE',
  // Địa chỉ "tham khảo" theo Doc — TODO(content): chờ khách xác nhận (Q2)
  address: '4/4 Trần Khắc Chân, Phường Tân Định, TP. Hồ Chí Minh',
  street: '4/4 Trần Khắc Chân',
  ward: 'Phường Tân Định',
  serviceArea: 'TP. Hồ Chí Minh',
  // Giờ mở cửa chưa xác minh — TODO(content): chờ khách xác nhận (Q1)
  hoursNote: 'Vui lòng liên hệ hotline/Zalo để xác nhận giờ hẹn',
  priceNote:
    'Giá dịch vụ và học phí có thể thay đổi tùy từng thời điểm. Khách hàng và học viên nên liên hệ trực tiếp để nhận thông tin chi tiết.',
} as const

// Truy vấn theo tên địa điểm để Google ghim đúng "MIA | Beauty & Academy" (truy vấn chỉ có địa chỉ bị hiểu nhầm thành 24/4)
export const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(`${site.name} ${site.street}`)}&z=17&output=embed`

/** Menu anchor — id khớp REQUIREMENTS mục 13.1 */
export const navItems = [
  { id: 'gioi-thieu', label: 'Giới thiệu' },
  { id: 'dich-vu', label: 'Dịch vụ' },
  { id: 'dao-tao', label: 'Đào tạo' },
  { id: 'thu-vien', label: 'Thư viện' },
  { id: 'lien-he', label: 'Liên hệ' },
] as const

/** Danh sách dịch vụ chuẩn cho form Đặt lịch (REQUIREMENTS mục 5) */
export const bookingServices = [
  'Nối mi Classic',
  'Nối mi Volume',
  'Nối mi Wispy',
  'Nối mi thiết kế theo yêu cầu',
  'Uốn mi',
  'Phủ đen mi',
  'Định hình, cán chỉnh chân mày (Brow Lamination)',
  'Cần tư vấn thêm',
] as const

/** Danh sách khóa học chuẩn cho form Tuyển học viên (REQUIREMENTS mục 5) */
export const courseOptions = [
  'Khóa nối mi',
  'Khóa uốn mi',
  'Khóa định hình chân mày (Brow Lamination)',
  'Cần tư vấn lộ trình',
] as const

export const timeSlots = ['Buổi sáng', 'Buổi chiều', 'Buổi tối'] as const
export const levelOptions = ['Người mới bắt đầu', 'Đã có nền tảng, muốn nâng cao'] as const
export const languageOptions = ['Tiếng Việt', 'Tiếng Anh'] as const
