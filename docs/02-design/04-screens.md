---
topic: Screens
status: draft
sources: [prior-screens, team-design-notes, 03-components, 01-direction, 06-journey-features, 02-personas, decision-log, 01-prd, 03-user-stories]
updated: 2026-12-04
---

# Screens

> **Từ viết tắt trong file:** **Snn / Ann / X01** = màn hình người dùng / quản trị (Admin) / trang lỗi · **F-Mn-nn** = tính năng GĐ1 · **JTBD-n** = việc người dùng cần làm · **US-nn** = user story GĐ3 · **BR-nn** = quy tắc nghiệp vụ · **C-…** = component · **POI** = địa điểm · **DG-n** = câu hỏi chờ PO của GĐ2 · **A-n** = giả định · **T-n** = mục mượn từ repo nhóm · **OG** = thẻ xem trước khi dán link. Đầy đủ: [bảng thuật ngữ](../00-process/glossary.md).

## TL;DR
- 21 màn hình: **17 MVP** (S01–S10, S13, A01–A05, X01) và 4 Sau MVP (S11, S12, S14, A06). Giữ nguyên ID của bản nháp 14/11.
- So với bản nháp: **S04 đánh giá** và **S10 trang chia sẻ** vào MVP [DEC: D0.3 (sửa)] [DEC: D-MVP-slice]; **khối bình luận** thêm vào S07 và S10; **bản đồ** trong S07, S04 chuyển Sau MVP (M8); bỏ "Nhân bản" và "Sao chép vào tài khoản" khỏi MVP.
- Mọi màn MVP có chữ nguyên văn cho tiêu đề, nút chính, empty và lỗi. Các chỗ `[chữ: chờ GĐ2]` trong user story GĐ3 có chữ ở đây.
- Bình luận: chỉ người đã đăng nhập mới viết [DEC: D-comment], PO chốt 04/12/2026 (trả lời DG-1, G-6).

## Tổng quan

| ID | Màn hình | Route | Module | Tính năng | User story | Quyền | Phạm vi |
|---|---|---|---|---|---|---|---|
| S01 | Trang chủ | `/` | M2, M3 | F-M3-01 | US-13 | Công khai | MVP |
| S02 | Đăng nhập / Đăng ký / Quên mật khẩu | `/login`, `/register`, `/forgot-password` | M1 | F-M1-01, F-M1-02 | US-04, US-05 | Khách | MVP |
| S03 | Khám phá | `/explore`, `/explore/:destinationSlug` | M2 | F-M2-01 | US-11 | Công khai | MVP |
| S04 | Chi tiết địa điểm + đánh giá | `/places/:poiId` | M2, M4, M7 | F-M2-02, F-M4-01, F-M4-02, F-M7-02 | US-12, US-21, US-25, US-26 | Công khai; viết đánh giá, thêm vào chuyến cần đăng nhập | MVP |
| S05 | Tạo chuyến đi (wizard 4 bước) | `/trips/new` | M3 | F-M3-01 | US-13 | Đăng nhập | MVP |
| S06 | Đang tạo lịch trình | `/trips/new` (bước chờ) | M3 | F-M3-02 | US-14 | Đăng nhập | MVP |
| S07 | Chi tiết chuyến đi | `/trips/:tripId` | M3, M7, M10* | F-M3-02…06, F-M7-03, F-M10-01 | US-14…18, US-22, US-23 | Chủ chuyến | MVP |
| S08 | Chỉnh sửa lịch trình | `/trips/:tripId?mode=edit` | M7 | F-M7-02 | US-20 | Chủ chuyến | MVP |
| S09 | Chuyến đi của tôi | `/trips` | M7 | F-M7-01 | US-19 | Đăng nhập | MVP |
| S10 | Trang chia sẻ (chỉ xem) | `/s/:shareId` | M10*, M7 | F-M10-01, F-M7-03 | US-22, US-24 | Công khai khi link bật; bình luận cần đăng nhập | MVP |
| S11 | Chế độ "Hôm nay" | `/trips/:tripId/today` | M8, M11 | F-M8-01 | — | Chủ chuyến | Sau MVP |
| S12 | Thông báo | `/notifications` | M11 | F-M11-01 | — | Đăng nhập | Sau MVP |
| S13 | Tài khoản | `/account` | M1 | F-M1-03, F-M1-02 (đăng xuất) | US-05, US-07 | Đăng nhập | MVP |
| S14 | Gợi ý khách sạn / nhà hàng | Sheet trong S07 | M9 | F-M9-01 | — | Chủ chuyến | Sau MVP |
| A01 | Quản trị – Tổng quan | `/admin` | M5 | F-M5-01 | US-08 | Admin | MVP |
| A02 | Quản trị – Danh sách POI | `/admin/places` | M5 | F-M5-01 | US-09 | Admin | MVP |
| A03 | Quản trị – Thêm / sửa POI | `/admin/places/new`, `/admin/places/:poiId` | M5 | F-M5-01, F-M5-02 | US-09, US-10 | Admin | MVP |
| A04 | Quản trị – Điểm đến | `/admin/destinations` | M5 | F-M5-01 | US-08 | Admin | MVP |
| A05 | Quản trị – Người dùng | `/admin/users` | M1 | F-M1-04 | US-06 | Admin | MVP |
| A06 | Quản trị – Kiểm duyệt đánh giá, bình luận | `/admin/reviews` | M4, M7 | — | — | Admin | Sau MVP |
| X01 | 404 / 403 / lỗi hệ thống | `*` | — | — | US-08, US-15 | — | MVP |

