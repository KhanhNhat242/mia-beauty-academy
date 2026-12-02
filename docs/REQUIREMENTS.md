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

→ Trên web hiển thị **"Liên hệ để nhận báo giá"** / **"Liên hệ để nhận học phí"** (khối khóa học dùng "Liên hệ để nhận thông tin học phí"), không hiển thị con số.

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

#### 9.2.1 Quy tắc dùng màu theo tương phản (WCAG AA — đã đo)

| Cặp màu | Tỷ lệ | Quy tắc |
|---|---|---|
| espresso trên ivory / cream | 12.48 / 11.37 | Chữ chính |
| brown trên ivory / cream | 5.99 / 5.46 | Chữ phụ, nhãn nhỏ, **icon mang nghĩa** |
| chữ trắng trên olive-deep | 5.71 | Nút CTA nền đặc |
| olive-deep trên ivory / cream | 5.62 / 5.12 | Chữ nhấn, nút viền, **icon mang nghĩa** |
| taupe trên ivory | 2.94 ✗ | **Không dùng cho chữ hay icon** — chỉ chấm/đường trang trí |
| olive trên ivory / cream | 3.16 / 2.88 ✗ | **Không dùng cho chữ hay icon** — icon dùng olive-deep |
| olive-deep trên olive-soft | 3.55 ✗ | Chữ trên nền olive-soft phải là **espresso** (7.89) |
| beige / sand trên ivory | 1.20 / 1.61 | Chỉ đường kẻ trang trí. **Viền ô input dùng brown 1px** (≥ 3:1) |

- Chữ nhỏ trên nền sáng dùng độ mờ tối thiểu `espresso/75` (≥ 4.5:1).
- Màu bôi đen chữ (`::selection`): nền `olive-deep` + chữ trắng; riêng khối nền `olive-deep` dùng nền `espresso` + chữ `ivory` (không trùng màu nền).
- Không thêm token màu mới cho các quy tắc này.

### 9.3 Typography
- Font phải hỗ trợ **tiếng Việt** (subset `vietnamese`).
- Đang dùng: Cormorant Garamond **bản variable** (trục wght 300–700, cần cho hiệu ứng AnimatedText ở Hero) + Be Vietnam Pro.
- Đề xuất: tiêu đề **Cormorant Garamond** hoặc **Playfair Display** (serif sang trọng); nội dung **Be Vietnam Pro** (sans-serif dễ đọc). Tải qua `next/font/google`.

### 9.4 Cảm giác thị giác
- Nhiều khoảng trắng, bố cục thoáng, ảnh lớn chất lượng cao.
- Bo góc mềm, đường kẻ mảnh, hiệu ứng nhẹ (reveal khi cuộn — đã có sẵn `data-reveal` trong `globals.css`).
- Tôn trọng `prefers-reduced-motion`.
- **Không dùng trang trí kiểu "AI slop"** (rà soát 01/12/2026): chữ xoay vòng, đốm màu mờ (blur), nền kính mờ (glassmorphism), viền lệch giả chiều sâu, họa tiết bay lơ lửng, icon lấp lánh, nút nhấp nháy (ping), thẻ nổi lên + đổ bóng khi hover, bóng màu dưới nút, eyebrow viết hoa giãn chữ, chỉ báo "cuộn chuột". Phân cấp bằng lưới, đường kẻ mảnh, cỡ chữ và khoảng trắng.
- Tiêu đề section (Swiss): đường kẻ `sand` 1px trên cùng → số thứ tự + tên section (chữ thường) → tiêu đề serif → thanh `sand` 64px; căn trái; section rộng thì đoạn dẫn nằm cột phải.

---

### 9.5 Phong cách thiết kế áp dụng (đối chiếu styles.csv)

