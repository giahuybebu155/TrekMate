---
topic: Use Cases
status: draft
sources: [01-prd, 04-data-model, 05-ai-contract, prior-ux-flows, prior-screens, 06-journey-features]
updated: 2026-12-04
---

# Use Cases

> **Từ viết tắt trong file:** **UC** (Use Case) = kịch bản người dùng làm một việc với hệ thống, gồm luồng chính, luồng thay thế, ngoại lệ · **FR** = yêu cầu chức năng · **BR** = quy tắc nghiệp vụ · **EX-…** = ngoại lệ dùng chung · **Snn / Ann** = màn hình người dùng / quản trị · **⚠ tạm** = màn hình lấy từ bản nháp cũ, chờ Giai đoạn 2. Đầy đủ: [bảng thuật ngữ](../00-process/glossary.md).

## TL;DR
- 11 use case cho MVP, dựng từ luồng F1–F7 trong `prior-ux-flows.md` (⚠ luồng tạm, PG-2) và hành trình J1–J3.
- UC-02 (tạo chuyến bằng AI) là luồng trái tim, có đủ luồng thay thế và ngoại lệ; UC-07, UC-08 chưa có luồng GĐ2 nên dựng từ J1, J2.
- Hậu điều kiện thất bại ghi rõ: có ghi dở không, có trừ lượt AI không.

## Tổng quan

| ID | Use case | Tác nhân chính | FR | Luồng | Màn hình (⚠ tạm) | Phạm vi |
|---|---|---|---|---|---|---|
| UC-01 | Đăng ký và đăng nhập | Khách | FR-01, FR-02, FR-03, FR-05 | F2 | S02 | MVP |
| UC-02 | Tạo chuyến đi bằng AI | Người dùng | FR-08, FR-09, FR-10, FR-13, FR-14, FR-28 | F1 | S05, S06, S07 | MVP |
| UC-03 | Tạo lại một ngày hoặc cả chuyến | Chủ chuyến | FR-11, FR-12 | F1 | S07, S06 | MVP |
| UC-04 | Chỉnh sửa và lưu lịch | Chủ chuyến | FR-14, FR-21 | F4 | S08, S07 | MVP |
| UC-05 | Quản lý chuyến của tôi | Người dùng | FR-20, FR-27 | — | S09, S07 | MVP |
| UC-06 | Khám phá địa điểm và thêm vào chuyến | Khách, Người dùng | FR-06, FR-07, FR-22 | F3 | S03, S04 | MVP |
| UC-07 | Đánh giá địa điểm | Người dùng | FR-15, FR-16 | J2 | S04 | MVP |
| UC-08 | Bình luận dưới chuyến | Người dùng | FR-23, FR-24 | J1 | S07, S10 | MVP |
| UC-09 | Chia sẻ chuyến bằng link chỉ xem | Chủ chuyến, Khách | FR-25, FR-26 | F7 | S07, S10 | MVP |
| UC-10 | Admin quản lý điểm đến và POI | Admin | FR-17, FR-18, FR-19 | F5 | A02, A03, A04 | MVP |
| UC-11 | Admin khoá/mở khoá người dùng | Admin | FR-05 | F6 | A05 | MVP |

```mermaid
flowchart LR
  K((Khách)) --- UC01[UC-01 Đăng nhập]
  K --- UC06[UC-06 Khám phá]
  K --- UC09[UC-09 Xem link]
  U((Người dùng)) --- UC02[UC-02 Tạo chuyến AI]
  U --- UC03[UC-03 Tạo lại]
  U --- UC04[UC-04 Sửa lịch]
  U --- UC05[UC-05 Chuyến của tôi]
  U --- UC07[UC-07 Đánh giá]
  U --- UC08[UC-08 Bình luận]
  A((Admin)) --- UC10[UC-10 POI]
  A --- UC11[UC-11 Khoá user]
  UC02 -.-> G[(Gemini)]
  UC03 -.-> G
  UC10 -.-> P[(Google Places)]
```

## Ngoại lệ dùng chung

| Mã | Tình huống | Hành vi |
|---|---|---|
| EX-NET | Mất mạng khi gửi | Giữ dữ liệu trên form, hiện "Không có kết nối mạng. Kiểm tra mạng rồi thử lại." + nút Thử lại `[chữ: chờ GĐ2]` |
| EX-AUTH | Phiên hết hạn khi thao tác cần đăng nhập | Chuyển S02 với `next` = trang hiện tại |
| EX-LOCK | Tài khoản bị khoá trong phiên | Đăng xuất, hiện "Tài khoản của bạn đã bị tạm khoá. Liên hệ hỗ trợ." [INF: from prior-screens S02] |
| EX-403 | Không có quyền | X01 "Bạn không có quyền truy cập trang này" |
| EX-500 | Lỗi không rõ | X01 "Đã có lỗi xảy ra" + nút Về trang chủ |

