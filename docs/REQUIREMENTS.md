# TÀI LIỆU YÊU CẦU — Website MIA Beauty & Academy

> **Nguồn sự thật duy nhất (single source of truth)** cho phạm vi, nội dung và giao diện website.
> Mọi tính năng, nội dung, chỉnh sửa đều phải đối chiếu với tài liệu này. Nếu yêu cầu thay đổi → cập nhật tài liệu này **trước**, ghi vào mục [12. Nhật ký thay đổi](#12-nhật-ký-thay-đổi-yêu-cầu), rồi mới code.
>
> Nguồn gốc: Phiếu Dev số 85 (PDF `mia-beauty-academy.pdf`) + Google Doc nội dung sẵn có + thư mục tư liệu Google Drive do Sale cung cấp.
> Biên soạn: 01/12/2026.

---

## 1. Thông tin phiếu & quản lý

| Trường | Giá trị |
|---|---|
| Phiếu | **PHIẾU DEV 85 — MIA Beauty & Academy** |
| STT | 85 |
| Mã DN (file sale) | DN0016 |
| Ngày giao hồ sơ | 30/11/2026 |
| Sale phụ trách | Quang Thuận |
| Dev phụ trách | _(Dev điền — ô vàng)_ |
| Trạng thái demo | _(Dev điền — ô vàng)_ |
| Link demo | _(Dev điền — ô vàng)_ |
| Trạng thái gửi sale | _(Dev điền — ô vàng)_. Chọn "Xong – chờ sale gửi" thì phiếu tự đóng |
| Khách đồng ý xem demo? | _(chưa điền)_ |
| Ưu tiên (GĐ chọn) | _(chưa điền)_ |
| Hạn giao demo | _(chưa điền — **Nhắc: SALE GHI HẠN**)_ |
| Ngày gửi khách | _(chưa điền)_ |
| Phản hồi của khách | _(chưa điền)_ |

> Sản phẩm bàn giao ở giai đoạn này là **website DEMO** để Sale gửi khách xem.

---

## 2. Thông tin doanh nghiệp

| Trường | Giá trị | Ghi chú |
|---|---|---|
| Tên doanh nghiệp | **MIA Beauty & Academy** | Viết đúng: `MIA` in hoa, có dấu `&` |
| Ngành | Spa / Thẩm mỹ / Làm đẹp | Chuyên mi, chân mày + đào tạo nghề |
| Tỉnh / TP | TP. Hồ Chí Minh | Khu vực phục vụ: TP.HCM |
| Người liên hệ | _(trống)_ | Không tự đặt tên người liên hệ |
| SĐT / Zalo | **0362 625 106** | Phiếu ghi `036 262 5106`, Doc ghi `0362 625 106` → cùng số `0362625106` |
| Địa chỉ | 4/4 Trần Khắc Chân, Phường Tân Định, TP. Hồ Chí Minh | Doc ghi "địa chỉ **tham khảo**" → cần khách xác nhận |
| Facebook Page | https://www.facebook.com/MaiAnhLashes/ | Doc ghi tên Fanpage "MIA Beauty & Academy" |
| Google Maps | https://share.google/v6NE88wN7SOoewFmE | |
| Website hiện tại | Không có | |
| Năm hoạt động | Từ **2015** (lĩnh vực nối mi và nail) | Theo USP |
| Giờ mở cửa | **Chưa xác minh** | Không được tự bịa giờ mở cửa |
| Ngày hoạt động | **Cần xác nhận trực tiếp với cơ sở** | |

**Định dạng liên hệ dùng trong code:**
- Hiển thị: `0362 625 106`
- Gọi: `tel:0362625106`
- Zalo: `https://zalo.me/0362625106`

---

## 3. Mục tiêu website

- **Mục tiêu chính:** Giới thiệu công ty / dịch vụ.
- **Chức năng bắt buộc:**
  1. **Đặt lịch** dịch vụ làm đẹp.
  2. **Tuyển học viên** (đăng ký/tư vấn khóa đào tạo).
- **Ngôn ngữ website:** **Tiếng Việt** (chỉ một ngôn ngữ).
  > Lưu ý: "đào tạo bằng tiếng Việt và tiếng Anh" là **đặc điểm của khóa học** (USP), KHÔNG phải yêu cầu làm website song ngữ.
- **Website tham khảo khách thích:** Không có.
- **Lưu ý / điều cần tránh:** Khách ghi "Không biết" → áp dụng mặc định ở mục [10](#10-ràng-buộc-nội-dung--điều-cấm).

---

## 4. Khách hàng mục tiêu

Hai nhóm, website phải phục vụ **cả hai** với lối đi (CTA) rõ ràng riêng:

| Nhóm | Mô tả | Hành động mong muốn |
|---|---|---|
| A. Khách làm đẹp | Nữ 18–40 tuổi, yêu thích làm đẹp, chăm sóc mi và chân mày | **Đặt lịch** |
| B. Học viên | Người mới muốn học nghề nối mi; kỹ thuật viên muốn nâng cao tay nghề | **Đăng ký học / nhận tư vấn khóa học** |

---

## 5. Sản phẩm / dịch vụ chính

Theo phiếu (5 mục) + chi tiết từ Doc:

| # | Nhóm | Nội dung (lấy nguyên ý từ nguồn) |
|---|---|---|
| 1 | **Nối mi** | Nối mi Classic, Volume, Wispy và các kiểu mi thiết kế; thiết kế theo yêu cầu, phù hợp dáng mắt và sở thích từng khách hàng |
| 2 | **Uốn mi & phủ đen mi** | Giúp hàng mi trông rõ nét và nổi bật hơn |
| 3 | **Chân mày — Brow Lamination** | Định hình, cán chỉnh chân mày, giúp lông mày vào nếp và tạo dáng hài hòa với khuôn mặt |
| 4 | **Đào tạo nghề** | Khóa học nối mi, uốn mi và định hình chân mày (Brow Lamination) cho người mới bắt đầu hoặc kỹ thuật viên muốn nâng cao tay nghề |
| 5 | **Dụng cụ mi & nail** | Cung cấp dụng cụ và sản phẩm ngành mi, nail |

**Danh sách dịch vụ chuẩn dùng cho form Đặt lịch** (giá trị select):
- Nối mi Classic
- Nối mi Volume
- Nối mi Wispy
- Nối mi thiết kế theo yêu cầu
- Uốn mi
- Phủ đen mi
- Định hình, cán chỉnh chân mày (Brow Lamination)
- Cần tư vấn thêm

**Danh sách khóa học chuẩn dùng cho form Tuyển học viên:**
- Khóa nối mi
- Khóa uốn mi
- Khóa định hình chân mày (Brow Lamination)
- Cần tư vấn lộ trình

---

## 6. Điểm mạnh / khác biệt (USP)

Chỉ được dùng các ý sau (không thêm số liệu khác):
1. Hoạt động trong lĩnh vực nối mi và nail **từ năm 2015**.
2. **Kết hợp** dịch vụ làm đẹp với **đào tạo chuyên môn**.
3. Chương trình đào tạo bằng **tiếng Việt và tiếng Anh**.
4. **Thực hành trên mẫu thật**.
5. **Lớp học quy mô nhỏ**.

---

## 7. Nội dung sẵn có (từ Google Doc)

Link: https://docs.google.com/document/d/1cu6tJCtXqvzdg8MkVVzo37ALUiK0fw0rUOyxOays7SU/edit?usp=sharing

### 7.1 Giới thiệu chung
> MIA Beauty & Academy là thương hiệu hoạt động trong lĩnh vực làm đẹp, chuyên cung cấp các dịch vụ chăm sóc và tạo kiểu mi, chân mày, đồng thời kết hợp đào tạo nghề dành cho những học viên có mong muốn phát triển trong ngành beauty.
>
> Với định hướng kết hợp giữa dịch vụ làm đẹp và đào tạo chuyên môn, MIA Beauty & Academy hướng đến việc mang lại trải nghiệm chăm sóc sắc đẹp chỉn chu, đồng thời hỗ trợ học viên tiếp cận kiến thức và kỹ thuật thực hành trong lĩnh vực nối mi, uốn mi và tạo kiểu chân mày.

### 7.2 Bảng giá & dịch vụ
- **KHÔNG có bảng giá cụ thể.** Chi phí tùy thuộc kỹ thuật thực hiện, kiểu dáng mi, tình trạng mi và chương trình đào tạo học viên chọn.
- **Chính sách dịch vụ:** Khách hàng liên hệ trực tiếp để được tư vấn kiểu mi, chọn dịch vụ phù hợp. Học viên liên hệ để tìm hiểu chương trình học, thời gian và học phí.
- **Lưu ý (bắt buộc hiển thị gần khu vực dịch vụ/khóa học):** Giá dịch vụ và học phí có thể thay đổi tùy từng thời điểm. Khách hàng và học viên nên liên hệ trực tiếp để nhận thông tin chi tiết.

→ Trên web hiển thị **"Liên hệ để nhận báo giá"** / **"Liên hệ để nhận học phí"**, không hiển thị con số.

### 7.3 Địa chỉ & liên hệ
- Địa chỉ tham khảo: 4/4 Trần Khắc Chân, Phường Tân Định, TP. Hồ Chí Minh.
- Hotline tham khảo: 0362 625 106.
- Fanpage: MIA Beauty & Academy.
- Khu vực phục vụ: TP. Hồ Chí Minh.

### 7.4 Giờ mở cửa
- Thời gian hoạt động: **Chưa xác minh**.
- Ngày hoạt động: **Cần xác nhận trực tiếp với cơ sở**.
- Hình thức đặt lịch: Liên hệ qua **hotline** hoặc **Fanpage** để được tư vấn và đặt lịch.

→ Trên web: hiển thị "Vui lòng liên hệ hotline/Zalo để xác nhận giờ hẹn" thay vì giờ cụ thể.

---

## 8. Tư liệu hình ảnh

| Loại | Link | Nội dung |
|---|---|---|
| Logo (file chỉ định trong phiếu) | https://drive.google.com/file/d/1SG2pPl1EuS7i6OXL1tL_1mzGdnsU53l4/view?usp=sharing | Logo chính thức |
| Thư mục tư liệu | https://drive.google.com/drive/folders/1kfI9ZYs3zDS6i7fQegbF3bbH94nmq8pw?usp=sharing | Gồm các thư mục con dưới đây |
| └ `logo/` | https://drive.google.com/drive/folders/1CtbsNK5Woliw5WOMlF2O1WilQrbA4FsG | 1 ảnh `.jpg` |
| └ `hinhAnh/` | https://drive.google.com/drive/folders/1zwzOi_maGw9YscbKYfKaxsTyAOSEX0av | ~224 ảnh `.jpg` (tên dạng `số_id.jpg`) |
| └ `video/` | https://drive.google.com/drive/folders/15NxNFvLwxkFdEReb6RlkYkYDucv00xRE | 28 video `.mp4` |
| └ Doc nội dung | (xem mục 7) | |

Hiện trạng repo: chỉ có `public/images/temp-logo.png` (logo tạm). Phải thay bằng logo thật từ Drive.

---

## 9. Thiết kế — màu sắc & phong cách

### 9.1 Yêu cầu từ phiếu
- **Màu chủ đạo:** trắng, be, nâu nhạt, xanh olive nhẹ.
- **Phong cách:** *Modern Beauty Academy* — tối giản, tinh tế, chuyên nghiệp; **kết hợp hình ảnh dịch vụ và đào tạo**.

### 9.2 Bảng màu chuẩn (design tokens — chỉ dùng các màu này)

| Token | Hex | Dùng cho |
|---|---|---|
| `ivory` | `#FFFDF9` | Nền chính (trắng ấm) |
| `cream` | `#F7F2EA` | Nền section xen kẽ |
| `beige` | `#EFE8DC` | Viền, khối nhấn nhẹ (đang dùng ở `globals.css`) |
| `sand` | `#D9C8B4` | Đường kẻ trang trí, badge |
| `taupe` | `#B08F74` | Nâu nhạt — icon, chi tiết nhấn |
| `brown` | `#7A5C48` | Tiêu đề phụ, link hover |
| `espresso` | `#3E3027` | Chữ chính (tương phản AA trên nền sáng) |
| `olive-soft` | `#C9CFB4` | Nền nhấn olive nhạt |
| `olive` | `#8A9470` | Chi tiết olive, icon |
| `olive-deep` | `#5F6B47` | Nút CTA chính (chữ trắng, đạt AA) |
| `olive-mist` | `#EEEFE3` | *Phái sinh:* `olive-soft` 30% trên nền ivory — nền section Đào tạo |
| `olive-ink` | `#4E5839` | *Phái sinh:* trạng thái hover/active của nút `olive-deep` |

- Website **luôn ở chế độ sáng** (không dark mode) để giữ nhận diện thương hiệu.
- Không dùng màu bão hòa mạnh (hồng neon, đỏ, xanh dương...), không gradient sặc sỡ.

### 9.3 Typography
- Font phải hỗ trợ **tiếng Việt** (subset `vietnamese`).
- Đề xuất: tiêu đề **Cormorant Garamond** hoặc **Playfair Display** (serif sang trọng); nội dung **Be Vietnam Pro** (sans-serif dễ đọc). Tải qua `next/font/google`.

### 9.4 Cảm giác thị giác
- Nhiều khoảng trắng, bố cục thoáng, ảnh lớn chất lượng cao.
- Bo góc mềm, đường kẻ mảnh, hiệu ứng nhẹ (reveal khi cuộn — đã có sẵn `data-reveal` trong `globals.css`).
- Tôn trọng `prefers-reduced-motion`.

---

## 10. Ràng buộc nội dung & điều cấm

Vì khách ghi "Không biết" ở mục điều cần tránh, áp dụng mặc định sau:

1. **Không bịa thông tin:** không tự tạo giá, học phí, giờ mở cửa, số học viên, số khách hàng, chứng chỉ, giải thưởng, tên chuyên viên, đánh giá/feedback giả, cam kết kết quả.
2. **Không cam kết y khoa / tuyệt đối** ("100% an toàn", "vĩnh viễn", "không đau"...).
3. Nội dung chưa có nguồn → dùng placeholder có đánh dấu `TODO(content):` trong code và liệt kê ở mục 11.
4. Chỉ dùng hình ảnh từ Drive của khách; nếu bắt buộc dùng ảnh tạm thì đánh dấu `TODO(asset):`.
5. Thông tin "tham khảo"/"chưa xác minh" (địa chỉ, giờ mở cửa) phải được hiển thị theo cách không khẳng định sai.

---

## 11. Câu hỏi mở / cần xác nhận với khách (qua Sale)

| # | Câu hỏi | Mặc định cho bản demo |
|---|---|---|
| Q1 | Giờ mở cửa & ngày hoạt động? | Hiển thị "Liên hệ để xác nhận giờ hẹn" |
| Q2 | Địa chỉ 4/4 Trần Khắc Chân có chính xác? | Dùng địa chỉ này + nhãn bản đồ |
| Q3 | Tên người liên hệ? | Không hiển thị |
| Q4 | Bảng giá / học phí có muốn công khai? | Không hiển thị giá |
| Q5 | Fanpage URL `MaiAnhLashes` có phải trang chính thức của MIA? | Dùng link trong phiếu |
| Q6 | Form đặt lịch / đăng ký học gửi dữ liệu về đâu (Email, Google Sheet, Zalo OA...)? | Demo: validate + báo thành công, không lưu (xem 13.3) |
| Q7 | Thời lượng, lịch khai giảng, nội dung chi tiết từng khóa học? | Mô tả chung + "Liên hệ để nhận lộ trình" |
| Q8 | Danh mục dụng cụ mi/nail cụ thể, có bán online không? | Chỉ giới thiệu, không giỏ hàng |
| Q9 | Hạn giao demo? | **Sale ghi hạn** |

---

## 12. Nhật ký thay đổi yêu cầu

| Ngày | Thay đổi | Nguồn / người yêu cầu |
|---|---|---|
| 01/12/2026 | Khởi tạo tài liệu từ Phiếu Dev 85 + Google Doc + Drive | Phiếu Dev 85 (Sale: Quang Thuận) |
| 01/12/2026 | Thêm đặc tả giao diện landing (mục 15): spacing, nền luân phiên, bố cục từng section, chọn ảnh; thêm token phái sinh `olive-mist`, `olive-ink` | Mô tả giao diện do người dùng cung cấp |

---

## 13. Đặc tả chức năng (đề xuất triển khai cho demo)

### 13.1 Cấu trúc trang (one-page landing, điều hướng bằng anchor)

| Thứ tự | Section | `id` | Nội dung chính |
|---|---|---|---|
| 1 | Header (sticky) | — | Logo, menu anchor, nút **Đặt lịch** + **Đăng ký học** |
| 2 | Hero | `trang-chu` | Tên thương hiệu, thông điệp "làm đẹp + đào tạo", 2 CTA cho 2 nhóm khách |
| 3 | Giới thiệu | `gioi-thieu` | Nội dung 7.1, mốc từ 2015 |
| 4 | Dịch vụ | `dich-vu` | 5 nhóm ở mục 5, ghi chú giá ở 7.2 |
| 5 | Học viện / Đào tạo | `dao-tao` | Các khóa học, USP 2–5, CTA đăng ký |
| 6 | Vì sao chọn MIA | `vi-sao` | USP mục 6 |
| 7 | Thư viện ảnh / video | `thu-vien` | Ảnh + video từ Drive, lightbox (đã có class `.lightbox-fade`) |
| 8 | Đặt lịch | `dat-lich` | Form 13.2.A |
| 9 | Tuyển học viên | `tuyen-hoc-vien` | Form 13.2.B |
| 10 | Liên hệ | `lien-he` | Địa chỉ, hotline, Zalo, Fanpage, bản đồ Google Maps, ghi chú giờ mở cửa |
| 11 | Footer | — | Tên, thông tin liên hệ, link Facebook, © năm |
| — | Nút nổi | — | Gọi điện + Zalo (góc phải dưới, mobile & desktop) |

### 13.2 Form

**A. Đặt lịch (`dat-lich`)**

| Trường | Bắt buộc | Kiểu / Ràng buộc |
|---|---|---|
| Họ và tên | ✔ | 2–60 ký tự |
| Số điện thoại / Zalo | ✔ | SĐT Việt Nam: `^(0|\+84)(3|5|7|8|9)\d{8}$` |
| Dịch vụ | ✔ | Select — danh sách chuẩn mục 5 |
| Ngày mong muốn | ✔ | Không chọn ngày quá khứ |
| Khung giờ mong muốn | ✔ | Sáng / Chiều / Tối (vì giờ mở cửa chưa xác minh) |
| Ghi chú | ✖ | ≤ 500 ký tự |

Thông báo sau khi gửi: *"MIA Beauty & Academy đã nhận yêu cầu. Chúng tôi sẽ liên hệ để xác nhận lịch hẹn."*

**B. Tuyển học viên (`tuyen-hoc-vien`)**

| Trường | Bắt buộc | Kiểu / Ràng buộc |
|---|---|---|
| Họ và tên | ✔ | 2–60 ký tự |
| Số điện thoại / Zalo | ✔ | Như trên |
| Khóa học quan tâm | ✔ | Select — danh sách chuẩn mục 5 |
| Trình độ hiện tại | ✔ | Người mới bắt đầu / Đã có nghề, muốn nâng cao |
| Ngôn ngữ học | ✖ | Tiếng Việt / Tiếng Anh |
| Thời gian có thể học | ✖ | Text ngắn |
| Ghi chú | ✖ | ≤ 500 ký tự |

Thông báo sau khi gửi: *"Cảm ơn bạn đã quan tâm! MIA Beauty & Academy sẽ liên hệ tư vấn lộ trình và học phí."*

### 13.3 Xử lý dữ liệu form
- Validate cả phía client (antd Form) **và** phía server (Server Action).
- Bản demo: Server Action validate rồi trả kết quả thành công, **không lưu trữ**; đánh dấu `TODO(integration):` chỗ gửi dữ liệu (chờ Q6).
- Không đưa API key / bí mật vào code client.

### 13.4 Phi chức năng
- **Responsive**: mobile-first, kiểm tra tại 360px, 768px, 1280px; không cuộn ngang.
- **Hiệu năng**: ảnh qua `next/image`, định dạng WebP/AVIF, lazy-load; video không autoplay có tiếng, có ảnh poster.
- **SEO**: `<html lang="vi">`, metadata title/description tiếng Việt, Open Graph dùng logo/ảnh thật, JSON-LD `BeautySalon` (chỉ chứa dữ liệu đã có nguồn).
- **Accessibility**: tương phản WCAG AA, `alt` mô tả tiếng Việt, form có label, điều hướng bàn phím được.

---

## 14. Tiêu chí nghiệm thu (Definition of Done cho demo)

- [ ] Đủ 11 section ở 13.1, đúng thứ tự (hoặc thay đổi đã ghi ở mục 12).
- [ ] Đủ 5 nhóm dịch vụ (mục 5) và 5 USP (mục 6), nội dung khớp nguồn.
- [ ] 2 form hoạt động, validate đúng, có thông báo thành công/lỗi tiếng Việt.
- [ ] Hotline, Zalo, Fanpage, bản đồ bấm được, đúng số `0362625106`.
- [ ] Logo thật, ảnh/video từ Drive; không còn `temp-logo.png`, không còn chữ "Booking Homestay"/nội dung mẫu create-next-app.
- [ ] Chỉ dùng bảng màu mục 9.2; font hiển thị đúng dấu tiếng Việt.
- [ ] Không có thông tin bịa (giá, giờ, đánh giá, số liệu).
- [ ] `npm run lint` và `npm run build` chạy sạch, không lỗi.
- [ ] Hiển thị tốt trên mobile và desktop.

---

## 15. Đặc tả giao diện landing page (đã duyệt 01/12/2026)

### 15.1 Spacing & nhịp điệu
- Padding dọc section: Desktop 104–128px, Mobile 64–80px (chi tiết bảng 15.3).
- Tiêu đề section → nội dung: 44–56px Desktop, 32px Mobile.
- Gap thẻ/lưới: 28–32px Desktop, 16–20px Mobile; thẻ bo góc 16px, viền `1px solid #EFE8DC`.
- Mỗi tiêu đề chính có thanh kẻ `sand` dài 64px ngay bên dưới.
- Đoạn văn tối đa 560–640px (≈10–13 từ/dòng).
- **Không để 1 chữ đơn lẻ rớt xuống dòng cuối** (desktop/tablet/mobile): nối 2 chữ cuối bằng NBSP (`lib/text.ts`) + `text-wrap: pretty/balance`.
- **Không có khoảng trống thừa trên màn hình lớn**: container co giãn theo rem, tăng cỡ chữ gốc ở ≥1920px.

### 15.2 Bộ ảnh (từ `public/images/library`, đã xử lý vào `public/images/site/`)
| Ảnh gốc | Dùng cho |
|---|---|
| `main-logo.jpg` | Tách nền → `logo-espresso.png` (header), `logo-ivory.png` (footer) |
| 135 | Ảnh chính Hero (đã tăng sáng nhẹ) |
| 223 | Ảnh phụ Hero (kết quả nối mi) |
| 118, 43 | Giới thiệu (nhận diện thương hiệu, học viên) — **không** trích mệnh giá voucher |
| 224, 128, 124, 133, 151 | 5 thẻ dịch vụ |
| 136 | Học viện (slide tiếng Anh → minh chứng song ngữ) |
| 137 | Vì sao chọn MIA |
| 167, 41 | Form Đặt lịch, Form Tuyển học viên |
| 215, 1, … | Thư viện (tab Nối mi & Chân mày / Trước-Sau / Lớp học / Video) |
| Video Drive 21, 11, 18, 10 | Tab Video (`public/videos/`, đã nén + poster) |

### 15.3 Bảng section
| # | Section | Tiêu đề | Nội dung | Padding PC / Mobile | Nền |
|---|---|---|---|---|---|
| 1 | Hero `#trang-chu` | 8–12 từ | 22–30 từ | vừa 1 màn hình | ivory |
| 2 | Giới thiệu `#gioi-thieu` | 5–8 từ | 55–70 từ | 112 / 64 | cream |
| 3 | Dịch vụ `#dich-vu` | 5–8 từ | 15–22 từ/thẻ + lưu ý giá | 120 / 72 | ivory |
| 4 | Đào tạo `#dao-tao` | 6–10 từ | 18–25 từ/khóa + lưu ý | 120 / 72 | olive-mist |
| 5 | Vì sao `#vi-sao` | 5–8 từ | 12–16 từ/USP | 104 / 64 | ivory |
| 6 | Thư viện `#thu-vien` | 5–8 từ | 12–18 từ + tab lọc | 112 / 72 | cream |
| 7 | Đặt lịch `#dat-lich` | 5–8 từ | 15–20 từ | 112 / 72 | ivory |
| 8 | Tuyển học viên `#tuyen-hoc-vien` | 5–8 từ | 15–20 từ | 112 / 72 | cream |
| 9 | Liên hệ `#lien-he` | 5–8 từ | NAP + lưu ý giờ | 104 / 64 | ivory |
| 10 | Footer | Tên thương hiệu | 25–35 từ | 64 / 48 | espresso |

### 15.4 Bố cục
- **Header sticky**: logo trái · menu anchor giữa · nút "Đặt lịch" (olive-deep, chữ trắng) + "Đăng ký học" (viền brown, chữ espresso) bên phải. Nút nổi góc phải dưới: Gọi điện + Zalo.
- **Hero**: 2 cột 6:6; trái: badge "Since 2015 · TP. Hồ Chí Minh", tiêu đề serif lớn, mô tả, 2 CTA "Đặt lịch làm đẹp" / "Tìm hiểu khóa học"; phải: ảnh 135 bo vòm lớn, ảnh 223 chồng góc dưới.
- **Dịch vụ**: Bento 5 thẻ (3 trên, 2 dưới), nhãn "Liên hệ để nhận báo giá", nút "Đặt dịch vụ này" điền sẵn dịch vụ vào form; hộp lưu ý giá ở chân section.
- **Đào tạo**: nền olive nhạt; 3 khóa + nhãn "Liên hệ để nhận học phí" | ảnh 136.
- **Vì sao**: 5 thẻ ngang đánh số 01–05 + ảnh 137.
- **Thư viện**: tab lọc + lightbox; video tắt tiếng mặc định, có poster.
- **2 form tách biệt** (ivory → cream) rồi **Liên hệ** (địa chỉ tham khảo, lưu ý giờ, bản đồ nhúng).
