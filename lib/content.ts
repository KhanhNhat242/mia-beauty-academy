/**
 * Nội dung hiển thị của landing page.
 * Mọi câu chữ bám theo REQUIREMENTS mục 5, 6, 7 — không thêm giá, giờ, số liệu, đánh giá.
 */
import { site } from './site-config'
import { withNoOrphans } from './text'

export type Img = { src: string; w: number; h: number; alt: string }

const I = (src: string, w: number, h: number, alt: string): Img => ({
  src: `/images/site/${src}.webp`,
  w,
  h,
  alt,
})

export const logo = {
  espresso: { src: '/images/site/logo-espresso.png', w: 1002, h: 527 },
  ivory: { src: '/images/site/logo-ivory.png', w: 1002, h: 527 },
} as const

const raw = {
  hero: {
    badge: `Since ${site.since} · ${site.city}`,
    titleLead: 'Hàng mi tinh tế,',
    titleAccent: 'tay nghề vững vàng',
    titleTail: 'cùng MIA',
    lead: 'MIA Beauty & Academy kết hợp dịch vụ nối mi, uốn mi, chân mày chỉn chu cùng chương trình đào tạo nghề thực hành trên mẫu thật, lớp học quy mô nhỏ.',
    chips: ['Đào tạo Việt – Anh', 'Thực hành mẫu thật', 'Lớp học quy mô nhỏ'],
    mainImage: I('hero/lop-hoc-anh-den', 1400, 2338, 'Giảng viên MIA hướng dẫn học viên thực hành dưới ánh đèn lớp học'),
    sideImage: I('hero/noi-mi-ket-qua', 1324, 1766, 'Kết quả nối mi thiết kế tại MIA Beauty & Academy'),
    sideCaption: 'Nối mi thiết kế',
    scrollHint: 'Cuộn để khám phá',
  },

  about: {
    eyebrow: 'Về MIA',
    title: 'Làm đẹp chỉn chu, đào tạo tận tâm',
    body: 'MIA Beauty & Academy là thương hiệu làm đẹp chuyên chăm sóc và tạo kiểu mi, chân mày, đồng thời đào tạo nghề cho những học viên mong muốn phát triển trong ngành beauty. Chúng tôi hướng đến trải nghiệm chăm sóc sắc đẹp chỉn chu, đồng thời giúp học viên tiếp cận kiến thức và kỹ thuật thực hành nối mi, uốn mi và tạo kiểu chân mày.',
    highlights: [
      { title: `Từ năm ${site.since}`, text: 'Hoạt động trong lĩnh vực nối mi và nail' },
      { title: 'Beauty & Academy', text: 'Kết hợp dịch vụ làm đẹp với đào tạo chuyên môn' },
    ],
    mainImage: I('about/nhan-dien-thuong-hieu', 1400, 1867, 'Túi vải in logo MIA Beauty & Academy Since 2015 tại cơ sở'),
    sideImage: I('about/hoc-vien-tai-mia', 1400, 1867, 'Học viên chụp ảnh cùng giảng viên trước bảng hiệu MIA Beauty'),
  },

  services: {
    eyebrow: 'Dịch vụ',
    title: 'Dịch vụ làm đẹp & đào tạo tại MIA',
    lead: 'Chăm sóc trọn vẹn đôi mắt và chân mày, cùng chương trình đào tạo dành cho người yêu nghề.',
    items: [
      {
        id: 'noi-mi',
        title: 'Nối mi',
        tags: ['Classic', 'Volume', 'Wispy', 'Thiết kế'],
        text: 'Classic, Volume, Wispy và các kiểu mi thiết kế theo yêu cầu, phù hợp dáng mắt và sở thích của riêng bạn.',
        priceLabel: 'Liên hệ để nhận báo giá',
        cta: 'Đặt dịch vụ này',
        target: 'booking',
        prefill: 'Nối mi thiết kế theo yêu cầu',
        image: I('services/noi-mi', 1324, 1766, 'Cận cảnh hàng mi nối kiểu thiết kế tại MIA'),
      },
      {
        id: 'uon-mi',
        title: 'Uốn mi & phủ đen mi',
        tags: ['Lash Lift', 'Tint'],
        text: 'Các dịch vụ uốn mi và phủ đen mi giúp hàng mi thật của bạn trông rõ nét, cong đẹp và nổi bật hơn.',
        priceLabel: 'Liên hệ để nhận báo giá',
        cta: 'Đặt dịch vụ này',
        target: 'booking',
        prefill: 'Uốn mi',
        image: I('services/uon-mi-phu-den', 1400, 1400, 'Hàng mi trước và sau khi uốn mi, phủ đen mi'),
      },
      {
        id: 'chan-may',
        title: 'Chân mày Brow Lamination',
        tags: ['Định hình', 'Cán chỉnh'],
        text: 'Định hình, cán chỉnh chân mày giúp lông mày vào nếp và tạo dáng hài hòa với khuôn mặt của bạn.',
        priceLabel: 'Liên hệ để nhận báo giá',
        cta: 'Đặt dịch vụ này',
        target: 'booking',
        prefill: 'Định hình, cán chỉnh chân mày (Brow Lamination)',
        image: I('services/chan-may-brow-lamination', 1400, 1858, 'Chân mày trước và sau Brow Lamination do học viên MIA thực hiện'),
      },
      {
        id: 'dao-tao',
        title: 'Đào tạo nghề',
        tags: ['Nối mi', 'Uốn mi', 'Brow Lamination'],
        text: 'Khóa học nối mi, uốn mi và Brow Lamination cho người mới bắt đầu hoặc kỹ thuật viên muốn nâng cao tay nghề.',
        priceLabel: 'Liên hệ để nhận học phí',
        cta: 'Đăng ký khóa học',
        target: 'enroll',
        prefill: 'Cần tư vấn lộ trình',
        image: I('services/dao-tao-nghe', 1400, 1867, 'Giảng viên MIA đứng lớp hướng dẫn học viên'),
      },
      {
        id: 'dung-cu',
        title: 'Dụng cụ mi & nail',
        tags: ['Dụng cụ', 'Sản phẩm'],
        text: 'Cung cấp dụng cụ và sản phẩm ngành mi, nail, đồng hành cùng kỹ thuật viên trong công việc hằng ngày.',
        priceLabel: 'Liên hệ để nhận báo giá',
        cta: 'Hỏi qua Zalo',
        target: 'zalo',
        prefill: '',
        image: I('services/dung-cu-mi-nail', 1400, 1867, 'Giỏ cọ chải mi và dụng cụ ngành mi tại MIA'),
      },
    ],
    noteTitle: 'Lưu ý về giá',
    note: `${site.priceNote} Chi phí tùy thuộc kỹ thuật thực hiện, kiểu dáng mi và tình trạng mi.`,
  },

  academy: {
    eyebrow: 'MIA Academy',
    title: 'Học nghề mi & chân mày bài bản cùng MIA',
    lead: 'Lộ trình dành cho người mới bắt đầu và kỹ thuật viên muốn nâng cao tay nghề, học bằng tiếng Việt hoặc tiếng Anh.',
    courses: [
      {
        no: '01',
        title: 'Khóa nối mi',
        text: 'Dành cho người mới bắt đầu và kỹ thuật viên muốn nâng cao tay nghề nối mi, thực hành trên mẫu thật trong lớp học nhỏ.',
        prefill: 'Khóa nối mi',
      },
      {
        no: '02',
        title: 'Khóa uốn mi',
        text: 'Học kỹ thuật uốn mi và phủ đen mi, được hướng dẫn thực hành trực tiếp trên mẫu thật, giảng dạy bằng tiếng Việt hoặc tiếng Anh.',
        prefill: 'Khóa uốn mi',
      },
      {
        no: '03',
        title: 'Khóa định hình chân mày Brow Lamination',
        text: 'Học định hình, cán chỉnh chân mày giúp lông mày vào nếp, hài hòa khuôn mặt trong lớp học quy mô nhỏ.',
        prefill: 'Khóa định hình chân mày (Brow Lamination)',
      },
    ],
    priceLabel: 'Liên hệ để nhận học phí',
    cta: 'Đăng ký tư vấn khóa học',
    // TODO(content): thời lượng, lịch khai giảng từng khóa — chờ khách (Q7)
    note: 'Thời lượng, lịch khai giảng và học phí sẽ được MIA tư vấn trực tiếp theo nhu cầu của bạn.',
    image: I('academy/lop-hoc-slide-tieng-anh', 1400, 1867, 'Lớp học tại MIA với slide bài giảng tiếng Anh về kỹ thuật gắn mi'),
    imageBadge: 'Giảng dạy song ngữ Việt – Anh',
  },

  why: {
    eyebrow: 'Vì sao chọn MIA',
    title: 'Điều làm nên sự khác biệt của MIA',
    items: [
      { no: '01', title: `Từ năm ${site.since}`, text: 'Gắn bó với lĩnh vực nối mi và nail từ năm 2015, tích lũy kinh nghiệm thực tế.' },
      { no: '02', title: 'Làm đẹp kết hợp đào tạo', text: 'Vừa phục vụ khách làm đẹp vừa đào tạo chuyên môn, kiến thức luôn gắn với thực tế.' },
      { no: '03', title: 'Song ngữ Việt – Anh', text: 'Chương trình đào tạo bằng tiếng Việt và tiếng Anh, phù hợp cả học viên quốc tế.' },
      { no: '04', title: 'Thực hành trên mẫu thật', text: 'Học viên thực hành trực tiếp trên mẫu thật để tự tin khi làm việc với khách hàng.' },
      { no: '05', title: 'Lớp học quy mô nhỏ', text: 'Sĩ số nhỏ giúp giảng viên theo sát và hướng dẫn kỹ lưỡng từng học viên.' },
    ],
    image: I('why/giang-vien-dung-bang', 1400, 1867, 'Giảng viên MIA đứng bảng giảng bài trong lớp học'),
  },

  gallery: {
    eyebrow: 'Thư viện',
    title: 'Khoảnh khắc thật tại MIA',
    lead: 'Hình ảnh và video thực tế từ dịch vụ làm đẹp và các lớp học tại MIA Beauty & Academy.',
    more: 'Xem thêm',
    less: 'Thu gọn',
  },

  booking: {
    eyebrow: 'Đặt lịch',
    title: 'Đặt lịch làm đẹp cùng MIA',
    lead: 'Để lại thông tin, MIA sẽ liên hệ xác nhận lịch hẹn và tư vấn kiểu mi phù hợp với bạn.',
    steps: ['Chọn dịch vụ & thời gian mong muốn', 'MIA gọi lại xác nhận lịch hẹn', 'Đến MIA và tận hưởng trải nghiệm'],
    image: I('booking/noi-mi-thick-wispy', 1400, 1745, 'Khách hàng với bộ mi Thick Wispy tại MIA'),
    success: 'MIA Beauty & Academy đã nhận yêu cầu. Chúng tôi sẽ liên hệ để xác nhận lịch hẹn.',
  },

  enroll: {
    eyebrow: 'Tuyển học viên',
    title: 'Đăng ký tư vấn khóa học',
    lead: 'Chọn khóa học và trình độ hiện tại, MIA sẽ liên hệ tư vấn lộ trình, lịch học và học phí.',
    perks: ['Học bằng tiếng Việt hoặc tiếng Anh', 'Thực hành trên mẫu thật', 'Lớp học quy mô nhỏ'],
    image: I('enroll/hoc-vien-tot-nghiep', 1400, 1867, 'Học viên MIA nhận chứng nhận hoàn thành khóa học'),
    success: 'Cảm ơn bạn đã quan tâm! MIA Beauty & Academy sẽ liên hệ tư vấn lộ trình và học phí.',
  },

  contact: {
    eyebrow: 'Liên hệ',
    title: 'Ghé thăm MIA Beauty & Academy',
    lead: 'Liên hệ hotline hoặc Zalo để được tư vấn dịch vụ, khóa học và xác nhận lịch hẹn.',
  },

  footer: {
    text: `MIA Beauty & Academy — dịch vụ nối mi, uốn mi, chân mày và đào tạo nghề beauty tại ${site.city}. Liên hệ hotline hoặc Zalo ${site.phoneDisplay} để được tư vấn.`,
    copyright: `© MIA Beauty & Academy · Since ${site.since}`,
  },
}