## UC-01: Đăng ký và đăng nhập
- **Tác nhân:** Khách; phụ: Firebase Auth, Google.
- **Mục tiêu:** vào được hệ thống để tạo và lưu chuyến (điều kiện của JTBD-1).
- **Tiền điều kiện:** chưa đăng nhập.
- **Kích hoạt:** bấm Đăng nhập, hoặc thao tác cần đăng nhập (S01 "Tạo lịch trình").
- **Luồng chính (email, đăng ký):**
  1. Người dùng nhập họ tên, email, mật khẩu, nhập lại mật khẩu, đồng ý điều khoản.
  2. Hệ thống kiểm định dạng (BR-13), tạo tài khoản Firebase Auth.
  3. Client tạo `users/{uid}` với `role = 'user'`, `status = 'active'`.
  4. Hệ thống chuyển tới `next` hoặc `/`.
- **Luồng thay thế:**
  - 1a. Chọn "Tiếp tục với Google" → popup Google → nếu lần đầu thì bước 3, nếu không thì bước 4.
  - 1b. Đăng nhập bằng email đã có → Firebase Auth kiểm → bước 4 (bỏ bước 3).
  - 1c. Quên mật khẩu → nhập email → hệ thống gửi email đặt lại → thông báo đã gửi (không tiết lộ email có tồn tại hay không).
- **Ngoại lệ:**
  - E1. Email sai định dạng / mật khẩu không đủ mạnh / nhập lại không khớp → lỗi dưới ô, không gửi.
  - E2. Email đã tồn tại → "Email này đã được dùng. Hãy đăng nhập." `[chữ: chờ GĐ2]`
  - E3. Sai email/mật khẩu → "Email hoặc mật khẩu không đúng." `[chữ: chờ GĐ2]`
  - E4. Tài khoản bị khoá → EX-LOCK.
- **Hậu điều kiện:** thành công: có phiên đăng nhập và `users/{uid}`. Thất bại: không tạo hồ sơ; nếu bước 3 lỗi sau khi Auth đã tạo tài khoản, lần đăng nhập sau client tạo lại hồ sơ còn thiếu.
- **Quy tắc:** BR-10, BR-13.

## UC-02: Tạo chuyến đi bằng AI
- **Tác nhân:** Người dùng; phụ: Gemini.
- **Mục tiêu:** có lịch theo ngày dùng được ngay (JTBD-1, JTBD-6).
- **Tiền điều kiện:** đã đăng nhập; điểm đến `isOpen` có đủ POI `published`.
- **Kích hoạt:** bấm "Tạo chuyến đi" (S01, S09, BottomNav).
- **Luồng chính:**
  1. Hệ thống mở S05 bước 1, điền sẵn từ `defaultPreferences` (nếu có) và từ S01; hiện "Còn x/10 lượt tạo hôm nay" (FR-28).
  2. Người dùng chọn điểm đến, ngày đi–về, số người (BR-01).
  3. Người dùng chọn mức ngân sách, ngân sách tối đa/người (tuỳ chọn).
  4. Người dùng chọn sở thích (≥ 1), nhịp độ, phương tiện, ghi chú.
  5. Người dùng xem tóm tắt, bấm "Tạo lịch trình".
  6. Hệ thống hiện S06 và gọi `generateItinerary` với `TripRequest`.
  7. Function kiểm lượt, lấy ứng viên, gọi Gemini, kiểm tra theo `05-ai-contract.md` §5, tính tiền (BR-02, BR-03), ghi `trips` với `status = 'draft'`, tăng `aiUsage`.
  8. Hệ thống mở S07 của chuyến mới: lịch theo ngày, nhãn xác minh, tổng chi phí và chi phí/người.
  9. Người dùng bấm "Lưu chuyến đi" → `status = 'saved'`; toast xác nhận.
- **Luồng thay thế:**
  - 2a. Chưa đăng nhập → UC-01, quay lại bước 1 với dữ liệu đã chọn (giữ trong query string).
  - 5a. Người dùng bấm "Sửa" ở một phần tóm tắt → quay lại bước tương ứng.
  - 6a. Người dùng bấm "Huỷ" ở S06 → quay lại bước 4; nếu function vẫn chạy xong thì chuyến `draft` vẫn được tạo và lượt vẫn bị trừ `[PROP]`.
  - 9a. Người dùng không bấm lưu → chuyến ở "Bản nháp" trong S09; tự xoá sau 7 ngày không mở (BR-07).