| Mức | Style | Áp dụng |
|---|---|---|
| Chính — Beauty | **Nature Distilled** (61) | Không khí tổng thể: nền ivory/cream, nâu & olive dịu, chuyển động ease-out chậm. Đảm nhận Hero, Giới thiệu. Không dùng terracotta, grain/texture |
| Chính — Academy | **Swiss Modernism 2.0** (50) | Lưới rõ, thứ bậc chữ chặt, số thứ tự section (01–07), một màu CTA (olive-deep). Đảm nhận Dịch vụ, Đào tạo, Vì sao, Thư viện, Form, Liên hệ |
| Bổ trợ | Hero-Centric (20) | Hero 1 màn hình, ảnh thật, 2 CTA song song "Đặt lịch làm đẹp" / "Đăng ký học" |
| Bổ trợ | Storytelling nhẹ (27) | Chỉ section Đào tạo: lộ trình "Người mới → Thực hành mẫu thật → Nâng cao tay nghề" + ảnh & video lớp học. Chỉ dùng `data-reveal`, **không parallax** |
| Bổ trợ | Bento Box Grid (39) | *Vì sao chọn MIA chuyển sang cụm ảnh hình thoi + 3 lý do (01/12/2026)*. *Dịch vụ chuyển sang bánh xe ảnh theo cuộn (01/12/2026, mục 15.4)* |
| Bổ trợ | Micro-interactions (16) | Form: kiểm SĐT khi rời ô, chặn ngày quá khứ, thông báo "Đã chọn…" khi điền sẵn, tab trượt; lightbox; nút nổi Gọi/Zalo |
| Nền tảng | Accessible & Ethical (8) | Label form, focus rõ, vùng chạm ≥ 44px, `prefers-reduced-motion` |

**Tránh:** Claymorphism, Sketch Hand-Drawn, Kinetic Typography, Interactive Product Demo, Skeuomorphism, Exaggerated Minimalism, Minimalist Monochrome, Soft UI Evolution, Organic Biophilic.

### 9.6 Quy tắc CTA hai luồng khách
- Section về **dịch vụ** kết thúc bằng nút **"Đặt lịch"** — olive-deep nền đặc, chữ trắng.
- Section về **đào tạo** kết thúc bằng nút **"Đăng ký học"** — dạng viền.
- **Header hiển thị cả hai nút** (kể cả mobile) — **ngoại lệ (01/12/2026, yêu cầu người dùng):** khi đang ở trong Hero, header trong suốt hòa vào Hero, ẩn 2 nút (Hero đã có sẵn 2 CTA), menu dồn sang phải trong viên nền ivory; cuộn qua Hero thì chuyển về nền ivory + 2 nút, có animation.
- Trong thẻ: dịch vụ dùng nút đặc, khóa học dùng nút/link viền — không trộn kiểu, để học viên không bị dẫn nhầm sang form đặt lịch và ngược lại.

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
| Q10 | MIA có phân phối/được phép dùng ảnh sản phẩm KIKO Milano (kẹp bấm mi) trên website? | Demo: dùng ảnh người dùng cung cấp, đánh dấu `TODO(asset)` |

---

## 12. Nhật ký thay đổi yêu cầu

