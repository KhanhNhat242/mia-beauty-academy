import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Suspense } from 'react'
import AntdProvider from '@/components/AntdProvider'
import RevealObserver from '@/components/RevealObserver'
import { site } from '@/lib/site-config'

const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const description =
  'MIA Beauty & Academy — nối mi Classic, Volume, Wispy, uốn mi, phủ đen mi, Brow Lamination và đào tạo nghề mi, chân mày tại TP. Hồ Chí Minh từ năm 2015.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: `${site.name} | Nối mi, chân mày & đào tạo nghề tại TP.HCM`,
  description,
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: site.name,
    title: `${site.name} — Since ${site.since}`,
    description,
    images: [{ url: '/images/site/academy/lop-hoc-slide-tieng-anh.webp', width: 1400, height: 1867, alt: 'Lớp học tại MIA Beauty & Academy' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#FFFDF9',
  colorScheme: 'light',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={null}>
          <AntdRegistry layer>
            <AntdProvider>{children}</AntdProvider>
          </AntdRegistry>
        </Suspense>
        <RevealObserver />
      </body>
    </html>
  )
}