- **Ngoại lệ:**
  - E1. Hết lượt → `quota-exceeded`, ở lại bước 4 với thông báo (`05-ai-contract.md` §6).
  - E2. Không đủ ứng viên → `not-enough-pois`, gợi ý chọn điểm đến khác.
  - E3. AI sai định dạng sau thử lại / quá 30 giây / lỗi Gemini → "Không tạo được lịch trình lúc này. Vui lòng thử lại sau ít phút." + nút Thử lại.
  - E4. EX-NET, EX-AUTH, EX-LOCK.
- **Hậu điều kiện:** thành công: một `trips` `draft` (hoặc `saved` sau bước 9), một `aiLogs`, `aiUsage` +1. Thất bại E1–E3: **không** có `trips` mới, **không** trừ lượt, có `aiLogs` với `outcome` lỗi (trừ E1, E2 không gọi AI).
- **Quy tắc:** BR-01…BR-07, BR-11. **NFR:** NFR-01…NFR-04.

## UC-03: Tạo lại một ngày hoặc cả chuyến
- **Tác nhân:** Chủ chuyến; phụ: Gemini.
- **Mục tiêu:** đổi phần lịch không ưng mà không làm lại từ đầu (JTBD-7, PAIN-7).
- **Tiền điều kiện:** đang ở S07 chuyến của mình, chuyến `source = 'ai'` hoặc có `TripRequest` đầy đủ.
- **Luồng chính (một ngày):**
  1. Người dùng bấm "Tạo lại ngày này" ở ngày N.
  2. Hệ thống hỏi xác nhận "Ngày N sẽ được thay bằng lịch mới. Tiếp tục?" `[chữ: chờ GĐ2]`.
  3. Người dùng xác nhận; ngày N hiện skeleton.
  4. Hệ thống gọi `regenerateDay(tripId, date)`; function loại các POI của ngày khác, gọi Gemini, kiểm tra, thay `days[N]`, tính lại tiền, tăng `aiUsage`.
  5. Ngày N hiện lịch mới; các ngày khác giữ nguyên.
- **Luồng thay thế:**
  - 1a. Bấm "Tạo lại cả chuyến" (menu S07) → xác nhận → `generateItinerary` với `tripId` hiện có → thay toàn bộ `days`, giữ `title`, `share`, bình luận.
  - 2a. Người dùng huỷ xác nhận → không gì thay đổi.
- **Ngoại lệ:** E1–E3 như UC-02; ngày N trở lại nội dung cũ, không trừ lượt.
- **Hậu điều kiện:** thành công: `days` đổi, `ai.callCount` +1, `aiUsage` +1. Thất bại: chuyến không đổi.
- **Quy tắc:** BR-04, BR-05, BR-06.

## UC-04: Chỉnh sửa và lưu lịch
- **Tác nhân:** Chủ chuyến.
- **Mục tiêu:** chỉnh nhẹ cho vừa nhóm (JTBD-7).
- **Tiền điều kiện:** chuyến của mình.
- **Luồng chính:**
  1. Người dùng bấm "Chỉnh sửa" ở S07 → S08.
  2. Người dùng kéo thả hoặc dùng Lên/Xuống, Chuyển sang ngày…, Đổi giờ, Xoá; hoặc "+ Thêm địa điểm" chọn POI cùng điểm đến.
  3. Client tính lại tạm chi phí (BR-02) và cảnh báo trùng giờ / ngoài giờ mở cửa (không chặn).
  4. Người dùng bấm "Lưu thay đổi" → một lần ghi `trips` (cả `days`, `totalCost`, `costPerPerson`, `verifiedRatio`).
  5. Quay về S07, toast "Đã lưu thay đổi" `[chữ: chờ GĐ2]`.
- **Luồng thay thế:**
  - 2a. Thêm POI: item mới `source = 'manual'`, `verified = true`, giá theo BR-02.
  - 4a. Bấm "Huỷ" hoặc rời trang khi có thay đổi → hỏi bỏ thay đổi.
- **Ngoại lệ:**
  - E1. Giờ kết thúc ≤ giờ bắt đầu → lỗi tại item, không cho lưu.
  - E2. Một ngày vượt 8 điểm → không cho thêm, hiện lý do.
  - E3. EX-NET khi lưu → giữ bản sửa trên máy, nút Thử lại.
- **Hậu điều kiện:** thành công: `trips` cập nhật, `updatedAt` mới. Thất bại: Firestore không đổi.
- **Quy tắc:** BR-02, BR-03, BR-06.