\*M10 chỉ có lát cắt F-M10-01 [DEC: D-MVP-slice].

**Đối chiếu tính năng MVP ↔ màn hình:** F-M1-01 S02 · F-M1-02 S02, S13 · F-M1-03 S13 · F-M1-04 A05 · F-M2-01 S03 · F-M2-02 S04 · F-M3-01 S01, S05 · F-M3-02 S06, S07 · F-M3-03 S07 · F-M3-04 S07 · F-M3-05 S07 · F-M3-06 S07, S09, S10 · F-M4-01 S04 · F-M4-02 S04 · F-M5-01 A01–A04 · F-M5-02 A03 · F-M7-01 S09 · F-M7-02 S08, S04 · F-M7-03 S07, S10 · F-M10-01 S07, S10. Không tính năng MVP nào thiếu màn.

## Điều kiện sẵn sàng của màn hình
Một màn được coi là đủ để dựng prototype và viết lại AC khi có (T-2): người dùng và mục đích · đường vào / ra · nội dung từ trên xuống với component · hành động · các trạng thái áp dụng · chữ nguyên văn cho tiêu đề, nút chính, empty, lỗi · bố cục điện thoại và khác biệt ở `lg`. Mọi màn MVP dưới đây đạt các mục này; chỗ còn phụ thuộc câu hỏi mở ghi mã DG-n.

---

## S01: Trang chủ `/`
- **Mục đích:** trong 5 giây hiểu TrekMate làm gì và bắt đầu tạo lịch (JTBD-1, JTBD-6).
- **Vào từ / đi tới:** link chia sẻ (banner S10), logo · tới S05, S03, S07, S02.
- **Nội dung:**
  1. C-TopBar (≥ `lg`) hoặc logo + nút "Đăng nhập" / C-Avatar (điện thoại).
  2. Hero ảnh 4:5 (điện thoại) / 16:9 + `overlay`; `display` "Lên lịch du lịch cho cả nhóm trong vài phút"; dòng phụ "Lịch theo ngày từ địa điểm đã xác minh, kèm chi phí mỗi người."
  3. Ô nhập nhanh trong card: C-Select điểm đến · C-Stepper số ngày (1–7) · nút **accent** "Tạo lịch trình" → S05 với dữ liệu đã điền.
  4. "Điểm đến nổi bật": C-DestinationCard (điện thoại cuộn ngang, `lg` lưới 4 cột) → S03.
  5. "Cách TrekMate hoạt động": 3 bước icon (Nhập nhu cầu → AI đề xuất từ địa điểm đã xác minh → Chỉnh và gửi nhóm).
  6. "Chuyến đi gần đây" (đã đăng nhập, có chuyến): tối đa 3 C-TripCard + link "Xem tất cả" → S09.
  7. C-BottomNav (< `lg`).
