---
topic: Data Model
status: draft
sources: [01-prd, 05-blueprint, 06-journey-features, prior-screens, prior-ux-flows, prior-DESIGN, decision-log]
updated: 2026-12-04
---

# Data Model

> **Từ viết tắt trong file:** **Firestore** = cơ sở dữ liệu Firebase (collection chứa document) · **Rules** = Security Rules, luật ai được đọc/ghi · **claim** = nhãn trên tài khoản (`admin`, `locked`) · **Server** = Cloud Functions · **TTL** = dữ liệu tự xoá khi hết hạn · **Vnd** = số tiền nguyên VNĐ · **POI** = địa điểm. Đầy đủ: [bảng thuật ngữ](../00-process/glossary.md).

## TL;DR
- 10 collection Firestore: `users`, `destinations`, `pois` (+ `reviews`), `trips` (+ `comments`), `shares`, `aiUsage`, `aiCache`, `aiLogs`, `auditLogs`.
- Lịch trình nhúng trong document `trips` (tối đa 7 ngày × 8 điểm), đủ nhỏ so với giới hạn 1 MiB/document và cho phép lưu cả chuyến một lần (FR-21).
- Item lịch có `poiId` hoặc `null`; `verified` chỉ do server gán [DEC: D5]. Tiền là `Vnd` nguyên [DEC: D3].
- Ma trận quyền từ chối mặc định; vai trò admin và trạng thái khoá dựa trên custom claim.
- File này là **nguồn duy nhất** cho tên trường và kiểu. File khác chỉ tham chiếu tên kiểu.

## 1. Sơ đồ

```
users/{uid}
destinations/{destinationId}
pois/{poiId}
  reviews/{uid}                 ← id = uid của người viết (một đánh giá/người/POI, BR-09)
trips/{tripId}
  comments/{commentId}
shares/{shareId}                ← chỉ server; ánh xạ link công khai → chuyến
aiUsage/{uid}_{yyyyMMdd}        ← chỉ server ghi; đếm lượt AI theo ngày VN (BR-04)
aiCache/{hash}                  ← chỉ server
aiLogs/{logId}                  ← chỉ server
auditLogs/{logId}               ← chỉ server; thao tác Admin
```

```mermaid
erDiagram
  users ||--o{ trips : "ownerId"
  destinations ||--o{ pois : "destinationId"
  destinations ||--o{ trips : "destinationId"
  pois ||--o{ reviews : ""
  trips ||--o{ comments : ""
  trips ||--o| shares : "share.shareId"
  users ||--o{ aiUsage : ""
```

## 2. Kiểu dùng chung

```ts
import type { Timestamp } from 'firebase/firestore';

type Vnd = number;            // số nguyên VNĐ ≥ 0, không thập phân [DEC: D3]
type IsoDate = string;        // 'YYYY-MM-DD', theo giờ Việt Nam (Asia/Ho_Chi_Minh)
type HhMm = string;           // 'HH:mm', 24 giờ
type LatLng = { lat: number; lng: number };

type BudgetLevel = 'saving' | 'standard' | 'premium';          // Tiết kiệm / Trung bình / Cao cấp
type Pace = 'relaxed' | 'moderate' | 'packed';                 // BR-06: 2–3 / 4–5 / 6–8 điểm/ngày
type Transport = 'walk' | 'motorbike' | 'car' | 'bus';
type Interest = 'relax' | 'explore' | 'food' | 'culture' | 'nature' | 'photo' | 'nightlife';
type PoiCategory =                                             // [INF: from prior-DESIGN §7]
  | 'sightseeing' | 'nature' | 'beach' | 'food' | 'cafe'
  | 'stay' | 'shopping' | 'culture' | 'nightlife';
type TimeSlot = 'morning' | 'noon' | 'afternoon' | 'evening';
type UserRole = 'user' | 'admin';
type UserStatus = 'active' | 'locked';
type PoiStatus = 'draft' | 'published' | 'hidden';
type TripStatus = 'draft' | 'saved';
type ItemSource = 'poi' | 'ai_suggested' | 'manual';

type OpeningHours = {          // 0 = Chủ nhật … 6 = Thứ bảy; mảng rỗng = đóng cả ngày
  [weekday in 0 | 1 | 2 | 3 | 4 | 5 | 6]: { open: HhMm; close: HhMm }[];
};
```

Nhãn tiếng Việt của mọi enum nằm trong `vi.json` (NFR-12), không lưu trong Firestore.

## 3. Collection

