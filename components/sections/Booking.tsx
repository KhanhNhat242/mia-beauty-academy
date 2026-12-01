import { content } from '@/lib/content'
import { site } from '@/lib/site-config'
import { noOrphan } from '@/lib/text'
import SectionHeading from '@/components/ui/SectionHeading'
import BookingPanel from '@/components/forms/BookingPanel'

/** Section gộp Đặt lịch làm đẹp + Đăng ký khóa học (REQUIREMENTS 13.1 #8) */
export default function Booking() {
  const b = content.booking
  return (
    <section id="dat-lich" aria-labelledby="booking-title" className="relative bg-ivory py-[4.5rem] lg:py-28">
      {/* Anchor phụ: các link "Đăng ký học" vẫn trỏ về đây và tự mở tab khóa học */}
      <span id="tuyen-hoc-vien" className="absolute top-0" aria-hidden />
      <div className="container-mia">
        <SectionHeading index="06" layout="split" eyebrow={b.eyebrow} title={b.title} lead={b.lead} id="booking-title" />
        <div className="mt-8 lg:mt-14">
          <BookingPanel copy={{ ...b, hoursNote: noOrphan(site.hoursNote) }} />
        </div>
      </div>
    </section>
  )
}