- **Trạng thái:** loading điểm đến → 4 skeleton card; lỗi tải điểm đến → ẩn khối 4, ô nhập nhanh vẫn dùng được; chưa có điểm đến mở → C-Select hiện "Chưa có điểm đến nào mở. Vui lòng quay lại sau."
- **Ràng buộc nhập:** điểm đến bắt buộc; số ngày 1–7 (BR-01).
- **Hành động:** "Tạo lịch trình" khi chưa đăng nhập → S02 `?next=/trips/new?dest=…&days=…`.
- **Bố cục `lg`:** hero 2 cột (chữ trái, ô nhập phải).

## S02: Đăng nhập / Đăng ký / Quên mật khẩu
- **Mục đích:** có tài khoản để lưu và chia sẻ chuyến (F-M1-01, F-M1-02).
- **Vào từ / đi tới:** mọi hành động cần đăng nhập (`?next=`) · về `next` hoặc `/`.
- **Nội dung (một cột, tối đa 400 px):** logo · tiêu đề · nút secondary "Tiếp tục với Google" · đường kẻ "hoặc" · C-Input Email · Mật khẩu (nút hiện/ẩn có `aria-label`) · (Đăng ký: Họ tên, Nhập lại mật khẩu, ô tích "Tôi đồng ý với Điều khoản sử dụng") · nút primary · link chuyển form.
- **Chữ:**

| Form | Tiêu đề | Nút chính | Link |
|---|---|---|---|
| Đăng nhập | "Đăng nhập" | "Đăng nhập" | "Quên mật khẩu?" · "Chưa có tài khoản? Đăng ký" |
| Đăng ký | "Tạo tài khoản" | "Tạo tài khoản" | "Đã có tài khoản? Đăng nhập" |
| Quên mật khẩu | "Đặt lại mật khẩu" | "Gửi link đặt lại" | "Quay lại đăng nhập" |

- **Ràng buộc nhập:** email đúng định dạng; mật khẩu ≥ 8 ký tự, có chữ và số (BR-13); nhập lại khớp; phải tích điều khoản.
- **Lỗi (nguyên văn):**
  - Email sai định dạng: "Email chưa đúng định dạng."
  - Mật khẩu yếu: "Mật khẩu cần ít nhất 8 ký tự, gồm cả chữ và số."
  - Không khớp: "Mật khẩu nhập lại chưa khớp."
  - Email đã có: "Email này đã được dùng. Hãy đăng nhập."
  - Sai thông tin: "Email hoặc mật khẩu không đúng."
  - Bị khoá: "Tài khoản của bạn đã bị tạm khoá. Liên hệ hỗ trợ."
  - Mất mạng: "Không kết nối được. Kiểm tra mạng rồi thử lại."
  - Google bị đóng giữa chừng: không báo lỗi, ở lại form.
- **Thành công quên mật khẩu (luôn cùng một câu):** "Nếu email này có tài khoản, chúng tôi đã gửi link đặt lại mật khẩu. Hãy kiểm tra hộp thư."
- **Trạng thái:** loading trên nút; validation tại ô, giữ dữ liệu đã nhập.

## S03: Khám phá `/explore`, `/explore/:destinationSlug`
- **Mục đích:** tìm điểm rẻ, hợp sở thích trước khi tin lịch AI (JTBD-4, JTBD-5).
- **Vào từ / đi tới:** C-BottomNav, S01 · tới S04.
- **Nội dung:**
  1. Ô tìm kiếm dính trên cùng (placeholder "Tìm địa điểm, món ăn…").
  2. Không có `destinationSlug`: tiêu đề "Khám phá" + lưới C-DestinationCard.
  3. Có `destinationSlug`: hero nhỏ tên điểm đến · hàng C-Chip danh mục (9 danh mục) · C-Chip ngân sách (Tiết kiệm / Trung bình / Cao cấp) · C-Select sắp xếp (Phổ biến · Đánh giá cao · Giá thấp) · danh sách C-PoiCard (điện thoại 1 cột, `md` 2, `lg` 3) · C-Pagination "Tải thêm" (20 mục / lần).
