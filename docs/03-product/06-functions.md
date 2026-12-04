---
topic: Functions
status: draft
sources: [03-user-stories, 02-use-cases, 04-data-model, 05-ai-contract, 01-prd, web-firebase-docs]
updated: 2026-12-04
---

# Cloud Functions

> **Từ viết tắt trong file:** **Cloud Functions** = code chạy trên máy chủ Firebase · **callable** = function app gọi trực tiếp · **trigger** = function tự chạy khi dữ liệu đổi · **scheduled** = chạy theo lịch · **HTTPS** = function trả trang web · **OG** (Open Graph) = thẻ xem trước khi dán link vào Zalo/Messenger · **claim** = nhãn trên tài khoản. Đầy đủ: [bảng thuật ngữ](../00-process/glossary.md).

## TL;DR
- 13 function: 6 callable cho người dùng, 3 callable cho Admin, 1 HTTP cho thẻ xem trước, 3 trigger Firestore và 1 lịch chạy định kỳ.
- Client đọc/ghi thẳng Firestore qua Rules cho việc đơn giản (hồ sơ, POI do Admin nhập, sửa lịch, đánh giá). Function chỉ dùng khi cần secret, API ngoài, trường chỉ server ghi, hoặc truy cập công khai có kiểm soát.
- Mọi callable kiểm xác thực và quyền trong code, không tin client; mã lỗi dùng chung ở §5.

## 1. Ranh giới client ↔ server

| Việc | Ở đâu | Lý do |
|---|---|---|
| Đăng ký, đăng nhập | Client → Firebase Auth | SDK chuẩn |
| Tạo hồ sơ `users/{uid}` | Client → Firestore | Rules ép `role = 'user'`, `status = 'active'` |
| Đọc điểm đến, POI, đánh giá | Client → Firestore | Dữ liệu công khai, Rules lọc `published`, `isOpen` |
| Admin tạo/sửa điểm đến, POI | Client → Firestore | Rules kiểm claim `admin` |
| Admin tìm Google Places | Function | Khoá Places, chi phí (NFR-07) |
| Admin khoá/mở khoá | Function | Đặt custom claim, thu hồi token |
| Sinh lịch, tạo lại | Function | Khoá Gemini, rate limit (NFR-07, NFR-08) |
| Sửa lịch, lưu, xoá chuyến | Client → Firestore | Chủ chuyến, Rules kiểm `ownerId` |
| Bật/tắt link chia sẻ | Function | `shares` chỉ server ghi |
| Xem chuyến qua link | Function | Trả bản công khai, không lộ dữ liệu chủ chuyến |
| Bình luận của chủ chuyến | Client → Firestore | Rules |
| Bình luận của người xem link | Function | Cần kiểm link đang bật |
| Viết đánh giá | Client → Firestore | Rules; điểm trung bình do trigger |

## 2. Cấu hình chung

| Mục | Giá trị | Nguồn |
|---|---|---|
| Thế hệ | Cloud Functions for Firebase **2nd gen**, `firebase-functions/v2` | [DOC: web – firebase.google.com/docs/functions/2nd-gen-upgrade, 12/2026] |
| Runtime | Node.js LTS mà Firebase đang hỗ trợ; chốt phiên bản khi làm US-02 | Tra lại khi code |
| Vùng | `asia-southeast1` (Singapore), gần Việt Nam `[PROP]` | [DOC: web – firebase.google.com/docs/functions/locations, 12/2026] — kiểm tra vùng có đủ dịch vụ khi tạo dự án |
| Secret | `GEMINI_API_KEY`, `PLACES_API_KEY` khai báo bằng `defineSecret`, lưu trong Secret Manager | [DOC: web – firebase.google.com/docs/functions/config-env?gen=2nd, 12/2026] |
| Tham số | `GEMINI_MODEL`, `AI_DAILY_LIMIT` (= 10) bằng `defineString` / `defineInt` | cùng nguồn |
| Timeout mặc định | 60 giây; `generateItinerary`, `regenerateDay` 40 giây | NFR-01 |
| Bộ nhớ | 256 MiB; AI function 512 MiB `[PROP]` | |
| App Check | Bật cho callable người dùng sau MVP `[PROP]`; MVP dựa vào Auth + rate limit | [DOC: web – firebase.google.com/docs/app-check/cloud-functions, 12/2026] |
| Mã dùng chung | Kiểu và Zod từ `shared/` (`04-data-model.md`) | |

## 3. Danh sách

