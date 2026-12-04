---
topic: User Stories
status: draft
sources: [01-prd, 02-use-cases, 04-data-model, 05-ai-contract, 06-functions, 02-personas, prior-screens, prior-DESIGN]
updated: 2026-12-04
---

# User Stories

> **Từ viết tắt trong file:** **US** (User Story) = một việc nhỏ có giá trị cho người dùng, viết "Là…, tôi muốn…, để…" · **AC** (Acceptance Criteria) = tiêu chí chấp nhận, viết Given/When/Then (Cho trước/Khi/Thì) · **EP** = Epic, nhóm story theo module · **SP** = Sprint 1 tuần · **Điểm** = ước lượng công sức 1/2/3/5/8 · **DoR** = điều kiện để story được làm · **Rules** = Security Rules, luật phân quyền Firestore. Đầy đủ: [bảng thuật ngữ](../00-process/glossary.md).

## TL;DR
- 27 story trong 9 epic (EP-0 nền tảng + 8 epic theo module), tổng 112 điểm `[PROP]`.
- Mọi FR MVP có ít nhất một story; mọi màn MVP trong `prior-screens.md` có story. Màn hình đều là `⚠ màn hình tạm` cho tới khi GĐ2 có đầu ra (PG-2).
- Chữ người dùng thấy lấy từ `prior-screens.md` / `prior-DESIGN.md` khi có; còn lại ghi `[chữ: chờ GĐ2]`.
- Story bình luận dùng giả định A-4 (G-6); chi phí/người và link chia sẻ thuộc MVP theo [DEC: D-MVP-slice].

## Tổng quan

| ID | Story (tóm tắt) | Epic | FR | Màn hình (⚠ tạm) | Ưu tiên | Điểm | Sprint | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| US-01 | Khởi tạo dự án web | EP-0 | NFR-05, NFR-12 | — | Must | 3 | SP-0 | Ready |
| US-02 | Firebase, emulator, Rules nền, CI | EP-0 | NFR-06, NFR-07 | — | Must | 5 | SP-0 | Ready |
| US-03 | Script seed và bộ dữ liệu test | EP-0 | FR-17 | — | Must | 3 | SP-0 | Ready |
| US-04 | Đăng ký bằng email | EP-M1 | FR-01 | S02 | Must | 3 | SP-0 | Ready |
| US-05 | Đăng nhập email/Google, đăng xuất, quên mật khẩu | EP-M1 | FR-02, FR-03 | S02, S13 | Must | 5 | SP-0 | Ready |
| US-06 | Admin khoá/mở khoá người dùng | EP-M1 | FR-05 | A05 | Should | 3 | SP-1 | Ready |
| US-07 | Sửa hồ sơ và sở thích mặc định | EP-M1 | FR-04 | S13 | Could | 2 | SP-5 | Ready |
| US-08 | Admin vào khu quản trị và quản lý điểm đến | EP-M5 | FR-18 | A01, A04 | Must | 5 | SP-1 | Ready |
| US-09 | Admin thêm, sửa, ẩn, xoá POI | EP-M5 | FR-17 | A02, A03 | Must | 5 | SP-1 | Ready |
| US-10 | Admin tự điền POI từ Google Places | EP-M5 | FR-19 | A03 | Should | 5 | SP-1 | Ready |
| US-11 | Khám phá và lọc địa điểm | EP-M2 | FR-06 | S03 | Should | 5 | SP-4 | Ready |
| US-12 | Xem chi tiết địa điểm | EP-M2 | FR-07 | S04 | Should | 3 | SP-4 | Ready |
| US-13 | Nhập tiêu chí chuyến và xem lượt còn lại | EP-M3 | FR-08, FR-28 | S01, S05 | Must | 3 | SP-2 | Ready |
| US-14 | Sinh lịch AI từ POI đã kiểm duyệt | EP-M3 | FR-09, FR-13 | S06, S07 | Must | 8 | SP-2 | Ready |
| US-15 | Xem lịch theo ngày với chi phí/người | EP-M3 | FR-10, FR-14 | S07 | Must | 5 | SP-2 | Ready |
| US-16 | Tạo lại riêng một ngày | EP-M3 | FR-11 | S07 | Should | 5 | SP-3 | Ready |
| US-17 | Tạo lại cả chuyến | EP-M3 | FR-12 | S07 | Should | 2 | SP-3 | Ready |
| US-18 | Lưu chuyến | EP-M3 | FR-13 | S07 | Must | 3 | SP-2 | Ready |
| US-19 | Danh sách chuyến của tôi và xoá chuyến | EP-M7 | FR-20, FR-27 | S09 | Must | 3 | SP-3 | Ready |
| US-20 | Sửa lịch | EP-M7 | FR-21, FR-14 | S08 | Must | 8 | SP-3 | Ready |
| US-21 | Thêm địa điểm từ trang chi tiết vào chuyến | EP-M7 | FR-22 | S04 | Should | 3 | SP-4 | Ready |
| US-22 | Bình luận dưới chuyến | EP-M7 | FR-23, FR-24 | S07, S10 | Should | 5 | SP-5 | Ready, chờ G-6 |
| US-23 | Bật link chỉ xem và chia sẻ | EP-M10 | FR-25 | S07 | Must | 3 | SP-4 | Ready |
| US-24 | Xem chuyến qua link, có thẻ xem trước | EP-M10 | FR-26 | S10 | Must | 5 | SP-4 | Ready |
| US-25 | Xem đánh giá địa điểm | EP-M4 | FR-15 | S04 | Should | 2 | SP-5 | Ready |
| US-26 | Viết, sửa, xoá đánh giá | EP-M4 | FR-16 | S04 | Should | 5 | SP-5 | Ready |
| US-27 | Kiểm tra NFR và chuẩn bị demo | EP-0 | NFR-01…05, NFR-09, NFR-13 | — | Must | 5 | SP-5 | Ready |

Điểm là ước lượng Fibonacci `[PROP]` của agent; đội sửa khi planning.

---

## EP-0: Nền tảng