## UC-05: Quản lý chuyến của tôi
- **Tác nhân:** Người dùng.
- **Luồng chính:** mở S09 → hệ thống tải `trips` của mình theo tab Sắp tới (`startDate ≥ hôm nay`, `saved`), Đã qua (`endDate < hôm nay`, `saved`), Bản nháp (`draft`) → bấm card mở S07 (cập nhật `lastOpenedAt`).
- **Luồng thay thế:** 3a. Menu ⋯ → Xoá → xác nhận → xoá chuyến (FR-27).
- **Ngoại lệ:** E1. Chưa có chuyến → empty "Bạn chưa có chuyến đi nào." + "Tạo chuyến đi đầu tiên" [INF: from prior-screens S09]. E2. EX-NET.
- **Hậu điều kiện:** xoá: chuyến, bình luận bị xoá; link tắt.

## UC-06: Khám phá địa điểm và thêm vào chuyến
- **Tác nhân:** Khách, Người dùng.
- **Mục tiêu:** tìm điểm rẻ, đáng tin (JTBD-4, JTBD-5).
- **Luồng chính:**
  1. Mở S03 → chọn điểm đến.
  2. Lọc danh mục, mức ngân sách, sắp xếp; nhập từ khoá. URL cập nhật theo bộ lọc.
  3. Bấm một POI → S04 chi tiết.
- **Luồng thay thế:**
  - 3a. Bấm "Thêm vào chuyến đi" → chưa đăng nhập thì UC-01 → chọn chuyến cùng điểm đến và ngày → item thêm cuối ngày, toast "Đã thêm" kèm link mở chuyến.
  - 3b. Chưa có chuyến cùng điểm đến → tạo chuyến trống `source = 'manual'` (1 ngày từ hôm nay, 2 người, mức ngân sách Trung bình) `[PROP]` rồi thêm.
- **Ngoại lệ:** E1. Không có kết quả → "Không tìm thấy địa điểm phù hợp. Thử bỏ bớt bộ lọc." + Xoá bộ lọc [INF: from prior-screens S03]. E2. POI bị ẩn/xoá → "Địa điểm không còn khả dụng". E3. Ngày đã đủ 8 điểm → không thêm, báo lý do.
- **Quy tắc:** BR-06, BR-11.

## UC-07: Đánh giá địa điểm
- **Tác nhân:** Người dùng.
- **Mục tiêu:** chia sẻ trải nghiệm, giúp người sau chọn chỗ (JTBD-5, GAIN-4).
- **Luồng chính:** S04 → "Viết đánh giá" → chọn 1–5 sao, nhập 10–1.000 ký tự → Gửi → ghi `reviews/{uid}` → trigger tính lại `ratingAvg`, `ratingCount` → đánh giá hiện đầu danh sách.
- **Luồng thay thế:** 1a. Đã có đánh giá → nút thành "Sửa đánh giá"; có thêm "Xoá" (xác nhận). 1b. Khách bấm "Viết đánh giá" → UC-01.
- **Ngoại lệ:** E1. Nhận xét < 10 ký tự → lỗi dưới ô. E2. EX-NET, EX-LOCK.
- **Hậu điều kiện:** mỗi người tối đa một đánh giá cho một POI (BR-09).

## UC-08: Bình luận dưới chuyến
- **Tác nhân:** Người dùng (chủ chuyến hoặc người xem qua link khi link bật).
- **Mục tiêu:** giữ kỷ niệm, góp ý cho lần sau (JTBD-8).
- **Tiền điều kiện:** đã đăng nhập (A-4, G-6); xem được chuyến.
- **Luồng chính:** cuối S07 hoặc S10 → nhập 1–500 ký tự → Gửi → chủ chuyến ghi trực tiếp `comments`; người khác gọi `addTripComment(shareId, text)` → bình luận hiện cuối danh sách.
- **Luồng thay thế:** 1a. Khách ở S10 bấm ô bình luận → UC-01 rồi quay lại S10. 2a. Người viết hoặc chủ chuyến bấm Xoá → xác nhận → xoá.
- **Ngoại lệ:** E1. Link đã tắt khi gửi → "Chuyến đi này không còn được chia sẻ." `[chữ: chờ GĐ2]`. E2. Rỗng hoặc > 500 ký tự → lỗi dưới ô.
- **Quy tắc:** BR-08. ⚠ Phụ thuộc G-6: nếu PO chọn "chỉ thành viên được mời" thì UC này đổi tiền điều kiện.