- **Trạng thái:** loading 6 skeleton card · empty "Không tìm thấy địa điểm phù hợp. Thử bỏ bớt bộ lọc." + nút "Xoá bộ lọc" · lỗi "Không tải được địa điểm. Vui lòng thử lại." + "Thử lại" · điểm đến đã đóng → X01 404.
- **Quy tắc:** bộ lọc phản ánh lên URL (`?q=&cat=food,cafe&budget=saving&sort=rating`); nút Back trả về bộ lọc trước.

## S04: Chi tiết địa điểm `/places/:poiId`
- **Mục đích:** biết điểm có hợp túi tiền không, đọc đánh giá, thêm vào chuyến (JTBD-4, JTBD-5).
- **Vào từ / đi tới:** S03, S07, S10 · tới S02, S07 (sau khi thêm).
- **Nội dung:**
  1. Ảnh (vuốt, 4:3) có ghi công nếu từ Google.
  2. Tên (h1) · danh mục · C-Badge `verified` + "Cập nhật dd/mm/yyyy" (T-8).
  3. C-RatingStars `display` "4,3 (12 đánh giá)".
  4. Khối thông tin: địa chỉ · giờ mở cửa hôm nay "Đang mở cửa · đến 21:00" hoặc "Đã đóng cửa · mở lúc 07:00" (giờ Việt Nam) · giá tham khảo "50.000–120.000 ₫/người" · thời lượng gợi ý "khoảng 90 phút" · mô tả.
  5. Link "Chỉ đường" (mở Google Maps tab mới). *(Bản đồ nhúng: Sau MVP.)*
  6. C-StickyActionBar: nút **primary** "Thêm vào chuyến đi" → C-Sheet chọn chuyến cùng điểm đến và ngày.
  7. "Đánh giá": nút secondary "Viết đánh giá" (hoặc "Sửa đánh giá" nếu đã viết) → C-ReviewSheet · danh sách C-ReviewItem mới nhất trước.
- **Sheet "Thêm vào chuyến đi":** tiêu đề "Thêm vào chuyến đi" · danh sách chuyến cùng điểm đến (C-TripCard dạng hàng) · chọn ngày (C-DayChips) · nút primary "Thêm vào ngày 2". Không có chuyến cùng điểm đến: "Bạn chưa có chuyến nào ở [Hội An]." + nút "Tạo chuyến mới với địa điểm này".
- **Chữ:** thêm thành công: toast "Đã thêm vào Ngày 2" + link "Mở chuyến đi" · empty đánh giá: "Chưa có đánh giá nào." + "Viết đánh giá" · gửi đánh giá lỗi: "Không gửi được đánh giá. Vui lòng thử lại." · ngày đã đủ 8 điểm: "Ngày này đã có 8 điểm. Chọn ngày khác."
- **Trạng thái:** loading skeleton theo khối · POI ẩn hoặc đã xoá → C-ErrorState `page` "Địa điểm không còn khả dụng." + "Về Khám phá" · Khách bấm "Thêm vào chuyến đi" hoặc "Viết đánh giá" → S02 rồi quay lại.
- **Ràng buộc nhập:** đánh giá 1–5 sao, nhận xét 10–1.000 ký tự (BR-09).
- **Bố cục `lg`:** 2 cột (ảnh + thông tin trái 7/12, khối hành động và giá phải 5/12 dính khi cuộn); đánh giá bên dưới cột trái.

