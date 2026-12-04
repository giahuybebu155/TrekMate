# Module: Functions

Chủ đề liệt kê **mọi Cloud Function** MVP cần và **ranh giới client ↔ server**: việc gì client làm thẳng với Firestore (qua Security Rules), việc gì bắt buộc qua function.

## Mục tiêu

Agent code biết chính xác phải viết những function nào, chữ ký ra sao, ai được gọi, lỗi gì trả về, và không viết function thừa cho việc Rules đã đủ.

## Đầu vào

- `03-user-stories.md` (cột Function của từng US), `02-use-cases.md` (bước hệ thống, ngoại lệ).
- `04-data-model.md` (kiểu, ma trận quyền: cột Server), `05-ai-contract.md` (tác vụ AI, lỗi, rate limit).
- `01-prd.md` (NFR bảo mật, chi phí, hiệu năng), `decision-log.md` (Q2 đăng nhập, Q3 chia sẻ, Q4 thông báo).
- Tài liệu Cloud Functions for Firebase chính thức (thế hệ, vùng, secret, callable, trigger) — tra khi chạy.

## Đầu ra: `06-functions.md`

````markdown
---
topic: Functions
status: draft
sources: [...]
updated: dd/mm/yyyy
---

# Cloud Functions

## TL;DR

## 1. Ranh giới client ↔ server
| Việc | Ở đâu | Lý do |
|---|---|---|
| Đọc danh sách POI | Client → Firestore | Rules cho phép đọc công khai POI đang hiển thị |
| Sinh lịch AI | Function | Khoá Gemini, rate limit (product-contract §5) |

Quy tắc chọn: dùng function khi cần secret, gọi API ngoài, ghi trường chỉ server được ghi, thao tác nhiều document cần nhất quán, hoặc trigger theo sự kiện. Còn lại client làm qua Rules.

## 2. Cấu hình chung
Vùng, thế hệ, runtime, secret (chỉ tên, không giá trị), giới hạn thời gian/bộ nhớ mặc định — kèm `[DOC: web – firebase.google.com, mm/yyyy]`.

## 3. Danh sách
| Tên | Loại | Kích hoạt | Ai gọi | US | Ghi vào | Gọi API ngoài |
|---|---|---|---|---|---|---|
| `generateItinerary` | callable | client | người dùng đăng nhập | US-… | `trips`, `aiUsage` | Gemini |
| `onUserCreate` | trigger | Auth tạo user | — | US-… | `users` | — |

Loại: `callable` · `http` · `trigger` (Auth, Firestore) · `scheduled`.

## 4. Chi tiết

### `<tênFunction>`
- **Mục đích:** · **FR / US:** · **UC bước:**
- **Xác thực & quyền:** (đăng nhập? custom claim admin? chủ chuyến?) — kiểm tra ở function, không tin client.
- **Input:**
```ts
type GenerateItineraryInput = { request: TripRequest };   // kiểu từ 04-data-model.md
```
- **Output:**
```ts
type GenerateItineraryOutput = { tripId: string };
```
- **Các bước:** 1… 2… (tham chiếu AI Contract §… khi gọi AI)
- **Lỗi:**
| Mã | Khi nào | HTTP/callable code | Client hiển thị |
|---|---|---|---|
| `unauthenticated` | | | |
| `quota-exceeded` | | | `<chữ từ 04-screens.md>` |
- **Idempotency:** gọi lặp do mạng thì có tạo bản trùng không, cách tránh.
- **Rate limit / chi phí:** · **Thời gian mục tiêu:** NFR-…
- **Log:** ghi gì (không ghi dữ liệu cá nhân thừa).
- **Test (GĐ4):** emulator + fixture AI; các AC phủ.

## 5. Mã lỗi dùng chung
| Mã | Ý nghĩa | Client xử lý |
|---|---|---|

## Giả định

## Bàn giao
- Giai đoạn 4: mỗi function một file trong `functions/src/`, input/output dùng kiểu và Zod từ Data Model; test emulator cho mỗi mã lỗi.
````

## Quy tắc

- **Chỉ liệt kê function mà ít nhất một US cần.** Không thêm function "cho đầy đủ".
- Mọi thao tác tốn chi phí hoặc cần secret (Gemini, Places, email) qua function có xác thực, rate limit và log [DEC: D4, D5; NFR bảo mật].
- Function admin kiểm tra custom claim; thao tác khoá/mở khoá user ghi nhật ký quản trị.
- Trigger Firestore phải an toàn khi chạy lại (idempotent) và không tự kích hoạt vòng lặp.
- Input/output dùng tên kiểu trong `04-data-model.md`; không định nghĩa lại trường.
- Mỗi mã lỗi có chữ người dùng thấy lấy từ `04-screens.md`, hoặc `[chữ: chờ GĐ2]`.
- Email thông báo [DEC: Q4] chỉ nằm trong MVP nếu có FR MVP cần; nếu không, ghi `Sau MVP`.
- Không ghim thế hệ, runtime, giới hạn từ trí nhớ; tra và ghi nguồn.

## Câu hỏi gợi ý (chỉ để suy nghĩ, xem elicitation.md)

- Link chia sẻ đọc thẳng Firestore qua Rules hay qua function trả bản công khai (để không lộ dữ liệu chủ chuyến)?
- Preview khi dán link vào Zalo/Messenger (thẻ OG) cần trang render phía server không?
- Import POI từ Google Places do Admin bấm tay hay chạy định kỳ?

## Viết V1

- Bắt đầu từ cột Function trong `03-user-stories.md` và cột Server trong ma trận quyền.
- Tối thiểu: sinh lịch, tạo lại một ngày, xử lý tạo user (vai trò mặc định), Admin (khoá/mở khoá user, gán claim, điền POI từ Places), bất kỳ function nào việc chia sẻ link cần.

## Kiểm tra trước khi xong

- [ ] Mọi function có ít nhất một US; mọi US cần server có function.
- [ ] Mọi ô "Server" trong ma trận quyền có function ghi tương ứng.
- [ ] Mọi function có xác thực, lỗi, idempotency, log.
- [ ] Không secret nào xuất hiện ở client hay trong tài liệu.
- [ ] Kiểu input/output khớp Data Model và AI Contract.