### US-01: Khởi tạo dự án web
**Là** đội phát triển, **tôi muốn** một khung dự án chuẩn, **để** mọi story sau dùng cùng cấu trúc và lệnh kiểm tra.
- **Truy vết:** NFR-05, NFR-12 · [DEC: D0.2]
- **Phụ thuộc:** — · **Điểm:** 3

**Acceptance criteria**
- **AC-01.1** — Given repo trống, When chạy `npm install && npm run dev`, Then trang Vite + React + TypeScript chạy, Tailwind và shadcn/ui đã cấu hình với token từ `docs/02-design/` (tạm: `sources/prior-design-tokens.json`).
- **AC-01.2** — Given dự án, When chạy `npm run lint`, `npm run typecheck`, `npm test`, Then cả ba chạy được và xanh trên khung rỗng.
- **AC-01.3** — Given một chuỗi giao diện, When đặt trong `src/i18n/vi.json` và gọi qua hàm dịch, Then hiển thị đúng; không chuỗi tiếng Việt nào viết cứng trong component mẫu.
- **AC-01.4** — Given hàm `formatVnd(1250000)`, When gọi, Then trả `1.250.000 ₫`.

**Ngoài phạm vi:** Firebase (US-02). **Ghi chú GĐ4:** thư mục `src/`, `functions/`, `shared/` (kiểu và Zod dùng chung).

### US-02: Firebase, emulator, Rules nền, CI
**Là** đội phát triển, **tôi muốn** Firebase chạy được trên máy và trong CI với Rules từ chối mặc định, **để** mọi thay đổi quyền đều có test.
- **Truy vết:** NFR-06, NFR-07, NFR-08 · R7
- **Dữ liệu:** `firestore.rules`, `firestore.indexes.json`
- **Phụ thuộc:** US-01 · **Điểm:** 5

**Acceptance criteria**
- **AC-02.1** — Given emulator Auth, Firestore, Functions, Hosting, When chạy `npm run emulators`, Then cả bốn khởi động và app kết nối emulator ở chế độ dev.
- **AC-02.2** — Given Rules nền, When client chưa đăng nhập đọc hoặc ghi một collection bất kỳ chưa có rule, Then bị từ chối (test emulator).
- **AC-02.3** — Given một PR, When CI chạy, Then lint, typecheck, unit test và test Rules trên emulator đều chạy; một test fail làm CI đỏ.
- **AC-02.4** — Given mã nguồn client đã build, When tìm chuỗi `GEMINI_API_KEY` hoặc khoá Places, Then không có; secret chỉ khai báo qua `defineSecret` trong `functions/`.
- **AC-02.5** — Given dự án Google Cloud, When cấu hình, Then có budget alert gửi email cho PO `[PROP]` ngưỡng 5 USD/tháng.

### US-03: Script seed và bộ dữ liệu test
**Là** đội phát triển, **tôi muốn** nạp điểm đến và POI từ file, **để** có dữ liệu cho AI và cho test mà không nhập tay lại.
- **Truy vết:** FR-17, FR-18 · [DEC: Q5] · R9
- **Dữ liệu:** ghi `destinations`, `pois` (`04-data-model.md` §6)
- **Phụ thuộc:** US-02 · **Điểm:** 3

**Acceptance criteria**
- **AC-03.1** — Given `seed/destinations.json` có 8 điểm đến Q5, When chạy `npm run seed -- --target=emulator`, Then 8 `destinations` được tạo với id = slug.
- **AC-03.2** — Given file POI sai kiểu (ví dụ `priceMax < priceMin`), When seed, Then script dừng, in tên file và dòng lỗi, không ghi gì.
- **AC-03.3** — Given `seed/test/`, When chạy test, Then có 1 điểm đến và 12 POI tên bắt đầu `[TEST]` phủ 9 danh mục.
- **AC-03.4** — Given seed chạy hai lần, When kiểm tra, Then không tạo bản trùng (ghi theo id cố định).

**Ngoài phạm vi:** nhập dữ liệu thật cho 8 điểm (việc của đội qua A03, US-09, US-10).

---

## EP-M1: Tài khoản

### US-04: Đăng ký bằng email
**Là** Minh (P1), **tôi muốn** tạo tài khoản bằng email, **để** lưu lịch cho nhóm (JTBD-1).
- **Truy vết:** FR-01 · UC-01 · F-M1-01
- **Màn hình:** S02 `/register` ⚠ tạm
- **Dữ liệu:** tạo `users/{uid}`
- **Phụ thuộc:** US-02 · **Điểm:** 3

**Acceptance criteria**
- **AC-04.1** — Given form hợp lệ (họ tên, email, mật khẩu `Trek2026`, nhập lại khớp, đã tích điều khoản), When bấm "Tạo tài khoản", Then tài khoản Auth được tạo, `users/{uid}` có `role = 'user'`, `status = 'active'`, và chuyển tới `next` hoặc `/`.
- **AC-04.2** — Given mật khẩu `abcdefgh` (không có số), When rời ô, Then hiện lỗi dưới ô và nút gửi không gọi Auth (BR-13).
- **AC-04.3** — Given email đã có, When gửi, Then hiện "Email này đã được dùng. Hãy đăng nhập." `[chữ: chờ GĐ2]`.
- **AC-04.4** — Given client cố tạo `users/{uid}` với `role = 'admin'`, When ghi, Then Rules từ chối (test emulator).
- **AC-04.5** — Given một uid khác, When client tạo `users/{uidKhac}`, Then Rules từ chối.

### US-05: Đăng nhập email/Google, đăng xuất, quên mật khẩu
**Là** Tuấn (P3), **tôi muốn** đăng nhập nhanh bằng Google, **để** vào tạo lịch trong vài phút (JTBD-6).
- **Truy vết:** FR-02, FR-03 · UC-01 · F-M1-02 · [DEC: Q2]
- **Màn hình:** S02 `/login`, `/forgot-password`; S13 (Đăng xuất) ⚠ tạm
- **Dữ liệu:** đọc/tạo `users/{uid}`
- **Phụ thuộc:** US-04 · **Điểm:** 5