### `users/{uid}`
- **Mục đích:** hồ sơ và vai trò. **FR:** FR-01, FR-04, FR-05. **Ai tạo:** client ngay sau đăng ký/đăng nhập Google lần đầu.
```ts
interface UserProfile {
  uid: string;
  displayName: string;
  email: string;                    // chỉ chủ và Admin đọc; cần cho A05
  photoURL: string | null;
  role: UserRole;                   // client chỉ được tạo 'user'; đổi role: không có trong MVP
  status: UserStatus;               // chỉ server ghi (adminSetUserStatus)
  lockedReason: string | null;      // chỉ server ghi
  defaultPreferences: {             // FR-04, điền sẵn S05
    budgetLevel: BudgetLevel;
    interests: Interest[];
    pace: Pace;
    transport: Transport;
  } | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```
| Trường | Ràng buộc | Ghi chú |
|---|---|---|
| `displayName` | 1–60 ký tự | |
| `role` khi tạo | phải là `'user'` | Admin cấp bằng custom claim, không bằng trường này |
| `status` khi tạo | phải là `'active'` | |

Hồ sơ công khai (tên + ảnh) cho đánh giá và bình luận được **chép** vào `reviews`, `comments` lúc viết, để Khách không cần đọc `users`.

### `destinations/{destinationId}`
- **Mục đích:** điểm đến seed. **FR:** FR-06, FR-08, FR-18. **Ai tạo:** Admin (client, Rules kiểm claim) hoặc script seed.
```ts
interface Destination {
  id: string;                       // = slug, ví dụ 'hoi-an'
  name: string;                     // 'Hội An'
  region: 'north' | 'central' | 'south';
  coverImageUrl: string | null;
  description: string;
  center: LatLng;
  isOpen: boolean;                  // BR-11
  publishedPoiCount: number;        // dẫn xuất, server cập nhật (onPoiWrite)
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```
Seed 8 điểm: Đà Nẵng, Hội An, Huế, Đà Lạt, Nha Trang, Phú Quốc, Hà Nội, Sa Pa [DEC: Q5].

### `pois/{poiId}`
- **Mục đích:** địa điểm đã kiểm duyệt, nguồn chính cho AI [DEC: D4]. **FR:** FR-06, FR-07, FR-09, FR-17, FR-19. **Ai tạo:** Admin.
```ts
interface Poi {
  id: string;
  destinationId: string;
  name: string;
  category: PoiCategory;
  budgetLevels: BudgetLevel[];      // mức ngân sách phù hợp, ≥ 1
  priceMin: Vnd;                    // giá tham khảo / người
  priceMax: Vnd;                    // ≥ priceMin
  suggestedDurationMin: number;     // 15–480 phút
  timeSlots: TimeSlot[];
  openingHours: OpeningHours | null;
  address: string;
  location: LatLng;
  photos: { url: string; attribution: string | null }[];   // tối đa 8
  description: string;              // ≤ 1.000 ký tự
  tags: string[];                   // ≤ 10
  status: PoiStatus;
  googlePlaceId: string | null;     // duy nhất nếu có (FR-19)
  placesSyncedAt: Timestamp | null; // thời điểm lấy dữ liệu Places [DEC: D4]
  ratingAvg: number;                // dẫn xuất (onReviewWrite), 0 nếu chưa có
  ratingCount: number;              // dẫn xuất
  createdBy: string;                // uid Admin
  updatedBy: string;                // uid Admin sửa gần nhất (cho auditLogs)
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```
- **Index:** (`destinationId` ASC, `status` ASC, `category` ASC, `ratingCount` DESC) cho Khám phá "Phổ biến"; (`destinationId`, `status`, `ratingAvg` DESC); (`destinationId`, `status`, `priceMin` ASC); (`destinationId`, `status`, `budgetLevels` CONTAINS). Lọc nhiều danh mục dùng `category in [...]`.
- **Tìm theo từ khoá** (FR-06): MVP lọc phía client trên các POI đã tải của một điểm đến (≤ 40 POI/điểm theo Q5) `[PROP]`; không dùng dịch vụ tìm kiếm ngoài.

### `pois/{poiId}/reviews/{uid}`
- **FR:** FR-15, FR-16. **Ai tạo:** người dùng; id document = uid người viết (BR-09).
```ts
interface Review {
  authorId: string;                 // = id document
  authorName: string;               // bản chép lúc viết
  authorPhotoURL: string | null;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;                     // 10–1.000 ký tự
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```
- **Index:** `updatedAt` DESC (một collection, mặc định).
- **Dẫn xuất:** `Poi.ratingAvg`, `ratingCount` do trigger `onReviewWrite` tính lại.