| Ngày | Thay đổi | Nguồn / người yêu cầu |
|---|---|---|
| 01/12/2026 | Khởi tạo tài liệu từ Phiếu Dev 85 + Google Doc + Drive | Phiếu Dev 85 (Sale: Quang Thuận) |
| 01/12/2026 | Áp phong cách mục 9.5 (Nature Distilled + Swiss Modernism 2.0, Bento, Storytelling, Micro-interactions); thêm quy tắc màu 9.2.1 và quy tắc CTA 9.6 | Phân tích styles.csv do người dùng cung cấp |
| 01/12/2026 | Gộp section Đặt lịch + Tuyển học viên thành 1 section có 2 tab; Liên hệ đổi nền sang cream | Yêu cầu người dùng |
| 01/12/2026 | Thêm đặc tả giao diện landing (mục 15): spacing, nền luân phiên, bố cục từng section, chọn ảnh; thêm token phái sinh `olive-mist`, `olive-ink` | Mô tả giao diện do người dùng cung cấp |
| 01/12/2026 | Rà soát "AI slop" toàn bộ section theo mục 9.5: bỏ trang trí thừa (mục 9.4), tiêu đề section kiểu Swiss căn trái, lộ trình/khóa học/liên hệ dạng danh sách kẻ mảnh, bỏ hiệu ứng nổi khi hover | Yêu cầu người dùng |
| 01/12/2026 | Làm lại section Dịch vụ: bánh xe ảnh quay theo cuộn (sticky) + nội dung bên trái đổi theo; thay Bento (mục 9.5 cho Dịch vụ) | Yêu cầu người dùng |
| 01/12/2026 | Đoạn mô tả Hero: thay GradientText bằng ShinyText (React Bits, copy mã nguồn) — chữ espresso, dải sáng brown lướt qua (đỉnh dải ≈ 3.6:1 trên vùng hẹp, phần còn lại 7.89:1), không glow | Yêu cầu người dùng |
| 01/12/2026 | Tên thương hiệu Hero: "MIA" cùng cỡ với "Beauty & Academy" (3 dòng), hiệu ứng AnimatedText — độ đậm từng chữ cái "thở" 400↔700 theo làn sóng; Cormorant Garamond chuyển sang bản variable (wght 300–700) | Yêu cầu người dùng |
| 01/12/2026 | Đoạn mô tả Hero dùng hiệu ứng GradientText (React Bits, copy mã nguồn — không thêm thư viện): gradient chậm espresso ↔ olive-ink (cả hai ≥ 4.5:1 trên olive-soft), không glow | Yêu cầu người dùng |
| 01/12/2026 | Header: trong phạm vi Hero thì trong suốt, ẩn 2 nút, menu dồn phải; rời Hero thì về như cũ kèm animation (ngoại lệ mục 9.6) | Yêu cầu người dùng |
| 01/12/2026 | Hero: ảnh sản phẩm căn giữa chiều dọc (desktop), thêm hiệu ứng bồng bềnh + trôi theo chuột | Yêu cầu người dùng |
| 01/12/2026 | Hero: thay ảnh biển hiệu giữa bằng ảnh hộp kẹp bấm mi, tỉ lệ & vị trí theo ảnh mẫu (đứng ở đáy, cao ≈ 78%, tâm trên đường ranh) | Yêu cầu người dùng |
| 01/12/2026 | Làm lại bố cục Hero (chia đôi, tên thương hiệu cỡ lớn, ảnh biển hiệu giữa) và Giới thiệu (tiêu đề lớn "Về MIA" đè lên ảnh vòm đáy, ảnh học viên phía trước, 2 đoạn văn bên phải) theo ảnh tham khảo | Yêu cầu người dùng |
| 01/12/2026 | Rà soát lượt 2: bố cục ảnh vòm + ảnh chồng chỉ dùng ở Hero (Giới thiệu: cặp ảnh so le; Đào tạo: ảnh + hàng video riêng); mũi tên chỉ dùng cho link chữ; bỏ hàng USP lặp ở Hero | Yêu cầu người dùng |
| 01/12/2026 | Thư viện: bỏ đoạn dẫn, tiêu đề + tab căn giữa (ngoại lệ quy tắc "tiêu đề căn trái"); tab "Tất cả" dạng cụm 7 ô hình thoi; tab Video giữ lưới cũ; các tab còn lại dạng bộ bài xòe (Fan Deck, copy mã nguồn — không thêm thư viện) | Yêu cầu người dùng |
| 01/12/2026 | Đào tạo: lộ trình học làm lại dạng infographic đường cong (theo ảnh mẫu người dùng gửi), thanh tiến trình chạy tới chặng khi hover | Yêu cầu người dùng |
| 01/12/2026 | Đào tạo: danh sách khóa học đổi thành vòm 3 ô ảnh quanh ảnh lớp học, hover ô nào hiện nội dung khóa đó đè lên ảnh giữa; Thư viện: tab Video về lại lưới ô vuông | Yêu cầu người dùng |
| 01/12/2026 | Đào tạo: desktop căn giữa toàn bộ nội dung (tiêu đề, lộ trình, vòm khóa học, CTA) trong 1 cột ≤ 60rem, bỏ cột phải; mobile giữ căn trái (ngoại lệ quy tắc tiêu đề căn trái) | Yêu cầu người dùng |
| 01/12/2026 | Vì sao chọn MIA: rút còn 3 lý do (USP 1–3), bố cục cụm ảnh hình thoi theo ảnh mẫu; ảnh nhỏ đen trắng, hover lý do thì ảnh tương ứng về màu gốc; bỏ Bento | Yêu cầu người dùng |
| 01/12/2026 | Đào tạo: phần tiêu đề + lộ trình làm lại thành khối chia đôi (trái espresso, phải 3 thẻ chặng + vòng tròn ảnh) theo ảnh mẫu, thay infographic đường cong | Yêu cầu người dùng |
| 01/12/2026 | Thư viện, tab Video: ô cao hơn (9:16) + xem trước 5 giây khi hover | Yêu cầu người dùng |
| 02/12/2026 | Dịch vụ, bản mobile: mỗi dịch vụ chỉ còn ảnh + số thứ tự + tên + mô tả (bỏ tag, nút và nhãn giá; chân section vẫn có lưu ý giá + nút "Đặt lịch") | Yêu cầu người dùng |
| 02/12/2026 | Header: khi mở menu mobile/tablet thì ẩn 2 nút "Đặt lịch" / "Đăng ký học" trên dòng logo (menu đã có 2 nút riêng) | Yêu cầu người dùng |
| 02/12/2026 | Thư viện, tab "Tất cả": nút "Xem thêm (n)" mở lightbox tại ảnh thứ 8 để xem tiếp bằng ← → (bỏ kiểu bung thêm cụm ảnh và nút "Thu gọn") | Yêu cầu người dùng |
| 02/12/2026 | Hero: desktop cao bằng màn hình nhưng tối đa 60rem (960px) để màn hình lớn không kéo Hero dài thêm | Yêu cầu người dùng |
| 02/12/2026 | Dịch vụ: đảo bên — bánh xe sang phải (tâm ở mép phải, ô đang xem ở vị trí 9 giờ, quay theo chiều kim đồng hồ), cột nội dung sang trái | Yêu cầu người dùng |
| 02/12/2026 | Dịch vụ: làm lại theo mã bố cục mẫu — nửa bánh xe 5 ô quạt (tâm ở mép trái) + cột nội dung bên phải (tiêu đề, dịch vụ đang xem, thanh tiến độ); giữ hành vi cuộn nhẹ là chuyển dịch vụ; ảnh dọc riêng cho bánh xe | Yêu cầu người dùng |
| 02/12/2026 | Đặt lịch: ảnh minh họa bên phải áp hiệu ứng ProfileCard (React Bits) — nghiêng 3D, parallax, glare, foil tông olive/sand; bỏ footer/nút Contact và thư viện @hugeicons | Yêu cầu người dùng |
| 02/12/2026 | Đào tạo: bỏ cụm vòm 3 ô ảnh khóa học phía dưới; 3 thẻ "Chặng" bên phải khối chia đôi thay bằng nội dung 3 khóa học (tên, mô tả, nhãn học phí, nút "Đăng ký khóa này") | Yêu cầu người dùng |
| 02/12/2026 | Dịch vụ: bánh xe theo đúng tỉ lệ ảnh mẫu — lát 90°, tâm trên mép trên 0.157R → 1 lát chính + ~nửa lát mỗi bên; cuộn nhẹ (≈12% quãng) là bánh xe tự quay hẳn sang dịch vụ kế; ảnh 3 dịch vụ đầu thay bằng dải mắt cắt từ ảnh thư viện 10 / 57 / 15 | Yêu cầu người dùng |
| 02/12/2026 | Dịch vụ: phóng to lát ảnh bánh xe (lát 60°, bán kính tới 96% chiều cao khung nhìn / 50vw); lát phụ làm mờ nhẹ (blur), lát đang chọn giữ màu gốc | Yêu cầu người dùng |
| 02/12/2026 | Dịch vụ: làm lại bánh xe theo ảnh mẫu — tâm ở giữa mép trên, lát ảnh xếp vòng phía dưới, nội dung trong đĩa tròn ở tâm; cuộn thì bánh xe quay từ phải sang trái và đổi dịch vụ | Yêu cầu người dùng |
| 02/12/2026 | Checkbox đồng ý ở 2 form: rút gọn còn "Tôi đồng ý để MIA liên hệ {xác nhận lịch / tư vấn khóa học}; thông tin được bảo mật." để không xuống dòng | Yêu cầu người dùng |
| 02/12/2026 | Form Tuyển học viên, trường "Trình độ hiện tại": đổi lựa chọn "Đã có nghề, muốn nâng cao" thành "Đã có nền tảng, muốn nâng cao" (bản rút gọn của "Đã có kiến thức cơ bản, muốn nâng cao trình độ") | Yêu cầu người dùng |
| 02/12/2026 | Form Đặt lịch + Tuyển học viên: thêm checkbox xác nhận đồng ý cung cấp thông tin (bắt buộc, validate client + server), bỏ dòng ghi chú "Thông tin của bạn chỉ dùng để MIA liên hệ tư vấn." vì trùng ý | Yêu cầu người dùng |
| 02/12/2026 | Footer: bỏ dòng khu vực "TP. Hồ Chí Minh" ở chân; dòng bản quyền căn giữa | Yêu cầu người dùng |
| 02/12/2026 | Footer: mục "Khám phá" chia 2 cột trên desktop (≥ 1024px), cột logo/mô tả thu từ 5 về 4/12 để nhường chỗ | Yêu cầu người dùng |
| 02/12/2026 | Thư viện, 4 tab phân loại (fan deck): bỏ thanh điều khiển ← n/N → và chữ mô tả dưới mỗi ảnh; mô tả chỉ hiện trong lightbox khi bấm mở ảnh (vẫn chuyển ảnh bằng vuốt/bấm ảnh/phím mũi tên) | Yêu cầu người dùng |
| 02/12/2026 | Vì sao chọn MIA: ảnh lớn mép phải chỉ phủ phần tam giác lộ ra, dùng bản cắt độ phân giải cao `why/giang-vien-giang-slide.webp` (ảnh thư viện 133, giảng viên đứng giảng cạnh slide tiếng Anh) để ảnh nét và giảng viên nằm giữa khung | Yêu cầu người dùng |
| 02/12/2026 | Vì sao chọn MIA, lý do "Song ngữ Việt – Anh": đổi ảnh minh họa sang `why/hoc-vien-quoc-te-thuc-hanh.webp` (cắt từ ô trên-phải ảnh ghép học viên quốc tế) để khung hình thoi giữ được chủ thể | Yêu cầu người dùng |
| 02/12/2026 | Vì sao chọn MIA: ảnh lớn ngoài cùng thành hình mũi tên trọn vẹn (hai cạnh chéo chạm mép phải), không còn bị cắt ngang ở đỉnh/đáy | Yêu cầu người dùng |
| 02/12/2026 | Đào tạo, các khóa học: bỏ dòng gợi ý "Rê chuột hoặc chạm…"; nhãn học phí đổi thành "Liên hệ để nhận thông tin học phí"; vòm ảnh desktop rộng hơn (tới 54rem, giới hạn theo chiều cao màn hình) | Yêu cầu người dùng |
| 02/12/2026 | Giới thiệu: 2 ảnh bên trái nổi bồng bềnh (ảnh nền nhấp nhô dọc, chữ ivory đứng yên; ảnh học viên lệch pha). Đào tạo: bỏ nhấn mặc định thẻ chặng 2 (chỉ nhấn khi hover); cột trái khối chia đôi rộng hơn, tiêu đề không bị vòng tròn ảnh đè | Yêu cầu người dùng |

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
| 8 | Đặt lịch & Đăng ký học | `dat-lich` (anchor phụ `tuyen-hoc-vien`) | 1 section, form có 2 tab: 13.2.A (Đặt lịch làm đẹp) / 13.2.B (Đăng ký khóa học) |
| 9 | Liên hệ | `lien-he` | Địa chỉ, hotline, Zalo, Fanpage, bản đồ Google Maps, ghi chú giờ mở cửa |
| 10 | Footer | — | Tên, thông tin liên hệ, link Facebook, © năm |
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
| Xác nhận đồng ý | ✔ | Checkbox: "Tôi đồng ý để MIA liên hệ xác nhận lịch; thông tin được bảo mật." (rút gọn 02/12/2026 để vừa 1 dòng) — chưa tick → "Bạn vui lòng tick xác nhận để gửi yêu cầu." |