**Acceptance criteria**
- **AC-05.1** — Given tài khoản Google chưa từng dùng, When bấm "Tiếp tục với Google" và chọn tài khoản, Then `users/{uid}` được tạo như AC-04.1 và chuyển tới `next`.
- **AC-05.2** — Given đang ở `/login?next=/trips/new`, When đăng nhập email thành công, Then chuyển tới `/trips/new`.
- **AC-05.3** — Given sai mật khẩu, When gửi, Then hiện "Email hoặc mật khẩu không đúng." `[chữ: chờ GĐ2]`, không tiết lộ email có tồn tại hay không.
- **AC-05.4** — Given tài khoản có claim `locked`, When đăng nhập, Then bị đăng xuất ngay và hiện "Tài khoản của bạn đã bị tạm khoá. Liên hệ hỗ trợ."
- **AC-05.5** — Given trang quên mật khẩu, When nhập email bất kỳ hợp lệ và gửi, Then luôn hiện cùng một thông báo đã gửi.
- **AC-05.6** — Given đã đăng nhập, When bấm "Đăng xuất" ở S13, Then phiên kết thúc và quay về `/`.
- **AC-05.7** — Given người dùng đã có Auth nhưng thiếu `users/{uid}` (lỗi lần trước), When đăng nhập, Then client tạo hồ sơ còn thiếu.

### US-06: Admin khoá/mở khoá người dùng
**Là** Admin, **tôi muốn** khoá tài khoản vi phạm, **để** ngăn spam bình luận và đánh giá.
- **Truy vết:** FR-05 · UC-11 · F-M1-04
- **Màn hình:** A05 `/admin/users` ⚠ tạm
- **Dữ liệu:** đọc `users`; function ghi `users.status`, `auditLogs`
- **Function:** `adminSetUserStatus`
- **Phụ thuộc:** US-08 · **Điểm:** 3

**Acceptance criteria**
- **AC-06.1** — Given Admin ở A05, When khoá người dùng X với lý do "Spam", Then `users/X.status = 'locked'`, claim `locked = true`, refresh token bị thu hồi, có `auditLogs` `user.lock`, và toast thành công.
- **AC-06.2** — Given X đã bị khoá, When X ghi bất kỳ document nào sau khi token làm mới, Then Rules từ chối.
- **AC-06.3** — Given Admin mở khoá X, When xác nhận, Then `status = 'active'`, claim `locked` bị gỡ, X đăng nhập lại được.
- **AC-06.4** — Given người gọi không có claim `admin`, When gọi `adminSetUserStatus`, Then trả `permission-denied`.
- **AC-06.5** — Given Admin tự khoá chính mình, When gọi, Then trả `failed-precondition`, không đổi gì.

### US-07: Sửa hồ sơ và sở thích mặc định
**Là** Tuấn (P3), **tôi muốn** lưu sở thích mặc định, **để** form tạo chuyến điền sẵn và tôi xong nhanh hơn (JTBD-6, GAIN-5).
- **Truy vết:** FR-04 · F-M1-03
- **Màn hình:** S13 `/account` ⚠ tạm
- **Dữ liệu:** sửa `users/{uid}.displayName`, `photoURL`, `defaultPreferences`
- **Phụ thuộc:** US-05, US-13 · **Điểm:** 2

**Acceptance criteria**
- **AC-07.1** — Given S13, When đổi họ tên và lưu, Then `displayName` cập nhật và header hiện tên mới.
- **AC-07.2** — Given đã lưu sở thích mặc định (Tiết kiệm, Thư thả, Xe máy), When mở S05, Then bước 2 và 3 điền sẵn các giá trị đó.
- **AC-07.3** — Given client cố sửa `role` hoặc `status`, When ghi, Then Rules từ chối.

---

## EP-M5: Quản trị nội dung

### US-08: Admin vào khu quản trị và quản lý điểm đến
**Là** Admin, **tôi muốn** một khu quản trị chỉ mình vào được, **để** mở điểm đến cho người dùng.
- **Truy vết:** FR-18 · UC-10 · F-M5-01
- **Màn hình:** A01 `/admin`, A04 `/admin/destinations` ⚠ tạm
- **Dữ liệu:** `destinations`
- **Phụ thuộc:** US-03, US-05 · **Điểm:** 5

**Acceptance criteria**
- **AC-08.1** — Given tài khoản có claim `admin`, When mở `/admin`, Then thấy A01 với 4 số liệu: số người dùng, chuyến tạo trong 7 ngày, POI đang hiển thị, lượt AI hôm nay.
- **AC-08.2** — Given tài khoản thường, When mở `/admin/*`, Then thấy X01 "Bạn không có quyền truy cập trang này".
- **AC-08.3** — Given A04, When Admin tắt `isOpen` của Sa Pa, Then Sa Pa biến mất khỏi combobox S05 và S03 với người dùng thường.
- **AC-08.4** — Given người dùng thường, When ghi `destinations`, Then Rules từ chối.
- **AC-08.5** — Given README, When đọc mục "Cấp quyền Admin đầu tiên", Then có lệnh script đặt claim `admin` bằng Admin SDK (không có màn đổi vai trò trong MVP).

### US-09: Admin thêm, sửa, ẩn, xoá POI
**Là** Admin, **tôi muốn** quản lý POI, **để** AI chỉ chọn trong dữ liệu đã kiểm duyệt (D4, D5).
- **Truy vết:** FR-17 · UC-10 · F-M5-01
- **Màn hình:** A02 `/admin/places`, A03 `/admin/places/new`, `/admin/places/:poiId` ⚠ tạm
- **Dữ liệu:** `pois`; trigger cập nhật `destinations.publishedPoiCount`, `auditLogs`
- **Function:** `onPoiWrite`
- **Phụ thuộc:** US-08 · **Điểm:** 5

