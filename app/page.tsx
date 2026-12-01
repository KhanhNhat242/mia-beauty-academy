import Header from '@/components/sections/Header'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import Academy from '@/components/sections/Academy'
import WhyUs from '@/components/sections/WhyUs'
import Gallery from '@/components/sections/Gallery'
import Booking from '@/components/sections/Booking'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'
import FloatingContact from '@/components/sections/FloatingContact'
import RevealObserver from '@/components/RevealObserver'
import { site } from '@/lib/site-config'

/** JSON-LD chỉ chứa dữ liệu đã có nguồn (R6) — không có giờ mở cửa, giá */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: site.name,
  telephone: '+84362625106',
  foundingDate: String(site.since),
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.street,
    addressLocality: site.ward,
    addressRegion: 'TP. Hồ Chí Minh',
    addressCountry: 'VN',
  },
  areaServed: site.serviceArea,
  sameAs: [site.facebookHref],
  image: '/images/site/about/nhan-dien-thuong-hieu.webp',
}

export default function Home() {
  return (
    <>
      <a
        href="#trang-chu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-full focus:bg-espresso focus:px-4 focus:py-2 focus:text-ivory"
      >
        Bỏ qua điều hướng
      </a>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Academy />
        <WhyUs />
        <Gallery />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
      {/* Cùng boundary với các section → chỉ gắn data-revealed sau khi trang đã hydrate */}
      <RevealObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