Thông báo sau khi gửi: *"MIA Beauty & Academy đã nhận yêu cầu. Chúng tôi sẽ liên hệ để xác nhận lịch hẹn."*

**B. Tuyển học viên (`tuyen-hoc-vien`)**

| Trường | Bắt buộc | Kiểu / Ràng buộc |
|---|---|---|
| Họ và tên | ✔ | 2–60 ký tự |
| Số điện thoại / Zalo | ✔ | Như trên |
| Khóa học quan tâm | ✔ | Select — danh sách chuẩn mục 5 |
| Trình độ hiện tại | ✔ | Người mới bắt đầu / Đã có nền tảng, muốn nâng cao |
| Ngôn ngữ học | ✖ | Tiếng Việt / Tiếng Anh |
| Thời gian có thể học | ✖ | Text ngắn |
| Ghi chú | ✖ | ≤ 500 ký tự |
| Xác nhận đồng ý | ✔ | Checkbox như form A: "Tôi đồng ý để MIA liên hệ tư vấn khóa học; thông tin được bảo mật." |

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

- [ ] Đủ 10 section ở 13.1, đúng thứ tự (hoặc thay đổi đã ghi ở mục 12).
- [ ] Đủ 5 nhóm dịch vụ (mục 5) và 5 USP (mục 6) trên toàn trang (Vì sao: USP 1–3, Đào tạo: USP 4–5), nội dung khớp nguồn.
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
| `other-img/661097644…` | Ảnh nền nửa phải Hero → `site/hero/lop-hoc-thuc-hanh.webp` |
| Ảnh hộp kẹp bấm mi (người dùng gửi 01/12/2026, đã cắt sát hộp) | Ảnh sản phẩm giữa Hero → `site/hero/kep-bam-mi.webp`. ⚠ Có nhãn hiệu bên thứ ba (KIKO Milano) — chờ xác nhận quyền sử dụng (Q10) |
| 135, 43 | Giới thiệu (ảnh nền lớp học tông tối dưới tiêu đề lớn; ảnh học viên). Ảnh 118 (túi vải) chỉ còn dùng cho JSON-LD |
| 224, 128, 124, 133, 151 | 5 thẻ dịch vụ |
| 136 | Học viện (slide tiếng Anh → minh chứng song ngữ) |
| 137 | Vì sao chọn MIA |
| 167, 41 | Section Đặt lịch & Đăng ký học (ảnh đổi theo tab) |
| 215, 1, … | Thư viện (tab Nối mi & Chân mày / Trước-Sau / Lớp học / Video) |
| Video Drive 21, 11, 18, 10 | Tab Video (`public/videos/`, đã nén + poster) |