**Acceptance criteria**
- **AC-09.1** — Given form A03 đủ trường bắt buộc, When bấm "Xuất bản", Then `pois` có `status = 'published'` và POI hiện trong S03 của điểm đến đó.
- **AC-09.2** — Given `priceMax < priceMin`, When lưu, Then lỗi tại ô và không ghi.
- **AC-09.3** — Given A02, When lọc theo điểm đến Hội An và trạng thái Ẩn, Then chỉ hiện POI Hội An đang ẩn.
- **AC-09.4** — Given POI đang hiển thị, When Admin bấm Ẩn, Then `status = 'hidden'`, POI không còn là ứng viên AI (BR-11), `publishedPoiCount` giảm 1.
- **AC-09.5** — Given Admin xoá POI và xác nhận, When xong, Then document bị xoá và có `auditLogs` `poi.delete`.
- **AC-09.6** — Given người dùng thường, When ghi `pois`, Then Rules từ chối; Khách đọc POI `draft` cũng bị từ chối.

### US-10: Admin tự điền POI từ Google Places
**Là** Admin, **tôi muốn** tìm địa điểm trên Google Places để tự điền, **để** seed 20–40 POI/điểm nhanh (R9).
- **Truy vết:** FR-19 · UC-10 · F-M5-02 · [DEC: D4]
- **Màn hình:** A03 ⚠ tạm
- **Function:** `adminPlacesSearch`, `adminPlaceDetails`
- **Phụ thuộc:** US-09 · **Điểm:** 5

**Acceptance criteria**
- **AC-10.1** — Given A03, When gõ "Chùa Cầu" và chọn kết quả, Then tên, địa chỉ, toạ độ, giờ mở cửa, ảnh (kèm attribution) và `googlePlaceId` được điền; `placesSyncedAt` = lúc lấy.
- **AC-10.2** — Given `googlePlaceId` đã thuộc POI khác, When chọn kết quả đó, Then cảnh báo "Địa điểm này đã có" `[chữ: chờ GĐ2]` kèm link mở POI cũ.
- **AC-10.3** — Given Places lỗi, When tìm, Then hiện "Không tìm được trên Google Places. Bạn có thể nhập tay." `[chữ: chờ GĐ2]` và form vẫn nhập tay được.
- **AC-10.4** — Given người gọi không phải Admin, When gọi hai function, Then `permission-denied`; khoá Places không xuất hiện ở client.

---

## EP-M2: Khám phá

### US-11: Khám phá và lọc địa điểm
**Là** Lan (P2), **tôi muốn** lọc địa điểm theo danh mục và mức Tiết kiệm, **để** thấy phương án thật sự rẻ (JTBD-4, PAIN-4).
- **Truy vết:** FR-06 · UC-06 · F-M2-01
- **Màn hình:** S03 `/explore`, `/explore/:destinationSlug` ⚠ tạm
- **Dữ liệu:** đọc `destinations`, `pois` (index ở `04-data-model.md`)
- **Phụ thuộc:** US-09 · **Điểm:** 5

**Acceptance criteria**
- **AC-11.1** — Given `/explore/hoi-an`, When chọn chip Ăn uống + Cà phê và mức Tiết kiệm, Then chỉ hiện POI `published` thuộc hai danh mục đó có `budgetLevels` chứa `saving`, và URL thành `?cat=food,cafe&budget=saving`.
- **AC-11.2** — Given mở URL có bộ lọc, When tải trang, Then bộ lọc được áp lại đúng; nút Back trả về bộ lọc trước.
- **AC-11.3** — Given sắp xếp "Giá thấp", When áp, Then danh sách theo `priceMin` tăng dần.
- **AC-11.4** — Given không có kết quả, When lọc, Then hiện "Không tìm thấy địa điểm phù hợp. Thử bỏ bớt bộ lọc." và nút "Xoá bộ lọc".
- **AC-11.5** — Given đang tải, When chờ, Then hiện 6 skeleton card; lỗi tải hiện thông báo + "Thử lại".
- **AC-11.6** — Given hơn 20 kết quả, When cuộn hết, Then nút "Tải thêm" tải 20 mục tiếp.

### US-12: Xem chi tiết địa điểm
**Là** Lan (P2), **tôi muốn** xem giờ mở cửa và giá tham khảo, **để** biết điểm có hợp túi tiền (JTBD-5).
- **Truy vết:** FR-07 · UC-06 · F-M2-02
- **Màn hình:** S04 `/places/:poiId` ⚠ tạm
- **Dữ liệu:** đọc `pois/{poiId}`
- **Phụ thuộc:** US-11 · **Điểm:** 3

**Acceptance criteria**
- **AC-12.1** — Given POI `published`, When mở S04, Then hiện ảnh, tên, danh mục, nhãn "Đã xác minh", điểm đánh giá và số đánh giá, địa chỉ, giờ mở cửa hôm nay ("Đang mở cửa"/"Đã đóng cửa" theo giờ Việt Nam), giá tham khảo `priceMin`–`priceMax` định dạng VNĐ, thời lượng gợi ý, mô tả.
- **AC-12.2** — Given POI `hidden` hoặc đã xoá, When mở, Then hiện "Địa điểm không còn khả dụng".
- **AC-12.3** — Given nút "Chỉ đường", When bấm, Then mở Google Maps ở tab mới với toạ độ POI.
- **AC-12.4** — Given ảnh lỗi, When tải, Then hiện placeholder kèm icon danh mục, có `alt`.

---

## EP-M3: Lịch AI

### US-13: Nhập tiêu chí chuyến và xem lượt còn lại
**Là** Minh (P1), **tôi muốn** nhập điểm đến, ngày, số người, ngân sách và sở thích trong vài bước, **để** AI lập lịch hợp nhóm (JTBD-1).
- **Truy vết:** FR-08, FR-28 · UC-02 bước 1–5 · F-M3-01
- **Màn hình:** S01 (ô nhập nhanh), S05 `/trips/new` ⚠ tạm
- **Dữ liệu:** đọc `destinations`, `users/{uid}.defaultPreferences`, `aiUsage/{uid}_{ngày}`
- **Phụ thuộc:** US-05, US-08 · **Điểm:** 3