| Tên | Loại | Kích hoạt | Ai gọi | US | Ghi vào | API ngoài |
|---|---|---|---|---|---|---|
| `generateItinerary` | callable | client | Người dùng | US-14, US-17 | `trips`, `aiUsage`, `aiLogs`, `aiCache` | Gemini |
| `regenerateDay` | callable | client | Chủ chuyến | US-16 | `trips`, `aiUsage`, `aiLogs` | Gemini |
| `setTripSharing` | callable | client | Chủ chuyến | US-23 | `shares`, `trips.share` | — |
| `getSharedTrip` | callable | client | Bất kỳ ai (không cần Auth) | US-24, US-22 | `shares.openCount` | — |
| `addTripComment` | callable | client | Người dùng | US-22 | `comments` | — |
| `shareOgPage` | HTTPS | Hosting rewrite `/s/**` | Bot xem trước, trình duyệt | US-24 | — | — |
| `adminSetUserStatus` | callable | client | Admin | US-06 | `users`, `auditLogs`, custom claim | — |
| `adminPlacesSearch` | callable | client | Admin | US-10 | — | Google Places |
| `adminPlaceDetails` | callable | client | Admin | US-10 | — | Google Places |
| `onReviewWrite` | trigger Firestore | `pois/{poiId}/reviews/{uid}` ghi | — | US-26 | `pois.ratingAvg`, `ratingCount` | — |
| `onPoiWrite` | trigger Firestore | `pois/{poiId}` ghi | — | US-09 | `destinations.publishedPoiCount`, `auditLogs` | — |
| `onTripDelete` | trigger Firestore | `trips/{tripId}` xoá | — | US-19 | xoá `comments`; `shares.enabled = false` | — |
| `cleanupDraftTrips` | scheduled | mỗi ngày 03:00 giờ VN | — | US-18 | xoá `trips` draft | — |

Cấp quyền Admin đầu tiên không phải function: script `scripts/set-admin.ts` chạy bằng Admin SDK trên máy PO (US-08).

## 4. Chi tiết

### `generateItinerary`
- **Mục đích:** sinh lịch cả chuyến hoặc tạo lại cả chuyến. **FR:** FR-09, FR-12, FR-13. **UC:** UC-02 bước 6–7, UC-03 luồng 1a.
- **Xác thực & quyền:** cần Auth; claim `locked` → `permission-denied`; khi có `tripId`, người gọi phải là `ownerId`.
- **Input / Output:**
```ts
type GenerateItineraryInput = { request: TripRequest; tripId?: string; clientRequestId: string };
type GenerateItineraryOutput = { tripId: string; remainingToday: number; cached: boolean };
```
- **Các bước:** (1) Zod + BR-01; (2) đọc `aiUsage`, hết lượt → `quota-exceeded`; (3) lấy ứng viên (`05-ai-contract.md` §3.2), thiếu → `not-enough-pois`; (4) không có `tripId` thì tra `aiCache`; (5) gọi Gemini, kiểm tra §5, thử lại §6; (6) tính tiền BR-02/BR-03; (7) transaction: tạo `trips` draft hoặc thay `days` của `tripId`, tăng `aiUsage`, tăng `ai.callCount`; (8) ghi `aiLogs`, `aiCache`.
- **Lỗi:**

| Mã | Khi nào | Callable code | Client hiển thị |
|---|---|---|---|
| `unauthenticated` | chưa đăng nhập | `unauthenticated` | EX-AUTH |
| `account-locked` | claim `locked` | `permission-denied` | EX-LOCK |
| `invalid-request` | Zod/BR-01 sai | `invalid-argument` | lỗi tại form |
| `not-owner` | `tripId` của người khác | `permission-denied` | EX-403 |
| `quota-exceeded` | BR-04 | `resource-exhausted` | thông báo hết lượt (`05-ai-contract.md` §6) |
| `not-enough-pois` | thiếu ứng viên | `failed-precondition` | gợi ý điểm đến khác |
| `ai-invalid-output`, `ai-timeout`, `ai-error` | §6 AI Contract | `unavailable` / `deadline-exceeded` | "Không tạo được lịch trình lúc này. Vui lòng thử lại sau ít phút." |

- **Idempotency:** client gửi `clientRequestId` (uuid); function lưu id này trong `aiLogs` (trường `AiLog.clientRequestId`) và trả lại `tripId` cũ nếu gặp lại trong 2 phút `[PROP]`, tránh tạo hai chuyến khi mạng gửi lặp.
- **Rate limit / chi phí:** BR-04; cache 24 giờ. **Thời gian mục tiêu:** NFR-01.
- **Log:** `aiLogs` (không có `note`).
- **Test (GĐ4):** fixture T1–T8, T10–T12; AC-14.*, AC-17.*.

