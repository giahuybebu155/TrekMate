# Module: Data Model

Chủ đề định nghĩa **dữ liệu lưu ở Firestore, kiểu TypeScript tương ứng, index và ma trận quyền** (đặc tả cho Security Rules).

## Mục tiêu

Là nguồn duy nhất cho tên collection, tên trường, kiểu và quyền truy cập. Giai đoạn 4 chép khối `ts` sang `src/types/`, viết Zod schema và `firestore.rules` từ ma trận quyền mà không phải đặt tên lại.

## Đầu vào

- `01-prd.md` (FR, BR, vai trò), `03-user-stories.md` (trường mỗi story đọc/ghi), `05-ai-contract.md` (cấu trúc lịch AI trả về).
- `docs/01-discovery/05-blueprint.md` (khối, phụ thuộc), `decision-log.md` (D3 tiền nguyên VNĐ, D4 nguồn POI, D5 cờ verified, Q1–Q5).
- `docs/02-design/04-screens.md` (ràng buộc nhập liệu người dùng thấy).
- Tài liệu Firestore chính thức cho giới hạn (kích thước document, index, truy vấn) — tra khi chạy.

## Đầu ra: `04-data-model.md`

````markdown
---
topic: Data Model
status: draft
sources: [...]
updated: dd/mm/yyyy
---

# Data Model

## TL;DR

## 1. Sơ đồ
Mermaid `erDiagram` hoặc cây collection:
```
users/{uid}
pois/{poiId}
  reviews/{reviewId}
trips/{tripId}
  comments/{commentId}
...
```

## 2. Kiểu dùng chung
```ts
type Vnd = number;          // số nguyên VNĐ, không thập phân [DEC: D3]
type IsoDate = string;      // 'YYYY-MM-DD', giờ Việt Nam
type LatLng = { lat: number; lng: number };
type BudgetLevel = 'saving' | 'standard' | 'premium';
```

## 3. Collection

### `<collection>`
- **Mục đích:** · **FR:** · **Ai tạo:** client / function
- **Đường dẫn:** `trips/{tripId}`
```ts
interface Trip {
  id: string;
  ownerId: string;          // uid
  ...
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```
| Trường | Ràng buộc | Ví dụ | Ghi chú |
|---|---|---|---|
| `days` | 1–7 | 3 | BR-… |

- **Index:** truy vấn nào cần composite index (trường, thứ tự).
- **Dữ liệu dẫn xuất:** trường tính lại khi nào, ai tính (ví dụ `costPerPerson` do function tính).

## 4. Ma trận quyền (đặc tả Security Rules)
| Collection | Thao tác | Khách | Người dùng | Chủ sở hữu | Admin | Server (function) | Điều kiện thêm |
|---|---|---|---|---|---|---|---|
| `trips` | read | chỉ khi `shareEnabled` | như khách | ✓ | ✓ | ✓ | |
| `trips` | update | ✗ | ✗ | ✓ trừ `ownerId`, `shareId` | ✗ | ✓ | validate kiểu |

## 5. Vòng đời & xoá dữ liệu
Chuyến, bình luận, đánh giá khi xoá tài khoản; POI bị ẩn; dữ liệu cache.

## 6. Dữ liệu seed
Danh sách điểm đến và số POI mục tiêu (trích [DEC: Q5]); định dạng file seed để GĐ4 viết script.

## Giả định

## Bàn giao
- Giai đoạn 4: khối `ts` → `src/types/`; Zod schema; `firestore.rules` + test emulator cho từng dòng ma trận; `firestore.indexes.json`.
````

## Quy tắc

- **Một nguồn sự thật** (product-contract §4): file khác chỉ tham chiếu tên kiểu.
- **POI và cờ xác minh:** POI trong `pois` là nguồn chính [DEC: D4]. Item lịch trình tham chiếu POI bằng `poiId`; item do AI đề xuất ngoài danh sách không có `poiId`, có `verified: false` và lưu tên/mô tả do AI trả [DEC: D5]. Dữ liệu bổ sung từ Google Places lưu kèm nguồn và thời điểm lấy, để làm mới được.
- **Tiền** luôn là `Vnd` nguyên; không lưu chuỗi đã định dạng.
- **Thiết kế theo truy vấn:** liệt kê truy vấn màn hình cần (ví dụ "chuyến của tôi, mới nhất trước", "POI theo điểm đến + danh mục + mức ngân sách"), rồi chọn cấu trúc và index. Mỗi truy vấn ghi index cần.
- **Phi chuẩn hoá có chủ đích:** chép dữ liệu (ví dụ tên POI vào item lịch) chỉ khi màn hình cần đọc nhanh và chấp nhận lệch; ghi rõ trường nào là bản chép và khi nào làm mới.
- **Ma trận quyền từ chối mặc định.** Trường nhạy cảm (`role`, `status`, `ownerId`, lượt AI đã dùng) chỉ server ghi. Vai trò admin dựa trên custom claim.
- **Dữ liệu chia sẻ công khai:** link chỉ xem không được lộ email hay dữ liệu cá nhân của chủ chuyến; nếu cần, tách bản công khai hoặc chỉ đọc qua function.
- Không ghim con số giới hạn Firestore từ trí nhớ; tra tài liệu chính thức và ghi nguồn khi một quyết định phụ thuộc vào nó.

## Câu hỏi gợi ý (chỉ để suy nghĩ, xem elicitation.md)

- Lịch trình lưu trong một document chuyến, hay mỗi ngày một document con (để tạo lại một ngày)?
- Người xem link chia sẻ thấy bản mới nhất hay bản đóng băng lúc chia sẻ?
- Đếm lượt AI theo ngày theo múi giờ nào, lưu ở đâu?

## Viết V1

- Collection tối thiểu cho MVP: người dùng, POI (+ đánh giá), chuyến (+ bình luận), đếm lượt/rate limit AI, nhật ký quản trị nếu có khoá/mở khoá user. Thêm collection khác chỉ khi một US cần.
- Ma trận quyền đủ cho mọi collection trước khi viết US quyền.

## Kiểm tra trước khi xong

- [ ] Mọi trường mà US đọc/ghi có trong file; mọi collection có US dùng.
- [ ] Mọi collection có đủ dòng read/create/update/delete trong ma trận quyền.
- [ ] Khối `ts` khớp bảng ràng buộc; enum đầy đủ giá trị.
- [ ] Mỗi truy vấn có index cần thiết.
- [ ] D3, D4, D5 được phản ánh đúng.