## S05: Tạo chuyến đi `/trips/new` (wizard)
- **Mục đích:** nhập tiêu chí trong vài bước (JTBD-1, JTBD-6, GAIN-5).
- **Vào từ / đi tới:** S01, C-BottomNav "Tạo", S09 · tới S06.
- **Nội dung:** tiêu đề "Tạo chuyến đi" · C-StepIndicator · trường của bước · C-StickyActionBar "Quay lại" (ghost) / "Tiếp tục" (primary). Dữ liệu giữ trong query string để không mất khi tải lại. Đã lưu sở thích mặc định (S13) thì điền sẵn bước 2–3.

| Bước | Trường (component) | Ràng buộc |
|---|---|---|
| 1. Điểm đến & thời gian | Điểm đến (C-Select) · Ngày đi – ngày về (C-DateRange) · Số người (C-Stepper) | Bắt buộc; chỉ điểm đến đang mở; ngày đi ≥ hôm nay; tối đa 7 ngày; 1–20 người, mặc định 2 (BR-01) |
| 2. Ngân sách | Mức (C-Segmented: Tiết kiệm / Trung bình / Cao cấp) · Ngân sách tối đa/người (C-Input số, tuỳ chọn) | Mặc định Trung bình; số VNĐ bước 50.000 |
| 3. Sở thích & nhịp độ | Sở thích (C-Chip nhiều lựa chọn: Nghỉ dưỡng, Khám phá, Ẩm thực, Văn hoá, Thiên nhiên, Check-in, Về đêm) · Nhịp độ (C-Segmented: Thư thả / Vừa phải / Dày đặc) · Phương tiện (C-Segmented: Đi bộ · Xe máy · Ô tô / taxi · Xe buýt) · Ghi chú (C-Input nhiều dòng) | Ít nhất 1 sở thích; ghi chú ≤ 300 ký tự |
| 4. Xác nhận | Tóm tắt từng nhóm, mỗi nhóm có nút "Sửa" · C-AiQuotaNote · nút **accent** "Tạo lịch trình" (thay "Tiếp tục") | Tắt khi hết lượt |

- **Chữ lỗi:** "Chọn điểm đến để tiếp tục." · "Chuyến đi tối đa 7 ngày." · "Chọn ít nhất một sở thích." · hết lượt (C-AiQuotaNote `exhausted`) "Bạn đã dùng hết 10 lượt hôm nay. Lượt mới có lúc 00:00." · điểm đến ít địa điểm: "[Sa Pa] chưa đủ địa điểm để tạo lịch [3] ngày. Thử ít ngày hơn hoặc chọn điểm đến khác."
- **Trạng thái:** loading danh sách điểm đến và số lượt; lỗi tải → "Không tải được dữ liệu. Vui lòng thử lại." + "Thử lại".

## S06: Đang tạo lịch trình
- **Mục đích:** chờ có tiến trình thật, không bỏ cuộc (A-1, GAIN-5).
- **Nội dung:** tiêu đề "Đang tạo lịch trình" · skeleton đúng hình S07 (C-DayChips + C-DayHeader + 3 C-ItineraryItem) · dòng thông điệp đổi mỗi 3 giây, có `aria-live="polite"`: "Đang chọn địa điểm phù hợp…" → "Đang sắp xếp lộ trình hợp lý…" → "Đang ước tính chi phí…" · nút ghost "Huỷ" (về S05 bước 4, giữ dữ liệu). Không thanh %. (T-6)
- **Lỗi:** quá 30 giây hoặc AI lỗi → C-ErrorState "Không tạo được lịch trình lúc này. Vui lòng thử lại sau ít phút." + "Thử lại" + "Sửa tiêu chí" (về S05) · dòng phụ "Lần này không bị tính lượt." (BR-04, T-5).
- **Thành công:** chuyển S07, chuyến ở trạng thái Bản nháp.