export const content = withNoOrphans(raw)

/* ---------------- Thư viện ---------------- */

export type GalleryTab = 'all' | 'lash' | 'beforeAfter' | 'class' | 'video'

export const galleryTabs: { key: GalleryTab; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'lash', label: 'Nối mi & Chân mày' },
  { key: 'beforeAfter', label: 'Trước / Sau' },
  { key: 'class', label: 'Lớp học thực tế' },
  { key: 'video', label: 'Video' },
]

export type GalleryItem =
  | ({ kind: 'image'; tag: Exclude<GalleryTab, 'all' | 'video'> } & Img)
  | { kind: 'video'; tag: 'video'; src: string; poster: string; w: number; h: number; alt: string }

const G = (
  tag: Exclude<GalleryTab, 'all' | 'video'>,
  src: string,
  w: number,
  h: number,
  alt: string,
): GalleryItem => ({ kind: 'image', tag, ...I(`gallery/${src}`, w, h, alt) })

const V = (src: string, alt: string): GalleryItem => ({
  kind: 'video',
  tag: 'video',
  src: `/videos/${src}.mp4`,
  poster: `/videos/${src}-poster.webp`,
  w: 540,
  h: 960,
  alt,
})

/** Thứ tự đã trộn để tab "Tất cả" xen kẽ các nhóm */
export const galleryItems: GalleryItem[] = [
  G('lash', 'noi-mi-spikes-messy', 1400, 1865, 'Nối mi Spikes Messy Lash, độ dày 0.05, độ cong LC, dài 13mm'),
  G('beforeAfter', 'truoc-sau-noi-mi', 1400, 1400, 'Hàng mi trước và sau khi nối tại MIA'),
  G('class', 'huong-dan-thuc-hanh', 1400, 1400, 'Giảng viên hướng dẫn học viên thực hành tại MIA'),
  V('wispy-lash-set', 'Video thực hiện bộ Wispy Lash Set'),
  G('lash', 'noi-mi-wispy-messy', 1400, 1400, 'Bộ mi Wispy Messy Lash tại MIA'),
  G('beforeAfter', 'truoc-sau-mink-brow', 1400, 1400, 'Trước và sau nối mi Mink kết hợp Brow Lamination'),
  G('class', 'giang-vien-kem-hoc-vien', 1400, 1867, 'Giảng viên kèm học viên thực hành trên mẫu thật'),
  G('lash', 'hybrid-lash-brow-lamination', 1400, 1400, 'Bộ mi Hybrid kết hợp Brow Lamination'),
  V('truoc-sau-thay-mi', 'Video trước và sau khi làm mi tại MIA'),
  G('beforeAfter', 'truoc-sau-cateye', 1400, 1400, 'Trước và sau bộ mi Cateye Lash Set'),
  G('class', 'hoc-vien-quoc-te', 1290, 1720, 'Học viên quốc tế tham gia khóa học tại MIA'),
  G('lash', 'classic-mink-lash', 1400, 1400, 'Bộ mi Classic Mink Lash'),
  G('lash', 'spikes-under-lash', 1324, 1766, 'Bộ mi Spikes & Under Lash'),
  G('beforeAfter', 'truoc-sau-silky-baby', 1400, 1400, 'Trước và sau bộ mi Silky Baby Lash Set'),
  G('class', 'buoi-giang-day', 1400, 1400, 'Buổi giảng dạy thực hành tại MIA'),
  V('huong-dan-hoc-vien', 'Video giảng viên hướng dẫn học viên'),
  G('lash', 'cateye-lash-set', 1400, 1400, 'Bộ mi Cateye Lash Set'),
  G('beforeAfter', 'qua-trinh-noi-mi', 1400, 1400, 'Quá trình nối mi qua từng giai đoạn'),
  G('class', 'lop-hoc-ly-thuyet', 1400, 1867, 'Lớp học lý thuyết tại MIA'),
  G('lash', 'spikes-lash-set', 1400, 1400, 'Bộ mi Spikes Lash Set'),
  G('beforeAfter', 'truoc-sau-hybrid-cateye', 1400, 1400, 'Trước và sau bộ mi Hybrid Cateye'),
  V('dao-tao-1-1', 'Video đào tạo 1 kèm 1 cho học viên'),
  G('lash', 'brow-lamination-hoc-vien', 1400, 1858, 'Brow Lamination do học viên MIA thực hiện'),
  G('class', 'hoc-vien-nhan-chung-nhan', 1400, 1867, 'Học viên nhận chứng nhận hoàn thành khóa học'),
]