### `regenerateDay`
- **FR:** FR-11. **UC:** UC-03.
- **Quyền:** cần Auth, không `locked`, là `ownerId`.
- **Input / Output:**
```ts
type RegenerateDayInput = { tripId: string; date: IsoDate; clientRequestId: string };
type RegenerateDayOutput = { day: TripDay; totalCost: Vnd; costPerPerson: Vnd; remainingToday: number };
```
- **Các bước:** như `generateItinerary` với tác vụ `regenerate-day`, `excludePoiIds` = POI các ngày khác, không dùng cache, chỉ thay `days[date]`.
- **Lỗi:** như trên + `day-not-found` (`invalid-argument`) khi `date` không thuộc chuyến.
- **Test:** T9, AC-16.*.

### `setTripSharing`
- **FR:** FR-25. **UC:** UC-09.
- **Quyền:** Auth, không `locked`, là `ownerId`.
```ts
type SetTripSharingInput = { tripId: string; enabled: boolean };
type SetTripSharingOutput = { shareId: string | null; url: string | null };
```
- **Các bước:** chuyến `draft` và `enabled = true` → `trip-not-saved`; bật: dùng lại `shareId` cũ nếu có, không thì tạo id 12 ký tự ngẫu nhiên (base62) và `shares/{shareId}`; cập nhật `trips.share` và `shares.enabled` trong một batch.
- **Lỗi:** `not-owner`, `trip-not-saved` (`failed-precondition`).
- **Idempotency:** gọi lặp cùng trạng thái không đổi gì.
- **Test:** AC-23.*.

### `getSharedTrip`
- **FR:** FR-26, FR-23 (đọc bình luận). **UC:** UC-09 bước 4, UC-08.
- **Quyền:** không cần Auth.
```ts
type GetSharedTripInput = { shareId: string };
type GetSharedTripOutput = { trip: PublicTrip; comments: TripComment[]; canComment: boolean };
```
- **Các bước:** đọc `shares`; không có hoặc `enabled = false` → `share-unavailable`; đọc `trips` và 100 bình luận mới nhất; đặt lại `verified = false` cho item có `poiId` không còn tồn tại; bỏ trường riêng tư (`PublicTrip`); tăng `openCount`, ghi `firstOpenedAt` nếu chưa có, `lastOpenedAt`.
- **Lỗi:** `share-unavailable` (`not-found`) → "Liên kết này không còn khả dụng."
- **Rate limit:** giới hạn 60 lần/phút/IP `[PROP]`.
- **Test:** AC-24.1, AC-24.3–AC-24.5.

### `addTripComment`
- **FR:** FR-23. **UC:** UC-08.
- **Quyền:** Auth, không `locked`.
```ts
type AddTripCommentInput = { shareId: string; text: string };
type AddTripCommentOutput = { comment: TripComment };
```
- **Các bước:** link phải bật; Zod 1–500 ký tự; chép tên, ảnh từ `users/{uid}`; ghi `comments`.
- **Lỗi:** `share-unavailable` (`failed-precondition`), `invalid-request`.
- **Rate limit:** 10 bình luận/phút/người `[PROP]`.
- **Test:** AC-22.1, AC-22.4, AC-22.5.

### `shareOgPage`
- **FR:** FR-26. **Loại:** HTTPS, Hosting rewrite `/s/**` → function.
- **Hành vi:** đọc `shares` + `trips`, trả `index.html` của app với thẻ `og:title`, `og:description`, `og:image`, `og:url` chèn vào `<head>`; link tắt hoặc không có → thẻ chung "TrekMate". Cache HTTP 5 phút `[PROP]`. Không trả dữ liệu riêng tư.
- **Test:** AC-24.2, AC-24.5 (kiểm HTML trả về).

### `adminSetUserStatus`
- **FR:** FR-05. **UC:** UC-11.
- **Quyền:** claim `admin`.
```ts
type AdminSetUserStatusInput = { uid: string; status: UserStatus; reason?: string };
type AdminSetUserStatusOutput = { uid: string; status: UserStatus };
```
- **Các bước:** từ chối nếu `uid` = người gọi; cập nhật `users.status`, `lockedReason`; đặt hoặc gỡ claim `locked`; khi khoá thì `revokeRefreshTokens`; ghi `auditLogs`.
- **Lỗi:** `permission-denied`, `self-lock` (`failed-precondition`), `user-not-found` (`not-found`).
- **Test:** AC-06.*.