## S07: Chi tiết chuyến đi `/trips/:tripId`
- **Mục đích:** xem lịch, biết tiền/người, lưu, gửi nhóm, đọc bình luận (JTBD-1, JTBD-2, JTBD-3, JTBD-8).
- **Vào từ / đi tới:** S06, S09, S01 · tới S08, S04, C-ShareSheet.
- **Nội dung:**
  1. Header ảnh điểm đến + `overlay` · tên chuyến (h1, bấm để sửa tại chỗ) · "21–23/12/2026 · 3 ngày · 5 người · Trung bình" · C-Badge `status` · menu ⋯: "Tạo lại cả chuyến", "Xoá chuyến đi".
  2. C-AiNotice (nếu do AI tạo).
  3. Điện thoại: C-Tabs **Lịch trình | Chi phí | Bình luận (n)**. `lg`: 2 cột, trái Lịch trình (7/12), phải C-CostSummary `full` rồi C-CommentThread `owner` (5/12, dính khi cuộn).
  4. Lịch trình: C-DayChips · mỗi ngày C-DayHeader `view` + danh sách C-ItineraryItem `view`.
  5. Chi phí: C-CostSummary `full`.
  6. Bình luận: C-CommentThread `owner`.
  7. C-StickyActionBar: khi **Bản nháp** → "Chỉnh sửa" (secondary) + **accent** "Lưu chuyến đi"; khi **Đã lưu** → "Chỉnh sửa" (secondary) + primary "Chia sẻ" (mở C-ShareSheet).
- **Hành động:**
  - "Tạo lại ngày này" → C-ConfirmDialog "Tạo lại Ngày 2?" · "Lịch của ngày này sẽ được thay bằng gợi ý mới. Các ngày khác giữ nguyên. Dùng 1 lượt AI." · "Tạo lại" / "Huỷ".
  - "Tạo lại cả chuyến" → C-ConfirmDialog "Tạo lại cả chuyến?" · "Toàn bộ lịch sẽ được thay mới. Tên chuyến, link chia sẻ và bình luận giữ nguyên. Dùng 1 lượt AI."
  - "Xoá chuyến đi" → C-ConfirmDialog destructive "Xoá chuyến đi này?" · "Lịch, bình luận và link chia sẻ sẽ bị xoá. Không thể hoàn tác." · "Xoá" / "Huỷ".
- **Chữ:** lưu thành công: toast "Đã lưu chuyến đi" · tạo lại lỗi: toast "Không tạo lại được. Lịch cũ vẫn được giữ." · xoá: toast "Đã xoá chuyến đi" rồi về S09.
- **Trạng thái:** loading skeleton · chuyến không tồn tại → X01 404 · không phải chủ chuyến → X01 403 · đang tạo lại một ngày: chỉ ngày đó thành skeleton · hết lượt: nút tạo lại tắt + C-AiQuotaNote `exhausted` · offline: thanh báo, nút lưu tắt.
- *(Sau MVP: tab Bản đồ với C-MapView, C-TravelSegment giữa các mục, "Nhân bản chuyến".)*

## S08: Chỉnh sửa lịch trình `/trips/:tripId?mode=edit`
- **Mục đích:** bớt điểm, đổi thứ tự, đổi ngày, đổi giờ rồi lưu một lần (JTBD-7).
- **Nội dung:** tiêu đề "Chỉnh sửa lịch trình" · C-DayChips · mỗi ngày C-DayHeader `edit` + C-ItineraryItem `editing` · cuối ngày "+ Thêm địa điểm" → C-Sheet tìm POI cùng điểm đến (ô tìm + C-PoiCard `compact`) · C-CostSummary `compact` cập nhật tạm thời · C-StickyActionBar "Huỷ" (ghost) / "Lưu thay đổi" (primary).
- **Ràng buộc:** giờ kết thúc > giờ bắt đầu (chặn lưu) · tối đa 8 điểm/ngày (BR-06) · trùng giờ hoặc ngoài giờ mở cửa: cảnh báo, không chặn.
- **Chữ:** "Giờ kết thúc phải sau giờ bắt đầu." · "Trùng giờ với mục trước." · "Ngoài giờ mở cửa ([07:00–17:00])." · "Ngày này đã có 8 điểm." · rời trang khi có thay đổi: C-ConfirmDialog "Bỏ các thay đổi?" · "Những gì bạn vừa sửa sẽ không được lưu." · "Bỏ thay đổi" / "Tiếp tục sửa" · lưu lỗi: "Không lưu được thay đổi. Vui lòng thử lại." (giữ nguyên bản đang sửa) · thành công: về S07 + toast "Đã lưu thay đổi".
- **Bố cục `lg`:** danh sách giữa (tối đa 720 px), thanh hành động ở đầu trang thay vì dính đáy.