**Acceptance criteria**
- **AC-13.1** — Given S05 bước 1, When chọn ngày về cách ngày đi 8 ngày, Then lỗi "tối đa 7 ngày" và không sang bước 2 (BR-01).
- **AC-13.2** — Given ngày đi trước hôm nay (giờ Việt Nam), When chọn, Then không cho chọn.
- **AC-13.3** — Given số người, When bấm tăng ở 20, Then giữ 20; mặc định là 2.
- **AC-13.4** — Given bước 3 chưa chọn sở thích nào, When bấm "Tiếp tục", Then lỗi và ở lại bước 3.
- **AC-13.5** — Given đã dùng 3 lượt hôm nay, When ở bước 4, Then hiện "Còn 7/10 lượt tạo hôm nay".
- **AC-13.6** — Given chưa đăng nhập ở S01, When bấm "Tạo lịch trình", Then chuyển `/login?next=/trips/new?...` và sau đăng nhập quay về S05 với dữ liệu đã nhập.
- **AC-13.7** — Given reload ở bước 3, When trang tải lại, Then dữ liệu các bước giữ nguyên (lưu trong query string).

### US-14: Sinh lịch AI từ POI đã kiểm duyệt
**Là** Minh (P1), **tôi muốn** AI lập lịch chỉ từ địa điểm có thật, **để** không mất mặt với nhóm vì điểm bịa (PAIN-3, PS-2).
- **Truy vết:** FR-09, FR-13 · UC-02 bước 6–8 · F-M3-02 · [DEC: D4] [DEC: D5]
- **Màn hình:** S06, S07 ⚠ tạm
- **Dữ liệu:** đọc `pois`; function ghi `trips`, `aiUsage`, `aiLogs`, `aiCache`
- **Function:** `generateItinerary` (`05-ai-contract.md` toàn bộ)
- **Phụ thuộc:** US-13, US-03 · **Điểm:** 8

**Acceptance criteria**
- **AC-14.1** — Given bộ seed test và fixture T1, When gọi `generateItinerary` cho 3 ngày nhịp Vừa phải, Then tạo `trips` `status = 'draft'`, `source = 'ai'`, 3 ngày × 4–5 item, mọi item `verified = true`, `aiUsage.count` tăng 1, chuyển tới S07.
- **AC-14.2** — Given fixture T2 (poiId không tồn tại), When gọi, Then item đó có `poiId = null`, `verified = false`, `estCostPerPerson = 0`, và S07 hiện nhãn "AI đề xuất – chưa xác minh".
- **AC-14.3** — Given fixture T5 (sai schema hai lần), When gọi, Then trả `ai-invalid-output`, không tạo `trips`, không tăng `aiUsage`; S06 hiện "Không tạo được lịch trình lúc này. Vui lòng thử lại sau ít phút." và nút "Thử lại".
- **AC-14.4** — Given `aiUsage.count = 10`, When gọi, Then trả `quota-exceeded`, không gọi Gemini, S05 hiện thông báo hết lượt.
- **AC-14.5** — Given điểm đến chỉ có 2 POI, When tạo chuyến 3 ngày, Then trả `not-enough-pois`, không gọi Gemini.
- **AC-14.6** — Given S06 đang chờ, When chờ, Then skeleton hình dạng S07 và thông điệp đổi mỗi 3 giây: "Đang chọn địa điểm phù hợp…" → "Đang sắp xếp lộ trình hợp lý…" → "Đang ước tính chi phí…".
- **AC-14.7** — Given người chưa đăng nhập, When gọi function, Then `unauthenticated`.
- **AC-14.8** — Given mọi lần gọi, When xong, Then có một `aiLogs` với `durationMs`, `attempts`, `outcome`, `verifiedRatio`; không có `note`.
- **AC-14.9** — Given 20 lần chạy trên dữ liệu seed thật của một điểm đến (không phải fixture), When đo, Then ghi p95 thời gian và tỷ lệ verified vào PR (căn cứ NFR-01, NFR-02; không chặn merge nếu chưa đạt, nhưng mở `PG` mới).

**Ngoài phạm vi:** tạo lại (US-16, US-17), lưu (US-18). **Ghi chú GĐ4:** chốt `generateContent` hay Interactions API và ghi vào `05-ai-contract.md` §2.

### US-15: Xem lịch theo ngày với chi phí/người
**Là** Minh (P1), **tôi muốn** thấy lịch từng ngày và mỗi người phải góp bao nhiêu, **để** cả nhóm đồng ý đi (JTBD-2, PAIN-2).
- **Truy vết:** FR-10, FR-14 · UC-02 bước 8 · F-M3-03, F-M3-06 · [DEC: Q1] · [DEC: D-MVP-slice]
- **Màn hình:** S07 `/trips/:tripId` (tab Lịch trình, Chi phí; bản đồ: Sau MVP) ⚠ tạm
- **Dữ liệu:** đọc `trips/{tripId}`
- **Phụ thuộc:** US-14 · **Điểm:** 5

**Acceptance criteria**
- **AC-15.1** — Given chuyến 3 ngày, When mở S07, Then thấy chip ngày "N1 · T7 21/12"…; mỗi item có giờ `08:00–09:30`, tên (link S04 nếu có `poiId`), danh mục, nhãn xác minh, chi phí/người.
- **AC-15.2** — Given 5 người, mức Trung bình, các item có giá trung bình 100.000 ₫, 50.000 ₫, 0 ₫ (chưa xác minh), When xem tab Chi phí, Then tổng = 750.000 ₫ và mỗi người = 150.000 ₫ (BR-02, BR-03); item chưa xác minh hiện "Chưa có giá".
- **AC-15.3** — Given tổng 1.001.000 ₫ và 3 người, When tính, Then mỗi người = 334.000 ₫ (làm tròn lên 1.000 ₫).
- **AC-15.4** — Given tab Chi phí, When xem, Then có chú thích "Chi phí ước tính, có thể thay đổi".
- **AC-15.5** — Given người không phải chủ chuyến mở `/trips/:tripId`, When tải, Then X01 "Bạn không có quyền truy cập trang này" (Rules từ chối đọc).
- **AC-15.6** — Given đang tải, When chờ, Then skeleton; chuyến không tồn tại → X01 404.