### `trips/{tripId}`
- **FR:** FR-08…FR-14, FR-20, FR-21, FR-25, FR-27. **Ai tạo:** server (`generateItinerary`) hoặc client khi tạo chuyến trống để thêm POI (FR-22).
```ts
interface TripRequest {             // đầu vào form S05 (FR-08)
  destinationId: string;
  startDate: IsoDate;
  endDate: IsoDate;                 // BR-01: 1–7 ngày, startDate ≥ hôm nay
  people: number;                   // 1–20
  budgetLevel: BudgetLevel;
  maxBudgetPerPerson: Vnd | null;   // bước 50.000
  interests: Interest[];            // ≥ 1
  pace: Pace;
  transport: Transport;
  note: string;                     // ≤ 300 ký tự; không gửi cho AI nếu rỗng
}

interface ItineraryItem {
  itemId: string;                   // uuid, ổn định khi kéo thả
  poiId: string | null;             // null khi source = 'ai_suggested'
  name: string;                     // bản chép từ Poi, hoặc tên AI trả
  category: PoiCategory;
  startTime: HhMm;
  endTime: HhMm;                    // > startTime
  estCostPerPerson: Vnd;            // BR-02; 0 nếu chưa xác minh (BR-03)
  verified: boolean;                // true chỉ khi server xác nhận poiId (D5)
  source: ItemSource;
  aiNote: string | null;            // ≤ 200 ký tự
  location: LatLng | null;          // bản chép từ Poi
}

interface TripDay {
  date: IsoDate;
  items: ItineraryItem[];           // ≤ 8 (BR-06)
}

interface Trip extends TripRequest {
  id: string;
  ownerId: string;
  title: string;                    // mặc định '<Điểm đến> <n> ngày'; ≤ 80 ký tự
  destinationName: string;          // bản chép
  dayCount: number;                 // dẫn xuất từ startDate, endDate
  status: TripStatus;
  source: 'ai' | 'manual';
  days: TripDay[];
  totalCost: Vnd;                   // dẫn xuất (BR-02)
  costPerPerson: Vnd;               // dẫn xuất (BR-02)
  verifiedRatio: number;            // 0–1, dẫn xuất
  ai: {
    promptVersion: string;
    model: string;
    generatedAt: Timestamp;
    callCount: number;              // số lần gọi AI cho chuyến (KPI-6)
  } | null;
  share: { enabled: boolean; shareId: string | null };   // chỉ server ghi
  lastOpenedAt: Timestamp;          // cho BR-07
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```
| Trường | Ràng buộc | Ai ghi |
|---|---|---|
| `ownerId`, `ai`, `share`, `source` | không đổi bởi client sau khi tạo | server |
| `days` | ≤ 7 ngày; mỗi ngày ≤ 8 item; `date` liên tiếp từ `startDate` | chủ chuyến hoặc server |
| `totalCost`, `costPerPerson`, `verifiedRatio` | client tính lại khi sửa theo BR-02, Rules kiểm là số nguyên ≥ 0 | chủ chuyến hoặc server |
| `verified` trong item | client chỉ được giữ nguyên giá trị cũ của item đó, hoặc đặt `true` cho item `source = 'manual'` có `poiId` | xem ghi chú |

Ghi chú `verified` khi sửa tay: item người dùng thêm từ POI (FR-21, FR-22) có `poiId` thật nên `verified = true`. Rules không đọc được từng item trong mảng, nên Giai đoạn 4 kiểm tra bằng **Zod phía client + kiểm tra lại khi hiển thị trang chia sẻ** (`getSharedTrip` đặt `verified = false` cho item có `poiId` không tồn tại). Đây là giới hạn đã chấp nhận `[PROP]`.

- **Kích thước:** 7 ngày × 8 item × ~400 byte ≈ 22 KB, dưới giới hạn 1 MiB/document [DOC: web – firebase.google.com/docs/firestore/quotas, 12/2026].
- **Index:** (`ownerId` ASC, `status` ASC, `startDate` DESC) cho S09; (`status` ASC, `lastOpenedAt` ASC) cho dọn bản nháp (BR-07).

### `trips/{tripId}/comments/{commentId}`
- **FR:** FR-23, FR-24. **Ai tạo:** người dùng đã đăng nhập (A-4).
```ts
interface TripComment {
  id: string;
  authorId: string;
  authorName: string;               // bản chép
  authorPhotoURL: string | null;
  text: string;                     // 1–500 ký tự (BR-08)
  createdAt: Timestamp;
}
```
- **Index:** `createdAt` ASC.