## S09: Chuyến đi của tôi `/trips`
- **Mục đích:** mở lại chuyến nhanh (F-M7-01).
- **Nội dung:** tiêu đề "Chuyến đi của tôi" · C-Tabs **Sắp tới · Đã qua · Bản nháp** · lưới C-TripCard (điện thoại 1 cột, `md` 2, `lg` 3) · nút **accent** "Tạo chuyến đi" (điện thoại: nằm cuối danh sách vì C-BottomNav đã có "Tạo").
- **Chữ empty:** Sắp tới / tất cả rỗng: "Bạn chưa có chuyến đi nào." + "Tạo chuyến đi đầu tiên" · Đã qua: "Chưa có chuyến nào đã đi." · Bản nháp: "Không có bản nháp. Bản nháp chưa mở trong 7 ngày sẽ tự xoá." (BR-07).
- **Trạng thái:** loading 3 skeleton · lỗi "Không tải được chuyến đi. Vui lòng thử lại." + "Thử lại".

## S10: Trang chia sẻ `/s/:shareId`
- **Mục đích:** bạn trong nhóm mở link từ Zalo, hiểu lịch ngay không cần tài khoản, để lại bình luận (JTBD-3, JTBD-8).
- **Nội dung:**
  1. Banner trên: "Tạo chuyến đi của riêng bạn với TrekMate" + link → S01.
  2. Header ảnh · tên chuyến · "21–23/12/2026 · 3 ngày · 5 người" · "Tạo bởi [Tên]" (C-Avatar) · C-CostSummary `compact`.
  3. C-AiNotice (nếu do AI tạo).
  4. Điện thoại: C-Tabs **Lịch trình | Chi phí | Bình luận (n)**; `lg`: 2 cột như S07.
  5. C-DayHeader `readonly` + C-ItineraryItem `readonly` (tên POI vẫn link S04).
  6. C-CommentThread `viewer` hoặc `guest`.
- **Không hiển thị:** nút sửa, email, ghi chú riêng của chủ chuyến.
- **Thẻ OG:** tiêu đề = tên chuyến; mô tả "3 ngày ở Hội An · 1.250.000 ₫/người"; ảnh = ảnh điểm đến. Link lỗi: tiêu đề "TrekMate".
- **Trạng thái:** loading skeleton · link tắt hoặc không tồn tại → C-ErrorState `page` "Liên kết này không còn khả dụng." + "Về trang chủ" · link bị tắt trong lúc xem và người dùng gửi bình luận → "Chuyến đi này không còn được chia sẻ." (stale).
- *(Sau MVP: "Sao chép vào tài khoản của tôi".)*

## S13: Tài khoản `/account`
- **Mục đích:** sửa hồ sơ, sở thích mặc định, đăng xuất (F-M1-03).
- **Nội dung:** tiêu đề "Tài khoản" · C-Avatar + "Đổi ảnh" · Họ tên (C-Input) · Email (chỉ đọc) · "Sở thích mặc định" (ngân sách, nhịp độ, phương tiện, như S05 bước 2–3) · nút primary "Lưu thay đổi" · "Đổi mật khẩu" (chỉ tài khoản email) · nút ghost "Đăng xuất".
- **Chữ:** lưu thành công toast "Đã lưu" · lỗi "Không lưu được. Vui lòng thử lại."
- **Trạng thái:** loading skeleton form.