### US-16: Tạo lại riêng một ngày
**Là** Tuấn (P3), **tôi muốn** tạo lại riêng ngày 2, **để** bớt điểm mà không làm lại cả chuyến (JTBD-7, PAIN-7).
- **Truy vết:** FR-11 · UC-03 · F-M3-04
- **Màn hình:** S07 ⚠ tạm
- **Function:** `regenerateDay`
- **Phụ thuộc:** US-15 · **Điểm:** 5

**Acceptance criteria**
- **AC-16.1** — Given chuyến 3 ngày, When bấm "Tạo lại ngày này" ở ngày 2 và xác nhận, Then chỉ `days[1]` đổi; ngày 1 và 3 giữ nguyên từng `itemId`.
- **AC-16.2** — Given ngày 1 và 3 dùng POI A, B, When tạo lại ngày 2, Then ngày 2 mới không chứa A, B dưới dạng verified (fixture T9).
- **AC-16.3** — Given hộp xác nhận, When bấm Huỷ, Then không gọi function.
- **AC-16.4** — Given hết lượt, When bấm, Then thông báo hết lượt, ngày 2 không đổi.
- **AC-16.5** — Given AI lỗi, When gọi, Then ngày 2 hiện lại nội dung cũ và thông báo lỗi; không trừ lượt.
- **AC-16.6** — Given không phải chủ chuyến, When gọi `regenerateDay`, Then `permission-denied`.

### US-17: Tạo lại cả chuyến
**Là** Minh (P1), **tôi muốn** tạo lại cả chuyến với cùng tiêu chí, **để** có phương án khác khi bản đầu không hợp.
- **Truy vết:** FR-12 · UC-03 luồng 1a · F-M3-04
- **Màn hình:** S07 (menu ⋯) ⚠ tạm
- **Function:** `generateItinerary` với `tripId`
- **Phụ thuộc:** US-14, US-16 · **Điểm:** 2

**Acceptance criteria**
- **AC-17.1** — Given chuyến có bình luận và link đang bật, When tạo lại cả chuyến và xác nhận, Then `days` thay mới, `title`, `share`, bình luận giữ nguyên, `ai.callCount` tăng 1.
- **AC-17.2** — Given lỗi AI, When gọi, Then chuyến không đổi, không trừ lượt.
- **AC-17.3** — Given tạo lại, When gọi, Then không dùng cache (`05-ai-contract.md` §7).

### US-18: Lưu chuyến
**Là** Minh (P1), **tôi muốn** lưu lịch vào tài khoản, **để** mở lại và gửi cho nhóm (JTBD-1).
- **Truy vết:** FR-13 · UC-02 bước 9 · F-M3-05
- **Màn hình:** S07 ⚠ tạm
- **Dữ liệu:** sửa `trips.status`
- **Phụ thuộc:** US-15 · **Điểm:** 3

**Acceptance criteria**
- **AC-18.1** — Given chuyến `draft`, When bấm "Lưu chuyến đi", Then `status = 'saved'`, toast xác nhận, nút đổi thành trạng thái đã lưu; sự kiện `trip_saved` được ghi (NFR-13).
- **AC-18.2** — Given chuyến `draft` không mở 7 ngày, When `cleanupDraftTrips` chạy, Then chuyến bị xoá; chuyến `saved` không bị xoá (BR-07).
- **AC-18.3** — Given mở chuyến, When tải S07, Then `lastOpenedAt` cập nhật.
- **AC-18.4** — Given client cố đổi `ownerId` khi lưu, When ghi, Then Rules từ chối.

---

## EP-M7: Lịch đã lưu

### US-19: Danh sách chuyến của tôi và xoá chuyến
**Là** Minh (P1), **tôi muốn** xem các chuyến đã lưu theo Sắp tới, Đã qua, Bản nháp, **để** mở lại nhanh.
- **Truy vết:** FR-20, FR-27 · UC-05 · F-M7-01
- **Màn hình:** S09 `/trips` ⚠ tạm
- **Dữ liệu:** đọc `trips` (index `ownerId`, `status`, `startDate`); xoá `trips`
- **Function:** `onTripDelete`
- **Phụ thuộc:** US-18 · **Điểm:** 3

**Acceptance criteria**
- **AC-19.1** — Given 1 chuyến saved đi tuần sau, 1 saved đã qua, 1 draft, When mở S09, Then mỗi tab có đúng một card với ảnh, tên, ngày, số người, chi phí/người.
- **AC-19.2** — Given chưa có chuyến, When mở, Then "Bạn chưa có chuyến đi nào." và nút "Tạo chuyến đi đầu tiên".
- **AC-19.3** — Given chuyến có bình luận và link bật, When xoá và xác nhận, Then chuyến biến mất, bình luận bị xoá, link trả "không còn khả dụng".
- **AC-19.4** — Given người khác, When truy vấn `trips` của tôi, Then Rules từ chối.

### US-20: Sửa lịch
**Là** Tuấn (P3), **tôi muốn** bớt điểm, đổi thứ tự, chuyển ngày, đổi giờ rồi lưu một lần, **để** lịch vừa sức (JTBD-7).
- **Truy vết:** FR-21, FR-14 · UC-04 · F-M7-02
- **Màn hình:** S08 `/trips/:tripId?mode=edit` ⚠ tạm
- **Dữ liệu:** sửa `trips.days`, `totalCost`, `costPerPerson`, `verifiedRatio`
- **Phụ thuộc:** US-15 · **Điểm:** 8