### `shares/{shareId}`
- **FR:** FR-25, FR-26. **Ai tạo:** server (`setTripSharing`). `shareId` là chuỗi ngẫu nhiên 12 ký tự, không đoán được.
```ts
interface Share {
  shareId: string;
  tripId: string;
  ownerId: string;
  enabled: boolean;
  openCount: number;                // KPI-Rf1
  firstOpenedAt: Timestamp | null;  // KPI-1
  lastOpenedAt: Timestamp | null;
  createdAt: Timestamp;
}
```
Trang xem công khai không đọc `trips` trực tiếp; nó gọi `getSharedTrip`, trả bản công khai `PublicTrip` (không có `ownerId`, email hay `note`).
```ts
type PublicTrip = Omit<Trip, 'ownerId' | 'note' | 'ai' | 'share' | 'lastOpenedAt'> & {
  ownerName: string;
};
```

### `aiUsage/{uid}_{yyyyMMdd}`
```ts
interface AiUsage { uid: string; day: IsoDate; count: number; lastAt: Timestamp }
```
Ngày tính theo giờ Việt Nam (BR-04). Chỉ server ghi, người dùng đọc của mình để hiện "Còn x/10 lượt" (FR-28).

### `aiCache/{hash}`
```ts
interface AiCacheEntry {
  hash: string;                     // sha256(TripRequest chuẩn hoá + candidateVersion + promptVersion + task)
  task: 'generate-trip' | 'regenerate-day';
  days: TripDay[];
  createdAt: Timestamp;
  expiresAt: Timestamp;             // 24 giờ [PROP]; dùng TTL policy của Firestore
}
```

### `aiLogs/{logId}`
```ts
interface AiLog {
  uid: string;
  tripId: string | null;
  clientRequestId: string;          // chống gửi lặp (06-functions.md)
  task: 'generate-trip' | 'regenerate-day';
  model: string;
  promptVersion: string;
  durationMs: number;
  attempts: 1 | 2;
  outcome: 'ok' | 'cache-hit' | 'ai-invalid-output' | 'ai-timeout' | 'ai-error';
  itemCount: number;
  verifiedRatio: number;
  tokens: { input: number; output: number } | null;   // nếu API trả về
  createdAt: Timestamp;
}
```
Không ghi `note` của người dùng (NFR-11).

### `auditLogs/{logId}`
```ts
interface AuditLog {
  actorId: string;                  // uid Admin
  action: 'user.lock' | 'user.unlock' | 'poi.delete' | 'poi.publish' | 'poi.hide';
  targetId: string;
  reason: string | null;
  createdAt: Timestamp;
}
```

## 4. Ma trận quyền (đặc tả Security Rules)

Ký hiệu: ✓ cho phép · ✗ từ chối · "Chủ" = chủ sở hữu document · "Server" = Admin SDK trong Cloud Functions (bỏ qua Rules). Mọi ghi từ client yêu cầu `request.auth.token.locked != true` (BR-10).

| Collection | Thao tác | Khách | Người dùng | Chủ | Admin | Server | Điều kiện thêm |
|---|---|---|---|---|---|---|---|
| `users` | read | ✗ | ✗ | ✓ | ✓ | ✓ | |
| `users` | create | ✗ | ✓ chỉ `uid` của mình | — | ✓ | ✓ | `role == 'user'`, `status == 'active'`, `lockedReason == null` |
| `users` | update | ✗ | ✗ | ✓ chỉ `displayName`, `photoURL`, `defaultPreferences`, `updatedAt` | ✗ | ✓ | |
| `users` | delete | ✗ | ✗ | ✗ | ✗ | ✓ | MVP không có xoá tài khoản |
| `destinations` | read | ✓ nếu `isOpen` | ✓ nếu `isOpen` | — | ✓ | ✓ | |
| `destinations` | create/update | ✗ | ✗ | — | ✓ | ✓ | `publishedPoiCount` chỉ server |
| `destinations` | delete | ✗ | ✗ | — | ✗ | ✓ | Tắt bằng `isOpen = false` |
| `pois` | read | ✓ nếu `published` | ✓ nếu `published` | — | ✓ | ✓ | |
| `pois` | create/update | ✗ | ✗ | — | ✓ | ✓ | `ratingAvg`, `ratingCount` chỉ server; `priceMax ≥ priceMin` |
| `pois` | delete | ✗ | ✗ | — | ✓ | ✓ | `onPoiWrite` ghi `auditLogs` khi xoá |
| `reviews` | read | ✓ | ✓ | ✓ | ✓ | ✓ | POI cha `published` |
| `reviews` | create/update | ✗ | ✓ id = uid | ✓ | ✗ | ✓ | BR-09; `authorId == uid` |
| `reviews` | delete | ✗ | ✗ | ✓ | ✓ | ✓ | |
| `trips` | read | ✗ | ✗ | ✓ | ✓ | ✓ | Link công khai đi qua `getSharedTrip` |
| `trips` | create | ✗ | ✓ chỉ `source = 'manual'`, `ai == null`, `share.enabled == false` | — | ✗ | ✓ | `ownerId == uid` |
| `trips` | update | ✗ | ✗ | ✓ trừ `ownerId`, `ai`, `share`, `source`, `createdAt` | ✗ | ✓ | `days.size() ≤ 7` |
| `trips` | delete | ✗ | ✗ | ✓ | ✗ | ✓ | `onTripDelete` xoá `comments`, tắt `shares` |
| `comments` | read | ✗ | ✗ | ✓ chủ chuyến | ✓ | ✓ | Người xem link đọc qua `getSharedTrip` |
| `comments` | create | ✗ | ✓ nếu là chủ chuyến | — | ✗ | ✓ | Người khác bình luận qua `addTripComment` (cần kiểm tra link bật) |
| `comments` | delete | ✗ | ✗ | ✓ người viết hoặc chủ chuyến | ✓ | ✓ | FR-24 |
| `shares` | mọi thao tác | ✗ | ✗ | ✗ | ✗ | ✓ | |
| `aiUsage` | read | ✗ | ✗ | ✓ document của mình | ✓ | ✓ | |
| `aiUsage` | write | ✗ | ✗ | ✗ | ✗ | ✓ | |
| `aiCache`, `aiLogs`, `auditLogs` | read | ✗ | ✗ | ✗ | ✓ `aiLogs`, `auditLogs` | ✓ | |
| `aiCache`, `aiLogs`, `auditLogs` | write | ✗ | ✗ | ✗ | ✗ | ✓ | |

