# Product Contract

Bổ sung cho `../_shared/synthesis-contract.md`, áp dụng cho mọi module của Giai đoạn 3. Mục đích: agent code ở Giai đoạn 4 nhận một story, đọc đủ thông tin để viết code và test mà không phải đoán tên trường, quyền, hành vi lỗi hay phản hồi của AI.

## 1. Mã định danh

| Loại | Mẫu | Ví dụ | File |
|---|---|---|---|
| Yêu cầu chức năng | `FR-nn` | FR-07 | `01-prd.md` |
| Yêu cầu phi chức năng | `NFR-nn` | NFR-03 | `01-prd.md` |
| Quy tắc nghiệp vụ | `BR-nn` | BR-02 (chia đều chi phí) | `01-prd.md` |
| Use case | `UC-nn` | UC-04 | `02-use-cases.md` |
| Epic | `EP-Mn` | EP-M3 | `03-user-stories.md` |
| User story | `US-nn` | US-12 | `03-user-stories.md` |
| Acceptance criterion | `AC-nn.m` (nn = số US) | AC-12.3 | `03-user-stories.md` |
| Collection | tên collection | `trips`, `trips/{tripId}/comments` | `04-data-model.md` |
| Kiểu dữ liệu | `PascalCase` | `Trip`, `ItineraryItem` | `04-data-model.md` |
| Cloud Function | `camelCase` | `generateItinerary` | `06-functions.md` |
| Mã lỗi | `kebab-case` | `quota-exceeded` | `06-functions.md` |
| Sprint | `SP-n` | SP-0, SP-1 | `07-backlog.md` |
| Câu hỏi (gap) | `PG-n` | PG-3 | `sources/product-gaps.md` |

ID đã cấp không dùng lại cho thứ khác. Bỏ một mục thì gạch đi (`~~…~~`) và ghi lý do.

## 2. Chuỗi truy vết

```
PS-n / JTBD-n  →  F-Mn-nn  →  FR-nn  →  UC-nn  →  US-nn  →  AC-nn.m  →  test (GĐ4)
                                  ↘ NFR-nn ← KPI-n         ↘ Snn, FLn, collection, function
```

- Mỗi FR truy về ít nhất một `F-Mn-nn` hoặc một `[DEC]`. FR không truy được là ứng viên bị bỏ.
- Mỗi US ghi: FR, UC (nếu có), màn hình `Snn`, collection đọc/ghi, function gọi.
- `docs/03-product/README.md` giữ **ma trận truy vết** F → FR → US → Snn → Sprint. Cập nhật sau mỗi lần chạy. Ô trống trong ma trận là một lỗi cần sửa hoặc một `PG-n`.

## 3. Acceptance criteria kiểm thử được

- Viết theo **Given / When / Then**, mỗi AC kiểm một hành vi.
- Có giá trị cụ thể, không có tính từ mơ hồ: "trong ≤ 15 giây", "tối đa 7 ngày", "hiện thông điệp `<chữ nguyên văn từ 04-screens.md>`". Không viết "nhanh", "thân thiện", "hợp lý".
- Mỗi US có ít nhất: một AC đường chính, một AC lỗi hoặc biên, một AC quyền (nếu story đụng dữ liệu của người khác).
- Chữ người dùng thấy trong AC lấy **nguyên văn** từ `04-screens.md`. Thiếu chữ thì ghi `[chữ: chờ GĐ2]`, không tự viết chữ mới.
- AC nào cần dữ liệu thật để kiểm (ví dụ "≥ 90% POI verified") thì ghi cách đo và dữ liệu mẫu ở mức đặc tả (tên bộ seed, số lượng), không bịa kết quả.

## 4. Một nguồn sự thật cho kiểu dữ liệu

- `04-data-model.md` là **nguồn duy nhất** cho tên collection, tên trường, kiểu và giá trị enum. Viết bằng khối `ts` (TypeScript interface/type) để GĐ4 chép sang `src/types/` và Zod.
- File khác chỉ tham chiếu tên kiểu (`Trip`, `ItineraryItem`), không định nghĩa lại trường. Cần trường mới thì sửa `04-data-model.md` trước.
- Đơn vị và định dạng: tiền là `number` nguyên VNĐ [DEC: D3]; thời điểm là Firestore `Timestamp`; ngày của chuyến là chuỗi `YYYY-MM-DD` theo giờ Việt Nam; toạ độ là `{ lat: number; lng: number }`. Định dạng hiển thị theo `docs/00-process/conventions.md`.

## 5. Bảo mật mặc định

- **Từ chối mặc định.** Mọi collection có dòng trong ma trận quyền (`04-data-model.md`): đọc, tạo, sửa, xoá × vai trò (khách, người dùng, chủ sở hữu, admin, server).
- Khoá Gemini, khoá Maps phía server và mọi secret chỉ nằm ở Cloud Functions (Secret Manager), không bao giờ ở client hay trong tài liệu.
- Vai trò admin dựa trên custom claim, không dựa trên trường client sửa được.
- Thao tác tốn chi phí (gọi Gemini, Places) luôn qua function có xác thực, có rate limit và có ghi log sử dụng.
- Không ghi dữ liệu cá nhân thừa. Mỗi trường cá nhân (email, tên, ảnh) phải có lý do trong Data Model.

## 6. Mức chi tiết đủ để code

Một US được coi là **Ready** (Definition of Ready) khi:
- Có FR, màn hình, AC Given/When/Then, collection và function liên quan, tất cả đã tồn tại trong các file tương ứng.
- Không còn `PG-n` chặn story, hoặc có giả định `A-n` ghi rõ.
- Ước lượng xong (story point) và vừa một sprint 1 tuần.

Một US được coi là **Done** (Definition of Done, ghi trong `07-backlog.md`) khi code merge, test cho mọi AC chạy xanh, Security Rules có test emulator cho các dòng quyền liên quan, và giao diện khớp `04-screens.md`.

## 7. Tài liệu kỹ thuật bên ngoài

Giới hạn của Firestore, cách Gemini trả JSON theo schema, tên model, quota và giá của Gemini/Maps thay đổi theo thời gian. Khi một yêu cầu phụ thuộc vào chúng, **tra tài liệu chính thức lúc chạy**, ghi `[DOC: web – <tên miền>, <tháng/năm>]`. Không chép con số từ trí nhớ. Không ghim tên model cụ thể trong FR; ghi ở AI Contract kèm ngày tra và để cấu hình được.