### 15.3 Bảng section
| # | Section | Tiêu đề | Nội dung | Padding PC / Mobile | Nền |
|---|---|---|---|---|---|
| 1 | Hero `#trang-chu` | 8–12 từ | 22–30 từ | vừa 1 màn hình, tối đa 60rem trên desktop lớn | ivory |
| 2 | Giới thiệu `#gioi-thieu` | 5–8 từ | 55–70 từ | 112 / 64 | cream |
| 3 | Dịch vụ `#dich-vu` | 5–8 từ | 15–22 từ/thẻ + lưu ý giá | 120 / 72 | ivory |
| 4 | Đào tạo `#dao-tao` | 6–10 từ | 18–25 từ/khóa + lưu ý | 120 / 72 | olive-mist |
| 5 | Vì sao `#vi-sao` | 5–8 từ | 12–16 từ/USP | 104 / 64 | ivory |
| 6 | Thư viện `#thu-vien` | 5–8 từ | 12–18 từ + tab lọc | 112 / 72 | cream |
| 7 | Đặt lịch & Đăng ký học `#dat-lich` | 5–8 từ | 15–20 từ | 112 / 72 | ivory |
| 8 | Liên hệ `#lien-he` | 5–8 từ | NAP + lưu ý giờ | 104 / 64 | cream |
| 9 | Footer | Tên thương hiệu | 25–35 từ | 64 / 48 | espresso |