## 5. Vòng đời & xoá dữ liệu

| Sự kiện | Xử lý |
|---|---|
| Chuyến `draft` không mở 7 ngày | `cleanupDraftTrips` xoá (BR-07) |
| Chủ chuyến xoá chuyến | Xoá `comments`, đặt `shares.enabled = false` (FR-27) |
| Admin ẩn POI đang có trong chuyến | Chuyến giữ bản chép (`name`, `location`, giá); item vẫn `verified = true` vì POI từng được kiểm duyệt; trang chi tiết POI trả "Địa điểm không còn khả dụng" |
| Admin xoá POI | Như ẩn; ghi `auditLogs` |
| Tài khoản bị khoá | Dữ liệu giữ nguyên; không ghi mới (BR-10) |
| Xoá tài khoản | Không có trong MVP; ghi vào backlog sau MVP |
| `aiCache` | Hết hạn sau 24 giờ bằng TTL `[PROP]` |

## 6. Dữ liệu seed

- 8 điểm đến [DEC: Q5], mục tiêu 20–40 POI/điểm, phủ đủ 9 danh mục và 3 mức ngân sách.
- File seed: `seed/destinations.json` (mảng `Destination` bỏ trường dẫn xuất) và `seed/pois/<destinationId>.json` (mảng `Poi` bỏ `id`, trường dẫn xuất và timestamp). Script seed ghi qua Admin SDK vào emulator hoặc dự án thật.
- Dữ liệu seed phải lấy từ nguồn thật (Google Places, khảo sát của đội); giá ghi "tham khảo" và có ngày cập nhật. Không bịa giá trông như thật (synthesis-contract §3).
- Bộ seed nhỏ cho test: `seed/test/` gồm 1 điểm đến, 12 POI giả có nhãn `[TEST]`.

## Giả định

| ID | Giả định | Nếu sai thì | Cách kiểm chứng |
|---|---|---|---|
| A-D1 | Lịch nhúng trong `trips` đủ cho MVP (không cần sửa đồng thời) | Tách `days` thành sub-collection | A-3 GĐ1: link chỉ xem, không đồng sửa |
| A-D2 | Lọc từ khoá phía client đủ nhanh với ≤ 40 POI/điểm | Thêm trường `searchTokens` | Đo trên thiết bị tầm trung |
| A-D3 | Bản chép tên/giá POI trong item chấp nhận lệch khi Admin sửa POI | Làm mới khi mở chuyến | PG-4 |

## Bàn giao
- Giai đoạn 4: khối `ts` → `src/types/` và `functions/src/types/` (dùng chung qua package `shared/`); Zod schema cho `TripRequest`, `ItineraryItem`, `Review`, `TripComment`; `firestore.rules` + test emulator cho từng dòng §4; `firestore.indexes.json` theo các mục Index; TTL cho `aiCache.expiresAt`.
