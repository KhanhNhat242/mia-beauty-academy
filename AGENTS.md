<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# MIA Beauty & Academy — Project Rules (BẮT BUỘC)

> Áp dụng cho MỌI thay đổi trong repo (người hoặc AI). Phần này nằm ngoài khối `nextjs-agent-rules` nên `next dev` không ghi đè.

## R1. Tài liệu yêu cầu là nguồn sự thật
- **Đọc [`docs/REQUIREMENTS.md`](docs/REQUIREMENTS.md) trước khi làm bất kỳ việc gì.** Mọi tính năng, nội dung, màu sắc phải truy được về một mục trong tài liệu đó.
- Yêu cầu mới / thay đổi phạm vi → **cập nhật `docs/REQUIREMENTS.md` trước** (kể cả mục 12 "Nhật ký thay đổi"), sau đó mới code.
- Yêu cầu mâu thuẫn với tài liệu → dừng lại, hỏi người dùng; không tự quyết.
- Chưa có thông tin → thêm vào mục 11 "Câu hỏi mở" kèm giá trị mặc định cho demo.

## R2. Nội dung (không bịa)
- Toàn bộ chữ hiển thị là **tiếng Việt có dấu**, giọng văn tinh tế, chuyên nghiệp, xưng "MIA" / "chúng tôi", gọi khách là "bạn".
- **CẤM** tự tạo: giá, học phí, giờ mở cửa, số khách/học viên, chứng chỉ, giải thưởng, tên nhân sự, đánh giá/feedback, cam kết tuyệt đối ("100%", "vĩnh viễn", "không đau").
- Giá/học phí luôn là "Liên hệ để nhận báo giá/học phí" + ghi chú "Giá có thể thay đổi tùy thời điểm".
- Giờ mở cửa: "Vui lòng liên hệ hotline/Zalo để xác nhận giờ hẹn" cho đến khi khách xác nhận.
- Chỗ thiếu nội dung → placeholder + comment `TODO(content): ...`. Thiếu ảnh → `TODO(asset): ...`. Chờ tích hợp → `TODO(integration): ...`.
- Dữ liệu doanh nghiệp (tên, SĐT, địa chỉ, link, danh sách dịch vụ, khóa học, USP) chỉ khai báo **một lần** trong `lib/site-config.ts` và import ở mọi nơi — không hard-code rải rác.
- Tên thương hiệu luôn viết: **MIA Beauty & Academy**. SĐT hiển thị `0362 625 106`, link `tel:0362625106`, Zalo `https://zalo.me/0362625106`.

## R3. Thiết kế
- Phong cách **Modern Beauty Academy**: tối giản, tinh tế, nhiều khoảng trắng, kết hợp hình ảnh dịch vụ + đào tạo.
- **Chỉ dùng bảng màu ở REQUIREMENTS mục 9.2**, khai báo làm token trong `@theme` của `app/globals.css` và trong `ConfigProvider` của antd. Không dùng mã hex lẻ trong component.
- Website luôn **light mode** (bỏ override dark mode).
- Font phải có subset `vietnamese`, tải bằng `next/font/google` (đề xuất: Cormorant Garamond/Playfair Display + Be Vietnam Pro).
- CTA chính dùng `olive-deep` + chữ trắng; mỗi khu vực phải có lối đi rõ cho 2 nhóm: **Đặt lịch** và **Đăng ký học**.
- Animation nhẹ, tái sử dụng `data-reveal` / `.deco-float` / `.lightbox-fade` có sẵn; luôn tôn trọng `prefers-reduced-motion`.
- Mobile-first; kiểm tra 360px / 768px / 1280px; không cuộn ngang.

## R4. Kỹ thuật
- Stack cố định: **Next.js 16 (App Router) + React 19 + TypeScript strict + Tailwind CSS v4 + Ant Design v6**. Không thêm thư viện UI/CSS khác khi chưa được đồng ý.
- Trước khi dùng API Next.js, đọc docs trong `node_modules/next/dist/docs/` (bản này khác kiến thức cũ). Lưu ý `cacheComponents: true` trong `next.config.ts`.
- Mặc định là **Server Component**; chỉ thêm `'use client'` cho phần cần tương tác (form, menu mobile, lightbox, carousel) và giữ phần client nhỏ nhất có thể.
- Tailwind cho layout/spacing/typography; antd cho thành phần form (Form, Input, Select, DatePicker, message) — theme antd đồng bộ token màu.
- Cấu trúc thư mục:
  - `app/` — route, `layout.tsx`, `page.tsx`, `globals.css`, Server Actions (`app/actions/`)
  - `components/sections/` — mỗi section một file (`Hero.tsx`, `Services.tsx`, ...)
  - `components/ui/` — thành phần dùng lại (Button, SectionTitle, ...)
  - `lib/` — `site-config.ts`, validation, helper
  - `public/images/{logo,services,academy,gallery}/`, `public/videos/`
- Đặt tên: component `PascalCase.tsx`, helper `camelCase.ts`, `id` section theo REQUIREMENTS mục 13.1 (slug tiếng Việt không dấu).
- Form: validate client (antd) **và** server (Server Action), cùng một schema/quy tắc trong `lib/`. Regex SĐT VN: `^(0|\+84)(3|5|7|8|9)\d{8}$`.
- Không đưa secret vào client; biến môi trường đặt trong `.env.local` (không commit).

## R5. Hình ảnh & video
- Chỉ dùng tư liệu từ Drive của khách (REQUIREMENTS mục 8). **Không hotlink Google Drive** — tải về, đổi tên có nghĩa (vd. `noi-mi-volume-01.webp`), nén WebP/AVIF, đặt trong `public/`.
- Luôn dùng `next/image` với `width/height` hoặc `fill` + `sizes`; ảnh trên màn đầu dùng `priority`.
- `alt` tiếng Việt mô tả đúng nội dung ảnh.
- Video: nén, có `poster`, `muted` nếu autoplay, `preload="none"` khi ngoài màn hình đầu.

## R6. SEO & Accessibility
- `<html lang="vi">`; metadata tiếng Việt (title có "MIA Beauty & Academy"), Open Graph dùng ảnh thật.
- JSON-LD `BeautySalon` chỉ chứa dữ liệu đã có nguồn.
- Tương phản WCAG AA, form có label, focus nhìn thấy được, điều hướng bàn phím được.

## R7. Hoàn thành công việc
- Trước khi báo xong: chạy `npm run lint` và `npm run build` — phải sạch lỗi.
- Đối chiếu checklist REQUIREMENTS mục 14 với phần vừa làm.
- Báo cáo ngắn: đã làm gì, ứng với mục nào trong REQUIREMENTS, còn `TODO` nào.