## UC-09: Chia sẻ chuyến bằng link chỉ xem
- **Tác nhân:** Chủ chuyến; Khách (người nhận).
- **Mục tiêu:** gửi kế hoạch cho bạn chưa có tài khoản (JTBD-3, GAIN-1).
- **Luồng chính:**
  1. Chủ chuyến bấm "Chia sẻ" ở S07 → bật "Cho phép xem bằng link".
  2. Hệ thống gọi `setTripSharing(tripId, true)` → tạo `shares/{shareId}` → trả link `/s/{shareId}`.
  3. Trên điện thoại: mở Web Share; trên máy tính: sao chép link, toast "Đã sao chép link".
  4. Người nhận mở link → Hosting chuyển `/s/{shareId}` qua `shareOgPage` (thẻ OG cho Zalo/Messenger) → app tải → gọi `getSharedTrip(shareId)` → S10 hiện lịch chỉ xem, chi phí/người, bình luận.
- **Luồng thay thế:** 1a. Chủ chuyến tắt link → `setTripSharing(tripId, false)` → link trả "không còn khả dụng" ngay (BR-12). 3a. Trình duyệt không hỗ trợ Web Share → sao chép link.
- **Ngoại lệ:** E1. `shareId` không tồn tại hoặc đã tắt → S10 "Liên kết này không còn khả dụng." `[chữ: chờ GĐ2]`. E2. Chuyến `draft` → không cho bật link, nhắc "Lưu chuyến đi trước khi chia sẻ." `[PROP]`.
- **Hậu điều kiện:** mỗi lần mở tăng `shares.openCount`; lần đầu ghi `firstOpenedAt` (KPI-1).
- **Quy tắc:** BR-12. [DEC: D-MVP-slice].

## UC-10: Admin quản lý điểm đến và POI
- **Tác nhân:** Admin; phụ: Google Places.
- **Mục tiêu:** giữ POI đủ và đúng để AI không rỗng (R9, D4).
- **Tiền điều kiện:** custom claim `admin`.
- **Luồng chính (thêm POI):**
  1. A02 → "Thêm" → A03.
  2. Nhập từ khoá ở "Tìm trên Google Places" → `adminPlacesSearch` → chọn kết quả → `adminPlaceDetails` → tự điền tên, địa chỉ, toạ độ, giờ mở cửa, ảnh, `googlePlaceId`.
  3. Admin bổ sung điểm đến, danh mục, mức ngân sách, giá tham khảo min–max, thời lượng, khung giờ, mô tả, tags.
  4. Admin bấm "Lưu nháp" hoặc "Xuất bản" → ghi `pois`.
  5. Quay về A02, toast.
- **Luồng thay thế:** 2a. Nhập tay không dùng Places. 2b. `googlePlaceId` đã có → cảnh báo, gợi ý mở POI cũ. 4a. Sửa POI có sẵn; Ẩn/Hiện; Xoá (xác nhận). 4b. A04: tạo/sửa điểm đến, bật/tắt `isOpen`.
- **Ngoại lệ:** E1. Thiếu trường bắt buộc hoặc `priceMax < priceMin` → lỗi tại ô. E2. Places lỗi → "Không tìm được trên Google Places. Bạn có thể nhập tay." `[chữ: chờ GĐ2]`.
- **Hậu điều kiện:** POI `published` thành ứng viên AI ngay lần gọi sau (BR-11); `destinations.publishedPoiCount` cập nhật.

## UC-11: Admin khoá/mở khoá người dùng
- **Tác nhân:** Admin.
- **Luồng chính:** A05 → chọn người dùng → Khoá → nhập lý do → xác nhận → `adminSetUserStatus(uid, 'locked', reason)` → function cập nhật `users.status`, đặt claim `locked`, thu hồi refresh token, ghi `auditLogs` → toast thành công.
- **Luồng thay thế:** Mở khoá: tương tự với `'active'`, xoá claim `locked`.
- **Ngoại lệ:** E1. Người dùng không tồn tại → quay lại danh sách. E2. Lỗi cập nhật → "Thử lại". E3. Admin tự khoá chính mình → từ chối.
- **Hậu điều kiện:** người bị khoá bị đăng xuất trong ≤ 1 giờ (thời hạn ID token) và không đăng nhập lại được; Rules chặn ghi ngay qua claim sau khi token làm mới `[INF: Firebase Auth token]`.
- **Quy tắc:** BR-10.

## Bàn giao
- User Stories: mỗi UC tách thành một hoặc nhiều US; ngoại lệ thành AC lỗi.
- Functions: tên function trong các bước hệ thống.
- Giai đoạn 4: ngoại lệ dùng chung EX-* thành xử lý lỗi chung ở client.