**Acceptance criteria**
- **AC-20.1** — Given S08, When kéo item từ ngày 1 sang ngày 2 và bấm "Lưu thay đổi", Then một lần ghi `trips` với item ở ngày 2, `itemId` giữ nguyên, tiền tính lại.
- **AC-20.2** — Given bàn phím, When dùng nút Lên/Xuống/Chuyển sang ngày…, Then kết quả như kéo thả (NFR-09).
- **AC-20.3** — Given đổi giờ thành 10:00–09:30, When lưu, Then lỗi tại item và không ghi.
- **AC-20.4** — Given hai item chồng giờ hoặc ngoài giờ mở cửa, When sửa, Then cảnh báo (không chặn lưu).
- **AC-20.5** — Given "+ Thêm địa điểm", When chọn POI cùng điểm đến, Then item mới `source = 'manual'`, `verified = true`, giá theo BR-02, thêm cuối ngày.
- **AC-20.6** — Given ngày đã 8 item, When thêm, Then không cho thêm và nêu lý do.
- **AC-20.7** — Given có thay đổi chưa lưu, When bấm Huỷ hoặc rời trang, Then hỏi xác nhận bỏ thay đổi.
- **AC-20.8** — Given người không phải chủ, When ghi `trips`, Then Rules từ chối.

### US-21: Thêm địa điểm từ trang chi tiết vào chuyến
**Là** Lan (P2), **tôi muốn** thêm điểm rẻ vừa tìm được vào chuyến, **để** không phải gõ lại (JTBD-4).
- **Truy vết:** FR-22 · UC-06 luồng 3a, 3b · F-M7-02, F-M2-02
- **Màn hình:** S04 (sheet chọn chuyến và ngày) ⚠ tạm
- **Dữ liệu:** sửa hoặc tạo `trips`
- **Phụ thuộc:** US-12, US-20 · **Điểm:** 3

**Acceptance criteria**
- **AC-21.1** — Given có chuyến Hội An đã lưu, When ở S04 một POI Hội An bấm "Thêm vào chuyến đi", chọn chuyến và ngày 2, Then item thêm cuối ngày 2 và toast "Đã thêm" kèm link mở chuyến.
- **AC-21.2** — Given chưa có chuyến Hội An, When thêm, Then tạo chuyến `source = 'manual'` 1 ngày từ hôm nay, 2 người, mức Trung bình, chứa POI đó.
- **AC-21.3** — Given Khách, When bấm, Then chuyển S02 và quay lại S04 sau khi đăng nhập.
- **AC-21.4** — Given sheet chỉ liệt kê chuyến cùng điểm đến, When mở, Then không thấy chuyến Đà Lạt.

### US-22: Bình luận dưới chuyến
**Là** một người bạn trong nhóm của Minh, **tôi muốn** để lại nhận xét dưới chuyến, **để** giữ kỷ niệm và góp ý (JTBD-8, GAIN-8).
- **Truy vết:** FR-23, FR-24 · UC-08 · F-M7-03 · A-4 (G-6)
- **Màn hình:** S07, S10 (khối bình luận chưa có trong `prior-screens.md`, PG-2) ⚠ tạm
- **Dữ liệu:** `trips/{tripId}/comments`
- **Function:** `addTripComment`, `getSharedTrip`
- **Phụ thuộc:** US-24 · **Điểm:** 5

**Acceptance criteria**
- **AC-22.1** — Given người dùng đã đăng nhập xem S10 khi link bật, When gửi "Chuyến này vui quá", Then bình luận hiện cuối danh sách với tên, ảnh, thời gian.
- **AC-22.2** — Given Khách ở S10, When bấm ô bình luận, Then chuyển S02 rồi quay lại S10 (A-4).
- **AC-22.3** — Given chủ chuyến ở S07, When gửi bình luận, Then ghi trực tiếp vào `comments`.
- **AC-22.4** — Given link đã tắt, When người khác gửi, Then `addTripComment` trả `failed-precondition` và hiện "Chuyến đi này không còn được chia sẻ." `[chữ: chờ GĐ2]`.
- **AC-22.5** — Given bình luận 501 ký tự hoặc rỗng, When gửi, Then lỗi dưới ô (BR-08).
- **AC-22.6** — Given chủ chuyến, When xoá bình luận của bạn, Then bình luận biến mất; người dùng thứ ba xoá thì Rules từ chối.

**Ngoài phạm vi:** kiểm duyệt, báo cáo bình luận (sau MVP).

---

## EP-M10: Chia sẻ (lát cắt)

### US-23: Bật link chỉ xem và chia sẻ
**Là** Minh (P1), **tôi muốn** bật link chỉ xem và gửi vào Zalo, **để** bạn chưa có tài khoản cũng xem được (JTBD-3, GAIN-1).
- **Truy vết:** FR-25 · UC-09 · F-M10-01 · [DEC: Q3] · [DEC: D-MVP-slice]
- **Màn hình:** S07 (nút Chia sẻ) ⚠ tạm
- **Function:** `setTripSharing`
- **Phụ thuộc:** US-18 · **Điểm:** 3

**Acceptance criteria**
- **AC-23.1** — Given chuyến `saved`, When bật "Cho phép xem bằng link", Then có `shares/{shareId}` (12 ký tự ngẫu nhiên), `trips.share.enabled = true`, link `/s/{shareId}` hiện ra; sự kiện `share_enabled`.
- **AC-23.2** — Given điện thoại hỗ trợ Web Share, When bấm "Chia sẻ", Then mở bảng chia sẻ của hệ điều hành với tiêu đề chuyến và link.
- **AC-23.3** — Given trình duyệt không hỗ trợ Web Share, When bấm, Then sao chép link và toast "Đã sao chép link" `[chữ: chờ GĐ2]`.
- **AC-23.4** — Given chuyến `draft`, When bật link, Then từ chối và nhắc "Lưu chuyến đi trước khi chia sẻ." `[PROP]`.
- **AC-23.5** — Given tắt link, When người nhận mở link cũ, Then thấy "Liên kết này không còn khả dụng." ngay lập tức (BR-12).
- **AC-23.6** — Given bật, tắt, bật lại, When bật lại, Then dùng lại `shareId` cũ `[PROP]`.

### US-24: Xem chuyến qua link, có thẻ xem trước
**Là** một người bạn chưa có tài khoản, **tôi muốn** mở link và hiểu lịch ngay, **để** không phải đăng ký (JTBD-3).
- **Truy vết:** FR-26 · UC-09 bước 4 · F-M10-01 · [DEC: D-MVP-slice]
- **Màn hình:** S10 `/s/:shareId` (prior ghi "Sau MVP", nay MVP theo [DEC: D-MVP-slice]; PG-2) ⚠ tạm
- **Function:** `getSharedTrip`, `shareOgPage`
- **Phụ thuộc:** US-23 · **Điểm:** 5