## A01–A05: Khu quản trị `/admin/*`
- **Bố cục chung:** C-AdminSidebar (Tổng quan · Điểm đến · Địa điểm · Người dùng) + nội dung. Tối ưu ≥ 1024 px; điện thoại chỉ cần xem được (sidebar thành menu). Không phải Admin → X01 403.
- **A01 Tổng quan:** tiêu đề "Tổng quan" · 4 thẻ số: Người dùng · Chuyến tạo trong 7 ngày · POI đang hiển thị · Lượt AI hôm nay · danh sách "POI thiếu ảnh hoặc giờ mở cửa" (link A03). Empty danh sách: "Mọi địa điểm đã đủ thông tin."
- **A02 Danh sách POI:** tiêu đề "Địa điểm" · nút primary "Thêm địa điểm" · C-DataTable: Ảnh · Tên · Điểm đến · Danh mục · Giá · Trạng thái (C-Badge: Hiển thị / Ẩn / Nháp) · Cập nhật · lọc điểm đến, danh mục, trạng thái · hành động Sửa, Ẩn/Hiện, Xoá (C-ConfirmDialog "Xoá địa điểm [Chùa Cầu]?" · "Địa điểm sẽ bị xoá khỏi Khám phá và không còn là gợi ý cho AI. Các chuyến đã lưu giữ bản chép cũ."). Empty: "Chưa có địa điểm nào." + "Thêm địa điểm".
- **A03 Thêm / sửa POI:** ô "Tìm trên Google Places" → chọn kết quả để tự điền tên, địa chỉ, toạ độ, giờ mở cửa, ảnh · Admin bổ sung: điểm đến, danh mục, mức ngân sách phù hợp, giá tham khảo (min–max ₫/người), thời lượng gợi ý (phút), khung giờ phù hợp, mô tả · nút secondary "Lưu nháp" / primary "Xuất bản". Chữ: trùng Places "Địa điểm này đã có." + "Mở địa điểm cũ" · Places lỗi "Không tìm được trên Google Places. Bạn có thể nhập tay." · giá sai "Giá tối đa phải lớn hơn hoặc bằng giá tối thiểu."
- **A04 Điểm đến:** C-DataTable tên, slug, vùng, ảnh bìa, số POI, công tắc "Mở cho người dùng" · Thêm / sửa trong C-Sheet.
- **A05 Người dùng:** C-DataTable email, tên, vai trò, ngày tạo, trạng thái · hành động "Khoá" / "Mở khoá" → C-ConfirmDialog có ô "Lý do" (bắt buộc khi khoá) · toast "Đã khoá tài khoản" / "Đã mở khoá tài khoản" · tự khoá mình: nút tắt, gợi ý "Bạn không thể khoá chính mình." *(Đổi vai trò: không có trong MVP.)*

## Màn hình hệ thống: X01
| Mã | Tiêu đề | Câu phụ | Nút |
|---|---|---|---|
| 404 | "Không tìm thấy trang" | "Trang bạn tìm có thể đã bị xoá hoặc đổi địa chỉ." | "Về trang chủ" |
| 403 | "Bạn không có quyền truy cập trang này" | "Hãy đăng nhập bằng tài khoản có quyền, hoặc quay lại trang chủ." | "Về trang chủ" |
| 500 | "Đã có lỗi xảy ra" | "Vui lòng thử lại sau ít phút." | "Thử lại" · "Về trang chủ" |
| Offline (thanh trên mọi trang) | "Bạn đang ngoại tuyến. Thay đổi chưa được lưu." | — | — |

## Bàn giao
- **Flows:** S01, S02, S05, S06, S07, S08, S09, S10 nằm trong luồng chính FL1, FL7, FL8.
- **Prototype:** dựng các màn MVP của luồng FL1 và FL7 trước (S01, S02, S05, S06, S07, S08, S09, S10).
- **GĐ3:** thay cột "Màn hình (⚠ tạm)" trong `03-user-stories.md` bằng ID ở bảng Tổng quan; thay `[chữ: chờ GĐ2]` bằng chữ nguyên văn ở trên; ghi R-4 trong `product-gaps.md` là đã xử lý. Việc sửa file GĐ3 thuộc skill `trekmate-product`.