### 15.4 Bố cục
- **Header sticky**: logo trái · menu anchor giữa · nút "Đặt lịch" (olive-deep, chữ trắng) + "Đăng ký học" (viền brown, chữ espresso) bên phải. Nút nổi góc phải dưới: Gọi điện + Zalo.
- **Hero** (cập nhật 01/12/2026, theo ảnh tham khảo người dùng gửi): chia đôi full-bleed. Nửa trái nền `olive-soft`, chữ espresso: khối chữ nhỏ trên cùng (thông điệp + mô tả), tên thương hiệu "MIA" nhỏ, rồi tên lớn xếp dòng "Beauty / & Academy" (h1 = "MIA Beauty & Academy") ở đáy, 2 CTA "Đặt lịch làm đẹp" (nền đặc) / "Đăng ký học" (viền). Nửa phải: ảnh lớp học thực tế phủ kín. Ảnh sản phẩm (hộp kẹp bấm mi) cao ≈ 72% chiều cao hero, căn giữa chiều dọc (desktop), tâm đặt đúng đường ranh giữa hai nửa; hiệu ứng bồng bềnh như nổi trên mặt nước (`.water-float`) và trôi nhẹ theo con trỏ chuột trong phạm vi hero (chỉ chuột thật; tắt khi `prefers-reduced-motion`). Mobile: khối chữ trên, ảnh dưới, sản phẩm đứng ở đáy ảnh, lệch trái.
- **Giới thiệu** (cập nhật 01/12/2026): tiêu đề serif rất lớn "Về MIA" đè lên ảnh nền dạng vòm đáy (phần chữ trên ảnh màu ivory); ảnh học viên phía trước lệch xuống, bo góc dưới phải; cột phải: câu dẫn "Làm đẹp chỉn chu, đào tạo tận tâm" + 2 đoạn văn + 2 mốc + link.
- **Dịch vụ** (cập nhật 02/12/2026, theo mã bố cục mẫu người dùng gửi): desktop — section cao nhiều màn hình, khung nhìn ghim (sticky). Phải: **nửa bánh xe** ảnh, tâm đặt sát mép phải màn hình (chỉ lộ nửa trái — đảo bên 02/12/2026); mỗi dịch vụ 1 ô quạt vành khuyên 72° (không lặp ảnh), ảnh luôn đứng thẳng, ô ở vị trí 9 giờ là dịch vụ đang xem (nét), các ô khác làm mờ nhẹ; trong nửa vòng tròn trống: số thứ tự "01 / 05". Trái: nhãn "02 Dịch vụ", tiêu đề, đoạn dẫn, rồi tên + mô tả + nút theo 9.6 + nhãn "Liên hệ để nhận báo giá/học phí" của dịch vụ đang xem và thanh tiến độ. Cuộn nhẹ (≈12% quãng) là bánh xe tự quay hẳn sang dịch vụ kế (ô kế tiếp đi từ dưới lên). Ảnh bánh xe là ảnh dọc riêng (`wheelImage`, chủ thể ở giữa). Mobile / `prefers-reduced-motion`: danh sách xếp dọc (ảnh + số thứ tự, tên, mô tả; không tag/nút/nhãn giá ở từng dịch vụ), chân danh sách có lưu ý giá + "Đặt lịch", không quay.
- **Đào tạo** (cập nhật 02/12/2026): khối chia đôi full-bleed — trái nền espresso (nhãn "03 MIA Academy", tiêu đề 2 dòng với dòng 2 màu olive-soft, đoạn dẫn); phải nền olive-mist: **3 thẻ khóa học** xếp dọc (icon + "Khóa 0x" + tên khóa + mô tả + nhãn "Liên hệ để nhận thông tin học phí" + nút viền "Đăng ký khóa này" điền sẵn khóa vào form Tuyển học viên), vòng tròn ảnh giảng viên kèm học viên đè lên đường ranh (desktop); mặc định không thẻ nào được nhấn, hover thẻ nào thì thẻ đó mới nhấn (nền olive-soft, vươn ra phải); cột trái rộng bằng cột phải và chừa lề phải đủ nửa vòng tròn để tiêu đề không bị đè; mobile xếp dọc, ẩn vòng tròn; tôn trọng reduced-motion. Bỏ thẻ "Chặng" lộ trình và cụm vòm 3 ô ảnh khóa học phía dưới (02/12/2026).
- **Vì sao** (cập nhật 01/12/2026, theo ảnh mẫu người dùng gửi): rút gọn còn **3 lý do** (USP 1–3: từ 2015 · làm đẹp kết hợp đào tạo · song ngữ Việt–Anh; USP 4–5 đã nêu ở Đào tạo). Trái: 3 lý do xếp so le, icon trong ô hình thoi viền mảnh. Phải: cụm 3 ảnh hình thoi bo góc (mỗi ảnh ứng với 1 lý do) + 1 ảnh hình thoi lớn (ảnh 137) bị mép phải màn hình cắt thành dạng tam giác. Mặc định 3 ảnh nhỏ đen trắng, hover lý do nào thì ảnh tương ứng về màu gốc; ảnh lớn luôn giữ màu gốc. Kết thúc bằng nút viền "Đăng ký học".
- **Thư viện** (cập nhật 01/12/2026): tiêu đề section + thanh tab căn giữa, không có đoạn dẫn. Tab "Tất cả": cụm 7 ô hình thoi theo ảnh mẫu (ô lớn giữa, mỗi bên 2 ô vừa + 1 ô nhỏ), hiển thị 1 cụm đầu; "Xem thêm (n)" mở lightbox tại ảnh thứ 8 để xem tiếp bằng ← → (cập nhật 02/12/2026); nếu tổng ảnh < 7 thì xếp 1 hàng lưới. Tab "Video": lưới ô dọc tỉ lệ 9:16, hover (chuột) phát xem trước 5 giây đầu (tắt tiếng, có thanh tiến trình, chỉ tải video khi hover, bỏ qua khi reduced-motion), bấm mở lightbox. Các tab Nối mi & Chân mày / Trước-Sau / Lớp học: hiệu ứng **bộ bài xòe (Fan Deck)** — lúc nghỉ ảnh xếp chồng, rê chuột/focus thì xòe thành hình quạt, ảnh đang trỏ nhấc lên; bấm ảnh bên dưới để đưa lên trên cùng, bấm ảnh trên cùng để mở lightbox; vuốt / phím mũi tên để chuyển ảnh (không có thanh ← n/N → và không có chữ dưới thẻ — mô tả chỉ hiện trong lightbox, cập nhật 02/12/2026); tắt chuyển động khi `prefers-reduced-motion`. Video tắt tiếng mặc định, có poster.
- **1 section Đặt lịch & Đăng ký học** (ivory): tab chuyển "Đặt lịch làm đẹp" / "Đăng ký khóa học" ngay đầu form; cột phải là ảnh minh họa đổi theo tab, mép trên/dưới thẳng hàng với khung form; ảnh có hiệu ứng thẻ 3D kiểu ProfileCard (React Bits, chép mã nguồn — không thêm thư viện): nghiêng theo chuột, ảnh trượt parallax, vệt sáng + ánh foil tông màu thương hiệu, "bắt sáng" 1 lần khi cuộn tới; tắt nghiêng/parallax khi `prefers-reduced-motion` (cập nhật 02/12/2026). Link tới `#tuyen-hoc-vien` và nút "Đăng ký khóa này" tự chuyển sang tab khóa học. Sau đó là **Liên hệ** (cream) (địa chỉ tham khảo, lưu ý giờ, bản đồ nhúng).