**Acceptance criteria**
- **AC-24.1** — Given link đang bật, When Khách mở `/s/{shareId}`, Then thấy lịch từng ngày, nhãn xác minh, chi phí/người, tên người tạo; không có nút sửa, không thấy email hay ghi chú riêng.
- **AC-24.2** — Given dán link vào Messenger hoặc Zalo, When ứng dụng lấy xem trước, Then HTML trả về có `og:title` = tên chuyến, `og:description` dạng "3 ngày ở Hội An · 1.250.000 ₫/người", `og:image` = ảnh điểm đến.
- **AC-24.3** — Given mở link lần đầu, When tải, Then `shares.openCount` = 1 và `firstOpenedAt` được ghi; sự kiện `share_opened`.
- **AC-24.4** — Given chủ chuyến sửa lịch, When người nhận tải lại, Then thấy bản mới nhất (BR-12).
- **AC-24.5** — Given `shareId` không tồn tại, When mở, Then "Liên kết này không còn khả dụng." và nút về trang chủ; OG trả tiêu đề chung "TrekMate".
- **AC-24.6** — Given S10, When xem, Then có banner "Tạo chuyến đi của riêng bạn với TrekMate" dẫn tới S01.

**Ngoài phạm vi:** "Sao chép vào tài khoản của tôi" (prior-screens S10) để sau MVP.

---

## EP-M4: Đánh giá

### US-25: Xem đánh giá địa điểm
**Là** Lan (P2), **tôi muốn** đọc đánh giá của người đã đến, **để** tránh bẫy giá (JTBD-5, GAIN-4).
- **Truy vết:** FR-15 · UC-07 · F-M4-01
- **Màn hình:** S04 (khối đánh giá) ⚠ tạm
- **Dữ liệu:** đọc `pois/{poiId}/reviews`
- **Phụ thuộc:** US-12 · **Điểm:** 2

**Acceptance criteria**
- **AC-25.1** — Given POI có 3 đánh giá, When mở S04, Then thấy điểm trung bình (1 chữ số thập phân), số đánh giá, và danh sách mới nhất trước với tên, ảnh, sao, nhận xét, ngày.
- **AC-25.2** — Given chưa có đánh giá, When mở, Then hiện "Chưa có đánh giá nào." `[chữ: chờ GĐ2]` và nút viết đánh giá.
- **AC-25.3** — Given Khách, When mở, Then đọc được đánh giá.

### US-26: Viết, sửa, xoá đánh giá
**Là** Lan (P2), **tôi muốn** chấm sao và nhận xét sau chuyến, **để** giúp người sau (JTBD-5).
- **Truy vết:** FR-16 · UC-07 · F-M4-02
- **Màn hình:** S04 (sheet đánh giá) ⚠ tạm
- **Dữ liệu:** `pois/{poiId}/reviews/{uid}`
- **Function:** `onReviewWrite`
- **Phụ thuộc:** US-25 · **Điểm:** 5

**Acceptance criteria**
- **AC-26.1** — Given chưa đánh giá POI, When chọn 4 sao, nhập 20 ký tự và gửi, Then `reviews/{uid}` được tạo, `ratingAvg` và `ratingCount` của POI cập nhật trong ≤ 10 giây.
- **AC-26.2** — Given đã có đánh giá, When mở lại, Then nút là "Sửa đánh giá" với nội dung cũ; lưu thì cập nhật cùng document.
- **AC-26.3** — Given nhận xét 9 ký tự, When gửi, Then lỗi dưới ô (BR-09).
- **AC-26.4** — Given xoá đánh giá và xác nhận, When xong, Then document bị xoá và điểm trung bình tính lại.
- **AC-26.5** — Given người khác, When ghi `reviews/{uidCuaToi}`, Then Rules từ chối.
- **AC-26.6** — Given Khách bấm "Viết đánh giá", When bấm, Then chuyển S02.

---

## EP-0 (tiếp): Kiểm tra trước demo

### US-27: Kiểm tra NFR và chuẩn bị demo
**Là** PO, **tôi muốn** số liệu đo thật cho các NFR chính, **để** biết MVP đủ tốt để trình bày (KPI-1…KPI-7).
- **Truy vết:** NFR-01…NFR-05, NFR-09, NFR-13 · `07-roadmap.md`
- **Phụ thuộc:** US-14, US-24 · **Điểm:** 5

**Acceptance criteria**
- **AC-27.1** — Given 20 lịch 3 ngày trên dữ liệu seed thật, When đo từ `aiLogs`, Then báo cáo p95 thời gian (NFR-01), tỷ lệ verified (NFR-02), tỷ lệ lỗi schema (NFR-03), lần gọi/chuyến lưu (NFR-04).
- **AC-27.2** — Given trang chủ build production, When chạy Lighthouse mobile 3 lần, Then ghi LCP trung vị (NFR-05).
- **AC-27.3** — Given e2e các trang MVP, When chạy axe-core, Then 0 lỗi serious/critical (NFR-09).
- **AC-27.4** — Given analytics, When chạy kịch bản demo J1, Then thấy đủ 4 sự kiện NFR-13.
- **AC-27.5** — Given chỉ số chưa đạt, When báo cáo, Then mỗi chỉ số trượt có một câu hỏi mới trong `product-gaps.md`.

## Definition of Ready

Theo `product-contract.md` §6. Thêm cho dự án này: story có màn hình `⚠ tạm` vẫn Ready, nhưng khi GĐ2 có `04-screens.md` thì đối chiếu lại chữ và trạng thái trước khi bắt đầu sprint chứa story đó.

## Bàn giao
- Backlog: cột Điểm và Phụ thuộc.
- Giai đoạn 4: mỗi AC thành ít nhất một test (unit, emulator Rules, hoặc e2e); story Done theo `07-backlog.md` §5.
