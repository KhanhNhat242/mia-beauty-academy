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
    mainImage: I('hero/lop-hoc-thuc-hanh', 1800, 1201, 'Học viên thực hành nối mi trên mẫu thật tại phòng học MIA, biển hiệu Brow & Lash Training trên tường'),
    // TODO(asset): ảnh có nhãn hiệu KIKO Milano — chờ khách xác nhận quyền sử dụng (REQUIREMENTS Q10)
    productImage: I('hero/kep-bam-mi', 480, 948, 'Hộp kẹp bấm mi KIKO Milano Eyelash Curler'),
  },

  about: {
    // Tiêu đề lớn của section + câu dẫn (REQUIREMENTS 15.4)
    heading: 'Về MIA',
    title: 'Làm đẹp chỉn chu, đào tạo tận tâm',
    body: [
      'MIA Beauty & Academy là thương hiệu làm đẹp chuyên chăm sóc và tạo kiểu mi, chân mày, đồng thời đào tạo nghề cho những học viên mong muốn phát triển trong ngành beauty.',
      'Chúng tôi hướng đến trải nghiệm chăm sóc sắc đẹp chỉn chu, đồng thời giúp học viên tiếp cận kiến thức và kỹ thuật thực hành nối mi, uốn mi và tạo kiểu chân mày.',
    ],
    highlights: [
      { title: `Từ năm ${site.since}`, text: 'Hoạt động trong lĩnh vực nối mi và nail' },
      { title: 'Beauty & Academy', text: 'Kết hợp dịch vụ làm đẹp với đào tạo chuyên môn' },
    ],
    mainImage: I('hero/lop-hoc-anh-den', 1400, 2338, 'Giảng viên MIA hướng dẫn học viên thực hành dưới ánh đèn lớp học'),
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
        // Cắt từ hàng giữa ảnh thư viện 10 — dải mắt nằm ngang vừa lát quạt 90° của bánh xe dịch vụ
        image: I('services/noi-mi-can-canh', 1600, 1600, 'Cận cảnh đôi mắt với hàng mi nối dày, cong tại MIA'),
        // Ảnh bánh xe (ô quạt dọc ở vị trí 9 giờ → ảnh dọc, chủ thể giữa): ảnh thư viện 29
        wheelImage: { src: '/images/site/services/banh-xe-noi-mi.webp', position: '50% 30%' },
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
        // Cắt từ hàng giữa ảnh thư viện 57 (Lash lift and tint)
        image: I('services/uon-mi-lash-lift-tint', 1600, 1600, 'Cận cảnh đôi mắt sau khi uốn mi và phủ đen mi'),
        // Ảnh bánh xe (ô quạt dọc ở vị trí 9 giờ → ảnh dọc, chủ thể giữa): ảnh thư viện 86 (Lash lift & tint)
        wheelImage: { src: '/images/site/services/banh-xe-uon-mi.webp', position: '50% 100%' },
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
        // Cắt từ hàng giữa ảnh thư viện 15 (Brow lamination | Messy silky lash)
        image: I('services/chan-may-brow-lamination-can-canh', 1600, 1600, 'Cận cảnh chân mày sau Brow Lamination, sợi mày vào nếp gọn gàng'),
        // Ảnh bánh xe (ô quạt dọc ở vị trí 9 giờ → ảnh dọc, chủ thể giữa): ảnh thư viện 84 (lash & brow lamination)
        wheelImage: { src: '/images/site/services/banh-xe-chan-may.webp', position: '50% 100%' },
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
        // Ảnh bánh xe (ô quạt dọc ở vị trí 9 giờ → ảnh dọc, chủ thể giữa): giảng viên đứng bảng
        wheelImage: { src: '/images/site/why/giang-vien-dung-bang.webp', position: '50% 50%' },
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
        // Ảnh bánh xe (ô quạt dọc ở vị trí 9 giờ → ảnh dọc, chủ thể giữa): giỏ cọ chải mi
        wheelImage: { src: '/images/site/services/dung-cu-mi-nail.webp', position: '50% 50%' },
      },
    ],
    cta: 'Đặt lịch',
    ctaHint: 'Chưa chắc chọn dịch vụ nào? MIA sẽ tư vấn kiểu mi phù hợp với bạn.',
    noteTitle: 'Lưu ý về giá',
    note: `${site.priceNote} Chi phí tùy thuộc kỹ thuật thực hiện, kiểu dáng mi và tình trạng mi.`,
  },

  academy: {
    eyebrow: 'MIA Academy',
    // Tiêu đề 2 dòng: dòng 2 tô màu nhấn (bố cục chia đôi, 01/12/2026)
    title: 'Học nghề mi & chân mày',
    titleAccent: 'bài bản cùng MIA',
    lead: 'Lộ trình dành cho người mới bắt đầu và kỹ thuật viên muốn nâng cao tay nghề, học bằng tiếng Việt hoặc tiếng Anh.',
    journeyImage: I('gallery/giang-vien-kem-hoc-vien', 1400, 1867, 'Giảng viên MIA kèm học viên thực hành trên mẫu thật'),
    coursesLabel: 'Các khóa học',
    courses: [
      {
        no: '01',
        title: 'Khóa nối mi',
        text: 'Dành cho người mới bắt đầu và kỹ thuật viên muốn nâng cao tay nghề nối mi, thực hành trên mẫu thật trong lớp học nhỏ.',
        prefill: 'Khóa nối mi',
        image: I('services/noi-mi', 1324, 1766, 'Cận cảnh hàng mi nối kiểu thiết kế tại MIA'),
      },
      {
        no: '02',
        title: 'Khóa uốn mi',
        text: 'Học kỹ thuật uốn mi và phủ đen mi, được hướng dẫn thực hành trực tiếp trên mẫu thật, giảng dạy bằng tiếng Việt hoặc tiếng Anh.',
        prefill: 'Khóa uốn mi',
        image: I('services/uon-mi-phu-den', 1400, 1400, 'Hàng mi trước và sau khi uốn mi, phủ đen mi'),
      },
      {
        no: '03',
        title: 'Khóa định hình chân mày Brow Lamination',
        text: 'Học định hình, cán chỉnh chân mày giúp lông mày vào nếp, hài hòa khuôn mặt trong lớp học quy mô nhỏ.',
        prefill: 'Khóa định hình chân mày (Brow Lamination)',
        image: I('services/chan-may-brow-lamination', 1400, 1858, 'Chân mày trước và sau Brow Lamination do học viên MIA thực hiện'),
      },
    ],
    priceLabel: 'Liên hệ để nhận thông tin học phí',
    cta: 'Đăng ký học',
    // TODO(content): thời lượng, lịch khai giảng từng khóa — chờ khách (Q7)
    note: 'Thời lượng, lịch khai giảng và học phí sẽ được MIA tư vấn trực tiếp theo nhu cầu của bạn.',
    image: I('academy/lop-hoc-slide-tieng-anh', 1400, 1867, 'Lớp học tại MIA với slide bài giảng tiếng Anh về kỹ thuật gắn mi'),
    imageBadge: 'Giảng dạy song ngữ Việt – Anh',
    video: {
      src: '/videos/huong-dan-hoc-vien.mp4',
      poster: '/videos/huong-dan-hoc-vien-poster.webp',
      alt: 'Video giảng viên MIA hướng dẫn học viên trong lớp học',
      label: 'Video lớp học',
    },
  },

  why: {
    eyebrow: 'Vì sao chọn MIA',
    title: 'Điều làm nên sự khác biệt của MIA',
    // Rút gọn còn 3 lý do (01/12/2026, yêu cầu người dùng) — USP 4 "mẫu thật" & 5 "lớp nhỏ" đã nêu ở section Đào tạo
    items: [
      {
        no: '01',
        title: `Từ năm ${site.since}`,
        text: 'Gắn bó với lĩnh vực nối mi và nail từ năm 2015, tích lũy kinh nghiệm thực tế.',
        image: I('about/nhan-dien-thuong-hieu', 1400, 1867, 'Túi vải in logo MIA Beauty & Academy Since 2015'),
      },
      {
        no: '02',
        title: 'Làm đẹp kết hợp đào tạo',
        text: 'Vừa phục vụ khách làm đẹp vừa đào tạo chuyên môn, kiến thức luôn gắn với thực tế.',
        image: I('gallery/huong-dan-thuc-hanh', 1400, 1400, 'Giảng viên hướng dẫn học viên thực hành tại MIA'),
      },
      {
        no: '03',
        title: 'Song ngữ Việt – Anh',
        text: 'Chương trình đào tạo bằng tiếng Việt và tiếng Anh, phù hợp cả học viên quốc tế.',
        // Cắt từ ô trên-phải của ảnh ghép gallery/hoc-vien-quoc-te — ảnh ghép bị cắt hình thoi mất chủ thể
        image: I('why/hoc-vien-quoc-te-thuc-hanh', 630, 735, 'Học viên quốc tế trao đổi cùng người hướng dẫn trong buổi thực hành tại MIA'),
      },
    ],
    // Bản cắt 1:2 (độ phân giải gốc) từ ảnh thư viện 133 — giảng viên nằm ở phần đáy của tam giác lộ ra
    image: I('why/giang-vien-giang-slide', 1100, 2200, 'Giảng viên MIA giảng bài bên slide kỹ thuật gắn mi bằng tiếng Anh'),
    cta: 'Đăng ký học',
  },

  gallery: {
    eyebrow: 'Thư viện',
    title: 'Khoảnh khắc thật tại MIA',
    more: 'Xem thêm',
  },

  booking: {
    eyebrow: 'Đặt lịch & Đăng ký học',
    title: 'Đặt lịch hẹn & đăng ký học tại MIA',
    lead: 'Chọn đặt lịch làm đẹp hoặc đăng ký khóa học, MIA sẽ liên hệ xác nhận và tư vấn cho bạn.',
    tabs: { beauty: 'Đặt lịch làm đẹp', course: 'Đăng ký khóa học' },
    hoursLabel: 'Giờ hẹn',
    beauty: {
      heading: 'Quy trình đặt lịch',
      steps: ['Chọn dịch vụ & thời gian mong muốn', 'MIA gọi lại xác nhận lịch hẹn', 'Đến MIA và tận hưởng trải nghiệm'],
      image: I('booking/noi-mi-thick-wispy', 1400, 1745, 'Khách hàng với bộ mi Thick Wispy tại MIA'),
      success: 'MIA Beauty & Academy đã nhận yêu cầu. Chúng tôi sẽ liên hệ để xác nhận lịch hẹn.',
    },
    course: {
      heading: 'Học tại MIA Academy',
      steps: ['Học bằng tiếng Việt hoặc tiếng Anh', 'Thực hành trên mẫu thật', 'Lớp học quy mô nhỏ'],
      image: I('enroll/hoc-vien-tot-nghiep', 1400, 1867, 'Học viên MIA nhận chứng nhận hoàn thành khóa học'),
      success: 'Cảm ơn bạn đã quan tâm! MIA Beauty & Academy sẽ liên hệ tư vấn lộ trình và học phí.',
    },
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