### `adminPlacesSearch`, `adminPlaceDetails`
- **FR:** FR-19. **UC:** UC-10.
- **Quyền:** claim `admin`.
```ts
type AdminPlacesSearchInput = { query: string; destinationId: string };   // ưu tiên vùng quanh destinations.center
type AdminPlacesSearchOutput = { results: { googlePlaceId: string; name: string; address: string }[] };
type AdminPlaceDetailsInput = { googlePlaceId: string };
type AdminPlaceDetailsOutput = {
  draft: Pick<Poi, 'name' | 'address' | 'location' | 'openingHours' | 'photos' | 'googlePlaceId'>;
  duplicateOfPoiId: string | null;
};
```
- **Các bước:** gọi Google Places (phiên bản API và trường cần lấy chốt khi làm US-10, tra tài liệu Places lúc đó); chỉ yêu cầu các trường cần để giảm chi phí; ảnh giữ attribution; kiểm `googlePlaceId` trùng.
- **Lỗi:** `permission-denied`, `places-error` (`unavailable`).
- **Rate limit:** 30 lần/phút/Admin `[PROP]`.
- **Test:** AC-10.*, gọi Places giả trong test.

### `onReviewWrite`
- **Hành vi:** khi review tạo/sửa/xoá, tính lại `ratingAvg` (1 chữ số thập phân) và `ratingCount` của POI trong transaction. Idempotent vì tính lại từ đầu (≤ vài trăm review/POI ở MVP).
- **Test:** AC-26.1, AC-26.4.

### `onPoiWrite`
- **Hành vi:** khi `status` đổi sang hoặc khỏi `published`, cập nhật `destinations.publishedPoiCount`; khi xoá, ghi `auditLogs` `poi.delete` với `actorId` lấy từ `updatedBy` cuối cùng `[PROP]`. Không ghi lại vào `pois` (tránh vòng lặp).
- **Test:** AC-09.4, AC-09.5.

### `onTripDelete`
- **Hành vi:** xoá mọi `comments` của chuyến (theo lô 400), đặt `shares/{shareId}.enabled = false`. Idempotent.
- **Test:** AC-19.3.

### `cleanupDraftTrips`
- **Lịch:** mỗi ngày 03:00 `Asia/Ho_Chi_Minh`.
- **Hành vi:** xoá `trips` có `status = 'draft'` và `lastOpenedAt` cũ hơn 7 ngày (BR-07), theo lô; `onTripDelete` dọn phần còn lại.
- **Test:** AC-18.2.

## 5. Mã lỗi dùng chung

| Mã | Ý nghĩa | Client xử lý |
|---|---|---|
| `unauthenticated` | Chưa đăng nhập | EX-AUTH |
| `account-locked` | Tài khoản bị khoá | EX-LOCK |
| `permission-denied`, `not-owner` | Không có quyền | EX-403 |
| `invalid-request` | Dữ liệu vào sai | Lỗi tại form |
| `quota-exceeded` | Hết lượt AI | Thông báo hết lượt + giờ reset |
| `not-enough-pois` | Điểm đến thiếu POI | Gợi ý điểm đến khác |
| `ai-invalid-output`, `ai-timeout`, `ai-error` | AI lỗi | Thông báo + Thử lại; không trừ lượt |
| `trip-not-saved` | Bật link cho bản nháp | Nhắc lưu trước |
| `share-unavailable` | Link tắt hoặc không có | Trang "Liên kết này không còn khả dụng." |
| `places-error` | Google Places lỗi | Cho nhập tay |
| `self-lock`, `user-not-found`, `day-not-found` | Lỗi nghiệp vụ Admin/AI | Thông báo tại chỗ |

Mã nghiệp vụ gửi trong `details.code` của `HttpsError`; client ánh xạ sang chuỗi trong `vi.json`.

## Giả định

| ID | Giả định | Nếu sai thì | Cách kiểm chứng |
|---|---|---|---|
| A-F1 | Vùng `asia-southeast1` hỗ trợ đủ loại function cần dùng | Đổi vùng gần nhất có hỗ trợ | Trang locations khi tạo dự án |
| A-F2 | Bot xem trước của Zalo đọc thẻ OG từ HTML do function trả | Cần thêm thẻ riêng | Thử dán link trong US-24 |

## Bàn giao
- Giai đoạn 4: mỗi function một file trong `functions/src/`; input/output dùng kiểu và Zod từ `shared/`; test emulator cho mỗi mã lỗi; Hosting rewrite `/s/**` → `shareOgPage`.
